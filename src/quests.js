import * as THREE from 'three';
import { roadCoord, rand } from './config.js';
import { ISLANDS } from './terrain.js';
import { makeMarker } from './missions.js';
import { CAST } from './story.js';

CAST.LENA = { name: 'Lena Morisot', color: '#c9a24a' };
CAST.MAMA = CAST.MAMA || { name: 'Mama Ortega', color: '#ff8fb1' };
CAST.NICO = { name: 'Nico Reyes', color: '#5af0ff' };
const P = (x, z) => ({ x, z });

// Side storylines: each mission is a list of data-driven steps.
export function questlines(world) {
  const I = ISLANDS, gal = P(roadCoord(13) + 3, roadCoord(5) + 20), teo = P(1180, 40), trailer = world.trailer, mama = P(roadCoord(6) + 9, roadCoord(10) + 30), nico = P(roadCoord(15) + 9, roadCoord(13) + 30);
  return [
    { id: 'gallery', name: 'The Gallery', giver: 'LENA', ch: 'L', color: '#c9a24a', start: gal, missions: [
      { id: 'g1', title: 'Still Life', intro: [['LENA', 'I am Lena Morisot. Someone stole six canvases from my gallery and stacked them in a container at Little Port.'], ['FRIDA', 'And you want them back without the police asking where you got them.'], ['LENA', 'Exactly. I like you already.']],
        steps: [{ type: 'goto', to: P(-560, -120), r: 30, text: 'Drive to the <em>Little Port</em> container yard.' }, { type: 'fight', at: P(-560, -120), n: 5, text: 'Take out the <b>thieves</b>.' }, { type: 'collect', at: P(-552, -112), text: 'Grab the <b>canvases</b>.' }, { type: 'goto', to: gal, r: 6, text: 'Bring them back to the <em>Morisot Gallery</em>.' }],
        reward: 4000, outro: [['LENA', 'Not a scratch. You have an eye for art and a talent for violence. A rare pairing.']] },
      { id: 'g2', title: 'Night Watch', intro: [['LENA', 'A collector on Palmira Key wants a painting delivered. Discreetly. By sea.'], ['RAFA', 'I know boats.']],
        steps: [{ type: 'collect', at: P(gal.x + 2, gal.z), text: 'Pick up the <b>crated painting</b>.' }, { type: 'getin', boat: true, text: 'Take a <b>boat</b> from Solana Beach.', wp: P(872, 140) }, { type: 'goto', to: P(1400, 0), r: 18, text: 'Sail to the <em>Palmira Key marina</em>.', time: 150 }, { type: 'goto', to: P(1255, 40), r: 8, text: 'Walk the crate to the <em>collector\'s villa</em>.' }],
        reward: 5000, outro: [['LENA', 'The collector says the painting arrived dry. A miracle, by Palmira standards.']] },
      { id: 'g3', title: 'Chiaroscuro', intro: [['LENA', 'Forgers are copying my artists in a shack in the Grassmarsh. Photograph their van for my lawyers, then make it stop.'], ['FRIDA', 'Photo first, chaos second.']],
        steps: [{ type: 'goto', to: P(-700, -420), r: 40, text: 'Find the forgers at the edge of the <em>Grassmarsh</em>.' }, { type: 'photo', at: P(-700, -420), r: 45, text: 'Press <b>K</b> for photo mode and snap the <b>van</b> (left click).' }, { type: 'fight', at: P(-700, -420), n: 6, text: 'Shut the operation down.' }, { type: 'heat', level: 2 }, { type: 'lose', text: '<i>Lose the cops.</i>' }],
        reward: 7000, outro: [['LENA', 'The forgeries are ash and the photos are with my lawyers. You are welcome at every opening I throw.']] },
    ] },
    { id: 'teo', name: "Teo's Boat Runs", giver: 'TEO', ch: 'T', color: '#ffc145', start: teo, missions: [
      { id: 't1', title: 'Bait & Switch', intro: [['TEO', 'Mi hermano. A cooler of "bait" needs to reach the lighthouse on Pelican Isle. Fast. Do not open it.'], ['RAFA', 'It is not bait.'], ['TEO', 'It is a little bit bait.']],
        steps: [{ type: 'collect', at: P(teo.x + 3, teo.z), text: 'Grab Teo\'s <b>cooler</b>.' }, { type: 'getin', boat: true, text: 'Take a <b>boat</b> from the marina.', wp: P(1434, 46) }, { type: 'goto', to: world.lighthouse || P(940, 480), r: 16, text: 'Race to the <em>Pelican Isle lighthouse</em>.', time: 120 }],
        reward: 3000, outro: [['TEO', 'The lighthouse keeper says thank you. He also says never look in the cooler.']] },
      { id: 't2', title: 'Coast Guard', intro: [['TEO', 'A package is waiting at Coconut Key. The Coast Guard is having a busy night, so expect company.']],
        steps: [{ type: 'getin', boat: true, text: 'Get a <b>boat</b>.', wp: P(1463, 46) }, { type: 'goto', to: P(I[3] ? I[3].x - 30 : 1550, I[3] ? I[3].z + 9 : 470), r: 14, text: 'Pick up at the <em>Coconut Key beach bar</em>.' }, { type: 'collect', at: P(I[3] ? I[3].x - 26 : 1554, I[3] ? I[3].z + 12 : 474), text: 'Grab the <b>package</b>.' }, { type: 'heat', level: 2 }, { type: 'lose', text: '<i>Lose the patrol.</i>' }, { type: 'goto', to: P(790, 140), r: 14, text: 'Drop the package at <em>Solana Beach</em>.' }],
        reward: 6000, outro: [['TEO', 'You outran the Coast Guard? Rafa, you are wasted on engines.']] },
      { id: 't3', title: 'Last Run', intro: [['TEO', 'Some cowboys from Star Cay are taxing my runs. Go explain to them that the sea is free.']],
        steps: [{ type: 'getin', boat: true, text: 'Get a <b>boat</b>.', wp: P(1434, -46) }, { type: 'goto', to: P(I[4] ? I[4].x : 1330, I[4] ? I[4].z : -440), r: 40, text: 'Head to <em>Star Cay</em>.' }, { type: 'fight', at: P(I[4] ? I[4].x : 1330, I[4] ? I[4].z : -440), n: 7, text: 'Deal with the <b>cowboys</b>.' }, { type: 'collect', at: P(I[4] ? I[4].x + 6 : 1336, I[4] ? I[4].z : -440), text: 'Take back Teo\'s <b>cash</b>.' }],
        reward: 9000, outro: [['TEO', 'The sea is free again. Drinks are not. You owe me for the boat.']] },
    ] },
    { id: 'mama', name: "Mama's Errands", giver: 'MAMA', ch: '♥', color: '#ff8fb1', start: mama, missions: [
      { id: 'm1', title: 'Market Day', intro: [['MAMA', 'Mija, the market has the good mangoes today. Bring me a crate before the tourists buy them all.'], ['FRIDA', 'One crate of mangoes. On it, Mama.']],
        steps: [{ type: 'goto', to: P(roadCoord(3), roadCoord(12)), r: 16, text: 'Go to the <em>farmers market</em>.' }, { type: 'collect', at: P(roadCoord(3) + 4, roadCoord(12) + 4), text: 'Grab the <b>crate of mangoes</b>.' }, { type: 'goto', to: mama, r: 8, text: 'Bring the crate back to <b>Mama</b>.' }],
        reward: 1500, outro: [['MAMA', 'Perfect. These are the sweet ones. You get the first slice of the tart.']] },
      { id: 'm2', title: 'Lunch Run', intro: [['MAMA', 'Your cousin works a double shift at the hospital again. Take her this lunch. And no speeding, it is soup.']],
        steps: [{ type: 'collect', at: P(mama.x + 2, mama.z), text: 'Pick up the <b>lunch bag</b>.' }, { type: 'goto', to: P(roadCoord(9), roadCoord(4)), r: 16, text: 'Take it to the <em>hospital</em>.' }, { type: 'say', lines: [['FRIDA', 'Special delivery from Mama.'], ['MAMA', '(on the phone) Did she eat it? Put her on. Eat, mija!']] }],
        reward: 1500, outro: [['MAMA', 'She called me. She said it was the best soup in Solana. She is right.']] },
      { id: 'm3', title: 'Sunday Best', intro: [['MAMA', 'I have not had a picture at the beach since your father. Take me to Solana Beach and take a nice one. Make me look young.']],
        steps: [{ type: 'getin', car: true, text: 'Get a <b>car</b>.' }, { type: 'goto', to: P(780, 0), r: 30, text: 'Drive Mama to <em>Solana Beach</em>.' }, { type: 'photo', at: P(790, 0), r: 50, text: 'Press <b>K</b> and take Mama\'s picture with the sea behind her (left click).' }],
        reward: 2000, outro: [['MAMA', 'Look at that. I am framing this one for the diner. Next to the register, where everyone can see.']] },
    ] },
    { id: 'nico', name: "Nico's Night Races", giver: 'NICO', ch: '🏁', color: '#5af0ff', start: nico, missions: [
      { id: 'n1', title: 'Rookie Lap', intro: [['NICO', 'Nico Reyes. I run the street races on the Causeway. You want in, show me you can hit every checkpoint without wrapping your car round a palm tree.']],
        steps: [{ type: 'getin', car: true, text: 'Get a <b>car</b>.' }, { type: 'goto', to: P(roadCoord(15), roadCoord(9)), r: 14, text: 'Checkpoint 1' }, { type: 'goto', to: P(roadCoord(12), roadCoord(6)), r: 14, text: 'Checkpoint 2' }, { type: 'goto', to: P(roadCoord(9), roadCoord(9)), r: 14, text: 'Checkpoint 3' }, { type: 'goto', to: nico, r: 14, text: 'Back to <b>Nico</b>.' }],
        reward: 2500, outro: [['NICO', 'Not bad. You drive like someone who has done this before. Probably at night. Probably in a borrowed car.']] },
      { id: 'n2', title: 'Downtown Sprint', intro: [['NICO', 'Downtown run. Tight corners, buses, tourists. No timer, just style. Make it look good.']],
        steps: [{ type: 'getin', car: true, text: 'Get a <b>car</b>.' }, { type: 'goto', to: P(roadCoord(8), roadCoord(7)), r: 14, text: 'Checkpoint 1' }, { type: 'goto', to: P(roadCoord(5), roadCoord(5)), r: 14, text: 'Checkpoint 2' }, { type: 'goto', to: P(roadCoord(4), roadCoord(10)), r: 14, text: 'Checkpoint 3' }, { type: 'goto', to: P(roadCoord(8), roadCoord(12)), r: 14, text: 'Checkpoint 4' }, { type: 'goto', to: nico, r: 14, text: 'Back to <b>Nico</b>.' }],
        reward: 4000, outro: [['NICO', 'The kids are already posting clips of that. You are famous. Well, your back bumper is.']] },
      { id: 'n3', title: 'Causeway Kings', intro: [['NICO', 'Last one. The big loop, coast to Grassmarsh and back. Win this and your name goes on the wall at the garage.']],
        steps: [{ type: 'getin', car: true, text: 'Get a <b>car</b>.' }, { type: 'goto', to: P(roadCoord(16), roadCoord(3)), r: 16, text: 'Checkpoint 1: <em>Ocean Drive south</em>' }, { type: 'goto', to: P(roadCoord(10), roadCoord(1)), r: 16, text: 'Checkpoint 2' }, { type: 'goto', to: P(roadCoord(2), roadCoord(2)), r: 16, text: 'Checkpoint 3: <em>Grassmarsh edge</em>' }, { type: 'goto', to: P(roadCoord(1), roadCoord(12)), r: 16, text: 'Checkpoint 4' }, { type: 'goto', to: P(roadCoord(9), roadCoord(15)), r: 16, text: 'Checkpoint 5' }, { type: 'goto', to: nico, r: 16, text: 'Finish at <b>Nico</b>.' }],
        reward: 6000, outro: [['NICO', 'Causeway King. I will get the paint. What colour do you want your name in?']] },
    ] },
    { id: 'static2', name: "Static's Signals", giver: 'STATIC', ch: '📡', color: '#b48cff', start: P(trailer.x + 6, trailer.z), missions: [
      { id: 's1', title: 'Pelican Protocol', intro: [['STATIC', 'The pelicans on Solana Beach are filming us. I need photographic evidence. Three locations.'], ['FRIDA', 'Wendell, they are birds.'], ['STATIC', 'That is exactly what they want you to think.']],
        steps: [{ type: 'photo', at: P(790, -200), r: 50, text: 'Photograph the <b>pelicans</b> at south Solana Beach (<b>K</b>).' }, { type: 'photo', at: P(800, 300), r: 50, text: 'Photograph the <b>pelicans</b> at north Solana Beach.' }, { type: 'photo', at: P(1250, 20), r: 70, text: 'Photograph the <b>pelicans</b> over Palmira Key.' }],
        reward: 2500, outro: [['STATIC', 'Look at this one. Look at its eyes. That is a lens, Frida.'], ['FRIDA', 'That is a fish.']] },
      { id: 's2', title: 'Tower Static', intro: [['STATIC', 'Someone is jamming the police band from Downtown. Drive me between the towers so I can triangulate. Speed matters.']],
        steps: [{ type: 'getin', car: true, text: 'Get a <b>car</b>.' }, { type: 'goto', to: P(roadCoord(8), roadCoord(7)), r: 14, text: 'Drive to the <em>Downtown</em> antenna.', time: 70 }, { type: 'goto', to: P(roadCoord(1), roadCoord(10)), r: 14, text: 'Now the <em>Little Port</em> crane.', time: 60 }, { type: 'goto', to: P(roadCoord(15), roadCoord(2)), r: 14, text: 'Now the <em>Ocean Drive</em> rooftops.', time: 70 }],
        reward: 4000, outro: [['STATIC', 'Got it. The jammer is on a yacht registered to Duarte Living. Of course it is.']] },
      { id: 's3', title: 'Dead Air', intro: [['STATIC', 'Men in matching polo shirts were in my trailer. They took my hard drive. Polos, Frida.']],
        steps: [{ type: 'goto', to: P(-760, 120), r: 30, text: 'Track the <b>polo men</b> into the <em>Grassmarsh</em>.' }, { type: 'fight', at: P(-760, 120), n: 6, text: 'Get the drive back.' }, { type: 'collect', at: P(-756, 124), text: 'Grab the <b>hard drive</b>.' }, { type: 'goto', to: P(trailer.x + 4, trailer.z), r: 6, text: 'Return it to <em>Static\'s trailer</em>.' }],
        reward: 6000, outro: [['STATIC', 'Drive is intact. And now I have footage of polo men losing to you. My stream is going to explode.']] },
    ] },
  ];
}

function pickupMesh(scene) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.5), new THREE.MeshStandardMaterial({ color: 0x8a6d4e, roughness: 0.8 })); b.position.y = 0.3; b.castShadow = true; g.add(b); const m = makeMarker(scene, 0xffc145, 0.8, 1.6); g.add(m); scene.add(g); return g; }

export class Quests {
  constructor(G) {
    this.G = G; this.lines = questlines(G.world); this.done = new Set(G.save.quests || []); this.active = null;
    this.markers = this.lines.map(L => { const m = makeMarker(G.scene, new THREE.Color(L.color).getHex(), 1.5, 2.4); m.position.set(L.start.x, 0, L.start.z); return m; });
  }
  next(L) { return L.missions.find(m => !this.done.has(m.id)); }
  blips() {
    if (this.active) { const s = this.step(); const out = []; if (s?.to) out.push({ x: s.to.x, z: s.to.z, ch: '◎', c: this.active.L.color, mission: true, edge: true }); if (s?.at) out.push({ x: s.at.x, z: s.at.z, ch: '◎', c: this.active.L.color, mission: true, edge: true }); for (const g of this.active.gang || []) if (!g.ch.dead) out.push({ x: g.ch.pos.x, z: g.ch.pos.z, dot: true, c: '#ff4040', r: 3 }); return out; }
    return this.lines.filter(L => this.next(L) && this.G.missions.done.has('prologue')).map(L => ({ x: L.start.x, z: L.start.z, ch: L.ch, c: L.color, mission: true }));
  }
  step() { return this.active?.M.steps[this.active.i]; }
  onEvent(type, data) { const s = this.step(); if (!s) return; if (type === 'photo' && s.type === 'photo' && Math.hypot(data.x - s.at.x, data.z - s.at.z) < s.r) this.advance(); }
  start(L, M) { const G = this.G; G.director.play(M.intro, { onDone: () => { this.active = { L, M, i: 0, gang: [] }; G.hud.big(M.title, L.name, L.color, 3); this.enter(); } }); }
  enter() {
    const G = this.G, s = this.step(); if (!s) return this.finish();
    this.clearTemp(); this.active.t = s.time || 0;
    if (s.type === 'collect') { this.active.pick = pickupMesh(G.scene); this.active.pick.position.set(s.at.x, 0, s.at.z); }
    if (s.type === 'goto') { this.active.mk = makeMarker(G.scene, new THREE.Color(this.active.L.color).getHex(), s.r > 12 ? 4 : 2, 3); this.active.mk.position.set(s.to.x, 0, s.to.z); }
    if (s.type === 'fight') this.spawnGang(s);
    if (s.type === 'heat') { G.wanted.crime('copAssault', G.playerPos(), { forceReport: true }); G.wanted.level = Math.max(G.wanted.level, s.level); G.wanted.status = 'seen'; return this.advance(); }
    if (s.type === 'say') { G.director.play(s.lines, { onDone: () => this.advance() }); }
    G.waypoint = s.to || s.at || s.wp || null;
  }
  spawnGang(s) {
    const G = this.G;
    for (let k = 0; k < s.n; k++) { const a = k / s.n * 6.28; const ch = G.spawnFriend('male', [0x2a2a30, 0x5a3a2a, 0x2f4a3a][k % 3], s.at.x + Math.cos(a) * rand(6, 14), s.at.z + Math.sin(a) * rand(6, 14)); ch.attachWeapon(k % 3 ? 'pistol' : 'smg'); ch.health = 100; const g = { ch, alert: false, shootT: 1 + Math.random(), gang: true }; this.active.gang.push(g); G.npcs.gang.push(g); }
  }
  clearTemp() { const G = this.G, a = this.active; if (a.pick) { G.scene.remove(a.pick); a.pick = null; } if (a.mk) { G.scene.remove(a.mk); a.mk = null; } }
  advance() { this.G.audio.click(); this.active.i++; this.enter(); }
  finish() {
    const G = this.G, { L, M } = this.active; this.clearTemp(); this.cleanupGang(); this.active = null; this.done.add(M.id); G.save.quests = [...this.done]; G.persist();
    G.cash += M.reward; G.audio.passed(); G.hud.big('MISSION PASSED', `${M.title} · +$${M.reward.toLocaleString()}`, L.color, 4); G.hud.objective(''); G.waypoint = null;
    if (M.outro) setTimeout(() => { if (!G.director.active) G.director.play(M.outro); }, 4300);
    if (!this.next(L)) setTimeout(() => G.hud.big('STORYLINE COMPLETE', L.name, L.color, 4), 9000);
  }
  fail(why) { if (!this.active) return; const G = this.G; this.clearTemp(); this.cleanupGang(); G.hud.big('MISSION FAILED', why, '#ff4040', 3.5); this.active = null; G.hud.objective(''); G.waypoint = null; }
  cleanupGang() { const G = this.G; for (const g of this.active?.gang || []) { g.ch.remove(); const i = G.npcs.gang.indexOf(g); if (i >= 0) G.npcs.gang.splice(i, 1); } }
  update(dt) {
    const G = this.G, p = G.playerPos();
    this.markers.forEach((m, i) => { const L = this.lines[i]; m.visible = !this.active && !G.missions.active && !!this.next(L) && G.missions.done.has('prologue'); m.userData.mat.uniforms.uT.value = G.t; });
    if (!this.active) {
      if (G.missions.active || !G.missions.done.has('prologue')) return null;
      for (const L of this.lines) { const M = this.next(L); if (!M || Math.hypot(p.x - L.start.x, p.z - L.start.z) > 3) continue; if (G.wanted.level) return `Lose the cops before starting <b>${M.title}</b>.`; if (G.keysOnce.has('KeyE')) { this.start(L, M); return null; } return `<b>${L.name}</b>: ${M.title}<br>Press <b>E</b> to start. (${L.missions.indexOf(M) + 1}/${L.missions.length})`; }
      return null;
    }
    const a = this.active, s = this.step(); if (!s) return null;
    if (a.mk) a.mk.userData.mat.uniforms.uT.value = G.t; if (a.pick) a.pick.rotation.y += dt * 1.5;
    let txt = s.text || '';
    if (s.time && G.diff !== 'relaxed') { a.t -= dt; txt += ` · <em>${Math.max(0, a.t).toFixed(0)}s</em>`; if (a.t <= 0) { this.fail('Too slow.'); return null; } }
    if (s.type === 'goto') { if (Math.hypot(p.x - s.to.x, p.z - s.to.z) < s.r) this.advance(); }
    else if (s.type === 'collect') { if (!G.inCar() && Math.hypot(p.x - s.at.x, p.z - s.at.z) < 1.8) { G.audio.cash(); this.advance(); } }
    else if (s.type === 'getin') { const v = G.inCar(); if (v && (s.boat ? v.m.boat : s.car ? !v.m.boat : true)) this.advance(); }
    else if (s.type === 'lose') { if (G.wanted.level === 0) this.advance(); }
    else if (s.type === 'fight') { this.gangAI(dt); const left = a.gang.filter(g => !g.ch.dead).length; txt += ` · <b>${left}</b> left`; if (!left) this.advance(); }
    if (s.type !== 'fight') this.gangAI(dt);
    if (a && this.active) G.hud.objective(txt);
    return null;
  }
  gangAI(dt) {
    const G = this.G, p = G.playerPos(), pc = G.playerChar();
    for (const g of this.active?.gang || []) {
      const ch = g.ch; if (ch.dead) { ch.updateDeath(dt); continue; }
      const dx = p.x - ch.pos.x, dz = p.z - ch.pos.z, d = Math.hypot(dx, dz); const los = d < 70 && G.world.col.los(ch.pos.x, ch.pos.z, p.x, p.z, 2);
      if (!g.alert && (d < 45 || (G.lastShot && G.t - G.lastShot.t < 1 && d < 90))) g.alert = true;
      let mv = 0;
      if (g.alert && !pc.dead) {
        ch.yaw = Math.atan2(dx, dz);
        if (d > 13 || !los) { mv = 4.4; ch.pos.x += Math.sin(ch.yaw) * mv * dt; ch.pos.z += Math.cos(ch.yaw) * mv * dt; G.world.col.circle(ch.pos, ch.r); ch.aimDir = null; }
        else { ch.aimDir = new THREE.Vector3(dx, -0.3, dz).normalize(); g.shootT -= dt; if (g.shootT <= 0) { g.shootT = 0.8 + Math.random(); const hand = new THREE.Vector3(); (ch.bones.RightHand || ch.root).getWorldPosition(hand); const hit = Math.random() < Math.max(0.1, 0.45 - d / 60) * (G.inCar() ? 0.5 : 1); if (hit) G.damagePlayer(5 + Math.random() * 5, ch.pos); G.fx.tracer(hand, new THREE.Vector3(p.x + (hit ? 0 : rand(-2, 2)), 1.2, p.z + (hit ? 0 : rand(-2, 2)))); G.audio.gunshot(G.distToCam(ch.pos)); } }
      }
      ch.animate(dt, mv);
    }
  }
}
