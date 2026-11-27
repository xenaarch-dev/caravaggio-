import * as THREE from 'three';
import { S, N, roadCoord, nearestRoadIndex, rand, pick, lerp, wrapAngle, clamp, BEACH_X, SWAMP_X } from './config.js';
import { WATER_Y, waterDepth, onDeck } from './terrain.js';

// ---------------- procedural quadrupeds ----------------
export const BREEDS = {
  dog: [
    { breed: 'Labrador', c: 0xd9b26f, c2: 0xe8cf9a, size: 0.95, ear: 'flop', tail: 0.5 },
    { breed: 'Black Lab', c: 0x1c1a19, c2: 0x2e2a28, size: 0.95, ear: 'flop', tail: 0.5 },
    { breed: 'Husky', c: 0x6d7178, c2: 0xf2f2f2, size: 0.95, ear: 'up', tail: 0.45, curl: true },
    { breed: 'Corgi', c: 0xd98a3a, c2: 0xf6efe4, size: 0.6, ear: 'up', tail: 0.15, short: true },
    { breed: 'Dachshund', c: 0x6a3b1f, c2: 0x8a5532, size: 0.55, ear: 'flop', tail: 0.35, short: true, long: true },
    { breed: 'Dalmatian', c: 0xf5f5f2, c2: 0x111111, size: 0.95, ear: 'flop', tail: 0.5, spots: true },
    { breed: 'Chihuahua', c: 0xe2c49a, c2: 0xf3e6d2, size: 0.38, ear: 'up', tail: 0.3 },
    { breed: 'Pit mix', c: 0x8c8580, c2: 0xece6df, size: 0.85, ear: 'up', tail: 0.4 },
  ],
  cat: [
    { breed: 'Orange tabby', c: 0xe08a3a, c2: 0xf6d7a8, size: 0.5, ear: 'up', tail: 0.75, stripes: true },
    { breed: 'Tuxedo', c: 0x151515, c2: 0xf4f4f4, size: 0.5, ear: 'up', tail: 0.75 },
    { breed: 'Grey shorthair', c: 0x7d828a, c2: 0xa7acb3, size: 0.5, ear: 'up', tail: 0.75 },
    { breed: 'Calico', c: 0xf2efe8, c2: 0xc56a2a, size: 0.48, ear: 'up', tail: 0.7, spots: true },
    { breed: 'Siamese', c: 0xeadfcb, c2: 0x4a3426, size: 0.5, ear: 'up', tail: 0.75 },
  ],
};
const DOG_NAMES = ['Mango', 'Biscuit', 'Coco', 'Rocco', 'Luna', 'Taco', 'Pepper', 'Bruno', 'Nala', 'Chulo', 'Daisy', 'Gator', 'Kona', 'Rex', 'Lola', 'Pico'];
const CAT_NAMES = ['Miso', 'Cleo', 'Frida Jr.', 'Salem', 'Papaya', 'Nube', 'Tigre', 'Olive', 'Pixel', 'Churro', 'Mochi', 'Dalí'];

function furTex(b) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#' + new THREE.Color(b.c).getHexString(); g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#' + new THREE.Color(b.c2).getHexString();
  if (b.stripes) for (let i = 0; i < 9; i++) g.fillRect(0, i * 14 + 3, 128, 5);
  if (b.spots) for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(Math.random() * 128, Math.random() * 128, 3 + Math.random() * 7, 0, 7); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},0.06)`; g.fillRect(Math.random() * 128, Math.random() * 128, 1, 3); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

export class Animal {
  constructor(scene, kind, b) {
    this.scene = scene; this.kind = kind; this.b = b || pick(BREEDS[kind]);
    const B = this.b, cat = kind === 'cat';
    const S0 = (cat ? 0.42 : 0.62) * B.size / (cat ? 0.5 : 0.95) * (cat ? 1 : 0.95);
    this.h = (B.short ? 0.42 : 0.72) * S0; // hip height
    const fur = new THREE.MeshStandardMaterial({ map: furTex(B), roughness: 0.95 });
    const belly = new THREE.MeshStandardMaterial({ color: B.c2, roughness: 0.95 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.4 });
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body);
    const L = S0 * (cat ? 1.25 : 1.2) * (B.long ? 1.6 : 1), R = S0 * (cat ? 0.27 : 0.37);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(R, L * 0.8, 6, 12), fur); torso.rotation.x = Math.PI / 2; torso.position.y = this.h + R * 0.4; torso.castShadow = true; this.body.add(torso);
    const chest = new THREE.Mesh(new THREE.SphereGeometry(R * 0.85, 10, 8), belly); chest.position.set(0, this.h + R * 0.15, L * 0.38); chest.scale.set(1, 0.9, 0.8); this.body.add(chest);
    // head
    this.head = new THREE.Group(); this.head.position.set(0, this.h + R * 1.3, L * 0.55); this.body.add(this.head);
    const hr = R * (cat ? 1.0 : 0.95);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(hr, 14, 10), fur); skull.castShadow = true; this.head.add(skull);
    const snout = new THREE.Mesh(new THREE.SphereGeometry(hr * (cat ? 0.5 : 0.62), 10, 8), belly); snout.position.set(0, -hr * 0.25, hr * (cat ? 0.75 : 0.95)); snout.scale.set(1, 0.75, cat ? 0.8 : 1.35); this.head.add(snout);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(hr * 0.16, 6, 5), dark); nose.position.set(0, -hr * 0.12, hr * (cat ? 1.12 : 1.65)); this.head.add(nose);
    for (const sx of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(hr * 0.13, 8, 6), dark); eye.position.set(sx * hr * 0.42, hr * 0.2, hr * 0.82); this.head.add(eye);
      const ear = B.ear === 'up' ? new THREE.Mesh(new THREE.ConeGeometry(hr * 0.35, hr * (cat ? 0.8 : 0.9), 4), fur) : new THREE.Mesh(new THREE.BoxGeometry(hr * 0.22, hr * 0.9, hr * 0.55), fur);
      if (B.ear === 'up') { ear.position.set(sx * hr * 0.55, hr * 0.85, 0); ear.rotation.z = -sx * 0.25; }
      else { ear.position.set(sx * hr * 0.95, hr * 0.0, -hr * 0.1); ear.rotation.z = sx * 0.25; }
      this.head.add(ear);
    }
    // tail
    this.tail = new THREE.Group(); this.tail.position.set(0, this.h + R * 0.9, -L * 0.5); this.body.add(this.tail);
    const tl = S0 * B.tail * (cat ? 1.5 : 1.2);
    const tg = new THREE.CylinderGeometry(R * 0.12, R * (cat ? 0.16 : 0.22), tl, 6); tg.translate(0, tl / 2, 0);
    const tailM = new THREE.Mesh(tg, fur); tailM.rotation.x = cat ? -0.35 : (B.curl ? -2.4 : -0.9); this.tail.add(tailM); this.tailMesh = tailM;
    // legs
    this.legs = [];
    const lh = this.h + R * 0.2, lg = new THREE.CylinderGeometry(R * 0.3, R * 0.22, lh, 7); lg.translate(0, -lh / 2, 0);
    const paw = new THREE.SphereGeometry(R * 0.22, 6, 5);
    for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
      const g = new THREE.Group(); g.position.set(sx * R * 0.55, this.h + R * 0.2, sz * L * 0.36);
      const leg = new THREE.Mesh(lg, fur); leg.castShadow = true; g.add(leg); const p = new THREE.Mesh(paw, belly); p.position.y = -lh; p.scale.set(1, 0.6, 1.3); g.add(p);
      this.body.add(g); this.legs.push({ g, ph: (sx * sz > 0 ? 0 : Math.PI) + (sz > 0 ? 0 : 0.2) });
    }
    this.pos = this.root.position; this.yaw = Math.random() * 6.28; this.speed = 0; this.phase = 0; this.wag = 0;
    this.mode = 'wander'; this.timer = rand(1, 4); this.bond = 0; this.name = pick(kind === 'cat' ? CAT_NAMES : DOG_NAMES); this.adopted = false; this.hearts = 0; this.target = null;
    this.ball = null; this.sitT = 0; this.r = R + 0.1; this.hc = this.h + R * 0.4; this.R = R; this.roll = 0; this.rollT = 0; this.rollSide = 1;
    scene.add(this.root);
  }
  animate(dt, t) {
    const sp = this.speed; this.phase += dt * (2.2 + sp * (this.kind === 'cat' ? 3.4 : 2.6));
    const amp = clamp(sp / 3, 0, 1) * 0.65;
    for (const l of this.legs) l.g.rotation.x = Math.sin(this.phase + l.ph) * amp;
    this.body.position.y = Math.abs(Math.sin(this.phase)) * amp * 0.05;
    const sit = this.sitT > 0;
    this.body.rotation.x = lerp(this.body.rotation.x, sit ? -0.35 : 0, 1 - Math.exp(-8 * dt));
    if (sit) { this.legs[2].g.rotation.x = 1.1; this.legs[3].g.rotation.x = 1.1; }
    const wagRate = this.kind === 'cat' ? 2.5 : 6 + this.wag * 10;
    this.tail.rotation.z = Math.sin(t * wagRate) * (this.kind === 'cat' ? 0.25 : 0.25 + this.wag * 0.5);
    this.head.rotation.x = Math.sin(t * 1.3 + this.pos.x) * 0.08 + (sit ? 0.3 : 0);
    // roll over: turn onto the back about the torso, paws in the air, wriggle (belly rub)
    this.rollT -= dt; this.roll = lerp(this.roll, this.rollT > 0 ? 1 : 0, 1 - Math.exp(-5 * dt));
    if (this.roll > 0.01) {
      const th = this.roll * Math.PI * 0.93 * this.rollSide + (this.rollT > 0 ? Math.sin(t * 5) * 0.12 : 0), k = (1 - Math.cos(th)) / 2;
      this.body.rotation.z = th; this.body.rotation.x *= 1 - this.roll;
      this.body.position.x = this.hc * Math.sin(th); this.body.position.y = this.hc * (1 - Math.cos(th)) - k * (this.hc - this.R);
      for (const l of this.legs) l.g.rotation.x = lerp(l.g.rotation.x, Math.sin(t * 9 + l.ph * 1.7) * 0.5 - 0.3, this.roll);
      this.head.rotation.x = lerp(this.head.rotation.x, -0.4, this.roll); this.head.rotation.z = Math.sin(t * 2) * 0.25 * this.roll;
      this.tail.rotation.z = Math.sin(t * 7) * 0.5;
    } else { this.body.rotation.z = 0; this.body.position.x = 0; this.head.rotation.z = 0; }
    this.root.rotation.y = this.yaw;
    this.wag = Math.max(0, this.wag - dt * 0.15);
  }
  remove() { this.scene.remove(this.root); if (this.ball) this.scene.remove(this.ball); }
}

// ---------------- alligator ----------------
class Gator {
  constructor(scene) {
    const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0x3b4a2a, roughness: 0.9 }); const b = new THREE.MeshStandardMaterial({ color: 0x8a8a5a, roughness: 0.9 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1.8, 4, 10), m); body.rotation.x = Math.PI / 2; body.scale.set(1.3, 1, 0.55); body.position.y = 0.2; g.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.9), m); head.position.set(0, 0.2, 1.45); g.add(head);
    this.jaw = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.85), b); this.jaw.position.set(0, 0.07, 1.42); g.add(this.jaw);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.9, 6), m); tail.rotation.x = -Math.PI / 2; tail.position.set(0, 0.2, -1.9); tail.scale.set(1, 1, 0.5); g.add(tail); this.tailM = tail;
    for (const [sx, sz] of [[-1, 0.6], [1, 0.6], [-1, -0.6], [1, -0.6]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.35), m); l.position.set(sx * 0.42, 0.08, sz); g.add(l); }
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    this.root = g; this.pos = g.position; this.yaw = Math.random() * 6.28; this.cd = 0; this.t = Math.random() * 10; scene.add(g);
  }
}

// ---------------- seabirds ----------------
class GFlock {
  constructor(scene, gltf, cx, cz, n, scale, alt) {
    this.birds = []; this.cx = cx; this.cz = cz; const src = gltf.scene.children[0] || gltf.scene; const clip = gltf.animations[0];
    for (let i = 0; i < n; i++) {
      const m = src.clone(); m.scale.setScalar(scale); m.castShadow = true; const g = new THREE.Group(); g.add(m); scene.add(g);
      const mixer = new THREE.AnimationMixer(m); const a = mixer.clipAction(clip); a.play(); a.time = Math.random() * clip.duration;
      this.birds.push({ g, mixer, a: Math.random() * 6.28, rad: rand(25, 80), h: rand(alt[0], alt[1]), sp: rand(0.12, 0.25) * (Math.random() < 0.5 ? 1 : -1), ph: Math.random() * 6 });
    }
  }
  update(t, dt) { for (const b of this.birds) { const a = b.a + t * b.sp; b.g.position.set(this.cx + Math.cos(a) * b.rad, b.h + Math.sin(t * 0.4 + b.ph) * 3, this.cz + Math.sin(a) * b.rad); b.g.rotation.y = -a + (b.sp > 0 ? Math.PI : 0); b.mixer.update(dt); } }
}
class Flock {
  constructor(scene, cx, cz, n, color) {
    this.birds = []; this.cx = cx; this.cz = cz;
    const wing = new THREE.BufferGeometry(); wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.2, 0, 0, -0.2, 0.9, 0.05, 0], 3)); wing.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: 0.8 });
    for (let i = 0; i < n; i++) {
      const g = new THREE.Group(); const l = new THREE.Mesh(wing, mat), r = new THREE.Mesh(wing, mat); r.scale.x = -1; const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.35, 3, 6), mat); body.rotation.x = Math.PI / 2;
      g.add(l, r, body); scene.add(g); this.birds.push({ g, l, r, a: Math.random() * 6.28, rad: rand(20, 70), h: rand(18, 40), sp: rand(0.15, 0.3), ph: Math.random() * 6 });
    }
  }
  update(t) { for (const b of this.birds) { const a = b.a + t * b.sp; b.g.position.set(this.cx + Math.cos(a) * b.rad, b.h + Math.sin(t * 0.5 + b.ph) * 2, this.cz + Math.sin(a) * b.rad); b.g.rotation.y = -a; const f = Math.sin(t * 9 + b.ph) * 0.6; b.l.rotation.z = f; b.r.rotation.z = -f; } }
}

// ---------------- manager: strays, pets, fetch, adoption ----------------
export class Animals {
  constructor(G) {
    this.G = G; this.list = []; this.pets = []; this.gators = []; this.flocks = []; this.spawnT = 0;
    const sc = G.scene;
    this.flocks.push(new Flock(sc, 790, -200, 9, 0xf2f2f2), new Flock(sc, 800, 300, 7, 0xffffff), new Flock(sc, 1250, 20, 6, 0x8a7a66));
    if (G.birdModels) { const { flamingo, parrot } = G.birdModels; this.gflocks = [new GFlock(sc, flamingo, -880, 150, 8, 0.045, [8, 22]), new GFlock(sc, flamingo, 1560, 470, 6, 0.045, [10, 25]), new GFlock(sc, parrot, roadCoord(8), roadCoord(13), 7, 0.035, [14, 30]), new GFlock(sc, parrot, roadCoord(3), roadCoord(6), 6, 0.035, [14, 30]), new GFlock(sc, flamingo, 820, -40, 5, 0.045, [12, 26])]; }
    for (let i = 0; i < 9; i++) { const g = new Gator(sc); g.pos.set(rand(-1300, -820), WATER_Y + 0.25, rand(-800, 800)); g.pos.y = 0.05; this.gators.push(g); }
    // adopted pets from save
    for (const p of (G.save.pets || [])) { const a = new Animal(sc, p.kind, BREEDS[p.kind].find(b => b.breed === p.breed)); a.name = p.name; a.bond = p.bond; a.adopted = true; a.owner = p.owner; a.mode = 'home'; const safe = G.players[p.owner].safe.pos; a.home = { x: safe.x - 3, z: safe.z + rand(-3, 3) }; a.pos.set(a.home.x, 0, a.home.z); this.list.push(a); this.pets.push(a); }
    this.ballMesh = null;
  }
  save() { this.G.save.pets = this.pets.map(a => ({ kind: a.kind, breed: a.b.breed, name: a.name, bond: Math.round(a.bond), owner: a.owner })); this.G.persist(); }
  spawnStray(p) {
    for (let k = 0; k < 6; k++) {
      const a = Math.random() * 6.28, d = rand(45, 110); let x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d;
      if (waterDepth(x, z) > 0.1 && !onDeck(x, z)) continue;
      if (this.G.world.col.near(x, z, 2).some(b => x > b.minx - 1 && x < b.maxx + 1 && z > b.minz - 1 && z < b.maxz + 1)) continue;
      const an = new Animal(this.G.scene, Math.random() < 0.55 ? 'dog' : 'cat'); an.pos.set(x, 0, z); this.list.push(an); return an;
    }
  }
  leashed(owner) { const a = new Animal(this.G.scene, 'dog'); a.leash = owner; a.pos.copy(owner.ch.pos).add(new THREE.Vector3(1, 0, 0)); a.mode = 'leash'; this.list.push(a); return a; }
  nearest(p, r) { let best = null, bd = r; for (const a of this.list) { const d = Math.hypot(a.pos.x - p.x, a.pos.z - p.z); if (d < bd) { bd = d; best = a; } } return best; }
  sound(a, kind) { const au = this.G.audio; if (!au.ctx) return; if (a.kind === 'dog') { au.tone('square', a.b.size < 0.6 ? 900 : 420, a.b.size < 0.6 ? 600 : 240, 0.12, 0.12); if (kind === 'happy') setTimeout(() => au.tone('square', a.b.size < 0.6 ? 950 : 460, 260, 0.1, 0.1), 160); } else if (kind === 'purr') { for (let k = 0; k < 6; k++) setTimeout(() => au.tone('sawtooth', 26 + Math.random() * 4, 24, 0.32, 0.05), k * 300); } else au.tone('sine', 700, 1100, 0.35, 0.08); }
  throwBall() {
    const G = this.G, c = G.playerChar(); if (this.ballMesh) G.scene.remove(this.ballMesh);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({ color: 0xd8f02a, roughness: 0.6 })); b.castShadow = true;
    b.position.set(c.pos.x, 1.4, c.pos.z); const f = G.camFwd; b.userData.v = new THREE.Vector3(f.x * 13, 5, f.z * 13); b.userData.live = true; G.scene.add(b); this.ballMesh = b;
    const dogs = this.list.filter(a => a.kind === 'dog' && Math.hypot(a.pos.x - c.pos.x, a.pos.z - c.pos.z) < 25 && a.mode !== 'leash' && a.mode !== 'home');
    for (const d of dogs) { d.mode = 'fetch'; d.wag = 1; }
    const cats = this.list.filter(a => a.kind === 'cat' && Math.hypot(a.pos.x - c.pos.x, a.pos.z - c.pos.z) < 6); for (const ct of cats) { ct.mode = 'pounce'; ct.timer = 2; }
  }
  move(a, tx, tz, speed, dt) {
    const dx = tx - a.pos.x, dz = tz - a.pos.z, d = Math.hypot(dx, dz);
    if (d < 0.05) { a.speed = lerp(a.speed, 0, 1 - Math.exp(-8 * dt)); return d; }
    a.yaw = a.yaw + wrapAngle(Math.atan2(dx, dz) - a.yaw) * (1 - Math.exp(-8 * dt));
    a.speed = lerp(a.speed, speed, 1 - Math.exp(-5 * dt)); const st = Math.min(d, a.speed * dt);
    a.pos.x += Math.sin(a.yaw) * st; a.pos.z += Math.cos(a.yaw) * st; this.G.world.col.circle(a.pos, a.r);
    return d;
  }
  update(dt) {
    const G = this.G, P = G.playerPos(), pc = G.playerChar(), inCar = G.inCar(), t = G.t;
    for (const f of this.flocks) f.update(t);
    for (const f of this.gflocks || []) f.update(t, dt);
    // gators
    for (const g of this.gators) {
      g.t += dt; const d = Math.hypot(P.x - g.pos.x, P.z - g.pos.z); g.cd -= dt;
      if (d < 18 && !inCar) { g.yaw += wrapAngle(Math.atan2(P.x - g.pos.x, P.z - g.pos.z) - g.yaw) * dt * 2; const sp = d < 6 ? 3.2 : 1.2; g.pos.x += Math.sin(g.yaw) * sp * dt; g.pos.z += Math.cos(g.yaw) * sp * dt; if (d < 2.4 && g.cd <= 0) { g.cd = 2.5; g.jaw.rotation.x = 0.5; G.damagePlayer(22, g.pos); G.hud.note('Gator bite! Get out of the Grassmarsh water.'); } }
      else { g.yaw += Math.sin(g.t * 0.2) * dt * 0.3; g.pos.x += Math.sin(g.yaw) * 0.4 * dt; g.pos.z += Math.cos(g.yaw) * 0.4 * dt; g.pos.x = clamp(g.pos.x, -1350, SWAMP_X - 15); }
      g.jaw.rotation.x = lerp(g.jaw.rotation.x, Math.sin(g.t * 0.7) > 0.95 ? 0.35 : 0, dt * 6); g.tailM.rotation.y = Math.sin(g.t * 1.2) * 0.3; g.root.rotation.y = g.yaw;
    }
    // strays
    const strays = this.list.filter(a => !a.adopted && !a.leash);
    if (strays.length < G.quality.peds / 3 && (this.spawnT -= dt) < 0) { this.spawnT = 1.5; this.spawnStray(P); }
    // ball physics
    const ball = this.ballMesh;
    if (ball && ball.userData.live) { const v = ball.userData.v; v.y -= 12 * dt; ball.position.addScaledVector(v, dt); if (ball.position.y < 0.09) { ball.position.y = 0.09; v.y *= -0.45; v.x *= 0.7; v.z *= 0.7; if (Math.hypot(v.x, v.z) < 0.4) ball.userData.live = false; } }
    for (let i = this.list.length - 1; i >= 0; i--) {
      const a = this.list[i]; const dP = Math.hypot(a.pos.x - P.x, a.pos.z - P.z);
      if (!a.adopted && !a.leash && dP > 170) { a.remove(); this.list.splice(i, 1); continue; }
      if (a.leash && (!G.npcs.peds.includes(a.leash) || a.leash.ch.dead)) { a.leash = null; a.mode = 'wander'; }
      a.sitT -= dt; a.timer -= dt;
      const visible = dP < 140 && !(a.adopted && a.mode === 'follow' && inCar);
      a.root.visible = visible;
      if (a.mode === 'wander') {
        if (a.timer <= 0) { a.timer = rand(2, 6); a.target = Math.random() < 0.4 ? null : { x: a.pos.x + rand(-8, 8), z: a.pos.z + rand(-8, 8) }; if (Math.random() < 0.25) a.sitT = rand(2, 5); }
        if (a.target && a.sitT <= 0) { if (this.move(a, a.target.x, a.target.z, a.kind === 'cat' ? 1.1 : 1.4, dt) < 0.4) a.target = null; } else a.speed = lerp(a.speed, 0, dt * 6);
        if (G.lastShot && G.t - G.lastShot.t < 0.5 && dP < 40) { a.mode = 'flee'; a.timer = 4; }
        if (dP < 4 && !inCar && (pc.speedAnim || 0) < 2.5 && a.kind === 'cat' || dP < 3 && !inCar && (pc.speedAnim || 0) < 2.5) { a.sitT = Math.max(a.sitT, 0.6); a.target = null; a.yaw += wrapAngle(Math.atan2(pc.pos.x - a.pos.x, pc.pos.z - a.pos.z) - a.yaw) * dt * 3; }
      } else if (a.mode === 'flee') { const ang = Math.atan2(a.pos.x - P.x, a.pos.z - P.z); this.move(a, a.pos.x + Math.sin(ang) * 5, a.pos.z + Math.cos(ang) * 5, 6, dt); if (a.timer <= 0) a.mode = a.adopted ? 'follow' : 'wander'; }
      else if (a.mode === 'leash') { const o = a.leash.ch.pos; const side = { x: o.x + Math.cos(a.leash.ch.yaw) * 1.1, z: o.z - Math.sin(a.leash.ch.yaw) * 1.1 }; const d = Math.hypot(side.x - a.pos.x, side.z - a.pos.z); this.move(a, side.x, side.z, d > 1 ? Math.min(5, d * 2.2) : 0, dt); }
      else if (a.mode === 'follow') {
        if (inCar) { a.pos.set(P.x, 0, P.z); a.speed = 0; }
        else { if (dP > 60) a.pos.set(P.x + 2, 0, P.z + 2); const d = Math.hypot(pc.pos.x - a.pos.x, pc.pos.z - a.pos.z); const behind = { x: pc.pos.x - Math.sin(pc.yaw) * 1.8 + Math.cos(pc.yaw) * 0.9, z: pc.pos.z - Math.cos(pc.yaw) * 1.8 - Math.sin(pc.yaw) * 0.9 }; this.move(a, behind.x, behind.z, d > 3 ? Math.min(7, d * 1.6) : d > 1.6 ? 1.4 : 0, dt); }
      } else if (a.mode === 'home') { if (a.timer <= 0) { a.timer = rand(3, 8); a.target = { x: a.home.x + rand(-4, 4), z: a.home.z + rand(-4, 4) }; } if (a.target && this.move(a, a.target.x, a.target.z, 1.2, dt) < 0.4) a.target = null; }
      else if (a.mode === 'fetch' && ball) {
        if (!a.ball) { const d = this.move(a, ball.position.x, ball.position.z, 7.5, dt); if (d < 0.6 && ball.position.y < 0.4 && !this.taken) { this.taken = a; a.ball = ball; ball.userData.live = false; for (const o of this.list) if (o !== a && o.mode === 'fetch') o.mode = o.adopted ? 'follow' : 'wander'; } }
        else { a.head.add(ball); ball.position.set(0, -0.1, a.r * 1.6); const d = this.move(a, pc.pos.x, pc.pos.z, 6, dt); if (d < 1.4) { G.scene.add(ball); ball.position.set(a.pos.x + Math.sin(a.yaw) * 0.6, 0.09, a.pos.z + Math.cos(a.yaw) * 0.6); a.ball = null; this.taken = null; a.bond = Math.min(100, a.bond + 12); a.wag = 1; a.sitT = 2; this.sound(a, 'happy'); a.mode = a.adopted ? 'follow' : 'wander'; this.hearts(a); G.hud.note(`${a.name} brought the ball back! Bond ${Math.round(a.bond)}%`); } }
      } else if (a.mode === 'pounce') { if (ball) this.move(a, ball.position.x, ball.position.z, a.timer > 0 ? 4 : 0, dt); if (a.timer <= 0) a.mode = a.adopted ? 'follow' : 'wander'; }
      else if (a.mode === 'belly') { a.speed = 0; if (a.rollT <= 0 && a.roll < 0.05) { a.mode = a.adopted ? 'follow' : 'wander'; a.sitT = 1.5; } }
      else if (a.mode === 'pet') { a.speed = lerp(a.speed, 0, dt * 8); a.yaw += wrapAngle(Math.atan2(pc.pos.x - a.pos.x, pc.pos.z - a.pos.z) - a.yaw) * dt * 6; if (a.timer <= 0) a.mode = a.adopted ? 'follow' : 'wander'; }
      // keep on land
      if (waterDepth(a.pos.x, a.pos.z) > 0.3 && !onDeck(a.pos.x, a.pos.z)) { a.pos.x -= Math.sin(a.yaw) * 0.3; a.pos.z -= Math.cos(a.yaw) * 0.3; a.target = null; }
      a.pos.y = 0;
      if (visible) a.animate(dt, t);
    }
    // player interaction
    this.updatePetPose(dt, pc);
    if (inCar || pc.dead || G.director?.active) { G.petPose = null; return null; }
    if (G.daily?.call) return null; // phone ringing: Y and N belong to the phone
    const a = (this.petting && !this.petting.dead && Math.hypot(this.petting.pos.x - pc.pos.x, this.petting.pos.z - pc.pos.z) < 2.6) ? this.petting : this.nearest(pc.pos, 2.4);
    const K = G.keysOnce;
    if (K.has('KeyT')) this.throwBall();
    if (!a) {
      const nearHomePet = this.pets.find(p => p.owner === G.cur && p.mode === 'home' && Math.hypot(p.pos.x - pc.pos.x, p.pos.z - pc.pos.z) < 12);
      if (nearHomePet) { if (K.has('KeyY')) { nearHomePet.mode = 'follow'; G.hud.note(`${nearHomePet.name} is coming with you.`); } return `<b>${nearHomePet.name}</b> is chilling at home. Press <b>Y</b> to take them along.`; }
      return null;
    }
    const safe = G.player().safe.pos; const atHome = Math.hypot(pc.pos.x - safe.x, pc.pos.z - safe.z) < 18;
    const petting = a.mode === 'pet' || a.mode === 'belly', canRoll = a.bond >= 20 || a.adopted;
    if (K.has('KeyE')) {
      if (a.mode === 'pet' && canRoll) { // second press while petting: they roll over for a belly rub
        a.mode = 'belly'; a.rollT = 4; a.rollSide = Math.random() < 0.5 ? 1 : -1; a.timer = 4.5; a.wag = 1; a.bond = Math.min(100, a.bond + 10);
        this.sound(a, a.kind === 'cat' ? 'purr' : 'happy'); this.hearts(a); this.hearts(a); this.petting = a; this.petT = 4.5;
        G.hud.note(a.kind === 'cat' ? `${a.name} rolls over and purrs. Belly rub!` : `${a.name} flops over for belly rubs!`); G.save.progress && (G.save.progress.bellyRubs = (G.save.progress.bellyRubs || 0) + 1);
      } else if (a.mode !== 'belly') {
        a.mode = 'pet'; a.timer = 3; a.sitT = 3; a.wag = 1; a.bond = Math.min(100, a.bond + 8); this.petting = a; this.petT = 3;
        this.sound(a, a.kind === 'cat' ? (a.bond > 30 ? 'purr' : 'meow') : 'happy'); this.hearts(a);
        if (a.leash) G.hud.note(`"Aww, ${a.name} likes you!"`); else if (a.bond >= 15 && a.bond - 8 < 15 && !a.adopted) G.hud.note(`${a.name} trusts you now. Press Y to adopt.`);
      }
      if (a.adopted) this.save();
    }
    if (K.has('KeyY')) {
      if (a.leash) G.hud.note('That dog has an owner. Try a stray.');
      else if (!a.adopted) { if (a.bond < 15) G.hud.note(`${a.name} doesn't trust you yet. Pet them a couple of times first (E).`); else { a.adopted = true; a.owner = G.cur; a.mode = 'belly'; a.rollT = 2.5; a.timer = 3; this.petting = a; this.petT = 3; this.pets.push(a); this.hearts(a); this.hearts(a); this.sound(a, a.kind === 'cat' ? 'purr' : 'happy'); G.progress?.addXP(150); G.hud.big('NEW BEST FRIEND', `${a.name} the ${a.b.breed} is yours. They follow you everywhere.`, '#ff9a3c', 4); this.save(); } }
      else if (a.mode === 'follow' && atHome) { a.mode = 'home'; a.home = { x: safe.x - 3, z: safe.z }; G.hud.note(`${a.name} will wait for you at home.`); this.save(); }
      else if (a.mode === 'home') { a.mode = 'follow'; G.hud.note(`${a.name} is coming with you.`); }
      else G.hud.note(`Go to ${G.player().name}'s safehouse to leave ${a.name} at home.`);
    }
    const hearts = '♥'.repeat(Math.round(a.bond / 20)) + '♡'.repeat(5 - Math.round(a.bond / 20));
    const tag = a.adopted ? `<b>${a.name}</b> · your ${a.b.breed} <span style="color:#ff4f8b">${hearts}</span>` : a.leash ? `Someone's ${a.b.breed}` : `Stray ${a.kind} · ${a.b.breed} <span style="color:#ff4f8b">${hearts}</span>`;
    const pet = a.mode === 'belly' ? 'Belly rub!' : a.mode === 'pet' ? (canRoll ? '<b>E</b> again: roll over for a belly rub' : '<b>E</b> keep petting to earn trust') : '<b>E</b> pet';
    const opts = a.adopted ? (a.mode === 'follow' ? (atHome ? ' · <b>Y</b> leave at home' : '') : a.mode === 'home' ? ' · <b>Y</b> take along' : '') : a.leash ? '' : a.bond >= 15 ? ' · <b>Y</b> adopt' : ' · adopt at ♥ (pet first)';
    return `${tag}<br>${pet}${opts} · <b>T</b> ${a.kind === 'dog' ? 'throw ball' : 'toss a toy'}`;
  }
  // kneel-and-stroke pose on the player while petting (read by updateOnFoot)
  updatePetPose(dt, pc) {
    const G = this.G, a = this.petting; this.petT = (this.petT || 0) - dt;
    const moving = ['KeyW', 'KeyA', 'KeyS', 'KeyD'].some(k => G.keys.has(k)) || G.inCar();
    if (!a || this.petT <= 0 || moving || Math.hypot(a.pos.x - pc.pos.x, a.pos.z - pc.pos.z) > 2.8) { this.petting = null; if (G.petPose) { G.petPose.lean = lerp(G.petPose.lean, 0, 1 - Math.exp(-8 * dt)); if (G.petPose.lean < 0.02) G.petPose = null; } return; }
    const t = G.t, along = Math.sin(t * (a.mode === 'belly' ? 7 : 4)) * 0.18;
    const target = new THREE.Vector3(a.pos.x + Math.sin(a.yaw) * along, a.hc + a.R * (a.mode === 'belly' ? 0.2 : 1.1), a.pos.z + Math.cos(a.yaw) * along);
    const shoulder = new THREE.Vector3(pc.pos.x, pc.pos.y + 1.2, pc.pos.z);
    const yawTo = Math.atan2(a.pos.x - pc.pos.x, a.pos.z - pc.pos.z); pc.yaw += wrapAngle(yawTo - pc.yaw) * Math.min(1, dt * 8);
    G.petPose = { dir: target.sub(shoulder).normalize(), lean: lerp(G.petPose?.lean || 0, a.kind === 'cat' ? 1.35 : a.b.size < 0.7 ? 1.15 : 0.8, 1 - Math.exp(-6 * dt)) };
  }
  hearts(a) { for (let k = 0; k < 4; k++) this.G.fx.emit(a.pos.clone().add(new THREE.Vector3(rand(-0.3, 0.3), a.h * 2 + 0.3, rand(-0.3, 0.3))), 0xff4f8b, 0.25, 1.2, new THREE.Vector3(rand(-0.2, 0.2), 1.2, rand(-0.2, 0.2)), 0.5, 0.9, true); }
}
