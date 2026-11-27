import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, lerp, wrapAngle, pick } from './config.js';
import { WATER_Y, waterDepth } from './terrain.js';

// Original vehicle line-up (Florida fauna naming)
export const MODELS = {
  marlin:  { name: 'Marlin Sedan',      maker: 'Ostra',    L: 4.7, W: 1.86, wheelR: 0.34, accel: 9,  top: 46, grip: 7.5, mass: 1, value: 14000, security: 1,
             body: [[0, .38], [0, .95], [.25, 1.02], [1.05, 1.0], [3.4, .96], [4.45, .86], [4.7, .62], [4.7, .38]], cab: [[1.0, 1.0], [1.6, 1.42], [3.0, 1.42], [3.55, .98]], roof: [1.65, 2.95, 1.42] },
  mako:    { name: 'Mako GT',           maker: 'Veloce',   L: 4.5, W: 1.95, wheelR: 0.35, accel: 15, top: 68, grip: 9.5, mass: 0.9, value: 165000, security: 3,
             body: [[0, .32], [0, .86], [.3, .96], [1.4, .92], [3.7, .82], [4.5, .58], [4.5, .32]], cab: [[1.1, .92], [1.9, 1.24], [2.85, 1.24], [3.75, .84]], roof: [1.95, 2.8, 1.24] },
  caiman:  { name: 'Caiman SUV',        maker: 'Bayou',    L: 4.9, W: 2.0, wheelR: 0.42, accel: 8,  top: 42, grip: 6.5, mass: 1.4, value: 38000, security: 2,
             body: [[0, .5], [0, 1.15], [.2, 1.22], [3.7, 1.2], [4.6, 1.08], [4.9, .8], [4.9, .5]], cab: [[.25, 1.2], [.55, 1.85], [3.2, 1.85], [3.75, 1.2]], roof: [.5, 3.25, 1.85] },
  pelican: { name: 'Pelican Pickup',    maker: 'Bayou',    L: 5.3, W: 2.0, wheelR: 0.42, accel: 8,  top: 40, grip: 6.2, mass: 1.5, value: 26000, security: 1,
             body: [[0, .5], [0, 1.1], [5.0, 1.12], [5.3, .85], [5.3, .5]], cab: [[2.2, 1.12], [2.5, 1.8], [3.7, 1.8], [4.2, 1.12]], roof: [2.5, 3.7, 1.8] },
  taxi:    { name: 'Solana Cab',        maker: 'Ostra',    L: 4.7, W: 1.86, wheelR: 0.34, accel: 9,  top: 44, grip: 7.5, mass: 1, value: 9000, security: 1, taxi: true,
             body: [[0, .38], [0, .95], [.25, 1.02], [1.05, 1.0], [3.4, .96], [4.45, .86], [4.7, .62], [4.7, .38]], cab: [[1.0, 1.0], [1.6, 1.42], [3.0, 1.42], [3.55, .98]], roof: [1.65, 2.95, 1.42] },
  police:  { name: 'Interceptor',       maker: 'SPD',      L: 4.9, W: 1.9, wheelR: 0.36, accel: 13, top: 60, grip: 8.5, mass: 1.2, value: 0, security: 9, police: true,
             body: [[0, .4], [0, .98], [.25, 1.05], [1.1, 1.03], [3.55, .98], [4.6, .86], [4.9, .62], [4.9, .4]], cab: [[1.05, 1.03], [1.7, 1.45], [3.1, 1.45], [3.65, 1.0]], roof: [1.75, 3.05, 1.45] },
  tarpon:  { name: 'Tarpon 28',         maker: 'Keys Marine', L: 7.6, W: 2.5, wheelR: 0, accel: 11, top: 34, grip: 1.6, mass: 1.3, value: 64000, security: 1, boat: true,
             body: [], cab: [], roof: [0, 0, 0] },
  jetski:  { name: 'Wave Dart', maker: 'Keys Marine', L: 3.2, W: 1.15, wheelR: 0, accel: 15, top: 30, grip: 1.3, mass: 0.6, value: 12000, security: 1, boat: true, jet: true, body: [], cab: [], roof: [0, 0, 0] },
  van:     { name: 'Manatee Armored',   maker: 'Gruber',   L: 5.8, W: 2.2, wheelR: 0.44, accel: 6,  top: 32, grip: 5.5, mass: 2.5, value: 0, security: 9,
             body: [[0, .55], [0, 2.5], [4.3, 2.5], [4.6, 2.1], [5.8, 1.5], [5.8, .55]], cab: [[4.35, 2.45], [4.62, 2.08], [5.55, 1.52], [4.4, 1.52]], roof: [0.1, 4.2, 2.5] },
};
MODELS.bus = { name: 'Transit Coach', maker: 'Solana Transit', L: 11.5, W: 2.6, wheelR: 0.5, accel: 4, top: 26, grip: 4.5, mass: 4, value: 0, security: 3, body: [[0, .5], [0, 3], [11.5, 3], [11.5, .5]], cab: [[10.6, 2.9], [11.4, 2.9], [11.4, 1.4], [10.6, 1.4]], roof: [0.2, 11.2, 3] };
MODELS.truck = { name: 'Service Truck', maker: 'Gruber', L: 7, W: 2.4, wheelR: 0.48, accel: 5, top: 30, grip: 5, mass: 3, value: 9000, security: 2, body: [[0, .5], [0, 2.6], [5.2, 2.6], [5.4, 2.2], [7, 1.6], [7, .5]], cab: [[5.3, 2.5], [5.5, 2.1], [6.8, 1.6], [5.3, 1.6]], roof: [0.1, 5.2, 2.6] };
// Real vehicle models (Blender-prepped Sketchfab/Khronos assets) per gameplay class
// models whose nose points down -Z in the source file (checked by photographing every model from behind)
const FLIPPED = new Set(['sedan', 'police']);
export const ASSET_FOR = { marlin: ['sedan', 'wagon', 'hatch', 'compact', 'coupe'], caiman: ['suv', 'offroad'], pelican: ['pickup'], taxi: ['taxi'], police: ['police'], mako: ['goblin', 'concept1', 'hero'], bus: ['citybus', 'schoolbus'], truck: ['garbage', 'postvan', 'towtruck', 'ambulance', 'firetruck'] };
export const CAR_ASSETS = {};
export const REFLECT = { tex: null };
const TRAFFIC_POOL = ['marlin', 'marlin', 'marlin', 'marlin', 'caiman', 'caiman', 'pelican', 'taxi', 'taxi', 'mako', 'bus', 'truck', 'truck'];
const hasAsset = k => (ASSET_FOR[k] || []).some(id => CAR_ASSETS[id]);
export const randomTrafficModel = () => { for (let i = 0; i < 8; i++) { const k = pick(TRAFFIC_POOL); if ((k !== 'bus' && k !== 'truck') || hasAsset(k)) return k; } return 'marlin'; };
const GLASS = new THREE.MeshPhysicalMaterial({ color: 0x0b1218, metalness: 0, roughness: 0.04, transmission: 0, transparent: true, opacity: 0.62, clearcoat: 1, envMapIntensity: 1.8 });
export function registerCar(id, gltf, meta) {
  const root = gltf.scene; const parts = { body: null, wheels: {} };
  root.traverse(o => {
    if (o.isMesh) { o.castShadow = true; o.receiveShadow = false;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const up = mats.map(m => {
        const n = (m.name || '').toLowerCase();
        if (/glass|window|windshield/.test(n)) return GLASS;
        if (m.name === meta.paint_guess || /paint|car_body|^body/.test(n)) {
          const p = new THREE.MeshPhysicalMaterial({ map: m.map, normalMap: m.normalMap, color: m.color, metalness: 0.45, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.25 });
          p.userData.paint = true; p.name = m.name; return p; }
        if (/chrome|rim|metal/.test(n)) { m.metalness = Math.max(m.metalness, 0.9); m.roughness = Math.min(m.roughness, 0.25); }
        if (/tire|tyre|rubber|wheel/.test(n)) { m.roughness = 0.85; m.metalness = 0; }
        return m;
      });
      o.material = Array.isArray(o.material) ? up : up[0];
    }
  });
  root.traverse(o => { if (/^wheel_[FR][LR]/.test(o.name) && !parts.wheels[o.name.slice(6, 8)]) parts.wheels[o.name.slice(6, 8)] = o; });
  root.traverse(o => { if (o.name === 'body' && !parts.body) parts.body = o; });
  CAR_ASSETS[id] = { root, parts, meta };
}
const MIAMI_PAINT = [0xff4f8b, 0x2ad4c4, 0xf5f5f0, 0x111317, 0xffc145, 0x5b6cff, 0xb7bcc2, 0xe8402a, 0x7fd36b, 0xf28fb5, 0x1c3d6e, 0x8a1c2b, 0xe8e2d0];

function chaikin(pts, iters = 2) {
  let p = pts;
  for (let k = 0; k < iters; k++) {
    const out = [];
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      const flat = Math.abs(a[1] - b[1]) < 1e-3 && a[1] < 0.6; // keep the underside flat
      if (flat) { out.push(a); continue; }
      out.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    p = out;
  }
  return p;
}
function profileGeo(points, width, bevel = 0.06) {
  points = chaikin(points, 2);
  const sh = new THREE.Shape(); sh.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) sh.lineTo(points[i][0], points[i][1]);
  const g = new THREE.ExtrudeGeometry(sh, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel * 1.6, bevelSize: bevel, bevelSegments: 3, curveSegments: 4 });
  g.translate(0, 0, -(width - bevel * 2) / 2);
  g.rotateY(-Math.PI / 2); // shape x -> world z(-)... after rotation: x->z
  return g;
}
const geoCache = {};
function modelGeos(key) {
  if (geoCache[key]) return geoCache[key];
  const m = MODELS[key];
  const body = profileGeo(m.body, m.W, 0.07); body.translate(0, 0, -m.L / 2);
  const cab = profileGeo(m.cab, m.W - 0.22, 0.04); cab.translate(0, 0, -m.L / 2);
  const roof = new THREE.BoxGeometry(m.W - 0.16, 0.07, m.roof[1] - m.roof[0]); roof.translate(0, m.roof[2] + 0.02, (m.roof[0] + m.roof[1]) / 2 - m.L / 2);
  // after rotateY(-pi/2): shape x maps to +z? verify: rotateY(-90): (x,0,0)->(0,0,x)
  const bodyAll = mergeGeometries([body.index ? body.toNonIndexed() : body, roof.toNonIndexed()]);
  const r = m.wheelR;
  const tire = new THREE.CylinderGeometry(r, r, 0.26, 16); tire.rotateZ(Math.PI / 2);
  const rim = new THREE.CylinderGeometry(r * 0.62, r * 0.62, 0.28, 10); rim.rotateZ(Math.PI / 2);
  const hl = new THREE.BoxGeometry(0.38, 0.12, 0.06), tl = new THREE.BoxGeometry(0.42, 0.1, 0.06);
  return geoCache[key] = { body: bodyAll, cab, tire, rim, hl, tl };
}
const MAT = {
  glass: new THREE.MeshPhysicalMaterial({ color: 0x0a1015, metalness: 0.2, roughness: 0.05, clearcoat: 1, envMapIntensity: 1.6 }),
  tire: new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.9 }),
  rim: new THREE.MeshStandardMaterial({ color: 0xc8ccd0, metalness: 1, roughness: 0.25 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.6, roughness: 0.4 }),
};

export class Vehicle {
  constructor(key, scene, color) {
    this.key = key; this.m = MODELS[key]; this.scene = scene;
    if (this.m.boat) { this._boat(color); return; }
    const g = modelGeos(key), m = this.m;
    this.group = new THREE.Group();
    this.visual = new THREE.Group(); this.group.add(this.visual);
    const paintCol = color ?? (m.police ? 0x10131a : m.taxi ? 0x2ad4c4 : key === 'van' ? 0x4a5560 : pick(MIAMI_PAINT));
    this.paintColor = color ?? (m.police || m.taxi ? null : (Math.random() < 0.55 ? null : paintCol)); this.keepLivery = !!(m.police || m.taxi || key === 'bus' || key === 'truck');
    this.paint = new THREE.MeshPhysicalMaterial({ color: paintCol, metalness: 0.55, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 });
    const body = new THREE.Mesh(g.body, this.paint); body.position.y = 0.05; body.castShadow = true; body.receiveShadow = true;
    const cab = new THREE.Mesh(g.cab, MAT.glass); cab.position.y = 0.05;
    this.visual.add(body, cab);
    if (m.police) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(m.W + 0.02, 0.32, 2.2), new THREE.MeshPhysicalMaterial({ color: 0xf2f2f2, roughness: 0.3, clearcoat: 1 }));
      stripe.position.set(0, 0.78, 0.1); this.visual.add(stripe);
      this.lightbarR = new THREE.MeshBasicMaterial({ color: 0xff0000, toneMapped: false }); this.lightbarB = new THREE.MeshBasicMaterial({ color: 0x0040ff, toneMapped: false });
      const lb1 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.25), this.lightbarR), lb2 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.25), this.lightbarB);
      lb1.position.set(-0.32, m.roof[2] + 0.13, (m.roof[0] + m.roof[1]) / 2 - m.L / 2); lb2.position.copy(lb1.position); lb2.position.x = 0.32; this.visual.add(lb1, lb2);
    }
    if (m.taxi) { const sign = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.22, 0.25), new THREE.MeshBasicMaterial({ color: 0xffe08a, toneMapped: false })); sign.position.set(0, m.roof[2] + 0.17, (m.roof[0] + m.roof[1]) / 2 - m.L / 2); this.visual.add(sign); this.taxiSign = sign; }
    if (key === 'pelican') { const bed = new THREE.Mesh(new THREE.BoxGeometry(m.W - 0.25, 0.05, 2.0), MAT.chrome); bed.position.set(0, 1.0, -m.L / 2 + 1.15); this.visual.add(bed); }
    for (const sx of [-1, 1]) { const mir = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.14), this.paint); mir.position.set(sx * (m.W / 2 + 0.06), (m.cab[0][1] || 1) + 0.08, m.cab[0][0] + 0.35 - m.L / 2); this.visual.add(mir); }
    const bump = new THREE.BoxGeometry(m.W - 0.1, 0.22, 0.14);
    const fb = new THREE.Mesh(bump, MAT.chrome); fb.position.set(0, 0.42, m.L / 2 + 0.06); const rb = fb.clone(); rb.position.z = -m.L / 2 - 0.06; this.visual.add(fb, rb);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(m.W + 0.02, 0.12, m.L * 0.55), MAT.chrome); sill.position.set(0, 0.42, 0); this.visual.add(sill);
    // lights
    this.headMat = new THREE.MeshBasicMaterial({ color: 0xfff4dd, toneMapped: false });
    this.tailMat = new THREE.MeshBasicMaterial({ color: 0xff1a1a, toneMapped: false });
    const fz = m.L / 2 + 0.07, hy = m.body.find(p => p[0] >= m.L - 0.01)?.[1] ?? 0.7;
    for (const sx of [-1, 1]) {
      const h = new THREE.Mesh(g.hl, this.headMat); h.position.set(sx * (m.W / 2 - 0.3), Math.max(0.55, hy * 0.85 + 0.05), fz); this.visual.add(h);
      const t = new THREE.Mesh(g.tl, this.tailMat); t.position.set(sx * (m.W / 2 - 0.28), 0.82 + (key === 'van' ? 0.6 : 0), -m.L / 2 - 0.08); this.visual.add(t);
    }
    // wheels
    this.wheels = [];
    const wx = m.W / 2 - 0.12, wz = m.L / 2 - 0.85;
    for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
      const w = new THREE.Group(); const spin = new THREE.Group();
      const t = new THREE.Mesh(g.tire, MAT.tire); const r = new THREE.Mesh(g.rim, MAT.rim); r.position.x = sx * 0.01;
      spin.add(t, r); w.add(spin); w.position.set(sx * wx, m.wheelR, sz * wz); this.group.add(w);
      this.wheels.push({ g: w, spin, front: sz > 0 });
    }
    // physics state
    this.pos = this.group.position; this.heading = 0; this.vel = new THREE.Vector2(); this.angVel = 0;
    this.steer = 0; this.throttle = 0; this.brake = 0; this.handbrake = false;
    this.health = 1000; this.speed = 0; this.slip = 0; this.driver = null; this.mode = 'parked';
    this.roll = 0; this.pitch = 0; this.wheelRot = 0; this.alarm = 0; this.lights = false;
    this.identified = false; this.tracker = m.security >= 2; this.locked = true;
    this.r = Math.min(m.W, m.L) / 2; this.lenHalf = m.L / 2;
    scene.add(this.group);
    this.applyAsset();
  }
  _boat(color) {
    const m = this.m; this.group = new THREE.Group(); this.visual = new THREE.Group(); this.group.add(this.visual);
    this.paint = new THREE.MeshPhysicalMaterial({ color: color ?? pick([0xffffff, 0xff4f8b, 0x2ad4c4, 0x111317, 0xffc145]), metalness: 0.2, roughness: 0.25, clearcoat: 1 });
    const sh = new THREE.Shape(); const L = m.L, W = m.W;
    sh.moveTo(-W / 2, -L / 2); sh.lineTo(W / 2, -L / 2); sh.lineTo(W / 2, L * 0.15); sh.quadraticCurveTo(W / 2, L * 0.42, 0, L / 2); sh.quadraticCurveTo(-W / 2, L * 0.42, -W / 2, L * 0.15); sh.closePath();
    const hg = new THREE.ExtrudeGeometry(sh, { depth: 1.1, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2 }); hg.rotateX(Math.PI / 2); hg.translate(0, 0.9, 0);
    const hull = new THREE.Mesh(hg, this.paint); hull.castShadow = true; this.visual.add(hull);
    const white = new THREE.MeshStandardMaterial({ color: 0xf2f2f0, roughness: 0.5 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(W - 0.4, 0.1, L * 0.7), white); deck.position.set(0, 0.92, -L * 0.1); this.visual.add(deck);
    if (m.jet) { this.visual.scale.set(1, 0.7, 1); }
    const ws = new THREE.Mesh(new THREE.BoxGeometry(W - 0.5, m.jet ? 0.3 : 0.6, 0.08), MAT.glass); ws.position.set(0, 1.25, L * 0.12); ws.rotation.x = -0.5; this.visual.add(ws);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(W - 0.8, 0.5, 1.2), new THREE.MeshStandardMaterial({ color: 0x2a2a30, roughness: 0.9 })); seat.position.set(0, 1.2, -L * 0.15); this.visual.add(seat);
    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.1, 0.6), MAT.chrome); motor.position.set(0, 0.8, -L / 2 - 0.25); this.visual.add(motor);
    this.headMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }); this.tailMat = new THREE.MeshBasicMaterial({ color: 0xff2020, toneMapped: false });
    const nav = new THREE.Mesh(new THREE.SphereGeometry(0.08), this.headMat); nav.position.set(0, 1.6, L * 0.1); this.visual.add(nav);
    this.wheels = []; this.pos = this.group.position; this.heading = 0; this.vel = new THREE.Vector2(); this.angVel = 0;
    this.steer = 0; this.throttle = 0; this.brake = 0; this.handbrake = false; this.health = 1000; this.speed = 0; this.slip = 0; this.driver = null; this.mode = 'parked';
    this.roll = 0; this.pitch = 0; this.wheelRot = 0; this.alarm = 0; this.lights = false; this.identified = false; this.tracker = false; this.locked = false;
    this.r = W / 2; this.lenHalf = L / 2; this.pos.y = WATER_Y - 0.35;
    this.scene.add(this.group);
  }
  boatPhysics(dt, t = 0) {
    const m = this.m; const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    let vf = this.vel.x * fx + this.vel.y * fz, vs = this.vel.x * fz - this.vel.y * fx;
    if (this.throttle > 0) vf += this.throttle * m.accel * (1 - clamp(vf / m.top, 0, 1) ** 2) * dt;
    else if (this.throttle < 0) vf += this.throttle * 5 * dt * (vf > -6 ? 1 : 0);
    vf -= vf * (0.35 + 0.004 * Math.abs(vf)) * dt; vs *= Math.exp(-m.grip * dt);
    const yaw = this.steer * 1.25 * clamp(Math.abs(vf) / 5, 0.25, 1) * Math.sign(vf || 1);
    this.angVel = lerp(this.angVel, yaw, 1 - Math.exp(-3 * dt)); this.heading = wrapAngle(this.heading + this.angVel * dt);
    const nfx = Math.sin(this.heading), nfz = Math.cos(this.heading);
    this.vel.set(nfx * vf + nfz * vs, nfz * vf - nfx * vs);
    const nx = this.pos.x + this.vel.x * dt, nz = this.pos.z + this.vel.y * dt;
    const bowX = nx + nfx * this.lenHalf, bowZ = nz + nfz * this.lenHalf;
    let impact = 0;
    if (waterDepth(bowX, bowZ) < 0.7 || waterDepth(nx, nz) < 0.7) { impact = Math.hypot(this.vel.x, this.vel.y); this.vel.multiplyScalar(-0.25); }
    else { this.pos.x = nx; this.pos.z = nz; }
    this.speed = vf; this.slip = Math.abs(vs);
    this.pos.y = WATER_Y - 0.35 + Math.sin(t * 1.7 + this.pos.x * 0.1) * 0.08 + clamp(Math.abs(vf) / m.top, 0, 1) * 0.25;
    this.visual.rotation.set(-clamp(vf / m.top, 0, 1) * 0.12 + Math.sin(t * 1.3) * 0.02, 0, -this.angVel * 0.15);
    this.group.rotation.y = this.heading;
    if (impact > 4) this.damage(impact * 8);
    return impact;
  }
  get fwd() { return new THREE.Vector2(Math.sin(this.heading), Math.cos(this.heading)); }
  // arcade physics
  physics(dt, col) {
    const m = this.m;
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    let vf = this.vel.x * fx + this.vel.y * fz, vs = this.vel.x * fz - this.vel.y * fx;
    const dead = this.health <= 0;
    // v5: fuel, damage-dependent power, random stalls when the engine is wrecked
    const hf = clamp(this.health / 1000, 0, 1);
    if (this.stallT > 0) this.stallT -= dt; else if (hf < 0.3 && hf > 0 && this.mode === 'player' && Math.random() < dt * 0.05) { this.stallT = 1.1; }
    const thr = dead || this.stallT > 0 ? 0 : this.fuel <= 0 ? this.throttle * 0.45 : this.throttle; // empty tank = limp home, never stranded
    const topF = hf < 0.6 ? 0.55 + 0.45 * hf / 0.6 : 1, top = m.top * topF;
    // engine
    if (thr > 0) vf += thr * m.accel * topF * (1 - clamp(vf / top, 0, 1) ** 2) * dt;
    else if (thr < 0) { if (vf > 0.5) vf += thr * 22 * dt; else vf += thr * m.accel * 0.5 * (vf > -12 ? 1 : 0) * dt; }
    if (this.brake > 0) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 24 * this.brake * dt);
    // drag & rolling
    vf -= vf * (0.0022 * Math.abs(vf) + 0.12) * dt * (thr === 0 ? 2.2 : 1);
    // lateral grip
    let grip = m.grip * (this.handbrake ? 0.18 : 1) * (dead ? 0.7 : 1);
    const lostGrip = Math.abs(vs) > 4.5 && !this.handbrake ? 0.55 : 1;
    vs *= Math.exp(-grip * lostGrip * dt);
    if (this.handbrake) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 7 * dt);
    this.slip = Math.abs(vs);
    // steering
    const speedFactor = clamp(Math.abs(vf) / 6, 0, 1) * (1 - clamp(Math.abs(vf) / (m.top * 1.6), 0, 0.55));
    if (!this.pullDir) this.pullDir = Math.random() < 0.5 ? -1 : 1;
    const pull = hf < 0.6 ? (0.6 - hf) * 0.55 * this.pullDir : 0;   // bent steering after heavy crashes
    const targetYaw = (this.steer * 2.3 + pull) * speedFactor * Math.sign(vf || 1) * (this.handbrake ? 1.35 : 1);
    this.angVel = lerp(this.angVel, targetYaw, 1 - Math.exp(-8 * dt));
    this.heading = wrapAngle(this.heading + this.angVel * dt);
    const nfx = Math.sin(this.heading), nfz = Math.cos(this.heading);
    this.vel.set(nfx * vf + nfz * vs, nfz * vf - nfx * vs);
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.y * dt;
    this.speed = vf;
    // collision with world (two circles)
    let impact = 0;
    for (const off of [this.lenHalf - this.r * 0.9, -(this.lenHalf - this.r * 0.9)]) {
      const p = { x: this.pos.x + nfx * off, z: this.pos.z + nfz * off };
      const hit = col.circle(p, this.r * 0.95, 0);
      if (hit) {
        this.pos.x += p.x - (this.pos.x + nfx * off); this.pos.z += p.z - (this.pos.z + nfz * off);
        const vn = this.vel.x * hit.nx + this.vel.y * hit.nz;
        if (vn < 0) { impact = Math.max(impact, -vn); this.vel.x -= vn * hit.nx * 1.35; this.vel.y -= vn * hit.nz * 1.35; this.vel.multiplyScalar(0.85); this.angVel += (Math.random() - 0.5) * -vn * 0.08; }
      }
    }
    if (impact > 3) this.damage(impact * impact * 2.2);
    return impact;
  }
  damage(a) { const wasAlive = this.health > 0; this.health -= a; if (this.health < 0) this.health = 0; return wasAlive && this.health <= 0; }
  applyAsset(assetId) {
    if (this.m.boat || this.key === 'van') return false;
    const opts = (ASSET_FOR[this.key] || []).filter(id => CAR_ASSETS[id]);
    const A = CAR_ASSETS[assetId] || CAR_ASSETS[pick(opts)]; if (!A) return false;
    const meta = A.meta, m = this.m;
    // drop procedural visuals
    this.visual.clear(); for (const w of this.wheels) this.group.remove(w.g); this.wheels = [];
    const body = A.parts.body ? A.parts.body.clone(true) : A.root.clone(true);
    body.position.set(0, 0, 0);
    const flip = FLIPPED.has(meta.id); if (flip) body.rotation.y = Math.PI; // these models were authored facing backwards: turn them round so the nose leads
    // per-instance paint (clone paint materials so each car can have its own colour)
    const col = this.paintColor;
    body.traverse(o => { if (!o.isMesh) return; const mats = Array.isArray(o.material) ? o.material : [o.material];
      const nm = mats.map(mt => { if (mt === GLASS && REFLECT.tex && !GLASS.envMap) { GLASS.envMap = REFLECT.tex; GLASS.needsUpdate = true; } if (!mt.userData?.paint) return mt; const c = mt.clone(); c.userData.paint = true; if (REFLECT.tex) { c.envMap = REFLECT.tex; c.envMapIntensity = 1.6; } if (col != null && !this.keepLivery) { c.map = null; c.color.set(col); } this.paint = c; return c; });
      o.material = Array.isArray(o.material) ? nm : nm[0]; });
    if (!this.paint || !this.paint.userData?.paint) this.paint = new THREE.MeshPhysicalMaterial({ color: col ?? 0xffffff });
    this.visual.add(body);
    for (const [k, w0] of Object.entries(A.parts.wheels)) {
      const g = new THREE.Group(), spin = new THREE.Group(), w = w0.clone(true); w.position.set(0, 0, 0); if (flip) w.rotation.y += Math.PI;
      spin.add(w); g.add(spin); g.position.copy(w0.position); if (flip) { g.position.x *= -1; g.position.z *= -1; } this.group.add(g); this.wheels.push({ g, spin, front: flip ? k[0] !== 'F' : k[0] === 'F' });
    }
    // lights hugging the real bodywork
    const L = meta.L, W = meta.W, H = meta.H, ly = Math.min(0.85, Math.max(0.55, H * 0.42));
    const hg = new THREE.PlaneGeometry(0.34, 0.1), tg = new THREE.PlaneGeometry(0.38, 0.09);
    this.assetHeads = []; this.assetTails = [];
    for (const sx of [-1, 1]) {
      const h = new THREE.Mesh(hg, this.headMat); h.position.set(sx * (W / 2 - 0.38), ly, L / 2 - 0.02); this.visual.add(h); this.assetHeads.push(h);
      const t = new THREE.Mesh(tg, this.tailMat); t.position.set(sx * (W / 2 - 0.34), ly + 0.12, -L / 2 + 0.02); t.rotation.y = Math.PI; this.visual.add(t); this.assetTails.push(t);
    }
    const wr = Object.values(meta.wheels || {})[0]?.r; this.wheelR = wr || this.m.wheelR;
    // v5.1 indicators: amber lamps at all four corners, blink at ~1.5 Hz when signalling
    if (!this.indMat) { this.indMatL = new THREE.MeshBasicMaterial({ color: 0x331a00, toneMapped: false }); this.indMatR = new THREE.MeshBasicMaterial({ color: 0x331a00, toneMapped: false }); }
    const ig = new THREE.PlaneGeometry(0.13, 0.09);
    for (const [sx, mat] of [[1, this.indMatL], [-1, this.indMatR]]) for (const fz of [1, -1]) {
      const m2 = new THREE.Mesh(ig, mat); m2.position.set(sx * (W / 2 - 0.12), ly - 0.02, fz * (L / 2 - 0.03)); if (fz < 0) m2.rotation.y = Math.PI; this.visual.add(m2);
    }
    if (m.police && this.lightbarR) {
      const lb1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.11, 0.24), this.lightbarR), lb2 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.11, 0.24), this.lightbarB);
      lb1.position.set(-0.3, H - 0.02, -0.15); lb2.position.set(0.3, H - 0.02, -0.15); this.visual.add(lb1, lb2);
    }
    this.r = Math.min(W, L) / 2; this.lenHalf = L / 2; this.assetId = meta.id; this.assetMeta = meta;
    return true;
  }
  syncVisual(dt, night, braking) {
    this.group.rotation.y = this.heading;
    if (this.m.boat) { this.headMat.color.setScalar(night > 0.3 ? 4 : 0.6); return; }
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    const vs = this.vel.x * fz - this.vel.y * fx;
    this.roll = lerp(this.roll, clamp(-this.angVel * this.speed * 0.006, -0.09, 0.09), 1 - Math.exp(-6 * dt));
    this.pitch = lerp(this.pitch, clamp((braking ? 0.035 : 0) - this.throttle * 0.02, -0.04, 0.05), 1 - Math.exp(-5 * dt));
    this.visual.rotation.set(this.pitch, 0, this.roll);
    this.wheelRot += this.speed * dt / (this.wheelR || this.m.wheelR);
    for (const w of this.wheels) { w.spin.rotation.x = this.wheelRot; if (w.front) w.g.rotation.y = this.steer * 0.5; }
    const on = night > 0.3 || this.lights;
    this.headMat.color.setScalar(on ? 4 : 0.6);
    this.tailMat.color.setRGB(braking ? 5 : on ? 1.6 : 0.5, 0.05, 0.05);
    if (this.indMatL) { const on = this.blinkT = ((this.blinkT || 0) + dt) % 0.66, lit = on < 0.36, hz = this.hazard;
      this.indMatL.color.setHex((this.signal === 'L' || hz) && lit ? 0xffa21a : 0x2a1500); this.indMatR.color.setHex((this.signal === 'R' || hz) && lit ? 0xffa21a : 0x2a1500);
      if (lit && this.indMatL.color.r > 0.5) this.indMatL.color.multiplyScalar(3); if (lit && this.indMatR.color.r > 0.5) this.indMatR.color.multiplyScalar(3); }
    if (this.assetHeads) { for (const h of this.assetHeads) h.visible = on; for (const t of this.assetTails) t.visible = on || braking; }
    if (this.health < 300) this.paint.color.lerp(new THREE.Color(0x222222), 0.002);
  }
  remove() { this.scene.remove(this.group); }
}

// skid marks + particles
export class FX {
  constructor(scene) {
    this.scene = scene;
    const MAX = 1200; this.skidMax = MAX; this.skidI = 0;
    const g = new THREE.PlaneGeometry(0.28, 0.9); g.rotateX(-Math.PI / 2);
    this.skids = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0x050505, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), MAX);
    this.skids.frustumCulled = false; this.skids.userData.dynamic = true; const z = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < MAX; i++) this.skids.setMatrixAt(i, z); scene.add(this.skids);
    // smoke / sparks / blood particles (simple sprite pool)
    const sTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
    this.parts = [];
    for (let i = 0; i < 160; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sTex, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scene.add(s); this.parts.push({ s, life: 0, max: 1, v: new THREE.Vector3(), grow: 1 }); }
    this.pi = 0;
    // tracers
    this.tracers = [];
    // muzzle light
    this.flash = new THREE.PointLight(0xffaa55, 0, 12); scene.add(this.flash);
  }
  skid(x, z, heading) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0.03, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), heading), new THREE.Vector3(1, 1, 1));
    this.skids.setMatrixAt(this.skidI, m); this.skidI = (this.skidI + 1) % this.skidMax; this.skids.instanceMatrix.needsUpdate = true;
  }
  emit(pos, color, size, life, vel, grow = 2.5, opacity = 0.6, additive = false) {
    const p = this.parts[this.pi = (this.pi + 1) % this.parts.length];
    p.s.visible = true; p.s.position.copy(pos); p.s.material.color.set(color); p.s.material.opacity = opacity; p.s.material.blending = additive ? THREE.AdditiveBlending : THREE.NormalBlending;
    p.s.scale.setScalar(size); p.life = life; p.max = life; p.v.copy(vel); p.grow = grow; p.op = opacity;
  }
  tracer(a, b) {
    const g = new THREE.BufferGeometry().setFromPoints([a, b]);
    const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: 0.9, toneMapped: false }));
    this.scene.add(l); this.tracers.push({ l, t: 0.06 });
    this.flash.position.copy(a); this.flash.intensity = 30;
  }
  update(dt) {
    for (const p of this.parts) {
      if (p.life <= 0) continue; p.life -= dt;
      if (p.life <= 0) { p.s.visible = false; continue; }
      p.s.position.addScaledVector(p.v, dt); p.s.scale.multiplyScalar(1 + p.grow * dt * 0.5);
      p.s.material.opacity = p.op * (p.life / p.max);
    }
    for (let i = this.tracers.length - 1; i >= 0; i--) { const t = this.tracers[i]; t.t -= dt; if (t.t <= 0) { this.scene.remove(t.l); t.l.geometry.dispose(); this.tracers.splice(i, 1); } }
    this.flash.intensity *= Math.exp(-30 * dt);
  }
}
