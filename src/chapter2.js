// Chapter 2: The Painted Ledger. Duarte is in a cell, her money isn't. Someone is washing it through the corner
// shops of Solana City, and the trail runs through the interiors: a diner booth, three shop counters, and the
// Galleria after closing time.
import * as THREE from 'three';
import { rand } from './config.js';

const near = (a, b, r) => Math.hypot(a.x - b.x, a.z - b.z) < r;
const unitBy = (G, pred) => G.interiors?.units.find(pred);

export function chapter2Defs(G) {
  const diner = unitBy(G, u => u.name === "Hopper's Diner") || unitBy(G, u => u.kind === 'eatery');
  const mall = unitBy(G, u => u.kind === 'mall');
  const out = (u, d = 3) => ({ x: u.door.x + u.face.nx * d, z: u.door.z + u.face.nz * d });
  return [
    { id: 'coralway', title: 'Coffee at Hopper\'s', who: -1, ch: 'B', start: out(diner), needs: ['dorado'], blurb: 'Detective Brandt wants a word. Somewhere public, with pie.', unit: diner },
    { id: 'receipts', title: 'Paper Trail', who: -1, ch: 'P', start: out(diner, 5), needs: ['coralway'], blurb: 'A pawn shop, a laundromat and a jeweler bank on the same day. Read their books.',
      intro: [['FRIDA', 'Three shops. Three counters. We look like customers until we are not.'], ['RAFA', 'And if the clerk asks what we are doing behind the register?'], ['FRIDA', 'We tell them we are auditors. Nobody argues with an auditor.']],
      outro: [['STATIC', 'Every one of those deposits lands in the same account. Vela Fine Art.'], ['FRIDA', 'Art?'], ['STATIC', 'Artemisia Vela. Paints, sells, and launders for whoever pays. Private opening at the Galleria tonight, after closing.'], ['RAFA', 'Then we are going to an art show.']] },
    { id: 'galleria', title: 'Opening Night', who: -1, ch: '★', start: out(mall, 4), needs: ['receipts'], blurb: 'Artemisia Vela throws a private opening in the closed Galleria. Bring her in, preferably breathing.', unit: mall,
      intro: [['FRIDA', 'Galleria closes at ten. Her party starts at ten thirty.'], ['RAFA', 'Bodyguards?'], ['FRIDA', 'Two. Brandt wants her alive. So do I. She has names.']],
      outro: [['BRANDT', 'Vela Fine Art. Pretty name for a laundromat.'], ['ARTEMISIA', 'You will need more than receipts, detective. Solana always needs more.'], ['RAFA', 'Now the Keys?'], ['FRIDA', 'Now the Keys. For real this time.']] },
  ];
}

// ---------------------------------------------------------------- 1. Coffee at Hopper's
export class CoralWay {
  constructor(G, M, def) { this.G = G; this.M = M; this.def = def; this.u = def.unit; this.stage = 0; G.waypoint = { x: this.u.door.x, z: this.u.door.z }; G.hud.objective(`Meet <b>Detective Brandt</b> inside <em>${this.u.name}</em>. Walk up to the counter.`); }
  blips() { return [{ x: this.u.door.x, z: this.u.door.z, ch: 'B', c: '#4d8bff', mission: true, edge: true }]; }
  update() {
    const G = this.G, u = this.u; if (this.stage) return;
    if (G.interiors.inside === u && u.I?.service && near(G.playerPos(), u.I.service, 2.6)) {
      this.stage = 1; G.waypoint = null;
      G.director.play([
        ['BRANDT', 'You two clean up nice, for felons. Sit.'],
        ['BRANDT', 'Duarte is in a cell. Her money is not. Somebody is washing it through the corner shops on this side of town.'],
        ['FRIDA', 'And you want us to find out who.'],
        ['BRANDT', 'I want receipts. Real ones. A pawn shop, a laundromat and a jeweler, all banking at the same branch on the same afternoon.'],
        ['RAFA', 'What do we get?'],
        ['BRANDT', 'A head start, the day I stop looking the other way. Pie is on me.'],
      ], { focus: G.playerPos(), radius: 3.2, height: 1.2, onDone: () => this.M.pass(1500, 'A deal with Solana PD') });
    }
  }
}

// ---------------------------------------------------------------- 2. Paper Trail
export class PaperTrail {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.done = new Set(); this.hold = 0;
    const from = def.start; const pickNear = k => G.interiors.units.filter(u => u.kind === k).sort((a, b) => Math.hypot(a.door.x - from.x, a.door.z - from.z) - Math.hypot(b.door.x - from.x, b.door.z - from.z))[0];
    this.shops = ['pawn', 'laundry', 'jewelry'].map(pickNear).filter(Boolean);
    this.safe = G.world.pois.find(p => p.type === 'safe' && /frida/i.test(p.name)) || G.world.pois.find(p => p.type === 'safe');
    this.brief();
  }
  brief() { const G = this.G, left = this.shops.filter(u => !this.done.has(u));
    if (left.length) { G.hud.objective(`Read the receipt books: ${this.shops.map(u => (this.done.has(u) ? '<s>' : '<b>') + u.name + (this.done.has(u) ? '</s>' : '</b>')).join(' · ')}. Stand at each counter and hold <b>E</b>.`); G.waypoint = { x: left[0].door.x, z: left[0].door.z }; }
    else { G.hud.objective(`Bring the receipts to <b>${this.safe.name}</b>.`); G.waypoint = { x: this.safe.pos.x, z: this.safe.pos.z }; } }
  blips() { const b = this.shops.filter(u => !this.done.has(u)).map(u => ({ x: u.door.x, z: u.door.z, ch: 'P', c: '#ffc145', mission: true, edge: true })); if (this.done.size === this.shops.length) b.push({ x: this.safe.pos.x, z: this.safe.pos.z, ch: 'H', c: '#ffc145', mission: true, edge: true }); return b; }
  update(dt) {
    const G = this.G, p = G.playerPos();
    if (this.done.size === this.shops.length) { if (near(p, this.safe.pos, 4)) this.M.pass(3500, 'Followed the money'); return null; }
    const u = G.interiors.inside; if (!u || !this.shops.includes(u) || this.done.has(u) || !u.I?.service) { this.hold = 0; return null; }
    if (!near(p, u.I.service, 1.8)) return null;
    if (G.keys.has('KeyE')) { this.hold += dt; if (this.hold > 2.6) { this.done.add(u); this.hold = 0; G.audio.click(); G.hud.note(`${u.name}: deposit slips photographed.`); if (u.life && !u.life.panic && Math.random() < 0.35) { G.voices?.staff(u, 'greet'); G.hud.note('The clerk saw you. They\'re calling it in.'); G.wanted.crime('trespass', p, { forceReport: true }); } this.brief(); } }
    else this.hold = Math.max(0, this.hold - dt * 2);
    return `<b>${u.name}</b><br>Hold <b>E</b> to flip through the receipt book ${'▮'.repeat(Math.round(this.hold / 2.6 * 10))}${'▯'.repeat(10 - Math.round(this.hold / 2.6 * 10))}`;
  }
}

// ---------------------------------------------------------------- 3. Opening Night
export class OpeningNight {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.u = def.unit; this.stage = 0; this.gang = []; this.run = null;
    if (G.hours > 6 && G.hours < 22.3) { G.hud.fade(true); setTimeout(() => { G.hours = 22.5; G.hud.fade(false); G.hud.note('Later that night.'); }, 600); }
    G.waypoint = { x: this.u.door.x, z: this.u.door.z }; G.hud.objective('Get inside the <b>Galleria</b>. Find <b>Artemisia Vela</b>.');
  }
  blips() { const a = this.art; return a && !a.dead ? [{ x: a.pos.x, z: a.pos.z, ch: '★', c: '#e8c07a', mission: true, edge: true }] : [{ x: this.u.door.x, z: this.u.door.z, ch: '★', c: '#ffc145', mission: true, edge: true }]; }
  spawn() {
    const G = this.G, I = this.u.I, c = I.service;
    this.art = G.spawnFriend('female', 0xe8c07a, c.x, c.z); this.art.yaw = Math.atan2(-I.inward.x, -I.inward.z); this.art.health = 60;
    for (let k = 0; k < 2; k++) { const ch = G.spawnFriend('male', 0x1b1c20, c.x + I.tangent.x * (k ? 2.2 : -2.2) - I.inward.x * 1.2, c.z + I.tangent.z * (k ? 2.2 : -2.2) - I.inward.z * 1.2); ch.attachWeapon('pistol'); ch.health = 100; ch.yaw = this.art.yaw; const g = { ch, alert: false, shootT: 1.5 + Math.random(), gang: true }; this.gang.push(g); G.npcs.gang.push(g); }
  }
  update(dt) {
    const G = this.G, u = this.u, p = G.playerPos();
    if (this.stage === 0 && u.I && G.interiors.open.includes(u)) { this.spawn(); this.stage = 1; G.hud.objective('Walk up to <b>Artemisia</b> at the kiosk.'); }
    const a = this.art; if (!a) return null;
    if (this.stage === 1) {
      a.animate(dt, 0); a.root.position.copy(a.pos); a.root.rotation.y = a.yaw;
      if (a.dead || a.health <= 0) return this.finish(true);
      if (G.weapon !== 'fists' && G.mouse.r && G.interiors.inside === u) this.trigger(false);
      else if (near(p, a.pos, 4)) this.trigger(true);
    }
    if (this.stage === 2) {
      if (a.dead) return this.finish(true);
      if (a.health < 25 && !this.downed) { this.downed = true; a.die(new THREE.Vector3(Math.sin(a.yaw), 0, Math.cos(a.yaw))); return this.finish(false, true); }
      // she runs: out through the doors, then down the street
      const L = G.interiors.life; if (!this.run) { this.run = { ch: a, path: [] }; L.go(u, this.run, { x: u.door.x + u.face.nx * 6 + u.I.tangent.x * 70, z: u.door.z + u.face.nz * 6 + u.I.tangent.z * 70 }, 4.0); }
      const r = this.run; if (r.path.length) { const w = r.path[0], dx = w.x - a.pos.x, dz = w.z - a.pos.z, d = Math.hypot(dx, dz); if (d < 0.2) r.path.shift(); else { const st = Math.min(d, 4.0 * dt); a.pos.x += dx / d * st; a.pos.z += dz / d * st; a.yaw = Math.atan2(dx, dz); } a.animate(dt, 4.0); } else a.animate(dt, 0);
      a.root.position.copy(a.pos); a.root.rotation.y = a.yaw;
      const d = Math.hypot(p.x - a.pos.x, p.z - a.pos.z);
      if (d < 1.8 && !G.inCar()) { if (G.keysOnce.has('KeyE')) return this.finish(false); return `<b>Artemisia Vela</b><br>Press <b>E</b> to tackle her.`; }
      if (!r.path.length && d > 70) return this.M.fail('Artemisia got away.');
    }
    return null;
  }
  trigger(talk) {
    const G = this.G, a = this.art; this.stage = 2; G.hud.objective('Stop <b>Artemisia</b>. Take her alive: tackle her (<b>E</b>) or shoot her legs.');
    const go = () => { for (const g of this.gang) g.alert = true; G.voices?.say(a, 'Security!', { urgent: true }); };
    if (talk) G.director.play([
      ['ARTEMISIA', 'Frida Ortega. I sold your mother\'s building a mural once. Hideous, but it paid.'],
      ['FRIDA', 'You sold it to launder Duarte money.'],
      ['ARTEMISIA', 'Everything in this city is laundered, darling. Even the sunsets.'],
      ['ARTEMISIA', 'Gentlemen? The guests are leaving.'],
    ], { focus: a.pos, radius: 3.5, height: 1.3, onDone: go }); else go();
  }
  finish(killed, wounded) {
    const G = this.G;
    if (killed) { this.M.pass(2000, 'Artemisia Vela is dead. Brandt wanted her talking.'); return null; }
    this.M.pass(wounded ? 5000 : 6500, wounded ? 'Artemisia Vela, wounded and in cuffs' : 'Artemisia Vela, in cuffs');
    return null;
  }
  cleanup() { const G = this.G; for (const g of this.gang) { g.ch.remove(); const i = G.npcs.gang.indexOf(g); if (i >= 0) G.npcs.gang.splice(i, 1); } if (this.art && !this.art.dead) setTimeout(() => this.art.remove(), 8000); }
}
