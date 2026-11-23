// Voices: people actually speak. Uses the browser's speech engine (Edge and Chrome on Windows ship natural
// sounding neural voices), gives every character a stable voice, pitch and pace, fades with distance, shows a
// speech bubble as a subtitle, and never talks over itself. Story scenes are voiced per cast member.
const FEMALE = /(female|woman|zira|aria|jenny|michelle|sonia|libby|natasha|samantha|victoria|karen|moira|tessa|fiona|susan|hazel|elvira|dalia|paloma|helena|sabina|ana\b|emma|ava|salli|joanna|kendra|kimberly|ivy|clara|sara|nancy|amber|ashley|cora|elizabeth|jane|michelle|monica|catalina|camila|lupe)/i;
const MALE = /(male|man\b|david|mark|guy|ryan|thomas|daniel|alex|fred|george|james|eric|christopher|roger|davis|tony|brian|jason|andrew|brandon|steffan|jorge|alvaro|pablo|raul|enrique|matthew|joey|justin|kevin|liam)/i;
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
const CAST_VOICE = { teo: { f: false, pitch: 0.92, rate: 1.0 }, marisol: { f: true, pitch: 0.9, rate: 0.92 }, brandt: { f: true, pitch: 0.98, rate: 1.06 }, artemisia: { f: true, pitch: 0.94, rate: 0.9 }, radio: { f: false, pitch: 1.0, rate: 1.2 }, frida: { f: true, pitch: 1.08, rate: 1.04 }, rafa: { f: false, pitch: 0.86, rate: 0.98 }, digit7: { f: true, pitch: 1.2, rate: 1.1 }, static: { f: false, pitch: 0.95, rate: 1.12 }, mama: { f: true, pitch: 0.95, rate: 0.92 }, duarte: { f: false, pitch: 0.78, rate: 0.9 }, ines: { f: true, pitch: 1.0, rate: 1.0 }, dispatch: { f: true, pitch: 1.0, rate: 1.15 } };

export class Voices {
  constructor(G) {
    this.G = G; this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null; this.voices = []; this.busyUntil = 0; this.queue = [];
    this.enabled = G.save.voices !== false;
    if (this.synth) { const load = () => { const all = this.synth.getVoices(); const en = all.filter(v => /^en/i.test(v.lang)); const natural = en.filter(v => /natural|neural|online|google/i.test(v.name)); this.voices = { f: (natural.length ? natural : en).filter(v => FEMALE.test(v.name)), m: (natural.length ? natural : en).filter(v => MALE.test(v.name)), any: natural.length ? natural : en, es: all.filter(v => /^es/i.test(v.lang)) }; }; load(); this.synth.onvoiceschanged = load; }
  }
  toggle() { this.enabled = !this.enabled; this.G.save.voices = this.enabled; this.G.persist?.(); if (!this.enabled) this.synth?.cancel(); return this.enabled; }
  profile(ch) {
    if (ch._voice) return ch._voice;
    const r = Math.random(), female = /female|woman|michelle|girl/i.test(ch.kind || '') || (!/male|man|soldier|xbot/i.test(ch.kind || '') && r < 0.5);
    return (ch._voice = { f: female, pitch: (female ? 1.05 : 0.88) + (Math.random() - 0.5) * 0.25, rate: 0.94 + Math.random() * 0.16, seed: Math.random() });
  }
  pickVoice(p) { const V = this.voices; if (!V || !V.any) return null; const list = (p.f ? V.f : V.m); return pickR(list && list.length ? list : V.any, p.seed); }
  // a character says something: bubble always, voice if close and the line isn't drowned by another
  say(ch, text, o = {}) {
    if (!ch || !text) return;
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
  narrate(speaker, text) {
    if (!this.enabled || !this.synth) return;
    const key = String(speaker || '').toLowerCase(); const c = CAST_VOICE[key] || { f: hash(key) < 0.5, pitch: 0.9 + hash(key + 'p') * 0.3, rate: 1 };
    this.synth.cancel(); this.speak(plainText(text), { ...c, seed: hash(key) }, 1);
  }
  line(bank, kind, r = Math.random()) { const b = LINES[bank]; if (!b) return ''; const l = Array.isArray(b) ? b : (b[kind] || b.shop || b.eatery || []); return pickR(l, r); }
  // conveniences for the interior simulation
  staff(u, bank) { const a = u.life?.actors.find(x => x.role === 'staff' && !x.ch.dead); if (a) this.say(a.ch, this.line(bank, groupOf(u)), { queue: true }); }
  panic(u) { const a = u.life?.actors.find(x => x.role === 'customer' && !x.ch.dead) || u.life?.actors.find(x => !x.ch.dead); if (a) this.say(a.ch, this.line('panic'), { urgent: true, maxDist: 22 }); }
  react(ch, what, u) { const a = u?.life?.actors.find(x => !x.ch.dead && x.ch !== ch); if (a) this.say(a.ch, this.line(what), { urgent: true, maxDist: 22 }); }
}
export function groupOf(u) { const k = u.kind; if (k === 'eatery') return 'eatery'; if (k === 'food') return 'food'; if (k === 'bakery') return 'bakery'; if (k === 'bar') return 'bar'; if (k === 'store' || k === 'market' || k === 'pharmacy' || k === 'smoke') return 'store'; if (k === 'hospital' || k === 'police') return 'clinic'; if (['salon', 'barber', 'tattoo', 'yoga', 'laundry'].includes(k)) return 'service'; if (k === 'mall') return 'mall'; return 'shop'; }
