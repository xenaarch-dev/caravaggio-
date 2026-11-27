// Empire: from Act 4 Frida and Rafa run real businesses. Hire people you've befriended, keep the shelves stocked,
// collect the takings, upgrade, and fight off Los Tiburones when they come for the safe.
import * as THREE from 'three';
import { guardAI } from './chapter3.js';
import { roadCoord } from './config.js';

export const BUSINESSES = [
  { id: 'diner', name: "Hopper's Diner", price: 0, rate: 240, supply: 'Food crates', supplyCost: 600, jobs: ['Cook', 'Waiter'], upgrades: ['New grill', 'More booths', 'Neon sign'] },
  { id: 'garage', name: 'Quintero Motors', price: 25000, rate: 420, supply: 'Car parts', supplyCost: 1100, jobs: ['Mechanic'], upgrades: ['Second lift', 'Paint booth', 'Tuning bay'] },
  { id: 'charters', name: "Teo's Boat Charters", price: 40000, rate: 650, supply: 'Fuel', supplyCost: 1500, jobs: ['Captain'], upgrades: ['Second boat', 'Bar on deck', 'Night cruises'] },
  { id: 'club', name: 'Club Velvet', price: 90000, rate: 1300, supply: 'Bar stock', supplyCost: 2600, jobs: ['Bouncer', 'DJ'], upgrades: ['Sound system', 'VIP booths', 'Rooftop bar'] },
];
const TRAIT_BONUS = { friendly: 1.1, kind: 1.12, hustler: 1.2, tough: 1.05, gossip: 1.08, flirty: 1.1, nervous: 0.9, grumpy: 0.85 };

export class Empire {
  constructor(G) {
    this.G = G; const s = G.save.empire = G.save.empire && typeof G.save.empire === 'object' ? G.save.empire : {};
    s.owned = s.owned || {}; s.stock = s.stock || {}; s.safe = s.safe || {}; s.staff = s.staff || {}; s.up = s.up || {}; s.rep = s.rep || 0;
    this.lastHour = Math.floor(G.hours); this.raid = null; this.run = null; this.raidCd = 30;
  }
  get s() { return this.G.save.empire; }
  active() { return !!this.s.unlocked; }
  owned(id) { return !!this.s.owned[id]; }
  // where each business is in the world
  site(id) {
    this._sites = this._sites || {}; if (this._sites[id]) return this._sites[id]; const r = this._site(id); if (r) this._sites[id] = r; return r;
  }
  _site(id) {
    const G = this.G, I = G.interiors;
    if (id === 'diner') { const u = I?.units.find(x => x.name === "Hopper's Diner"); return u ? { x: u.door.x + u.face.nx * 2.5, z: u.door.z + u.face.nz * 2.5, u } : null; }
    if (id === 'garage') { const p = G.world.pois.find(x => x.type === 'garage'); return p ? { x: p.pos.x, z: p.pos.z + 3 } : null; }
    if (id === 'charters') { const m = G.world.marina; return m ? { x: m.x, z: m.z } : null; }
    if (id === 'club') { if (!this._club) { const us = (I?.units || []).filter(u => u.kind !== 'house'); this._club = us.sort((a, b) => Math.hypot(a.door.x - 712, a.door.z + 220) - Math.hypot(b.door.x - 712, b.door.z + 220))[0]; } const u = this._club; return u ? { x: u.door.x + u.face.nx * 2.5, z: u.door.z + u.face.nz * 2.5, u } : null; }
    return null;
  }
  market() { const g = this.G.world.pois.find(x => x.type === 'garage'); const snap = v => roadCoord(Math.round((v + 720) / 90)); return g ? { x: snap(g.pos.x) + 3, z: g.pos.z + 40 } : { x: -500, z: 0 }; }
  def(id) { return BUSINESSES.find(b => b.id === id); }
  staffFactor(id) { const st = this.s.staff[id] || [], need = this.def(id).jobs.length; if (!st.length) return 0; const avg = st.reduce((a, p) => a + (TRAIT_BONUS[p.trait] || 1), 0) / st.length; return Math.min(1, st.length / need) * avg; }
  ratePerHour(id) { const b = this.def(id); return Math.round(b.rate * (1 + 0.3 * (this.s.up[id] || 0)) * this.staffFactor(id) * (1 + this.s.rep / 200)); }
  // ---------------------------------------------------------------- money and stock tick once per in-game hour
  hourTick() {
    for (const b of BUSINESSES) {
      if (!this.owned(b.id)) continue; const st = this.s.stock[b.id] || 0;
      if (st <= 0) continue; const r = this.ratePerHour(b.id); if (!r) continue;
      this.s.stock[b.id] = Math.max(0, st - 5); this.s.safe[b.id] = Math.min((this.s.safe[b.id] || 0) + r, r * 24);
      if (this.s.stock[b.id] === 0) this.G.hud.note(`${b.name} ran out of ${b.supply.toLowerCase()}. Restock it from the Empire app.`);
    }
    const full = BUSINESSES.filter(b => this.owned(b.id) && (this.s.stock[b.id] || 0) > 20 && (this.s.staff[b.id] || []).length).length;
    this.s.rep = Math.min(100, Math.max(0, this.s.rep + (full ? 0.5 * full : -0.5))); this.G.persist?.();
  }
  hire(ch, persona, bizId) {
    const b = this.def(bizId), st = this.s.staff[bizId] = this.s.staff[bizId] || [];
    if (st.length >= b.jobs.length) return false;
    st.push({ id: persona.id, name: persona.name, trait: persona.trait, job: b.jobs[st.length] }); this.G.persist?.();
    this.G.progress?.addXP(150);
    this.G.hud.big('HIRED', `${persona.name} is your new ${b.jobs[st.length - 1].toLowerCase()} at ${b.name}`, '#3ecf6a', 3.5); return true;
  }
  openJob() { for (const b of BUSINESSES) if (this.owned(b.id) && (this.s.staff[b.id] || []).length < b.jobs.length) return b; return null; }
  buy(id) { const b = this.def(id), G = this.G; if (this.owned(id)) return; if (G.cash < b.price) { G.hud.note(`You need $${b.price.toLocaleString()} in cash for ${b.name}.`); return; } G.cash -= b.price; this.s.owned[id] = true; this.s.stock[id] = 40; G.audio.cash?.(); G.hud.big('NEW BUSINESS', `${b.name} is yours. Hire staff and keep it stocked.`, '#ffc145', 4); G.persist?.(); }
  order(id) { const b = this.def(id), G = this.G; if (G.cash < b.supplyCost) { G.hud.note(`Delivery costs $${b.supplyCost}.`); return; } G.cash -= b.supplyCost; this.s.stock[id] = Math.min(100, (this.s.stock[id] || 0) + 50); G.hud.note(`${b.supply} delivered to ${b.name}.`); G.persist?.(); }
  upgrade(id) { const b = this.def(id), G = this.G, lv = this.s.up[id] || 0; if (lv >= 3) return; const cost = Math.round((b.price || 20000) * 0.4 * (lv + 1)); if (G.cash < cost) { G.hud.note(`${b.upgrades[lv]} costs $${cost.toLocaleString()}.`); return; } G.cash -= cost; this.s.up[id] = lv + 1; G.hud.note(`${b.name}: ${b.upgrades[lv]} installed. Income up.`); G.persist?.(); }
  upgradeCost(id) { const b = this.def(id), lv = this.s.up[id] || 0; return Math.round((b.price || 20000) * 0.4 * (lv + 1)); }
  // ---------------------------------------------------------------- supply run: drive to the Port market, then to the business
  startRun(id) { this.run = { id, stage: 0 }; const m = this.market(); this.G.waypoint = { ...m }; this.G.hud.note(`Supply run for ${this.def(id).name}: drive to the Port market (gold marker).`); }
  updateRun(dt) {
    const R = this.run, G = this.G; if (!R) return null; const p = G.playerPos(), car = G.inCar();
    if (R.stage === 0) { const m = this.market(); const d = Math.hypot(p.x - m.x, p.z - m.z); if (d < 9) { if (!car) return 'Bring a vehicle to load the crates.'; R.t = (R.t || 0) + dt; if (car && Math.abs(car.speed) < 1.5 && R.t > 2.5) { R.stage = 1; R.t = 0; G.audio.cash?.(); const s = this.site(R.id); G.waypoint = { x: s.x, z: s.z }; G.hud.note(`${this.def(R.id).supply} loaded. Deliver them to ${this.def(R.id).name}.`); } return car ? 'Stop the vehicle to load...' : null; } return null; }
    if (R.stage === 1) { const s = this.site(R.id); const d = Math.hypot(p.x - s.x, p.z - s.z); if (d < 12 && car && Math.abs(car.speed) < 1.5) { this.s.stock[R.id] = Math.min(100, (this.s.stock[R.id] || 0) + 70); this.s.rep = Math.min(100, this.s.rep + 2); G.waypoint = null; G.hud.note(`Delivered. ${this.def(R.id).name} is stocked.`); const done = R.onDone; this.run = null; this.G.persist?.(); done?.(); return null; } return null; }
    return null;
  }
  // ---------------------------------------------------------------- raids by Los Tiburones
  startRaid(id, waves = 1, onDone) {
    const G = this.G, s = this.site(id); if (!s) return;
    this.raid = { id, guards: [], wave: 0, waves, onDone, t: 0 }; this.spawnWave();
    G.waypoint = { x: s.x, z: s.z }; G.hud.big('RAID', `Los Tiburones are hitting ${this.def(id).name}!`, '#ff4040', 3.5);
  }
  spawnWave() {
    const G = this.G, R = this.raid, s = this.site(R.id); R.wave++;
    const n = 3 + R.wave; for (let k = 0; k < n; k++) { const a = Math.random() * 6.28, r = 14 + Math.random() * 10; const ch = G.spawnFriend('male', 0x1a3a5a, s.x + Math.cos(a) * r, s.z + Math.sin(a) * r); ch.attachWeapon(Math.random() < 0.5 ? 'smg' : 'pistol'); ch.health = 100; const g = { ch, alert: true, shootT: 1.5 + Math.random() * 2, gang: true }; R.guards.push(g); G.npcs.gang.push(g); }
  }
  updateRaid(dt) {
    const R = this.raid, G = this.G; if (!R) return null; R.t += dt;
    guardAI(G, R.guards, dt, 45);
    const left = R.guards.filter(g => !g.ch.dead).length;
    if (!left) {
      if (R.wave < R.waves) { G.hud.note(`Wave ${R.wave} down. More coming.`); this.spawnWave(); return null; }
      for (const g of R.guards) { const i = G.npcs.gang.indexOf(g); if (i >= 0) G.npcs.gang.splice(i, 1); setTimeout(() => g.ch.remove(), 8000); }
      const done = R.onDone; this.raid = null; G.waypoint = null; this.s.rep = Math.min(100, this.s.rep + 5); G.hud.note(`${this.def(R.id).name} is safe. Word gets around.`); done?.(); return null;
    }
    const s = this.site(R.id), p = G.playerPos();
    if (!R.onDone && R.t > 240 && Math.hypot(p.x - s.x, p.z - s.z) > 150) { // ignored the raid: they empty the safe and leave
      this.s.safe[R.id] = 0; G.hud.note(`Los Tiburones cleaned out ${this.def(R.id).name}'s safe.`); for (const g of R.guards) { g.ch.remove(); const i = G.npcs.gang.indexOf(g); if (i >= 0) G.npcs.gang.splice(i, 1); } this.raid = null; G.waypoint = null; return null;
    }
    return null;
  }
  // ---------------------------------------------------------------- per frame
  update(dt) {
    const G = this.G; if (!this.active()) return null;
    const h = Math.floor(G.hours); if (h !== this.lastHour) { const n = Math.min(24, ((h - this.lastHour) % 24 + 24) % 24 || 24); this.lastHour = h; for (let k = 0; k < n; k++) this.hourTick(); } // sleeping or skipping time still pays
    const rh = this.updateRaid(dt); const rr = this.updateRun(dt);
    // random raids once you are rich enough, never during a mission
    this.raidCd -= dt;
    if (this.raidCd <= 0 && !this.raid && !G.missions.active) { this.raidCd = 600 + Math.random() * 600; const rich = BUSINESSES.filter(b => this.owned(b.id) && (this.s.safe[b.id] || 0) > 3000); if (rich.length && Math.random() < 0.5) this.startRaid(rich[Math.floor(Math.random() * rich.length)].id); }
    // collect takings at the door
    if (G.inCar()) return rh || rr;
    const p = G.playerPos();
    for (const b of BUSINESSES) {
      if (!this.owned(b.id)) continue; const s = this.site(b.id); if (!s) continue;
      if (Math.hypot(p.x - s.x, p.z - s.z) < 4) {
        const cash = Math.round(this.s.safe[b.id] || 0);
        if (G.keysOnce.has('KeyE') && cash > 0) { G.cash += cash; this.s.safe[b.id] = 0; G.audio.cash?.(); G.progress?.addXP(Math.min(500, cash / 40)); G.hud.note(`Collected $${cash.toLocaleString()} from ${b.name}.`); G.persist?.(); }
        return rr || `<b>${b.name}</b> · stock ${Math.round(this.s.stock[b.id] || 0)}% · staff ${(this.s.staff[b.id] || []).length}/${b.jobs.length} · $${this.ratePerHour(b.id)}/h<br>${cash > 0 ? `Press <b>E</b> to collect <b>$${cash.toLocaleString()}</b>` : 'Safe is empty. Come back later.'}`;
      }
    }
    return rr || rh;
  }
  blips() {
    const out = []; if (!this.active()) return out;
    for (const b of BUSINESSES) { const s = this.site(b.id); if (s) out.push({ x: s.x, z: s.z, ch: '$', c: this.owned(b.id) ? '#3ecf6a' : '#888888', edge: false }); }
    if (this.run) { const t = this.run.stage === 0 ? this.market() : this.site(this.run.id); if (t) out.push({ x: t.x, z: t.z, ch: '▣', c: '#ffc145', mission: true, edge: true }); }
    if (this.raid) for (const g of this.raid.guards) if (!g.ch.dead) out.push({ x: g.ch.pos.x, z: g.ch.pos.z, dot: true, c: '#ff4040', r: 3 });
    return out;
  }
  // phone app
  appHTML() {
    const s = this.s; if (!this.active()) return '<h3>Empire</h3><p style="opacity:.75">Finish the story (Coral Way) to start your business empire.</p>';
    const bar = v => `<span style="display:inline-block;width:70px;height:6px;background:#333;border-radius:3px;vertical-align:middle"><span style="display:block;width:${Math.round(v)}%;height:6px;background:${v > 30 ? '#3ecf6a' : '#ff9a3c'};border-radius:3px"></span></span>`;
    return `<h3>Empire</h3><div class="row"><span>Reputation</span><b>${Math.round(s.rep)}/100</b></div>` + BUSINESSES.map(b => {
      if (!this.owned(b.id)) return `<div class="post"><b>${b.name}</b><br><span style="opacity:.75">For sale: $${b.price.toLocaleString()} · earns about $${b.rate}/h</span><br><button class="ghost" data-act="buy" data-id="${b.id}">Buy</button></div>`;
      const lv = s.up[b.id] || 0, st = s.staff[b.id] || [];
      return `<div class="post"><b>${b.name}</b> <span style="opacity:.7">$${this.ratePerHour(b.id)}/h</span><br>${b.supply}: ${bar(s.stock[b.id] || 0)} ${Math.round(s.stock[b.id] || 0)}%<br>Safe: <b>$${Math.round(s.safe[b.id] || 0).toLocaleString()}</b> · Staff: ${st.map(p => `${p.name.split(' ')[0]} (${p.job})`).join(', ') || '<span style="color:#ff9a3c">none: offer a friend a job with G</span>'}<br>`
        + `<button class="ghost" data-act="run" data-id="${b.id}">Supply run</button> <button class="ghost" data-act="order" data-id="${b.id}">Delivery $${b.supplyCost}</button> ${lv < 3 ? `<button class="ghost" data-act="up" data-id="${b.id}">${b.upgrades[lv]} $${this.upgradeCost(b.id).toLocaleString()}</button>` : '<span style="opacity:.6">Fully upgraded</span>'}</div>`;
    }).join('');
  }
  appAction(act, id) { if (act === 'buy') this.buy(id); if (act === 'order') this.order(id); if (act === 'up') this.upgrade(id); if (act === 'run') this.startRun(id); }
}
