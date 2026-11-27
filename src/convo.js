// Conversation writer: builds spoken exchanges between you and the people of Solana City.
// How long a conversation runs depends on how well you know each other: strangers trade a line or two,
// friends catch up properly, close friends tell you what they're worried about and what they hope for.
// They talk about what they're actually doing right now, their jobs, what's happening in the story,
// your day (the diner, the garage, the mess you're in), and things you told them last time.
import { pick } from './config.js';

export const TIER = ['Stranger', 'Acquaintance', 'Likes you', 'Friend', 'Close friend'];
export function tierOf(P) { if (!P || !P.met) return 0; const o = P.opinion; return o >= 85 ? 4 : o >= 70 ? 3 : o >= 55 ? 2 : o >= 40 ? 1 : 0; }
const first = n => String(n || '').split(' ')[0];

// what residents with jobs say about them
const JOB = {
  nurse: { work: ['Twelve hours in the ER. Two car crashes and a man who swallowed a key.', 'Night shift again. The hospital coffee is a crime.'], hope: 'I want to open a little clinic in Grassmarsh. Free on Sundays.', worry: 'We keep getting gunshot cases from the docks. Kids, mostly. It wears on you.', ask: 'Are you eating properly? You look like you skip meals.' },
  'phone repair': { work: ['Fixed eleven screens today. Everybody drops their phone in the pool.', 'A guy brought me a phone that went through a blender. I fixed it.'], hope: 'Two more stalls and I am a chain. Kenji Mobile. Watch.', worry: 'Some Tiburon guys keep asking me to unlock phones that are definitely not theirs.', ask: 'Your phone holding up? I give friends a discount.' },
  barista: { work: ['Three hundred coffees before noon. My arm is going to fall off.', 'Somebody ordered a nine-shot latte. I made it. I am a professional.'], hope: 'I am saving for my own café. Plants everywhere. No laptops after six.', worry: 'My landlord sold the building to some company nobody has heard of. Rent doubled.', ask: 'You want the usual? I know your usual, by the way.' },
  mechanic: { work: ['Tourists. They rent a convertible and drive it into a fountain.', 'Rebuilt a transmission today. Bare hands. Well, gloves.'], hope: 'I want to fix up a \'69 muscle car before I die. Just one.', worry: 'My knees. Thirty years of boxing, then thirty years under cars.', ask: 'Your car making that noise again? Bring it in.' },
  'surf instructor': { work: ['Six lessons today. One guy stood up on his first wave. Legend.', 'The swell was perfect at sunrise. Nobody showed up but me.'], hope: 'I am this close to buying a van. Drive the whole coast, surf every beach.', worry: 'They want to build condos on the north beach. Where are we supposed to surf?', ask: 'When are you coming out on a board? I will go easy on you.' },
  bouncer: { work: ['Threw out a city councilman last night. He cried.', 'Quiet night. Two fights, one proposal. Quiet.'], hope: 'I finished my poetry book. Forty poems. I am too scared to show anybody.', worry: 'Tiburon guys are coming into the clubs now. Acting like they own them.', ask: 'You staying safe out there? I hear things at the door.' },
  accountant: { work: ['I found the same invoice paid three times. Three. Nobody else noticed.', 'Spreadsheets all day. I dream in columns now.'], hope: 'I want to be the boring person who finally makes this city honest.', worry: 'The numbers at my firm do not add up. Someone is washing money and I think my boss knows.', ask: 'If you ever need someone to look at your books, quietly, I am good.' },
  bartender: { work: ['I made a drink called the Solana Sunset. It is just rum and confidence.', 'Busy night. Everyone in this city is celebrating or forgetting something.'], hope: 'One day I will own the bar instead of standing behind it.', worry: 'People tell me everything after midnight. Lately the stories are scary.', ask: 'What are you drinking? On me, this time.' },
  florist: { work: ['Three weddings and a funeral this week. The funeral had the best flowers.', 'I sold the last orchid to a very nervous young man. Good luck to him.'], hope: 'My granddaughter wants to take over the shop. Forty years of roses, staying in the family.', worry: 'This street used to be full of families. Now it is offices and shouting.', ask: 'You need flowers for someone special? I can tell when people do.' },
  'street artist': { work: ['Painted a flamingo three storeys tall. Got paid in tacos.', 'A gallery called. Then they found out what I charge. Then they hung up.'], hope: 'I want a mural on every block from here to the marina.', worry: 'The Galleria crowd buys my work cheap and sells it for ten times more.', ask: 'Can I paint you sometime? You have an interesting face.' },
};
// strangers and peds get a job too, made up once and kept
const PED_JOBS = ['I drive for a ride app. I know every pothole in Solana.', 'I teach third grade. Twenty-eight kids. Pray for me.', 'I clean pools in Palmira Key. Rich people are messy.', 'I work at the port. Containers, cranes, overtime.', 'I sell real estate. Everything is "ocean adjacent" if you squint.', 'I do nails on Collins. I see everything, I hear everything.', 'Cook at a taco truck. Best al pastor on the coast.', 'I am between jobs. It is a whole journey.', 'I deliver for the pharmacy. Old ladies tip the best.', 'Security guard at the mall. I mostly watch teenagers.'];
const PED_HOPE = { friendly: 'I want to take my mom to Spain. She has never been on a plane.', grumpy: 'Honestly? I want everyone to stop honking.', nervous: 'I want to move somewhere quiet. With a fence. A big fence.', tough: 'I want to fight in a real ring. Once. Under lights.', gossip: 'I want my own show. Talking about people is a skill.', flirty: 'I want someone who calls back. Is that so much?', hustler: 'A million dollars by thirty. I have a plan. Several plans.', kind: 'I want my kids to grow up somewhere safe. That is all.' };
const PED_WORRY = { friendly: 'My brother keeps borrowing money and I keep saying yes.', grumpy: 'My back. My knees. My neighbors. Pick one.', nervous: 'I swear the same car parks outside my building every night.', tough: 'My gym is closing. Rent. Again.', gossip: 'I said something about someone and now they know it was me.', flirty: 'My ex moved in across the street. Across. The. Street.', hustler: 'My supplier stopped answering. That is never good.', kind: 'The old man upstairs lives alone. I check on him, but still.' };
// what's being said around town, newest story event first
const NEWS = [
  ['velvet', 'Club Velvet had a line around the block last night. Somebody stopped the Tiburones wrecking it.'],
  ['wordofmouth', 'Everyone is talking about Hopper\'s. Five stars, people say the staff actually smile.'],
  ['charters', 'There are boat charters running to Star Cay again. My cousin went. Dolphins!'],
  ['motors', 'The Docks Garage changed hands. New owner, fair prices, can you believe it?'],
  ['uninvited', 'The Tiburones tried to shake down the diner on Coral Way. They left faster than they came.'],
  ['reopening', 'Hopper\'s Diner is open again! The pancakes are back. I cried a little.'],
  ['homecoming', 'Marisol Duarte\'s whole operation is gone. People are saying the diner is back with the family.'],
  ['lowtide', 'Something happened out on Star Cay. Boats, sirens, the whole coast guard.'],
  ['galleria', 'They arrested that art dealer from the Galleria. In the middle of her own opening!'],
  ['receipts', 'Somebody\'s been poking around the pawn shops on Biscayne asking questions.'],
  ['dorado', 'Did you hear? Somebody broke into the Duarte mansion on Isla Dorado. And got away!'],
  ['van', 'An armored van got hit on the causeway. In broad daylight!'],
  ['late', 'The Kwik Stop on Biscayne got robbed. The clerk says the robber was very polite.'],
];

export class Convo {
  constructor(G) { this.G = G; this.recent = []; }
  fresh(arr) { const pool = arr.filter(x => !this.recent.includes(x)), v = pick(pool.length ? pool : arr); this.recent.push(v); if (this.recent.length > 40) this.recent.shift(); return v; }
  // what anyone might say about the moment: the weather, the hour, how you look, the sirens
  moment(ch) {
    const G = this.G, h = G.hours, pc = G.playerChar(), w = G.weather?.state, held = G.hands?.holding(), out = [];
    if (pc.health < 45) out.push('Oh my god, you are bleeding. Are you okay?', 'You look like you lost a fight with a truck.');
    if (G.wanted?.level) out.push('Are those sirens for you? Don\'t answer that.', 'Why do I hear helicopters every time you show up?');
    if (held === 'flowers') out.push('Ooh, flowers. Who is the lucky one?'); else if (held === 'bottle') out.push('Little early for that, no?'); else if (held === 'ball') out.push('You playing later? I used to be good, you know.');
    if (w === 'rain' || w === 'storm') out.push('This rain, honestly. My shoes are ruined.', 'Rain again. The whole city smells like wet asphalt.');
    else if (h > 11 && h < 16) out.push('It is so hot today. I can feel my brain melting.', 'Hot one. Even the pigeons are in the shade.');
    if (h >= 22 || h < 5) out.push('What are you doing out this late?', 'Night owl, huh? Me too, apparently.'); else if (h < 9) out.push('Too early. I need coffee before I can be a person.');
    if (G.inCar()) out.push('Nice car. Is it yours?');
    return out.length && Math.random() < 0.55 ? this.fresh(out) : null;
  }
  me() { const G = this.G; return { ch: G.playerChar(), name: G.player().name }; }
  ctx(ch) {
    const G = this.G, P = ch.persona || {}, a = G.agents?.agentOf(ch);
    return { P, a, job: P.work ? JOB[P.work] : null, act: a ? a.act : null, tier: tierOf(P), me: this.me(), them: first(P.name) };
  }
  // ---------------------------------------------------------------- greeting when you press G
  greet(ch) {
    const c = this.ctx(ch), me = c.me, t = c.tier, P = c.P, T = c.them;
    const mine = [['Hi there.', 'Hey, how is it going?', 'Excuse me, hi.'], [`Hey, it's ${T}, right?`, `Oh, hey ${T}.`], [`Hey ${T}!`, `${T}, good to see you.`], [`${T}! How've you been?`, P.female ? 'There she is!' : 'There he is!', `Hey you!`], [`${T}! I missed you.`, `My favourite person in this city.`]][t];
    const theirs = t === 0 ? HELLO0[P.trait] || HELLO0.friendly : [[`Oh, hey again!`, `You again! In a good way.`], [`Hey, ${me.name}!`, `${me.name}! What's up?`], [`${me.name}! I was just thinking about you.`, `Look who it is! Come here.`], [`${me.name}! Okay, now my day is good.`, `There you are. I have so much to tell you.`]][t - 1];
    const mo = this.moment(ch);
    const lines = [{ ...me, text: this.fresh(mine) }, { ch, text: (mo && t <= 2 ? mo + ' ' : '') + this.fresh(theirs) + (t === 0 && !P.met ? ` I'm ${T}.` : '') }];
    if (t === 0 && !P.met) lines.push({ ...me, text: `I'm ${me.name}. Nice to meet you.` });
    return lines;
  }
  // ---------------------------------------------------------------- chat: longer the better you know each other
  chat(ch) {
    const c = this.ctx(ch), P = c.P; P.seen = P.seen || {};
    const plan = [['activity'], ['activity', 'job'], ['yourday', 'news'], ['yourday', 'personal'], ['memory', 'personal', 'close']][c.tier];
    if (c.tier === 2 && P.mem?.length && Math.random() < 0.5) plan[1] = 'memory';
    // swap in something they haven't told you yet, so chats don't repeat
    const extra = ['job', 'news', 'yourday', 'personal', 'hope'].filter(k => !P.seen[k] && !plan.includes(k) && (c.tier >= 2 || !['personal', 'hope'].includes(k)));
    if (extra.length && plan.length > 1) plan[plan.length - 1 === plan.indexOf('close') ? 0 : plan.length - 1] = pick(extra);
    let out = [];
    for (const k of plan) { const part = this.topic(k, ch, c); if (part && part.length) { out = out.concat(part); P.seen[k] = (P.seen[k] || 0) + 1; } }
    return out.length ? out : this.topic('activity', ch, c);
  }
  topic(k, ch, c) {
    const me = c.me, P = c.P, T = c.them, L = text => ({ ch, text }), M = text => ({ ...me, text });
    if (k === 'activity') {
      const q = pick(['What are you up to?', 'Where are you off to?', 'Busy day?']);
      const ans = c.act ? ACT_TALK[c.act] : null;
      const a2 = ans ? this.fresh(ans).replace('{job}', P.work || 'work') : this.fresh(STREET[P.trait] || STREET.friendly);
      return c.tier >= 2 ? [M(q), L(a2), M(pick(['Sounds about right.', 'Ha, of course.', 'Don\'t let me keep you.']))] : [M(q), L(a2)];
    }
    if (k === 'job') {
      if (c.job) return [M(pick(['So what do you do?', `How's work, ${T}?`])), L(pick(c.job.work))];
      P.pedJob = P.pedJob || pick(PED_JOBS); return [M('So what do you do?'), L(P.pedJob)];
    }
    if (k === 'news') {
      const done = this.G.missions?.done, n = NEWS.find(([id]) => done?.has(id));
      const opener = { gossip: 'Okay, you did not hear this from me.', grumpy: 'You want news? Here is news.', nervous: 'Have you heard? It\'s scary.' }[P.trait] || 'Did you hear?';
      return n ? [M('Hear anything interesting?'), L(opener + ' ' + n[1]), M(pick(['Wild. This city.', 'Huh. No idea who would do that.', 'I might have heard something.']))] : [M('Anything new around here?'), L('Same old Solana. Sun, traffic, rich people yelling at valets.')];
    }
    if (k === 'yourday') { const ex = [L(c.job?.ask && Math.random() < 0.4 ? c.job.ask : pick(['And you? How\'s your day going?', `What about you, ${me.name}? You look busy.`])), M(this.myDay()), L(pick(['Look at you. Big shot.', 'You work too hard.', 'Sounds like a lot. Don\'t forget to sleep.', 'Proud of you, honestly.']))]; return c.tier >= 3 ? ex : ex.slice(0, 2); }
    if (k === 'personal' || k === 'hope') {
      const hope = c.job ? c.job.hope : PED_HOPE[P.trait], worry = c.job ? c.job.worry : PED_WORRY[P.trait];
      return k === 'hope' || Math.random() < 0.5
        ? [L('Can I tell you something?'), M('Of course.'), L(hope), M(pick(['You should do it. Seriously.', 'I would help. You know that.', 'That\'s beautiful. Don\'t give up on it.']))]
        : [L('Honestly? Something\'s been bugging me.'), M('What is it?'), L(worry), M(pick(['If it gets worse, call me. I mean it.', 'I\'ll keep an eye out.', 'Leave that with me.']))];
    }
    if (k === 'memory') {
      const m = P.mem && P.mem[P.mem.length - 1]; if (!m) return this.topic('job', ch, c);
      const recall = { hangout: `I keep thinking about ${m.place || 'last time'}. We should do that again.`, favour: 'Did that favour work out for you?', gift: `I still have the ${String(m.text || 'present').toLowerCase()} you gave me. Well, I ate it. But still.`, job: 'Thanks again for the job. Best decision I made all year.', said: `Last time you told me "${m.text}". I've been thinking about it.`, backup: 'That fight, last time? My heart is still racing.' }[m.k] || 'I liked talking last time.';
      return [L(recall), M(pick(['Me too.', 'It did, thanks to you.', 'You remembered that?']))];
    }
    if (k === 'close') return [L(pick(['You know, I\'m really glad I met you.', 'Whatever you\'re mixed up in, I\'m on your side.', 'You\'re family now. Sorry, that\'s the rule.'])), M(pick(['Me too. Really.', 'Same. Always.', 'Don\'t make me emotional in public.']))];
    return null;
  }
  // what you say about your own day: follows where the story is
  myDay() {
    const G = this.G, me = G.player().name, done = G.missions?.done || new Set(), E = G.empire, low = E?.active() ? ['diner', 'garage', 'charters', 'club'].filter(id => E.owned(id) && (E.s.stock[id] || 0) < 25) : [];
    if (done.has('velvet')) return pick(['Opening a nightclub. Don\'t ask how. Somebody close to us is talking to Dax, and I need to find out who.', 'The club, the diner, the boats. And somebody leaking our plans. Long week.']);
    if (low.length) return `Running around restocking ${E.def(low[0]).name}. The ${E.def(low[0]).supply.toLowerCase()} never last.`;
    if (done.has('reopening')) return me === 'Frida' ? pick(['The lunch rush at Hopper\'s nearly killed me. In a good way.', 'Running a diner is ten crises before breakfast.']) : pick(['Cars all morning at the garage. Grease in places grease should not be.', 'Teo and I are trying to get the charters going. Boats are expensive, who knew.']);
    if (done.has('homecoming')) return 'We got the diner back. My mother\'s diner. I still can\'t believe it.';
    if (done.has('galleria')) return 'Busy. Let\'s say a lot of people would like a word with Marisol Duarte.';
    if (done.has('dorado')) return 'Long story. Involves a ledger, an island and a detective who doesn\'t like me.';
    if (done.has('hot') || done.has('late')) return me === 'Frida' ? 'Trying to raise money. Fast. For family reasons.' : 'Driving. Fixing. Driving. Somebody has to pay the rent.';
    return me === 'Frida' ? 'New in town, more or less. Trying to get my mother\'s diner back.' : 'Just getting by. Teo keeps me busy on the boats.';
  }
  // ---------------------------------------------------------------- short reactions to the menu choices
  compliment(ch, ok) { const c = this.ctx(ch); return [{ ...c.me, text: pick(['I like your style.', 'You have a great laugh, you know that?', 'This street is lucky to have you.']) }, { ch, text: this.fresh(COMPLIMENT[c.P.trait] || COMPLIMENT.friendly) }]; }
  // ---------------------------------------------------------------- longer talk for a hangout
  hangout(ch, place) {
    const c = this.ctx(ch), me = c.me, T = c.them, L = text => ({ ch, text }), M = text => ({ ...me, text });
    const open = { coffee: [M('Okay, coffee is on me.'), L('You always say that and then you forget your wallet.')], beach: [M('Look at that water.'), L('This is my favourite spot. Don\'t tell anyone.')], drinks: [M('First round is mine.'), L('Then the second round is mine. That\'s the rule.')], walk: [M('Feels good to just walk.'), L('No sirens, no phones. Well, fewer sirens.')] }[place] || [M('So, here we are.'), L('Here we are.')];
    const hope = c.job ? c.job.hope : PED_HOPE[c.P.trait], worry = c.job ? c.job.worry : PED_WORRY[c.P.trait];
    return [...open, L(`How are you really, ${me.name}?`), M(this.myDay()), L('You carry a lot, you know.'), M(`What about you, ${T}?`), L(Math.random() < 0.5 ? hope : worry), M(pick(['I\'m in your corner. Whatever you need.', 'We\'ll figure it out together.', 'You\'ve got me. Remember that.'])), L(pick(['Same time next week?', 'We should do this more.', 'Thanks. I needed this.'])), M(pick(['Deal.', 'Wouldn\'t miss it.', 'Next one\'s my pick.']))];
  }
  // ---------------------------------------------------------------- two residents talking to each other
  between(a, b) {
    const A = a.ch.persona || {}, B = b.ch.persona || {}, jb = B.work && JOB[B.work], ja = A.work && JOB[A.work];
    const lines = [{ ch: a.ch, text: pick([`Hey ${first(B.name)}! How was work?`, `${first(B.name)}! Long time.`, `There you are! Sit, sit.`]) }, { ch: b.ch, text: jb ? pick(jb.work) : 'Same as always. Too long.' }];
    lines.push({ ch: a.ch, text: pick(['No way. You need a holiday.', 'Ha! Only in Solana.', 'Okay, that is a story.', 'You have to tell me everything.']) });
    if (ja && Math.random() < 0.7) lines.push({ ch: b.ch, text: 'What about you?' }, { ch: a.ch, text: pick(ja.work) });
    else { const n = NEWS.find(([id]) => this.G.missions?.done?.has(id)); if (n) lines.push({ ch: b.ch, text: n[1] }); }
    return lines;
  }
  // a friend spots you in the street
  passBy(ch) {
    const c = this.ctx(ch), me = c.me;
    return [{ ch, text: pick([`Hey ${me.name}!`, `${me.name}! Looking good!`, `Hey you! Call me later!`]) }, { ...me, text: pick([`Hey ${c.them}!`, `${c.them}! Can't stop, I'll call you!`, `Hi ${c.them}!`]) }];
  }
}
const HELLO0 = {
  friendly: ['Hey there! Beautiful day, right?', 'Oh hi! You new around here?', 'Hi! Sorry, I thought you were my cousin for a second.', 'Hey! I like your vibe. Is that weird to say?', 'Oh hello! Are you lost? Everyone gets lost on Collins.'],
  grumpy: ['What.', 'Make it quick.', 'If you are selling something, no.', 'I am having a day. Go on.', 'Hm. Yes?'],
  nervous: ['Oh! Um, hi. Can I help you?', 'S-sorry, were you talking to me?', 'Oh, hi. You scared me a little.', 'Is this about my parking? I can move it.', 'Hi. Hello. Sorry. Hi.'],
  tough: ['You need something?', 'Talk.', 'Yeah?', 'I am listening. Barely.', 'You got my attention. Use it.'],
  gossip: ['Oh my god, hi! Did you hear what happened on Collins?', 'Hey, you look like someone with stories.', 'Wait, I know you. Do I know you? Everyone knows everyone here.', 'Hi! Okay, I have news, but you first.', 'You will not believe the morning I just had.'],
  flirty: ['Well, hello there.', 'I was hoping you would come over.', 'Took you long enough.', 'Hi. You have a nice smile, did you know that?', 'Oh, this just got more interesting.'],
  hustler: ['My friend! You look like you appreciate an opportunity.', 'Hey, hey. Got a minute? Time is money.', 'You look like a person who knows quality.', 'Perfect timing. I was just thinking about my next investor.', 'What is up, boss?'],
  kind: ['Hi, sweetheart. You doing okay?', 'Hello! Can I help you find something?', 'Oh, hello dear. Lovely to see a friendly face.', 'Hi there. Have you eaten today?', 'Hello! Stay out of the sun, it is fierce.'],
};
const STREET = {
  friendly: ['Just enjoying the sun. Best city in the world, except the traffic.', 'Heading to the beach before the sunset.', 'Looking for a birthday present for my sister. She hates everything.', 'Walking my neighbour\'s dog. Well, the dog is walking me.', 'Getting tacos. The truck on Fifth, have you tried it?'],
  grumpy: ['Waiting for a bus that is never coming.', 'Trying to get home without anybody talking to me. How is that going, you ask?', 'My landlord fixed the AC. By opening a window.', 'Returning a toaster. Third time. Do not ask.', 'Avoiding my brother-in-law. He is somewhere on this street.'],
  nervous: ['Just, um, walking. Quickly. Is someone following us?', 'Getting groceries. I go when it is quiet.', 'Job interview in an hour. Do I look okay? Be honest. No, do not be honest.', 'Looking for my car. I parked it. Somewhere.', 'Trying to remember if I turned off the stove.'],
  tough: ['Gym. Then work. Then gym.', 'Walking it off.', 'Picking up my kid from karate. She is tougher than me.', 'Looking for the guy who scratched my truck.', 'Clearing my head. Long week.'],
  gossip: ['Going to see my friend. She has news. Big news.', 'Following a story. Can\'t say more.', 'The couple at number twelve are fighting again. Windows open. Very educational.', 'I am getting my nails done, which is where the real news is.', 'Somebody famous is staying at the Lumen. I am finding out who.'],
  flirty: ['Looking for something fun to do. Any ideas?', 'Getting a drink later, maybe. If the company is right.', 'Waiting for a date who is twenty minutes late. You could be my new date.', 'Just looking good, mostly.', 'Trying a new place on Ocean Drive tonight. Want a recommendation?'],
  hustler: ['Meeting a guy about a thing. Business.', 'Making moves. Always making moves.', 'Selling sunglasses. Designer. Mostly designer.', 'Scouting a location. For a pop-up. Smoothies, but premium.', 'I have three phones and they are all ringing. That is success.'],
  kind: ['Taking soup to my neighbor. She has a cold.', 'Just walking the long way home. I like the palm trees.', 'Volunteering at the shelter later. The cats need cuddles.', 'Picking up a prescription for Mrs Alvarez upstairs.', 'Going to light a candle at the church. For my mother.'],
};
const ACT_TALK = {
  work: ['On my way to work. {job} does not do itself.', 'Late for my shift. Again.', 'Work. Always work.'], eat: ['Getting food. I am starving.', 'Lunch! The best part of the day.'], social: ['Meeting a friend. We have not talked in ages.', 'Going to see my best friend. She is always late anyway.'],
  jog: ['Running. Five more kilometres. Wish me luck.', 'Can\'t stop, keeping my pace!'], relax: ['Watching the water. Best part of my day.', 'Doing absolutely nothing. It is wonderful.'], home: ['Going home. All I want is my couch.', 'Heading home. Long day.'], sleep: ['I should be asleep, honestly.'], wander: ['Just walking. Clears my head.', 'Nowhere special. Nice evening for it.'], shop: ['Shopping. Treating myself.', 'I need new shoes. Badly.'],
};
const COMPLIMENT = { friendly: ['Aw, thank you! That made my day.', 'Stop it, you are going to make me blush.', 'That is so nice. Okay, now I like you.'], grumpy: ['Hm. Okay. Thanks, I guess.', 'Did my sister put you up to this?', 'Fine. That was nice. Do not make it weird.'], nervous: ['Oh! Really? Thank you...', 'Nobody ever says that. Thank you.', 'I, um. Wow. Thanks.'], tough: ['Yeah? Appreciate it.', 'Ha. You are alright.', 'Respect.'], gossip: ['Stop! I am telling everyone you said that.', 'Oh, I am screenshotting this moment in my brain.', 'Wait until my group chat hears.'], flirty: ['Careful. Keep talking like that and I will want your number.', 'Oh, I know. But say it again.', 'Smooth. Very smooth.'], hustler: ['Flattery! I respect it. Still not giving you a discount.', 'You have taste. That is rare.', 'Keep that energy, we could do business.'], kind: ['You are a sweet one.', 'Oh, bless you.', 'What a lovely thing to say.'] };
