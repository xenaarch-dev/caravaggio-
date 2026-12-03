// Agents: Solana City's residents live their own lives. Each one has a name, a home, a job, needs (hunger, energy,
// social, fun) and money, and picks what to do next by how much each option would help right now (utility AI, the
// way Schedule 1's customers and dealers run their days). They walk the sidewalks between places, go to work, eat,
// meet their friends and talk, jog on the beach and sleep at night. The protagonist you are NOT playing does the same,
// so when you switch you find them mid-day. If the local AI (Ollama) is running, you can type to any of them and they
// answer in character; otherwise they reply from their situation.
import * as THREE from 'three';
import { navPath } from './npc.js';
import { PED_KINDS, realKind } from './characters.js';
import { tierOf } from './convo.js';
import { rand, pick, wrapAngle, BEACH_X } from './config.js';

const CAST = [
  { name: 'Marisa Delgado', trait: 'kind', g: 'f', job: 'nurse', bio: 'night-shift nurse who feeds the strays behind the bakery' },
  { name: 'Kenji Moreno', trait: 'hustler', g: 'm', job: 'phone repair', bio: 'runs a phone repair stall and always has a deal' },
  { name: 'Aaliyah Brooks', trait: 'gossip', g: 'f', job: 'barista', bio: 'barista who knows everyone\'s business on Coral Way' },
  { name: 'Héctor Vega', trait: 'grumpy', g: 'm', job: 'mechanic', bio: 'retired boxer turned mechanic, hates traffic and tourists' },
  { name: 'Paloma Reyes', trait: 'friendly', g: 'f', job: 'surf instructor', bio: 'surf instructor saving up for a van' },
  { name: 'Malik Baptiste', trait: 'tough', g: 'm', job: 'bouncer', bio: 'bouncer on Ocean Drive, secretly writes poetry' },
  { name: 'Nadia Okafor', trait: 'nervous', g: 'f', job: 'accountant', bio: 'accountant who thinks someone is cooking the books at work' },
  { name: 'Theo Castillo', trait: 'flirty', g: 'm', job: 'bartender', bio: 'bartender who remembers every drink and every face' },
  { name: 'Rosa Medina', trait: 'kind', g: 'f', job: 'florist', bio: 'florist who has lived on the same street for forty years' },
  { name: 'Dante Cruz', trait: 'hustler', g: 'm', job: 'street artist', bio: 'street artist painting murals for whoever pays' },
];
const ACT_LABEL = { sleep: 'asleep at home', work: 'at work', eat: 'getting food', social: 'meeting a friend', jog: 'jogging on the beach', relax: 'relaxing by the sea', shop: 'shopping', home: 'heading home', wander: 'out for a walk' };
const SMALLTALK = {
  work: ['Busy day. Can\'t stop long.', 'Work, work, work. You know how it is.'],
  eat: ['I\'m starving. Know anywhere good?', 'Grabbing lunch. Want anything?'],
  social: ['I\'m meeting a friend. We haven\'t talked in ages.', 'Running late to see a friend!'],
  jog: ['Can\'t talk, keeping my pace!', 'Five more kilometres. Wish me luck.'],
  relax: ['Best part of my day, right here.', 'Look at that water. Who needs anything else?'],
  home: ['Long day. Heading home.', 'All I want is my couch.'],
  wander: ['Just walking. Clears my head.', 'Nice evening for a walk, huh?'],
  shop: ['Treating myself today.', 'I need new shoes. Badly.'],
};

export class Agents {
  constructor(G) {
    this.G = G; this.list = []; this.ready = false; this.llm = { ok: null, model: null, checking: false }; this.t = 0;
  }
  // build the residents once the interiors (homes and workplaces) exist
  init() {
    const G = this.G, I = G.interiors; if (!I || this.ready) return;
    const listed = (window.__PED_LIST || []).length; if ((!listed || PED_KINDS.length < Math.min(listed, 12)) && G.t < 90) return; // wait for the ped models (slow machines load them late)
    this.ready = true;
    const houses = I.units.filter(u => u.kind === 'house'), shops = I.units.filter(u => u.kind !== 'house');
    const peds = (window.__PED_LIST || []);
    CAST.forEach((c, k) => {
      const home = houses[(k * 37 + 11) % houses.length], work = shops[(k * 53 + 7) % shops.length];
      const kinds = peds.filter(p => p.g === c.g && PED_KINDS.includes(p.id)).map(p => p.id); const kind = kinds.length ? kinds[(k * 3) % kinds.length] : realKind(c.g === 'f' ? 'female' : 'male', c.g);
      const pos = this.doorOut(home); const ch = G.spawnFriend(kind, 0xffffff, pos.x, pos.z);
      ch.persona = { id: 'agent' + k, name: c.name, trait: c.trait, job: 'agent', mood: 0.3, opinion: 45 + Math.random() * 15, female: c.g === 'f', met: false, bio: c.bio, work: c.job };
      const a = { ch, c, k, home, work, needs: { hunger: rand(0.2, 0.6), energy: rand(0.5, 0.9), social: rand(0.2, 0.7), fun: rand(0.2, 0.7) }, money: rand(100, 600), act: 'wander', path: [], target: null, inside: false, stayT: 0, friend: null, chatT: 0, startH: 8 + (k % 4), shiftLen: 7 + (k % 3) };
      const saved = G.save.rel?.['agent' + k]; if (saved) Object.assign(ch.persona, { opinion: saved.o, met: saved.met, mem: saved.mem || [], seen: saved.seen || {} });
      this.list.push(a); this.decide(a, true);
    });
    // friendships: pairs who meet up
    for (let k = 0; k < this.list.length; k++) this.list[k].friend = this.list[(k + 3) % this.list.length];
    this.checkLLM();
  }
  doorOut(u) { return { x: u.door.x + u.face.nx * 2.2, z: u.door.z + u.face.nz * 2.2 }; }
  // ---------------------------------------------------------------- utility AI: what helps most right now?
  decide(a, first) {
    const h = this.G.hours, n = a.needs, working = h >= a.startH && h < a.startH + a.shiftLen;
    const night = h >= 23 || h < 6.5;
    const score = {
      sleep: night ? 1.2 + (1 - n.energy) : (1 - n.energy) * 0.6,
      work: working ? 1.0 + (a.money < 150 ? 0.4 : 0) : 0,
      eat: n.hunger * 1.3,
      social: n.social * 1.0 * (night ? 0.3 : 1),
      jog: n.fun * 0.7 * (h > 6 && h < 10 || h > 17 && h < 20 ? 1.3 : 0.5) * (a.c.trait === 'tough' || a.c.trait === 'friendly' ? 1.3 : 1),
      relax: n.fun * 0.8 * (night ? 0.2 : 1),
      shop: (a.money > 300 ? 0.5 : 0.1) * n.fun,
      wander: 0.25,
    };
    let best = 'wander', bv = -1; for (const [k, v] of Object.entries(score)) { const vv = v + Math.random() * 0.15; if (vv > bv) { bv = vv; best = k; } }
    a.act = best; a.inside = false; a.ch.root.visible = true;
    const G = this.G, I = G.interiors;
    let dest;
    if (best === 'sleep' || best === 'home') dest = this.doorOut(a.home);
    else if (best === 'work') dest = this.doorOut(a.work);
    else if (best === 'eat') { const eats = I.units.filter(u => u.kind === 'eatery' || /cafe|diner|food/i.test(u.name || '')); const e = eats.length ? eats.sort((x, y) => Math.hypot(x.door.x - a.ch.pos.x, x.door.z - a.ch.pos.z) - Math.hypot(y.door.x - a.ch.pos.x, y.door.z - a.ch.pos.z))[0] : a.work; a.eatery = e; dest = this.doorOut(e); }
    else if (best === 'shop') { const shops = I.units.filter(u => u.kind !== 'house'); const s = shops[Math.floor(Math.random() * shops.length)]; a.shop = s; dest = this.doorOut(s); }
    else if (best === 'social') { const f = a.friend; const meet = this.meetSpot(a, f); dest = meet; if (f && f.act !== 'work' && f.act !== 'sleep') { f.act = 'social'; f.inside = false; f.ch.root.visible = true; f.meet = meet; f.path = this.route(f.ch.pos, { x: meet.x + 1.4, z: meet.z }); f.target = { x: meet.x + 1.4, z: meet.z }; } a.meet = meet; }
    else if (best === 'jog' || best === 'relax') dest = { x: BEACH_X + rand(10, 40), z: rand(-500, 500) };
    else dest = { x: a.ch.pos.x + rand(-120, 120), z: a.ch.pos.z + rand(-120, 120) };
    a.target = dest; a.path = this.route(a.ch.pos, dest);
    if (first && best === 'sleep') this.arrive(a);
  }
  meetSpot(a, f) { const p = f ? { x: (a.ch.pos.x + f.ch.pos.x) / 2, z: (a.ch.pos.z + f.ch.pos.z) / 2 } : a.ch.pos; const spots = [{ x: BEACH_X + 14, z: -120 }, { x: BEACH_X + 14, z: 160 }, { x: 0, z: 0 }, { x: -270, z: 180 }, { x: 180, z: -270 }]; return spots.sort((x, y) => Math.hypot(x.x - p.x, x.z - p.z) - Math.hypot(y.x - p.x, y.z - p.z))[0]; }
  // walk the sidewalks: road A* corners, nudged onto the pavement
  route(from, to) { let pts; try { pts = navPath(from.x, from.z, to.x, to.z); } catch (e) { pts = []; } const out = pts.slice(0, -1).map(p => ({ x: p.x + 8, z: p.z + 8 })); out.push({ x: to.x, z: to.z }); return out; }
  arrive(a) {
    const n = a.needs;
    if (a.act === 'sleep' || a.act === 'home') { a.inside = true; a.stayT = a.act === 'sleep' ? 99 : rand(20, 60); }
    else if (a.act === 'work') { a.inside = true; a.stayT = 9999; }
    else if (a.act === 'eat') { a.inside = true; a.stayT = rand(20, 45); n.hunger = 0; a.money -= 15; }
    else if (a.act === 'shop') { a.inside = true; a.stayT = rand(15, 40); n.fun = Math.max(0, n.fun - 0.4); a.money -= 40; }
    else if (a.act === 'social') { a.stayT = rand(40, 80); a.chatT = 1; }
    else if (a.act === 'jog') { a.stayT = rand(30, 60); a.jogDir = Math.random() < 0.5 ? 1 : -1; }
    else if (a.act === 'relax') { a.stayT = rand(40, 90); }
    else a.stayT = rand(5, 15);
    if (a.inside) a.ch.root.visible = false;
  }
  // ---------------------------------------------------------------- per frame
  update(dt) {
    const G = this.G; if (!this.ready) { if (G.interiors) this.init(); return; }
    const hDt = dt / 120; // game hours passed this frame (a day is 48 real minutes)
    const pc = G.playerChar(); const talking = G.social?.talk?.ch;
    for (const a of this.list) {
      const ch = a.ch; if (ch.dead) { ch.updateDeath?.(dt); continue; }
      if (a.hang) continue; // out with you: the hangout moves them
      const n = a.needs; n.hunger = Math.min(1, n.hunger + hDt * 0.06); n.energy = Math.max(0, n.energy - hDt * (a.inside && a.act === 'sleep' ? -0.15 : 0.04)); n.social = Math.min(1, n.social + hDt * 0.05); n.fun = Math.min(1, n.fun + hDt * 0.04);
      if (a.act === 'work' && a.inside) a.money += hDt * 25;
      const near = pc && Math.hypot(ch.pos.x - pc.pos.x, ch.pos.z - pc.pos.z) < 240;
      if (talking === ch) continue; // standing still for the conversation
      // inside a building: wait it out
      if (a.inside) {
        a.stayT -= dt; const h = G.hours, workOver = a.act === 'work' && !(h >= a.startH && h < a.startH + a.shiftLen), wake = a.act === 'sleep' && h >= 6.5 && h < 23 && n.energy > 0.6;
        if (a.act === 'sleep' && n.energy > 0.95 && h >= 6) a.stayT = 0;
        if (a.stayT <= 0 || workOver || wake) { const u = a.act === 'work' ? a.work : a.act === 'eat' ? a.eatery : a.act === 'shop' ? a.shop : a.home; const o = this.doorOut(u || a.home); ch.pos.set(o.x, 0, o.z); this.decide(a); }
        continue;
      }
      // walking a route
      if (a.path.length) {
        const t = a.path[0], dx = t.x - ch.pos.x, dz = t.z - ch.pos.z, d = Math.hypot(dx, dz);
        const sp = a.act === 'jog' ? 3.4 : a.act === 'social' && a.friend && Math.hypot(a.friend.ch.pos.x - ch.pos.x, a.friend.ch.pos.z - ch.pos.z) < 30 ? 1.5 : 1.45;
        if (d < 1.2) { a.path.shift(); if (!a.path.length) this.arrive(a); }
        else {
          const step = Math.min(d, sp * dt * (near ? 1 : 4)); // far from you they get there faster, nobody is watching
          ch.pos.x += dx / d * step; ch.pos.z += dz / d * step; ch.yaw += wrapAngle(Math.atan2(dx, dz) - ch.yaw) * Math.min(1, dt * 6);
          if (near) { G.world.col.circle(ch.pos, ch.r); ch.animate(dt, sp); ch.root.position.copy(ch.pos); ch.root.rotation.y = ch.yaw; }
          if (near && pc && !G.inCar() && ch.persona?.met && ch.persona.opinion >= 55 && G.t > (a.greetAt || 0) && Math.hypot(ch.pos.x - pc.pos.x, ch.pos.z - pc.pos.z) < 4.5 && !G.social?.talk) { a.greetAt = G.t + 240; G.dialogue?.play(G.convo.passBy(ch), { prio: 'ambient', maxDist: 10 }); }
          else { ch.root.position.copy(ch.pos); }
          a.stuckT = d > (a.lastD || 0) - 0.01 ? (a.stuckT || 0) + dt : 0; a.lastD = d; if (a.stuckT > 4) { ch.pos.set(t.x, 0, t.z); a.stuckT = 0; }
        }
        continue;
      }
      // doing the activity in place
      a.stayT -= dt;
      if (a.act === 'jog') { const sp = 3.2; ch.pos.z += sp * dt * a.jogDir; ch.yaw = a.jogDir > 0 ? 0 : Math.PI; if (Math.abs(ch.pos.z) > 600) a.jogDir *= -1; if (near) ch.animate(dt, sp); n.fun = Math.max(0, n.fun - dt * 0.004); }
      else if (a.act === 'social') {
        const f = a.friend; if (f && !f.inside && Math.hypot(f.ch.pos.x - ch.pos.x, f.ch.pos.z - ch.pos.z) < 3) { ch.yaw += wrapAngle(Math.atan2(f.ch.pos.x - ch.pos.x, f.ch.pos.z - ch.pos.z) - ch.yaw) * Math.min(1, dt * 4); n.social = Math.max(0, n.social - dt * 0.006);
          a.chatT -= dt; if (a.chatT <= 0 && near && (f.friend !== a || a.k < f.k) && pc && Math.hypot(ch.pos.x - pc.pos.x, ch.pos.z - pc.pos.z) < 18) { const D = G.dialogue; if (D && !D.cur && !G.director?.active) { if (D.amb) D.stop(D.amb); a.chatT = D.play(G.convo.between(a, f), { prio: 'ambient', maxDist: 18 }) ? rand(22, 38) : 2; } else a.chatT = 2; } }
        if (near) ch.animate(dt, 0);
      } else { n.fun = Math.max(0, n.fun - dt * 0.003); n.energy = Math.min(1, n.energy + dt * 0.001); if (near) ch.animate(dt, 0); }
      ch.root.position.copy(ch.pos); ch.root.rotation.y = ch.yaw;
      if (a.stayT <= 0) this.decide(a);
    }
    this.updateOffDuty(dt);
  }
  // the protagonist you're not playing lives their day too (unless they're backing you up or driving)
  updateOffDuty(dt) {
    const G = this.G, other = G.players?.[1 - G.cur]; if (!other || other.car || G.social?.partnerActive?.() || other.ch.dead) return;
    const o = this.off = this.off && this.off.who === other ? this.off : { who: other, path: [], stayT: 5, act: 'idle' };
    const ch = other.ch, pc = G.playerChar(), near = pc && Math.hypot(ch.pos.x - pc.pos.x, ch.pos.z - pc.pos.z) < 240;
    if (o.path.length) {
      const t = o.path[0], dx = t.x - ch.pos.x, dz = t.z - ch.pos.z, d = Math.hypot(dx, dz);
      if (d < 1.2) { o.path.shift(); if (!o.path.length) o.stayT = rand(40, 120); }
      else { const step = Math.min(d, 1.5 * dt * (near ? 1 : 4)); ch.pos.x += dx / d * step; ch.pos.z += dz / d * step; ch.yaw += wrapAngle(Math.atan2(dx, dz) - ch.yaw) * Math.min(1, dt * 6); if (near) { G.world.col.circle(ch.pos, ch.r); ch.animate(dt, 1.5); } ch.root.position.copy(ch.pos); ch.root.rotation.y = ch.yaw; }
      return;
    }
    o.stayT -= dt; if (near) ch.animate(dt, 0);
    if (o.stayT > 0) return;
    // where would they go? Frida: the diner, the beach, home. Rafa: the garage, the marina, home.
    const h = G.hours, I = G.interiors, diner = I?.units.find(u => u.name === "Hopper's Diner"), garage = G.world.pois.find(p => p.type === 'garage'), safe = other.safe?.pos;
    const isFrida = /frida/i.test(other.name);
    const opts = h >= 23 || h < 7 ? [safe] : isFrida ? [diner && this.doorOut(diner), { x: BEACH_X + 12, z: rand(-300, 300) }, safe] : [garage && { x: garage.pos.x, z: garage.pos.z + 4 }, G.world.marina && { x: G.world.marina.x, z: G.world.marina.z - 8 }, safe];
    const dest = pick(opts.filter(Boolean)) || safe; if (!dest) return;
    o.where = dest === safe ? 'home' : dest === opts[0] ? (isFrida ? 'diner' : 'garage') : (isFrida ? 'beach' : 'marina');
    o.act = dest === safe ? 'home' : 'out'; o.path = this.route(ch.pos, dest);
  }
  status(ch) { const a = this.list.find(x => x.ch === ch); return a ? (a.path.length ? (a.act === 'sleep' || a.act === 'home' ? 'heading home' : a.act === 'work' ? `on the way to work (${a.c.job})` : `on the way: ${ACT_LABEL[a.act]}`) : ACT_LABEL[a.act]) : null; }
  agentOf(ch) { return this.list.find(x => x.ch === ch); }
  // ---------------------------------------------------------------- local AI (Ollama on this computer)
  async checkLLM() {
    if (this.llm.checking) return; if (!/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) { this.llm.ok = false; return; } // only when run from this computer (desktop launcher)
    this.llm.checking = true;
    try { const r = await fetch('http://127.0.0.1:11434/api/tags', { signal: AbortSignal.timeout(1500) }); const j = await r.json(); const names = (j.models || []).map(m => m.name); this.llm.model = names.find(n => /llama3|qwen|mistral|gemma|phi/i.test(n)) || names[0] || null; this.llm.ok = !!this.llm.model; }
    catch (e) { this.llm.ok = false; }
    this.llm.checking = false;
  }
  // a whole spoken exchange written by the local AI: knows who they are, what they're doing, how close you are, what you said before
  async dialog(ch, kind = 'chat', n = 6) {
    const G = this.G, P = ch.persona || {}, a = this.agentOf(ch), me = G.player().name, act = a ? ACT_LABEL[a.act] : 'out and about';
    if (!this.llm.ok) return null;
    const close = ['a stranger', 'an acquaintance', 'someone they like', 'a friend', 'a close friend'][tierOf(P)];
    const mem = (P.mem || []).map(m => m.k === 'said' ? `${me} once told them "${m.text}"` : m.k === 'hangout' ? `they hung out at ${m.place}` : m.k).join('; ');
    const sys = `Write a short spoken conversation for a crime game set in Solana City, a sunny Florida-style city. Characters: ${P.name} (${P.trait}, works as ${P.work || 'a local'}, ${P.bio || ''}; right now ${act}) and ${me} (${me === 'Frida' ? 'Frida Ortega, who runs her family diner, Hopper\'s, and plans the jobs' : 'Rafa Quintero, driver and mechanic who runs the Docks Garage'}). ${me} is ${close} to ${P.name.split(' ')[0]}. What ${me} is dealing with: ${G.convo?.myDay() || ''}. ${mem ? 'Shared history: ' + mem + '.' : ''} Write exactly ${n} lines, alternating, starting with ${me}. Each line: NAME: text. Natural, warm, specific, under 20 words per line. No stage directions, no emojis.`;
    try {
      const r = await fetch('http://127.0.0.1:11434/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(9000), body: JSON.stringify({ model: this.llm.model, stream: false, options: { temperature: 0.85, num_predict: 60 * n }, messages: [{ role: 'system', content: sys }, { role: 'user', content: kind === 'hangout' ? 'They are hanging out together, catching up properly.' : 'They bump into each other and chat.' }] }) });
      const j = await r.json(), first = P.name.split(' ')[0].toLowerCase(), out = [];
      for (const raw of String(j.message?.content || '').split('\n')) {
        const m = raw.replace(/[*_#<>]/g, '').match(/^\s*([A-Za-zÀ-ÿ' ]{2,30}):\s*(.+)$/); if (!m) continue;
        const who = m[1].trim().toLowerCase(), text = m[2].replace(/\([^)]*\)/g, '').trim().slice(0, 220); if (!text) continue;
        if (who.startsWith(me.toLowerCase())) out.push({ ch: G.playerChar(), text }); else if (who.includes(first) || who.includes(P.name.toLowerCase())) out.push({ ch, text });
      }
      return out.length >= 2 ? out.slice(0, n + 2) : null;
    } catch (e) { return null; }
  }
  async ask(ch, text) {
    const G = this.G, P = ch.persona || {}, a = this.agentOf(ch), act = a ? ACT_LABEL[a.act] : 'out and about';
    const clean = String(text).replace(/[<>]/g, '').slice(0, 240);
    if (this.llm.ok) {
      const sys = `You are ${P.name || 'a local'}, a resident of Solana City, a sunny Florida-style city in a crime game. Personality: ${P.trait || 'friendly'}. ${P.bio ? 'About you: ' + P.bio + '.' : ''} Right now you are ${act}. You feel ${P.opinion >= 70 ? 'warm toward' : P.opinion >= 45 ? 'neutral about' : 'suspicious of'} the person talking to you, ${G.player().name}. Reply in character in one or two short spoken sentences, casual, no stage directions, no emojis. Never give real-world instructions for crimes or weapons.`;
      try {
        const r = await fetch('http://127.0.0.1:11434/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(20000), body: JSON.stringify({ model: this.llm.model, stream: false, options: { temperature: 0.8, num_predict: 80 }, messages: [{ role: 'system', content: sys }, { role: 'user', content: clean }] }) });
        const j = await r.json(); const out = String(j.message?.content || '').replace(/[*_#<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 260);
        if (out) return out;
      } catch (e) { this.llm.ok = false; }
    }
    const k = a ? a.act : 'wander';
    if (/how are you|how's it going|how you doing/i.test(clean)) return pick(['Can\'t complain. Well, I can, but I won\'t.', 'Better now. Thanks for asking.', 'Tired, but alive!']);
    if (/name/i.test(clean)) return `I'm ${(P.name || 'nobody').split(' ')[0]}. ${P.work ? 'I work as a ' + P.work + '.' : ''}`;
    if (/job|work/i.test(clean)) return P.work ? `I'm a ${P.work}. ${P.bio ? 'Basically, I\'m the ' + P.bio + '.' : ''}` : 'This and that.';
    return pick(SMALLTALK[k] || SMALLTALK.wander);
  }
}
