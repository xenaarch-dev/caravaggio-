import * as THREE from 'three';
import { roadCoord, rand, pick, clamp, LANE } from './config.js';
import { Vehicle } from './vehicles.js';
import { crossStreet } from './hud.js';
import { DV } from './npc.js';
import { chapter2Defs, CoralWay, PaperTrail, OpeningNight } from './chapter2.js';
import { chapter3Defs, LowTide, Homecoming } from './chapter3.js';
import { chapter4Defs, GrandReopening, Uninvited, QuinteroMotors, CharterSeason, WordOfMouth } from './chapter4.js';
import { chapter5Defs, ClubVelvet } from './chapter5.js';

export function makeMarker(scene, color, r = 2.2, h = 3.2) {
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
    uniforms: { uC: { value: new THREE.Color(color) }, uT: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform vec3 uC; uniform float uT; varying vec2 vUv; void main(){ float a=pow(1.-vUv.y,2.)*(0.26+0.08*sin(uT*3.+vUv.y*8.)); gl_FragColor=vec4(uC,a); }'
  });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 32, 1, true), mat); m.position.y = h / 2; m.renderOrder = 5;
  const g = new THREE.Group(); g.add(m);
  const ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.85, r, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, side: THREE.DoubleSide, toneMapped: false, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; g.add(ring);
  scene.add(g); g.userData.mat = mat; g.userData.r = r;
  return g;
}
function pickup(scene) {
  const g = new THREE.Group();
  const bag = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.6, 4, 8), new THREE.MeshStandardMaterial({ color: 0x1b1d22, roughness: 0.8 })); bag.rotation.z = Math.PI / 2; bag.position.y = 0.45; bag.castShadow = true; g.add(bag);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 6, 16, Math.PI), new THREE.MeshStandardMaterial({ color: 0x0a0a0a })); strap.position.y = 0.7; g.add(strap);
  const glow = makeMarker(scene, 0x3dff9e, 0.9, 1.6); g.add(glow); scene.add(g); return g;
}

const near = (a, b, r) => Math.hypot(a.x - b.x, a.z - b.z) < r;

export class Missions {
  constructor(G) {
    this.G = G; this.active = null; this.done = new Set(G.save.done || []);
    const ox = roadCoord(16);
    this.defs = [
      { id: 'hot', title: 'Hot Merchandise', who: 0, ch: 'R', start: { x: roadCoord(12) - 3, z: roadCoord(9) + 34 }, needs: ['prologue'], blurb: 'A buyer at the docks wants something fast and pink.',
        intro: [['TEO', 'Rafa, mi hermano. A buyer at the Docks wants a Mako GT. Pink. Do not ask me why.'], ['RAFA', 'There is one parked on Coral Way. The owner posts it on Glimpse every morning.'], ['TEO', 'Then go, before the tracker learns your name.']],
        outro: [['TEO', 'Clean work. The buyer says the seats still smell like money.'], ['RAFA', 'Put it toward Frida\'s diner fund.']] },
      { id: 'late', title: 'Late Shift', who: 1, ch: 'F', start: { x: roadCoord(4) - 3, z: roadCoord(4) + 36 }, needs: ['prologue'], blurb: 'Rent is due. The Kwik Stop on Biscayne keeps its till fat on Fridays.',
        intro: [['FRIDA', 'Rent is due Friday. The Kwik Stop on Biscayne keeps its till open until the armored pickup.'], ['RAFA', 'Mask up. Those cameras send stills straight to Solana PD.'], ['FRIDA', 'Point the gun at the clerk. Smile for nobody.']],
        outro: [['FRIDA', 'Eighteen months behind a register taught me exactly where they hide the good bills.']] },
      { id: 'golden', title: 'Golden Hour', who: -1, ch: 'G', start: { x: roadCoord(16) - 3, z: roadCoord(12) }, needs: ['prologue'], blurb: 'Ocean Drive at sunset. Hit every checkpoint. No time limit, but faster pays more.',
        intro: [['STATIC', 'Ocean Drive, sunset, twelve checkpoints. My chat has two grand on you choking.'], ['FRIDA', 'Tell your chat to keep watching.']],
        outro: [['STATIC', 'Chat is in shambles. You are officially a Solana Beach legend. Call me, I have something real.']] },
      { id: 'static', title: 'Static on the Line', who: -1, ch: 'S', start: { x: roadCoord(4) - 3, z: roadCoord(4) + 44 }, needs: ['late'], blurb: 'The only man who hears every police channel in Palmira lives in a trailer in the Grassmarsh.',
        intro: [['FRIDA', 'Static listens to every police channel in Palmira. If anyone knows how Duarte moves her cash, it is him.'], ['RAFA', 'He also thinks pelicans are government drones.'], ['FRIDA', 'Pelicans are not the point. Go pick him up.']],
        outro: [['STATIC', 'Safe house, nice. Okay. The Manatee armored van runs Duarte cash every evening. Downtown loop. Two guards.'], ['FRIDA', 'Then that is our next job.']] },
      { id: 'van', title: 'Mutual Interest', who: -1, ch: 'V', start: { x: roadCoord(8) + 3, z: roadCoord(13) - 20 }, needs: ['hot', 'static'], blurb: 'An armored Manatee runs the Downtown loop every evening. Together.',
        intro: [['STATIC', 'Manatee is rolling. Two guards, panic button on the dash. Hit it hard and hit it fast.'], ['RAFA', 'Together?'], ['FRIDA', 'Together.']],
        outro: [['RAFA', 'Look at these bands. Duarte Living receipts wrapped around every stack.'], ['FRIDA', 'She is laundering it through condos. Somewhere there is a book that proves it.']] },
      { id: 'dorado', title: 'Isla Dorado', who: -1, ch: '★', start: { x: 1130, z: 6 }, needs: ['van', 'golden'], blurb: 'Marisol Duarte keeps her ledger in a walled mansion on Isla Dorado. Go in by water.',
        intro: [['FRIDA', 'The ledger that ties Duarte to every dirty dollar sits in her house on Isla Dorado.'], ['RAFA', 'Walls, guards, a helipad. We go in by water.'], ['TEO', 'The marina on Palmira Key has fast boats. Take one, mi hermano. Bring it back with no holes.']],
        outro: [['MARISOL', 'You think a notebook scares me? I own the people who read notebooks.'], ['FRIDA', 'Detective Brandt reads them too. She already has a copy.'], ['BRANDT', 'Marisol Duarte, this is Solana PD. Stay where you are.'], ['RAFA', 'Coral Way diner first. Then the Keys?'], ['FRIDA', 'Then the Keys.']] },
    ];
    this.chapter2Added = false;
    this.startMarkers = this.defs.map(d => { const m = makeMarker(G.scene, 0xffc145, 1.6, 2.6); m.position.set(d.start.x, 0, d.start.z); return m; });
  }
  available(d) { return !this.done.has(d.id) && (!d.needs || d.needs.every(n => this.done.has(n))); }
  blips() {
    if (this.active) return this.active.blips?.() || [];
    return this.defs.filter(d => this.available(d)).map(d => ({ x: d.start.x, z: d.start.z, ch: d.ch, c: '#ffc145', mission: true }));
  }
  update(dt) {
    const G = this.G; const p = G.playerPos();
    this.startMarkers.forEach((m, i) => { m.visible = !this.active && this.available(this.defs[i]); m.userData.mat.uniforms.uT.value = G.t; });
    if (!this.chapter2Added && G.interiors) { this.chapter2Added = true; for (const d of [...chapter2Defs(G), ...chapter3Defs(G), ...chapter4Defs(G), ...chapter5Defs(G)]) { this.defs.push(d); const m = makeMarker(G.scene, 0xffc145, 1.6, 2.6); m.position.set(d.start.x, 0, d.start.z); this.startMarkers.push(m); } }
    if (this.active) { return this.active.update(dt) || null; }
    for (const d of this.defs) {
      if (!this.available(d) || !near(p, d.start, 3.2)) continue;
      if (d.who >= 0 && G.cur !== d.who) return `<b>${d.title}</b> is ${G.players[d.who].name}'s job. Press <b>C</b> to switch.`;
      if (G.wanted.level) return `Lose the cops before starting <b>${d.title}</b>.`;
      if (G.keysOnce.has('KeyE')) { this.start(d); return null; }
      return `<b>${d.title}</b><br>${d.blurb}<br>Press <b>E</b> to start.`;
    }
    return null;
  }
  start(d) {
    const G = this.G; G.audio.click();
    const M = { hot: HotMerch, late: LateShift, golden: GoldenHour, van: MutualInterest, static: StaticLine, dorado: IslaDorado, coralway: CoralWay, receipts: PaperTrail, galleria: OpeningNight, lowtide: LowTide, homecoming: Homecoming, reopening: GrandReopening, uninvited: Uninvited, motors: QuinteroMotors, charters: CharterSeason, wordofmouth: WordOfMouth, velvet: ClubVelvet }[d.id];
    const begin = () => { G.hud.big(d.title, d.blurb, '#ffc145', 3); this.active = new M(G, this, d); G.progress?.onMissionStart(d); };
    if (d.intro && G.director) G.director.play(d.intro, { onDone: begin }); else begin();
  }
  pass(reward, text) {
    const G = this.G; const d = this.active.def; this.done.add(d.id); this.active.cleanup?.(); this.active = null; G.duo?.onMission();
    G.cash += reward; G.audio.passed(); G.hud.big('MISSION PASSED', `${text || d.title}  ·  +$${reward.toLocaleString()}`, '#ffc145', 5);
    G.hud.objective(''); G.waypoint = null; G.progress?.onMissionPass(d, reward); G.persist();
    if (d.outro && G.director) setTimeout(() => { if (!G.director.active) G.director.play(d.outro, { onDone: () => { if (d.id === 'dorado') G.hud.big('CHAPTER 2', 'The Painted Ledger. Detective Brandt is waiting at Hopper\'s Diner.', '#ff4f8b', 8); if (d.id === 'galleria') G.hud.big('CHAPTER 3', 'Low Tide. The crew meets at Casa Frida. Make some friends first: they can come with you.', '#ff4f8b', 8); if (d.id === 'wordofmouth') G.hud.big('ACT 5 · KINGPIN', 'Celeste Vane is waiting at Club Velvet on Ocean Drive.', '#c04bff', 8); if (d.id === 'velvet') G.hud.big('CLUB VELVET IS YOURS', 'It earns most at night. Act 5 continues in the next update: someone close to you is talking to Dax.', '#c04bff', 9); } }); }, 4500);
    if (!['homecoming', 'reopening', 'uninvited', 'motors', 'charters', 'wordofmouth', 'velvet'].includes(d.id) && this.defs.every(x => this.done.has(x.id))) setTimeout(() => G.hud.big('SOLANA IS YOURS', 'Every job done. Free roam, Glimpse events and robberies keep going.', '#ff4f8b', 6), 6000);
  }
  fail(reason) { const G = this.G; if (!this.active) return; G.progress?.onMissionFail(); this.active.cleanup?.(); this.active = null; G.hud.big('MISSION FAILED', reason, '#ff4040', 4); G.hud.objective(''); G.waypoint = null; }
  onEvent(type, data) { this.active?.onEvent?.(type, data); }
}

class HotMerch {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.stage = 0;
    const spot = { x: roadCoord(8) + 5, z: roadCoord(6) + 45 };
    const v = this.car = new Vehicle('mako', G.scene, 0xff4f8b); v.pos.set(spot.x, 0, spot.z); v.heading = 0; v.role = 'mission'; v.mode = 'parked'; v.mission = true; v.locked = true; G.vehicles.push(v);
    this.garage = G.world.pois.find(p => p.type === 'garage').pos;
    G.waypoint = { x: spot.x, z: spot.z }; G.hud.objective('Steal the <b>Mako GT</b> parked on <em>Coral Way</em>.');
    this.trackT = 0; this.mk = null;
  }
  blips() { return this.stage === 0 ? [{ x: this.car.pos.x, z: this.car.pos.z, ch: '▲', c: '#ffc145', mission: true, edge: true }] : [{ x: this.garage.x, z: this.garage.z, ch: '■', c: '#ffc145', mission: true, edge: true }]; }
  update(dt) {
    const G = this.G;
    if (this.car.health <= 0) return this.M.fail('The Mako is scrap.');
    if (this.stage === 0 && G.inCar() === this.car) {
      this.stage = 1; G.waypoint = { ...this.garage }; G.hud.objective('Get the Mako to the <em>Docks Garage</em>. Mind the paint.');
      this.mk = makeMarker(G.scene, 0xffc145, 3.5, 3); this.mk.position.set(this.garage.x - 4, 0, this.garage.z);
    }
    if (this.stage === 1) {
      this.mk.userData.mat.uniforms.uT.value = G.t;
      if (G.inCar() === this.car && !this.car.resprayed) { this.trackT += dt; if (this.trackT > 14 && !this.pinged) { this.pinged = true; G.hud.note('The Mako\'s tracker pinged. Lose the heat or hit a Spray Bros.'); G.wanted.crime('theft', G.playerPos(), { forceReport: true }); } }
      if (G.inCar() !== this.car) G.hud.objective('Get back in the <b>Mako</b>.'); else G.hud.objective(G.wanted.level ? 'Lose the cops before the garage.' : 'Get the Mako to the <em>Docks Garage</em>. Mind the paint.');
      const p = G.playerPos();
      if (G.inCar() === this.car && near(p, { x: this.garage.x - 4, z: this.garage.z }, 4.5) && Math.abs(this.car.speed) < 4 && !G.wanted.level) {
        const pay = Math.round(6500 * (0.35 + 0.65 * this.car.health / 1000) / 50) * 50;
        G.exitCar(true); this.car.mission = false; this.car.role = 'parked';
        this.M.pass(pay, `Delivered at ${Math.round(this.car.health / 10)}% condition`);
      }
    }
  }
  cleanup() { if (this.mk) this.G.scene.remove(this.mk); this.car.mission = false; }
}

class LateShift {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.stage = 0;
    this.store = G.world.pois.filter(p => p.type === 'store')[1];
    G.waypoint = { x: this.store.pos.x, z: this.store.pos.z };
    G.hud.objective(`Rob the <b>Kwik Stop</b> at <em>${crossStreet(this.store.pos.x, this.store.pos.z)}</em>. Mask up (<b>H</b>) for the cameras.`);
    this.store.cooldown = 0;
  }
  blips() { return this.stage === 0 ? [{ x: this.store.pos.x, z: this.store.pos.z, ch: '$', c: '#ffc145', mission: true, edge: true }] : []; }
  onEvent(t, d) { if (t === 'robbery' && d === this.store) { this.stage = 1; this.G.waypoint = null; this.G.hud.objective('<i>Lose the cops.</i>'); } }
  update() { if (this.stage === 1 && this.G.wanted.level === 0) this.M.pass(2500, 'Clean getaway'); }
}

class GoldenHour {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.stage = 0; this.i = 0; this.t = 0;
    const ox = roadCoord(16) + LANE;
    this.cps = [[ox, roadCoord(10)], [ox, roadCoord(7)], [ox, roadCoord(4)], [roadCoord(14), roadCoord(3) + LANE], [roadCoord(12) - LANE, roadCoord(4)], [roadCoord(12) - LANE, roadCoord(8)], [roadCoord(10), roadCoord(9) + LANE], [roadCoord(8), roadCoord(9) + LANE], [roadCoord(8) + LANE, roadCoord(12)], [roadCoord(11), roadCoord(13) - LANE], [roadCoord(14), roadCoord(13) - LANE], [ox, roadCoord(13)]].map(([x, z]) => ({ x, z }));
    this.mk = makeMarker(G.scene, 0xffc145, 5, 6); this.mk2 = makeMarker(G.scene, 0xff9a3c, 3.5, 3); this.mk.visible = this.mk2.visible = false;
    G.hud.objective('Get in a <b>car</b>.');
  }
  blips() { return this.stage >= 2 ? [{ x: this.cps[this.i].x, z: this.cps[this.i].z, ch: String(this.i + 1), c: '#ffc145', mission: true, edge: true }] : []; }
  update(dt) {
    const G = this.G;
    if (this.stage === 0 && G.inCar()) { this.stage = 1; this.count = 3.5; }
    if (this.stage === 1) { this.count -= dt; const n = Math.ceil(this.count - 0.5); G.hud.objective(n > 0 ? `<b style="font-size:40px">${n}</b>` : '<b style="font-size:40px">GO</b>'); if (this.count <= 0) { this.stage = 2; this.t = 0; } else { if (G.inCar()) { G.inCar().vel.multiplyScalar(0.5); } return; } }
    if (this.stage === 2) {
      this.t += dt; const cp = this.cps[this.i]; // no time limit: the clock only decides the prize
      this.mk.visible = true; this.mk.position.set(cp.x, 0, cp.z); this.mk.userData.mat.uniforms.uT.value = G.t;
      const nx = this.cps[this.i + 1]; this.mk2.visible = !!nx; if (nx) this.mk2.position.set(nx.x, 0, nx.z);
      G.waypoint = { ...cp };
      G.hud.objective(`Checkpoint <b>${this.i + 1}/${this.cps.length}</b> · <em>${this.t.toFixed(1)}s</em> <span style="opacity:.7">(beat 90s for the big prize, no time limit)</span>`);
      if (near(G.playerPos(), cp, 9)) { G.audio.click(); this.i++; if (this.i >= this.cps.length) return this.M.pass(3000 + Math.max(0, Math.round(150 - this.t)) * 40, `Finished in ${this.t.toFixed(1)}s`); }
    }
  }
  cleanup() { this.G.scene.remove(this.mk, this.mk2); }
}

class MutualInterest {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.stage = 0;
    const v = this.van = new Vehicle('van', G.scene); v.role = 'mission'; v.mission = true; v.mode = 'ai'; v.health = 1600; v.locked = true;
    const i = 9, j = 5, d = 1; v.ai = { i, j, d, s: 20, turn: null, v: 6, max: 9, honkT: 0 }; v.pos.set(roadCoord(i) - LANE, 0, roadCoord(j) + 20); v.heading = 0; v.driver = { kind: 'male' };
    G.vehicles.push(v);
    G.hud.objective('Intercept the <b>armored Manatee</b> on its Downtown loop. Shoot or ram it until the doors give.');
  }
  blips() { return this.stage === 0 ? [{ x: this.van.pos.x, z: this.van.pos.z, ch: '▼', c: '#ff4040', mission: true, edge: true }] : this.stage === 1 ? [{ x: this.bag.position.x, z: this.bag.position.z, ch: '$', c: '#3dff9e', mission: true, edge: true }] : []; }
  update(dt) {
    const G = this.G;
    if (this.stage === 0) {
      G.waypoint = { x: this.van.pos.x, z: this.van.pos.z };
      if (this.van.mode === 'ai' && this.van.health < 1500) { G.npcs.loosen(this.van); this.van.mode = 'loose'; G.wanted.crime('copAssault', G.playerPos(), { forceReport: true, weapon: true }); G.hud.note('Guards hit the panic button!'); }
      if (this.van.health <= 0) {
        this.stage = 1; G.explode(this.van.pos.clone(), false);
        this.bag = pickup(G.scene); this.bag.position.set(this.van.pos.x - Math.cos(this.van.heading) * 0 - Math.sin(this.van.heading) * 4, 0, this.van.pos.z - Math.cos(this.van.heading) * 4);
        G.hud.objective('Grab the <b>cash</b>.');
      }
    } else if (this.stage === 1) {
      this.bag.rotation.y += dt * 2;
      if (!G.inCar() && near(G.playerPos(), this.bag.position, 1.6)) { G.scene.remove(this.bag); G.audio.cash(); this.loot = 15000; G.cash += this.loot; G.hud.note('+$15,000'); this.stage = 2; G.wanted.escalate(1); G.hud.objective('<i>Lose the cops.</i>'); G.waypoint = null; }
    } else if (this.stage === 2 && G.wanted.level === 0) this.M.pass(5000, 'The Manatee is lighter now');
  }
  cleanup() { this.van.mission = false; if (this.bag) this.G.scene.remove(this.bag); }
}

// ---------------- Glimpse: social feed with live events ----------------
const USERS = ['solana.sunsets', 'gatorwatch305', 'kwik_lord', 'oceandrivedaily', 'palmira_po_po_scanner', 'mermaid.vibes', 'downtown_diego', 'grassmarsh_greg', 'yachtrockkim', 'beachbodbrandon', 'notaspy_fl', 'lilneonbby'];
const FLAVOR = [
  'Gator in the Kwik Stop parking lot AGAIN. He looks like he pays rent here.',
  'Sunset over Ocean Drive hit different tonight. No filter. ok slight filter.',
  'Who keeps parking a jet ski on Meridian Ave. Sir this is a street.',
  'POV: you said "one drink" at the Flamingo.',
  'Day 43 of asking the city to fix the pothole on 9th. It has a name now. His name is Kevin.',
  'Cops chased a scooter down Collins Row for 20 minutes. The scooter won.',
  'Hot take: Palmira humidity is just free skincare.',
  'Spotted a guy bench pressing a Mako GT door on the beach. Respect.',
  'If you see my flip flop on Solana Beach it is mine. Left one. Reward: vibes.',
  'Grassmarsh airboat tours are back. The mosquitoes are also back. Not sure who is winning.',
  'Bayfront Park drum circle starts at 8. BYO tambourine.',
  'My landlord raised rent again so I am moving into my car. Shoutout Marlin Sedan, roomy.',
];
export class Feed {
  constructor(G) { this.G = G; this.posts = []; this.events = []; this.t = 18; }
  blips() { return this.events.filter(e => !e.done).map(e => ({ x: e.x, z: e.z, ch: '★', c: '#b48cff', mission: false })); }
  post(text, event) { const p = { user: pick(USERS), text, event, time: this.G.clockStr() }; this.posts.unshift(p); this.posts.length = Math.min(this.posts.length, 25); this.G.hud.feedPop(p); return p; }
  update(dt) {
    const G = this.G; this.t -= dt;
    if (this.t <= 0) {
      this.t = rand(35, 60);
      const r = Math.random(); const pp = G.playerPos();
      const spot = pick(G.world.parkingSpots.filter(s => { const d = Math.hypot(s.x - pp.x, s.z - pp.z); return d > 180 && d < 600; })) || G.world.parkingSpots[0];
      if (r < 0.3 && this.events.length < 3) {
        const e = { type: 'rare', x: spot.x, z: spot.z, ttl: 240 };
        const v = new Vehicle('mako', G.scene, pick([0xffc145, 0x2ad4c4, 0x5b6cff, 0xe8402a])); v.pos.set(spot.x, 0, spot.z); v.heading = spot.heading; v.role = 'mission'; v.mission = true; v.mode = 'parked'; v.locked = true; G.vehicles.push(v); e.car = v;
        this.events.push(e); this.post(`Somebody left a Mako GT on ${crossStreet(spot.x, spot.z)} with the window cracked lol. Docks Garage pays big for those 👀`, e);
      } else if (r < 0.5 && this.events.length < 3) {
        const e = { type: 'cash', x: spot.x + 2, z: spot.z + 2, ttl: 200 }; e.obj = pickup(G.scene); e.obj.position.set(e.x, 0, e.z); this.events.push(e);
        this.post(`Bro dropped a whole duffel bag near ${crossStreet(spot.x, spot.z)} and drove off??`, e);
      } else this.post(pick(FLAVOR));
    }
    const p = G.playerPos();
    for (const e of this.events) {
      if (e.done) continue; e.ttl -= dt;
      if (e.type === 'cash') { e.obj.rotation.y += dt * 2; if (!G.inCar() && Math.hypot(p.x - e.x, p.z - e.z) < 1.6) { const amt = Math.round(rand(800, 3200) / 10) * 10; G.cash += amt; G.audio.cash(); G.hud.note(`+$${amt}`); e.done = true; G.scene.remove(e.obj); } }
      if (e.type === 'rare') {
        if (e.car.health <= 0) { e.done = true; e.car.mission = false; }
        const gar = G.world.pois.find(q => q.type === 'garage').pos;
        if (G.inCar() === e.car) { e.x = gar.x; e.z = gar.z; if (!e.toldPlayer) { e.toldPlayer = true; G.hud.note('Deliver the Mako to the Docks Garage.'); } }
        if (G.inCar() === e.car && Math.hypot(p.x - gar.x + 4, p.z - gar.z) < 6 && Math.abs(e.car.speed) < 4) {
          if (G.wanted.level) G.hud.help('Lose the cops first.');
          else { const pay = Math.round(4000 * e.car.health / 1000 / 10) * 10; G.exitCar(true); e.car.mission = false; e.car.role = 'parked'; G.cash += pay; G.audio.cash(); G.hud.big('SOLD', `Mako GT · +$${pay.toLocaleString()}`, '#3dff9e', 3); e.done = true; }
        }
      }
      if (e.ttl <= 0 && !e.done) { e.done = true; if (e.obj) G.scene.remove(e.obj); if (e.car && G.inCar() !== e.car) e.car.mission = false; }
    }
    this.events = this.events.filter(e => !e.done || e.ttl > -1);
    this.events = this.events.filter(e => !e.done);
  }
}

class StaticLine {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.stage = 0; this.tr = G.world.trailer;
    G.waypoint = { ...this.tr }; G.hud.objective('Drive to <b>Static\'s trailer</b> on the edge of the <em>Grassmarsh</em>.');
    this.npc = G.spawnFriend('male', 0x9a7cff, this.tr.x + 2, this.tr.z + 3);
  }
  blips() { return this.stage < 2 ? [{ x: this.npc.pos.x, z: this.npc.pos.z, ch: 'S', c: '#ffc145', mission: true, edge: true }] : [{ x: this.safe.x, z: this.safe.z, ch: '⌂', c: '#ffc145', mission: true, edge: true }]; }
  update(dt) {
    const G = this.G, p = G.playerPos();
    if (this.stage === 0 && near(p, this.npc.pos, 14)) {
      this.stage = 1;
      G.director.play([['STATIC', 'You brought wheels? Good. Every cop in Palmira is on channel nine tonight, and they are talking about you.'], ['FRIDA', 'Get in, Wendell.'], ['STATIC', 'Also I was live-streaming this. Heads up, they triangulated the stream.']], { focus: this.npc.pos, onDone: () => { G.hud.objective(G.inCar() ? 'Drive Static to <em>Frida\'s place</em>.' : 'Get in a <b>car</b> with Static.'); } });
    } else if (this.stage === 1) {
      if (G.inCar()) { this.stage = 2; this.npc.root.visible = false; this.safe = G.players[1].safe.pos; G.waypoint = { x: this.safe.x, z: this.safe.z }; G.wanted.crime('copAssault', p, { forceReport: true }); G.wanted.level = 2; G.wanted.status = 'seen'; G.hud.objective('Lose the cops, then drive Static to <em>Frida\'s place</em>.'); }
      else { this.npc.yaw = Math.atan2(p.x - this.npc.pos.x, p.z - this.npc.pos.z); this.npc.animate(dt, 0); }
    } else if (this.stage === 2) {
      G.hud.objective(G.wanted.level ? '<i>Lose the cops</i>, then take Static to <em>Frida\'s place</em>.' : 'Take Static to <em>Frida\'s place</em>.');
      if (G.wanted.level === 0 && near(p, this.safe, 14)) { this.npc.remove(); this.M.pass(3000, 'Static is safe'); }
    }
  }
  cleanup() { this.npc?.remove(); }
}

class IslaDorado {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.stage = 0; this.guards = [];
    this.mansion = G.world.mansion; this.marina = G.world.marina;
    G.waypoint = { x: this.marina.x, z: this.marina.z };
    G.hud.objective('Cross the causeway to <em>Palmira Key</em> and take a <b>speedboat</b> from the marina.');
  }
  blips() {
    if (this.stage === 0) return [{ x: this.marina.x, z: this.marina.z, ch: '⚓', c: '#ffc145', mission: true, edge: true }];
    if (this.stage === 1) return [{ x: this.mansion.ledger.x, z: this.mansion.ledger.z, ch: '★', c: '#ffc145', mission: true, edge: true }, ...this.guards.filter(g => !g.ch.dead).map(g => ({ x: g.ch.pos.x, z: g.ch.pos.z, dot: true, c: '#ff4040', r: 3 }))];
    return [];
  }
  spawnGuards() {
    const m = this.mansion; const spots = [[-40, -30], [40, -30], [-45, 20], [45, 20], [0, -36], [-20, 40], [20, 40], [34, 0], [-34, 0], [10, -26]];
    for (const [dx, dz] of spots) { const ch = this.G.spawnFriend('male', 0x1a1a1f, m.x + dx, m.z + dz); ch.attachWeapon(Math.random() < 0.5 ? 'smg' : 'pistol'); ch.health = 110; const g = { ch, alert: false, shootT: 1 + Math.random(), gang: true }; this.guards.push(g); this.G.npcs.gang.push(g); }
  }
  update(dt) {
    const G = this.G, p = G.playerPos();
    if (this.stage === 0 && G.inCar()?.m.boat) { this.stage = 1; G.waypoint = { x: this.mansion.ledger.x, z: this.mansion.ledger.z }; G.hud.objective('Land on <em>Isla Dorado</em> and steal the <b>ledger</b> from the terrace. Guards shoot on sight.'); }
    if (this.stage <= 1 && !this.guards.length && Math.hypot(p.x - this.mansion.x, p.z - this.mansion.z) < 320) this.spawnGuards();
    if (this.stage === 0 && Math.hypot(p.x - this.mansion.x, p.z - this.mansion.z) < 150) { this.stage = 1; G.waypoint = { x: this.mansion.ledger.x, z: this.mansion.ledger.z }; G.hud.objective('Steal the <b>ledger</b> from the terrace. Guards shoot on sight.'); }
    // guard AI
    const pc = G.playerChar();
    for (const g of this.guards) {
      const ch = g.ch; if (ch.dead) { ch.updateDeath(dt); continue; }
      const dx = p.x - ch.pos.x, dz = p.z - ch.pos.z, d = Math.hypot(dx, dz);
      const los = d < 60 && G.world.col.los(ch.pos.x, ch.pos.z, p.x, p.z, 2);
      if (!g.alert && ((d < 38 && los) || (G.lastShot && G.t - G.lastShot.t < 1 && Math.hypot(G.lastShot.x - ch.pos.x, G.lastShot.z - ch.pos.z) < 70))) { g.alert = true; G.hud.note('The guards spotted you!'); }
      let mv = 0;
      if (g.alert && !pc.dead) {
        ch.yaw = Math.atan2(dx, dz);
        if (d > 14 || !los) { mv = 4.5; ch.pos.x += Math.sin(ch.yaw) * mv * dt; ch.pos.z += Math.cos(ch.yaw) * mv * dt; G.world.col.circle(ch.pos, ch.r); ch.aimDir = null; }
        else {
          ch.aimDir = new THREE.Vector3(dx, -0.3, dz).normalize(); g.shootT -= dt;
          if (g.shootT <= 0) { g.shootT = 0.7 + Math.random() * 0.9; const hand = new THREE.Vector3(); (ch.bones.RightHand || ch.root).getWorldPosition(hand); const hit = Math.random() < Math.max(0.12, 0.5 - d / 60) * (G.inCar() ? 0.5 : 1); if (hit) G.damagePlayer(5 + Math.random() * 6, ch.pos); G.fx.tracer(hand, new THREE.Vector3(p.x + (hit ? 0 : (Math.random() - 0.5) * 3), 1.2, p.z + (hit ? 0 : (Math.random() - 0.5) * 3))); G.audio.gunshot(G.distToCam(ch.pos)); }
        }
      } else { ch.yaw += dt * 0.2 * Math.sin(G.t * 0.3 + ch.pos.x); }
      ch.animate(dt, mv);
    }
    if (this.stage === 1) {
      if (!this.mk) { this.mk = makeMarker(G.scene, 0xffc145, 1.2, 2); this.mk.position.copy(this.mansion.ledger); }
      this.mk.userData.mat.uniforms.uT.value = G.t;
      if (!G.inCar() && near(p, this.mansion.ledger, 1.8)) {
        G.scene.remove(this.mk); this.stage = 2; G.audio.cash(); G.cash += 20000; G.hud.note('Ledger and $20,000 from the safe.');
        G.wanted.crime('copAssault', p, { forceReport: true, weapon: true }); G.wanted.level = 4; G.wanted.status = 'seen';
        G.hud.objective('<i>Escape Isla Dorado and lose the cops.</i>'); G.waypoint = null;
      }
    } else if (this.stage === 2 && G.wanted.level === 0) this.M.pass(15000, 'The ledger is yours');
  }
  cleanup() { if (this.mk) this.G.scene.remove(this.mk); for (const g of this.guards) { g.ch.remove(); const i = this.G.npcs.gang.indexOf(g); if (i >= 0) this.G.npcs.gang.splice(i, 1); } }
}
