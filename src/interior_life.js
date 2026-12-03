// Life inside shops and homes: staff who work their stations, customers who walk in from the street,
// queue, order, sit down to eat or browse the shelves, pay, and leave; waiters who carry plates to
// tables; homeowners who move around their house. Everyone walks on a small nav grid built from the
// room's furniture, and everyone runs for the door if you pull a gun.
import * as THREE from 'three';
import { Character, PED_KINDS, realKind } from './characters.js';
import { clamp, pick } from './config.js';
import { LINES, groupOf as groupOfU } from './voices.js';

const CELL = 0.4;
const WALK = 1.25, RUN = 4.6;
const lerpA = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
const X = new THREE.Vector3(1, 0, 0), _q = new THREE.Quaternion();
function sitPose(ch) { const B = ch.bones; if (!B) return; for (const [n, a] of [['LeftUpLeg', -1.45], ['RightUpLeg', -1.45], ['LeftLeg', 1.5], ['RightLeg', 1.5]]) if (B[n]) B[n].quaternion.multiply(_q.setFromAxisAngle(X, a)); }
function armsOut(ch, a = 0.9) { const B = ch.bones; if (!B) return; for (const n of ['RightArm', 'LeftArm']) if (B[n]) B[n].quaternion.multiply(_q.setFromAxisAngle(X, -a)); for (const n of ['RightForeArm', 'LeftForeArm']) if (B[n]) B[n].quaternion.multiply(_q.setFromAxisAngle(X, -0.6)); }

// ---------------------------------------------------------------- props (plates, cups, trays)
let P = null;
function props() {
  if (P) return P;
  const std = (c, r = 0.4) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  P = {
    plate: new THREE.CylinderGeometry(0.13, 0.11, 0.02, 18), cup: new THREE.CylinderGeometry(0.045, 0.035, 0.1, 12), food: new THREE.SphereGeometry(0.07, 10, 6), tray: new THREE.BoxGeometry(0.42, 0.02, 0.3),
    white: std(0xf6f4ee, 0.25), tray_m: std(0x2a2a2a, 0.4), foods: [0xd99a4a, 0x8a4a2a, 0x7fd36b, 0xe8402a, 0xf2d0a0, 0xffc145].map(c => std(c, 0.7)), coffee: std(0x4a2a12, 0.2),
  };
  return P;
}
// meshes for the startup shader warm-up
export function warmMeshes() { const p = props(); const out = [meal('plate'), meal('drink')]; const t = new THREE.Mesh(p.tray, p.tray_m); out.push(t); const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(document.createElement('canvas')), transparent: true, toneMapped: false, depthWrite: false })); const menu = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(document.createElement('canvas')), toneMapped: false })); out.push(sign, menu); return out; }
function meal(kind) {
  const p = props(), g = new THREE.Group();
  if (kind === 'drink') { const c = new THREE.Mesh(p.cup, p.white); c.position.y = 0.05; g.add(c); const top = new THREE.Mesh(new THREE.CircleGeometry(0.04, 10), p.coffee); top.rotation.x = -Math.PI / 2; top.position.y = 0.101; g.add(top); return g; }
  const pl = new THREE.Mesh(p.plate, p.white); pl.position.y = 0.01; g.add(pl);
  for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(p.food, pick(p.foods)); f.scale.set(1, 0.45, 0.8); f.position.set((i - 1) * 0.06, 0.035, (Math.random() - 0.5) * 0.05); g.add(f); }
  const c = new THREE.Mesh(p.cup, p.white); c.position.set(0.17, 0.05, -0.05); g.add(c);
  return g;
}

// ---------------------------------------------------------------- nav grid + A*
function buildNav(I) {
  const r = I.rect, nx = Math.max(2, Math.ceil((r.maxx - r.minx) / CELL)), nz = Math.max(2, Math.ceil((r.maxz - r.minz) / CELL));
  const block = new Uint8Array(nx * nz), pad = 0.24;
  for (const b of I.boxes) {
    if ((b._h || 0) < 0.3) continue;
    const i0 = Math.floor((b.minx - pad - r.minx) / CELL), i1 = Math.floor((b.maxx + pad - r.minx) / CELL), j0 = Math.floor((b.minz - pad - r.minz) / CELL), j1 = Math.floor((b.maxz + pad - r.minz) / CELL);
    for (let i = Math.max(0, i0); i <= Math.min(nx - 1, i1); i++) for (let j = Math.max(0, j0); j <= Math.min(nz - 1, j1); j++) block[i + j * nx] = 1;
  }
  // a short corridor through the doorway is always open
  const e = I.entryIn; for (let t = -1.4; t <= 0.4; t += 0.2) { const x = e.x - I.inward.x * t * 1.2, z = e.z - I.inward.z * t * 1.2; const i = Math.floor((x - r.minx) / CELL), j = Math.floor((z - r.minz) / CELL); if (i >= 0 && j >= 0 && i < nx && j < nz) block[i + j * nx] = 0; }
  return { r, nx, nz, block };
}
function cellOf(N, x, z) { return [clamp(Math.floor((x - N.r.minx) / CELL), 0, N.nx - 1), clamp(Math.floor((z - N.r.minz) / CELL), 0, N.nz - 1)]; }
function free(N, i, j) { return i >= 0 && j >= 0 && i < N.nx && j < N.nz && !N.block[i + j * N.nx]; }
function nearestFree(N, i, j) { if (free(N, i, j)) return [i, j]; for (let r = 1; r < 8; r++) for (let di = -r; di <= r; di++) for (let dj = -r; dj <= r; dj++) if (Math.max(Math.abs(di), Math.abs(dj)) === r && free(N, i + di, j + dj)) return [i + di, j + dj]; return [i, j]; }
function los(N, a, b) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d * 2.5); for (let k = 1; k < n; k++) { const t = k / n; if (!free(N, Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t))) return false; } return true; }
function astar(N, ax, az, bx, bz) {
  const [si, sj] = nearestFree(N, ...cellOf(N, ax, az)), [gi, gj] = nearestFree(N, ...cellOf(N, bx, bz));
  const W = N.nx, n = W * N.nz, start = si + sj * W, goal = gi + gj * W;
  if (!N.g || N.g.length !== n) { N.g = new Float32Array(n); N.came = new Int32Array(n); N.closed = new Uint8Array(n); N.heap = new Int32Array(n * 8); N.hf = new Float32Array(n * 8); }
  const g = N.g, came = N.came, closed = N.closed, heap = N.heap, hf = N.hf; g.fill(1e9); came.fill(-1); closed.fill(0);
  let hn = 0; const push = (k, f) => { let i = hn++; heap[i] = k; hf[i] = f; while (i > 0) { const p = (i - 1) >> 1; if (hf[p] <= hf[i]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; [hf[p], hf[i]] = [hf[i], hf[p]]; i = p; } };
  const pop = () => { const top = heap[0]; hn--; heap[0] = heap[hn]; hf[0] = hf[hn]; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < hn && hf[l] < hf[m]) m = l; if (r < hn && hf[r] < hf[m]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; [hf[m], hf[i]] = [hf[i], hf[m]]; i = m; } return top; };
  const h = k => { const dx = Math.abs(k % W - gi), dz = Math.abs(((k / W) | 0) - gj); return Math.max(dx, dz) + 0.414 * Math.min(dx, dz); };
  g[start] = 0; push(start, h(start));
  while (hn > 0 && hn < heap.length - 8) {
    const cur = pop(); if (closed[cur]) continue; closed[cur] = 1; if (cur === goal) break;
    const ci = cur % W, cj = (cur / W) | 0;
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { if (!di && !dj) continue; const ni = ci + di, nj = cj + dj; if (!free(N, ni, nj)) continue; if (di && dj && (!free(N, ci + di, cj) || !free(N, ci, cj + dj))) continue; const nk = ni + nj * W; if (closed[nk]) continue; const ng = g[cur] + (di && dj ? 1.414 : 1); if (ng < g[nk]) { g[nk] = ng; came[nk] = cur; push(nk, ng + h(nk)); } }
  }
  if (came[goal] < 0 && goal !== start) return [{ x: bx, z: bz }];
  const cells = []; for (let k = goal; k >= 0; k = came[k]) { cells.push([k % W, (k / W) | 0]); if (k === start) break; } cells.reverse();
  // string-pull
  const out = []; let a = cells[0];
  for (let k = 1; k < cells.length; k++) if (!los(N, a, cells[k])) { a = cells[k - 1]; out.push(a); }
  const pts = out.map(([i, j]) => ({ x: N.r.minx + (i + 0.5) * CELL, z: N.r.minz + (j + 0.5) * CELL })); pts.push({ x: bx, z: bz }); return pts;
}

// ---------------------------------------------------------------- the simulation
const FLOW = { eatery: 'dine', food: 'dine', bakery: 'dine', bar: 'dine', store: 'shop', market: 'shop', pharmacy: 'shop', smoke: 'shop', botanica: 'shop', phone: 'shop', pet: 'shop', clothes: 'shop', thrift: 'shop', surf: 'shop', sneakers: 'shop', records: 'shop', books: 'shop', jewelry: 'shop', pawn: 'shop', bike: 'shop', flowers: 'shop', retail: 'shop', laundry: 'laundry', salon: 'service', barber: 'service', tattoo: 'service', yoga: 'service', mall: 'mall', hospital: 'clinic', police: 'clinic', house: 'home', safe: 'none' };
const CAP = { dine: 6, shop: 3, laundry: 3, service: 3, mall: 8, clinic: 4 };

export class InteriorLife {
  constructor(G) { this.G = G; this.queue = []; }
  kind() { return realKind(Math.random() < 0.5 ? 'male' : 'female'); }
  // characters are created a few per frame so walking up to a door never stalls the game
  make(u, at, yaw, cb) { this.queue.push({ u, at, yaw, cb }); }
  pump() { if (PED_KINDS.length < 6 && this.G.t < 90) return; for (let n = 0; n < 2 && this.queue.length; n++) { const q = this.queue.shift(); if (!q.u.life) continue; const ch = new Character(this.G.scene, this.kind()); ch.pos.set(q.at.x, 0, q.at.z); ch.yaw = q.yaw || 0; ch.root.position.copy(ch.pos); q.cb(ch); } }

  // everyone inside open interiors, in the shape the combat code expects ({ ch, fleeT, threat, ... })
  targets(units) { const out = []; for (const u of units) if (u.life) for (const a of u.life.actors) out.push(a); return out; }
  start(u) {
    const G = this.G, I = u.I, flow = FLOW[u.kind] || 'shop';
    const L = u.life = { flow, actors: [], t: 0, next: 2 + Math.random() * 4, nav: buildNav(I), queueOrder: [], panic: false, props: [] };
    for (const s of I.seats) s.busy = null;
    if (flow === 'none') return;
    if (flow === 'home') { if (Math.random() < 0.55 && G.hours > 7 && G.hours < 23.5) { const sp = pick([...I.spots, ...I.seats]); this.make(u, sp, sp.yaw, ch => { const a = this.add(u, ch, 'resident'); if (!sp.busy && I.seats.includes(sp)) this.sit(a, sp); else a.state = 'idle'; a.t = 5 + Math.random() * 10; u.resident = ch; u.residentA = a; }); } return; }
    const open = G.interiors.isOpen(u); L.open = open;
    if (!open) return;
    // staff
    if (I.staff) this.make(u, I.staff, I.staff.yaw, ch => { const a = this.add(u, ch, 'staff'); a.state = 'station'; a.t = 3 + Math.random() * 5; });
    if (flow === 'dine' && (u.sub === 'diner' || u.sub === 'restaurant' || u.kind === 'bar') && I.seats.some(s => s.tx !== undefined)) {
      const home = { x: I.service.x + I.tangent.x * 1.6, z: I.service.z + I.tangent.z * 1.6 };
      L.waiterHome = home; this.make(u, home, 0, ch => { const a = this.add(u, ch, 'waiter'); a.state = 'home'; a.t = 2; });
    }
    // the room is already busy when you walk in
    const cap = this.cap(u), pre = Math.round(cap * (0.4 + Math.random() * 0.3));
    for (let k = 0; k < pre; k++) {
      if (flow === 'dine' || flow === 'service' || flow === 'clinic' || flow === 'laundry' || (flow === 'mall' && k % 2)) { const s = this.freeSeat(u, flow === 'service' ? 'station' : null); if (s) { s.busy = 'pre'; this.make(u, s, s.yaw, ch => { const a = this.add(u, ch, 'customer'); s.busy = null; this.sit(a, s); a.t = 10 + Math.random() * 40; a.ate = flow === 'dine'; if (flow === 'dine') this.serve(u, a); }); continue; } }
      if (I.spots.length) { const sp = pick(I.spots); this.make(u, sp, sp.yaw, ch => { const a = this.add(u, ch, 'customer'); a.browse = 1 + Math.floor(Math.random() * 2); a.state = 'browse'; a.t = 3 + Math.random() * 5; }); }
    }
  }
  stop(u) {
    const L = u.life; if (!L) return;
    const I = u.I, inside = p => p.x > I.rect.minx && p.x < I.rect.maxx && p.z > I.rect.minz && p.z < I.rect.maxz;
    for (const a of L.actors) { if (a.prop) a.prop.parent?.remove(a.prop); if (a.tray) a.tray.parent?.remove(a.tray);
      if (!a.ch.dead && a.role === 'customer' && !inside(a.ch.pos) && this.G.npcs.adoptPed) this.G.npcs.adoptPed(a.ch); else a.ch.remove(); }
    for (const p of L.props) p.parent?.remove(p);
    u.life = null; u.resident = null;
  }
  cap(u) {
    const G = this.G, f = FLOW[u.kind], h = G.hours; let c = CAP[f] || 3;
    if (f === 'dine') { c = Math.min(c, Math.max(2, Math.floor(u.I.seats.length * 0.6))); const peak = (h > 7 && h < 10) || (h > 12 && h < 14.5) || (h > 18.5 && h < 21.5); c = Math.round(c * (peak ? 1 : 0.6)); }
    if (f === 'mall') c = h > 10 && h < 20 ? 8 : 4;
    return Math.max(1, c);
  }
  add(u, ch, role) { const a = { ch, role, state: 'idle', t: 0, path: [], speed: WALK }; u.life.actors.push(a); return a; }
  freeSeat(u, want) { const S = u.I.seats.filter(s => !s.busy && (want === 'station' ? s.station : want === 'table' ? s.tx !== undefined : !s.station)); return S.length ? pick(S) : null; }
  go(u, a, goal, speed = WALK) { const I = u.I, N = u.life.nav, p = a.ch.pos, inside = (x, z) => x > I.rect.minx && x < I.rect.maxx && z > I.rect.minz && z < I.rect.maxz; let path = [];
    const gIn = inside(goal.x, goal.z), pIn = inside(p.x, p.z);
    if (pIn && gIn) path = astar(N, p.x, p.z, goal.x, goal.z);
    else if (!pIn && gIn) path = [I.doorOut, I.entryIn, ...astar(N, I.entryIn.x, I.entryIn.z, goal.x, goal.z)];
    else if (pIn && !gIn) path = [...astar(N, p.x, p.z, I.entryIn.x, I.entryIn.z), I.doorOut, goal];
    else path = [goal];
    a.path = path; a.speed = speed; a.sitting = null; }
  sit(a, s) { a.sitting = s; s.busy = a; a.state = 'sit'; a.ch.pos.set(s.x, 0, s.z); a.ch.yaw = s.yaw; }
  stand(a) { if (a.sitting) { a.sitting.busy = null; a.sitting = null; } if (a.prop) { a.prop.parent?.remove(a.prop); a.prop = null; } }
  serve(u, a, kind) { // put food or a drink on the table in front of a seated customer
    const s = a.sitting; if (!s) return; const m = meal(kind || (u.kind === 'bakery' || u.kind === 'bar' || Math.random() < 0.35 ? 'drink' : 'plate'));
    const tx = s.tx !== undefined ? s.tx : s.x + Math.sin(s.yaw) * 0.4, tz = s.tz !== undefined ? s.tz : s.z + Math.cos(s.yaw) * 0.4;
    const k = s.tx !== undefined ? 0.55 : 0; m.position.set(tx + (s.x - tx) * k * 0.6, s.stool ? 1.05 : 0.76, tz + (s.z - tz) * k * 0.6); m.rotation.y = s.yaw; this.G.scene.add(m); a.prop = m;
  }
  outside(u) { const I = u.I, side = Math.random() < 0.5 ? 1 : -1, d = 10 + Math.random() * 8; return { x: I.doorOut.x - I.inward.x * 1.8 + I.tangent.x * side * d, z: I.doorOut.z - I.inward.z * 1.8 + I.tangent.z * side * d }; }
  spawnPoint(u) { const I = u.I, side = Math.random() < 0.5 ? 1 : -1, d = 9 + Math.random() * 6; return { x: I.doorOut.x - I.inward.x * 1.8 + I.tangent.x * side * d, z: I.doorOut.z - I.inward.z * 1.8 + I.tangent.z * side * d }; }
  curb(u) { const I = u.I; return { x: I.doorOut.x - I.inward.x * 0.6, z: I.doorOut.z - I.inward.z * 0.6 }; }
  // a pedestrian from the street walks in and becomes a customer
  adopt(u, ch) { if (!u.life || !u.life.open || u.life.panic) return false; const a = this.add(u, ch, 'customer'); a.state = 'arrive'; a.browse = u.life.flow === 'mall' ? 3 : 1 + Math.floor(Math.random() * 2); this.next(u, a); return true; }
  queueSpot(u, k) { const I = u.I, q = I.service; return { x: q.x - I.inward.x * 0.9 * k, z: q.z - I.inward.z * 0.9 * k }; }

  // ------------------------------------------------ per frame
  update(u, dt) {
    const L = u.life; if (!L) return; const G = this.G, I = u.I; L.t += dt;
    // panic: a gun out inside, or the wanted level jumping
    const threat = G.interiors.inside === u && G.weapon !== 'fists' && (G.mouse.r || G.mouse.l);
    const wl = G.wanted.level; if ((threat || (wl > (L.wl || 0))) && !L.panic && L.flow !== 'home') this.alarm(u, G.playerPos());
    L.wl = wl;
    // arrivals
    if (L.open && !L.panic && L.flow !== 'home' && L.flow !== 'none') {
      L.next -= dt;
      const live = L.actors.filter(a => a.role === 'customer').length;
      if (L.next <= 0) { L.next = (L.flow === 'mall' ? 4 : L.flow === 'dine' ? 7 : 12) * (0.7 + Math.random() * 0.8); if (live + (L.incoming || 0) < this.cap(u) && G.npcs.recruit?.(u, this.curb(u))) { L.incoming = (L.incoming || 0) + 1; } else if (live + (L.incoming || 0) < this.cap(u)) { const sp = this.spawnPoint(u); this.make(u, sp, 0, ch => { const a = this.add(u, ch, 'customer'); a.state = 'arrive'; a.browse = L.flow === 'mall' ? 3 : 1 + Math.floor(Math.random() * 2); this.next(u, a); }); } }
    }
    for (const a of [...L.actors]) this.step(u, a, dt);
    // people at the same table talk to each other
    L.chatT = (L.chatT ?? 6 + Math.random() * 8) - dt;
    if (L.chatT <= 0 && G.voices && G.interiors.inside === u && !L.panic) { L.chatT = 12 + Math.random() * 14;
      const sat = L.actors.filter(a => a.state === 'sit' && a.sitting && !a.ch.dead && a.role === 'customer');
      let pair = null; for (const a of sat) { const b = sat.find(o => o !== a && Math.hypot(o.ch.pos.x - a.ch.pos.x, o.ch.pos.z - a.ch.pos.z) < 2.2); if (b) { pair = [a, b]; break; } }
      if (pair) { const [l1, l2] = pick(LINES.chat); G.voices.say(pair[0].ch, l1, { maxDist: 12 }); G.voices.say(pair[1].ch, l2, { maxDist: 12, queue: true }); } }
  }
  // something violent happened: customers run, staff duck behind the counter
  alarm(u, at) { const L = u.life; if (!L || L.panic) return; L.panic = true;
    for (const b of L.actors) { if (b.dead || b.ch.dead) continue; if (b.role === 'customer' || b.role === 'resident') { this.stand(b); if (b.target) { b.target.busy = null; b.target = null; } b.state = 'leave'; this.go(u, b, b.role === 'resident' ? u.I.backPt : this.outside(u), RUN); if (b.role === 'resident') b.flee = true; } else { b.state = 'cower'; b.path = []; b.t = 1e9; } }
    this.G.voices?.panic(u); }
  // decide the next thing a customer does
  next(u, a) {
    const I = u.I, L = u.life, f = L.flow;
    if (a.state === 'arrive') {
      if (f === 'dine' && L.waiterHome) { const s = this.freeSeat(u, 'table'); if (s) { s.busy = a; a.target = s; a.state = 'toSeat'; this.go(u, a, s); return; } }
      if (f === 'dine' || f === 'clinic') { L.queueOrder.push(a); a.state = 'queue'; this.go(u, a, this.queueSpot(u, L.queueOrder.length - 1)); return; }
      if (f === 'service') { const s = this.freeSeat(u, 'station') || this.freeSeat(u); if (s) { s.busy = a; a.target = s; a.state = 'toSeat'; this.go(u, a, s); return; } }
      if (I.spots.length) { a.state = 'toBrowse'; const sp = pick(I.spots); a.spot = sp; this.go(u, a, sp); return; }
      a.state = 'leave'; this.go(u, a, this.outside(u)); return;
    }
    if (a.state === 'browse') {
      a.browse--; if (a.browse > 0 && I.spots.length) { a.state = 'toBrowse'; const sp = pick(I.spots); a.spot = sp; this.go(u, a, sp); return; }
      if (f === 'laundry' || (f === 'mall' && Math.random() < 0.4)) { const s = this.freeSeat(u); if (s) { s.busy = a; a.target = s; a.state = 'toSeat'; this.go(u, a, s); return; } }
      if (I.service && f !== 'mall') { L.queueOrder.push(a); a.state = 'queue'; a.paying = true; this.go(u, a, this.queueSpot(u, L.queueOrder.length - 1)); return; }
      a.state = 'leave'; this.go(u, a, this.outside(u)); return;
    }
    if (a.state === 'ordered') { // dine: food ready, pick a seat or take it away
      const s = Math.random() < 0.7 ? this.freeSeat(u) : null; if (s) { s.busy = a; a.target = s; a.state = 'toSeat'; a.ate = true; this.go(u, a, s); return; }
      a.state = 'leave'; this.go(u, a, this.outside(u)); return;
    }
    a.state = 'leave'; this.go(u, a, this.outside(u));
  }
  step(u, a, dt) {
    const G = this.G, I = u.I, L = u.life, ch = a.ch;
    if (ch.dead) { if (!a.dead) { a.dead = true; this.stand(a); if (a.target) { a.target.busy = null; a.target = null; } if (a.tray) { a.tray.parent?.remove(a.tray); a.tray = null; } L.queueOrder = L.queueOrder.filter(x => x !== a); a.path = []; this.alarm(u, ch.pos); if (a.role === 'staff' || a.role === 'waiter') L.open = false; G.voices?.react(ch, 'witness', u); } return; }
    if (a.fleeT > 0 && !a.fled) { a.fled = true; this.stand(a); if (a.target) { a.target.busy = null; a.target = null; } L.queueOrder = L.queueOrder.filter(x => x !== a); this.alarm(u, ch.pos); if (a.role === 'customer' || a.role === 'resident') { a.state = 'leave'; this.go(u, a, this.outside(u), RUN); } else { a.state = 'cower'; a.t = 1e9; } }
    // walking
    if (a.path.length) {
      const w = a.path[0], dx = w.x - ch.pos.x, dz = w.z - ch.pos.z, d = Math.hypot(dx, dz);
      if (d < 0.12) { a.path.shift(); if (!a.path.length) this.arrived(u, a); }
      else { const v = Math.min(d, a.speed * dt); ch.pos.x += dx / d * v; ch.pos.z += dz / d * v; ch.yaw = lerpA(ch.yaw, Math.atan2(dx, dz), 1 - Math.exp(-10 * dt)); ch.animate(dt, a.speed); }
    } else {
      a.t -= dt;
      if (a.state === 'sit' && a.sitting) ch.yaw = lerpA(ch.yaw, a.sitting.yaw, 1 - Math.exp(-8 * dt));
      if (a.state === 'browse' && a.spot) ch.yaw = lerpA(ch.yaw, a.spot.yaw, 1 - Math.exp(-5 * dt));
      if ((a.state === 'queue' || a.state === 'order') && I.service) ch.yaw = lerpA(ch.yaw, Math.atan2(I.inward.x, I.inward.z), 1 - Math.exp(-5 * dt));
      ch.animate(dt, 0);
      this.think(u, a, dt);
    }
    if (a.state === 'sit' && !a.path.length) sitPose(ch);
    if (a.state === 'cower' && !a.path.length) { sitPose(ch); armsOut(ch, 1.6); }
    if (a.tray) { a.tray.position.set(ch.pos.x + Math.sin(ch.yaw) * 0.38, 1.08, ch.pos.z + Math.cos(ch.yaw) * 0.38); a.tray.rotation.y = ch.yaw; armsOut(ch); }
    ch.root.position.set(ch.pos.x, (a.state === 'sit' || a.state === 'cower') && !a.path.length ? -0.42 : 0, ch.pos.z); ch.root.rotation.y = ch.yaw;
  }
  arrived(u, a) {
    const L = u.life;
    if (a.state === 'toSeat' && a.target) { const s = a.target; a.target = null; s.busy = null; this.sit(a, s); a.t = L.flow === 'dine' ? (L.waiterHome && !a.ate ? 999 : 25 + Math.random() * 45) : L.flow === 'service' ? 25 + Math.random() * 25 : L.flow === 'mall' ? 12 + Math.random() * 15 : 20 + Math.random() * 35; if (a.ate) this.serve(u, a); a.waiting = L.waiterHome && !a.ate; return; }
    if (a.state === 'toBrowse') { a.state = 'browse'; a.t = 3 + Math.random() * 6; return; }
    if (a.state === 'queue') { a.t = 0.5; return; }
    if (a.state === 'leave') { a.gone = true; if (!a.ch.dead && this.G.npcs.adoptPed && this.G.npcs.peds.length < 60) { this.release(u, a); this.G.npcs.adoptPed(a.ch); } else this.remove(u, a); return; }
    if (a.role === 'staff') { a.state = 'station'; a.t = 3 + Math.random() * 6; return; }
    if (a.role === 'waiter') { a.state = a.state === 'toTable' ? 'atTable' : a.state === 'toTableFood' ? 'atTableFood' : 'home'; a.t = a.state === 'home' ? 1 : 2.5; return; }
    if (a.role === 'resident') { a.state = 'idle'; if (a.goSeat && !a.goSeat.busy && !a.flee) this.sit(a, a.goSeat); a.goSeat = null; a.t = 6 + Math.random() * 12; if (a.flee) a.t = 1e9; }
  }
  release(u, a) { const L = u.life; this.stand(a); if (a.target) { a.target.busy = null; a.target = null; } L.queueOrder = L.queueOrder.filter(x => x !== a); L.actors = L.actors.filter(x => x !== a); if (a.tray) a.tray.parent?.remove(a.tray); }
  remove(u, a) { const L = u.life; this.stand(a); if (a.target) { a.target.busy = null; a.target = null; } L.queueOrder = L.queueOrder.filter(x => x !== a); L.actors = L.actors.filter(x => x !== a); a.ch.remove(); if (a.tray) a.tray.parent?.remove(a.tray); }
  think(u, a, dt) {
    const G = this.G, I = u.I, L = u.life;
    if (a.role === 'customer') {
      if (a.state === 'queue') {
        const k = L.queueOrder.indexOf(a); const want = this.queueSpot(u, Math.max(0, k)); if (Math.hypot(want.x - a.ch.pos.x, want.z - a.ch.pos.z) > 0.25) { this.go(u, a, want); return; }
        if (k === 0) { a.state = 'order'; a.t = 3.5 + Math.random() * 3; L.served = a; const V = G.voices; if (V && G.interiors.inside === u) { V.staff(u, 'greet'); V.say(a.ch, V.line('order', groupOfU(u)), { queue: true }); } }
        return;
      }
      if (a.state === 'order' && a.t <= 0) { L.queueOrder.shift(); L.served = null; if (a.paying || L.flow === 'clinic') { if (L.flow === 'clinic') { const s = this.freeSeat(u); if (s) { s.busy = a; a.target = s; a.state = 'toSeat'; this.go(u, a, s); return; } } a.state = 'leave'; this.go(u, a, this.outside(u)); return; } a.state = 'ordered'; this.next(u, a); return; }
      if (a.state === 'browse' && a.t <= 0) { this.next(u, a); return; }
      if (a.state === 'sit' && a.t <= 0) { this.stand(a); a.state = 'leave'; this.go(u, a, this.outside(u)); return; }
      return;
    }
    if (a.role === 'staff') {
      if (L.served && L.served.state === 'order') { // face the customer being served
        const c = L.served.ch; a.ch.yaw = lerpA(a.ch.yaw, Math.atan2(c.pos.x - a.ch.pos.x, c.pos.z - a.ch.pos.z), 1 - Math.exp(-6 * dt)); return; }
      if (a.t <= 0 && I.staffPts?.length) { const sp = pick(I.staffPts); a.state = 'move'; this.go(u, a, sp); a.t = 4; }
      else if (I.staff) a.ch.yaw = lerpA(a.ch.yaw, I.staff.yaw, 1 - Math.exp(-3 * dt));
      return;
    }
    if (a.role === 'waiter') {
      if (a.state === 'home' && a.t <= 0) {
        const c = L.actors.find(x => x.role === 'customer' && x.state === 'sit' && x.waiting && !x.claimed);
        const ready = L.actors.find(x => x.role === 'customer' && x.state === 'sit' && x.ordered && !x.ate && x.readyAt < L.t);
        const tgt = ready || c;
        if (tgt) { tgt.claimed = true; a.cust = tgt; const s = tgt.sitting, side = { x: s.x + Math.cos(s.yaw) * 0.65, z: s.z - Math.sin(s.yaw) * 0.65 };
          if (ready) { a.state = 'toTableFood'; a.tray = meal('plate'); G.scene.add(a.tray); } else a.state = 'toTable'; a.spoke = false;
          this.go(u, a, side); }
        else a.t = 1.5;
        return;
      }
      if ((a.state === 'atTable' || a.state === 'atTableFood') && a.cust) { const c = a.cust.ch; a.ch.yaw = lerpA(a.ch.yaw, Math.atan2(c.pos.x - a.ch.pos.x, c.pos.z - a.ch.pos.z), 1 - Math.exp(-6 * dt)); if (!a.spoke && G.voices && G.interiors.inside === u) { a.spoke = true; const V = G.voices; if (a.state === 'atTable') { V.say(a.ch, pick(LINES.waiter.ask)); V.say(c, V.line('order', groupOfU(u)), { queue: true }); } else V.say(a.ch, pick(LINES.waiter.serve)); } }
      if (a.state === 'atTable' && a.t <= 0) { const c = a.cust; if (c && L.actors.includes(c)) { c.ordered = true; c.waiting = false; c.claimed = false; c.readyAt = L.t + 8 + Math.random() * 8; } a.cust = null; a.state = 'toHome'; this.go(u, a, L.waiterHome); return; }
      if (a.state === 'atTableFood' && a.t <= 0) { const c = a.cust; if (a.tray) { a.tray.parent?.remove(a.tray); a.tray = null; } if (c && L.actors.includes(c)) { c.ate = true; c.claimed = false; this.serve(u, c, 'plate'); c.t = 30 + Math.random() * 40; } a.cust = null; a.state = 'toHome'; this.go(u, a, L.waiterHome); return; }
      return;
    }
    if (a.role === 'resident' && (a.state === 'idle' || a.state === 'sit') && a.t <= 0 && !a.flee) {
      this.stand(a); const opts = [...I.spots, ...I.seats.filter(s => !s.busy)]; const g = pick(opts); if (!g) return;
      a.state = 'move'; if (I.seats.includes(g)) a.goSeat = g; this.go(u, a, g); a.t = 8;
    }
  }
}
