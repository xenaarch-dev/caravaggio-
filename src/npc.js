import * as THREE from 'three';
import { S, N, LANE, roadCoord, nearestRoadIndex, clamp, lerp, rand, pick, wrapAngle, BEACH_X } from './config.js';
import { isWater, onDeck, waterDepth } from './terrain.js';
import { Vehicle, randomTrafficModel } from './vehicles.js';
import { Character, randomLook, applyLook, PED_KINDS, realKind } from './characters.js';
const pedKind = (fallback) => realKind(fallback === 'female' ? 'female' : 'civ');

export const DV = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const CLOTHES = [0x1f2a44, 0x2b2b2b, 0xe8e4dc, 0x6b6f74, 0x8a7a5a, 0x9b2c2c, 0x2f5d50, 0x3b5b8a, 0xc9b28a, 0x4a3b5c, 0xd8d0c0, 0x111111, 0x5a6b3a, 0xb05a3a];
const CHATTER = {
  walk: ['Is it me or is it hotter than yesterday?', 'I swear that pothole on 9th has a name now.', 'They opened another Kwik Stop. On top of a Kwik Stop.', 'Did you see that sunset? Unreal.', 'My landlord sold to Duarte Living. Of course he did.'],
  phone: ['No, I said the Flamingo, not the Flamingo Lounge.', 'Mamá, I am eating, I promise.', 'Tell him the boat is not a personality.', 'I am literally on Ocean Drive right now. Literally.', 'Okay, but did he post it on Glimpse?'],
  selfie: ['Golden hour, baby.', 'Wait, one more. My good side.', 'This is going straight to Glimpse.', 'Okay, okay, now a candid one.'],
  jog: ['Five more blocks.', 'Why did I sign up for a marathon.', 'On your left!'],
  dogwalk: ['Come on, buddy, not the pelican.', 'He is friendly, I promise!', 'Who is a good boy? You are.'],
  chat: ['So then he says, "it is a vintage Mako." It was a Marlin.', 'She went to Isla Dorado for a party. A party! On a Tuesday!', 'Static said the pelicans are filming us.', 'Rent went up again.'],
  idle: ['This beach is everything.', 'Is that a gator? No? Okay.', 'Someone get me a cortadito.'],
  dance: ['This song!', 'Turn it up!'],
};
const rightOf = d => [-DV[d][1], DV[d][0]];
const validNode = (i, j) => i >= 0 && j >= 0 && i < N && j < N;
function lanePoint(i, j, d, s, out, lane = LANE) { const [dx, dz] = DV[d], [rx, rz] = rightOf(d); out.x = roadCoord(i) + dx * s + rx * lane; out.z = roadCoord(j) + dz * s + rz * lane; return out; }
const V2 = (x = 0, z = 0) => ({ x, z });

// A* on road grid
export function navPath(ax, az, bx, bz) {
  const kA = ax > 990, kB = bx > 990;
  if (kA === kB) return kA ? [V2(bx, bz)] : roadPath(ax, az, bx, bz);
  if (kB) return [...roadPath(ax, az, 720, 0), V2(900, 0), V2(1080, 0), V2(1140, 0), V2(bx, bz)];
  return [V2(1140, 0), V2(1080, 0), V2(900, 0), V2(720, 0), ...roadPath(720, 0, bx, bz)];
}
export function trimPath(path, x, z) { if (path.length > 1) { const a = path[0], b = path[1]; if ((b.x - a.x) * (x - a.x) + (b.z - a.z) * (z - a.z) > 0) path.shift(); } return path; }
export function roadPath(ax, az, bx, bz) {
  const si = nearestRoadIndex(ax), sj = nearestRoadIndex(az), ti = nearestRoadIndex(bx), tj = nearestRoadIndex(bz);
  const key = (i, j) => i * N + j; const open = [[si, sj]]; const g = new Map([[key(si, sj), 0]]); const came = new Map(); const closed = new Set();
  const h = (i, j) => Math.abs(i - ti) + Math.abs(j - tj);
  let guard = 0;
  while (open.length && guard++ < 600) {
    let bi = 0; for (let k = 1; k < open.length; k++) if (g.get(key(...open[k])) + h(...open[k]) < g.get(key(...open[bi])) + h(...open[bi])) bi = k;
    const [i, j] = open.splice(bi, 1)[0]; const kk = key(i, j);
    if (i === ti && j === tj) { const path = [[i, j]]; let c = kk; while (came.has(c)) { c = came.get(c); path.unshift([Math.floor(c / N), c % N]); } return path.map(([a, b]) => V2(roadCoord(a), roadCoord(b))); }
    closed.add(kk);
    for (const [dx, dz] of DV) { const ni = i + dx, nj = j + dz; if (!validNode(ni, nj)) continue; const nk = key(ni, nj); if (closed.has(nk)) continue; const ng = g.get(kk) + 1; if (!g.has(nk) || ng < g.get(nk)) { g.set(nk, ng); came.set(nk, kk); if (!open.some(o => o[0] === ni && o[1] === nj)) open.push([ni, nj]); } }
  }
  return [V2(bx, bz)];
}

const tmp = V2();

export class NPCs {
  constructor(G) {
    this.G = G; this.peds = []; this.cops = []; this.nodeBusy = new Map(); this.spawnCD = 0; this.pedCD = 0;
    this.heli = null; this.policeCars = []; this.gang = [];
  }
  // ---------------- TRAFFIC ----------------
  spawnTraffic(p) {
    for (let tries = 0; tries < 10; tries++) {
      const ang = Math.random() * Math.PI * 2, dist = rand(150, 260);
      const tx = p.x + Math.cos(ang) * dist, tz = p.z + Math.sin(ang) * dist;
      const i = nearestRoadIndex(tx), j = nearestRoadIndex(tz);
      const opts = [0, 1, 2, 3].filter(d => validNode(i + DV[d][0], j + DV[d][1])); if (!opts.length) continue;
      const d = pick(opts); const s = rand(14, S - 22);
      lanePoint(i, j, d, s, tmp);
      if (this.G.vehicles.some(v => Math.hypot(v.pos.x - tmp.x, v.pos.z - tmp.z) < 14)) continue;
      const cam = this.G.camera; const toX = tmp.x - cam.position.x, toZ = tmp.z - cam.position.z; const cf = this.G.camFwd;
      if (dist < 200 && (toX * cf.x + toZ * cf.z) / Math.hypot(toX, toZ) > 0.5) continue;
      const v = new Vehicle(randomTrafficModel(), this.G.scene);
      v.role = 'traffic'; v.mode = 'ai'; v.locked = false;
      v.ai = { i, j, d, s, turn: null, v: rand(8, 12), max: rand(11, 15), honkT: 0 };
      v.pos.set(tmp.x, 0, tmp.z); v.heading = Math.atan2(DV[d][0], DV[d][1]);
      v.driver = { kind: Math.random() < 0.5 ? 'male' : 'female' };
      this.G.vehicles.push(v); return v;
    }
  }
  updateTrafficCar(v, dt) {
    const ai = v.ai; const px = v.pos.x, pz = v.pos.z;
    // obstacle scan
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
    let target = ai.max * (ai.turn ? 0.5 : 1);
    for (const o of this.G.vehicles) {
      if (o === v) continue; const rx = o.pos.x - px, rz = o.pos.z - pz; if (Math.abs(rx) > 18 || Math.abs(rz) > 18) continue;
      const ahead = rx * fx + rz * fz, lat = Math.abs(rx * fz - rz * fx);
      if (ahead > 0 && ahead < 15 && lat < 2.6) { target = Math.min(target, Math.max(0, (ahead - 5.5) * 1.3)); if (o === this.G.inCar() && Math.abs(o.speed) < 0.5 && ahead < 11) { ai.stuckT = (ai.stuckT || 0) + dt; if (ai.stuckT > 2.5 && (ai.honkT -= dt) < 0) { ai.honkT = rand(2.5, 4.5); if (Math.hypot(rx, rz) < 40) this.G.audio.horn(); } } else ai.stuckT = 0; }
    }
    const pl = this.G.playerChar();
    if (!this.G.inCar() && pl && !pl.dead) {
      const rx = pl.pos.x - px, rz = pl.pos.z - pz, ahead = rx * fx + rz * fz, lat = Math.abs(rx * fz - rz * fx);
      if (ahead > 0 && ahead < 10 && lat < 2) { target = Math.min(target, Math.max(0, (ahead - 3.5) * 1.5)); if (ahead < 7 && (ai.honkT -= dt) < 0) { ai.honkT = 3; if (Math.hypot(rx, rz) < 30) this.G.audio.horn(); } }
    }
    for (const p of this.peds) { if (p.ch.dead) continue; const rx = p.ch.pos.x - px, rz = p.ch.pos.z - pz; if (Math.abs(rx) > 10 || Math.abs(rz) > 10) continue; const ahead = rx * fx + rz * fz, lat = Math.abs(rx * fz - rz * fx); if (ahead > 0 && ahead < 8 && lat < 1.8) target = Math.min(target, Math.max(0, (ahead - 3) * 1.5)); }
    // intersection reservation
    // v5.1: decide the next turn ~30 m early so indicators blink before the junction
    if (!ai.turn && ai.plan === undefined && ai.s >= S - 32) {
      const bi0 = ai.i + DV[ai.d][0], bj0 = ai.j + DV[ai.d][1];
      const o0 = [ai.d, (ai.d + 1) % 4, (ai.d + 3) % 4].filter(nd => validNode(bi0 + DV[nd][0], bj0 + DV[nd][1]));
      ai.plan = o0.length ? (Math.random() < 0.55 && o0.includes(ai.d) ? ai.d : pick(o0)) : (ai.d + 2) % 4;
    }
    { const nd = ai.turn ? ai.turn.nd : ai.plan; const r = rightOf(ai.d);
      v.signal = nd === undefined || nd === ai.d ? null : (DV[nd][0] === r[0] && DV[nd][1] === r[1] ? 'R' : 'L'); }
    if (!ai.turn && ai.s >= S - 9.5) {
      const bi = ai.i + DV[ai.d][0], bj = ai.j + DV[ai.d][1]; const key = bi * N + bj; const holder = this.nodeBusy.get(key);
      const red = this.G.world.lightState && this.G.world.lightState(ai.d % 2 === 0 ? 'ew' : 'ns') !== 'g' && !v.mission;
      if ((holder && holder !== v && this.G.vehicles.includes(holder) && holder.mode === 'ai') || red) { target = 0; ai.s = S - 9.5; }
      else {
        this.nodeBusy.set(key, v);
        const opts = [ai.d, (ai.d + 1) % 4, (ai.d + 3) % 4].filter(nd => validNode(bi + DV[nd][0], bj + DV[nd][1]));
        let nd = ai.plan !== undefined && (opts.includes(ai.plan) || !opts.length) ? ai.plan : opts.length ? (Math.random() < 0.55 && opts.includes(ai.d) ? ai.d : pick(opts)) : (ai.d + 2) % 4; ai.plan = undefined;
        const P0 = lanePoint(ai.i, ai.j, ai.d, S - 9.5, V2()), P2 = lanePoint(bi, bj, nd, 9.5, V2());
        let P1;
        if (nd === ai.d) P1 = V2((P0.x + P2.x) / 2, (P0.z + P2.z) / 2);
        else if (nd === (ai.d + 2) % 4) P1 = V2(roadCoord(bi) + DV[ai.d][0] * 4, roadCoord(bj) + DV[ai.d][1] * 4);
        else { const [r1x, r1z] = rightOf(ai.d), [r2x, r2z] = rightOf(nd); P1 = V2(roadCoord(bi) + (r1x + r2x) * LANE, roadCoord(bj) + (r1z + r2z) * LANE); }
        const len = Math.hypot(P1.x - P0.x, P1.z - P0.z) + Math.hypot(P2.x - P1.x, P2.z - P1.z);
        ai.turn = { P0, P1, P2, u: 0, len, nd, bi, bj, key };
      }
    }
    ai.v = target > ai.v ? Math.min(target, ai.v + 4 * dt) : Math.max(target, ai.v - 10 * dt);
    if (!ai.turn) {
      ai.s = Math.min(ai.s + ai.v * dt, S - 9.5);
      lanePoint(ai.i, ai.j, ai.d, ai.s, tmp); v.heading = Math.atan2(DV[ai.d][0], DV[ai.d][1]);
    } else {
      const t = ai.turn; t.u += ai.v * dt / t.len;
      if (t.u >= 1) { if (this.nodeBusy.get(t.key) === v) this.nodeBusy.delete(t.key); ai.i = t.bi; ai.j = t.bj; ai.d = t.nd; ai.s = 9.5; ai.turn = null; lanePoint(ai.i, ai.j, ai.d, ai.s, tmp); v.heading = Math.atan2(DV[ai.d][0], DV[ai.d][1]); }
      else {
        const u = t.u, a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
        tmp.x = a * t.P0.x + b * t.P1.x + c * t.P2.x; tmp.z = a * t.P0.z + b * t.P1.z + c * t.P2.z;
        const tx = 2 * (1 - u) * (t.P1.x - t.P0.x) + 2 * u * (t.P2.x - t.P1.x), tz = 2 * (1 - u) * (t.P1.z - t.P0.z) + 2 * u * (t.P2.z - t.P1.z);
        v.heading = Math.atan2(tx, tz);
      }
    }
    v.vel.set((tmp.x - px) / Math.max(dt, 1e-4), (tmp.z - pz) / Math.max(dt, 1e-4));
    v.pos.x = tmp.x; v.pos.z = tmp.z; v.speed = ai.v; v.throttle = target > ai.v ? 0.5 : 0; v.steer = 0; v.angVel = 0;
    v._braking = target < ai.v - 0.5;
  }
  loosen(v) { // AI car becomes physical (after crash)
    if (v.mode !== 'ai') return; v.mode = 'loose'; if (v.ai?.turn && this.nodeBusy.get(v.ai.turn.key) === v) this.nodeBusy.delete(v.ai.turn.key);
    v.throttle = 0; v.brake = 0.25; v.role = 'free';
  }
  // ---------------- PEDS ----------------
  spawnPed(p, beach = false) {
    if (PED_KINDS.length < 6 && this.G.t < 90) return; // wait for real people models instead of showing placeholders
    let x, z, ai;
    if (beach) { x = rand(752, 832); z = p.z + rand(-110, 110); ai = { mode: Math.random() < 0.45 ? 'dance' : 'idle' }; }
    else {
      for (let k = 0; k < 8; k++) {
        const ang = Math.random() * Math.PI * 2, dist = rand(55, 140);
        const i = nearestRoadIndex(p.x + Math.cos(ang) * dist), j = nearestRoadIndex(p.z + Math.sin(ang) * dist);
        const opts = [0, 1, 2, 3].filter(d => validNode(i + DV[d][0], j + DV[d][1])); const d = pick(opts); const s = rand(12, S - 12); const side = Math.random() < 0.5 ? 1 : -1;
        lanePoint(i, j, d, s, tmp, side * (8 + rand(-0.8, 0.8)));
        if (Math.hypot(tmp.x - p.x, tmp.z - p.z) < 50) continue;
        x = tmp.x; z = tmp.z; ai = { mode: 'walk', i, j, d, s, side, off: side * (8 + rand(-0.8, 0.8)) }; break;
      }
      if (x === undefined) return;
    }
    const kind = ai.mode === 'dance' ? realKind('female') : pedKind(Math.random() < 0.45 ? 'civ' : 'female');
    const ch = new Character(this.G.scene, kind);
    const look = randomLook(); look.phone = false;
    if (kind === 'civ') { look.tint = new THREE.Color(pick(CLOTHES)); look.tint2 = new THREE.Color(pick(CLOTHES)).multiplyScalar(0.6); }
    // behaviours: what this person is doing with their day
    const r = Math.random(); let style = 'walk';
    if (beach) { style = ai.mode === 'dance' ? 'dance' : r < 0.45 ? 'sunbathe' : r < 0.7 ? 'selfie' : 'idle'; if (style === 'sunbathe') ai.mode = 'sunbathe'; if (style === 'selfie') { ai.mode = 'idle'; look.phone = true; } }
    else { style = r < 0.14 ? 'jog' : r < 0.3 ? 'phone' : r < 0.4 ? 'selfie' : r < 0.52 ? 'dogwalk' : r < 0.6 ? 'chat' : 'walk'; if (style === 'phone' || style === 'selfie') look.phone = true; if (style === 'jog') { look.bag = 'none'; look.hat = Math.random() < 0.5 ? 'cap' : 'none'; } }
    applyLook(ch, look);
    ch.pos.set(x, 0, z); ch.yaw = Math.random() * 6.28;
    if (ai.mode === 'dance') ch.startDance?.();
    if (style === 'selfie' || style === 'chat') ai.mode = 'idle';
    if (ai.mode === 'sunbathe') { ch.root.rotation.x = -Math.PI / 2; ch.pos.y = 0.12; const towel = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.9), new THREE.MeshStandardMaterial({ color: pick([0xff4f8b, 0x2ad4c4, 0xffc145, 0xffffff, 0x5b6cff]), roughness: 0.9 })); towel.rotation.x = -Math.PI / 2; towel.position.set(x, 0.03, z); this.G.scene.add(towel); ch.towel = towel; }
    const ped = { ch, ai, style, speed: style === 'jog' ? rand(3, 3.6) : style === 'phone' ? rand(0.9, 1.2) : rand(1.2, 1.6), fleeT: 0, witnessT: 0, talkT: rand(3, 12) };
    if (style === 'dogwalk' && this.G.animals) this.G.animals.leashed(ped);
    if (style === 'chat') { const buddy = this.spawnPedAt?.(x + 1.3, z, kind); if (buddy) { buddy.ch.yaw = Math.atan2(x - buddy.ch.pos.x, z - buddy.ch.pos.z); ch.yaw = buddy.ch.yaw + Math.PI; buddy.ai.mode = 'idle'; buddy.style = 'chat'; } }
    this.peds.push(ped); return ped;
  }
  spawnPedAt(x, z, kind) {
    const kk = pedKind(Math.random() < 0.5 ? 'civ' : 'female'); const ch = new Character(this.G.scene, kk); const lk = randomLook(); if (kk === 'civ') { lk.tint = new THREE.Color(pick(CLOTHES)); lk.tint2 = new THREE.Color(pick(CLOTHES)).multiplyScalar(0.6); } applyLook(ch, lk); ch.pos.set(x, 0, z);
    const ped = { ch, ai: { mode: 'idle' }, style: 'chat', speed: 1.3, fleeT: 0, witnessT: 0, talkT: rand(2, 6) }; this.peds.push(ped); return ped;
  }
  updatePed(p, dt) {
    const ch = p.ch, ai = p.ai;
    if (ch.dead) { ch.updateDeath(dt); if (ch.towel) { this.G.scene.remove(ch.towel); ch.towel = null; } return; }
    if (!p.cop && this.G.social?.updatePed(p, dt)) return;
    // arm poses for phone calls and selfies
    if (p.fleeT <= 0 && (p.style === 'phone' || p.style === 'selfie')) {
      const f = new THREE.Vector3(Math.sin(ch.yaw), 0, Math.cos(ch.yaw)), rt = new THREE.Vector3(-Math.cos(ch.yaw), 0, Math.sin(ch.yaw));
      ch.aimDir = p.style === 'phone' ? new THREE.Vector3(0, 1, 0).addScaledVector(f, -0.15).addScaledVector(rt, 0.35).normalize() : f.clone().multiplyScalar(0.7).add(new THREE.Vector3(0, 0.65, 0)).addScaledVector(rt, 0.15).normalize();
    } else if (!p.cop) ch.aimDir = null;
    // ambient chatter
    p.talkT -= dt;
    if (p.talkT <= 0) { p.talkT = rand(8, 20); const d = Math.hypot(ch.pos.x - this.G.playerPos().x, ch.pos.z - this.G.playerPos().z); if (d < 16) { const line = pick(CHATTER[p.style] || CHATTER.walk); if (this.G.voices) this.G.voices.say(ch, line, { maxDist: 9 }); else this.G.hud.bubble?.(ch, line); } }
    if (ai.mode === 'sunbathe') { if (p.fleeT > 0) { ai.mode = 'wander'; ch.root.rotation.x = 0; ch.pos.y = 0; } else { ch.animate(dt, 0); return; } }
    let mv = 0;
    if (p.fleeT > 0) {
      p.fleeT -= dt; const th = p.threat || (p.threat = { x: this.G.playerPos().x, z: this.G.playerPos().z }); let dx = ch.pos.x - th.x, dz = ch.pos.z - th.z; const d = Math.hypot(dx, dz) || 1;
      const des = Math.atan2(dx / d, dz / d) + Math.sin(this.G.t * 1.3 + ch.pos.x) * 0.4;
      ch.yaw = lerpAngle(ch.yaw, des, 1 - Math.exp(-6 * dt)); mv = 5.6;
      if (p.fleeT <= 0 && ai.mode === 'walk') ai.mode = 'wander';
    } else if (ai.mode === 'walk') {
      ai.s += p.speed * dt;
      if (ai.s > S - 12) {
        const bi = ai.i + DV[ai.d][0], bj = ai.j + DV[ai.d][1];
        const opts = [ai.d, (ai.d + 1) % 4, (ai.d + 3) % 4].filter(nd => validNode(bi + DV[nd][0], bj + DV[nd][1]));
        const nd = opts.length ? pick(opts) : (ai.d + 2) % 4;
        ai.i = bi; ai.j = bj; ai.d = nd; ai.s = 12;
      }
      lanePoint(ai.i, ai.j, ai.d, ai.s, tmp, ai.off);
      const dx = tmp.x - ch.pos.x, dz = tmp.z - ch.pos.z, d = Math.hypot(dx, dz);
      if (d > 0.05) { ch.yaw = lerpAngle(ch.yaw, Math.atan2(dx, dz), 1 - Math.exp(-5 * dt)); }
      mv = d > 3 ? p.speed * 1.3 : p.speed;
      // move toward target but not teleport
      const step = Math.min(d, mv * dt * (d > 3 ? 1.6 : 1.05));
      if (d > 0.01) { ch.pos.x += dx / d * step; ch.pos.z += dz / d * step; }
      ch.animate(dt, mv); this.G.world.col.circle(ch.pos, ch.r); return;
    } else if (ai.mode === 'errand') {
      // heading into a shop: walk to its door, then step inside and become one of its customers
      const e = p.errand, dx = e.x - ch.pos.x, dz = e.z - ch.pos.z, d = Math.hypot(dx, dz);
      if (!e.u.life || !e.u.life.open || e.u.life.panic || d > 160 || (e.t = (e.t || 0) + dt) > 120) { ai.mode = 'wander'; p.errand = null; if (e.u.life) e.u.life.incoming = Math.max(0, (e.u.life.incoming || 1) - 1); }
      else if (d < 0.8) { this.handoff(p); return; }
      else { ch.yaw = lerpAngle(ch.yaw, Math.atan2(dx, dz), 1 - Math.exp(-5 * dt)); mv = p.speed; const st = Math.min(d, mv * dt); ch.pos.x += dx / d * st; ch.pos.z += dz / d * st; this.G.world.col.circle(ch.pos, ch.r); ch.animate(dt, mv); return; }
    } else if (ai.mode === 'wander') { mv = p.speed; if (Math.random() < 0.01) ch.yaw += rand(-1, 1); }
    else { ch.animate(dt, 0); if (ai.mode === 'dance') { const pl = this.G.playerChar(); if (pl) ch.yaw = lerpAngle(ch.yaw, Math.atan2(pl.pos.x - ch.pos.x, pl.pos.z - ch.pos.z), dt * 0.5); } return; }
    ch.pos.x += Math.sin(ch.yaw) * mv * dt; ch.pos.z += Math.cos(ch.yaw) * mv * dt;
    this.G.world.col.circle(ch.pos, ch.r);
    ch.animate(dt, mv);
  }
  // a shop wants a customer: send a real pedestrian who can see its door from where they are
  recruit(u, door) {
    const G = this.G, o = new THREE.Vector3(), dir = new THREE.Vector3(); let best = null, bd = 1e9;
    for (const p of this.peds) {
      if (p.ch.dead || p.cop || p.errand || p.fleeT > 0 || !(p.ai.mode === 'walk' || p.ai.mode === 'wander') || !['walk', 'phone', 'jog'].includes(p.style)) continue;
      const d = Math.hypot(p.ch.pos.x - door.x, p.ch.pos.z - door.z); if (d < 12 || d > 85 || d > bd) continue;
      o.set(p.ch.pos.x, 1.1, p.ch.pos.z); dir.set(door.x - o.x, 0, door.z - o.z).normalize();
      if (G.world.col.ray(o, dir, d) < d - 0.6) continue;
      best = p; bd = d;
    }
    if (!best) return false;
    best.ai.mode = 'errand'; best.errand = { u, x: door.x, z: door.z }; best.style = 'walk'; best.speed = Math.max(best.speed, 1.25);
    return true;
  }
  handoff(p) {
    const k = this.peds.indexOf(p); if (k >= 0) this.peds.splice(k, 1);
    const u = p.errand.u; p.errand = null; if (u.life) u.life.incoming = Math.max(0, (u.life.incoming || 1) - 1);
    if (!this.G.interiors.life.adopt(u, p.ch)) this.peds.push(Object.assign(p, { ai: { mode: 'wander' } }));
  }
  // someone walks out of a shop and carries on with their day on the sidewalk
  adoptPed(ch) {
    const x = ch.pos.x, z = ch.pos.z, i = nearestRoadIndex(x), j = nearestRoadIndex(z), dxr = x - roadCoord(i), dzr = z - roadCoord(j);
    let ai = null;
    if (Math.abs(dzr) < Math.abs(dxr)) { const d = Math.random() < 0.5 ? 0 : 2; const i0 = d === 0 ? (roadCoord(i) <= x ? i : i - 1) : (roadCoord(i) >= x ? i : i + 1); const s = Math.abs(x - roadCoord(i0)); const lane = d === 0 ? dzr : -dzr; if (validNode(i0, j) && validNode(i0 + DV[d][0], j)) ai = { mode: 'walk', i: i0, j, d, s: clamp(s, 12, S - 12), side: Math.sign(lane) || 1, off: Math.sign(lane) * clamp(Math.abs(lane), 6, 10) }; }
    else { const d = Math.random() < 0.5 ? 1 : 3; const j0 = d === 1 ? (roadCoord(j) <= z ? j : j - 1) : (roadCoord(j) >= z ? j : j + 1); const s = Math.abs(z - roadCoord(j0)); const lane = d === 1 ? -dxr : dxr; if (validNode(i, j0) && validNode(i, j0 + DV[d][1])) ai = { mode: 'walk', i, j: j0, d, s: clamp(s, 12, S - 12), side: Math.sign(lane) || 1, off: Math.sign(lane) * clamp(Math.abs(lane), 6, 10) }; }
    const ped = { ch, ai: ai || { mode: 'wander' }, style: 'walk', speed: rand(1.2, 1.5), fleeT: 0, witnessT: 0, talkT: rand(6, 16) };
    ch.root.rotation.x = 0; this.peds.push(ped); return ped;
  }
  scare(pos, radius, actor, victim) {
    for (const p of this.peds) { if (p.ch.dead) continue; if (Math.hypot(p.ch.pos.x - pos.x, p.ch.pos.z - pos.z) < radius) { if (p.ai.mode === 'confront' || p.ai.mode === 'film' || p.ai.mode === 'help') continue; if (this.G.social?.react(p, pos, victim)) continue; p.fleeT = rand(6, 11); p.threat = { x: pos.x, z: pos.z }; if (p.ai.mode === 'dance' || p.ai.mode === 'idle') { p.ai.mode = 'wander'; p.ch.stopDance?.(); } } }
  }
  // ---------------- POLICE ----------------
  spawnPoliceCar(target) {
    for (let tries = 0; tries < 12; tries++) {
      const ang = Math.random() * Math.PI * 2, dist = this.G.wanted.presence() === 'few' ? rand(230, 320) : rand(170, 260);
      const i = nearestRoadIndex(target.x + Math.cos(ang) * dist), j = nearestRoadIndex(target.z + Math.sin(ang) * dist);
      const x = roadCoord(i), z = roadCoord(j);
      if (Math.hypot(x - target.x, z - target.z) < 140 || isWater(x, z)) continue;
      if (this.G.vehicles.some(v => Math.hypot(v.pos.x - x, v.pos.z - z) < 10)) continue;
      const v = new Vehicle('police', this.G.scene);
      v.role = 'police'; v.mode = 'police'; v.pos.set(x, 0, z); v.heading = Math.atan2(target.x - x, target.z - z);
      v.ai = { path: [], pathT: 0, stuckT: 0, revT: 0, exitT: 0, crew: this.G.wanted.presence() === 'few' ? 1 : 2 };
      v.driver = { kind: 'male', cop: true };
      this.G.vehicles.push(v); this.policeCars.push(v); return v;
    }
  }
  spawnCop(x, z) {
    const ch = new Character(this.G.scene, realKind('male'), new THREE.Color(0x3b4f8a));
    ch.pos.set(x, 0, z); ch.health = 120; ch.attachWeapon('pistol');
    const cop = { ch, shootT: rand(0.8, 1.6), cop: true };
    this.cops.push(cop); return cop;
  }
  updatePoliceCar(v, dt) {
    const G = this.G, W = G.wanted; const ai = v.ai;
    if (v.health <= 0) { v.throttle = 0; v.steer = 0; v.brake = 1; return; }
    if (isWater(v.pos.x, v.pos.z) && !onDeck(v.pos.x, v.pos.z) && waterDepth(v.pos.x, v.pos.z) > 0.5) { v.health = 0; v.sunk = true; return; } // drove off a pier: it's out of the chase
    const pl = G.playerPos();
    const seen = W.status === 'seen';
    const tgt = seen ? pl : W.searchPoint(v);
    const dToP = Math.hypot(pl.x - v.pos.x, pl.z - v.pos.z);
    let aim;
    if (seen && dToP < 60 && G.world.col.los(v.pos.x, v.pos.z, pl.x, pl.z)) {
      const pv = G.inCar() ? G.inCar().vel : { x: 0, y: 0 };
      aim = { x: pl.x + pv.x * 0.6, z: pl.z + pv.y * 0.6 };
    } else {
      ai.pathT -= dt;
      if (ai.pathT <= 0 || !ai.path.length) { ai.path = trimPath(navPath(v.pos.x, v.pos.z, tgt.x, tgt.z), v.pos.x, v.pos.z); ai.pathT = 2; }
      while (ai.path.length > 1 && Math.hypot(ai.path[0].x - v.pos.x, ai.path[0].z - v.pos.z) < 14) ai.path.shift();
      aim = ai.path[0] || tgt;
      if (ai.path.length <= 1) aim = tgt;
    }
    if (isWater(aim.x, aim.z)) { // never chase into the sea: stop at the shore and wait
      for (let k = 1; k <= 12; k++) { const t = 1 - k / 12, x = v.pos.x + (aim.x - v.pos.x) * t, z = v.pos.z + (aim.z - v.pos.z) * t; if (!isWater(x, z)) { aim = { x, z }; break; } }
      if (isWater(aim.x, aim.z)) aim = { x: v.pos.x, z: v.pos.z };
    }
    const des = Math.atan2(aim.x - v.pos.x, aim.z - v.pos.z); const diff = wrapAngle(des - v.heading);
    const dAim = Math.hypot(aim.x - v.pos.x, aim.z - v.pos.z);
    if (ai.revT > 0) { ai.revT -= dt; v.throttle = -1; v.steer = -Math.sign(diff); v.brake = 0; }
    else {
      v.steer = clamp(diff * 2.4, -1, 1); v.throttle = Math.abs(diff) > 1.3 && v.speed > 9 ? 0 : 1; v.brake = Math.abs(diff) > 1.5 && v.speed > 8 ? 0.7 : 0;
      if (!seen && dAim < 10) { v.throttle = 0; v.brake = 0.6; }
      if (!G.inCar() && seen && dToP < 12 + Math.abs(v.speed) * 1.1) { v.throttle = 0; v.brake = 1; v.steer *= 0.3; }
      const vmax = G.wanted.presence() === 'few' ? (G.diff === 'relaxed' ? 11 : 13) : G.diff === 'relaxed' ? 14 : 18; if (v.speed > vmax) { v.throttle = 0; v.brake = Math.max(v.brake, 0.25); } // slower than you: a car chase you can win
      const ahx = v.pos.x + Math.sin(v.heading) * (6 + Math.max(0, v.speed) * 0.6), ahz = v.pos.z + Math.cos(v.heading) * (6 + Math.max(0, v.speed) * 0.6);
      if (isWater(ahx, ahz) && !onDeck(ahx, ahz)) { v.throttle = 0; v.brake = 1; }
      if (Math.abs(v.speed) < 1 && v.throttle > 0) { ai.stuckT += dt; if (ai.stuckT > 1.4) { ai.revT = 1.1; ai.stuckT = 0; } } else ai.stuckT = 0;
    }
    v.handbrake = false;
    // deploy cops when player on foot nearby
    if (!G.inCar() && seen && dToP < 22 && Math.abs(v.speed) < 2 && ai.crew > 0) {
      ai.exitT += dt;
      if (ai.exitT > 0.6) { for (let k = 0; k < ai.crew; k++) { const sx = (k ? 1 : -1) * 1.6; this.spawnCop(v.pos.x + Math.cos(v.heading) * sx, v.pos.z - Math.sin(v.heading) * sx); } ai.crew = 0; }
    }
    // flashing lights
    const ph = Math.floor(G.t * 8) % 2; v.lightbarR.color.setRGB(ph ? 6 : 0.2, 0, 0); v.lightbarB.color.setRGB(0, 0.1, ph ? 0.2 : 6);
  }
  updateCop(c, dt) {
    const G = this.G, ch = c.ch;
    if (ch.dead) { ch.updateDeath(dt); return; }
    const pl = G.playerPos(); const dx = pl.x - ch.pos.x, dz = pl.z - ch.pos.z, d = Math.hypot(dx, dz);
    const los = G.world.col.los(ch.pos.x, ch.pos.z, pl.x, pl.z);
    let mv = 0;
    const playerDead = G.playerChar()?.dead;
    if (G.wanted.level === 0 || playerDead) { ch.aimDir = null; ch.animate(dt, 0); return; }
    ch.yaw = lerpAngle(ch.yaw, Math.atan2(dx, dz), 1 - Math.exp(-8 * dt));
    if (d > 9 || !los) { mv = d > 20 ? 4.6 : 3.2; const nx = ch.pos.x + Math.sin(ch.yaw) * mv * dt, nz = ch.pos.z + Math.cos(ch.yaw) * mv * dt; if (isWater(nx, nz)) mv = 0; else { ch.pos.x = nx; ch.pos.z = nz; } G.world.col.circle(ch.pos, ch.r); ch.aimDir = null; }
    else {
      const dir = new THREE.Vector3(dx, 1.0 - 1.35, dz).normalize(); ch.aimDir = dir;
      c.shootT -= dt;
      const relaxed = G.diff === 'relaxed', holdFire = G.wanted.level < (relaxed ? 3 : 2); // low heat: they shout and chase, they don't shoot
      if (c.shootT <= 0 && G.wanted.status === 'seen' && !holdFire) {
        c.shootT = relaxed ? rand(2.2, 3.4) : rand(1.4, 2.4);
        const hand = new THREE.Vector3(); (ch.bones.RightHand || ch.root).getWorldPosition(hand);
        const hitP = clamp(0.55 - d / 50, 0.12, 0.5) * (G.inCar() ? 0.6 : 1) * (relaxed ? 0.5 : 0.8);
        const tgt = new THREE.Vector3(pl.x, 1.2, pl.z);
        if (Math.random() < hitP) { G.damagePlayer(rand(6, 11), ch.pos); }
        else tgt.add(new THREE.Vector3(rand(-2, 2), rand(-0.5, 1.5), rand(-2, 2)));
        G.fx.tracer(hand, tgt); G.audio.gunshot(G.distToCam(ch.pos));
      }
    }
    ch.animate(dt, mv);
  }
  updateHeli(dt, want) {
    const G = this.G;
    if (want && !this.heli) {
      const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0x1b2333, metalness: 0.5, roughness: 0.4 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(1.2, 3, 4, 10), m); body.rotation.x = Math.PI / 2; g.add(body);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 5), m); tail.position.set(0, 0.3, -3.8); g.add(tail);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.3, 2), new THREE.MeshStandardMaterial({ color: 0xffffff })); stripe.position.y = 0.2; g.add(stripe);
      const rotor = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.05, 11), m); rotor.position.y = 1.4; g.add(rotor);
      const glass = new THREE.Mesh(new THREE.SphereGeometry(1.05, 12, 8), new THREE.MeshPhysicalMaterial({ color: 0x0a1520, roughness: 0.05, metalness: 0.3 })); glass.position.set(0, 0.1, 1.6); g.add(glass);
      const spot = new THREE.SpotLight(0xffffff, 0, 160, 0.22, 0.6, 1.2); spot.position.set(0, -1, 1); g.add(spot); g.add(spot.target);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.15), new THREE.MeshBasicMaterial({ color: 0xff0000, toneMapped: false })); beacon.position.set(0, -1.1, -1); g.add(beacon);
      const pl = G.playerPos(); g.position.set(pl.x + 200, 70, pl.z + 200);
      G.scene.add(g); this.heli = { g, rotor, spot, beacon, ang: 0, shootT: 4 };
    }
    if (!this.heli) return;
    const h = this.heli; const pl = G.playerPos();
    if (!want) { h.g.position.y += dt * 12; h.g.position.x += dt * 30; if (h.g.position.y > 160) { G.scene.remove(h.g); this.heli = null; } return; }
    h.ang += dt * 0.25;
    const tx = (G.wanted.status === 'seen' ? pl.x : G.wanted.center.x) + Math.cos(h.ang) * 35, tz = (G.wanted.status === 'seen' ? pl.z : G.wanted.center.z) + Math.sin(h.ang) * 35;
    h.g.position.x = lerp(h.g.position.x, tx, 1 - Math.exp(-0.6 * dt)); h.g.position.z = lerp(h.g.position.z, tz, 1 - Math.exp(-0.6 * dt)); h.g.position.y = lerp(h.g.position.y, 58, dt);
    h.g.lookAt(pl.x, h.g.position.y, pl.z); h.g.rotateX(0.12);
    h.rotor.rotation.y += dt * 40;
    h.spot.intensity = G.night > 0.3 ? 4000 : 0; h.spot.target.position.copy(h.g.worldToLocal(new THREE.Vector3(pl.x, 0, pl.z)));
    h.beacon.material.color.setRGB(Math.sin(G.t * 6) > 0 ? 4 : 0, 0, 0);
    if (G.wanted.level >= 5 && G.wanted.status === 'seen') { h.shootT -= dt; if (h.shootT < 0) { h.shootT = rand(1.5, 3); if (Math.random() < 0.35) G.damagePlayer(rand(8, 14), h.g.position); G.fx.tracer(h.g.position.clone(), new THREE.Vector3(pl.x + rand(-2, 2), 1, pl.z + rand(-2, 2))); G.audio.gunshot(40, true); } }
  }
  // ---------------- MAIN UPDATE ----------------
  update(dt) {
    const G = this.G; const p = G.playerPos();
    // traffic spawn/despawn
    const traffic = G.vehicles.filter(v => v.role === 'traffic');
    if (traffic.length < G.quality.traffic && (this.spawnCD -= dt) < 0) { this.spawnTraffic(p); this.spawnCD = 0.15; }
    for (let k = G.vehicles.length - 1; k >= 0; k--) {
      const v = G.vehicles[k]; const d = Math.hypot(v.pos.x - p.x, v.pos.z - p.z);
      const keep = v.m.boat || v.role === 'bus' || v === G.inCar() || v === G.lastCar || v.mission || (v.role === 'police' && G.wanted.level > 0 && d < 450);
      if (!keep && (d > (v.role === 'parked' ? 280 : 340))) { if (v.ai?.turn && this.nodeBusy.get(v.ai.turn.key) === v) this.nodeBusy.delete(v.ai.turn.key); v.remove(); G.vehicles.splice(k, 1); const pi = this.policeCars.indexOf(v); if (pi >= 0) this.policeCars.splice(pi, 1); continue; }
      if (v.mode === 'ai') this.updateTrafficCar(v, dt);
      else if (v.mode === 'police') { if (v.sunk) { v.vel.set(0, 0); v.speed = 0; v.sinkY = (v.sinkY || 0) - dt * 1.4; v.group.position.y = v.sinkY; if (v.sinkY < -5) { v.remove(); G.vehicles.splice(k, 1); const pi = this.policeCars.indexOf(v); if (pi >= 0) this.policeCars.splice(pi, 1); } continue; } this.updatePoliceCar(v, dt); v.physics(dt, G.world.col); }
      else if (v.mode === 'bus') v.physics(dt, G.world.col);
      else if (v !== G.inCar()) { v.throttle = 0; v.steer *= 0.9; v.brake = v.mode === 'loose' ? 0.4 : 1; v.handbrake = false; if (v.m.boat) v.boatPhysics(dt, G.t); else if (Math.hypot(v.vel.x, v.vel.y) > 0.05 && !v.flooded) v.physics(dt, G.world.col); }
    }
    // parked cars near player
    const parked = G.vehicles.filter(v => v.role === 'parked');
    if (parked.length < 14) {
      const spot = pick(G.world.parkingSpots); const d = Math.hypot(spot.x - p.x, spot.z - p.z);
      if (d > 70 && d < 220 && !G.vehicles.some(v => Math.hypot(v.pos.x - spot.x, v.pos.z - spot.z) < 8)) {
        const v = new Vehicle(randomTrafficModel(), G.scene); v.role = 'parked'; v.mode = 'parked'; v.pos.set(spot.x, 0, spot.z); v.heading = spot.heading; v.locked = true; G.vehicles.push(v);
      }
    }
    // peds
    if ((this.pedCD -= dt) < 0) {
      this.pedCD = 0.25;
      const alive = this.peds.filter(q => !q.ch.dead).length;
      const nearBeach = p.x > BEACH_X - 120;
      if (alive < G.quality.peds) this.spawnPed(p, nearBeach && Math.random() < 0.55);
    }
    for (let k = this.peds.length - 1; k >= 0; k--) {
      const q = this.peds[k]; const d = Math.hypot(q.ch.pos.x - p.x, q.ch.pos.z - p.z);
      if (d > 200 || (q.ch.dead && q.ch.deadT > 25)) { q.ch.remove(); if (q.ch.towel) this.G.scene.remove(q.ch.towel); this.peds.splice(k, 1); continue; }
      if (d < 160) this.updatePed(q, dt);
      else q.ch.root.visible = false;
      q.ch.root.visible = d < 160;
    }
    // cops on foot
    for (let k = this.cops.length - 1; k >= 0; k--) {
      const c = this.cops[k]; const d = Math.hypot(c.ch.pos.x - p.x, c.ch.pos.z - p.z);
      if (d > 160 || (c.ch.dead && c.ch.deadT > 20) || (G.wanted.level === 0 && d > 50)) { c.ch.remove(); this.cops.splice(k, 1); continue; }
      this.updateCop(c, dt);
    }
    // police dispatch
    const want = G.wanted.level;
    const relaxed = G.diff === 'relaxed', few = G.wanted.presence() !== 'normal', desired = want === 0 ? 0 : (few ? [0, 1, 1, 2, 2, 2, 2] : relaxed ? [0, 1, 1, 2, 2, 2, 2] : [0, 1, 2, 2, 3, 4, 4])[want];
    const activeP = this.policeCars.filter(v => v.health > 0 && Math.hypot(v.pos.x - p.x, v.pos.z - p.z) < 400);
    if (activeP.length < desired && (this._pcd = (this._pcd || 0) - dt) < 0) { this._pcd = few ? 24 : relaxed ? 14 : 8; this.spawnPoliceCar(G.wanted.status === 'seen' ? p : G.wanted.center); }
    if (want === 0) for (const v of this.policeCars) if (v.mode === 'police') { v.mode = 'parked'; v.role = 'parked'; v.throttle = 0; v.lightbarR.color.setRGB(0.3, 0, 0); v.lightbarB.color.setRGB(0, 0, 0.3); }
    if (want === 0) this.policeCars.length = 0;
    this.updateHeli(dt, want >= 4 && !relaxed && !few);
  }
}
export function lerpAngle(a, b, t) { return a + wrapAngle(b - a) * t; }
