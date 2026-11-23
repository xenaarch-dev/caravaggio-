import { clamp, rand } from './config.js';

// GTA VI-style wanted system: 6 stars, witness/CCTV descriptions, search zones.
// status: none | reported (hollow) | seen (solid white) | lost (flashing) | search (red)
const SEVERITY = { trespass: 1, brandish: 1, wound: 1, gunfire: 1, assault: 1, carjack: 1, theft: 1, hitPed: 1, murder: 2, robbery: 2, copAssault: 3, vehicleBlast: 2 };

export class Wanted {
  constructor(G) { this.G = G; this.reset(); }
  reset() {
    this.level = 0; this.status = 'none'; this.center = { x: 0, z: 0 }; this.radius = 0; this.unseenT = 0; this.clearT = 0;
    this.desc = { face: false, clothes: false, vehicle: null, weapon: false }; this.seenT = 0; this.searchPts = new Map();
  }
  get desc4() { const d = this.desc, G = this.G; return { face: d.face && !G.mask, clothes: d.clothes, vehicle: !!d.vehicle && d.vehicle === G.inCar(), weapon: d.weapon }; }
  crime(type, pos, opts = {}) {
    const G = this.G; const sev = SEVERITY[type] || 1;
    G.profile.add(type);
    // witnesses
    let copSaw = false, civSaw = false, civClose = false;
    for (const v of G.npcs.policeCars) if (v.health > 0 && Math.hypot(v.pos.x - pos.x, v.pos.z - pos.z) < 85 && G.world.col.los(v.pos.x, v.pos.z, pos.x, pos.z)) copSaw = true;
    for (const c of G.npcs.cops) if (!c.ch.dead && Math.hypot(c.ch.pos.x - pos.x, c.ch.pos.z - pos.z) < 85 && G.world.col.los(c.ch.pos.x, c.ch.pos.z, pos.x, pos.z)) copSaw = true;
    if (G.npcs.heli && this.level >= 4) copSaw = true;
    for (const p of G.npcs.peds) {
      if (p.ch.dead) continue; const d = Math.hypot(p.ch.pos.x - pos.x, p.ch.pos.z - pos.z);
      if (d < 45 && G.world.col.los(p.ch.pos.x, p.ch.pos.z, pos.x, pos.z)) { civSaw = true; if (d < 14) civClose = true; }
    }
    if (opts.cctv) { civSaw = true; civClose = true; }
    if (opts.forceReport) civSaw = true;
    if (!copSaw && !civSaw) { G.hud.note('No witnesses.'); return; }
    const before = this.level;
    if (G.profile.irredeemable && sev >= 2) this.level = Math.max(this.level, 2);   // v5: an Irredeemable profile never gets a soft response
    if (copSaw) {
      this.level = clamp(Math.max(this.level + (this.level > 0 && sev >= 2 ? 1 : 0), sev), 0, 6);
      this.status = 'seen'; this.center = { x: pos.x, z: pos.z }; this.unseenT = 0;
      if (!G.mask) this.desc.face = true; this.desc.clothes = true;
      if (G.inCar()) { this.desc.vehicle = G.inCar(); G.inCar().identified = true; }
      if (opts.weapon || G.weaponDrawn()) this.desc.weapon = true;
    } else {
      this.level = clamp(Math.max(this.level, sev), 0, 6);
      if (this.status === 'none' || this.status === 'search' || this.status === 'reported') { this.status = 'reported'; this.center = { x: pos.x, z: pos.z }; this.unseenT = 0; this.clearT = 0; }
      this.desc.clothes = true;
      if (civClose && !G.mask) this.desc.face = true;
      if (G.inCar()) { this.desc.vehicle = G.inCar(); G.inCar().identified = true; }
      if (opts.weapon) this.desc.weapon = true;
      if (before === 0) G.hud.note(opts.cctv ? 'CCTV recorded the robbery. Police are on the way.' : 'A witness called it in.');
    }
    this.radius = 70 + 35 * this.level;
  }
  escalate(n = 1) { if (this.level === 0) return; this.level = clamp(this.level + n, 0, 6); this.radius = 70 + 35 * this.level; }
  spotRange() {
    const d = this.desc4; let m = (d.face ? 1 : 0) + (d.clothes ? 1 : 0) + (d.vehicle ? 1.5 : 0) + (d.weapon && this.G.weaponDrawn() ? 1 : 0);
    if (this.status === 'seen' || this.status === 'lost') return 95;
    return 30 + 18 * m;
  }
  canSee(x, z, range) { const p = this.G.playerPos(); const d = Math.hypot(p.x - x, p.z - z); return d < range && this.G.world.col.los(x, z, p.x, p.z); }
  searchPoint(v) {
    let pt = this.searchPts.get(v);
    if (!pt || Math.hypot(pt.x - v.pos.x, pt.z - v.pos.z) < 15 || Math.random() < 0.002) { const a = Math.random() * 6.28, r = Math.random() * this.radius * 0.8; pt = { x: this.center.x + Math.cos(a) * r, z: this.center.z + Math.sin(a) * r }; this.searchPts.set(v, pt); }
    return pt;
  }
  update(dt) {
    const G = this.G; if (this.level === 0) return;
    const p = G.playerPos(); const range = this.spotRange();
    let seen = false;
    for (const v of G.npcs.policeCars) if (v.health > 0 && this.canSee(v.pos.x, v.pos.z, range)) { seen = true; break; }
    if (!seen) for (const c of G.npcs.cops) if (!c.ch.dead && this.canSee(c.ch.pos.x, c.ch.pos.z, range * 0.8)) { seen = true; break; }
    if (!seen && G.npcs.heli) { const h = G.npcs.heli.g.position; if (Math.hypot(h.x - p.x, h.z - p.z) < (this.status === 'seen' ? 110 : 60)) seen = true; }
    if (!seen && G.diff === 'relaxed') dt *= 1.7; // relaxed: the heat cools off faster
    if (seen) {
      if (this.status !== 'seen') { if (!G.mask) this.desc.face = true; this.desc.clothes = true; if (G.inCar()) { this.desc.vehicle = G.inCar(); G.inCar().identified = true; } }
      this.status = 'seen'; this.unseenT = 0; this.clearT = 0; this.center = { x: p.x, z: p.z }; this.seenT += dt;
    } else {
      this.unseenT += dt;
      if (this.status === 'seen' && this.unseenT > 0.7) { this.status = 'lost'; }
      if (this.status === 'lost' && this.unseenT > 6) this.status = 'search';
      if (this.status !== 'seen') {
        const out = Math.hypot(p.x - this.center.x, p.z - this.center.z) > this.radius;
        if (out) this.clearT += dt; else this.clearT = Math.max(0, this.clearT - dt * 0.5);
        const need = this.status === 'reported' ? 6 : 8 + this.level;
        if (this.clearT > need || (this.status === 'reported' && this.unseenT > 60)) { G.hud.note(this.level >= 3 ? 'You lost them. For now.' : 'Heat is off.'); G.hud.flashStars(); this.reset(); }
      }
    }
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
