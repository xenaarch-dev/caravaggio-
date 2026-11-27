// Save data: everything the game keeps between sessions, validated field by field on load so a corrupted
// or hand-edited save can never inject odd types, huge values or markup into the game.
export const SAVE_KEY = 'caravaggio_v1';
const MAX_BYTES = 200000;

const num = (v, lo, hi, d) => (typeof v === 'number' && isFinite(v)) ? Math.min(hi, Math.max(lo, v)) : d;
const str = (v, max = 48) => typeof v === 'string' ? v.replace(/[<>&"'`]/g, '').slice(0, max) : null;
const mem = v => Array.isArray(v) ? v.slice(-4).map(m => ({ k: str(m?.k, 12), text: str(m?.text, 60) || undefined, place: str(m?.place, 40) || undefined, day: num(m?.day, 0, 1e6, 0) })).filter(m => m.k && /^[a-z]+$/.test(m.k)) : [];
const strList = (v, n = 300) => Array.isArray(v) ? v.map(x => str(x, 64)).filter(Boolean).slice(0, n) : [];
const flatObj = (v, keys = 40) => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return undefined;
  const o = {}; let k = 0;
  for (const [key, val] of Object.entries(v)) { if (k++ > keys || !/^[a-zA-Z0-9_]{1,32}$/.test(key)) continue; if (typeof val === 'number' && isFinite(val)) o[key] = Math.min(1e9, Math.max(-1e9, val)); else if (typeof val === 'boolean') o[key] = val; else if (typeof val === 'string') o[key] = str(val, 48); }
  return o;
};

export function sanitize(raw) {
  const s = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return s;
  if (raw.cash !== undefined) s.cash = num(raw.cash, 0, 1e9, 1500);
  if (raw.bank !== undefined) s.bank = num(raw.bank, 0, 1e9, 8000);
  if (raw.hours !== undefined) s.hours = num(raw.hours, 0, 24, 18.1) % 24;
  if (['low', 'high', 'ultra'].includes(raw.quality)) s.quality = raw.quality;
  s.done = strList(raw.done); s.quests = strList(raw.quests);
  if (raw.tutorial === true) s.tutorial = true;
  if (raw.voices === false) s.voices = false;
  if (raw.trust !== undefined) s.trust = num(raw.trust, 0, 100, 55);
  if (raw.carry && typeof raw.carry === 'object') s.carry = { smg: raw.carry.smg !== false };
  const st = flatObj(raw.stats); if (st) s.stats = st;
  if (Array.isArray(raw.body)) s.body = raw.body.slice(0, 2).map(b => ({ weight: num(b?.weight, 0, 1, 0.2), muscle: num(b?.muscle, 0, 1, 0.3) }));
  if (Array.isArray(raw.outfits)) s.outfits = raw.outfits.slice(0, 2).map(o => flatObj(o) || null);
  if (Array.isArray(raw.closet)) s.closet = raw.closet.slice(0, 2).map(l => (Array.isArray(l) ? l.slice(0, 10).map(o => flatObj(o)).filter(Boolean) : []));
  if (Array.isArray(raw.pets)) s.pets = raw.pets.slice(0, 6).map(p => ({ kind: str(p?.kind, 16), breed: str(p?.breed, 32), name: str(p?.name, 24), bond: num(p?.bond, 0, 100, 10) })).filter(p => p.kind && p.breed);
  if (raw.chapter2 && typeof raw.chapter2 === 'object') s.chapter2 = flatObj(raw.chapter2);
  if (raw.diff === 'relaxed' || raw.diff === 'normal') s.diff = raw.diff;
  if (raw.progress && typeof raw.progress === 'object') { const q = raw.progress, md = {}, ac = {}; if (q.medals && typeof q.medals === 'object') for (const [k, v] of Object.entries(q.medals).slice(0, 80)) if (/^[a-z0-9]{1,24}$/.test(k)) md[k] = num(v, 0, 3, 0); if (q.ach && typeof q.ach === 'object') for (const [k, v] of Object.entries(q.ach).slice(0, 60)) if (/^[a-z0-9-]{1,24}$/.test(k)) ac[k] = num(v, 0, 1e13, 1);
    s.progress = { xp: num(q.xp, 0, 1e8, 0), medals: md, ach: ac, bellyRubs: num(q.bellyRubs, 0, 1e6, 0), escapes3: num(q.escapes3, 0, 1e6, 0), topSpeed: num(q.topSpeed, 0, 200, 0), nightOwl: !!q.nightOwl }; }
  if (raw.chapter3 && typeof raw.chapter3 === 'object') s.chapter3 = flatObj(raw.chapter3);
  if (raw.empire && typeof raw.empire === 'object') { const e = raw.empire, ids = ['diner', 'garage', 'charters', 'club'], pick = (o, f) => { const r = {}; if (o && typeof o === 'object') for (const k of ids) if (k in o) r[k] = f(o[k]); return r; };
    s.empire = { unlocked: !!e.unlocked, rep: num(e.rep, 0, 100, 0), owned: pick(e.owned, v => !!v), stock: pick(e.stock, v => num(v, 0, 100, 0)), safe: pick(e.safe, v => num(v, 0, 1e6, 0)), up: pick(e.up, v => num(v, 0, 3, 0)),
      staff: pick(e.staff, v => (Array.isArray(v) ? v.slice(0, 3).map(p => ({ id: str(p?.id, 32), name: str(p?.name, 40), trait: str(p?.trait, 12), job: str(p?.job, 16) })).filter(p => p.id && p.name) : [])) , morale: pick(e.morale, v => num(v, 0, 100, 60)), pepAt: pick(e.pepAt, v => num(v, -99, 1e7, -99)), hrs: num(e.hrs, 0, 1e7, 0) }; }
  if (Array.isArray(raw.contacts)) s.contacts = raw.contacts.slice(0, 40).map(c => ({ id: str(c?.id, 32), name: str(c?.name, 40), trait: str(c?.trait, 12), job: str(c?.job, 16), kind: str(c?.kind, 16), tint: num(c?.tint, 0, 0xffffff, 0xffffff), opinion: num(c?.opinion, 0, 100, 50), female: c?.female === true, mem: mem(c?.mem) })).filter(c => c.id && c.name && /^[a-z]+$/.test(c.trait || '') && /^[a-zA-Z0-9_]+$/.test(c.kind || ''));
  if (raw.rel && typeof raw.rel === 'object') { s.rel = {}; for (const [k, v] of Object.entries(raw.rel).slice(0, 40)) if (/^agent\d{1,2}$/.test(k) && v && typeof v === 'object') { const seen = {}; if (v.seen && typeof v.seen === 'object') for (const [sk, sv] of Object.entries(v.seen).slice(0, 12)) if (/^[a-z]{2,12}$/.test(sk)) seen[sk] = num(sv, 0, 999, 0); s.rel[k] = { o: num(v.o, 0, 100, 50), met: v.met === true, mem: mem(v.mem), seen }; } }
  s.police = ['few', 'normal', 'off'].includes(raw.police) ? raw.police : 'few';
  s.hands = Array.isArray(raw.hands) ? raw.hands.slice(0, 5).map(k => (typeof k === 'string' && /^[a-z]{2,10}$/.test(k) ? k : null)) : [];
  s.day = num(raw.day, 0, 1e6, 0); s.calledDay = num(raw.calledDay, -1, 1e6, -1);
  return s;
}

export function loadSave() {
  try { const t = localStorage.getItem(SAVE_KEY); if (!t || t.length > MAX_BYTES) return {}; return sanitize(JSON.parse(t)); }
  catch (e) { return {}; }
}

// writes the whole save object (plus the live core values), never more than MAX_BYTES
export function storeSave(save, core) {
  try { const t = JSON.stringify(sanitize({ ...save, ...core })); if (t.length <= MAX_BYTES) localStorage.setItem(SAVE_KEY, t); } catch (e) { }
}
