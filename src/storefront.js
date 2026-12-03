// Storefront life: when you come within about 30 m of a business, the street in front of it wakes up.
// Café and bar regulars sit at outdoor tables and talk, customers walk in and come back out with a bag,
// window shoppers stop at the glass, and staff sweep the step. Built only near you, cleared when you leave,
// so it costs nothing across the rest of the city.
import * as THREE from 'three';
import { Character, PED_KINDS, randomLook, applyLook, realKind } from './characters.js';
import { pick, rand } from './config.js';

const RANGE = 30, DROP = 44, MAX_UNITS = 4;
const CLOTHES = [0x1f2a44, 0x2b2b2b, 0xe8e4dc, 0x6b6f74, 0x8a7a5a, 0x9b2c2c, 0x2f5d50, 0x3b5b8a, 0xc9b28a, 0x4a3b5c, 0xd8d0c0, 0x5a6b3a, 0xb05a3a];
const X = new THREE.Vector3(1, 0, 0), _q = new THREE.Quaternion();
const FOOD = ['eatery', 'bar', 'club', 'food', 'bakery'], BROWSE = ['clothes', 'sneakers', 'surf', 'jewelry', 'thrift', 'records', 'books', 'flowers', 'mall', 'guns', 'bike', 'retail'];

function person(scene) {
  const kind = realKind(Math.random() < 0.5 ? 'civ' : 'female');
  const ch = new Character(scene, kind), lk = randomLook();
  if (kind === 'civ') { lk.tint = new THREE.Color(pick(CLOTHES)); lk.tint2 = new THREE.Color(pick(CLOTHES)).multiplyScalar(0.6); }
  applyLook(ch, lk); return ch;
}
function sit(ch) { const B = ch.bones; if (!B) return; for (const [n, a] of [['LeftUpLeg', -1.45], ['RightUpLeg', -1.45], ['LeftLeg', 1.5], ['RightLeg', 1.5]]) if (B[n]) B[n].quaternion.multiply(_q.setFromAxisAngle(X, a)); }

let MATS = null;
function mats() { return MATS || (MATS = { top: new THREE.MeshStandardMaterial({ color: 0xeeeae2, roughness: 0.5 }), metal: new THREE.MeshStandardMaterial({ color: 0x2b2d33, metalness: 0.6, roughness: 0.4 }), cup: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 }), umb: new THREE.MeshStandardMaterial({ color: 0xc8343a, roughness: 0.8, side: THREE.DoubleSide }), bag: new THREE.MeshStandardMaterial({ color: 0xd9b37a, roughness: 0.8 }), broom: new THREE.MeshStandardMaterial({ color: 0x8a6a3a, roughness: 0.8 }) }); }
function table(x, z) {
  const M = mats(), g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 18), M.top); top.position.y = 0.74; const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 8), M.metal); leg.position.y = 0.37;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.3, 6), M.metal); pole.position.y = 1.15; const umb = new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.45, 10, 1, true), M.umb); umb.position.y = 2.25;
  g.add(top, leg, pole, umb); for (const s of [-0.12, 0.14]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.09, 10), M.cup); c.position.set(s, 0.8, s * 0.6); g.add(c); }
  for (const s of [-1, 1]) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.04, 0.4), M.metal); st.position.set(s * 0.7, 0.46, 0); const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.46, 6), M.metal); sl.position.set(s * 0.7, 0.23, 0); g.add(st, sl); }
  g.position.set(x, 0, z); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
}

export class Storefronts {
  constructor(G) { this.G = G; this.active = new Map(); this.scanT = 0; }
  update(dt) {
    const G = this.G, I = G.interiors; if (!I || !G.playerPos) return;
    const p = G.playerPos(), car = G.inCar(), fast = car && Math.abs(car.speed) > 14;
    if (G.lastShot && G.t - G.lastShot.t < 0.3 && this.active.size) { this.scatter(); this.scanT = 20; }
    this.scanT -= dt;
    if (this.scanT <= 0) {
      this.scanT = 0.8;
      for (const [u, S] of this.active) if (Math.hypot(u.door.x - p.x, u.door.z - p.z) > DROP || G.interiors.inside === u) this.clear(u, S);
      if (!fast && this.active.size < MAX_UNITS && !G.interiors.inside && (PED_KINDS.length >= 6 || G.t > 90)) {
        let best = null, bd = RANGE;
        for (const u of I.near ? I.near(p.x, p.z, RANGE) : I.units) { if (u.kind === 'house' || this.active.has(u) || !u.door || (I.isOpen && !I.isOpen(u))) continue; const d = Math.hypot(u.door.x - p.x, u.door.z - p.z); if (d < bd) { bd = d; best = u; } }
        if (best) this.build(best);
      }
    }
    for (const [u, S] of this.active) this.tick(u, S, dt);
  }
  build(u) {
    const G = this.G, n = { x: u.face.nx, z: u.face.nz }, t = { x: -n.z, z: n.x }, at = (o, s) => ({ x: u.door.x + n.x * o + t.x * s, z: u.door.z + n.z * o + t.z * s });
    const S = { actors: [], props: [], n, t, at }, face = Math.atan2(-n.x, -n.z), out = Math.atan2(n.x, n.z);
    const add = (role, pos, extra = {}) => { const ch = person(G.scene); ch.pos.set(pos.x, 0, pos.z); ch.yaw = extra.yaw ?? face; ch.root.position.copy(ch.pos); ch.root.rotation.y = ch.yaw; const a = { ch, role, t: rand(0, 4), ...extra }; S.actors.push(a); return a; };
    if (FOOD.includes(u.kind) && Math.random() < 0.85) {
      for (const s of [-3.2, 3.2]) { if (Math.random() < 0.3) continue; const c = at(3.1, s), tb = table(c.x, c.z); tb.rotation.y = out; G.scene.add(tb); S.props.push(tb);
        add('sit', { x: c.x + t.x * 0.7, z: c.z + t.z * 0.7 }, { yaw: Math.atan2(-t.x, -t.z) }); if (Math.random() < 0.75) add('sit', { x: c.x - t.x * 0.7, z: c.z - t.z * 0.7 }, { yaw: Math.atan2(t.x, t.z) }); }
    }
    if (BROWSE.includes(u.kind) || Math.random() < 0.35) add('window', at(1.3, pick([-2.6, 2.4])));
    add('shopper', at(6, rand(-14, 14)), { state: 'in', from: null });
    if (Math.random() < 0.45) add('sweep', at(1.4, 0.8), { yaw: out, base: at(1.4, 0.8) });
    this.active.set(u, S);
  }
  tick(u, S, dt) {
    const G = this.G;
    for (const a of S.actors) {
      const ch = a.ch; a.t += dt;
      if (a.role === 'sit') { ch.animate(dt, 0); sit(ch); if (a.t > 5 + (a.t % 3)) { a.t = 0; ch.talkT = rand(1.5, 3.5); } }
      else if (a.role === 'window') { ch.animate(dt, 0); if (a.t > 7) { a.t = 0; ch.yaw += rand(-0.6, 0.6); ch.talkT = rand(0.8, 1.6); } }
      else if (a.role === 'sweep') { const b = a.base, sw = Math.sin(a.t * 0.7) * 1.6; ch.pos.set(b.x + S.t.x * sw, 0, b.z + S.t.z * sw); ch.yaw = Math.atan2(S.t.x * Math.cos(a.t * 0.7), S.t.z * Math.cos(a.t * 0.7)); ch.animate(dt, 0.9); const B = ch.bones; if (B?.RightArm) B.RightArm.rotateX(-0.6 + Math.sin(a.t * 6) * 0.35); }
      else if (a.role === 'shopper') {
        // walk up to the door, go in, come back out with a bag, walk off along the sidewalk, repeat with a new face
        const door = S.at(0.6, 0), goal = a.state === 'in' ? door : a.state === 'out' ? a.away : null;
        if (a.state === 'inside') { if (a.t > a.wait) { a.state = 'out'; a.t = 0; ch.root.visible = true; ch.pos.set(door.x, 0, door.z); a.away = S.at(6, rand(-16, 16)); if (!a.bag) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.3, 0.1), mats().bag); b.position.set(0.25, 0.75, 0); ch.root.add(b); a.bag = b; } } continue; }
        const dx = goal.x - ch.pos.x, dz = goal.z - ch.pos.z, d = Math.hypot(dx, dz);
        if (d < 0.5) { if (a.state === 'in') { a.state = 'inside'; a.t = 0; a.wait = rand(5, 12); ch.root.visible = false; } else { this.respawnShopper(u, S, a); } continue; }
        const sp = 1.35; ch.pos.x += dx / d * sp * dt; ch.pos.z += dz / d * sp * dt; ch.yaw = Math.atan2(dx, dz); ch.animate(dt, sp);
      }
      ch.root.position.copy(ch.pos); ch.root.rotation.y = ch.yaw;
    }
  }
  respawnShopper(u, S, a) { const i = S.actors.indexOf(a); a.ch.remove(); const ch = person(this.G.scene), start = S.at(6, (Math.random() < 0.5 ? -1 : 1) * rand(10, 16)); ch.pos.set(start.x, 0, start.z); S.actors[i] = { ch, role: 'shopper', state: 'in', t: 0 }; }
  clear(u, S) { for (const a of S.actors) a.ch.remove(); for (const p of S.props) { this.G.scene.remove(p); p.traverse(o => o.geometry?.dispose()); } this.active.delete(u); }
  // guns out: everyone scatters
  scatter() { for (const [u, S] of this.active) this.clear(u, S); }
}
