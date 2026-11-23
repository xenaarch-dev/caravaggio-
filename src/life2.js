// CARAVAGGIO v5.1: the stretch items and v6 roadmap from the v5 spec.
// Skid marks, trunk storage for long guns, Frida + Rafa trust, the Solana Link light rail,
// and ambient street life (rubberneckers filming, people on benches, buskers, street vendors).
import * as THREE from 'three';
import { clamp, lerp, rand, pick, BEACH_X, SEA_X } from './config.js';
import { Character, PED_KINDS } from './characters.js';

const Y = new THREE.Vector3(0, 1, 0), ONE = new THREE.Vector3(1, 1, 1);
const lerpAngle = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
const pedKind = () => PED_KINDS.length ? pick(PED_KINDS) : pick(['civ', 'female']);

// ---------------- skid marks ----------------
class Skids {
  constructor(scene) {
    const g = new THREE.PlaneGeometry(0.24, 0.62); g.rotateX(-Math.PI / 2);
    this.n = 3000; this.i = 0;
    this.mesh = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0x070707, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), this.n); this.mesh.userData.dynamic = true;
    this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.renderOrder = 1; scene.add(this.mesh);
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.p = new THREE.Vector3(); this.last = new WeakMap(); this.tmp = new THREE.Vector3();
  }
  add(x, z, h) {
    this.q.setFromAxisAngle(Y, h); this.m.compose(this.p.set(x, 0.022, z), this.q, ONE);
    this.mesh.setMatrixAt(this.i, this.m); this.i = (this.i + 1) % this.n; this.mesh.count = Math.min(this.n, this.mesh.count + 1); this.mesh.instanceMatrix.needsUpdate = true;
  }
  update(G) {
    const P = G.playerPos();
    for (const v of G.vehicles) {
      if (v.m.boat || !v.wheels?.length || Math.abs(v.pos.x - P.x) > 140 || Math.abs(v.pos.z - P.z) > 140) continue;
      const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
      const lat = Math.abs(v.vel.x * fz - v.vel.y * fx), sp = Math.abs(v.speed);
      const hard = (v.brake > 0.6 && sp > 9) || (v.handbrake && sp > 4) || (lat > 3.4 && sp > 5) || (v.throttle > 0.9 && sp < 6 && sp > 1.5 && v === G.inCar());
      if (!hard) { this.last.delete(v); continue; }
      let L = this.last.get(v); if (!L) { L = []; this.last.set(v, L); }
      v.wheels.forEach((w, k) => {
        if (w.front && !(v.brake > 0.6)) return;
        w.g.getWorldPosition(this.tmp); const prev = L[k];
        if (!prev || Math.hypot(prev.x - this.tmp.x, prev.z - this.tmp.z) > 0.45) { this.add(this.tmp.x, this.tmp.z, prev ? Math.atan2(this.tmp.x - prev.x, this.tmp.z - prev.z) : v.heading); L[k] = { x: this.tmp.x, z: this.tmp.z }; }
      });
      if (v === G.inCar() && (lat > 4 || v.handbrake) && (this.squealT = (this.squealT || 0) - 1 / 60) < 0) { this.squealT = 0.35; G.audio.skid?.(); }
    }
  }
}

// ---------------- trunk storage + brandishing ----------------
class Trunk {
  constructor(G) { this.G = G; G.save.carry = G.save.carry || { smg: true }; this.cd = 0; this.reportCd = 0; }
  update(dt) {
    const G = this.G; this.cd -= dt; this.reportCd -= dt; this.help = null;
    if (G.inCar() || G.riding) return;
    const pc = G.playerChar(), carry = G.save.carry;
    // long gun out on foot: people notice and call it in
    if (G.weapon === 'smg' && G.weaponDrawn?.() && this.reportCd <= 0) {
      for (const p of G.npcs.peds) { if (p.ch.dead) continue; const d = Math.hypot(p.ch.pos.x - pc.pos.x, p.ch.pos.z - pc.pos.z); if (d < 22 && G.world.col.los(p.ch.pos.x, p.ch.pos.z, pc.pos.x, pc.pos.z)) { this.reportCd = 25; p.fleeT = 6; p.threat = { x: pc.pos.x, z: pc.pos.z }; G.wanted.crime('brandish', pc.pos.clone()); G.hud.note('Someone called in a person carrying a rifle in public. Keep long guns in the trunk.'); break; } }
    }
    const v = G.lastCar; if (!v || v.health <= 0 || v.m.boat) return;
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading); const rx = v.pos.x - fx * (v.lenHalf + 0.5), rz = v.pos.z - fz * (v.lenHalf + 0.5);
    if (Math.hypot(pc.pos.x - rx, pc.pos.z - rz) > 1.9) return;
    v.trunk = v.trunk || { smg: false };
    if (carry.smg) this.help = `<b>Trunk</b> · ${v.m.name}<br>Press <b>B</b> to stash the SMG (${G.ammo.smg} rounds)`;
    else if (v.trunk.smg) this.help = `<b>Trunk</b> · ${v.m.name}<br>Press <b>B</b> to take the SMG`;
    else { this.help = `<b>Trunk</b> · empty`; return; }
    if (G.keysOnce.has('KeyB') && this.cd <= 0) {
      this.cd = 0.5; G.audio.click();
      if (carry.smg) { carry.smg = false; v.trunk.smg = true; if (G.weapon === 'smg') G.setWeapon('fists'); G.hud.note('SMG stashed in the trunk.'); }
      else { carry.smg = true; v.trunk.smg = false; G.hud.note('SMG taken. Keep it holstered around people.'); }
      G.persist?.();
    }
  }
}

// ---------------- Frida + Rafa: trust ----------------
const TEXTS = {
  high: ['Proud of us today. Dinner at Bistro Matisse later?', 'Saw a sunset that reminded me of the Keys. Soon.', 'Whatever happens, I have your back.', 'Teo says we are the only crew he trusts. He is right.'],
  mid: ['You good? Check in when you can.', 'Static called. Something about pelicans again.', 'Need a coffee. Café Monet?'],
  low: ['We need to talk about how this is going.', 'You keep making noise. It is going to bury both of us.', 'Not answering your calls tonight.'],
};
class Duo {
  constructor(G) { this.G = G; if (G.save.trust == null) G.save.trust = 55; this.textT = rand(150, 260); this.hangCd = 0; this.help = null; }
  get trust() { return this.G.save.trust; }
  tier() { const t = this.trust; return t >= 75 ? 'Ride or die' : t >= 50 ? 'Solid' : t >= 30 ? 'Strained' : 'Breaking'; }
  names() { const c = this.G.cur; return c === 0 ? ['Frida', 'Rafa'] : ['Rafa', 'Frida']; }
  change(d, why) {
    const G = this.G, before = this.tier(); G.save.trust = clamp(G.save.trust + d, 0, 100); G.persist?.();
    G.hud.note(`${d > 0 ? '❤' : '💔'} Trust ${d > 0 ? '+' : ''}${d} · ${why} (${Math.round(G.save.trust)}/100)`);
    if (this.tier() !== before) G.hud.big(this.tier().toUpperCase(), `Frida and Rafa · trust ${Math.round(G.save.trust)}`);
    this.renderPause();
  }
  partner() { const G = this.G; const o = G.players[1 - G.cur]; return o ? (o.car ? o.car.pos : o.ch.pos) : null; }
  onCrime(type, pos) { const pp = this.partner(); if (type === 'murder' && pp && Math.hypot(pp.x - pos.x, pp.z - pos.z) < 60) this.change(-3, `${this.names()[1]} saw that`); }
  onMission() { this.change(4, 'Job done together'); if (this.trust >= 75) { this.G.cash += 150; this.G.hud.note(`${this.names()[1]} wired you $150. "For the Keys fund."`); } }
  onDown() { this.change(-4, 'They worry when you go down'); }
  renderPause() {
    let el = document.getElementById('trustcard');
    if (!el) { const card = document.querySelector('#pause .card'); if (!card) return; el = document.createElement('div'); el.id = 'trustcard'; el.style.cssText = 'margin:10px 0 4px;font:600 13px Inter;opacity:.9'; card.insertBefore(el, card.querySelector('.grid')); }
    const t = Math.round(this.trust); el.innerHTML = `Frida + Rafa · <b>${this.tier()}</b> <span style="display:inline-block;width:120px;height:6px;background:#0006;border-radius:3px;vertical-align:middle;margin-left:6px"><span style="display:block;width:${t}%;height:100%;background:#ff4f8b;border-radius:3px"></span></span> ${t}`;
  }
  update(dt) {
    const G = this.G; this.hangCd -= dt; this.help = null;
    // texts from the partner, tone set by trust
    if ((this.textT -= dt) < 0) { this.textT = rand(200, 380); const pool = this.trust >= 70 ? TEXTS.high : this.trust >= 40 ? TEXTS.mid : TEXTS.low; G.hud.note(`💬 ${this.names()[1]}: ${pick(pool)}`); G.audio.click(); }
    if (G.inCar() || G.riding) return;
    const pp = this.partner(), pc = G.playerChar(); if (!pp) return;
    const near = Math.hypot(pp.x - pc.pos.x, pp.z - pc.pos.z) < 14; if (!near) return;
    const cafe = G.activities?.places?.find(pl => pl.type === 'eat' && Math.hypot(pl.pos.x - pc.pos.x, pl.pos.z - pc.pos.z) < 6);
    const beach = pc.pos.x > BEACH_X && pc.pos.x < SEA_X && G.hours > 17.3 && G.hours < 19.8;
    const [a, b] = this.names();
    if (cafe) this.help = `<b>${b}</b> is here · Trust ${Math.round(this.trust)}<br>Press <b>7</b> for coffee together at ${cafe.name} ($12)`;
    else if (beach) this.help = `<b>${b}</b> is here · golden hour<br>Press <b>7</b> to watch the sunset together`;
    else this.help = `<b>${b}</b> · ${this.tier()} (${Math.round(this.trust)}/100)`;
    if ((cafe || beach) && G.keysOnce.has('Digit7')) {
      if (this.hangCd > 0) { G.hud.note(`${b}: "Again? Later, I have things to do."`); return; }
      if (cafe && G.cash < 12) { G.hud.note('Not enough cash.'); return; }
      if (cafe) G.cash -= 12;
      this.hangCd = 240; G.hud.fade(true);
      setTimeout(() => { if (beach) G.hours = Math.max(G.hours, 19.4); else G.hours = (G.hours + 0.5) % 24; G.hud.fade(false); this.change(cafe ? 5 : 7, cafe ? `Coffee with ${b}` : `Sunset with ${b}`); G.hud.note(cafe ? `${a} and ${b} talk about the diner, the Keys, and nothing at all.` : `${a} and ${b} watch the sun sink behind the towers.`); }, 900);
    }
  }
}

// ---------------- Solana Link light rail (elevated, along the causeway) ----------------
const RAIL = { x0: 752, x1: 1102, z: -17, y: 6.6 };
class Rail {
  constructor(G) {
    this.G = G; this.s = 0; this.dir = 1; this.state = 'dock'; this.t = 10; this.v = 0;
    this.build(); this.proxy = { kind: 'tram', pos: new THREE.Vector3(RAIL.x0, RAIL.y, RAIL.z), heading: Math.PI / 2, speed: 0, m: { L: 24, name: 'Solana Link' } };
  }
  build() {
    const G = this.G, sc = G.scene; const conc = new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: 0.85 }), steel = new THREE.MeshStandardMaterial({ color: 0x5c636b, metalness: 0.7, roughness: 0.35 });
    const len = RAIL.x1 - RAIL.x0 + 60, cx = (RAIL.x0 + RAIL.x1) / 2;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(len, 0.8, 5.2), conc); deck.position.set(cx, RAIL.y - 0.7, RAIL.z); deck.castShadow = deck.receiveShadow = true; sc.add(deck);
    for (const dz of [-0.72, 0.72]) { const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.14, 0.1), steel); r.position.set(cx, RAIL.y - 0.24, RAIL.z + dz); sc.add(r); }
    const pg = new THREE.CylinderGeometry(0.55, 0.7, 1, 12), cat = new THREE.CylinderGeometry(0.07, 0.07, 1, 6);
    for (let x = RAIL.x0 - 25; x <= RAIL.x1 + 25; x += 24) {
      const h = RAIL.y - 1.1 + 4; const p = new THREE.Mesh(pg, conc); p.scale.y = h; p.position.set(x, RAIL.y - 1.1 - h / 2, RAIL.z); p.castShadow = true; sc.add(p);
      const pole = new THREE.Mesh(cat, steel); pole.scale.y = 5; pole.position.set(x, RAIL.y + 2.2, RAIL.z - 2.3); sc.add(pole);
      const arm = new THREE.Mesh(cat, steel); arm.scale.y = 2.4; arm.rotation.x = Math.PI / 2; arm.position.set(x, RAIL.y + 4.4, RAIL.z - 1.2); sc.add(arm);
    }
    const wire = new THREE.Mesh(new THREE.BoxGeometry(len, 0.03, 0.03), steel); wire.position.set(cx, RAIL.y + 4.3, RAIL.z); sc.add(wire);
    // stations
    this.stations = [];
    for (const [x, name] of [[RAIL.x0, 'Ocean Drive'], [RAIL.x1, 'Palmira Key']]) {
      const g = new THREE.Group(); g.position.set(x, 0, RAIL.z);
      const plat = new THREE.Mesh(new THREE.BoxGeometry(30, 0.5, 3.4), conc); plat.position.set(0, RAIL.y - 0.6, -4.1); plat.receiveShadow = true; g.add(plat);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(30, 0.25, 4.6), new THREE.MeshStandardMaterial({ color: 0x29e7ff, roughness: 0.4 })); roof.position.set(0, RAIL.y + 3.4, -3.6); g.add(roof);
      for (const dx of [-13, 0, 13]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.8, 0.3), steel); c.position.set(dx, RAIL.y + 1.5, -5.4); g.add(c); }
      const tower = new THREE.Mesh(new THREE.BoxGeometry(3.2, RAIL.y + 3.4, 3.2), conc); tower.position.set(16, (RAIL.y + 3.4) / 2, -6); tower.castShadow = true; g.add(tower);
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const c = cv.getContext('2d');
      c.fillStyle = '#111317'; c.fillRect(0, 0, 512, 128); c.fillStyle = '#29e7ff'; c.fillRect(0, 0, 18, 128); c.fillStyle = '#fff'; c.font = '900 46px Inter'; c.fillText('SOLANA LINK', 40, 58); c.font = '700 32px Inter'; c.fillStyle = '#ffc145'; c.fillText(name.toUpperCase(), 40, 104);
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(4, 1), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); sign.position.set(16, 3.2, -7.65); sign.rotation.y = Math.PI; g.add(sign);
      sc.add(g); this.stations.push({ x, name, gx: x + 16, gz: RAIL.z - 9.5 });
    }
    // tram: two articulated cars
    this.tram = new THREE.Group(); const body = new THREE.MeshPhysicalMaterial({ color: 0xf4f4f0, metalness: 0.2, roughness: 0.35, clearcoat: 1 }), stripe = new THREE.MeshStandardMaterial({ color: 0xff4f8b, roughness: 0.4 });
    this.winMat = new THREE.MeshStandardMaterial({ color: 0x0d151c, roughness: 0.05, metalness: 0.6, emissive: 0xfff1d6, emissiveIntensity: 0 });
    for (const off of [-6.1, 6.1]) {
      const car = new THREE.Group(); car.position.x = off;
      const b = new THREE.Mesh(new THREE.BoxGeometry(11.6, 2.9, 2.65), body); b.position.y = 1.75; b.castShadow = true; car.add(b);
      const s2 = new THREE.Mesh(new THREE.BoxGeometry(11.62, 0.28, 2.67), stripe); s2.position.y = 0.75; car.add(s2);
      for (const sz of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(10.6, 1.1, 0.02), this.winMat); w.position.set(0, 2.15, sz * 1.335); car.add(w); }
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.4, 2.3), this.winMat); nose.position.set(Math.sign(off) * 5.81, 2.05, 0); car.add(nose);
      const bogie = new THREE.Mesh(new THREE.BoxGeometry(9, 0.45, 2.1), steel); bogie.position.y = 0.22; car.add(bogie);
      this.tram.add(car);
    }
    const panto = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 0.1), steel); panto.position.set(0, 3.7, 0); panto.rotation.z = 0.5; this.tram.add(panto);
    this.headL = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    for (const sx of [-1, 1]) for (const sz of [-0.9, 0.9]) { const h = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.16), this.headL); h.position.set(sx * 11.95, 0.95, sz); h.rotation.y = sx * Math.PI / 2; this.tram.add(h); }
    this.tram.position.set(RAIL.x0, RAIL.y - 0.2, RAIL.z); sc.add(this.tram);
  }
  update(dt) {
    const G = this.G, D = RAIL.x1 - RAIL.x0;
    if (this.state === 'dock') { this.t -= dt; this.v = 0; if (this.t <= 0) { this.state = 'run'; } }
    else {
      const remain = this.dir > 0 ? D - this.s : this.s, stopDist = this.v * this.v / (2 * 0.9);
      this.v = remain <= stopDist + 0.5 ? Math.max(0.6, this.v - 0.9 * dt) : Math.min(17, this.v + 0.75 * dt);
      this.s = clamp(this.s + this.dir * this.v * dt, 0, D);
      if ((this.dir > 0 && this.s >= D - 0.05) || (this.dir < 0 && this.s <= 0.05)) { this.state = 'dock'; this.t = 12; this.dir *= -1; this.v = 0; G.audio.click(); }
    }
    this.tram.position.x = RAIL.x0 + this.s; this.proxy.pos.set(this.tram.position.x, RAIL.y, RAIL.z); this.proxy.speed = this.v; this.proxy.heading = this.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.winMat.emissiveIntensity = G.night > 0.3 ? 1.2 : 0; this.headL.color.setScalar(G.night > 0.3 ? 3 : 1.2);
    // riding
    this.help = null; const pc = G.playerChar();
    const docked = this.state === 'dock', at = docked ? this.stations[this.s < 1 ? 0 : 1] : null;
    if (G.riding === this.proxy) {
      pc.pos.set(this.proxy.pos.x, 0, this.proxy.pos.z); pc.root.visible = false;
      if (docked && this.t < 11) { this.help = `<b>Solana Link</b> · ${at.name}<br>Press <b>E</b> to get off`; if (G.keysOnce.has('KeyE')) { G.riding = null; pc.pos.set(at.gx, 0, at.gz); pc.root.visible = true; } }
      else this.help = `<b>Solana Link</b> · next: ${this.stations[this.dir > 0 ? 1 : 0].name}`;
      return;
    }
    if (G.riding || G.inCar()) return;
    for (const st of this.stations) {
      if (Math.hypot(pc.pos.x - st.gx, pc.pos.z - st.gz) > 6) continue;
      if (docked && at === st) { this.help = `<b>Solana Link</b> to ${st === this.stations[0] ? 'Palmira Key' : 'Ocean Drive'}<br>Press <b>E</b> to board ($2)`; if (G.keysOnce.has('KeyE')) { if (G.cash >= 2) { G.cash -= 2; G.riding = this.proxy; this.t = Math.max(this.t, 2); G.hud.note('Tapped in. Doors closing.'); } else G.hud.note('You need $2.'); } }
      else this.help = `<b>Solana Link</b> · ${st.name}<br>Next train ${docked ? 'boarding at the other end' : `arriving in ${Math.round(this.eta(st))} s`}`;
      return;
    }
  }
  eta(st) { const target = st === this.stations[0] ? 0 : RAIL.x1 - RAIL.x0; const d = Math.abs(target - this.s); const goingTo = this.dir > 0 ? RAIL.x1 - RAIL.x0 : 0; return goingTo === target ? d / 12 : (Math.abs(goingTo - this.s) + Math.abs(goingTo - target)) / 12 + 12; }
}

// ---------------- ambient street life ----------------
class Ambient {
  constructor(G) { this.G = G; this.sitters = []; this.vendors = []; this.buskers = []; this.spawned = false; this.t = 0; this.events = []; }
  spawn() {
    const G = this.G; this.spawned = true;
    // vendors on Ocean Drive's beach-side sidewalk
    const cartM = new THREE.MeshStandardMaterial({ color: 0xf6f1e6, roughness: 0.6 }), umbM = new THREE.MeshStandardMaterial({ color: 0xff4f8b, roughness: 0.7, side: THREE.DoubleSide }), metal = new THREE.MeshStandardMaterial({ color: 0x8a9096, metalness: 0.7, roughness: 0.3 });
    const VEND = [{ x: 730.5, z: -210, item: 'Cuban coffee', price: 3 }, { x: 730.5, z: 64, item: 'Empanadas', price: 4 }, { x: 730.5, z: 318, item: 'Fresh coconut', price: 5 }];
    for (const v of VEND) {
      const g = new THREE.Group(); g.position.set(v.x, 0, v.z);
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.95, 1.8), cartM); box.position.y = 0.75; box.castShadow = true; g.add(box);
      for (const dz of [-0.75, 0.75]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 14), metal); wh.rotation.x = Math.PI / 2; wh.rotation.z = Math.PI / 2; wh.position.set(0.52, 0.22, dz); g.add(wh); }
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 6), metal); pole.position.set(0, 1.9, 0); g.add(pole);
      const umb = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.5, 10, 1, true), umbM); umb.position.set(0, 3.0, 0); g.add(umb);
      G.scene.add(g);
      const ch = new Character(G.scene, pedKind()); ch.pos.set(v.x + 0.9, 0, v.z); ch.yaw = -Math.PI / 2;
      this.vendors.push({ ...v, ch, g });
    }
    // buskers
    for (const b of [{ x: 728.8, z: -60 }, { x: -270 + 9, z: -180 + 22 }]) {
      const ch = new Character(G.scene, pedKind()); ch.pos.set(b.x, 0, b.z); ch.yaw = b.x > 700 ? -Math.PI / 2 : Math.PI / 2;
      const guitar = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: 0x9a5a2a, roughness: 0.5 });
      const bodyG = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.09, 18), wood); bodyG.rotation.x = Math.PI / 2; guitar.add(bodyG);
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.6, 0.03), new THREE.MeshStandardMaterial({ color: 0x2a1a10 })); neck.position.set(0.28, 0.18, 0); neck.rotation.z = -1.05; guitar.add(neck);
      guitar.position.set(0, 1.05, 0.2); ch.root.add(guitar);
      const caseM = new THREE.Mesh(new THREE.BoxGeometry(1, 0.12, 0.38), new THREE.MeshStandardMaterial({ color: 0x14161a })); caseM.position.set(0, 0.06, 0.8); ch.root.add(caseM);
      this.buskers.push({ ...b, ch, nextNote: 0, step: 0 });
    }
    // people sitting on benches near the player get created on demand in update()
  }
  sitPose(ch) {
    const B = ch.bones; if (!B) return;
    const bend = (n, ax, a) => { const o = B[n]; if (o) o.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(ax, a)); };
    const X = new THREE.Vector3(1, 0, 0);
    bend('LeftUpLeg', X, -1.45); bend('RightUpLeg', X, -1.45); bend('LeftLeg', X, 1.5); bend('RightLeg', X, 1.5);
  }
  onEvent(x, z) { this.events.push({ x, z, t: 9 }); for (const p of this.G.npcs.peds) { if (p.ch.dead) continue; const d = Math.hypot(p.ch.pos.x - x, p.ch.pos.z - z); if (d < 32 && d > 4 && Math.random() < 0.6) { p.rubber = { x, z, t: rand(6, 11) }; } } }
  update(dt) {
    const G = this.G; this.t += dt; this.help = null;
    if (!this.spawned && (G.pedsLoaded >= 6 || this.t > 25)) this.spawn();
    const pc = G.playerChar(), P = G.playerPos();
    // rubberneckers: stop, turn, hold the phone up
    for (const p of G.npcs.peds) {
      if (!p.rubber) continue; p.rubber.t -= dt; if (p.rubber.t <= 0 || p.ch.dead || p.fleeT > 0) { p.rubber = null; continue; }
      p.ai.mode = 'idle'; p.ch.yaw = lerpAngle(p.ch.yaw, Math.atan2(p.rubber.x - p.ch.pos.x, p.rubber.z - p.ch.pos.z), 1 - Math.exp(-5 * dt));
      const B = p.ch.bones; if (B?.RightArm) { B.RightArm.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -1.1)); B.RightForeArm?.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -1.2)); }
    }
    // bench sitters around the player (up to 6), recycled as you move
    const benches = G.world.benches || [];
    for (let i = this.sitters.length - 1; i >= 0; i--) { const s = this.sitters[i]; if (Math.hypot(s.b.x - P.x, s.b.z - P.z) > 120) { s.ch.remove?.() ?? G.scene.remove(s.ch.root); this.sitters.splice(i, 1); } }
    if (this.spawned && this.sitters.length < 6 && Math.random() < dt * 2) {
      const b = benches.find(b => { const d = Math.hypot(b.x - P.x, b.z - P.z); return d > 25 && d < 90 && !this.sitters.some(s => s.b === b) && Math.random() < 0.08; });
      if (b) { const ch = new Character(G.scene, pedKind()); const fx = Math.sin(b.ang), fz = Math.cos(b.ang); ch.yaw = b.ang + Math.PI; ch.pos.set(b.x - fx * 0.08, 0, b.z - fz * 0.08); this.sitters.push({ ch, b, phone: Math.random() < 0.4 }); }
    }
    for (const s of this.sitters) { s.ch.animate(dt, 0); this.sitPose(s.ch); s.ch.root.position.y = -0.42; const fx = Math.sin(s.ch.yaw), fz = Math.cos(s.ch.yaw); s.ch.root.position.x = s.b.x - fx * 0.12; s.ch.root.position.z = s.b.z - fz * 0.12; }
    // vendors
    for (const v of this.vendors) {
      v.ch.animate(dt, 0);
      if (!G.inCar() && Math.hypot(pc.pos.x - v.x, pc.pos.z - v.z) < 2.6) {
        this.help = `<b>Street vendor</b> · ${v.item} $${v.price}<br>Press <b>E</b> to buy`;
        if (G.keysOnce.has('KeyE')) { if (G.cash >= v.price) { G.cash -= v.price; pc.health = Math.min(100, pc.health + 8); G.life?.eat(0.006); G.audio.cash?.(); G.hud.note(`${v.item}. Exactly what you needed.`); } else G.hud.note('Not enough cash.'); }
      }
    }
    // buskers: plucked notes you can hear when close, tip with E
    const ctx = G.audio.ctx;
    for (const b of this.buskers) {
      b.ch.animate(dt, 0); b.ch.root.rotation.z = Math.sin(this.t * 2.1 + b.x) * 0.03;
      const d = Math.hypot(P.x - b.x, P.z - b.z);
      if (ctx && d < 28 && ctx.currentTime > b.nextNote) {
        const scale = [196, 220, 246.9, 293.7, 329.6, 392, 440], f = scale[[0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 3, 4][b.step++ % 12]];
        const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter(); o.type = 'triangle'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = 2200;
        const vol = 0.09 * (1 - d / 28); g.gain.setValueAtTime(vol, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.1);
        o.connect(fl); fl.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 1.2); b.nextNote = ctx.currentTime + (b.step % 4 === 0 ? 0.62 : 0.31);
      }
      if (!G.inCar() && d < 2.6) { this.help = `<b>Street musician</b><br>Press <b>E</b> to tip $5`; if (G.keysOnce.has('KeyE') && G.cash >= 5) { G.cash -= 5; G.hud.note('The guitarist nods and starts your favourite song.'); G.audio.cash?.(); } }
    }
  }
}

export class Life2 {
  constructor(G) { this.G = G; this.skids = new Skids(G.scene); this.trunk = new Trunk(G); this.duo = new Duo(G); this.rail = new Rail(G); this.ambient = new Ambient(G); G.duo = this.duo; this.duo.renderPause(); }
  update(dt) {
    this.skids.update(this.G); this.trunk.update(dt); this.duo.update(dt); this.rail.update(dt); this.ambient.update(dt);
    return this.rail.help || this.trunk.help || this.ambient.help || this.duo.help;
  }
  blips() { return [...this.rail.stations.map(s => ({ x: s.gx, z: s.gz, ch: '🚆', c: '#29e7ff' })), ...this.ambient.vendors.map(v => ({ x: v.x, z: v.z, ch: '☕', c: '#ffc145' }))]; }
}
