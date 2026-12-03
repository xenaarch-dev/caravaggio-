// Converts the three.js build's packed characters into Godot-ready GLB files.
// - decodes base64 + EXT_meshopt_compression + EXT_texture_webp (textures -> PNG/JPEG)
// - repairs zero-weight vertices and rebuilds bone rests from inverse bind matrices (MPFB quirk)
// - retargets Mixamo clips (Xbot idle/walk/run/agree/headShake, Michelle samba) onto every rig
//   and bakes them into the GLB as glTF animations
// usage (from a folder with @gltf-transform/*, meshoptimizer, sharp installed):
//   node bake_characters.mjs <three.js caravaggio dir> <out dir>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const SRC_DIR = process.argv[2], OUT = process.argv[3];
const require = createRequire(path.join(SRC_DIR, 'package.json'));
const THREE = await import(path.join(SRC_DIR, 'node_modules/three/build/three.module.js'));
const { GLTFLoader } = await import(path.join(SRC_DIR, 'node_modules/three/examples/jsm/loaders/GLTFLoader.js'));
const { NodeIO } = await import('@gltf-transform/core');
const { ALL_EXTENSIONS } = await import('@gltf-transform/extensions');
const { MeshoptDecoder } = await import('meshoptimizer');
const sharp = (await import('sharp')).default;
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
fs.mkdirSync(OUT, { recursive: true });

const b64 = (file) => { const s = fs.readFileSync(file, 'utf8'); return Buffer.from(/="([A-Za-z0-9+/=]+)"/.exec(s)[1], 'base64'); };

async function parseThree(buf) {
  // strip images so GLTFLoader runs headless
  const doc = await io.readBinary(new Uint8Array(buf));
  for (const t of doc.getRoot().listTextures()) t.dispose();
  for (const e of doc.getRoot().listExtensionsUsed()) if (/webp|meshopt/i.test(e.extensionName)) e.dispose();
  const bin = await io.writeBinary(doc);
  return new Promise((res, rej) => new GLTFLoader().parse(bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength), '', res, rej));
}

// ---- math lifted from src/characters.js (three.js build) ----
const boneMap = root => { const m = {}; root.traverse(o => { if (o.isBone) m[o.name] = o; }); return m; };
const wq = o => o.getWorldQuaternion(new THREE.Quaternion());
function facingOf(root) { root.updateMatrixWorld(true); const B = boneMap(root); const t = new THREE.Vector3(), h = new THREE.Vector3(); B.mixamorigLeftToeBase.getWorldPosition(t); B.mixamorigHips.getWorldPosition(h); return Math.sign(t.z - h.z) || 1; }
function retargetClips(srcScene, tgtScene, clips, names, keepFingers = false) {
  const SB = boneMap(srcScene), TB = boneMap(tgtScene);
  srcScene.updateMatrixWorld(true); tgtScene.updateMatrixWorld(true);
  const C = facingOf(srcScene) === facingOf(tgtScene) ? new THREE.Quaternion() : new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI), Ci = C.clone().invert();
  const srcRest = {}, tgtRest = {}, srcLocal0 = {};
  for (const n in SB) { srcRest[n] = wq(SB[n]); srcLocal0[n] = SB[n].quaternion.clone(); }
  for (const n in TB) tgtRest[n] = wq(TB[n]);
  const align = {};
  for (const n in TB) {
    align[n] = new THREE.Quaternion();
    if (!/(Left|Right)(Arm|ForeArm|Hand)$/.test(n) || !SB[n]) continue;
    const child = n.endsWith('Arm') && !n.endsWith('ForeArm') ? n.replace('Arm', 'ForeArm') : n.endsWith('ForeArm') ? n.replace('ForeArm', 'Hand') : n.replace('Hand', 'HandMiddle1');
    if (!TB[child] || !SB[child]) continue;
    const dir = (B, a, b) => B[b].getWorldPosition(new THREE.Vector3()).sub(B[a].getWorldPosition(new THREE.Vector3())).normalize();
    align[n].setFromUnitVectors(dir(TB, n, child), dir(SB, n, child).applyQuaternion(C));
  }
  for (const n in TB) { const m = /(Left|Right)Hand(Thumb|Index|Middle|Ring|Pinky)\d/.exec(n); if (m) { const h = Object.keys(TB).find(k => k.endsWith(m[1] + 'Hand')); if (h) align[n] = align[h].clone(); } }
  const order = []; TB.mixamorigHips.traverse(o => { if (o.isBone) order.push(o); });
  const hipsParentW = wq(TB.mixamorigHips.parent);
  const out = {}, mx = new THREE.AnimationMixer(srcScene);
  for (const name of names) {
    const clip = clips[name]; if (!clip) continue;
    const fps = 30, nF = Math.max(2, Math.round(clip.duration * fps) + 1);
    const act = mx.clipAction(clip); act.play();
    const times = [], vals = {}; for (const b of order) vals[b.name] = [];
    for (let f = 0; f < nF; f++) {
      const t = Math.min(clip.duration, f / fps); times.push(t); mx.setTime(t); srcScene.updateMatrixWorld(true);
      const W = {};
      for (const b of order) {
        const sb = /Hand(Thumb|Index|Middle|Ring|Pinky)\d/.test(b.name) && keepFingers ? null : SB[b.name];
        let w = sb ? C.clone().multiply(wq(sb).multiply(srcRest[b.name].clone().invert())).multiply(Ci).multiply(align[b.name]).multiply(tgtRest[b.name]) : null;
        const pw = b.parent && W[b.parent.name] ? W[b.parent.name] : (b === TB.mixamorigHips ? hipsParentW : wq(b.parent));
        if (!w) w = pw.clone().multiply(b.quaternion);
        W[b.name] = w;
        const L = pw.clone().invert().multiply(w);
        vals[b.name].push(L.x, L.y, L.z, L.w);
      }
    }
    act.stop();
    out[name] = { duration: clip.duration, times, tracks: order.map(b => [b.name, vals[b.name]]) };
    mx.setTime(0);
  }
  mx.stopAllAction(); mx.uncacheRoot(srcScene);
  for (const n in SB) SB[n].quaternion.copy(srcLocal0[n]);
  srcScene.updateMatrixWorld(true);
  return out;
}
function restFromBind(root) {
  root.updateMatrixWorld(true);
  let sm = null; root.traverse(o => { if (o.isSkinnedMesh && !sm) sm = o; }); if (!sm) return;
  const sk = sm.skeleton, target = new Map();
  sk.bones.forEach((b, i) => target.set(b, sm.bindMatrix.clone().multiply(sk.boneInverses[i].clone().invert())));
  const order = []; sk.bones.forEach(b => { let d = 0, p = b; while (p.parent) { d++; p = p.parent; } order.push([d, b]); }); order.sort((a, b) => a[0] - b[0]);
  const inv = new THREE.Matrix4(), loc = new THREE.Matrix4();
  for (const [, b] of order) { b.parent.updateMatrixWorld(true); loc.copy(inv.copy(b.parent.matrixWorld).invert()).multiply(target.get(b)); loc.decompose(b.position, b.quaternion, b.scale); b.updateMatrixWorld(true); }
  root.updateMatrixWorld(true);
  return fitSkeletonToMesh(root);
}
// MPFB exports can carry a skeleton that is offset AND scaled relative to its mesh (the inverse binds hide it
// at rest, but animation then rotates limbs about the wrong pivots). Fit a uniform scale + translation that
// maps each limb segment's midpoint onto the centroid of the vertices weighted to it, then rebuild the rest.
function fitSkeletonToMesh(root) {
  root.updateMatrixWorld(true);
  const meshes = []; root.traverse(o => { if (o.isSkinnedMesh) meshes.push(o); });
  const body = meshes.reduce((a, o) => (!a || o.geometry.attributes.position.count > a.geometry.attributes.position.count) ? o : a, null);
  const sk = body.skeleton, P = body.geometry.attributes.position, SI = body.geometry.attributes.skinIndex, SW = body.geometry.attributes.skinWeight;
  const idx = n => sk.bones.findIndex(b => b.name === 'mixamorig' + n);
  const segs = [['LeftUpLeg', 'LeftLeg'], ['LeftLeg', 'LeftFoot'], ['RightUpLeg', 'RightLeg'], ['RightLeg', 'RightFoot'], ['LeftArm', 'LeftForeArm'], ['LeftForeArm', 'LeftHand'], ['RightArm', 'RightForeArm'], ['RightForeArm', 'RightHand'], ['Neck', 'Head'], ['Spine', 'Spine1']];
  let M = [], C = [];
  for (const wmin of [0.55, 0.4, 0.28]) {
  M = []; C = [];
  for (const [a, b] of segs) {
    const ia = idx(a), ib = idx(b); if (ia < 0 || ib < 0) continue;
    const c = new THREE.Vector3(); let k = 0;
    for (const m of meshes) {
      const mi = m.skeleton.bones.findIndex(bb => bb.name === sk.bones[ia].name); if (mi < 0) continue;
      const MP = m.geometry.attributes.position, MI = m.geometry.attributes.skinIndex, MW = m.geometry.attributes.skinWeight;
      for (let i = 0; i < MP.count; i++) for (let j = 0; j < 4; j++) if (MI.getComponent(i, j) === mi && MW.getComponent(i, j) > wmin) { c.add(new THREE.Vector3().fromBufferAttribute(MP, i).applyMatrix4(m.bindMatrix)); k++; }
    }
    if (k < 6) continue;
    c.divideScalar(k);
    const pa = sk.bones[ia].getWorldPosition(new THREE.Vector3()), pb = sk.bones[ib].getWorldPosition(new THREE.Vector3());
    M.push(pa.add(pb).multiplyScalar(0.5)); C.push(c);
  }
  if (M.length >= 6) break;
  }
  if (M.length < 4) { console.log('  fit skeleton FAILED, segments', M.length); return false; }
  const mb = M.reduce((s, v) => s.add(v), new THREE.Vector3()).divideScalar(M.length), cb = C.reduce((s, v) => s.add(v), new THREE.Vector3()).divideScalar(C.length);
  let num = 0, den = 0; for (let i = 0; i < M.length; i++) { const dm = M[i].clone().sub(mb), dc = C[i].clone().sub(cb); num += dm.dot(dc); den += dm.lengthSq(); }
  const sc = num / den, t = cb.clone().sub(mb.clone().multiplyScalar(sc));
  if (Math.abs(sc - 1) < 0.03 && t.length() < 0.05) return false;
  // new world transforms: positions mapped, world rotations kept, unit scale
  const order = []; sk.bones.forEach(b => { let d = 0, p = b; while (p.parent) { d++; p = p.parent; } order.push([d, b]); }); order.sort((x, y) => x[0] - y[0]);
  const W = new Map();
  for (const [, b] of order) { const p = b.getWorldPosition(new THREE.Vector3()).multiplyScalar(sc).add(t); W.set(b, new THREE.Matrix4().compose(p, b.getWorldQuaternion(new THREE.Quaternion()), new THREE.Vector3(1, 1, 1))); }
  for (const [, b] of order) {
    const pw = W.get(b.parent) || (b.parent.updateMatrixWorld(true), b.parent.matrixWorld);
    new THREE.Matrix4().copy(pw).invert().multiply(W.get(b)).decompose(b.position, b.quaternion, b.scale);
  }
  root.updateMatrixWorld(true);
  for (const m of meshes) { m.skeleton.calculateInverses(); m.bindMatrix.copy(m.matrixWorld); m.bindMatrixInverse.copy(m.matrixWorld).invert(); }
  console.log('  fit skeleton: scale', sc.toFixed(3), 'shift', t.toArray().map(v => v.toFixed(2)).join(','), 'from', M.length, 'segments');
  return true;
}
// write the realigned inverse bind matrices back into every glTF skin
function writeInverseBinds(doc, scene) {
  scene.updateMatrixWorld(true);
  const B = boneMap(scene);
  for (const skin of doc.getRoot().listSkins()) {
    const joints = skin.listJoints(), arr = new Float32Array(joints.length * 16);
    joints.forEach((j, i) => { const b = B[j.getName()]; const m = b ? new THREE.Matrix4().copy(b.matrixWorld).invert() : new THREE.Matrix4(); arr.set(m.elements, i * 16); });
    const acc = skin.getInverseBindMatrices();
    if (acc) acc.setArray(arr); else skin.setInverseBindMatrices(doc.createAccessor().setType('MAT4').setArray(arr).setBuffer(doc.getRoot().listBuffers()[0]));
  }
}

// ---- texture conversion: webp -> jpeg (opaque) / png (alpha) ----
async function convertTextures(doc, alphaRe) {
  for (const tex of doc.getRoot().listTextures()) {
    if (tex.getMimeType() !== 'image/webp') continue;
    const img = sharp(Buffer.from(tex.getImage()));
    const meta = await img.metadata();
    const users = tex.listParents().filter(p => p.propertyType === 'Material');
    const alpha = meta.hasAlpha && (users.some(m => alphaRe.test(m.getName())) || /brow|lash|hair/i.test(tex.getName()));
    if (alpha) { tex.setImage(new Uint8Array(await img.png({ compressionLevel: 9 }).toBuffer())).setMimeType('image/png'); tex.setURI(tex.getName() + '.png'); }
    else { tex.setImage(new Uint8Array(await img.flatten({ background: '#808080' }).jpeg({ quality: 88 }).toBuffer())).setMimeType('image/jpeg'); tex.setURI(tex.getName() + '.jpg'); }
  }
  for (const e of doc.getRoot().listExtensionsUsed()) if (/webp|meshopt/i.test(e.extensionName)) e.dispose();
}
function fixMaterials(doc) {
  for (const m of doc.getRoot().listMaterials()) {
    const n = m.getName();
    if (/brow|lash|hair|eye_?lash/i.test(n)) { m.setAlphaMode('MASK').setAlphaCutoff(0.45).setDoubleSided(true); }
    else { m.setAlphaMode('OPAQUE'); }
    m.setMetallicFactor(0); if (m.getRoughnessFactor() < 0.45) m.setRoughnessFactor(0.62);
  }
}
function repairWeightsDoc(doc) {
  let fixed = 0;
  for (const mesh of doc.getRoot().listMeshes()) for (const prim of mesh.listPrimitives()) {
    const P = prim.getAttribute('POSITION'), J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0'); if (!J || !W) continue;
    const n = P.getCount(), good = [], bad = [], w = [0, 0, 0, 0], p = [0, 0, 0], q = [0, 0, 0];
    for (let i = 0; i < n; i++) { W.getElement(i, w); (w[0] + w[1] + w[2] + w[3] < 0.01 ? bad : good).push(i); }
    if (!bad.length || !good.length) continue;
    const stride = Math.max(1, Math.floor(good.length / 4000)), j = [0, 0, 0, 0];
    for (const i of bad) {
      P.getElement(i, p); let best = -1, bd = 1e9;
      for (let k = 0; k < good.length; k += stride) { P.getElement(good[k], q); const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2; if (d < bd) { bd = d; best = good[k]; } }
      J.setElement(i, J.getElement(best, j)); W.setElement(i, W.getElement(best, w));
    }
    fixed += bad.length;
  }
  return fixed;
}
// write corrected rests (and inverse binds) from the three.js scene back into the glTF document
const sanitize = n => n.replace(/\s/g, '_').replace(/[\[\]\.:\/]/g, '');
function sanitizeNames(doc) { for (const n of doc.getRoot().listNodes()) n.setName(sanitize(n.getName())); }
function writeRests(doc, scene) {
  const B = boneMap(scene);
  sanitizeNames(doc);
  for (const node of doc.getRoot().listNodes()) {
    const b = B[node.getName()]; if (!b) continue;
    node.setTranslation(b.position.toArray()).setRotation(b.quaternion.toArray()).setScale(b.scale.toArray());
  }
}
function addAnimations(doc, clips) {
  const root = doc.getRoot(), buf = root.listBuffers()[0];
  const byName = {}; for (const n of root.listNodes()) byName[n.getName()] = n;
  for (const a of root.listAnimations()) a.dispose();
  for (const [name, c] of Object.entries(clips)) {
    const anim = doc.createAnimation(name);
    const input = doc.createAccessor(name + '_t').setType('SCALAR').setArray(new Float32Array(c.times)).setBuffer(buf);
    for (const [bone, vals] of c.tracks) {
      const node = byName[bone]; if (!node) continue;
      const out = doc.createAccessor().setType('VEC4').setArray(new Float32Array(vals)).setBuffer(buf);
      const s = doc.createAnimationSampler().setInput(input).setOutput(out).setInterpolation('LINEAR');
      anim.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(node).setTargetPath('rotation').setSampler(s));
    }
  }
}

// ---- sources ----
const A = path.join(SRC_DIR, 'public/assets');
const xbotBuf = b64(path.join(A, 'model-xbot.js')), soldierBuf = b64(path.join(A, 'model-soldier.js')), michelleBuf = b64(path.join(A, 'model-michelle.js'));
const xbot = await parseThree(xbotBuf), soldier = await parseThree(soldierBuf), michelle = await parseThree(michelleBuf);
const clipsOf = g => { const o = {}; for (const c of g.animations) o[c.name] = c; return o; };
const xc = clipsOf(xbot), sc = clipsOf(soldier), mc = clipsOf(michelle);
console.log('xbot clips', Object.keys(xc).join(','), '| soldier', Object.keys(sc).join(','), '| michelle', Object.keys(mc).join(','));
const civClips = { Idle: xc.idle, Walk: xc.walk, Run: xc.run, Agree: xc.agree, HeadShake: xc.headShake, Sneak: xc.sneak_pose, Sad: xc.sad_pose };

const manifest = [];
async function bake(id, buf, { src, srcClips, names, samba = true, keepFingers = true, kind, fixRest = true }) {
  const g = await parseThree(buf);
  const doc = await io.readBinary(new Uint8Array(buf));
  const fixed = repairWeightsDoc(doc);
  const moved = fixRest ? restFromBind(g.scene) : false;
  if (fixRest) writeRests(doc, g.scene); else sanitizeNames(doc);
  if (moved) writeInverseBinds(doc, g.scene);
  const clips = retargetClips(src.scene, g.scene, srcClips, names, keepFingers);
  if (samba && mc.SambaDance) Object.assign(clips, retargetClips(michelle.scene, g.scene, { Samba: mc.SambaDance }, ['Samba'], keepFingers));
  addAnimations(doc, clips);
  await convertTextures(doc, /brow|lash|hair/i);
  fixMaterials(doc);
  const bbox = new THREE.Box3().setFromObject(g.scene);
  const out = path.join(OUT, id + '.glb');
  await io.write(out, doc);
  const face = facingOf(g.scene);
  manifest.push({ id, kind, height: +(bbox.max.y - bbox.min.y).toFixed(3), face, clips: Object.keys(clips), fixedWeights: fixed });
  console.log(id, 'h', (bbox.max.y - bbox.min.y).toFixed(2), 'face', face, 'clips', Object.keys(clips).join(','), 'kb', Math.round(fs.statSync(out).size / 1024));
}

// protagonists: Rafa (Soldier rig) and Frida (Michelle rig)
await bake('rafa', soldierBuf, { src: xbot, srcClips: civClips, names: Object.keys(civClips), kind: 'hero_m', keepFingers: false, fixRest: false });
await bake('frida', michelleBuf, { src: xbot, srcClips: civClips, names: Object.keys(civClips), kind: 'hero_f', keepFingers: false, fixRest: false });
// MPFB pedestrians
const pedList = JSON.parse(/=(\[.*\]);?/s.exec(fs.readFileSync(path.join(A, 'peds/index.js'), 'utf8'))[1]);
for (const p of pedList) {
  await bake(p.id, b64(path.join(A, 'peds', p.id + '.js')), { src: xbot, srcClips: civClips, names: Object.keys(civClips), kind: 'ped' });
  Object.assign(manifest[manifest.length - 1], { g: p.g, age: p.age, parts: p.parts });
}
fs.writeFileSync(path.join(OUT, 'characters.json'), JSON.stringify(manifest, null, 1));

// vehicles: decode + textures, keep node names (body, wheel_FL...)
const carList = JSON.parse(/=(\[.*\]);?/s.exec(fs.readFileSync(path.join(A, 'cars/index.js'), 'utf8'))[1]);
const carOut = path.join(OUT, '..', 'vehicles'); fs.mkdirSync(carOut, { recursive: true });
for (const c of carList) {
  const doc = await io.readBinary(new Uint8Array(b64(path.join(A, 'cars', c.id + '.js'))));
  await convertTextures(doc, /glass|window/i);
  for (const m of doc.getRoot().listMaterials()) if (m.getAlphaMode() === 'BLEND' && !/glass|window/i.test(m.getName())) m.setAlphaMode('OPAQUE');
  await io.write(path.join(carOut, c.id + '.glb'), doc);
  console.log('car', c.id, Math.round(fs.statSync(path.join(carOut, c.id + '.glb')).size / 1024), 'kb');
}
fs.writeFileSync(path.join(carOut, 'vehicles.json'), JSON.stringify(carList, null, 1));
