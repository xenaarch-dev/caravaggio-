import { clamp, rand } from './config.js';

// GTA VI-style wanted system: 6 stars, witness/CCTV descriptions, search zones.
// status: none | reported (hollow) | seen (solid white) | lost (flashing) | search (red)
const SEVERITY = { trespass: 1, brandish: 1, wound: 1, gunfire: 1, assault: 1, carjack: 1, theft: 1, hitPed: 1, murder: 2, robbery: 2, copAssault: 3, vehicleBlast: 2 };

export class Wanted {
  constructor(G) { this.G = G; this.reset(); this.pending = []; this.lastEsc = -99; }
  // how hot it can get: easy mode tops out at 3 stars, normal at 5
  // police presence (pause menu): 'few' (default), 'normal', or 'off' = Solana PD stays at the station
  presence() { const p = this.G.save?.police; return p === 'off' || p === 'normal' ? p : 'few'; }
  cap() { const pr = this.presence(); return pr === 'off' ? 0 : pr === 'few' ? (this.G.diff === 'relaxed' ? 2 : 3) : (this.G.diff === 'relaxed' ? 3 : 5); }
  raise(to) { const G = this.G, cap = this.cap(); if (!cap) return;
    if (this.level > 0 && to > this.level && this.presence() !== 'normal') { if (G.t - (this.lastRaise || -99) < (G.diff === 'relaxed' ? 45 : 30)) to = this.level; } // stars climb slowly
    if (to > this.level) this.lastRaise = G.t; if (this.level === 0) to = Math.min(to, G.diff === 'relaxed' ? 2 : 3); if (to > this.level + 1 && this.level > 0) to = this.level + 1; // never jump more than one star at a time once wanted
    if (to > this.level && this.level > 0) { const gap = G.diff === 'relaxed' ? 45 : 25; if (G.t - this.lastEsc < gap) return; this.lastEsc = G.t; } // a fresh star needs time to build
    else if (to > this.level) this.lastEsc = G.t;
    this.level = clamp(Math.max(this.level, to), 0, cap); }
  reset() {
    if (this._shutNote) { this._shutNote = false; this.G?.interiors?.shutDoor?.(this._shutUnit, false); }
    this.level = 0; this.status = 'none'; this.center = { x: 0, z: 0 }; this.radius = 0; this.unseenT = 0; this.clearT = 0;
    this.desc = { face: false, clothes: false, vehicle: null, weapon: false }; this.seenT = 0; this.searchPts = new Map();
  }
  get desc4() { const d = this.desc, G = this.G; return { face: d.face && !G.mask, clothes: d.clothes, vehicle: !!d.vehicle && d.vehicle === G.inCar(), weapon: d.weapon }; }
  crime(type, pos, opts = {}) {
    const G = this.G; const sev = SEVERITY[type] || 1;
    G.profile.add(type);
    if (this.presence() === 'off') { if (!this._offNote || G.t - this._offNote > 60) { this._offNote = G.t; G.hud.note('Solana PD is staying at the station tonight (Police: OFF in the pause menu).'); } return; }
    // witnesses
    let copSaw = false, civSaw = false, civClose = false;
    const few = this.presence() === 'few', minor = type === 'theft' || type === 'carjack', seeR = few && minor ? 30 : few ? 60 : 85; // cops only notice a car theft right in front of them
    for (const v of G.npcs.policeCars) if (v.health > 0 && Math.hypot(v.pos.x - pos.x, v.pos.z - pos.z) < seeR && G.world.col.los(v.pos.x, v.pos.z, pos.x, pos.z)) copSaw = true;
    for (const c of G.npcs.cops) if (!c.ch.dead && Math.hypot(c.ch.pos.x - pos.x, c.ch.pos.z - pos.z) < seeR && G.world.col.los(c.ch.pos.x, c.ch.pos.z, pos.x, pos.z)) copSaw = true;
    if (G.npcs.heli && this.level >= 4) copSaw = true;
    for (const p of G.npcs.peds) {
      if (p.ch.dead) continue; const d = Math.hypot(p.ch.pos.x - pos.x, p.ch.pos.z - pos.z);
      if (d < 45 && G.world.col.los(p.ch.pos.x, p.ch.pos.z, pos.x, pos.z)) { civSaw = true; if (d < 14) civClose = true; }
    }
    if (opts.cctv) { civSaw = true; civClose = true; }
    if (opts.forceReport) civSaw = true;
    if (!copSaw && !civSaw) { G.hud.note('No witnesses.'); return; }
    // stealing a car: only someone close bothers to call it in, and the call takes a while; drive off and it fizzles
    if (!copSaw && (type === 'theft' || type === 'carjack') && !opts.forceReport && this.level === 0) {
      const odds = this.presence() === 'few' ? (G.diff === 'relaxed' ? 0.05 : 0.1) : G.diff === 'relaxed' ? 0.2 : 0.4; let close = false; for (const p of G.npcs.peds) if (!p.ch.dead && Math.hypot(p.ch.pos.x - pos.x, p.ch.pos.z - pos.z) < 18) close = true;
      if (!close || Math.random() > odds) return;
      this.pending.push({ type, pos: { x: pos.x, z: pos.z }, t: this.presence() === 'few' ? 40 : G.diff === 'relaxed' ? 25 : 14, opts }); G.hud.note('Someone saw that. They\'re reaching for their phone...'); return;
    }
    const before = this.level;
    if (G.profile.irredeemable && sev >= 2) this.raise(2);   // v5: an Irredeemable profile never gets a soft response
    if (copSaw) {
      this.raise(this.level > 0 && sev >= 2 ? this.level + 1 : sev);
      this.status = 'seen'; this.center = { x: pos.x, z: pos.z }; this.unseenT = 0;
      if (!G.mask) this.desc.face = true; this.desc.clothes = true;
      if (G.inCar()) { this.desc.vehicle = G.inCar(); G.inCar().identified = true; }
      if (opts.weapon || G.weaponDrawn()) this.desc.weapon = true;
    } else {
      this.raise(sev);
      if (this.status === 'none' || this.status === 'search' || this.status === 'reported') { this.status = 'reported'; this.center = { x: pos.x, z: pos.z }; this.unseenT = 0; this.clearT = 0; }
      this.desc.clothes = true;
      if (civClose && !G.mask) this.desc.face = true;
      if (G.inCar()) { this.desc.vehicle = G.inCar(); G.inCar().identified = true; }
      if (opts.weapon) this.desc.weapon = true;
      if (before === 0) G.hud.note(opts.cctv ? 'CCTV recorded the robbery. Police are on the way.' : 'A witness called it in.');
    }
    this.radius = 70 + 35 * this.level;
  }
  escalate(n = 1) { if (this.level === 0) return; this.raise(this.level + n); this.radius = 70 + 35 * this.level; }
  spotRange() {
    const d = this.desc4; let m = (d.face ? 1 : 0) + (d.clothes ? 1 : 0) + (d.vehicle ? 1.5 : 0) + (d.weapon && this.G.weaponDrawn() ? 1 : 0);
    if (this.status === 'seen' || this.status === 'lost') return 95;
    return 30 + 18 * m;
  }
  hint(html) {
    if (!this.hintEl) { if (!html) return; this.hintEl = document.createElement('div'); this.hintEl.style.cssText = 'position:fixed;left:50%;top:70px;transform:translateX(-50%);max-width:min(560px,80vw);text-align:center;color:#fff;font:600 15px/1.4 Inter,Arial,sans-serif;text-shadow:0 1px 4px #000;background:rgba(80,10,10,.55);border:1px solid rgba(255,90,90,.45);border-radius:10px;padding:7px 14px;pointer-events:none;z-index:30'; document.body.appendChild(this.hintEl); }
    if (html !== this._hintHtml) { this._hintHtml = html; this.hintEl.innerHTML = html || ''; this.hintEl.style.display = html ? 'block' : 'none'; }
  }
  // nearest open buildings you can duck into: shown as green H on the map while they're looking for you
  hideSpots() {
    const G = this.G, I = G.interiors; if (!I) return [];
    if (this._hsT && G.t - this._hsT < 1) return this._hs; this._hsT = G.t;
    const p = G.playerPos(), out = [];
    const homes = [];
    for (const u of I.units) { if (!u.door) continue; const d = Math.hypot(u.door.x - p.x, u.door.z - p.z); if (d > 170) continue; if (u.kind === 'house') { homes.push({ u, d }); continue; } if (I.isOpen && !I.isOpen(u)) continue; out.push({ u, d }); }
    out.sort((a, b) => a.d - b.d); if (out.length < 3) { homes.sort((a, b) => a.d - b.d); out.push(...homes.slice(0, 3 - out.length)); } // late at night: a porch and an unlocked back door will do
    return (this._hs = out.slice(0, 4).map(o => ({ x: o.u.door.x + o.u.face.nx * 1.5, z: o.u.door.z + o.u.face.nz * 1.5, ch: 'H', c: '#3ecf6a', edge: false })));
  }
  canSee(x, z, range) { const p = this.G.playerPos(); const d = Math.hypot(p.x - x, p.z - z); return d < range && this.G.world.col.los(x, z, p.x, p.z); }
  searchPoint(v) {
    let pt = this.searchPts.get(v);
    if (!pt || Math.hypot(pt.x - v.pos.x, pt.z - v.pos.z) < 15 || Math.random() < 0.002) { const a = Math.random() * 6.28, r = Math.random() * this.radius * 0.8; pt = { x: this.center.x + Math.cos(a) * r, z: this.center.z + Math.sin(a) * r }; this.searchPts.set(v, pt); }
    return pt;
  }
  update(dt) {
    const G = this.G;
    for (let i = this.pending.length - 1; i >= 0; i--) { const r = this.pending[i]; r.t -= dt; if (r.t > 0) continue; this.pending.splice(i, 1); const p = G.playerPos();
      if (Math.hypot(p.x - r.pos.x, p.z - r.pos.z) > 160) { G.hud.note('The witness never got a good look. No call to the police.'); continue; }
      this.crime(r.type, r.pos, { ...r.opts, forceReport: true }); }
    if (this.level === 0) { this.hidden = false; this.hint(null); return; }
    if (this.level > this.cap()) this.level = this.cap();
    const p = G.playerPos(); const range = this.spotRange();
    let seen = false;
    for (const v of G.npcs.policeCars) if (v.health > 0 && this.canSee(v.pos.x, v.pos.z, range)) { seen = true; break; }
    if (!seen) for (const c of G.npcs.cops) if (!c.ch.dead && this.canSee(c.ch.pos.x, c.ch.pos.z, range * 0.8)) { seen = true; break; }
    if (!seen && G.npcs.heli) { const h = G.npcs.heli.g.position; if (Math.hypot(h.x - p.x, h.z - p.z) < (this.status === 'seen' ? 110 : 60)) seen = true; }
    // hiding: inside any building with the door shut, nobody outside can see you and the search drifts away fast
    const inside = G.interiors?.inside; this.hidden = !!inside && this.status !== 'seen';
    // diving under water: nobody up top can see you unless they're right there
    const pch = G.playerChar(); if (pch?.diving && seen) { let close = false; for (const c of G.npcs.cops) if (!c.ch.dead && Math.hypot(c.ch.pos.x - p.x, c.ch.pos.z - p.z) < 5) close = true; if (!close) seen = false; }
    // or park somewhere and stay still: after 3 seconds you duck down in the seat
    const car = G.inCar(); if (car && !car.m.boat && Math.abs(car.speed) < 0.6) this.parkT = (this.parkT || 0) + dt; else this.parkT = 0;
    this.ducked = !inside && this.parkT > 3 && this.status !== 'seen';
    if (this.ducked) { let close = false; for (const c of G.npcs.cops) if (!c.ch.dead && Math.hypot(c.ch.pos.x - p.x, c.ch.pos.z - p.z) < 7) close = true; for (const v of G.npcs.policeCars) if (v.health > 0 && Math.hypot(v.pos.x - p.x, v.pos.z - p.z) < 9) close = true; if (!close) { seen = false; this.hidden = true; } }
    if (inside && seen) { let close = false; for (const c of G.npcs.cops) if (!c.ch.dead && Math.hypot(c.ch.pos.x - p.x, c.ch.pos.z - p.z) < 6) close = true; if (!close) { seen = false; this.hidden = true; } }
    if (this.hidden && inside && !this._shutNote) { this._shutNote = true; G.interiors.shutDoor?.(inside, true); G.hud.note('You shut the door behind you and keep low. Wait it out.'); }
    if (this.ducked && !this._duckNote) { this._duckNote = true; G.hud.note('You slide down in the seat. Stay still.'); } if (!this.ducked) this._duckNote = false;
    if (!this.hidden && this._shutNote) { this._shutNote = false; G.interiors?.shutDoor?.(this._shutUnit, false); }
    if (this.hidden && inside) this._shutUnit = inside;
    if (!seen && G.diff === 'relaxed') dt *= 1.7; // relaxed: the heat cools off faster
    if (!seen && this.presence() === 'few') dt *= 1.5;
    if (seen) {
      if (this.status !== 'seen') { if (!G.mask) this.desc.face = true; this.desc.clothes = true; if (G.inCar()) { this.desc.vehicle = G.inCar(); G.inCar().identified = true; } }
      this.status = 'seen'; this.unseenT = 0; this.clearT = 0; this.center = { x: p.x, z: p.z }; this.seenT += dt;
    } else {
      this.unseenT += dt;
      if (this.status === 'seen' && this.unseenT > 0.7) { this.status = 'lost'; }
      if (this.status === 'lost' && this.unseenT > 6) this.status = 'search';
      if (this.status !== 'seen') {
        const out = Math.hypot(p.x - this.center.x, p.z - this.center.z) > this.radius;
        if (out) this.clearT += dt; else if (this.hidden) this.clearT += dt * 0.8; else this.clearT = Math.max(0, this.clearT - dt * 0.5);
        const need = this.status === 'reported' ? 6 : 8 + this.level;
        if (this.clearT > need || (this.status === 'reported' && this.unseenT > 60)) { G.hud.note(this.level >= 3 ? 'You lost them. For now.' : 'Heat is off.'); G.hud.flashStars(); this.reset(); }
      }
    }
    const clear = Math.max(0, Math.ceil((this.status === 'reported' ? 6 : 8 + this.level) - this.clearT));
    this.hint(this.hidden ? (this.ducked ? `<b>DUCKED DOWN</b> · stay still in the car: the heat clears in about ${clear}s.` : `<b>HIDDEN</b> · door shut. Stay inside: the heat clears in about ${clear}s.`) : this.status === 'seen' ? '<b>LOSE THE COPS</b> · break their line of sight: turn corners, take alleys, or duck into a building marked <b style="color:#3ecf6a">H</b> on the map.' : this.status === 'reported' ? '<b>WITNESS CALLED IT IN</b> · leave the <b style="color:#ffc145">yellow circle</b> on the map.' : `<b>THEY LOST SIGHT OF YOU</b> · get outside the <b style="color:#ff6060">red zone</b> on the map, hide in a building marked <b style="color:#3ecf6a">H</b>, or park somewhere quiet and sit still${Math.hypot(p.x - this.center.x, p.z - this.center.z) > this.radius ? ` · outside the zone, clear in ${clear}s` : ''}.`);
    // swapping vehicles drops the vehicle detail
    if (this.desc.vehicle && this.desc.vehicle !== G.inCar() && this.status !== 'seen') this.desc.vehicle = null;
    if (!G.weaponDrawn() && this.status !== 'seen') this.desc.weapon = false;
  }
}

export class Profile {
  constructor() { this.stats = { kills: 0, cops: 0, robberies: 0, cars: 0, crimes: 0 }; this.violence = 0; this.cleanEscapes = 0; }
  add(type) { this.stats.crimes++; if (type === 'murder') { this.stats.kills++; this.violence += 4; } if (type === 'copAssault') this.violence += 3; if (type === 'robbery') this.stats.robberies++; if (type === 'carjack' || type === 'theft') this.stats.cars++; if (type === 'gunfire') this.violence += 0.5; if (type === 'hitPed') this.violence += 1; if (type === 'wound') this.violence += 0.8; if (this.violence >= 40) this.irredeemable = true; }
  tier() { const v = this.violence; return this.irredeemable ? 'Irredeemable' : v < 10 ? 'Professional' : 'Hardened'; }
  aggression() { const t = this.tier(); return t === 'Irredeemable' ? 1.6 : t === 'Hardened' ? 1.25 : 1; }
}
