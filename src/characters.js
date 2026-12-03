import * as THREE from 'three';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { lerp } from './config.js';

let SRC = null; // { male: {scene, clips}, female: {scene, clips} }


const boneMap = root => { const m = {}; root.traverse(o => { if (o.isBone) m[o.name] = o; }); return m; };
const wq = o => o.getWorldQuaternion(new THREE.Quaternion());
function facingOf(root) { root.updateMatrixWorld(true); const B = boneMap(root); const t = new THREE.Vector3(), h = new THREE.Vector3(); B.mixamorigLeftToeBase.getWorldPosition(t); B.mixamorigHips.getWorldPosition(h); return Math.sign(t.z - h.z) || 1; }
// World-space retarget of Mixamo clips between rigs whose rest orientations differ (Soldier -> Michelle, Soldier -> MPFB peds)
export function retargetClips(srcGltf, tgtScene, clips, names, keepFingers = false) {
  const SB = boneMap(srcGltf.scene), TB = boneMap(tgtScene);
  srcGltf.scene.updateMatrixWorld(true); tgtScene.updateMatrixWorld(true);
  const sFace = facingOf(srcGltf.scene), tFace = facingOf(tgtScene);
  const C = sFace === tFace ? new THREE.Quaternion() : new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI), Ci = C.clone().invert();
  const srcRest = {}, tgtRest = {}, srcLocal0 = {};
  for (const n in SB) { srcRest[n] = wq(SB[n]); srcLocal0[n] = SB[n].quaternion.clone(); }
  for (const n in TB) tgtRest[n] = wq(TB[n]);
  // arm-chain rest alignment: A-pose targets (MakeHuman) driven by T-pose Mixamo clips.
  // Only the arm chain differs between the two rests, so only those bones are corrected.
  const align = {};
  for (const n in TB) {
    align[n] = new THREE.Quaternion();
    if (!/(Left|Right)(Arm|ForeArm|Hand)$/.test(n) || !SB[n]) continue;
    const child = n.endsWith('Arm') && !n.endsWith('ForeArm') ? n.replace('Arm', 'ForeArm') : n.endsWith('ForeArm') ? n.replace('ForeArm', 'Hand') : n.replace('Hand', 'HandMiddle1');
    if (!TB[child] || !SB[child]) continue;
    const dir = (B, a, b) => B[b].getWorldPosition(new THREE.Vector3()).sub(B[a].getWorldPosition(new THREE.Vector3())).normalize();
    align[n].setFromUnitVectors(dir(TB, n, child), dir(SB, n, child).applyQuaternion(C));
  }
  // fingers inherit their hand's correction so they stay rigid relative to the palm
  for (const n in TB) { const m = /(Left|Right)Hand(Thumb|Index|Middle|Ring|Pinky)\d/.exec(n); if (m) { const h = Object.keys(TB).find(k => k.endsWith(m[1] + 'Hand')); if (h) align[n] = align[h].clone(); } }
  const order = []; TB.mixamorigHips.traverse(o => { if (o.isBone) order.push(o); });
  const hipsParentW = wq(TB.mixamorigHips.parent);
  // hips height ratio so root motion (bob) scales to the target's leg length
  const sh = new THREE.Vector3(), th = new THREE.Vector3(); SB.mixamorigHips.getWorldPosition(sh); TB.mixamorigHips.getWorldPosition(th);
  const out = {}, mx = new THREE.AnimationMixer(srcGltf.scene);
  for (const name of names) {
    const clip = clips[name]; if (!clip) continue; const fps = 30, nF = Math.max(2, Math.round(clip.duration * fps) + 1);
    const act = mx.clipAction(clip); act.play();
    const times = [], vals = {}; for (const b of order) vals[b.name] = [];
    for (let f = 0; f < nF; f++) {
      const t = Math.min(clip.duration, f / fps); times.push(t); mx.setTime(t); srcGltf.scene.updateMatrixWorld(true);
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
    out[name] = new THREE.AnimationClip(name, clip.duration, order.map(b => new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', times, vals[b.name])));
  }
  mx.stopAllAction(); mx.uncacheRoot(srcGltf.scene);
  for (const n in SB) SB[n].quaternion.copy(srcLocal0[n]);
  srcGltf.scene.updateMatrixWorld(true);
  return out;
}

// Register an MPFB-generated pedestrian (metric scale, real height kept) as a Character kind
export const PED_KINDS = [];
// Real people only: map placeholder kinds ('civ' mannequin, 'male'/'female' hero rigs) to a loaded pedestrian
// model of the right gender. Heroes (Rafa/Frida) are created directly and never pass through this.
export function realKind(kind, gender) {
  if (!PED_KINDS.length) return kind === 'civ' ? 'male' : kind;
  const list = window.__PED_LIST || [];
  const g = gender || (kind === 'female' ? 'f' : kind === 'male' ? 'm' : null);
  const pool = PED_KINDS.filter(id => !g || (list.find(p => p.id === id) || {}).g === g);
  const from = pool.length ? pool : PED_KINDS;
  return from[(Math.random() * from.length) | 0];
}
if (typeof window !== 'undefined') window.__chr = { facingOf, get SRC() { return SRC; } };
export const isPed = k => !!SRC?.[k]?.ped;
// Rebuild a skeleton's rest transforms from its inverse bind matrices (how Blender reads glTF skins).
// MPFB exports can carry bone node TRS that disagree with the bind; the bind is the truth.
function restFromBind(root) {
  root.updateMatrixWorld(true);
  let sm = null; root.traverse(o => { if (o.isSkinnedMesh && !sm) sm = o; }); if (!sm) return;
  const sk = sm.skeleton, target = new Map();
  sk.bones.forEach((b, i) => target.set(b, sm.bindMatrix.clone().multiply(sk.boneInverses[i].clone().invert())));
  const order = []; sk.bones.forEach(b => { let d = 0, p = b; while (p.parent) { d++; p = p.parent; } order.push([d, b]); }); order.sort((a, b) => a[0] - b[0]);
  const inv = new THREE.Matrix4(), loc = new THREE.Matrix4();
  for (const [, b] of order) {
    b.parent.updateMatrixWorld(true);
    loc.copy(inv.copy(b.parent.matrixWorld).invert()).multiply(target.get(b));
    loc.decompose(b.position, b.quaternion, b.scale); b.updateMatrixWorld(true);
  }
  root.updateMatrixWorld(true);
  fitSkeletonToMesh(root);
}
// MPFB exports can carry a skeleton that is offset AND scaled (~12% small) relative to its mesh. The inverse
// binds hide it at rest, but animation then rotates limbs about the wrong pivots and stretches arms and legs.
// Fit a uniform scale + translation mapping each limb segment's midpoint onto the centroid of the vertices
// weighted to it (all skinned parts together), then rebuild rest poses and inverse binds.
function fitSkeletonToMesh(root) {
  root.updateMatrixWorld(true);
  const meshes = []; root.traverse(o => { if (o.isSkinnedMesh) meshes.push(o); });
  if (!meshes.length) return false;
  const sk = meshes.reduce((a, o) => (!a || o.geometry.attributes.position.count > a.geometry.attributes.position.count) ? o : a, null).skeleton;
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
  if (M.length < 4) return false;
  const mb = M.reduce((s, v) => s.add(v), new THREE.Vector3()).divideScalar(M.length), cb = C.reduce((s, v) => s.add(v), new THREE.Vector3()).divideScalar(C.length);
  let num = 0, den = 0; for (let i = 0; i < M.length; i++) { const dm = M[i].clone().sub(mb), dc = C[i].clone().sub(cb); num += dm.dot(dc); den += dm.lengthSq(); }
  const sc = num / den, t = cb.clone().sub(mb.clone().multiplyScalar(sc));
  if (Math.abs(sc - 1) < 0.03 && t.length() < 0.05) return false;
  const order = []; sk.bones.forEach(b => { let d = 0, p = b; while (p.parent) { d++; p = p.parent; } order.push([d, b]); }); order.sort((x, y) => x[0] - y[0]);
  const W = new Map();
  for (const [, b] of order) W.set(b, new THREE.Matrix4().compose(b.getWorldPosition(new THREE.Vector3()).multiplyScalar(sc).add(t), b.getWorldQuaternion(new THREE.Quaternion()), new THREE.Vector3(1, 1, 1)));
  for (const [, b] of order) {
    const pw = W.get(b.parent) || (b.parent.updateMatrixWorld(true), b.parent.matrixWorld);
    new THREE.Matrix4().copy(pw).invert().multiply(W.get(b)).decompose(b.position, b.quaternion, b.scale);
  }
  root.updateMatrixWorld(true);
  for (const m of meshes) { m.skeleton.calculateInverses(); m.bindMatrix.copy(m.matrixWorld); m.bindMatrixInverse.copy(m.matrixWorld).invert(); }
  return true;
}
// Vertices that lost every bone weight collapse to the origin under skinning (ribbon artifacts).
// Give each one the weights of its nearest properly weighted vertex.
function repairWeights(root) {
  let fixed = 0;
  root.traverse(o => {
    if (!o.isSkinnedMesh) return;
    const P = o.geometry.attributes.position, SI = o.geometry.attributes.skinIndex, SW = o.geometry.attributes.skinWeight;
    const bad = [], good = [];
    for (let i = 0; i < P.count; i++) { const w = SW.getX(i) + SW.getY(i) + SW.getZ(i) + SW.getW(i); (w < 0.01 ? bad : good).push(i); }
    if (!bad.length || !good.length) return;
    const stride = Math.max(1, Math.floor(good.length / 4000));
    for (const i of bad) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i); let best = -1, bd = 1e9;
      for (let k = 0; k < good.length; k += stride) { const j = good[k]; const d = (P.getX(j) - x) ** 2 + (P.getY(j) - y) ** 2 + (P.getZ(j) - z) ** 2; if (d < bd) { bd = d; best = j; } }
      for (let c = 0; c < 4; c++) { SI.setComponent(i, c, SI.getComponent(best, c)); SW.setComponent(i, c, SW.getComponent(best, c)); }
    }
    SI.needsUpdate = SW.needsUpdate = true; fixed += bad.length;
  });
  if (fixed) console.log('[ped] repaired weights on', fixed, 'vertices');
}
export function registerPed(id, gltf, maleGltf, info) {
  const root = gltf.scene;
  repairWeights(root);
  restFromBind(root);
  root.traverse(o => {
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false;
    const m = o.material; if (!m) return;
    if (m.transparent || m.alphaTest > 0 || /brow|hair|lash/i.test(o.name + m.name)) { m.transparent = false; m.alphaTest = 0.45; m.depthWrite = true; m.side = THREE.DoubleSide; }
    m.metalness = 0; if (m.roughness < 0.45) m.roughness = 0.6;
    if (/body/i.test(m.name)) { m.roughness = 0.52; }
  });
  const src = SRC.civ && SRC.civGltf ? SRC.civGltf : maleGltf, srcClips = SRC.civ && SRC.civGltf ? SRC.civ.clips : SRC.male.clips;
  const clips = retargetClips(src, root, srcClips, ['Idle', 'Walk', 'Run'], true);
  SRC[id] = { scene: root, scale: 1, faceYaw: facingOf(root) < 0 ? Math.PI : 0, clips, ped: true, info };
  PED_KINDS.push(id);
}

export function prepareCharacters(maleGltf, femaleGltf, civGltf) {
  const fix = (gltf) => {
    const root = gltf.scene;
    root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false; if (o.name.includes('visor')) o.visible = false; } });
    const box = new THREE.Box3().setFromObject(root); const h = box.max.y - box.min.y;
    return { scene: root, scale: 1.78 / h };
  };
  const male = fix(maleGltf), female = fix(femaleGltf);
  const clips = {};
  for (const c of maleGltf.animations) clips[c.name] = c;
  const fclips = retargetClips(maleGltf, femaleGltf.scene, clips, ['Idle', 'Walk', 'Run']);
  male.faceYaw = facingOf(maleGltf.scene) < 0 ? Math.PI : 0; female.faceYaw = facingOf(femaleGltf.scene) < 0 ? Math.PI : 0;
  const samba = femaleGltf.animations.find(a => a.name === 'SambaDance'); if (samba) fclips.Samba = samba;
  const female2 = { ...female, scale: 1.68 / (1.78 / female.scale) };
  SRC = { male: { ...male, clips }, female: { ...female2, clips: fclips } };
  if (civGltf) {
    const civ = fix(civGltf); const cc = {}; for (const a of civGltf.animations) cc[a.name] = a;
    civ.faceYaw = facingOf(civGltf.scene) < 0 ? Math.PI : 0;
    SRC.civGltf = civGltf; SRC.civ = { ...civ, clips: { Idle: cc.idle, Walk: cc.walk, Run: cc.run, Agree: cc.agree, Shake: cc.headShake } };
  }
}

const tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3();

export class Character {
  static all = new Set();
  constructor(scene, kind = 'male', tint = null) {
    const src = SRC[kind]; this.kind = kind; this.scene = scene;
    this.root = new THREE.Group(); this.root.rotation.order = 'YXZ';
    this.model = skClone(src.scene); this.model.scale.setScalar(src.scale); this.model.rotation.y = src.faceYaw ?? Math.PI;
    this.mats = [];
    this.model.traverse(o => {
      if (o.isMesh || o.isSkinnedMesh) {
        o.material = o.material.clone(); this.mats.push(o.material);
        if (tint && !src.ped) o.material.color.copy(tint);
        if (o.material.map && !src.ped) { o.material.emissiveMap = o.material.map; o.material.emissive = new THREE.Color(0x3a3a3a); }
        if (kind === 'civ') { o.material.roughness = 0.75; o.material.metalness = 0.05; }
        o.castShadow = true; o.frustumCulled = false;
      }
    });
    this.root.add(this.model); scene.add(this.root); Character.all.add(this);
    this.mixer = new THREE.AnimationMixer(this.model);
    this.actions = {};
    for (const n of ['Idle', 'Walk', 'Run']) { const a = this.mixer.clipAction(src.clips[n]); a.play(); a.setEffectiveWeight(n === 'Idle' ? 1 : 0); this.actions[n] = a; }
    if (src.clips.Samba) { this.danceAct = this.mixer.clipAction(src.clips.Samba); }
    this.bones = {};
    this.model.traverse(o => { if (o.isBone) this.bones[o.name.replace('mixamorig:', '').replace('mixamorig', '')] = o; });
    this.pos = this.root.position; this.yaw = 0; this.vel = new THREE.Vector3(); this.vy = 0; this.onGround = true;
    this.health = 100; this.armor = 0; this.dead = false; this.deadT = 0; this.speedAnim = 0;
    this.aimDir = null; this.weaponMesh = null; this.r = 0.38;
    this.mixer.update(Math.random());
  }
  startDance() { if (!this.danceAct) return; this.dancing = true; this.danceAct.reset().play(); this.danceAct.time = Math.random() * 5; this.danceAct.setEffectiveWeight(1); for (const a of Object.values(this.actions)) a.setEffectiveWeight(0); }
  stopDance() { if (!this.dancing) return; this.dancing = false; this.danceAct.stop(); }
  setTint(c, c2) {
    if (SRC[this.kind]?.ped) return;
    for (const m of this.mats) { if (this.kind === 'civ' && /Joints/i.test(m.name)) m.color.copy(c2 || new THREE.Color(c).multiplyScalar(0.35)); else m.color.copy(c); }
  }
  attachWeapon(kind) {
    if (this.weaponMesh) { this.weaponMesh.parent?.remove(this.weaponMesh); this.weaponMesh = null; }
    if (!kind || kind === 'fists') return;
    const hand = this.bones.RightHand; if (!hand) return;
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.7, roughness: 0.35 });
    if (kind === 'pistol') { const b = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.12, 0.2), mat); b.position.set(0, 0.03, 0.06); const gr = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.05), mat); gr.position.set(0, -0.04, -0.01); g.add(b, gr); }
    else { const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.42), mat); b.position.set(0, 0.03, 0.12); const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.18, 0.05), mat); m2.position.set(0, -0.08, 0.08); g.add(b, m2); }
    hand.add(g);
    // compensate bone world scale
    hand.updateWorldMatrix(true, false); const ws = new THREE.Vector3(); hand.getWorldScale(ws); const rs = this.root.scale.x;
    g.scale.setScalar(rs / ws.x);
    g.position.set(0, 0.08 / ws.x * rs, 0.03 / ws.x * rs);
    g.rotation.set(Math.PI / 2, 0, 0);
    this.weaponMesh = g;
  }
  animate(dt, planarSpeed) {
    if (this.dead) return;
    if (this.dancing) { this.mixer.update(dt); this.root.rotation.y = this.yaw; return; }
    this.speedAnim = lerp(this.speedAnim, planarSpeed, 1 - Math.exp(-10 * dt));
    const s = this.speedAnim;
    const wWalk = s < 2.2 ? Math.min(s / 1.2, 1) : Math.max(0, 1 - (s - 2.2) / 2.2);
    const wRun = s < 2.2 ? 0 : Math.min((s - 2.2) / 2.2, 1);
    const wIdle = Math.max(0, 1 - wWalk - wRun);
    this.actions.Idle.setEffectiveWeight(wIdle); this.actions.Walk.setEffectiveWeight(wWalk); this.actions.Run.setEffectiveWeight(wRun);
    this.actions.Walk.timeScale = s < 2.2 ? Math.max(0.6, s / 1.5) : 1;
    this.actions.Run.timeScale = Math.max(0.8, Math.min(2.15, s / 5.8));
    if (this.backpedal) { this.actions.Walk.timeScale *= -1; this.actions.Run.timeScale *= -1; } // stepping backwards
    // detail level from perf.lodCharacters: off-screen people skip posing, distant ones pose at half rate
    if (this._lod === 2) { this._lodDt = (this._lodDt || 0) + dt; }
    else if (this._lod === 1) { this._lodDt = (this._lodDt || 0) + dt; if ((this._lodTick = (this._lodTick || 0) + 1) % 2 === 0) { this.mixer.update(this._lodDt); this._lodDt = 0; } }
    else { this.mixer.update(dt + (this._lodDt || 0)); this._lodDt = 0; }
    this.root.rotation.y = this.yaw;
    if (this.lean > 0.01) { for (const [n, k] of [['Spine', 0.45], ['Spine1', 0.4], ['Spine2', 0.3], ['Neck', 0.25]]) { const b = this.bones[n]; if (b) b.rotateX(this.lean * k); } } // bend down (petting)
    if (this.talkT > 0) { // talking: the head moves with the words, a little shoulder and hand
      this.talkT -= dt; const t = (this._tp = (this._tp || 0) + dt), b = this.bones;
      if (b.Neck) { b.Neck.rotateX(Math.sin(t * 7.1) * 0.05 + Math.sin(t * 2.3) * 0.03); b.Neck.rotateY(Math.sin(t * 1.7) * 0.08); }
      if (b.Head) b.Head.rotateX(Math.sin(t * 11.3) * 0.03);
      if (b.RightForeArm && !this.aimDir && this.speedAnim < 0.5) b.RightForeArm.rotateX(-0.25 - Math.max(0, Math.sin(t * 2.6)) * 0.35);
    }
    if (this.aimDir) this.applyAim(this.aimDir);
  }
  // point right arm chain along world direction
  applyAim(dir) {
    const chain = [['RightArm', 'RightForeArm'], ['RightForeArm', 'RightHand']];
    this.root.updateMatrixWorld(true);
    for (const [bn, cn] of chain) {
      const bone = this.bones[bn], child = this.bones[cn]; if (!bone || !child) continue;
      bone.getWorldQuaternion(tmpQ);
      tmpV.copy(child.position).normalize().applyQuaternion(tmpQ);
      tmpQ2.setFromUnitVectors(tmpV, dir);
      const newWorld = tmpQ2.multiply(tmpQ);
      bone.parent.getWorldQuaternion(tmpQ).invert();
      bone.quaternion.copy(tmpQ.multiply(newWorld));
      bone.updateMatrixWorld(true);
    }
    // torso slight twist toward aim
  }
  die(fromDir) {
    if (this.dead) return; this.dead = true; this.deadT = 0; this.health = 0;
    this.fallAxis = new THREE.Vector3(fromDir ? fromDir.z : 1, 0, fromDir ? -fromDir.x : 0).normalize();
  }
  updateDeath(dt) {
    if (!this.dead) return;
    this.deadT += dt; const t = Math.min(this.deadT / 0.55, 1);
    const ease = t * t * (3 - 2 * t);
    this.root.quaternion.setFromAxisAngle(this.fallAxis, ease * Math.PI / 2 * 0.98).multiply(tmpQ.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw));
    this.root.position.y = ease * 0.15;
  }
  remove() { this.scene.remove(this.root); Character.all.delete(this); }
}

// ---------------- accessories & outfits (uniqueness for NPCs and the wardrobe) ----------------
const ACC_MAT = {};
const accMat = (c, rough = 0.7, metal = 0) => (ACC_MAT[c + ':' + rough] ||= new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: metal }));
export const HATS = ['none', 'cap', 'sunhat', 'beanie', 'bucket'];
export const GLASSES = ['none', 'aviators', 'round', 'shield'];
export const BAGS = ['none', 'backpack', 'tote', 'crossbody'];
function boneAttach(ch, boneName, mesh, off, scl = 1) {
  const bone = ch.bones[boneName]; if (!bone) return null;
  const saveYaw = ch.root.rotation.y, saveX = ch.root.rotation.x; ch.root.updateMatrixWorld(true);
  const bw = bone.matrixWorld.clone(); const rq = ch.root.getWorldQuaternion(new THREE.Quaternion()); const rs = ch.root.scale.x;
  const bp = new THREE.Vector3().setFromMatrixPosition(bw).add(new THREE.Vector3(off[0], off[1], off[2]).multiplyScalar(rs).applyQuaternion(rq));
  const desired = new THREE.Matrix4().compose(bp, rq, new THREE.Vector3(rs * scl, rs * scl, rs * scl));
  const local = bw.clone().invert().multiply(desired);
  const g = new THREE.Group(); g.add(mesh); local.decompose(g.position, g.quaternion, g.scale); bone.add(g); return g;
}
export function setAccessories(ch, o) {
  for (const a of ch.acc || []) a.parent?.remove(a); ch.acc = [];
  const add = (m) => m && ch.acc.push(m);
  const hc = o.hatColor ?? 0x222222;
  const fem = ch.kind === 'female';
  const hy = fem ? 0.27 : ch.kind === 'civ' ? 0.19 : 0.2; const hs = fem ? 1.25 : 1; // head-top offset, hat scale (Frida's hair is big)
  if (o.hat === 'cap') { const g = new THREE.Group(); const crown = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), accMat(hc)); const brim = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.012, 0.12), accMat(hc)); brim.position.set(0, 0.005, 0.11); g.add(crown, brim); add(boneAttach(ch, 'Head', g, [0, hy - 0.03, 0.01], hs)); }
  if (o.hat === 'sunhat') { const g = new THREE.Group(); const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.01, 18), accMat(hc, 0.9)); const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.09, 14), accMat(hc, 0.9)); crown.position.y = 0.045; g.add(brim, crown); add(boneAttach(ch, 'Head', g, [0, hy - 0.02, 0], hs)); }
  if (o.hat === 'beanie') { const m = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.6), accMat(hc, 0.95)); add(boneAttach(ch, 'Head', m, [0, hy - 0.05, 0], hs)); }
  if (o.hat === 'bucket') { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.1, 14, 1, true), accMat(hc, 0.9)); m.material.side = THREE.DoubleSide; add(boneAttach(ch, 'Head', m, [0, hy - 0.02, 0], hs)); }
  const gc = o.glassColor ?? 0x111111;
  if (o.glasses && o.glasses !== 'none') {
    const g = new THREE.Group(); const lensMat = new THREE.MeshPhysicalMaterial({ color: gc, roughness: 0.05, metalness: 0.6 });
    if (o.glasses === 'shield') { const l = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.04, 0.01), lensMat); g.add(l); }
    else for (const sx of [-1, 1]) { const l = new THREE.Mesh(o.glasses === 'round' ? new THREE.CylinderGeometry(0.027, 0.027, 0.008, 12) : new THREE.BoxGeometry(0.055, 0.035, 0.008), lensMat); if (o.glasses === 'round') l.rotation.x = Math.PI / 2; l.position.x = sx * 0.034; g.add(l); }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.006, 0.006), accMat(0xc8a050, 0.3, 1)); bridge.position.y = 0.012; g.add(bridge);
    add(boneAttach(ch, 'Head', g, [0, fem ? 0.1 : 0.09, fem ? 0.115 : 0.105]));
  }
  const bc = o.bagColor ?? 0x6a4a2a;
  if (o.bag === 'backpack') { const m = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.13), accMat(bc, 0.8)); add(boneAttach(ch, 'Spine2', m, [0, 0, -0.17])); }
  if (o.bag === 'tote') { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 0.28), accMat(bc, 0.8)); add(boneAttach(ch, 'LeftShoulder', m, [0.14, -0.3, 0])); }
  if (o.bag === 'crossbody') { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.05), accMat(bc, 0.6)); add(boneAttach(ch, 'Hips', m, [0.13, 0.05, 0.1])); }
  if (o.phone) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.07, 0.008), accMat(0x111111, 0.2, 0.5)); add(boneAttach(ch, 'RightHand', m, [0, 0.08, 0.03])); }
}
const HAT_COLS = [0xffffff, 0x111111, 0xff4f8b, 0x2ad4c4, 0xf2d7a0, 0x1c3d6e, 0xe8402a, 0xffc145];
export function randomLook(rng = Math.random) {
  const p = a => a[Math.floor(rng() * a.length)];
  return {
    tint: new THREE.Color().setHSL(rng(), 0.15 + rng() * 0.25, 0.72 + rng() * 0.22),
    tint2: new THREE.Color().setHSL(rng(), 0.2 + rng() * 0.5, 0.15 + rng() * 0.35),
    hat: rng() < 0.45 ? p(HATS.slice(1)) : 'none', hatColor: p(HAT_COLS),
    glasses: rng() < 0.45 ? p(GLASSES.slice(1)) : 'none', glassColor: p([0x111111, 0x3a1f10, 0x123a5a, 0x8a1f4a]),
    bag: rng() < 0.4 ? p(BAGS.slice(1)) : 'none', bagColor: p([0x6a4a2a, 0x111111, 0xd9c8a8, 0xff4f8b, 0x2a6a4a]),
    scale: [0.9 + rng() * 0.2, 0.92 + rng() * 0.14],
  };
}
export function applyLook(ch, look) {
  if (SRC[ch.kind]?.ped) { setAccessories(ch, { hat: 'none', glasses: 'none', bag: 'none', phone: look.phone }); return; }
  ch.setTint(look.tint, look.tint2); setAccessories(ch, look);
  if (look.scale) ch.root.scale.set(look.scale[0], look.scale[1], look.scale[0]);
}
