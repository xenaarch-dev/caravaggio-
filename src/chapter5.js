// Act 5: Kingpin. It opens on Ocean Drive: Celeste Vane's nightclub, opening night, and three Tiburon saboteurs on the block.
import * as THREE from 'three';

export function chapter5Defs(G) {
  const s = G.empire?.site('club'), u = s?.u;
  const start = u ? { x: u.door.x + u.face.nx * 4, z: u.door.z + u.face.nz * 4 } : { x: 712, z: -214 };
  return [
    { id: 'velvet', title: 'Club Velvet', who: -1, ch: '♪', start, needs: ['wordofmouth'], blurb: 'Opening night on Ocean Drive. Find the Tiburon saboteurs before the doors open at midnight.', unit: u, par: 200,
      intro: [
        ['CELESTE', 'Welcome to Velvet. Forty years on Ocean Drive, and tonight it either opens or closes for good.'],
        ['STATIC', 'Bad news, I have Tiburon chatter. Three guys on this block. One for the power box, one for the bar stock, one for your pretty sign.'],
        ['RAFA', 'Three guys, two of us.'],
        ['FRIDA', 'Split up. Grab them quietly. Nobody gets shot on opening night.'],
        ['CELESTE', 'Doors at midnight, darlings. Do not be late.'],
      ],
      outro: [
        ['CELESTE', 'A line around the block. I have not seen that since disco.'],
        ['FRIDA', 'Half of it is yours, half is ours. Partners.'],
        ['STATIC', 'Uh, guys? Those three had the back door code and Rafa\'s delivery schedule. Somebody gave it to them.'],
        ['RAFA', 'Only our own people know that schedule.'],
        ['FRIDA', 'Then one of our own people is talking to Dax.'],
      ] },
  ];
}

const JOBS = [
  { task: 'power box', name: 'Bolt cutters', along: 24, out: 3.4, fail: 'The power box blew. Velvet opens in the dark, and nobody comes.', box: true },
  { task: 'bar stock', name: 'Fake delivery guy', along: -32, out: 3.6, fail: 'The bar stock was spiked. Half the guest list ends up at the hospital.', van: true },
  { task: 'sign', name: 'Spray can', along: 58, out: 3.4, fail: 'The sign went up in flames on live Glimpse. Opening night is cancelled.' },
];

export class ClubVelvet {
  constructor(G, M, def) {
    this.G = G; this.M = M; this.def = def; this.u = def.unit; this.stage = 0; this.t = 180; this.caught = 0; this.props = []; this.sabs = [];
    G.hud.big('ACT 5', 'Kingpin', '#c04bff', 3.5);
    if (G.hours > 4 && G.hours < 22) G.hours = 22.5; // opening night: the clock runs to midnight
    this.t = Math.max(120, Math.min(200, ((24 - G.hours + 24) % 24 || 24) * 120));
    const relaxed = G.diff === 'relaxed';
    const u = this.u, n = { x: u.face.nx, z: u.face.nz }, tg = { x: -n.z, z: n.x };
    this.n = n; this.tg = tg;
    // Celeste waits at the door
    this.celeste = G.spawnFriend('female', 0x7a2a8a, u.door.x + n.x * 1.6 + tg.x * 1.2, u.door.z + n.z * 1.6 + tg.z * 1.2); this.celeste.yaw = Math.atan2(n.x, n.z);
    JOBS.forEach((j, k) => {
      const x = u.door.x + n.x * j.out + tg.x * j.along, z = u.door.z + n.z * j.out + tg.z * j.along;
      const ch = G.spawnFriend('male', 0x1a3a5a, x, z); ch.yaw = Math.atan2(-n.x, -n.z);
      const total = (relaxed ? 205 : 160) + k * 12; // seconds until each one finishes
      this.sabs.push({ ...j, ch, home: { x, z }, prog: 0, rate: 100 / total, state: 'work', fleeT: 0, dir: 0 });
      if (j.box) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, 0.4), new THREE.MeshStandardMaterial({ color: 0x5a6068, roughness: 0.6, metalness: 0.4 })); b.position.set(x - n.x * 0.6, 0.55, z - n.z * 0.6); b.rotation.y = ch.yaw; b.castShadow = true; G.scene.add(b); this.props.push(b); }
      if (j.van && G.VehicleClass) { const v = new G.VehicleClass('pelican', G.scene, 0x2a2f38); v.pos.set(x + n.x * 4.2 - tg.x * 3, 0, z + n.z * 4.2 - tg.z * 3); v.heading = Math.atan2(tg.x, tg.z); v.mode = 'parked'; G.vehicles.push(v); this.van = v; }
    });
    G.social?.callPartner(true);
    this.partnerT = -1;
    G.hud.note('Saboteurs are marked red. Walk up and press E to grab them before they finish.');
  }
  blips() {
    if (this.stage === 1) return [{ x: this.u.door.x, z: this.u.door.z, ch: '♪', c: '#c04bff', mission: true, edge: true }];
    return this.sabs.filter(s => s.state !== 'caught').map(s => ({ x: s.ch.pos.x, z: s.ch.pos.z, ch: '!', c: '#ff4040', mission: true, edge: true }));
  }
  grab(s, by) {
    s.state = 'caught'; this.caught++; s.ch.yaw += Math.PI;
    const G = this.G; G.audio.click?.(); G.progress?.addXP(120);
    G.hud.note(by ? `${by}: Got the one at the ${s.task}!` : `Got him. ${s.name} won't touch the ${s.task} tonight.`);
    setTimeout(() => s.ch.remove(), 2500);
    if (!by && this.partnerT < 0) this.partnerT = this.G.diff === 'relaxed' ? 22 : 32;
  }
  update(dt) {
    const G = this.G, p = G.playerPos(), car = G.inCar();
    this.celeste.animate(dt, 0);
    if (this.stage === 0) {
      this.t -= dt;
      let help = null;
      for (const s of this.sabs) {
        if (s.state === 'caught') continue;
        const ch = s.ch, d = Math.hypot(p.x - ch.pos.x, p.z - ch.pos.z);
        if (s.state === 'work') {
          s.prog += s.rate * dt; ch.animate(dt, 0);
          if (d < 9 && !car && !s.spooked) { s.spooked = true; s.state = 'flee'; s.fleeT = 6; const along = (ch.pos.x - p.x) * this.tg.x + (ch.pos.z - p.z) * this.tg.z; s.dir = along >= 0 ? 1 : -1; G.hud.note(`${s.name} spotted you and is running!`); }
          if (s.prog >= 100) { this.M.fail(s.fail); return null; }
        } else if (s.state === 'flee') {
          s.fleeT -= dt; const v = 4.6; ch.pos.x += this.tg.x * s.dir * v * dt; ch.pos.z += this.tg.z * s.dir * v * dt; ch.yaw = Math.atan2(this.tg.x * s.dir, this.tg.z * s.dir); ch.animate(dt, v);
          if (s.fleeT <= 0) { s.state = 'tired'; G.hud.note(`${s.name} is out of breath. Grab him!`); }
        } else { ch.animate(dt, 0); }
        if (car && d < 5 && Math.abs(car.speed) > 3) { this.grab(s); continue; } // knocked flat by your bumper: counts, not pretty
        if (!car && d < 3.2) { help = `Press <b>E</b> to grab <b>${s.name}</b>`; if (G.keysOnce.has('KeyE')) this.grab(s); }
      }
      if (this.partnerT > 0) { this.partnerT -= dt; if (this.partnerT <= 0) { const left = this.sabs.filter(s => s.state !== 'caught').sort((a, b) => Math.hypot(b.ch.pos.x - p.x, b.ch.pos.z - p.z) - Math.hypot(a.ch.pos.x - p.x, a.ch.pos.z - p.z)); if (left.length > 1) this.grab(left[0], G.players[1 - G.cur].name); } }
      const left = this.sabs.filter(s => s.state !== 'caught'), mm = Math.max(0, Math.floor(this.t / 60)), ss = String(Math.max(0, Math.floor(this.t % 60))).padStart(2, '0');
      G.hud.objective(`<b>Stop the saboteurs</b> · doors open in <b>${mm}:${ss}</b><br>${this.sabs.map(s => s.state === 'caught' ? `<span style="color:#3ecf6a">✓</span> ${s.task}` : `<span style="color:#ff6060">●</span> ${s.task}: ${Math.min(99, Math.round(s.prog))}% sabotaged`).join('<br>')}`);
      if (!left.length) { this.open(); return null; }
      if (this.t <= 0) { this.M.fail(left[0].fail); return null; }
      return help;
    }
    if (this.stage === 1) {
      const inside = G.interiors.inside === this.u;
      G.hud.objective(inside ? '<b>Club Velvet is open.</b>' : 'All clear. Go inside <b>Club Velvet</b> for opening night.');
      if (inside) { this.t2 = (this.t2 || 0) + dt; if (this.t2 > 1.5) { const E = G.empire.s; E.rep = Math.min(100, E.rep + 10); E.safe.club = (E.safe.club || 0) + 3000; this.M.pass(12000, 'Club Velvet is open'); } }
    }
    return null;
  }
  open() {
    const G = this.G, E = G.empire, s = E.s; this.stage = 1;
    s.owned.club = true; s.stock.club = Math.max(s.stock.club || 0, 70);
    s.staff.club = s.staff.club && s.staff.club.length ? s.staff.club : [{ id: 'velvet_moe', name: 'Moe Castillo', trait: 'tough', job: 'Bouncer' }, { id: 'velvet_nova', name: 'Nova Reyes', trait: 'hustler', job: 'DJ' }];
    E._dressed = E.dressClub(); G.persist?.();
    G.hud.big('ALL CLEAR', 'Celeste is opening the doors', '#c04bff', 3);
  }
  cleanup() {
    const G = this.G; for (const s of this.sabs) if (s.state !== 'caught') s.ch.remove(); this.sabs = [];
    for (const b of this.props) { G.scene.remove(b); b.geometry.dispose(); } this.props = [];
    const c = this.celeste; setTimeout(() => c.remove(), 6000);
    if (this.van && this.van !== G.inCar()) { const v = this.van; setTimeout(() => { const i = G.vehicles.indexOf(v); if (i >= 0 && G.inCar() !== v) { v.remove?.(); G.vehicles.splice(i, 1); } }, 20000); }
    for (const c2 of [...(G.social?.companions || [])]) if (c2.partner) G.social.dismiss(c2);
  }
}
