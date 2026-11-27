// Daily life: the days of Frida and Rafa run on a clock, and the city calls them.
//  - Every morning the partner you're not playing phones you: the day's story job, which business needs you, which friend asked about you.
//  - Friends call to invite you out (coffee, the beach, drinks) once they really like you; you can also ask them in person (G, then 8).
//  - A hangout: you meet up, go there together (they ride along if you drive), and talk properly. It's the best way to grow a friendship.
//  - When you switch character with C, the one you pick up tells you what they were just doing.
import { pick, BEACH_X } from './config.js';
import { tierOf, TIER } from './convo.js';
import { MAIN_STORY } from './chapter3.js';

const first = n => String(n || '').split(' ')[0];
const PLACE = { coffee: 'coffee', beach: 'the beach', drinks: 'drinks' };

export class Daily {
  constructor(G) {
    this.G = G; this.hang = null; this.call = null; this.lastH = G.hours; this.lastHi = Math.floor(G.hours); G.save.day = G.save.day || 0;
    this.card = document.createElement('div');
    this.card.style.cssText = 'position:fixed;right:22px;top:150px;background:rgba(12,14,20,.9);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:12px 16px;color:#f4efe6;font:500 14px/1.45 Inter,Arial,sans-serif;display:none;z-index:41;min-width:220px';
    document.body.appendChild(this.card);
  }
  free() { const G = this.G; return G.state === 'play' && !G.missions?.active && !G.director?.active && !G.dialogue?.busy() && !G.social?.talk && !this.call && !G.wanted?.level && !G.phoneOpen?.(); }
  update(dt) {
    const G = this.G;
    if (this.lastH > 20 && G.hours < 4) { G.save.day++; G.persist?.(); if (G.wanted?.level && G.wanted.status !== 'seen' && !G.missions?.active) { G.wanted.reset(); G.hud.note('Midnight shift change at Solana PD. The night crew has other problems: the heat is off.'); } }
    this.lastH = G.hours;
    const hi = Math.floor(G.hours); if (hi !== this.lastHi) { this.lastHi = hi; this.onHour(hi); }
    if (this.call) this.updateCall(dt);
    if (this.hang) this.updateHang(dt);
  }
  onHour(h) {
    const G = this.G;
    if (h >= 8 && h < 11 && G.save.calledDay !== G.save.day && this.free()) this.morningCall();
    else if (h >= 11 && h <= 21 && !this.hang && this.free() && Math.random() < 0.22) this.friendInvite();
  }
  // ---------------------------------------------------------------- the phone rings
  ring(who, onAnswer, onIgnore, auto = 'ignore') {
    this.call = { who, onAnswer, onIgnore, t: 0, auto, beep: 0 };
    this.card.innerHTML = `<div style="font-size:12px;opacity:.6">INCOMING CALL</div><div style="font-size:18px;font-weight:700;margin:2px 0 6px">📞 ${who}</div><div><b style="color:#3ecf6a">Y</b> answer · <b style="color:#ff6060">N</b> ignore</div>`;
    this.card.style.display = 'block';
  }
  updateCall(dt) {
    const G = this.G, c = this.call, K = G.keysOnce; c.t += dt; c.beep -= dt;
    if (c.beep <= 0) { c.beep = 2.2; G.audio?.tone?.('sine', 880, 880, 0.18, 0.12); setTimeout(() => G.audio?.tone?.('sine', 660, 660, 0.18, 0.12), 260); }
    const answer = K.has('KeyY') || (c.auto === 'answer' && c.t > 9), ignore = K.has('KeyN') || (c.auto === 'ignore' && c.t > 14);
    if (answer || ignore || G.missions?.active) { this.call = null; this.card.style.display = 'none'; if (answer && !G.missions?.active) c.onAnswer?.(); else c.onIgnore?.(); }
  }
  // ---------------------------------------------------------------- morning: your partner calls with the day ahead
  morningCall() {
    const G = this.G, other = G.players[1 - G.cur], me = G.player().name, them = other.name; G.save.calledDay = G.save.day;
    this.ring(them, () => G.dialogue.play(this.morningLines(them, me), { phone: true }), () => G.hud.note(`Missed call from ${them}.`), 'answer');
  }
  morningLines(them, me) {
    const G = this.G, T = text => ({ cast: them, name: them, text }), M = text => ({ ch: G.playerChar(), text }), lines = [];
    lines.push(T(pick([`Morning, ${me}. You up?`, `Hey. Coffee yet?`, `Rise and shine, partner.`])), M(pick(['Barely.', 'Two cups in.', 'I am now. What\'s up?'])));
    const d = G.missions?.defs.find(x => G.missions.available(x) && MAIN_STORY.some(m => m.id === x.id));
    if (d) lines.push(T(`Big thing today: ${d.title}. ${d.blurb}`), M(pick(['On it.', 'I know, I know.', 'Let\'s do it.'])));
    else lines.push(T('Quiet day for once. Enjoy it. Go make some friends.'), M('Look at me, relaxing.'));
    const E = G.empire;
    if (E?.active()) {
      const low = ['diner', 'garage', 'charters', 'club'].filter(id => E.owned(id) && (E.s.stock[id] || 0) < 30), cash = ['diner', 'garage', 'charters', 'club'].reduce((s, id) => s + (E.owned(id) ? E.s.safe[id] || 0 : 0), 0);
      if (low.length) lines.push(T(`Heads up, ${E.def(low[0]).name} is running low on ${E.def(low[0]).supply.toLowerCase()}.`), M('I\'ll sort it.'));
      else if (cash > 1500) lines.push(T(`There's about $${Math.round(cash / 100) * 100} sitting in the safes. Go collect before somebody else does.`), M('Love that.'));
    }
    const friend = (G.agents?.list || []).find(a => a.ch.persona?.met && tierOf(a.ch.persona) >= 3 && !a.ch.dead);
    if (friend) lines.push(T(`And call ${first(friend.ch.persona.name)}. They asked about you.`), M('Yeah, I miss them.'));
    lines.push(T(pick(['Be careful out there.', 'See you tonight.', 'Don\'t get shot. I mean it.'])), M('Later.'));
    return lines;
  }
  // ---------------------------------------------------------------- a friend wants to see you
  friends() {
    const G = this.G, out = [];
    for (const a of G.agents?.list || []) { const P = a.ch.persona; if (P?.met && tierOf(P) >= 3 && !a.ch.dead && !a.hang && a.act !== 'work' && a.act !== 'sleep') out.push({ agent: a, P, name: P.name }); }
    for (const c of G.social?.contacts || []) if (!/^agent/.test(c.id) && (c.opinion || 0) >= 70 && !G.social.companions.some(x => x.contact?.id === c.id)) out.push({ contact: c, P: { id: c.id, name: c.name, trait: c.trait, opinion: c.opinion, met: true, mem: c.mem || [], female: c.female }, name: c.name });
    return out;
  }
  friendInvite() {
    const G = this.G, list = this.friends(); if (!list.length) return;
    const f = pick(list), place = this.pickPlace(f.P), spot = this.spotFor(place); if (!spot) return;
    const me = G.player().name, nm = first(f.name), ask = { coffee: `Hey ${me}! It's ${nm}. Coffee at ${spot.name}? I'm buying. Probably.`, beach: `${me}! It's ${nm}. The beach is perfect right now. Come down?`, drinks: `Hey you. It's ${nm}. Drinks at ${spot.name} tonight?` }[place];
    const voice = f.agent ? { ch: f.agent.ch, name: nm } : { prof: G.voices?.profileOf({ persona: { name: f.name, female: f.contact.female } }), name: nm };
    this.ring(nm, () => G.dialogue.play([{ ...voice, text: ask }, { ch: G.playerChar(), text: pick(['See you there.', 'Give me twenty minutes.', 'Yes. I need that.']) }], { phone: true, onDone: () => this.startHangout({ ch: f.agent?.ch, agent: f.agent, contact: f.contact, P: f.P, present: false, place, spot }) }),
      () => { G.hud.note(`You let ${nm}'s call ring out.`); if (f.agent) G.social.change(f.agent.ch, -1); });
  }
  pickPlace(P) { const h = this.G.hours; if (h >= 19 || h < 3) return 'drinks'; if (h < 11.5) return 'coffee'; return ['friendly', 'flirty', 'kind', 'tough'].includes(P?.trait) ? 'beach' : 'coffee'; }
  spotFor(place) {
    const G = this.G, pp = G.playerPos(), I = G.interiors;
    if (place === 'beach') return { x: BEACH_X + 28, z: Math.max(-560, Math.min(560, pp.z)), name: 'Solana Beach' };
    const kinds = place === 'drinks' ? ['bar', 'club'] : ['eatery', 'bakery', 'food'];
    let best = null, bd = 1e9; for (const u of I?.units || []) { if (!kinds.includes(u.kind)) continue; const d = Math.hypot(u.door.x - pp.x, u.door.z - pp.z); if (d < bd && d > 25) { bd = d; best = u; } }
    if (!best) return place === 'drinks' ? this.spotFor('beach') : null;
    return { x: best.door.x + best.face.nx * 3.2, z: best.door.z + best.face.nz * 3.2, name: best.name || 'the café', u: best };
  }
  // ---------------------------------------------------------------- hangouts
  startHangout(o) {
    const G = this.G; if (this.hang) return;
    const place = o.place || this.pickPlace(o.P), spot = o.spot || this.spotFor(place); if (!spot) return;
    const h = this.hang = { ...o, place, spot, state: 'go', t: 0, name: first(o.P.name) };
    if (o.present) { if (o.agent) { o.agent.hang = true; o.agent.path = []; } const comp = { ch: o.ch, contact: { id: o.P.id, name: o.P.name }, shootT: 1, hang: true, keep: true, name: h.name, arrived: true }; G.social.companions.push(comp); h.comp = comp; }
    G.waypoint = { x: spot.x, z: spot.z };
    G.hud.note(`${PLACE[place][0].toUpperCase() + PLACE[place].slice(1)} with ${h.name} at ${spot.name}. Waypoint set.`);
  }
  updateHang(dt) {
    const G = this.G, h = this.hang, pp = G.playerPos(), d = Math.hypot(pp.x - h.spot.x, pp.z - h.spot.z); h.t += dt;
    if (G.missions?.active && h.state === 'go') { this.end(`${h.name}: "Go, go. We'll do it another time."`); return; }
    if (h.state === 'go') {
      if (!h.present && !h.ch && d < 75) {
        if (h.agent) { const a = h.agent; a.hang = true; a.inside = false; a.path = []; h.ch = a.ch; h.ch.pos.set(h.spot.x + 1.4, 0, h.spot.z); h.ch.root.visible = true; }
        else { const c = h.contact; h.ch = G.spawnFriend(c.kind || 'male', c.tint || 0xffffff, h.spot.x + 1.4, h.spot.z); h.ch.persona = { ...h.P, job: 'friend' }; h.own = true; }
      }
      if (h.ch && !h.comp) this.idle(h.ch, dt);
      if (h.ch && d < 6.5 && !G.inCar() && Math.hypot(h.ch.pos.x - pp.x, h.ch.pos.z - pp.z) < 9) this.talkNow();
      else if (h.t > 420) { if (h.agent) G.social.change(h.agent.ch, -3); this.end(`${h.name}: "Guess you got busy. Another time."`); }
      return;
    }
    if (h.state === 'talk') this.idle(h.ch, dt);
  }
  idle(ch, dt) { const pp = this.G.playerPos(); ch.yaw = Math.atan2(pp.x - ch.pos.x, pp.z - ch.pos.z); ch.animate(dt, 0); ch.root.position.copy(ch.pos); ch.root.rotation.y = ch.yaw; }
  async talkNow() {
    const G = this.G, h = this.hang; h.state = 'talk'; G.waypoint = null;
    if (h.comp) { G.social.dismiss(h.comp); h.comp = null; }
    const scripted = G.convo.hangout(h.ch, h.place);
    let lines = scripted;
    if (h.agent && G.agents?.llm.ok) { const ai = await G.agents.dialog(h.ch, 'hangout', 8); if (ai && ai.length >= 4) lines = ai; if (this.hang !== h) return; }
    G.dialogue.play(lines, { interrupt: true, onDone: () => this.finish() });
  }
  finish() {
    const G = this.G, h = this.hang; if (!h) return;
    const P = h.ch?.persona || h.P; if (h.ch) G.social.change(h.ch, 8); G.social.remember(P, { k: 'hangout', place: h.spot.name });
    if (h.contact) { const c = G.social.contacts.find(x => x.id === h.contact.id); if (c) { c.opinion = Math.min(100, (c.opinion || 0) + 8); c.mem = P.mem; } }
    G.progress?.addXP(150); const pc = G.playerChar(); pc.health = Math.max(pc.health, 100);
    G.hud.big('GOOD TIMES', `${h.name} · ${TIER[tierOf(P)]} · health refilled`, '#ff4f8b', 3.5);
    this.end();
  }
  end(note) {
    const G = this.G, h = this.hang; if (!h) return; this.hang = null;
    if (h.comp) G.social.dismiss(h.comp);
    if (h.agent) { h.agent.hang = false; G.agents.decide(h.agent); }
    if (h.own && h.ch) { const ch = h.ch; setTimeout(() => ch.remove(), 4000); }
    if (G.waypoint && Math.hypot(G.waypoint.x - h.spot.x, G.waypoint.z - h.spot.z) < 1) G.waypoint = null;
    if (note) G.hud.note(note);
  }
  // ---------------------------------------------------------------- switching character: they tell you what they were doing
  switchLine() {
    const G = this.G, pc = G.playerChar(), name = G.player().name, where = G.agents?.off?.who?.ch === pc ? G.agents.off.where : null, h = G.hours;
    const L = { diner: ['Just finished the lunch rush. My feet are done.', 'Mama\'s pancake recipe. I finally got it right.'], beach: ['Five minutes of sun. That\'s all I wanted.', 'Watching the water. Okay. Back to work.'], garage: ['Oil change, brake job, one very angry tourist.', 'Just got a Banshee running again. Beautiful.'], marina: ['Teo is teaching me knots again. I know the knots, Teo.', 'Checking the boats. Somebody has to.'], home: [h < 8 || h > 22 ? 'I was asleep. Of course I was asleep.' : 'Finally, a minute at home.'] }[where] || [name === 'Frida' ? 'Okay. Where were we?' : 'Right. Let\'s go.'];
    G.dialogue.play([{ ch: pc, text: pick(L) }], { prio: 'main' });
  }
}
