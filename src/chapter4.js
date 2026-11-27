// Act 4: Open for Business. The diner is theirs; now they have to run it, and a new crew wants a cut.
const near = (a, b, r) => Math.hypot(a.x - b.x, a.z - b.z) < r;
export function chapter4Defs(G) {
  const diner = G.interiors?.units.find(u => u.name === "Hopper's Diner");
  const start = diner ? { x: diner.door.x + diner.face.nx * 3, z: diner.door.z + diner.face.nz * 3 } : { x: 0, z: 0 };
  return [
    { id: 'reopening', title: 'Grand Reopening', who: -1, ch: '$', start, needs: ['homecoming'], blurb: 'Hopper\'s is yours. Hire staff, stock the kitchen, survive the lunch rush.', unit: diner,
      intro: [
        ['FRIDA', 'Mama ran this place with two people and a grill that caught fire every Tuesday.'],
        ['RAFA', 'So we need two people and a fire extinguisher.'],
        ['TEO', 'You need a cook who shows up and a waiter who smiles. Hire people you trust.'],
        ['FRIDA', 'We know half this city now. Let\'s give some of them a job.'],
      ],
      outro: [
        ['FRIDA', 'Full house. Every booth. Mama would cry.'],
        ['RAFA', 'Somebody left a card under the register. A shark. "Dax Moreau sends his congratulations."'],
        ['TEO', 'Los Tiburones. They run the docks now that the Duartes are gone. They will want a cut.'],
        ['FRIDA', 'They can want.'],
      ] },
    { id: 'uninvited', title: 'Uninvited', who: -1, ch: '$', start, needs: ['reopening'], blurb: 'Los Tiburones come to collect. Defend the diner with your crew.', unit: diner,
      intro: [
        ['DAX', 'Nice place. Be a shame if the grill caught fire. More than usual.'],
        ['DAX', 'Ten percent, every week. My boys will come by to discuss it.'],
        ['RAFA', 'He sent them already. Three cars, end of the block.'],
        ['FRIDA', 'Call everyone. Nobody touches this diner.'],
      ],
      outro: [
        ['BRANDT', 'Eleven Tiburones in county lockup and not one of them will say who sent them.'],
        ['FRIDA', 'We know who sent them.'],
        ['DAX', 'You want a war, chef? I own the docks, the boats and half the cops you don\'t. Enjoy your diner while it lasts.'],
        ['RAFA', 'Then we buy the docks.'],
      ] },
    { id: 'motors', title: 'Quintero Motors', who: 0, ch: '$', start: (() => { const g = G.world.pois.find(p => p.type === 'garage'); return g ? { x: g.pos.x, z: g.pos.z + 6 } : start; })(), needs: ['uninvited'], blurb: 'Buy the Docks Garage the honest way: fill three customer orders.', par: 420,
      intro: [
        ['RAFA', 'The Docks Garage is for sale. Old Sal wants out before the Tiburones squeeze him.'],
        ['TEO', 'He will sell it to you for three favours. Three cars his customers ordered and never got.'],
        ['RAFA', 'A cab, an SUV and a pickup. Clean, no scratches. I can do that before lunch.'],
      ],
      outro: [
        ['RAFA', 'Three for three. Sal handed me the keys and cried a little.'],
        ['FRIDA', 'Quintero Motors. It has a ring to it.'],
        ['TEO', 'Now you need a mechanic. And you need boats. Come see me at the marina.'],
      ] },
    { id: 'charters', title: 'Charter Season', who: 0, ch: '$', start: (() => { const m = G.world.marina; return m ? { x: m.x, z: m.z - 6 } : start; })(), needs: ['motors'], blurb: 'Teo\'s last season. Run tourists to Star Cay on time while the Tiburones try to scare them off.', par: 300,
      intro: [
        ['TEO', 'Two tourists, one boat, and a schedule. The Tiburones have been shooting at my charters to drive the price down.'],
        ['TEO', 'Get them to the Star Cay pier in under three minutes and the business is yours. My last season, mi hermano.'],
        ['RAFA', 'Nobody shoots at my passengers.'],
      ],
      outro: [
        ['TEO', 'Forty years on the water and the best run I ever saw was yours. Teo\'s Boat Charters. Keep the name.'],
        ['RAFA', 'Wouldn\'t dream of changing it.'],
        ['FRIDA', 'A diner, a garage and boats. Dax is going to hate us.'],
      ] },
    { id: 'wordofmouth', title: 'Word of Mouth', who: 1, ch: '$', start, needs: ['charters'], blurb: 'Three businesses, one reputation. Staff them, keep the people happy, keep the shelves full.', par: 900,
      intro: [
        ['FRIDA', 'A diner, a garage and a charter boat. On paper we are a company.'],
        ['TEO', 'On paper. In this city a business lives or dies on what people say about it.'],
        ['FRIDA', 'Then we give them something good to say. Full staff, happy staff, no empty shelves.'],
        ['RAFA', 'For a whole day? The Tiburones will try something.'],
        ['FRIDA', 'Let them try. I want every review in Solana to say our name.'],
      ],
      outro: [
        ['FRIDA', 'Four point nine stars on Glimpse. Somebody called Mama\'s pancakes "a religious experience."'],
        ['RAFA', 'Somebody else called me "the handsome mechanic."'],
        ['FRIDA', 'That was you, Rafa. From your own account.'],
        ['CELESTE', 'Frida Ortega? Celeste Vane. I own Club Velvet on Ocean Drive. For now.'],
        ['CELESTE', 'Dax Moreau wants my club. I would rather give half of it to the people who keep embarrassing him.'],
        ['CELESTE', 'Opening night is tomorrow. Get me through it and we are partners.'],
      ] },
  ];
}

export class GrandReopening {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.u = def.unit; this.stage = 0; this.rush = 0;
    const E = G.empire.s; E.unlocked = true; E.owned.diner = true; E.stock.diner = Math.max(E.stock.diner || 0, 5); G.persist?.();
    G.hud.big('ACT 4', 'Open for Business', '#ffc145', 3.5);
  }
  blips() { return this.stage === 2 ? [{ x: this.u.door.x, z: this.u.door.z, ch: '$', c: '#ffc145', mission: true, edge: true }] : []; }
  update(dt) {
    const G = this.G, E = G.empire, hired = (E.s.staff.diner || []).length;
    if (this.stage === 0) {
      G.hud.objective(`<b>Hire a cook and a waiter</b> for Hopper's: <b>${hired}/2</b><br>Walk up to people, press <b>G</b>, make friends, then press <b>6</b> to offer a job. People who like you say yes.`);
      if (hired >= 2) { this.stage = 1; E.startRun('diner'); E.run.onDone = () => { this.stage = 2; G.hud.note('Kitchen stocked. Doors open at lunch.'); }; }
    }
    if (this.stage === 1) G.hud.objective('<b>Supply run:</b> get any vehicle, drive to the <em>Port market</em> to load food crates, then bring them to Hopper\'s.');
    if (this.stage === 2) {
      const inside = G.interiors.inside === this.u;
      if (inside) this.rush += dt;
      G.hud.objective(inside ? `<b>Lunch rush!</b> Keep the place running: <b>${Math.max(0, Math.ceil(45 - this.rush))} s</b>` : 'Go inside Hopper\'s for the <b>lunch rush</b>.');
      if (this.rush >= 45) { E.s.safe.diner = (E.s.safe.diner || 0) + 1800; E.s.rep = Math.max(E.s.rep, 15); G.hud.note('First takings in the safe. Collect them at the door with E.'); this.M.pass(5000, 'Hopper\'s is open'); }
    }
    return null;
  }
  cleanup() { if (this.G.empire.run && this.stage < 2) this.G.empire.run = null; }
}

export class Uninvited {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.done = false;
    G.social?.callPartner(true);
    G.empire.startRaid('diner', 3, () => { this.done = true; });
    G.hud.note('Your partner is here. Call friends from Contacts for more backup.');
  }
  blips() { return []; }
  update(dt) {
    const G = this.G, R = G.empire.raid;
    if (R) G.hud.objective(`<b>Defend Hopper's</b> · wave ${R.wave}/${R.waves} · Tiburones left: ${R.guards.filter(g => !g.ch.dead).length}`);
    if (this.done) { for (const c of [...(G.social?.companions || [])]) G.social.dismiss(c); this.M.pass(8000, 'Los Tiburones sent home'); }
    return null;
  }
  cleanup() { const G = this.G; if (G.empire.raid && !this.done) { for (const g of G.empire.raid.guards) { g.ch.remove(); const i = G.npcs.gang.indexOf(g); if (i >= 0) G.npcs.gang.splice(i, 1); } G.empire.raid = null; } }
}

// ---------------------------------------------------------------- Quintero Motors: three customer orders, delivered clean
const ORDERS = [['taxi', 'a Solana Cab'], ['caiman', 'a Caiman SUV'], ['pelican', 'a Pelican Pickup']];
export class QuinteroMotors {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.k = 0; const g = G.world.pois.find(p => p.type === 'garage'); this.drop = g ? { x: g.pos.x, z: g.pos.z + 3 } : def.start;
    G.hud.note('Find the ordered car on the street, take it (F), and bring it to the garage without wrecking it.');
  }
  want() { return ORDERS[this.k]; }
  target() { const G = this.G, [key] = this.want(), p = G.playerPos(); let best = null, bd = 1e9; for (const v of G.vehicles) { if (v.key !== key || v.health < 500) continue; const d = Math.hypot(v.pos.x - p.x, v.pos.z - p.z); if (d < bd) { bd = d; best = v; } } return best; }
  blips() { const car = this.G.inCar(), [key] = this.want(); if (car && car.key === key) return [{ x: this.drop.x, z: this.drop.z, ch: '⚙', c: '#ffc145', mission: true, edge: true }]; const t = this.target(); return t ? [{ x: t.pos.x, z: t.pos.z, ch: '▶', c: '#5ab0ff', mission: true, edge: true }] : []; }
  update(dt) {
    const G = this.G, [key, label] = this.want(), car = G.inCar();
    if (!this.target() && !(car && car.key === key) && !this.spawned) { this.spawned = true; const p = G.playerPos(), a = Math.random() * 6.28; const v = new G.VehicleClass(key, G.scene, 0xffffff); v.pos.set(p.x + Math.cos(a) * 60, 0, p.z + Math.sin(a) * 60); v.mode = 'parked'; G.vehicles.push(v); }
    if (car && car.key === key) {
      const hp = Math.round(car.health / 10); G.hud.objective(`Order ${this.k + 1}/3: deliver <b>${label}</b> to the garage · condition <b style="color:${hp > 60 ? '#3ecf6a' : '#ff6060'}">${hp}%</b>`);
      if (car.health < 600) { G.hud.note('Too damaged. The customer won\'t take it. Find another.'); this.spawned = false; return null; }
      if (Math.hypot(car.pos.x - this.drop.x, car.pos.z - this.drop.z) < 7 && Math.abs(car.speed) < 1.5) {
        G.exitCar(true); car.mode = 'parked'; setTimeout(() => { const i = G.vehicles.indexOf(car); if (i >= 0) { car.remove?.(); G.vehicles.splice(i, 1); } }, 1500);
        G.cash += 1500; G.audio.cash?.(); G.hud.note(`${label} delivered. +$1,500`); this.k++; this.spawned = false;
        if (this.k >= ORDERS.length) { const E = G.empire.s; E.owned.garage = true; E.stock.garage = 40; this.M.pass(6000, 'Quintero Motors is open'); }
      }
    } else G.hud.objective(`Order ${this.k + 1}/3: find and take <b>${label}</b> (blue marker), then bring it to the garage in good condition.`);
    return null;
  }
  cleanup() {}
}

// ---------------------------------------------------------------- Charter Season: a timed boat run with Tiburon gunmen waiting
export class CharterSeason {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.stage = 0; this.t = 0; this.guards = [];
    this.pier = { x: 1320, z: -386 }; G.waypoint = { ...G.world.marina };
    G.hud.objective('Get in a <b>boat</b> at the marina. Your two tourists will hop on.');
  }
  blips() { return this.stage === 1 ? [{ x: this.pier.x, z: this.pier.z, ch: '⚓', c: '#ffc145', mission: true, edge: true }] : []; }
  update(dt) {
    const G = this.G, car = G.inCar();
    if (this.stage === 0 && car && car.m.boat) { this.stage = 1; this.t = G.diff === 'relaxed' ? 360 : 180; G.waypoint = { ...this.pier }; G.hud.note(G.diff === 'relaxed' ? 'Tourists aboard. Star Cay pier, six minutes. Enjoy the ride.' : 'Tourists aboard. Star Cay pier, three minutes. Go!'); }
    if (this.stage === 1) {
      this.t -= dt; const p = G.playerPos(), d = Math.hypot(p.x - this.pier.x, p.z - this.pier.z);
      G.hud.objective(`Run the tourists to the <b>Star Cay pier</b> · <b>${Math.max(0, Math.floor(this.t / 60))}:${String(Math.max(0, Math.floor(this.t % 60))).padStart(2, '0')}</b> · ${Math.round(d)} m`);
      if (d < 260 && !this.guards.length) { for (let k = 0; k < 3; k++) { const ch = G.spawnFriend('male', 0x1a3a5a, this.pier.x - 14 + k * 9, this.pier.z - 30); ch.attachWeapon('pistol'); ch.health = 100; const g = { ch, alert: true, shootT: 2 + k, gang: true }; this.guards.push(g); G.npcs.gang.push(g); } G.hud.note('Tiburon gunmen on the pier! Keep moving.'); }
      if (this.guards.length) guardShoot(G, this.guards, dt);
      if (this.t <= 0) { this.M.fail('The tourists missed their reservation.'); return null; }
      if (d < 40 && car && Math.abs(car.speed) < 6) { G.cash += 2000; G.audio.cash?.(); const E = G.empire.s; E.owned.charters = true; E.stock.charters = 40; this.M.pass(9000, 'Teo\'s Boat Charters is yours'); }
    }
    return null;
  }
  cleanup() { const G = this.G; for (const g of this.guards) { const i = G.npcs.gang.indexOf(g); if (i >= 0) G.npcs.gang.splice(i, 1); setTimeout(() => g.ch.remove(), 4000); } this.guards = []; }
}
function guardShoot(G, guards, dt) { for (const g of guards) { if (g.ch.dead) { g.ch.updateDeath?.(dt); continue; } if (g.ch.health <= 0) { g.ch.die?.(); continue; } const p = G.playerPos(); g.ch.yaw = Math.atan2(p.x - g.ch.pos.x, p.z - g.ch.pos.z); g.shootT -= dt; const d = Math.hypot(p.x - g.ch.pos.x, p.z - g.ch.pos.z); if (g.shootT <= 0 && d < 90) { g.shootT = 1 + Math.random(); G.audio.gunshot(d); if (Math.random() < 0.18) G.damagePlayer(4, g.ch.pos); } g.ch.animate(dt, 0); } }

// ---------------------------------------------------------------- Word of Mouth: staff every business, keep them happy, keep them open for 12 hours
const WOM = ['diner', 'garage', 'charters'];
export class WordOfMouth {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.stage = 0; this.hours = 0; this.warned = {};
    const E = G.empire; E.s.unlocked = true; for (const id of WOM) { E.s.owned[id] = true; if (E.s.stock[id] == null) E.s.stock[id] = 40; }
    E.onHour = () => this.onHour();
  }
  E() { return this.G.empire; }
  onHour() {
    if (this.stage !== 2) return; const E = this.E(), empty = WOM.filter(id => (E.s.stock[id] || 0) <= 0);
    if (!empty.length) { this.hours++; if (this.hours % 3 === 0 && this.hours < 12) this.G.hud.note(`${this.hours}/12 hours with every business open.`); }
    else for (const id of empty) if (!this.warned[id + this.hours]) { this.warned[id + this.hours] = 1; this.G.hud.note(`${E.def(id).name} is out of ${E.def(id).supply.toLowerCase()}. The streak is paused until you restock it.`); }
  }
  blips() {
    const E = this.E(), out = [];
    for (const id of WOM) {
      const s = E.site(id); if (!s) continue;
      const need = this.stage === 0 ? (E.s.staff[id] || []).length < E.def(id).jobs.length : this.stage === 1 ? E.morale(id) < 75 : (E.s.stock[id] || 0) < 25;
      if (need) out.push({ x: s.x, z: s.z, ch: '$', c: '#ffc145', mission: true, edge: true });
    }
    return out;
  }
  update(dt) {
    const G = this.G, E = this.E(), row = (id, v, ok) => `<span style="color:${ok ? '#3ecf6a' : '#ffc145'}">${ok ? '✓' : '●'}</span> ${E.def(id).name}: ${v}`;
    if (this.stage === 0) {
      const lines = WOM.map(id => { const n = (E.s.staff[id] || []).length, need = E.def(id).jobs.length; return row(id, `${n}/${need} ${E.def(id).jobs.join(' + ').toLowerCase()}`, n >= need); });
      G.hud.objective(`<b>Staff every business</b><br>${lines.join('<br>')}<br><span style="opacity:.75">Make friends with <b>G</b>, then press <b>6</b> to offer the open job.</span>`);
      if (WOM.every(id => (E.s.staff[id] || []).length >= E.def(id).jobs.length)) { this.stage = 1; G.hud.note('Everyone has a team. Now keep them happy.'); }
    } else if (this.stage === 1) {
      const lines = WOM.map(id => row(id, `happiness ${Math.round(E.morale(id))}%`, E.morale(id) >= 75));
      G.hud.objective(`<b>Get every team's happiness to 75%</b><br>${lines.join('<br>')}<br><span style="opacity:.75">Visit each one and press <b>E</b> at the door to thank the staff, or pay a staff bonus in the phone's Empire app.</span>`);
      if (WOM.every(id => E.morale(id) >= 75)) { this.stage = 2; this.hours = 0; for (const id of WOM) E.s.stock[id] = Math.max(E.s.stock[id] || 0, 25); G.hud.big('WORD OF MOUTH', 'Keep all three open for 12 hours', '#ffc145', 3.5); }
    } else if (this.stage === 2) {
      const lines = WOM.map(id => row(id, `stock ${Math.round(E.s.stock[id] || 0)}%`, (E.s.stock[id] || 0) > 0));
      G.hud.objective(`<b>Keep all three open: ${this.hours}/12 hours</b> · now ${G.clockStr()}<br>${lines.join('<br>')}<br><span style="opacity:.75">Restock with supply runs or deliveries (Empire app). Sleeping at a safehouse skips time.</span>`);
      if (this.hours >= 12) { E.s.rep = Math.min(100, Math.max(E.s.rep, 40) + 10); for (const id of WOM) E.addMorale(id, 10); E.onHour = null; this.M.pass(7000, `Reputation ${Math.round(E.s.rep)}/100`); }
    }
    return null;
  }
  cleanup() { if (this.G.empire.onHour) this.G.empire.onHour = null; }
}
