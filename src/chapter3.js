// Chapter 3: Low Tide. Artemisia gave up a name: Ines Duarte, Marisol's little sister and the family accountant.
// Every washed dollar in Solana is in one safe in a boathouse on Star Cay, and at low tide, before dawn, it leaves
// on her yacht. Frida, Rafa and whoever they have made friends with go and take it. Then they go home.
//
// Also here: the main story tracker (HUD line, phone Story app data) and the end credits.
import * as THREE from 'three';
import { ISLANDS } from './terrain.js';
import { PED_KINDS, realKind } from './characters.js';
// a real-looking person for a named role: first loaded ped of that gender, skipping ones already used
function pedFor(g, n = 0, fallback = g === 'f' ? 'female' : 'male') { const L = (window.__PED_LIST || []).filter(p => p.g === g && PED_KINDS.includes(p.id)); return L.length ? L[n % L.length].id : realKind(fallback, g); }

const near = (a, b, r) => Math.hypot(a.x - b.x, a.z - b.z) < r;
export const MAIN_STORY = [
  { id: 'prologue', ch: 1, title: 'Prologue' }, { id: 'hot', ch: 1, title: 'Hot Merchandise' }, { id: 'late', ch: 1, title: 'Late Shift' },
  { id: 'golden', ch: 1, title: 'Golden Hour' }, { id: 'static', ch: 1, title: 'Static on the Line' }, { id: 'van', ch: 1, title: 'Mutual Interest' },
  { id: 'dorado', ch: 1, title: 'Isla Dorado' }, { id: 'coralway', ch: 2, title: "Coffee at Hopper's" }, { id: 'receipts', ch: 2, title: 'Paper Trail' },
  { id: 'galleria', ch: 2, title: 'Opening Night' }, { id: 'lowtide', ch: 3, title: 'Low Tide' }, { id: 'homecoming', ch: 3, title: 'Coral Way' },
  { id: 'reopening', ch: 4, title: 'Grand Reopening' }, { id: 'uninvited', ch: 4, title: 'Uninvited' }, { id: 'motors', ch: 4, title: 'Quintero Motors' }, { id: 'charters', ch: 4, title: 'Charter Season' }, { id: 'wordofmouth', ch: 4, title: 'Word of Mouth' },
  { id: 'velvet', ch: 5, title: 'Club Velvet' },
];
export const CHAPTERS = { 1: 'The Coral Way Job', 2: 'The Painted Ledger', 3: 'Low Tide', 4: 'Open for Business', 5: 'Kingpin' };

export function chapter3Defs(G) {
  const safe = G.world.pois.find(p => p.name === "Frida's Place");
  const diner = G.interiors?.units.find(u => u.name === "Hopper's Diner") || G.interiors?.units.find(u => u.kind === 'eatery');
  return [
    { id: 'lowtide', title: 'Low Tide', who: -1, ch: '★', start: { x: safe.pos.x + 2, z: safe.pos.z + 6 }, needs: ['galleria'], blurb: 'Ines Duarte moves the family money off Star Cay at low tide. Bring the crew. Bring your friends.',
      intro: [
        ['FRIDA', 'Everybody sit. Static, the floor is yours.'],
        ['STATIC', 'Ines Duarte. Marisol\'s little sister. Did the books for the whole family, never once got her name in a paper.'],
        ['STATIC', 'Every dollar Artemisia washed sits in one safe, in a boathouse on Star Cay. At low tide, before dawn, it leaves on her yacht.'],
        ['TEO', 'I run boats past Star Cay every week. Eight guards, maybe ten. They change shifts at three.'],
        ['BRANDT', 'I did not hear any of this. But if a safe full of evidence ended up on my desk, I would not ask how.'],
        ['RAFA', 'So we do it together. All of us. Anyone who owes us a favour, now is the night.'],
        ['STATIC', 'When you land I cut their radios. Two minutes, then they reboot. Make them count.'],
        ['FRIDA', 'Phones out. Call whoever has our back.'],
      ],
      outro: [
        ['INES', 'You think this ends with me? My sister will be out in a year.'],
        ['BRANDT', 'Not with this in evidence. Ines Duarte, you are under arrest.'],
        ['TEO', 'Boat is running, mi hermano. The Coast Guard is coming and I am not explaining you to them.'],
        ['FRIDA', 'Go. Lose them. Then meet me on Coral Way.'],
      ] },
    { id: 'homecoming', title: 'Coral Way', who: -1, ch: '♥', start: diner ? { x: diner.door.x + diner.face.nx * 3, z: diner.door.z + diner.face.nz * 3 } : { x: safe.pos.x, z: safe.pos.z }, needs: ['lowtide'], blurb: 'The diner on Coral Way. It was always about the diner.', unit: diner,
      outro: null },
  ];
}

// ---------------------------------------------------------------- set dressing on Star Cay (built once)
function buildStarCay(G) {
  if (G.world._starCay) return G.world._starCay;
  const I = ISLANDS[4], scene = G.scene, col = G.world.col;
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a6a48, roughness: 0.9 }), white = new THREE.MeshStandardMaterial({ color: 0xf2efe8, roughness: 0.4 }), dark = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, metalness: 0.4 });
  // boathouse: three walls and a roof, open to the north path
  const bx = I.x + 18, bz = I.z + 14, W = 12, D = 9, H = 4.6;
  const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
  box(W, H, 0.4, wood, bx, H / 2, bz + D / 2); box(0.4, H, D, wood, bx - W / 2, H / 2, bz); box(0.4, H, D, wood, bx + W / 2, H / 2, bz);
  box(W + 1, 0.3, D + 1, dark, bx, H + 0.15, bz);
  col.add(bx - W / 2 - 0.2, bz + D / 2 - 0.2, bx + W / 2 + 0.2, bz + D / 2 + 0.2, H, 'starcay'); col.add(bx - W / 2 - 0.2, bz - D / 2, bx - W / 2 + 0.2, bz + D / 2, H, 'starcay'); col.add(bx + W / 2 - 0.2, bz - D / 2, bx + W / 2 + 0.2, bz + D / 2, H, 'starcay');
  // the safe against the back wall, a lamp, crates
  const safe = box(1.2, 1.5, 0.9, dark, bx, 0.75, bz + D / 2 - 0.8); const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 16), new THREE.MeshStandardMaterial({ color: 0xc9b37a, metalness: 0.9, roughness: 0.3 })); dial.rotation.x = Math.PI / 2; dial.position.set(bx, 0.95, bz + D / 2 - 1.27); g.add(dial);
  for (const [dx, dz] of [[-4, 2], [-4.2, 0.6], [4, 2.4], [3.6, 1]]) box(1.1, 1.1, 1.1, wood, bx + dx, 0.55, bz + dz);
  const lamp = new THREE.PointLight(0xffc27a, 18, 16, 2); lamp.position.set(bx, H - 0.6, bz); g.add(lamp);
  // dock and the yacht La Marea, moored off the south shore
  const dz0 = I.z + I.rz - 6; box(4, 0.3, 26, wood, I.x - 10, 0.05, dz0 + 13);
  const yacht = new THREE.Group(); const hull = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 2.2, 26, 12, 1, false), white); hull.rotation.x = Math.PI / 2; hull.scale.set(1, 1, 0.55); hull.position.y = 0.6; yacht.add(hull);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.2, 10), white); cabin.position.set(0, 2.4, -2); yacht.add(cabin);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.9, 8), new THREE.MeshStandardMaterial({ color: 0x1a2a3a, metalness: 0.8, roughness: 0.1, emissive: 0x3a5a7a, emissiveIntensity: 0.3 })); glass.position.set(0, 2.6, -2); yacht.add(glass);
  const fly = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.2, 5), white); fly.position.set(0, 4.1, -1); yacht.add(fly);
  yacht.position.set(I.x - 4, -0.3, dz0 + 18); g.add(yacht);
  scene.add(g);
  return (G.world._starCay = { g, safe: { x: bx, z: bz + D / 2 - 1.8 }, boathouse: { x: bx, z: bz }, landing: { x: I.x - 10, z: dz0 + 2 }, yacht: yacht.position, center: { x: I.x, z: I.z } });
}

// ---------------------------------------------------------------- guards that fight the whole crew, not just you
export function guardAI(G, guards, dt, sightR) {
  const pc = G.playerChar(), p = G.playerPos(), crew = [{ ch: pc, me: true }, ...(G.social?.companions || []).filter(c => !c.ch.dead && c.ch.root.visible).map(c => ({ ch: c.ch, comp: c }))];
  for (const g of guards) {
    const ch = g.ch; if (ch.dead) { ch.updateDeath(dt); continue; }
    if (ch.health <= 0) { ch.die(new THREE.Vector3(0, 0, 1)); continue; }
    let tgt = null, td = 1e9; for (const c of crew) { const d = Math.hypot(c.ch.pos.x - ch.pos.x, c.ch.pos.z - ch.pos.z); if (d < td) { td = d; tgt = c; } }
    const tp = tgt.me ? p : tgt.ch.pos; const dx = tp.x - ch.pos.x, dz = tp.z - ch.pos.z, d = Math.hypot(dx, dz);
    const los = d < 60 && G.world.col.los(ch.pos.x, ch.pos.z, tp.x, tp.z, 2);
    if (!g.alert && ((d < sightR && los) || (G.lastShot && G.t - G.lastShot.t < 1 && Math.hypot(G.lastShot.x - ch.pos.x, G.lastShot.z - ch.pos.z) < sightR * 1.6))) g.alert = true;
    let mv = 0;
    if (g.alert && !pc.dead) {
      ch.yaw = Math.atan2(dx, dz);
      if (d > 13 || !los) { mv = 4.2; ch.pos.x += Math.sin(ch.yaw) * mv * dt; ch.pos.z += Math.cos(ch.yaw) * mv * dt; G.world.col.circle(ch.pos, ch.r); ch.aimDir = null; }
      else {
        ch.aimDir = new THREE.Vector3(dx, -0.3, dz).normalize(); g.shootT -= dt;
        if (g.shootT <= 0) {
          g.shootT = 0.8 + Math.random() * 1.0; const hand = new THREE.Vector3(); (ch.bones.RightHand || ch.root).getWorldPosition(hand);
          const acc = Math.max(0.1, 0.45 - d / 60) * (G.inCar() ? 0.5 : 1);
          const hit = Math.random() < acc; const to = new THREE.Vector3(tp.x, 1.2, tp.z); if (!hit) to.add(new THREE.Vector3(Math.random() * 2 - 1, Math.random(), Math.random() * 2 - 1));
          G.fx.tracer(hand, to); G.audio.gunshot(Math.hypot(ch.pos.x - p.x, ch.pos.z - p.z));
          if (hit) { if (tgt.me) G.damagePlayer(5 + Math.random() * 5, ch.pos); else { const dmg = G.diff === 'relaxed' ? 4 : 8; if (tgt.comp?.partner && !tgt.comp.copy) tgt.ch.health = Math.max(20, tgt.ch.health - dmg); else { tgt.ch.health -= dmg; if (tgt.ch.health <= 0) tgt.ch.die(to.clone().sub(hand).normalize()); } } }
        }
      }
    } else ch.yaw += dt * 0.2 * Math.sin(G.t * 0.3 + ch.pos.x);
    ch.animate(dt, mv);
  }
}

// ---------------------------------------------------------------- Low Tide
export class LowTide {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.stage = 0; this.guards = []; this.crack = 0; this.jamT = 0; this.wave = false;
    this.site = buildStarCay(G);
    if (G.hours > 5 && G.hours < 23) { G.hud.fade(true); setTimeout(() => { G.hours = 2.4; G.hud.fade(false); G.hud.note('2:24 a.m. Low tide at 4.'); }, 600); }
    G.social?.callPartner(true);
    G.waypoint = { ...G.world.marina };
    G.hud.objective('Your partner is with you. <b>Optional:</b> open the phone (<b>P</b>) → <b>Contacts</b> and call friends for backup.<br>Then take a <b>speedboat</b> from the <em>Palmira Key marina</em>.');
  }
  blips() {
    const s = this.site;
    if (this.stage === 0) return [{ x: G_.marina(this.G).x, z: G_.marina(this.G).z, ch: '⚓', c: '#ffc145', mission: true, edge: true }];
    if (this.stage <= 3) return [{ x: s.safe.x, z: s.safe.z, ch: '★', c: '#ffc145', mission: true, edge: true }, ...this.guards.filter(g => !g.ch.dead).map(g => ({ x: g.ch.pos.x, z: g.ch.pos.z, dot: true, c: g.alert ? '#ff4040' : '#ff9a9a', r: 3 }))];
    return [];
  }
  spawn() {
    const G = this.G, c = this.site.center, b = this.site.boathouse;
    const spots = [[-40, -20], [-20, -30], [10, -34], [36, -18], [44, 8], [-44, 10], [-24, 22], [6, 30], [26, 2], [-6, -8]];
    for (const [dx, dz] of spots) { const ch = G.spawnFriend('male', 0x15171c, c.x + dx, c.z + dz); ch.attachWeapon(Math.random() < 0.5 ? 'smg' : 'pistol'); ch.health = 100; ch.yaw = Math.random() * 6.28; const g = { ch, alert: false, shootT: 1 + Math.random(), gang: true }; this.guards.push(g); G.npcs.gang.push(g); }
    this.ines = G.spawnFriend(pedFor('f', 6), 0xffffff, b.x + 2.5, b.z + 1.5); this.ines.yaw = Math.PI; this.ines.health = 1000;
  }
  reinforce() {
    const G = this.G, L = this.site.landing; G.hud.note('Static: "Boat coming in from the west. Three more."');
    for (let k = 0; k < 3; k++) { const ch = G.spawnFriend('male', 0x15171c, L.x - 30 + k * 3, L.z - 6); ch.attachWeapon('smg'); ch.health = 100; const g = { ch, alert: true, shootT: 2 + k, gang: true }; this.guards.push(g); G.npcs.gang.push(g); }
  }
  update(dt) {
    const G = this.G, p = G.playerPos(), s = this.site;
    if (this.stage === 0 && G.inCar()?.m.boat) { this.stage = 1; G.waypoint = { ...s.landing }; G.hud.objective('Cross to <em>Star Cay</em>. Land by the dock, south side.'); }
    if (this.stage <= 1 && near(p, s.center, 160)) {
      if (!this.guards.length) this.spawn();
      if (near(p, s.center, 120)) { this.stage = 2; this.jamT = G.diff === 'relaxed' ? 240 : 120; G.waypoint = { ...s.safe }; G.hud.note(G.diff === 'relaxed' ? 'Static: "Radios are down. Four minutes. Take your time."' : 'Static: "Radios are down. Two minutes. Go."'); }
    }
    if (this.ines && !this.ines.dead) { this.ines.animate(dt, 0); }
    if (this.stage >= 2 && this.stage <= 3) {
      this.jamT = Math.max(0, this.jamT - dt);
      if (this.jamT === 0 && !this.jamOver) { this.jamOver = true; for (const g of this.guards) g.alert = true; G.hud.note('Static: "They rebooted. Everyone knows you are there."'); }
      guardAI(G, this.guards, dt, this.jamT > 0 ? 18 : 40);
      const mm = Math.floor(this.jamT / 60), ss = String(Math.floor(this.jamT % 60)).padStart(2, '0');
      const left = this.guards.filter(g => !g.ch.dead).length;
      if (this.stage === 2) G.hud.objective(`Reach the <b>safe</b> in the boathouse. ${this.jamT > 0 ? `Radios jammed: <b>${mm}:${ss}</b>` : '<span style="color:#ff6060">Radios back up</span>'} · Guards left: ${left}`);
      const atSafe = !G.inCar() && near(p, s.safe, 1.8); if (!atSafe && this.stage === 3) this.stage = 2;
      if (atSafe) {
        this.stage = 3;
        const need = G.diff === 'relaxed' ? 4 : 7;
        if (G.keys.has('KeyE')) { this.crack += dt; if (!this.wave && this.crack > need * 0.3) { this.wave = true; this.reinforce(); } }
        const pct = Math.min(100, Math.round(this.crack / need * 100));
        G.hud.objective(`Cracking the safe: <b>${pct}%</b> ${'▮'.repeat(Math.round(pct / 10))}${'▯'.repeat(10 - Math.round(pct / 10))}<br>Your crew is covering you. Progress is kept if you stop.`);
        if (this.crack >= need) return this.opened();
        return 'Hold <b>E</b> to crack the safe.';
      }
    }
    if (this.stage === 4 && G.wanted.level === 0) { this.M.pass(40000, 'The Duarte money is gone'); }
    return null;
  }
  opened() {
    const G = this.G; this.stage = 4; G.audio.cash(); G.cash += 60000; G.hud.note('$60,000 and three ledgers. The rest goes to Brandt.');
    for (const g of this.guards) if (!g.ch.dead) { g.alert = false; g.ch.aimDir = null; }
    G.director.play([
      ['INES', 'Do you know how many years it took to build that?'],
      ['FRIDA', 'About as long as it took you to take my mother\'s diner.'],
      ['RAFA', 'Static, tell Brandt to bring a big desk.'],
    ], { focus: this.ines ? this.ines.pos : G.playerPos(), onDone: () => {
      G.wanted.crime('copAssault', G.playerPos(), { forceReport: true, weapon: true }); G.wanted.level = 3; G.wanted.status = 'seen';
      G.hud.objective('<i>Get off Star Cay and lose the cops.</i> Your crew will meet you on Coral Way.'); G.waypoint = null;
      for (const c of [...(G.social?.companions || [])]) G.social.dismiss(c);
    } });
  }
  cleanup() { const G = this.G; for (const g of this.guards) { g.ch.remove(); const i = G.npcs.gang.indexOf(g); if (i >= 0) G.npcs.gang.splice(i, 1); } this.guards = []; if (this.ines) { this.ines.remove(); this.ines = null; } }
}
const G_ = { marina: G => G.world.marina };

// ---------------------------------------------------------------- Coral Way: the ending
export class Homecoming {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.u = def.unit; this.stage = 0; this.crew = [];
    G.hud.fade(true); setTimeout(() => { G.hours = 9.2; G.hud.fade(false); G.hud.big('THREE WEEKS LATER', 'Coral Way, Solana City', '#ffc145', 4); }, 700);
    G.waypoint = { x: this.u.door.x, z: this.u.door.z }; G.hud.objective('Walk into the diner on <em>Coral Way</em>.');
  }
  blips() { return [{ x: this.u.door.x, z: this.u.door.z, ch: '♥', c: '#ff4f8b', mission: true, edge: true }]; }
  update(dt) {
    const G = this.G, u = this.u;
    for (const c of this.crew) { const pc = G.playerChar(); c.yaw = Math.atan2(pc.pos.x - c.pos.x, pc.pos.z - c.pos.z); c.animate(dt, 0); }
    if (this.stage === 0 && G.interiors.inside === u && u.I) {
      this.stage = 1; G.waypoint = null;
      const I = u.I, c = I.service, cast = [[pedFor('m', 2), 0xffffff], [pedFor('m', 5), 0xffffff], [pedFor('f', 3), 0xffffff]];
      const friends = (G.save.contacts || []).filter(k => k.opinion >= 60).slice(0, 4);
      const all = [...cast.map(([k, t]) => ({ kind: k, tint: t })), ...friends];
      all.forEach((f, k) => { const off = (k - (all.length - 1) / 2) * 1.1; const ch = G.spawnFriend(f.kind || 'male', f.tint ?? 0xffffff, c.x + I.tangent.x * off - I.inward.x * 1.6, c.z + I.tangent.z * off - I.inward.z * 1.6); this.crew.push(ch); });
      const names = friends.map(f => f.name.split(' ')[0]);
      const lines = [
        ['FRIDA', 'Mama used to stand right here. Same counter. Same terrible coffee machine.'],
        ['TEO', 'The coffee is still terrible. I love it.'],
        ['BRANDT', 'Ines took a deal. Marisol lost hers. The city is auctioning everything the Duartes stole.'],
        ['STATIC', 'Including one diner on Coral Way. Somebody bid cash. Very clean cash, I am told.'],
        ['RAFA', 'Somebody with a lot of friends.'],
      ];
      if (names.length) lines.push(['FRIDA', `${names.join(', ')}. You came when we called. You eat free here. Forever.`]);
      lines.push(['FRIDA', 'Welcome home, everybody.']);
      G.director.play(lines, { focus: { x: c.x - I.inward.x * 1.6, z: c.z - I.inward.z * 1.6 }, radius: 4.5, height: 1.4, onDone: () => { credits(G, friends); this.M.pass(25000, 'Coral Way is home'); } });
    }
    return null;
  }
  cleanup() { const crew = this.crew; setTimeout(() => crew.forEach(c => c.remove()), 120000); }
}

// ---------------------------------------------------------------- end credits
export function credits(G, friends = []) {
  const d = document.createElement('div'); d.id = 'credits';
  d.style.cssText = 'position:fixed;inset:0;background:linear-gradient(#000d,#000e);color:#f4efe6;z-index:60;overflow:hidden;font:500 18px/1.8 Inter,Arial,sans-serif;text-align:center;cursor:pointer';
  const sec = (h, rows) => `<div style="margin:48px 0"><div style="color:#ffc145;letter-spacing:4px;font-size:13px">${h}</div>${rows.map(r => `<div>${r}</div>`).join('')}</div>`;
  const esc = s => String(s).replace(/[<>&"']/g, '');
  d.innerHTML = `<div id="roll" style="position:absolute;left:0;right:0;top:100%;animation:roll 48s linear forwards">
    <div style="font:900 64px/1 Inter,Arial;letter-spacing:10px;color:#ff4f8b">CARAVAGGIO</div><div style="opacity:.7">Solana City</div>
    ${sec('STARRING', ['Frida Ortega', 'Rafa Quintero'])}
    ${sec('WITH', ['Teo Varga', 'Wendell "Static" Pike', 'Det. Ana Brandt', 'Artemisia Vela', 'Marisol Duarte', 'Ines Duarte'])}
    ${friends.length ? sec('AND THE FRIENDS WHO HAD YOUR BACK', friends.map(f => `${esc(f.name)} <span style="opacity:.6">· ${esc(f.trait)}</span>`)) : sec('AND', ['Every stranger on Ocean Drive. Go say hi (press G).'])}
    ${sec('THE CITY', ['1,026 buildings you can walk into', 'Everyone has a name, a mood and an opinion of you'])}
    ${sec('', ['Thank you for playing.', '<span style="opacity:.6">Solana is yours. Free roam continues.</span>'])}
  </div><style>@keyframes roll{to{transform:translateY(-100%) translateY(-100vh)}}</style>`;
  const close = () => { d.remove(); G.lockPointer?.(); };
  d.onclick = close; setTimeout(close, 50000);
  document.body.appendChild(d); G.unlockPointer?.();
}

// ---------------------------------------------------------------- main story tracker
export class StoryTracker {
  constructor(G) { this.G = G; this.el = document.createElement('div'); this.el.id = 'storyline'; this.el.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);font:600 12px/1.3 Inter,Arial,sans-serif;letter-spacing:1px;color:#ffe2a0;background:rgba(10,12,16,.55);padding:6px 12px;border-radius:999px;pointer-events:none;z-index:9;white-space:nowrap'; document.body.appendChild(this.el); this.t = 0; }
  next() { const M = this.G.missions; for (const s of MAIN_STORY) if (!M.done.has(s.id)) { const d = M.defs.find(x => x.id === s.id); return { ...s, def: d, ready: s.id === 'prologue' || (d && M.available(d)) }; } return null; }
  progress() { const M = this.G.missions; const n = MAIN_STORY.filter(s => M.done.has(s.id)).length; return { n, of: MAIN_STORY.length, pct: Math.round(n / MAIN_STORY.length * 100) }; }
  update(dt) {
    this.t -= dt; if (this.t > 0) return; this.t = 0.5;
    const G = this.G, show = G.state === 'play' && !G.missions.active && !G.director.active && G.missions.done.has('prologue');
    const nx = show ? this.next() : null;
    if (!nx) { this.el.style.display = 'none'; return; }
    const pr = this.progress();
    let where = '';
    if (nx.ready && nx.def) { const p = G.playerPos(), d = Math.hypot(nx.def.start.x - p.x, nx.def.start.z - p.z); where = ` · ${d > 1000 ? (d / 1000).toFixed(1) + ' km' : Math.round(d) + ' m'} · gold marker`; }
    else if (nx.def) { const need = (nx.def.needs || []).filter(n => !G.missions.done.has(n)).map(n => MAIN_STORY.find(s => s.id === n)?.title || n); where = need.length ? ` · first: ${need.join(', ')}` : ''; }
    this.el.innerHTML = `★ MAIN STORY ${pr.pct}% · Ch.${nx.ch} ${CHAPTERS[nx.ch]} · <b style="color:#fff">${nx.title}</b>${where}`;
    this.el.style.display = 'block';
  }
}
