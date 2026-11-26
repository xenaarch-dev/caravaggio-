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
