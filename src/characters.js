import * as THREE from 'three';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { lerp } from './config.js';

let SRC = null; // { male: {scene, clips}, female: {scene, clips} }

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
  // female uses male clips: world-space retarget between the two Mixamo rigs (their rest orientations differ)
  const fclips = {};
  const boneMap = root => { const m = {}; root.traverse(o => { if (o.isBone) m[o.name] = o; }); return m; };
  const SB = boneMap(maleGltf.scene), TB = boneMap(femaleGltf.scene);
  maleGltf.scene.updateMatrixWorld(true); femaleGltf.scene.updateMatrixWorld(true);
  const wq = o => o.getWorldQuaternion(new THREE.Quaternion());
  const facing = (B, root) => { const t = new THREE.Vector3(), h = new THREE.Vector3(); B.mixamorigLeftToeBase.getWorldPosition(t); B.mixamorigHips.getWorldPosition(h); return Math.sign(t.z - h.z) || 1; };
  const sFace = facing(SB), tFace = facing(TB);
  male.faceYaw = sFace < 0 ? Math.PI : 0; female.faceYaw = tFace < 0 ? Math.PI : 0;
  const C = sFace === tFace ? new THREE.Quaternion() : new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI), Ci = C.clone().invert();
  const srcRest = {}, tgtRest = {}, srcLocal0 = {};
  for (const n in SB) { srcRest[n] = wq(SB[n]); srcLocal0[n] = SB[n].quaternion.clone(); }
  for (const n in TB) tgtRest[n] = wq(TB[n]);
  const order = []; TB.mixamorigHips.traverse(o => { if (o.isBone) order.push(o); });
  const hipsParentW = wq(TB.mixamorigHips.parent);
  const mx = new THREE.AnimationMixer(maleGltf.scene);
  for (const name of ['Idle', 'Walk', 'Run']) {
    const clip = clips[name]; const fps = 30, nF = Math.max(2, Math.round(clip.duration * fps) + 1);
    const act = mx.clipAction(clip); act.play();
    const times = [], vals = {}; for (const b of order) vals[b.name] = [];
    for (let f = 0; f < nF; f++) {
      const t = Math.min(clip.duration, f / fps); times.push(t); mx.setTime(t); maleGltf.scene.updateMatrixWorld(true);
      const W = {};
      for (const b of order) {
        const sb = SB[b.name];
        let w;
        if (sb) { const D = wq(sb).multiply(srcRest[b.name].clone().invert()); w = C.clone().multiply(D).multiply(Ci).multiply(tgtRest[b.name]); }
        else w = null;
        const pw = b.parent && W[b.parent.name] ? W[b.parent.name] : (b === TB.mixamorigHips ? hipsParentW : wq(b.parent));
        if (!w) w = pw.clone().multiply(b.quaternion);
        W[b.name] = w;
        const L = pw.clone().invert().multiply(w);
        vals[b.name].push(L.x, L.y, L.z, L.w);
      }
    }
    act.stop();
    const tracks = order.map(b => new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', times, vals[b.name]));
    fclips[name] = new THREE.AnimationClip(name, clip.duration, tracks);
  }
  mx.stopAllAction(); mx.uncacheRoot(maleGltf.scene);
  for (const n in SB) SB[n].quaternion.copy(srcLocal0[n]);
  maleGltf.scene.updateMatrixWorld(true);
  const samba = femaleGltf.animations.find(a => a.name === 'SambaDance'); if (samba) fclips.Samba = samba;
  const female2 = { ...female, scale: 1.68 / (1.78 / female.scale) };
  SRC = { male: { ...male, clips }, female: { ...female2, clips: fclips } };
  if (civGltf) {
    const civ = fix(civGltf); const cc = {}; for (const a of civGltf.animations) cc[a.name] = a;
    const CB = boneMap(civGltf.scene); civGltf.scene.updateMatrixWorld(true);
    civ.faceYaw = facing(CB) < 0 ? Math.PI : 0;
    SRC.civ = { ...civ, clips: { Idle: cc.idle, Walk: cc.walk, Run: cc.run, Agree: cc.agree, Shake: cc.headShake } };
  }
}

const tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3();

export class Character {
  constructor(scene, kind = 'male', tint = null) {
    const src = SRC[kind]; this.kind = kind; this.scene = scene;
    this.root = new THREE.Group(); this.root.rotation.order = 'YXZ';
    this.model = skClone(src.scene); this.model.scale.setScalar(src.scale); this.model.rotation.y = src.faceYaw ?? Math.PI;
    this.mats = [];
    this.model.traverse(o => {
      if (o.isMesh || o.isSkinnedMesh) {
        o.material = o.material.clone(); this.mats.push(o.material);
        if (tint) o.material.color.copy(tint);
        if (o.material.map) { o.material.emissiveMap = o.material.map; o.material.emissive = new THREE.Color(0x3a3a3a); }
        if (kind === 'civ') { o.material.roughness = 0.75; o.material.metalness = 0.05; }
        o.castShadow = true; o.frustumCulled = false;
      }
    });
    this.root.add(this.model); scene.add(this.root);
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
    this.actions.Run.timeScale = Math.max(0.8, s / 5.5);
    this.mixer.update(dt);
    this.root.rotation.y = this.yaw;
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
  remove() { this.scene.remove(this.root); }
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
  ch.setTint(look.tint, look.tint2); setAccessories(ch, look);
  if (look.scale) ch.root.scale.set(look.scale[0], look.scale[1], look.scale[0]);
}
