// Social: everyone in Solana City is somebody. Each person gets a name, a personality, a mood and an opinion of
// you that changes with how you treat them. Press G to talk to anyone. Reactions to trouble depend on who they
// are: the tough ones square up, gossips film you for Glimpse, kind people help the hurt, grumps tell you off,
// nervous people run. Treat someone well and they become a friend: their number goes in your phone, they do you
// favours, and they'll come and back you up.
import * as THREE from 'three';
import { pick, rand, clamp } from './config.js';
import { tierOf, TIER } from './convo.js';
import { ITEMS } from './hands.js';

const FIRST_F = ['Lucía', 'Camila', 'Valentina', 'Maya', 'Inés', 'Gabriela', 'Nia', 'Priya', 'Sofía', 'Daniela', 'Zoe', 'Aaliyah', 'Marisa', 'Elena', 'Renata', 'Jade', 'Paloma', 'Keisha', 'Nadia', 'Rosa'];
const FIRST_M = ['Mateo', 'Diego', 'Andrés', 'Marcus', 'Javier', 'Kenji', 'Omar', 'Luis', 'Tomás', 'Dante', 'Rafael', 'Malik', 'Iván', 'Samuel', 'Bruno', 'Elijah', 'Héctor', 'Leo', 'Nico', 'Theo'];
const LAST = ['Reyes', 'Alvarez', 'Okafor', 'Castillo', 'Navarro', 'Pierre', 'Moreno', 'Kim', 'Duarte', 'Santos', 'Vega', 'Brooks', 'Ruiz', 'Delgado', 'Morales', 'Baptiste', 'Cruz', 'Ortiz', 'Hale', 'Medina'];
const TRAIT_W = [['friendly', 22], ['grumpy', 12], ['nervous', 14], ['tough', 12], ['gossip', 14], ['flirty', 9], ['hustler', 9], ['kind', 8]];
const TRAIT_START = { friendly: 55, grumpy: 30, nervous: 42, tough: 38, gossip: 48, flirty: 50, hustler: 45, kind: 58 };
export const TRAIT_LABEL = { friendly: 'Friendly', grumpy: 'Grumpy', nervous: 'Nervous', tough: 'Tough', gossip: 'Gossip', flirty: 'Flirty', hustler: 'Hustler', kind: 'Kind' };
const JOB_LABEL = { pedestrian: 'Local', staff: 'Works here', waiter: 'Waiter', customer: 'Customer', resident: 'Homeowner', friend: 'Friend' };

const SAY = {
  hello: { friendly: ['Hey there! Beautiful day, right?', 'Oh hi! You new around here?'], grumpy: ['What.', 'Make it quick.'], nervous: ['Oh! Um, hi. Can I help you?', 'S-sorry, were you talking to me?'], tough: ['You need something?', 'Talk.'], gossip: ['Oh my god, hi! Did you hear what happened on Collins?', 'Hey, you look like someone with stories.'], flirty: ['Well, hello there.', 'I was hoping you would come over.'], hustler: ['My friend! You look like you appreciate an opportunity.', 'Hey, hey. Got a minute? Time is money.'], kind: ['Hi, sweetheart. You doing okay?', 'Hello! Can I help you find something?'] },
  chat: { friendly: ['Honestly? Best city in the world. Except the traffic.', 'I just got back from the beach. You should go before sunset.'], grumpy: ['My day? The bus was late, the coffee was cold, and now you.', 'Everything is too expensive and everyone is too loud.'], nervous: ['It is fine. It is fine. I just do not like crowds.', 'I keep thinking someone is following me. Probably nothing.'], tough: ['Quiet day. I like quiet days.', 'Gym, work, sleep. Repeat.'], gossip: ['Okay, so. Marisol Duarte? Her lawyer has three boats. Three.', 'You did not hear it from me, but the Kwik Stop clerk is dating a cop.'], flirty: ['Better now that you are here.', 'I was bored. You fixed that.'], hustler: ['Business is good. Could be better. Could be great, with a partner.', 'Watches, phones, sneakers. If you need it, I know a guy.'], kind: ['My grandson starts college next week. I am so proud.', 'I feed the cats behind the bakery. Do not tell anyone.'] },
  compliment: { friendly: ['Aw, thank you! That made my day.'], grumpy: ['Hm. Okay. Thanks, I guess.'], nervous: ['Oh! Really? Thank you...'], tough: ['Yeah? Appreciate it.'], gossip: ['Stop! I am telling everyone you said that.'], flirty: ['Careful. Keep talking like that and I will want your number.'], hustler: ['Flattery! I respect it. Still not giving you a discount.'], kind: ['You are a sweet one.'] },
  rude: { friendly: ['Wow. Okay. That was uncalled for.'], grumpy: ['Same to you, pal.'], nervous: ['Please, I do not want any trouble!'], tough: ['Say that again. I dare you.'], gossip: ['Oh, this is going on Glimpse.'], flirty: ['Ugh. And you were cute, too.'], hustler: ['Bad for business, my friend. Bad for business.'], kind: ['Somebody hurt you, huh? I am sorry.'] },
  yes: ['Of course. What are friends for?', 'For you? Anything.', 'Say less. I got you.'],
  no: ['I barely know you.', 'Maybe when we are friends.', 'Not a chance.'],
  number: ['Here, put my number in your phone. Call me sometime.', 'Text me. Not too often. Okay, often is fine.'],
  noNumber: ['My number? Slow down.', 'Let us get to know each other first.'],
  greetPass: { friendly: ['Hey!', 'Morning!', 'Looking good!'], grumpy: ['Watch it.', 'Move.'], flirty: ['Hey you.'], kind: ['Have a blessed day!'], gossip: ['Is that... no way. Hi!'] },
  confront: ['Hey! What do you think you are doing?', 'You want to go? Let us go.', 'Not on my street.'],
  film: ['Oh my god, I am getting all of this.', 'This is going straight on Glimpse.', 'Are you seeing this?!'],
  help: ['Stay with me. Help is coming.', 'Somebody call an ambulance!', 'You are okay, you are okay.'],
  scold: ['Animals! This city is full of animals!', 'Unbelievable. In broad daylight!'],
  backup: ['On my way.', 'I am coming. Do not do anything stupid without me.', 'Give me two minutes.'],
  arrive: ['I am here. Who are we dealing with?', 'Okay. I have your back.'],
  bye: ['Call me if you need me.', 'Stay out of trouble. Or at least call me first.'],
  fight: ['Behind you!', 'I got this one!', 'Stay down!'],
};
const pickT = (bank, trait) => { const b = SAY[bank]; return Array.isArray(b) ? pick(b) : pick(b[trait] || b.friendly || Object.values(b)[0]); };

export class Social {
  constructor(G) {
    this.G = G; this.talk = null; this.passCd = 0; this.companions = []; this.discountUntil = 0; this.nextId = 1;
    G.save.contacts = Array.isArray(G.save.contacts) ? G.save.contacts : [];
    this.panel = document.createElement('div'); this.panel.id = 'talkPanel';
    this.panel.style.cssText = 'position:fixed;right:22px;bottom:150px;min-width:300px;max-width:380px;background:rgba(12,14,20,.86);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:14px 16px;color:#f4efe6;font:500 14px/1.45 Inter,Arial,sans-serif;display:none;z-index:40;backdrop-filter:blur(6px)';
    document.body.appendChild(this.panel);
  }
  get contacts() { return this.G.save.contacts; }
  // ---------------------------------------------------------------- personas
  persona(ch, job = 'pedestrian') {
    if (ch.persona) { if (job !== 'pedestrian' && ch.persona.job === 'pedestrian') ch.persona.job = job; return ch.persona; }
    let r = Math.random() * TRAIT_W.reduce((s, t) => s + t[1], 0), trait = 'friendly'; for (const [t, w] of TRAIT_W) { if ((r -= w) <= 0) { trait = t; break; } }
    const female = this.G.voices ? this.G.voices.profile(ch).f : /female|woman|michelle/i.test(ch.kind || '');
    return (ch.persona = { id: 'p' + (this.nextId++) + '_' + Math.floor(Math.random() * 1e5), name: pick(female ? FIRST_F : FIRST_M) + ' ' + pick(LAST), trait, job, mood: rand(-0.3, 0.6), opinion: TRAIT_START[trait] + rand(-6, 6), female, met: false });
  }
  opinionWord(o) { return o >= 85 ? 'Close friend' : o >= 70 ? 'Friend' : o >= 55 ? 'Likes you' : o >= 40 ? 'Neutral' : o >= 25 ? 'Wary' : 'Hates you'; }
  change(ch, d) { const P = this.persona(ch); P.opinion = clamp(P.opinion + d, 0, 100); this.persistRel(P); return P.opinion; }
  // ---------------------------------------------------------------- who can I talk to
  candidates() { const G = this.G; const out = []; for (const p of G.npcs.peds) if (!p.ch.dead && p.ai.mode !== 'sunbathe') out.push({ ch: p.ch, ped: p, job: 'pedestrian' }); for (const a of G.interiors?.targets() || []) if (!a.ch.dead) out.push({ ch: a.ch, actor: a, job: a.role }); for (const c of this.companions) out.push({ ch: c.ch, comp: c, job: 'friend' }); for (const a of G.agents?.list || []) if (!a.inside && !a.ch.dead && a.ch.root.visible) out.push({ ch: a.ch, agent: a, job: 'agent' }); return out; }
  nearest(r = 2.6) { const G = this.G, pc = G.playerChar(); if (!pc || G.inCar()) return null; let best = null, bd = r; for (const c of this.candidates()) { const d = Math.hypot(c.ch.pos.x - pc.pos.x, c.ch.pos.z - pc.pos.z); if (d < bd) { bd = d; best = c; } } return best; }
  // ---------------------------------------------------------------- per frame
  update(dt) {
    const G = this.G, K = G.keysOnce, pc = G.playerChar(); if (!pc) return null;
    for (const c of [...this.companions]) this.updateCompanion(c, dt);
    // passers-by notice you
    this.passCd -= dt;
    if (this.passCd <= 0 && !G.inCar() && !this.talk) { this.passCd = 2.5; for (const p of G.npcs.peds) { if (p.ch.dead || p.fleeT > 0 || p.greeted) continue; const d = Math.hypot(p.ch.pos.x - pc.pos.x, p.ch.pos.z - pc.pos.z); if (d < 3.2) { const P = this.persona(p.ch); p.greeted = true; if (SAY.greetPass[P.trait] && Math.random() < 0.55) { G.voices?.say(p.ch, pickT('greetPass', P.trait), { maxDist: 8 }); p.ch.yaw = Math.atan2(pc.pos.x - p.ch.pos.x, pc.pos.z - p.ch.pos.z); } break; } } }
    // conversation
    if (this.talk) { const r = this.updateTalk(dt, K); for (const k of ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0']) K.delete(k); return r; }
    const n = this.nearest(); if (!n) return null;
    if (K.has('KeyG')) { this.open(n); return null; }
    const P = this.persona(n.ch, n.job);
    return `<b>${P.met ? P.name : 'Someone'}</b> <span style="opacity:.7">${P.met ? TRAIT_LABEL[P.trait] + ' · ' + this.opinionWord(P.opinion) : ''}</span><br>Press <b>G</b> to talk.`;
  }
  open(n) {
    const G = this.G, P = this.persona(n.ch, n.job); G.talking = true; this.talk = { ...n, P, t: 0, busy: true };
    n.ch.yaw = Math.atan2(G.playerChar().pos.x - n.ch.pos.x, G.playerChar().pos.z - n.ch.pos.z);
    if (n.ped) { n.ped.talkFreeze = 8; }
    const lines = G.convo.greet(n.ch); P.met = true; this.persistRel(P);
    this.render(); this.say(lines, () => this.change(n.ch, 1));
  }
  close() { const G = this.G; G.talking = false; if (this.talk && G.dialogue?.cur?.opts?.talk) G.dialogue.finish(G.dialogue.cur, true); this.talk = null; this.panel.style.display = 'none'; }
  // play a spoken exchange; the menu comes back when it's over
  say(lines, after) {
    const G = this.G, T = this.talk; if (!T) return; T.busy = true; this.render();
    G.dialogue.play(lines, { interrupt: true, talk: true, onDone: () => { if (this.talk !== T) return; T.busy = false; try { after?.(); } catch (e) { console.warn(e); } this.render(); } });
  }
  reply(line) { const T = this.talk; if (!T) return; this.say([{ ch: T.ch, text: line }]); }
  you(line) { const G = this.G; G.dialogue.play([{ ch: G.playerChar(), text: line }], { interrupt: !this.talk }); }
  remember(P, m) { P.mem = (P.mem || []).concat([{ ...m, day: this.G.save.day || 0 }]).slice(-4); this.persistRel(P); }
  persistRel(P) {
    if (!P || !P.id) return; const G = this.G, c = this.contacts.find(x => x.id === P.id);
    if (c) { c.opinion = Math.round(P.opinion); c.mem = P.mem; }
    if (/^agent/.test(P.id)) { G.save.rel = G.save.rel || {}; G.save.rel[P.id] = { o: Math.round(P.opinion), met: !!P.met, mem: P.mem || [], seen: P.seen || {} }; }
    G.persist?.();
  }
  render() {
    const T = this.talk; if (!T) return; const G = this.G, P = T.P, isFriend = this.contacts.some(c => c.id === P.id), comp = this.companions.find(c => c.ch === T.ch && !c.hang);
    const hearts = '♥'.repeat(Math.round(P.opinion / 20)) + '♡'.repeat(5 - Math.round(P.opinion / 20)), tier = tierOf(P);
    let body;
    if (T.busy) body = '<div style="opacity:.6;font-size:13px">talking… <span style="opacity:.7">(Enter skips a line)</span></div>';
    else {
      const opts = comp ? [['1', 'How are you holding up?'], ['2', 'Thanks for having my back.'], ['3', 'You can head home now.']]
        : [['1', tier >= 3 ? 'Catch up' : 'Chat'], ['2', 'Compliment'], ['3', P.opinion >= 60 ? 'Ask for a favour' : 'Ask for a favour (needs Likes you)'], ['4', isFriend ? 'Already in your phone ✓' : P.opinion >= 70 ? 'Ask for their number' : 'Ask for their number (needs Friend)'], ['5', 'Be rude']];
      const job = G.empire?.active() && G.empire.openJob(), isStaff = G.empire && Object.values(G.empire.s.staff || {}).some(l => l.some(x => x.id === P.id));
      if (!comp) opts.push(['7', G.agents?.llm.ok ? 'Say anything (type, local AI)' : 'Say anything (type)']);
      if (!comp && job && !isStaff) opts.push(['6', P.opinion >= 55 ? `Offer a job at ${job.name}` : `Offer a job at ${job.name} (needs Likes you)`]);
      if (!comp) opts.push(['8', tier >= 3 ? 'Want to hang out?' : 'Hang out (needs Friend)']);
      const gift = G.hands?.holding(); if (!comp && gift && G.hands && ITEMS[gift]?.gift) opts.push(['9', `Give them the ${ITEMS[gift].name.toLowerCase()}`]);
      body = opts.map(o => `<div><b style="color:#ffc145">${o[0]}</b> ${o[1]}</div>`).join('') + `<div style="opacity:.5;font-size:12px;margin-top:8px">G or walk away to leave</div>`;
    }
    this.panel.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px"><b style="font-size:16px">${P.name}</b><span style="color:#ff4f8b;letter-spacing:2px">${hearts}</span></div>
      <div style="opacity:.65;font-size:12px;margin-bottom:8px">${TRAIT_LABEL[P.trait]} · ${P.work ? P.work[0].toUpperCase() + P.work.slice(1) : JOB_LABEL[P.job] || 'Local'} · ${TIER[tier]}${T.agent ? ' · ' + (G.agents.status(T.ch) || '') : ''}</div>` + body;
    this.panel.style.display = 'block';
  }
  updateTalk(dt, K) {
    const G = this.G, T = this.talk, pc = G.playerChar(); T.t += dt;
    if (G.typing) return null;
    if (T.ch.dead || Math.hypot(T.ch.pos.x - pc.pos.x, T.ch.pos.z - pc.pos.z) > 3.6 || G.inCar() || K.has('KeyG') || K.has('Escape')) { this.close(); return null; }
    T.ch.yaw = Math.atan2(pc.pos.x - T.ch.pos.x, pc.pos.z - T.ch.pos.z); if (T.ped) T.ped.talkFreeze = 2;
    pc.yaw += (((Math.atan2(T.ch.pos.x - pc.pos.x, T.ch.pos.z - pc.pos.z) - pc.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * Math.min(1, dt * 5); // face each other
    if (T.busy) return null;
    const P = T.P, comp = this.companions.find(c => c.ch === T.ch && !c.hang), me = { ch: pc }, them = { ch: T.ch }, tier = tierOf(P);
    const pressed = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9'].findIndex(k => K.has(k)) + 1; if (!pressed) return null;
    const ex = (a, b, after) => this.say([{ ...me, text: a }, { ...them, text: b }], after);
    if (comp) {
      if (pressed === 1) ex('How are you holding up?', pick(['Still breathing. You?', 'Better with you around.', 'I could use a coffee after this.']));
      if (pressed === 2) ex('Thanks for having my back.', pick(['Always.', 'You would do the same for me.']), () => this.change(T.ch, 3));
      if (pressed === 3) { const c = comp; ex('You can head home now.', pickT('bye'), () => { this.dismiss(c); this.close(); }); }
      return null;
    }
    if (pressed === 1) {
      const d = { friendly: 4, grumpy: 1, nervous: 2, tough: 2, gossip: 4, flirty: 3, hustler: 2, kind: 4 }[P.trait] + (P.mood > 0 ? 1 : 0);
      const scripted = () => G.convo.chat(T.ch), after = () => { this.change(T.ch, d); this.persistRel(P); if (P.trait === 'gossip' && Math.random() < 0.4) this.tip(T.ch); };
      if (T.agent && tier >= 2 && G.agents?.llm.ok) { T.busy = true; this.render(); G.agents.dialog(T.ch, 'chat', 4 + tier).then(lines => { if (this.talk === T) this.say(lines && lines.length ? lines : scripted(), after); }); }
      else this.say(scripted(), after);
    }
    else if (pressed === 2) { const d = { friendly: 5, grumpy: -1, nervous: 3, tough: 2, gossip: 4, flirty: 8, hustler: 2, kind: 5 }[P.trait]; this.say(G.convo.compliment(T.ch), () => this.change(T.ch, d)); }
    else if (pressed === 3) { if (P.opinion >= 60) ex('Could you do me a favour?', pickT('yes'), () => { this.favour(T); this.remember(P, { k: 'favour' }); }); else ex('Could you do me a favour?', pickT('no'), () => this.change(T.ch, -2)); }
    else if (pressed === 4) { if (this.contacts.some(c => c.id === P.id)) ex('Did I give you my number?', 'You already have mine, silly.'); else if (P.opinion >= 70) ex('Can I get your number?', pickT('number'), () => this.addContact(T.ch)); else ex('Can I get your number?', pickT('noNumber'), () => this.change(T.ch, -1)); }
    else if (pressed === 7) { this.typeBox(T); return null; }
    else if (pressed === 6) { const E = G.empire, job = E?.active() && E.openJob(); if (job) { if (P.opinion >= 55) ex(`How would you like a job at ${job.name}?`, pick(['Are you serious? Yes! When do I start?', 'Finally, a boss I actually like.', 'I won\'t let you down.']), () => { if (E.hire(T.ch, P, job.id)) { P.job = 'staff'; this.change(T.ch, 6); this.remember(P, { k: 'job' }); } }); else ex(`How would you like a job at ${job.name}?`, pick(['I barely know you.', 'Let\'s get to know each other first.']), () => this.change(T.ch, -1)); } }
    else if (pressed === 8) {
      if (tier < 3) ex('Want to hang out sometime?', pick(['Maybe when we know each other better.', 'Ha. Slow down, we just met.']));
      else if (G.missions.active) ex('Want to hang out?', 'You look busy. Finish whatever that is first.');
      else if (G.daily?.hang) ex('Want to hang out?', 'Aren\'t you already meeting someone?');
      else if (T.agent && T.agent.act === 'work' && T.agent.inside === false && G.agents.status(T.ch)?.startsWith('on the way to work')) ex('Want to hang out?', 'I\'m on my way to work. Call me after my shift?');
      else { const place = G.daily.pickPlace(P), word = { coffee: 'grab a coffee', beach: 'go down to the beach', drinks: 'get a drink' }[place]; ex(`Want to ${word}?`, pick(['I would love that. Lead the way.', 'Yes! I need a break.', 'Thought you\'d never ask.']), () => { const n = T; this.close(); G.daily.startHangout({ ch: n.ch, agent: n.agent, P, present: true, place }); }); }
    }
    else if (pressed === 9) { const g = G.hands?.giveTo(P); if (g) { const love = { flowers: ['For me? Nobody ever brings me flowers.', 'Oh, these are beautiful. Thank you.'], burger: ['You read my mind. I am starving.', 'A burger! You are a good person.'], can: ['Ooh, cold. Thank you!', 'Exactly what I needed.'] }[g.kind] || ['Thank you!']; ex(pick(['I got you something.', 'Here, this is for you.', 'Thought of you.']), pick(love), () => { this.change(T.ch, g.value); this.remember(P, { k: 'gift', text: g.name }); }); } }
    else if (pressed === 5) { const ped = T.ped; this.say([{ ...me, text: pick(['Get out of my way.', 'Nobody asked you.', 'You are embarrassing yourself.']) }, { ...them, text: pickT('rude', P.trait) }], () => { this.change(T.ch, -22); this.close(); if (ped) this.provoked(ped); }); }
    return null;
  }
  // free text: you type, you say it out loud, they answer out loud (local AI if available)
  typeBox(T) {
    const G = this.G; if (this.panel.querySelector('input')) return; G.typing = true;
    const box = document.createElement('div'); box.style.cssText = 'margin-top:10px;display:flex;gap:6px';
    box.innerHTML = '<input maxlength="200" placeholder="Say something, then Enter (Esc to cancel)" style="flex:1;background:#0008;border:1px solid #fff3;border-radius:8px;color:#fff;padding:8px;font:inherit">';
    this.panel.appendChild(box); const inp = box.querySelector('input'); G.unlockPointer?.(); setTimeout(() => inp.focus(), 30);
    const done = () => { G.typing = false; box.remove(); G.lockPointer?.(); };
    inp.addEventListener('keydown', async e => {
      e.stopPropagation();
      if (e.key === 'Escape') { done(); this.render(); return; }
      if (e.key !== 'Enter' || !inp.value.trim()) return;
      const text = inp.value.trim(); inp.value = ''; done();
      T.busy = true; this.render();
      G.dialogue.play([{ ch: G.playerChar(), text }], { interrupt: true, talk: true });
      const reply = await G.agents.ask(T.ch, text); if (this.talk !== T) return;
      this.remember(T.P, { k: 'said', text: text.slice(0, 60) });
      this.say([{ ch: T.ch, text: reply }], () => { this.change(T.ch, 1); setTimeout(() => { if (this.talk === T && !T.busy) this.typeBox(T); }, 50); });
    });
    inp.addEventListener('keyup', e => e.stopPropagation());
  }
  favour(T) {
    const G = this.G, P = T.P;
    if (P.job === 'staff' || P.job === 'waiter') { this.discountUntil = G.t + 600; G.hud.note(`${P.name.split(' ')[0]} will give you half price here for the next 10 minutes.`); }
    else if (P.trait === 'gossip' || P.trait === 'hustler') this.tip(T.ch);
    else if (P.trait === 'kind') { G.playerChar().health = 100; G.hud.note(`${P.name.split(' ')[0]} patched you up. Health full.`); }
    else { const cash = 40 + Math.floor(Math.random() * 120); G.cash += cash; G.audio.cash?.(); G.hud.note(`${P.name.split(' ')[0]} lent you $${cash}. Pay it forward.`); }
    this.change(T.ch, 1);
  }
  tip(ch) {
    const G = this.G; const avail = G.missions.defs.find(d => G.missions.available(d));
    if (avail && Math.random() < 0.5) { G.waypoint = { ...avail.start }; G.hud.note(`Tip: "Word is someone's looking for help. ${avail.title}." Waypoint set.`); }
    else { const cash = 60 + Math.floor(Math.random() * 180); G.cash += cash; G.audio.cash?.(); G.hud.note(`Tip paid off: a stash behind a dumpster. +$${cash}`); }
  }
  addContact(ch) {
    const P = this.persona(ch); if (this.contacts.some(c => c.id === P.id)) return;
    this.contacts.push({ id: P.id, name: P.name, trait: P.trait, female: !!P.female, job: P.job, kind: ch.kind || 'male', tint: ch.mats?.[0]?.color ? ch.mats[0].color.getHex() : 0xffffff, opinion: Math.round(P.opinion) });
    this.G.progress?.addXP(100); this.G.persist?.(); this.G.hud.big('NEW CONTACT', `${P.name} · ${TRAIT_LABEL[P.trait]} · open your phone to call`, '#ff4f8b', 4);
  }
  // ---------------------------------------------------------------- reactions to trouble (called by NPCs.scare)
  react(p, pos, victim) {
    const G = this.G, P = this.persona(p.ch), d = Math.hypot(p.ch.pos.x - pos.x, p.ch.pos.z - pos.z), armed = G.weaponDrawn();
    if (P.trait === 'tough' && !armed && d < 14) { p.ai.mode = 'confront'; p.confrontT = 10; G.voices?.say(p.ch, pick(SAY.confront), { urgent: true }); return true; }
    if (P.trait === 'gossip' && d > 6 && d < 30) { p.ai.mode = 'film'; p.filmT = rand(5, 9); p.style = 'selfie'; G.voices?.say(p.ch, pick(SAY.film), { maxDist: 18 }); return true; }
    if (P.trait === 'kind' && victim && d < 25) { p.ai.mode = 'help'; p.helpTarget = victim; p.helpT = 14; return true; }
    if (P.trait === 'grumpy' && d > 8 && Math.random() < 0.7) { G.voices?.say(p.ch, pick(SAY.scold), { maxDist: 16 }); p.fleeT = rand(3, 5); p.threat = { x: pos.x, z: pos.z }; return true; }
    return false;
  }
  provoked(p) { const G = this.G, P = this.persona(p.ch); if (P.trait === 'tough' || P.trait === 'grumpy') { p.ai.mode = 'confront'; p.confrontT = 9; } else if (P.trait === 'gossip') { p.ai.mode = 'film'; p.filmT = 6; p.style = 'selfie'; } else { p.fleeT = 6; p.threat = { x: G.playerPos().x, z: G.playerPos().z }; } }
  // ped behaviour modes driven from NPCs.updatePed; returns true when handled this frame
  updatePed(p, dt) {
    const G = this.G, ch = p.ch, pc = G.playerChar(), lerpA = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
    if (p.talkFreeze > 0) { p.talkFreeze -= dt; ch.animate(dt, 0); return true; }
    const m = p.ai.mode;
    if (m === 'confront') {
      p.confrontT -= dt; const dx = pc.pos.x - ch.pos.x, dz = pc.pos.z - ch.pos.z, d = Math.hypot(dx, dz);
      if (p.confrontT <= 0 || G.inCar() || G.weaponDrawn() || pc.dead) { p.ai.mode = 'wander'; if (G.weaponDrawn()) { p.fleeT = 6; p.threat = { x: pc.pos.x, z: pc.pos.z }; } return false; }
      ch.yaw = lerpA(ch.yaw, Math.atan2(dx, dz), 1 - Math.exp(-8 * dt));
      if (d > 1.3) { const sp = d > 4 ? 3.8 : 1.6; ch.pos.x += dx / d * sp * dt; ch.pos.z += dz / d * sp * dt; ch.animate(dt, sp); }
      else { ch.animate(dt, 0); p.punchCd = (p.punchCd || 0.6) - dt; if (p.punchCd <= 0) { p.punchCd = 1.1; G.audio.punch(); G.damagePlayer(G.diff === 'relaxed' ? 3 : 6, ch.pos); } }
      G.world.col.circle(ch.pos, ch.r); return true;
    }
    if (m === 'film') { p.filmT -= dt; ch.yaw = lerpA(ch.yaw, Math.atan2(pc.pos.x - ch.pos.x, pc.pos.z - ch.pos.z), 1 - Math.exp(-4 * dt)); const f = new THREE.Vector3(Math.sin(ch.yaw), 0, Math.cos(ch.yaw)); ch.aimDir = f.clone().multiplyScalar(0.7).add(new THREE.Vector3(0, 0.65, 0)).normalize(); ch.animate(dt, 0); if (p.filmT <= 0) { p.ai.mode = 'wander'; p.style = 'walk'; ch.aimDir = null; this.filmed = (this.filmed || 0) + 1; try { G.feed?.post?.(pick(['Just filmed something WILD downtown. You will not believe this.', 'Caught it all on camera. Solana is unhinged today.', 'Someone is going OFF on my street right now. Video soon.'])); } catch (e) { } } return true; }
    if (m === 'help') {
      p.helpT -= dt; const v = p.helpTarget?.pos || p.helpTarget?.ch?.pos; if (!v || p.helpT <= 0) { p.ai.mode = 'wander'; return false; }
      const dx = v.x - ch.pos.x, dz = v.z - ch.pos.z, d = Math.hypot(dx, dz); ch.yaw = lerpA(ch.yaw, Math.atan2(dx, dz), 1 - Math.exp(-6 * dt));
      if (d > 1.1) { ch.pos.x += dx / d * 3.2 * dt; ch.pos.z += dz / d * 3.2 * dt; ch.animate(dt, 3.2); } else { ch.animate(dt, 0); if (!p.saidHelp) { p.saidHelp = true; G.voices?.say(ch, pick(SAY.help), { maxDist: 16 }); } }
      return true;
    }
    return false;
  }
  // ---------------------------------------------------------------- companions: friends who back you up
  call(contact) {
    const G = this.G; if (this.companions.length >= 2) { G.hud.note('You already have two people with you.'); return; }
    if (this.companions.some(c => c.contact?.id === contact.id)) { G.hud.note(`${contact.name} is already with you.`); return; }
    if ((contact.opinion || 0) < 60) { G.hud.note(`${contact.name} doesn't pick up.`); return; }
    const p = G.playerPos(); let sx = p.x + 3, sz = p.z + 3; for (let k = 0; k < 12; k++) { const a = Math.random() * 6.28, r = 18 + Math.random() * 8, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r; if (G.world.col.los(p.x, p.z, x, z)) { sx = x; sz = z; break; } }
    const ch = G.spawnFriend(contact.kind || 'male', contact.tint || 0xffffff, sx, sz);
    ch.persona = { id: contact.id, name: contact.name, trait: contact.trait, female: contact.female, job: 'friend', mood: 0.5, opinion: contact.opinion, met: true, mem: contact.mem || [] };
    try { ch.attachWeapon('pistol'); } catch (e) { } ch.health = 160;
    const c = { ch, contact, shootT: 1, arrived: false, name: contact.name.split(' ')[0] }; this.companions.push(c);
    const line = pick(SAY.backup); G.dialogue.play([{ ch: G.playerChar(), text: `${c.name}, I need you.` }, { ch, name: c.name, text: line }], { phone: true });
  }
  // the other protagonist walks with you (the real character, so switching with C still works)
  callPartner(force = false) {
    const G = this.G, other = G.players[1 - G.cur]; if (!other || this.companions.some(c => c.partner)) return;
    if (!force && (G.save.trust ?? 55) < 40) { G.hud.note(`${other.name} won't come. Trust is too low.`); return; }
    let ch = other.ch, copy = false;
    if (other.car || ch.dead) { const p = G.playerPos(); ch = G.spawnFriend(ch.kind, ch.mats?.[0]?.color?.getHex?.() ?? 0xffffff, p.x + 2, p.z + 2); copy = true; }
    else if (Math.hypot(ch.pos.x - G.playerPos().x, ch.pos.z - G.playerPos().z) > 40) { const p = G.playerPos(); ch.pos.set(p.x + 6, 0, p.z + 6); }
    ch.persona = { id: 'partner', name: other.name, trait: 'tough', job: 'friend', mood: 0.6, opinion: G.save.trust ?? 55, met: true };
    ch.health = Math.max(ch.health, 100); ch.attachWeapon('smg');
    this.companions.push({ ch, contact: { id: 'partner', name: other.name }, shootT: 1, partner: true, copy, name: other.name });
    G.hud.note(`${other.name} is with you. They follow, hide when you drive, and shoot anyone who shoots at you.`);
  }
  partnerActive() { return this.companions.some(c => c.partner && !c.copy); }
  dismiss(c) {
    const i = this.companions.indexOf(c); if (i >= 0) this.companions.splice(i, 1);
    if ((c.partner && !c.copy) || c.keep) { c.ch.aimDir = null; c.ch.root.visible = true; if (c.partner) c.ch.attachWeapon(null); return; }
    setTimeout(() => c.ch.remove(), 200);
  }
  updateCompanion(c, dt) {
    const G = this.G, pc = G.playerChar(); if (!pc) return;
    if (c.partner && !c.copy && c.ch === pc) { c.ch = G.players[1 - G.cur].ch; c.name = G.players[1 - G.cur].name; c.contact.name = c.name; } // you switched with C
    const ch = c.ch;
    if (ch.dead) { ch.updateDeath?.(dt); if (!c.downNoted) { c.downNoted = true; G.hud.note(`${c.name} is down.`); if (c.contact && !c.partner) { const k = this.contacts.find(x => x.id === c.contact.id); if (k) k.opinion = Math.max(0, k.opinion - 20); } setTimeout(() => this.dismiss(c), 12000); } return; }
    const car = G.inCar();
    if (car) { ch.root.visible = false; ch.pos.set(car.pos.x, 0, car.pos.z); return; }
    if (!ch.root.visible) { ch.root.visible = true; ch.pos.set(pc.pos.x + 1.4, 0, pc.pos.z - 1.0); }
    // fight: shoot the nearest hostile
    let tgt = null, td = 32; for (const g of G.npcs.gang) { if (g.ch.dead || !g.alert) continue; const d = Math.hypot(g.ch.pos.x - ch.pos.x, g.ch.pos.z - ch.pos.z); if (d < td) { td = d; tgt = g; } }
    for (const p of G.npcs.peds) if (p.ai.mode === 'confront' && !p.ch.dead) { const d = Math.hypot(p.ch.pos.x - ch.pos.x, p.ch.pos.z - ch.pos.z); if (d < 10 && d < td) { td = d; tgt = p; } }
    c.shootT -= dt; if (c.hang) tgt = null;
    if (tgt) {
      ch.yaw = Math.atan2(tgt.ch.pos.x - ch.pos.x, tgt.ch.pos.z - ch.pos.z); ch.aimDir = new THREE.Vector3(Math.sin(ch.yaw), 0, Math.cos(ch.yaw));
      if (tgt.ai?.mode === 'confront') { if (td < 1.6 && c.shootT <= 0) { c.shootT = 0.9; G.audio.punch(); tgt.ch.health -= 40; tgt.ai.mode = 'wander'; tgt.fleeT = 6; tgt.threat = { x: ch.pos.x, z: ch.pos.z }; } else if (td >= 1.6) { const s = Math.min(td - 1.2, 3.8 * dt); ch.pos.x += Math.sin(ch.yaw) * s; ch.pos.z += Math.cos(ch.yaw) * s; } }
      else if (c.shootT <= 0) { c.shootT = 0.7 + Math.random() * 0.6; const hand = new THREE.Vector3(); (ch.bones.RightHand || ch.root).getWorldPosition(hand); const to = tgt.ch.pos.clone().setY(1.2); G.fx.tracer(hand, to); G.audio.gunshot(Math.hypot(ch.pos.x - pc.pos.x, ch.pos.z - pc.pos.z)); if (Math.random() < 0.6) { tgt.ch.health -= 34; if (tgt.ch.health <= 0) tgt.ch.die(to.clone().sub(hand).normalize()); } if (Math.random() < 0.15) G.voices?.say(ch, pick(SAY.fight), { maxDist: 20 }); }
      ch.animate(dt, 0); ch.root.position.copy(ch.pos); ch.root.rotation.y = ch.yaw; return;
    }
    ch.aimDir = null; ch.health = Math.min(160, ch.health + 4 * dt);
    // follow: a little behind and to the side
    const side = { x: -Math.cos(pc.yaw), z: Math.sin(pc.yaw) }, back = { x: -Math.sin(pc.yaw), z: -Math.cos(pc.yaw) }, k = this.companions.indexOf(c) ? -1 : 1;
    const want = { x: pc.pos.x + back.x * 1.8 + side.x * 1.2 * k, z: pc.pos.z + back.z * 1.8 + side.z * 1.2 * k };
    const dx = want.x - ch.pos.x, dz = want.z - ch.pos.z, d = Math.hypot(dx, dz);
    c.stuckT = d > 10 && !G.world.col.los(ch.pos.x, ch.pos.z, pc.pos.x, pc.pos.z) ? (c.stuckT || 0) + dt : 0; // blocked by a building: catch up out of sight
    if (d > 45 || c.stuckT > 3) { ch.pos.set(want.x, 0, want.z); c.stuckT = 0; }
    if (d > 0.4) { const sp = d > 6 ? 5.2 : d > 2 ? 2.6 : 1.3; const s = Math.min(d, sp * dt); ch.pos.x += dx / d * s; ch.pos.z += dz / d * s; ch.yaw = Math.atan2(dx, dz); ch.animate(dt, sp); G.world.col.circle(ch.pos, ch.r); if (!c.arrived && d < 3) { c.arrived = true; G.voices?.say(ch, pick(SAY.arrive)); } }
    else { ch.yaw = lerpYaw(ch.yaw, pc.yaw, dt * 3); ch.animate(dt, 0); }
    ch.root.position.copy(ch.pos); ch.root.rotation.y = ch.yaw;
  }
  targetsForCombat() { return this.companions; }
}
function lerpYaw(a, b, t) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * Math.min(1, t); }
