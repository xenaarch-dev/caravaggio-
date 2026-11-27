// Voices: people actually speak. Uses the browser's speech engine (Edge and Chrome on Windows ship natural
// sounding neural voices), gives every character a stable voice, pitch and pace, fades with distance, shows a
// speech bubble as a subtitle, and never talks over itself. Story scenes are voiced per cast member.
const FEMALE = /(female|woman|zira|aria|jenny|michelle|sonia|libby|maisie|natasha|samantha|victoria|karen|moira|tessa|fiona|susan|hazel|heera|linda|catherine|elvira|dalia|paloma|helena|sabina|emma|ava\b|salli|joanna|kendra|kimberly|ivy|clara|sara|nancy|amber|ashley|cora|elizabeth|jane|monica|catalina|camila|lupe|molly|neerja|leah|luna|emily|hollie|abbi|bella|olivia|elsie|yan|google us english)/i;
const MALE = /(\bmale|\bman\b|david|mark|guy|ryan|thomas|daniel|alex|fred|george|james|eric|christopher|roger|davis|tony|brian|jason|andrew|brandon|steffan|jorge|alvaro|pablo|raul|enrique|matthew|joey|justin|kevin|liam|william|mitchell|connor|prabhat|ravi|richard|sean|wayne|luke|sam\b|chilemba|abeo|elliot|noah|ethan|oliver|alfie)/i;
// tags out, repeatedly, then any stray angle brackets: safe plain text for speech
export function plainText(s) { s = String(s ?? ''); let prev; do { prev = s; s = s.replace(/<[^<>]*>/g, ''); } while (s !== prev); return s.replace(/[<>]/g, ''); }
const pickR = (a, r) => a[Math.floor(r * a.length) % a.length];
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };

export const LINES = {
  greet: {
    eatery: ['Hi there! What can I get started for you?', 'Welcome in! Sit anywhere you like.', 'Hey, hungry? Menu is right above me.', 'Buenas! What are we having today?'],
    food: ['Hey! Tacos are fresh off the grill.', 'What can I get you, amigo?', 'Order here when you are ready!'],
    bakery: ['Hi! Pastelitos just came out of the oven.', 'Welcome! Anything sweet today?'],
    bar: ['What are you drinking?', 'Evening. First round is the hardest.', 'Pull up a stool.'],
    store: ['Evening.', 'Let me know if you need anything.', 'Lottery machine is down, just so you know.'],
    shop: ['Hi! Let me know if you need a size.', 'Welcome in, take your time.', 'Everything on that wall is twenty percent off.'],
    clinic: ['Take a number and have a seat, please.', 'Is this an emergency?'],
    service: ['Have a seat, I will be right with you.', 'Walk-in? Give me five minutes.'],
    mall: ['Welcome to the Galleria!'],
  },
  order: {
    eatery: ['Can I get a cortadito and a guava pastelito?', 'Two eggs, over easy, and a coffee please.', 'Just an iced latte, thanks.', 'The Cubano. Extra pickles.', 'What is good today?'],
    food: ['Three al pastor, please. Extra lime.', 'Arepa reina and a horchata.', 'One ceviche cup to go.'],
    bakery: ['Two croquetas and a café con leche.', 'Can I get a dozen pastelitos for the office?'],
    bar: ['A mojito, please.', 'Whatever is on tap.', 'Rum and coke. Make it strong.'],
    store: ['Just this, and a pack of gum.', 'Pump four, twenty bucks.', 'Do you sell phone chargers?'],
    shop: ['Do you have this in a medium?', 'I will take these.', 'Can I return this if it does not fit?'],
    clinic: ['I have an appointment at three.', 'My cousin was brought in this morning.'],
  },
  thanks: ['Enjoy!', 'There you go. Have a good one.', 'Thanks, come back soon!', 'Gracias, see you next time.'],
  waiter: { ask: ['Hi folks, ready to order?', 'Can I start you off with something to drink?'], serve: ['Here you go. Careful, the plate is hot.', 'Enjoy your meal!', 'Anything else I can get you?'] },
  chat: [
    ['Did you hear about the Kwik Stop on Biscayne?', 'The robbery? Everybody heard. Two masks, in and out.'],
    ['Traffic on the causeway was insane this morning.', 'It is always insane. That is the causeway.'],
    ['My landlord sold to Duarte Living.', 'Of course he did. Everybody is selling to Duarte.'],
    ['Are you going to the boat show this weekend?', 'With what money? I am going to look at boats I cannot afford.'],
    ['That new place on Ocean Drive is overrated.', 'You say that about everywhere.'],
    ['Someone posted a duffel bag full of cash on Glimpse.', 'Fake. It is always fake.'],
    ['I am thinking of moving to Palmira Key.', 'On a barista salary? Bold.'],
    ['Did you see the cops chasing that pink car last night?', 'Pink? Who robs a bank in a pink car?'],
    ['My cousin swears he saw Rafa Quintero at the docks.', 'Your cousin swears a lot of things.'],
    ['This weather is perfect.', 'Give it ten minutes. Then it rains sideways.'],
    ['Have you tried the Solana Link yet?', 'The tram? Two dollars to sit next to a man eating ceviche. No thank you.'],
    ['I have a job interview at the Galleria tomorrow.', 'Wear the blue shirt. Trust me.'],
  ],
  panic: ['He has a gun!', 'Everybody get down!', 'Somebody call the police!', 'Oh my god, run!', 'Dios mío!'],
  witness: ['Oh my god! Somebody help!', 'Is he breathing?!', 'Call an ambulance!'],
  hurt: ['Ow! What is wrong with you?', 'Hey! Back off!'],
  resident: ['Hey! Who let you in? Get out of my house!', 'Oye! This is a private home. Out!', 'I am calling the cops if you do not leave. Now.'],
};
const CAST_VOICE = { teo: { f: false, pitch: 0.92, rate: 1.0, prefer: ['Roger', 'Christopher', 'Mark'] }, marisol: { f: true, pitch: 0.9, rate: 0.92, prefer: ['Michelle', 'Aria'] }, brandt: { f: true, pitch: 0.98, rate: 1.06, prefer: ['Aria', 'Jenny', 'Zira'] }, artemisia: { f: true, pitch: 0.94, rate: 0.9 }, radio: { f: false, pitch: 1.0, rate: 1.2 }, frida: { f: true, pitch: 1.08, rate: 1.04, prefer: ['Ava Online', 'Emma Online', 'Jenny', 'Google US English', 'Zira'] }, rafa: { f: false, pitch: 0.86, rate: 0.98, prefer: ['Andrew Online', 'Brian Online', 'Guy', 'Google UK English Male', 'David'] }, digit7: { f: true, pitch: 1.2, rate: 1.1 }, static: { f: false, pitch: 0.95, rate: 1.12, prefer: ['Eric', 'Steffan', 'Mark'] }, mama: { f: true, pitch: 0.95, rate: 0.92, prefer: ['Michelle', 'Aria'] }, duarte: { f: false, pitch: 0.78, rate: 0.9, prefer: ['Roger', 'Christopher'] }, ines: { f: true, pitch: 1.0, rate: 1.0, prefer: ['Emma Online', 'Aria'] }, dispatch: { f: true, pitch: 1.0, rate: 1.15 }, dax: { f: false, pitch: 0.8, rate: 0.94, prefer: ['Christopher', 'Guy', 'David'] }, celeste: { f: true, pitch: 0.9, rate: 0.93, prefer: ['Libby', 'Sonia', 'Google UK English Female'] } };

export class Voices {
  constructor(G) {
    this.G = G; this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null; this.voices = []; this.busyUntil = 0; this.queue = [];
    this.enabled = G.save.voices !== false;
    if (this.synth) {
      const load = () => {
        const all = this.synth.getVoices(), en = all.filter(v => /^en/i.test(v.lang) && !/\bana\b|junior|child|whisper|bubbles|bells|zarvox|trinoids|novelty/i.test(v.name));
        const natural = en.filter(v => /natural|neural|online|google|premium|enhanced/i.test(v.name)), pool = natural.length >= 6 ? natural : en;
        const usFirst = l => { const us = l.filter(v => /en-US/i.test(v.lang)); return us.length >= 4 ? us : us.length >= 2 ? us.concat(l.filter(v => !/en-US/i.test(v.lang)).slice(0, 2)) : l; }; // Solana is Florida: American voices first
        const f = pool.filter(v => FEMALE.test(v.name)), m = pool.filter(v => MALE.test(v.name) && !FEMALE.test(v.name));
        this.voices = { f: usFirst(f), m: usFirst(m), any: pool, all: en, es: all.filter(v => /^es/i.test(v.lang)), natural: natural.length >= 6 };
      };
      load(); this.synth.onvoiceschanged = load;
    }
  }
  toggle() { this.enabled = !this.enabled; this.G.save.voices = this.enabled; this.G.persist?.(); if (!this.enabled) this.synth?.cancel(); return this.enabled; }
  profile(ch) {
    if (ch._voice) return ch._voice;
    const r = Math.random(), female = /female|woman|michelle|girl/i.test(ch.kind || '') || (!/male|man|soldier|xbot/i.test(ch.kind || '') && r < 0.5);
    return (ch._voice = { f: female, pitch: (female ? 1.05 : 0.88) + (Math.random() - 0.5) * 0.25, rate: 0.94 + Math.random() * 0.16, seed: Math.random() });
  }
  // the same person always sounds the same: voice, pitch and pace come from their name
  profileOf(ch) {
    const G = this.G, pl = G.players?.find(p => p.ch === ch); if (pl) return this.castProfile(pl.name);
    const P = ch.persona, key = P ? (P.name || P.id) : null; if (!key) return this.profile(ch);
    if (ch._voice && ch._voiceKey === key) return ch._voice;
    const f = typeof P.female === 'boolean' ? P.female : this.profile(ch).f, nat = this.voices?.natural, spread = nat ? 0.1 : 0.24;
    ch._voiceKey = key; return (ch._voice = { f, pitch: (f ? 1.03 : 0.92) + (hash(key + 'p') - 0.5) * spread, rate: 0.96 + hash(key + 'r') * 0.12, seed: hash(key) });
  }
  castProfile(name) { const key = String(name || '').toLowerCase(); const c = CAST_VOICE[key] || { f: hash(key) < 0.5, pitch: 0.92 + hash(key + 'p') * 0.2, rate: 1 }; const nat = this.voices?.natural; return { ...c, pitch: nat && c.prefer ? 1 + (c.pitch - 1) * 0.3 : c.pitch, rate: nat && c.prefer ? 1 + (c.rate - 1) * 0.5 : c.rate, seed: hash(key + 'v') }; }
  speakLine(text, p, vol = 1, onEnd) {
    if (!this.enabled || !this.synth || !this.voices?.any?.length) return false;
    try {
      this.synth.cancel(); const u = new SpeechSynthesisUtterance(text); const v = this.pickVoice(p); if (v) { u.voice = v; u.lang = v.lang; }
      u.pitch = Math.max(0.1, Math.min(2, p.pitch)); u.rate = p.rate; u.volume = Math.min(1, vol) * (this.G.audio?.voiceVol ?? 0.95);
      let tries = 0;
      u.onend = () => onEnd?.();
      u.onerror = e => { // online neural voices sometimes fail on the first request: retry, then fall back to a local voice
        if (e?.error === 'synthesis-failed' && tries < 2) { tries++; const r = new SpeechSynthesisUtterance(text); r.pitch = u.pitch; r.rate = u.rate; r.volume = u.volume; const loc = tries > 1 ? (this.voices.all || []).find(x => !/online|natural|google/i.test(x.name) && (p.f ? FEMALE : MALE).test(x.name)) : v; if (loc) { r.voice = loc; r.lang = loc.lang; } r.onend = u.onend; r.onerror = u.onerror; setTimeout(() => this.synth.speak(r), 60); return; }
        onEnd?.();
      };
      this.synth.speak(u); return true;
    } catch (e) { return false; }
  }
  pickVoice(p) {
    const V = this.voices; if (!V || !V.any) return null;
    if (p.prefer) for (const want of p.prefer) { const v = V.any.find(x => x.name.includes(want)) || (V.all || []).find(x => x.name.includes(want)); if (v) return v; }
    // everyone else: never borrow Frida's or Rafa's voice
    if (!V.reserved) V.reserved = ['frida', 'rafa'].map(k => { const c = CAST_VOICE[k]; for (const w of c.prefer || []) { const v = V.any.find(x => x.name.includes(w)); if (v) return w.split(' ')[0]; } return null; }).filter(Boolean); // first names, so 'Ava Multilingual' is reserved too
    let list = (p.f ? V.f : V.m); list = list && list.length ? list : V.any; const free = list.filter(v => !V.reserved.some(w => v.name.includes(w)));
    return pickR(free.length ? free : list, p.seed);
  }
  // a character says something: bubble always, voice if close and the line isn't drowned by another
  say(ch, text, o = {}) {
    if (!ch || !text) return;
    if (this.G.dialogue) { this.G.dialogue.line(ch, text, o); return; }
    const G = this.G, cam = G.camera.position, d = Math.hypot(ch.pos.x - cam.x, ch.pos.z - cam.z), max = o.maxDist || 14;
    if (d > max * 1.6) return;
    G.hud.bubble?.(ch, text);
    if (!this.enabled || !this.synth || d > max) return;
    const now = performance.now(); if (now < this.busyUntil && !o.urgent) { if (this.queue.length < 2 && o.queue) this.queue.push([ch, text, o]); return; }
    if (o.urgent) this.synth.cancel();
    this.speak(text, this.profile(ch), Math.max(0.15, 1 - d / max) * (o.vol || 1));
  }
  speak(text, p, vol = 1, voiceOverride) {
    try {
      const u = new SpeechSynthesisUtterance(text); const v = voiceOverride || this.pickVoice(p); if (v) u.voice = v;
      u.pitch = Math.max(0.1, Math.min(2, p.pitch)); u.rate = p.rate; u.volume = Math.min(1, vol) * (this.G.audio?.voiceVol ?? 0.9);
      const dur = 400 + text.length * 62 / p.rate; this.busyUntil = performance.now() + dur;
      u.onend = () => { this.busyUntil = 0; const q = this.queue.shift(); if (q) this.say(...q); };
      this.synth.speak(u);
    } catch (e) { }
  }
  // story scenes: the cast speaks their lines
  narrate(speaker, text, onEnd) {
    if (!this.enabled || !this.synth) return false;
    return this.speakLine(plainText(text), this.castProfile(speaker), 1, onEnd);
  }

  line(bank, kind, r = Math.random()) { const b = LINES[bank]; if (!b) return ''; const l = Array.isArray(b) ? b : (b[kind] || b.shop || b.eatery || []); return pickR(l, r); }
  // conveniences for the interior simulation
  staff(u, bank) { const a = u.life?.actors.find(x => x.role === 'staff' && !x.ch.dead); if (a) this.say(a.ch, this.line(bank, groupOf(u)), { queue: true }); }
  panic(u) { const a = u.life?.actors.find(x => x.role === 'customer' && !x.ch.dead) || u.life?.actors.find(x => !x.ch.dead); if (a) this.say(a.ch, this.line('panic'), { urgent: true, maxDist: 22 }); }
  react(ch, what, u) { const a = u?.life?.actors.find(x => !x.ch.dead && x.ch !== ch); if (a) this.say(a.ch, this.line(what), { urgent: true, maxDist: 22 }); }
}
export function groupOf(u) { const k = u.kind; if (k === 'eatery') return 'eatery'; if (k === 'food') return 'food'; if (k === 'bakery') return 'bakery'; if (k === 'bar') return 'bar'; if (k === 'store' || k === 'market' || k === 'pharmacy' || k === 'smoke') return 'store'; if (k === 'hospital' || k === 'police') return 'clinic'; if (['salon', 'barber', 'tattoo', 'yoga', 'laundry'].includes(k)) return 'service'; if (k === 'mall') return 'mall'; return 'shop'; }
