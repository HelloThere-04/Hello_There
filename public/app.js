/* Sleep A/B Logger — local-first PWA. All data stays in this browser (localStorage). */
'use strict';

/* =========================================================================
   Icons
   ========================================================================= */
const ICONS = {
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  sunrise: '<path d="M17 18a5 5 0 0 0-10 0M12 2v7M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M8 6l4-4 4 4"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M16 6l-4-4-4 4M12 2v14"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  chev: '<path d="M9 18l6-6-6-6"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  watch: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 10v2l1 1"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  cup: '<path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8zM6 2v3M10 2v3M14 2v3"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>',
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
};
const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* =========================================================================
   Metric registry
   ========================================================================= */
// type: scale | int | dec | duration (minutes) | time (HH:MM) | bool | choice | text
// better: 'up' | 'down' | undefined (neutral) ; wrap: time after midnight counts as late evening
const SOURCES = [
  {
    id: 'evening', name: 'Evening routine', short: 'Evening', icon: 'moon', when: 'evening',
    blurb: 'Habits that can confound sleep — logged before bed.',
    fields: [
      { id: 'bedtime', label: 'Lights out', type: 'time', wrap: true, def: true },
      { id: 'caffeine', label: 'Caffeine', type: 'int', unit: 'cups', stepper: true, max: 15, def: true },
      { id: 'caffeineLast', label: 'Last caffeine', type: 'time', def: false },
      { id: 'alcohol', label: 'Alcohol', type: 'int', unit: 'drinks', stepper: true, max: 15, def: true },
      { id: 'workout', label: 'Workout', type: 'choice', options: ['None', 'Light', 'Hard'], def: true },
      { id: 'lastMeal', label: 'Last meal', type: 'time', wrap: true, def: true },
      { id: 'stress', label: 'Stress today', type: 'scale', min: 1, max: 5, ends: ['Calm', 'Very stressed'], def: true },
      { id: 'screens', label: 'Screens in the last hour', type: 'bool', def: false },
      { id: 'nap', label: 'Napped today', type: 'bool', def: false },
    ],
  },
  {
    id: 'subjective', name: 'How you slept', short: 'Subjective', icon: 'smile', when: 'morning',
    blurb: 'Your own rating, right after waking.',
    fields: [
      { id: 'quality', label: 'Sleep quality', type: 'scale', min: 1, max: 10, ends: ['Terrible', 'Perfect'], better: 'up', def: true },
      { id: 'energy', label: 'Morning energy', type: 'scale', min: 1, max: 10, ends: ['Wrecked', 'Fully charged'], better: 'up', def: true },
      { id: 'latency', label: 'Time to fall asleep', type: 'int', unit: 'min', better: 'down', def: true },
      { id: 'awakenings', label: 'Awakenings', type: 'int', stepper: true, max: 20, better: 'down', def: true },
      { id: 'wake', label: 'Wake time', type: 'time', def: true },
      { id: 'natural', label: 'Woke without alarm', type: 'bool', def: false },
    ],
  },
  {
    id: 'h10', name: 'Polar H10', short: 'H10', icon: 'pulse', when: 'morning',
    blurb: 'Chest-strap HRV (e.g. via Elite HRV, HRV4Training, Polar Sensor Logger).',
    fields: [
      { id: 'recorded', label: 'Recording saved', type: 'bool', def: true },
      { id: 'rmssd', label: 'RMSSD', type: 'dec', unit: 'ms', better: 'up', def: true },
      { id: 'rhr', label: 'Resting HR', type: 'dec', unit: 'bpm', better: 'down', def: true },
      { id: 'sdnn', label: 'SDNN', type: 'dec', unit: 'ms', better: 'up', def: false },
      { id: 'file', label: 'File / session name', type: 'text', def: false },
    ],
  },
  {
    id: 'apple', name: 'Apple Health', short: 'Apple', icon: 'watch', when: 'morning',
    blurb: 'Apple Watch sleep stages & vitals from the Health app.',
    fields: [
      { id: 'score', label: 'Sleep Score', type: 'int', unit: 'pts', better: 'up', def: true },
      { id: 'asleep', label: 'Time asleep', type: 'duration', better: 'up', def: true },
      { id: 'inBed', label: 'Time in bed', type: 'duration', def: false },
      { id: 'deep', label: 'Deep', type: 'duration', better: 'up', def: true },
      { id: 'rem', label: 'REM', type: 'duration', better: 'up', def: true },
      { id: 'core', label: 'Core', type: 'duration', def: false },
      { id: 'awake', label: 'Awake', type: 'duration', better: 'down', def: true },
      { id: 'hrv', label: 'HRV (SDNN)', type: 'dec', unit: 'ms', better: 'up', def: true },
      { id: 'rhr', label: 'Resting HR', type: 'dec', unit: 'bpm', better: 'down', def: true },
      { id: 'resp', label: 'Respiratory rate', type: 'dec', unit: 'br/min', def: false },
      { id: 'temp', label: 'Wrist temp deviation', type: 'dec', unit: '°C', signed: true, def: false },
      { id: 'spo2', label: 'Blood oxygen', type: 'dec', unit: '%', better: 'up', def: false },
    ],
  },
];
const NUMERIC = new Set(['scale', 'int', 'dec', 'duration', 'time']);
const COND_MAX = 3;
const SCHEMES = {
  balanced: { name: 'Balanced random', desc: 'Random order inside every block of one night per condition (e.g. AB, BA, BA, AB…). Best design.' },
  alternate: { name: 'Alternating', desc: 'A, B, A, B… Simple and predictable.' },
  blocks: { name: 'Blocks', desc: 'Several nights of each condition in a row (e.g. 7×A then 7×B).' },
  manual: { name: 'Manual', desc: 'You pick the condition each night.' },
};

const TEMPLATES = [
  { key: 'blank', name: 'Blank A/B', blurb: 'Two conditions, your rules.', conds: [['Baseline', 'Normal routine'], ['Intervention', '']], primary: 'subjective.quality' },
  { key: 'mag', name: 'Magnesium', blurb: 'Supplement vs. nothing.', conds: [['No supplement', 'Normal routine'], ['Magnesium', 'Magnesium glycinate ~300 mg, 1 h before bed']], primary: 'h10.rmssd' },
  { key: 'tape', name: 'Mouth tape', blurb: 'Nasal breathing at night.', conds: [['No tape', 'Sleep as usual'], ['Mouth tape', 'Tape on at lights out']], primary: 'apple.score' },
  { key: 'screens', name: 'Screens off', blurb: 'Digital sunset 1 h before bed.', conds: [['Screens as usual', ''], ['No screens', 'All screens off 60 min before lights out']], primary: 'subjective.quality' },
];

/* =========================================================================
   Utilities
   ========================================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseISO(s); d.setDate(d.getDate() + n); return iso(d); };
const diffDays = (a, b) => Math.round((parseISO(b) - parseISO(a)) / 864e5);
const todayISO = () => iso(new Date());
const fmtDate = (s, o = { weekday: 'short', day: 'numeric', month: 'short' }) => parseISO(s).toLocaleDateString(undefined, o);
const uid = () => Math.random().toString(36).slice(2, 10);
const LETTERS = ['A', 'B', 'C'];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle(arr, rnd) {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
const timeToMin = (t) => { if (!t) return null; const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const minToTime = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; };
const fmtDur = (m) => { if (m == null || isNaN(m)) return '–'; m = Math.round(m); const h = Math.floor(m / 60); return h ? `${h}h ${pad(m % 60)}m` : `${m}m`; };
function parseNum(s) {
  if (s == null) return null;
  s = String(s).trim().replace(',', '.');
  if (s === '' || s === '-' || s === '.') return null;
  const n = Number(s);
  return isFinite(n) ? n : null;
}
const round = (v, d = 1) => { const p = 10 ** d; return Math.round(v * p) / p; };

/* =========================================================================
   Store
   ========================================================================= */
const KEY = 'sleepab.v1';
let S = load();
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const d = JSON.parse(raw); if (d && d.experiments) return d; }
  } catch (e) { console.warn(e); }
  return { version: 1, activeId: null, experiments: [], entries: {} };
}
let saveTimer = null;
function save(now) {
  clearTimeout(saveTimer);
  const doit = () => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('Could not save — storage full?', 'x'); }
  };
  now ? doit() : (saveTimer = setTimeout(doit, 250));
}
window.addEventListener('pagehide', () => save(true));
document.addEventListener('visibilitychange', () => { if (document.hidden) save(true); });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

const activeExp = () => S.experiments.find((e) => e.id === S.activeId) || S.experiments[0] || null;
const entriesOf = (exp) => (S.entries[exp.id] ||= {});
const entryOf = (exp, date) => { const all = entriesOf(exp); return (all[date] ||= { v: {} }); };
const peekEntry = (exp, date) => (S.entries[exp.id] || {})[date];

function newExperiment(tpl = TEMPLATES[0]) {
  return {
    id: uid(),
    name: tpl.key === 'blank' ? 'My sleep experiment' : tpl.name,
    goal: '',
    start: todayISO(),
    nights: 14,
    conditions: tpl.conds.map(([label, desc]) => ({ label, desc })),
    scheme: 'balanced',
    blockLen: 7,
    seed: Math.floor(Math.random() * 2 ** 31),
    sources: { evening: true, subjective: true, h10: true, apple: true },
    fields: {},
    custom: [],
    primary: tpl.primary,
    overrides: {},
    created: new Date().toISOString(),
  };
}

/* fields of an experiment, resolved */
function fieldOn(exp, src, f) { return !!exp.sources[src.id] && (exp.fields[`${src.id}.${f.id}`] ?? f.def); }
function activeFields(exp, when) {
  const out = [];
  for (const src of SOURCES) {
    if (when && src.when !== when) continue;
    for (const f of src.fields) if (fieldOn(exp, src, f)) out.push({ key: `${src.id}.${f.id}`, src, f });
  }
  for (const c of exp.custom || []) {
    if (when && c.when !== when) continue;
    out.push({ key: `custom.${c.id}`, src: CUSTOM_SRC, f: customField(c) });
  }
  return out;
}
const CUSTOM_SRC = { id: 'custom', name: 'Custom', short: 'Custom', icon: 'sliders' };
function customField(c) {
  const f = { id: c.id, label: c.label || 'Untitled', type: c.type, unit: c.unit || '', better: c.better || undefined, def: true };
  if (c.type === 'scale') { f.min = 1; f.max = 10; }
  return f;
}
function findField(exp, key) {
  const [sid, fid] = key.split('.');
  if (sid === 'custom') { const c = (exp.custom || []).find((x) => x.id === fid); return c ? { key, src: CUSTOM_SRC, f: customField(c) } : null; }
  const src = SOURCES.find((s) => s.id === sid); const f = src && src.fields.find((x) => x.id === fid);
  return f ? { key, src, f } : null;
}

/* schedule */
function schedule(exp) {
  const k = exp.conditions.length; const rnd = mulberry32(exp.seed || 1);
  let block = []; const out = [];
  for (let i = 0; i < exp.nights; i++) {
    let c = null;
    if (exp.scheme === 'alternate') c = i % k;
    else if (exp.scheme === 'balanced') { if (!block.length) block = shuffle([...Array(k).keys()], rnd); c = block.shift(); }
    else if (exp.scheme === 'blocks') c = Math.floor(i / Math.max(1, exp.blockLen || 7)) % k;
    const date = addDays(exp.start, i);
    const ov = exp.overrides?.[date];
    const cond = ov != null && ov < k ? ov : c;
    out.push({ i, date, cond, planned: c, overridden: ov != null && ov !== c });
  }
  return out;
}
const condOn = (exp, date) => { const s = schedule(exp).find((x) => x.date === date); return s ? s.cond : null; };

/* which night is "tonight" / "last night" (a night is named by the evening you go to bed) */
function nightRefs() {
  const now = new Date(); const t = todayISO();
  const tonight = now.getHours() < 5 ? addDays(t, -1) : t;
  return { tonight, lastNight: addDays(tonight, -1), isMorning: now.getHours() >= 5 && now.getHours() < 15 };
}

function completeness(exp, date, when) {
  const fs = activeFields(exp, when).filter((x) => x.f.type !== 'text' && x.f.type !== 'bool');
  const e = peekEntry(exp, date);
  if (!fs.length) return { done: 0, total: 0, pct: 1 };
  const done = e ? fs.filter((x) => hasVal(e.v[x.key])).length : 0;
  return { done, total: fs.length, pct: done / fs.length };
}
const hasVal = (v) => v !== undefined && v !== null && v !== '';

/* value helpers */
function numVal(f, v) {
  if (!hasVal(v)) return null;
  if (f.type === 'time') { let m = timeToMin(v); if (f.wrap && m < 12 * 60) m += 1440; return m; }
  if (f.type === 'bool') return v ? 1 : 0;
  return typeof v === 'number' ? v : parseNum(v);
}
function fmtVal(f, v, withUnit = true) {
  if (v == null || v === '' || (typeof v === 'number' && isNaN(v))) return '–';
  switch (f.type) {
    case 'duration': return fmtDur(v);
    case 'time': return typeof v === 'number' ? minToTime(v) : v;
    case 'scale': return `${round(v, 1)}${withUnit ? `<small>/${f.max}</small>` : ''}`;
    case 'bool': return v ? 'Yes' : 'No';
    case 'int': case 'dec': {
      const s = (f.signed && v > 0 ? '+' : '') + round(v, f.type === 'int' ? 1 : 1);
      return withUnit && f.unit ? `${s}<small>${esc(f.unit)}</small>` : s;
    }
    default: return esc(v);
  }
}
const plain = (h) => String(h).replace(/<small>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

/* stats */
function stats(arr) {
  const n = arr.length; if (!n) return { n: 0, mean: null, sd: null };
  const mean = arr.reduce((a, b) => a + b, 0) / n;
  const sd = n > 1 ? Math.sqrt(arr.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1)) : null;
  return { n, mean, sd };
}
function cohensD(a, b) {
  if (a.n < 2 || b.n < 2) return null;
  const sp = Math.sqrt(((a.n - 1) * a.sd ** 2 + (b.n - 1) * b.sd ** 2) / (a.n + b.n - 2));
  return sp > 0 ? (b.mean - a.mean) / sp : null;
}
function metricSeries(exp, fd) {
  const sch = schedule(exp); const k = exp.conditions.length;
  const groups = Array.from({ length: k }, () => []); const points = [];
  for (const s of sch) {
    const e = peekEntry(exp, s.date); if (!e || s.cond == null) continue;
    const v = numVal(fd.f, e.v[fd.key]); if (v == null) continue;
    groups[s.cond].push(v); points.push({ i: s.i, date: s.date, cond: s.cond, v });
  }
  return { groups: groups.map(stats), raw: groups, points };
}

/* =========================================================================
   UI plumbing
   ========================================================================= */
let tab = 'today';
const TABS = [
  ['today', 'Today', 'moon'], ['nights', 'Nights', 'list'], ['insights', 'Insights', 'chart'], ['export', 'Export', 'share'],
];

function render() {
  const exp = activeExp();
  const app = $('#app');
  let html;
  if (!exp) html = viewWelcome();
  else if (tab === 'nights') html = viewNights(exp);
  else if (tab === 'insights') html = viewInsights(exp);
  else if (tab === 'export') html = viewExport(exp);
  else html = viewToday(exp);
  app.innerHTML = `<div class="view">${html}</div>`;
  const tb = $('#tabbar');
  tb.classList.toggle('hidden', !exp);
  tb.innerHTML = `<div class="inner">${TABS.map(([id, label, ic]) => `<button data-tab="${id}" class="${tab === id ? 'on' : ''}" aria-current="${tab === id}">${icon(ic)}<span>${label}</span></button>`).join('')}</div>`;
  if (tab === 'today') requestAnimationFrame(() => { const el = $('.night.today'); el && el.scrollIntoView({ inline: 'center', block: 'nearest' }); });
}

let toastTimer;
function toast(msg, ic = 'check') {
  const t = $('#toast'); t.innerHTML = `${icon(ic)}<span>${esc(msg)}</span>`; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

function topBar(eyebrow, title, right = '') {
  return `<header class="top"><div class="grow"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1></div>${right}</header>`;
}
const gearBtn = () => `<button class="icon-btn" data-action="experiments" aria-label="Experiments & settings">${icon('gear')}</button>`;
const badge = (c, size = '') => c == null ? `<span class="badge none ${size}">?</span>` : `<span class="badge c${c} ${size}">${LETTERS[c]}</span>`;
const condName = (exp, c) => c == null ? 'Not set' : exp.conditions[c]?.label || LETTERS[c];

/* =========================================================================
   Views
   ========================================================================= */
function viewWelcome() {
  return `
  <div class="empty-state" style="padding-top:12vh">
    <div class="big-ico">${icon('flask')}</div>
    <h2>Sleep A/B Logger</h2>
    <p>Test what actually improves your sleep. Pick a setup, log each night in seconds, then export everything for an AI to analyse.</p>
  </div>
  <p class="section-title">Start from a template</p>
  <div class="tpl-grid">
    ${TEMPLATES.map((t) => `<button class="tpl" data-action="new-exp" data-tpl="${t.key}"><b>${esc(t.name)}</b><span>${esc(t.blurb)}</span></button>`).join('')}
  </div>
  <p class="faint small" style="text-align:center;margin-top:22px">Everything is stored on this device only.<br/>Have a backup? <button class="link" data-action="import">Import it</button></p>`;
}

function viewToday(exp) {
  const sch = schedule(exp);
  const { tonight, lastNight, isMorning } = nightRefs();
  const first = exp.start, last = addDays(exp.start, exp.nights - 1);
  const loggedCount = sch.filter((s) => completeness(exp, s.date, 'morning').done > 0).length;
  let hero;

  if (tonight < first) {
    const days = diffDays(tonight, first); const c0 = sch[0]?.cond;
    hero = `
    <div class="card hero" style="--glow:rgba(154,168,255,.25)">
      <div class="hero-main">
        ${ringSVG(0, `<b>${days}</b><span>${days === 1 ? 'day' : 'days'} to go</span>`)}
        <div class="grow">
          <h2>Starts ${esc(fmtDate(first, { weekday: 'long', day: 'numeric', month: 'short' }))}</h2>
          <p class="cond-title">${exp.nights} nights · ${exp.conditions.length} conditions</p>
          <p class="cond-desc">First night: ${badge(c0, 'sm')} ${esc(condName(exp, c0))}</p>
        </div>
      </div>
    </div>`;
  } else if (tonight > last) {
    hero = `
    <div class="card hero" style="--glow:rgba(79,209,139,.22)">
      <div class="hero-main">
        ${ringSVG(1, `<b>${loggedCount}</b><span>of ${exp.nights}</span>`)}
        <div class="grow">
          <h2>Experiment complete</h2>
          <p class="cond-title">Time to analyse</p>
          <p class="cond-desc">Export your log together with your H10 and Apple Health data.</p>
        </div>
      </div>
      <div class="btn-grid" style="margin-top:16px">
        <button class="btn" data-tab="insights">${icon('chart')} Insights</button>
        <button class="btn primary" data-tab="export">${icon('share')} Export</button>
      </div>
    </div>`;
  } else {
    const idx = diffDays(first, tonight); const s = sch[idx]; const c = s.cond;
    const glow = c == null ? 'rgba(154,168,255,.25)' : ['rgba(51,140,237,.35)', 'rgba(231,102,36,.32)', 'rgba(0,168,136,.32)'][c];
    hero = `
    <div class="card hero" style="--glow:${glow}">
      <div class="hero-main">
        ${ringSVG((idx + 1) / exp.nights, `<b>${idx + 1}</b><span>of ${exp.nights}</span>`)}
        <div class="grow">
          <h2>Tonight · ${esc(fmtDate(tonight, { weekday: 'long' }))}</h2>
          <div class="row" style="gap:10px">${badge(c, 'lg')}<p class="cond-title grow">${esc(condName(exp, c))}</p></div>
          ${c != null && exp.conditions[c].desc ? `<p class="cond-desc">${esc(exp.conditions[c].desc)}</p>` : ''}
          ${c == null ? `<p class="cond-desc">Manual schedule — choose tonight's condition.</p>` : ''}
        </div>
      </div>
      ${c == null ? `<div class="seg" style="margin-top:16px">${exp.conditions.map((x, i) => `<button class="c${i}" data-action="set-cond" data-date="${tonight}" data-c="${i}">${LETTERS[i]} · ${esc(x.label)}</button>`).join('')}</div>` : ''}
    </div>`;
  }

  const inRange = (d) => d >= first && d <= last;
  const tasks = [];
  const hasFields = (w) => completeness(exp, tonight, w).total > 0;
  if (inRange(lastNight) && hasFields('morning')) tasks.push(taskCard(exp, lastNight, 'morning', 'Morning check-in', `Last night · ${condName(exp, condOn(exp, lastNight))}`));
  if (inRange(tonight) && hasFields('evening')) tasks.push(taskCard(exp, tonight, 'evening', 'Evening check-in', `Before bed · ${fmtDate(tonight, { weekday: 'long' })}`));
  if (!isMorning) tasks.reverse();

  const strip = `<div class="strip" role="list">${sch.map((s) => {
    const cm = completeness(exp, s.date, 'morning'); const ce = completeness(exp, s.date, 'evening');
    const any = cm.done + ce.done; const full = cm.pct === 1;
    return `<button role="listitem" class="night ${s.date === tonight ? 'today' : ''} ${s.date > tonight ? 'future' : ''}" data-action="open-night" data-date="${s.date}" aria-label="Night ${s.i + 1}, ${esc(fmtDate(s.date))}, condition ${s.cond == null ? 'not set' : LETTERS[s.cond]}">
      <span class="d">${esc(fmtDate(s.date, { weekday: 'short' }).slice(0, 2))}</span>
      ${badge(s.cond, 'sm')}
      <span class="n num">${parseISO(s.date).getDate()}</span>
      <span class="dot ${full ? 'ok' : any ? 'part' : ''}"></span>
    </button>`;
  }).join('')}</div>`;

  return `
    ${topBar(exp.name, tonight > last ? 'Done' : tonight < first ? 'Get ready' : isMorning ? 'Good morning' : 'Tonight', gearBtn())}
    ${hero}
    ${tasks.join('')}
    <p class="section-title">Schedule</p>
    ${strip}
    <div class="legend" style="margin:2px 4px 0">
      ${exp.conditions.map((c, i) => `<span>${badge(i, 'sm')} ${esc(c.label)}</span>`).join('')}
    </div>`;
}

function ringSVG(p, label) {
  const r = 40, C = 2 * Math.PI * r;
  return `<div class="ring"><svg viewBox="0 0 92 92"><circle class="track" cx="46" cy="46" r="${r}" stroke-width="7" fill="none"/>
    <circle class="bar" cx="46" cy="46" r="${r}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - clamp(p, 0, 1))}"/></svg>
    <div class="ring-label">${label}</div></div>`;
}
function miniRing(p) {
  const r = 10, C = 2 * Math.PI * r;
  return `<svg class="mini-ring" viewBox="0 0 26 26"><circle class="track" cx="13" cy="13" r="${r}" stroke-width="3.5" fill="none"/>
  ${p > 0 ? `<circle class="bar" cx="13" cy="13" r="${r}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}" style="stroke:${p < 1 ? 'var(--warn)' : 'var(--good)'}"/>` : ''}</svg>`;
}

function taskCard(exp, date, when, title, sub) {
  const c = completeness(exp, date, when); const done = c.total && c.done === c.total;
  return `<button class="card task pressable ${done ? 'done' : ''}" data-action="open-night" data-date="${date}" data-focus="${when}">
    <span class="ico">${icon(done ? 'check' : when === 'morning' ? 'sunrise' : 'moon')}</span>
    <span class="grow">
      <h3>${esc(title)}</h3>
      <p>${esc(sub)} · ${c.done}/${c.total}</p>
      <div class="progress"><i style="width:${Math.round(c.pct * 100)}%"></i></div>
    </span>
    <span class="chev">${icon('chev')}</span>
  </button>`;
}

let nightFilter = 'all';
function viewNights(exp) {
  const sch = schedule(exp); const { tonight } = nightRefs();
  const prim = exp.primary && findField(exp, exp.primary);
  const list = sch.filter((s) => nightFilter === 'all' || String(s.cond) === nightFilter);
  const shown = list.filter((s) => s.date <= tonight).reverse();
  const upcoming = list.filter((s) => s.date > tonight);
  const row = (s) => {
    const e = peekEntry(exp, s.date);
    const cm = completeness(exp, s.date, 'morning'), ce = completeness(exp, s.date, 'evening');
    const p = (cm.done + ce.done) / Math.max(1, cm.total + ce.total);
    const pv = prim && e ? numVal(prim.f, e.v[prim.key]) : null;
    return `<button class="list-row" data-action="open-night" data-date="${s.date}">
      ${badge(s.cond)}
      <div class="grow"><div class="t">${esc(fmtDate(s.date))}</div><div class="s">Night ${s.i + 1} · ${esc(condName(exp, s.cond))}${s.overridden ? ' (changed)' : ''}${e?.v?.adherence && e.v.adherence !== 'Yes' ? ` · adherence: ${esc(e.v.adherence)}` : ''}</div></div>
      ${prim ? `<div class="v">${pv == null ? '<span class="faint">–</span>' : fmtVal(prim.f, pv)}<span class="cap">${esc(prim.f.label)}</span></div>` : ''}
      ${miniRing(p)}
    </button>`;
  };
  // group past nights by week
  let html = '', curWeek = null, buf = [];
  const flush = () => { if (buf.length) html += `<div class="week-label">${esc(curWeek)}</div><div class="list">${buf.join('')}</div>`; buf = []; };
  for (const s of shown) {
    const w = `Week ${Math.floor(s.i / 7) + 1}`;
    if (w !== curWeek) { flush(); curWeek = w; }
    buf.push(row(s));
  }
  flush();
  return `
    ${topBar(exp.name, 'Nights', gearBtn())}
    <div class="filters">
      <button class="${nightFilter === 'all' ? 'on' : ''}" data-action="filter" data-f="all">All</button>
      ${exp.conditions.map((c, i) => `<button class="${nightFilter === String(i) ? 'on' : ''}" data-action="filter" data-f="${i}">${badge(i, 'sm')} ${esc(c.label)}</button>`).join('')}
    </div>
    ${html || `<div class="empty-state"><div class="big-ico">${icon('moon')}</div><h2>No nights yet</h2><p>Your first night is ${esc(fmtDate(exp.start, { weekday: 'long', day: 'numeric', month: 'long' }))}.</p></div>`}
    ${upcoming.length ? `<div class="week-label">Upcoming</div><div class="list">${upcoming.slice(0, 14).map(row).join('')}</div>${upcoming.length > 14 ? `<p class="faint small" style="text-align:center">+ ${upcoming.length - 14} more</p>` : ''}` : ''}`;
}

/* ---------- insights ---------- */
function viewInsights(exp) {
  const k = exp.conditions.length;
  const metrics = activeFields(exp, 'morning').filter((x) => NUMERIC.has(x.f.type));
  if (exp.primary) { const i = metrics.findIndex((m) => m.key === exp.primary); if (i > 0) metrics.unshift(metrics.splice(i, 1)[0]); }
  const sch = schedule(exp);
  const logged = Array.from({ length: k }, () => 0);
  for (const s of sch) if (s.cond != null && completeness(exp, s.date, 'morning').done > 0) logged[s.cond]++;
  const total = logged.reduce((a, b) => a + b, 0);

  if (!total) {
    return `${topBar(exp.name, 'Insights', gearBtn())}
    <div class="card empty-state"><div class="big-ico">${icon('chart')}</div><h2>Nothing to compare yet</h2><p>Log a few mornings in each condition and your comparisons appear here.</p></div>`;
  }

  const prim = metrics[0];
  const primaryCard = prim ? metricCard(exp, prim, true) : '';
  const rest = metrics.slice(1).map((m) => metricCard(exp, m, false)).join('');

  return `
    ${topBar(exp.name, 'Insights', gearBtn())}
    <div class="kpis" style="--k:${k}">
      ${exp.conditions.map((c, i) => `<div class="kpi"><div class="lab">${badge(i, 'sm')} ${esc(c.label)}</div><div class="big">${logged[i]}<small>nights</small></div></div>`).join('')}
    </div>
    <p class="faint small" style="margin:4px 4px 0">Descriptive only — with few nights, differences are often noise. Export for a proper analysis.</p>
    ${prim ? `<p class="section-title">Primary outcome</p>${primaryCard}` : ''}
    ${rest ? `<p class="section-title">All metrics</p>${rest}` : ''}
    ${confounderCard(exp)}`;
}

function effectLine(exp, fd, groups) {
  const a = groups[0]; const parts = [];
  for (let i = 1; i < groups.length; i++) {
    const b = groups[i];
    if (a.n < 1 || b.n < 1) { parts.push(`<div class="effect">${badge(i, 'sm')} vs ${badge(0, 'sm')} <span class="faint">needs nights in both</span></div>`); continue; }
    const diff = b.mean - a.mean;
    const pct = a.mean ? (diff / Math.abs(a.mean)) * 100 : null;
    const d = cohensD(a, b);
    let verdict = '';
    if (fd.f.better && Math.abs(diff) > 1e-9) {
      const good = (diff > 0) === (fd.f.better === 'up');
      verdict = `<span class="tag ${good ? 'good' : 'bad'}">${good ? 'better' : 'worse'}</span>`;
    }
    const dStr = fd.f.type === 'duration' ? `${diff >= 0 ? '+' : '−'}${fmtDur(Math.abs(diff))}` : fd.f.type === 'time' ? `${diff >= 0 ? '+' : '−'}${fmtDur(Math.abs(diff))}` : `${diff >= 0 ? '+' : '−'}${round(Math.abs(diff), 1)}${fd.f.unit ? ' ' + esc(fd.f.unit) : ''}`;
    parts.push(`<div class="effect">${badge(i, 'sm')} vs ${badge(0, 'sm')} <b>${dStr}</b>${pct != null && fd.f.type !== 'time' ? `<span>(${pct >= 0 ? '+' : '−'}${Math.abs(round(pct, 0))}%)</span>` : ''}${d != null ? `<span class="faint">d = ${round(d, 2)}</span>` : ''}${verdict}</div>`);
  }
  return parts.join('');
}

function metricCard(exp, fd, big) {
  const { groups, raw, points } = metricSeries(exp, fd); const k = exp.conditions.length;
  if (!points.length) {
    return `<div class="card"><div class="metric-head"><h3>${esc(fd.f.label)}</h3><span class="src">${esc(fd.src.short)}</span></div><p class="faint small" style="margin:8px 0 0">No values logged yet.</p></div>`;
  }
  const fmt = (v) => fmtVal(fd.f, v);
  const cmp = `<div class="cmp" style="--k:${k}">${groups.map((g, i) => `<div><div class="row" style="gap:6px">${badge(i, 'sm')}<span class="m">${g.n ? fmt(g.mean) : '–'}</span></div><div class="sd">${g.n ? `n=${g.n}${g.sd != null ? ` · SD ${fd.f.type === 'duration' || fd.f.type === 'time' ? fmtDur(g.sd) : round(g.sd, 1)}` : ''}` : 'no data'}</div></div>`).join('')}</div>`;
  const chart = stripChart(exp, fd, raw, groups, points);
  const timeline = big ? timelineChart(exp, fd, points) : '';
  return `<div class="card">
    <div class="metric-head"><h3>${esc(fd.f.label)}</h3><span class="src">${esc(fd.src.short)}${fd.f.better ? ` · ${fd.f.better === 'up' ? 'higher' : 'lower'} is better` : ''}</span></div>
    ${cmp}
    ${effectLine(exp, fd, groups)}
    ${chart}
    ${timeline}
  </div>`;
}

function yScale(vals, h, top, bottom) {
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (lo === hi) { lo -= 1; hi += 1; }
  const padv = (hi - lo) * 0.12; lo -= padv; hi += padv;
  return { lo, hi, y: (v) => top + (1 - (v - lo) / (hi - lo)) * (h - top - bottom) };
}
const tickFmt = (fd, v) => fd.f.type === 'duration' ? fmtDur(v) : fd.f.type === 'time' ? minToTime(v) : String(round(v, Math.abs(v) < 10 ? 1 : 0));

function stripChart(exp, fd, raw, groups, points) {
  const k = exp.conditions.length; const W = 320, H = 132, L = 40, R = 8, T = 8, B = 10;
  const sc = yScale(points.map((p) => p.v), H, T, B);
  const colW = (W - L - R) / k;
  const ticks = [sc.lo + (sc.hi - sc.lo) * 0.15, (sc.lo + sc.hi) / 2, sc.hi - (sc.hi - sc.lo) * 0.15];
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(fd.f.label)} per night by condition">`;
  for (const t of ticks) s += `<line class="grid" x1="${L}" x2="${W - R}" y1="${sc.y(t)}" y2="${sc.y(t)}"/><text x="${L - 6}" y="${sc.y(t) + 3}" text-anchor="end">${esc(tickFmt(fd, t))}</text>`;
  const byCond = Array.from({ length: k }, () => []);
  points.forEach((p) => byCond[p.cond].push(p));
  byCond.forEach((pts, c) => {
    const cx = L + colW * (c + 0.5);
    pts.forEach((p, j) => {
      const jit = ((mulberry32(p.i * 7919 + 3)() - 0.5) * colW * 0.5);
      const x = cx + jit, y = sc.y(p.v);
      s += `<circle class="dot" cx="${x}" cy="${y}" r="5" fill="var(--c${c})" opacity=".9"/>`;
      s += `<circle class="hit" cx="${x}" cy="${y}" r="12" data-tip="${esc(`${LETTERS[c]} · ${fmtDate(p.date)} · ${plain(fmtVal(fd.f, p.v))}`)}"/>`;
    });
    if (groups[c].n) { const y = sc.y(groups[c].mean); s += `<line class="mean" x1="${cx - colW * 0.32}" x2="${cx + colW * 0.32}" y1="${y}" y2="${y}"/>`; }
  });
  s += `</svg>`;
  s += `<div class="legend">${exp.conditions.map((c, i) => `<span>${badge(i, 'sm')} ${esc(c.label)}</span>`).join('')}<span><svg width="18" height="4"><line x1="1" x2="17" y1="2" y2="2" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/></svg> mean</span></div>`;
  return s;
}

function timelineChart(exp, fd, points) {
  if (points.length < 2) return '';
  const W = 320, H = 120, L = 40, R = 10, T = 10, B = 18;
  const sc = yScale(points.map((p) => p.v), H, T, B);
  const x = (i) => L + (exp.nights <= 1 ? 0 : (i / (exp.nights - 1)) * (W - L - R));
  const ticks = [sc.lo + (sc.hi - sc.lo) * 0.15, sc.hi - (sc.hi - sc.lo) * 0.15];
  let s = `<p class="faint small" style="margin:18px 0 0">Over the experiment</p><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(fd.f.label)} over time">`;
  for (const t of ticks) s += `<line class="grid" x1="${L}" x2="${W - R}" y1="${sc.y(t)}" y2="${sc.y(t)}"/><text x="${L - 6}" y="${sc.y(t) + 3}" text-anchor="end">${esc(tickFmt(fd, t))}</text>`;
  s += `<text x="${L}" y="${H - 3}">Night 1</text><text x="${W - R}" y="${H - 3}" text-anchor="end">Night ${exp.nights}</text>`;
  s += `<polyline class="conn" points="${points.map((p) => `${x(p.i)},${sc.y(p.v)}`).join(' ')}"/>`;
  for (const p of points) {
    s += `<circle class="dot" cx="${x(p.i)}" cy="${sc.y(p.v)}" r="4.5" fill="var(--c${p.cond})"/>`;
    s += `<circle class="hit" cx="${x(p.i)}" cy="${sc.y(p.v)}" r="11" data-tip="${esc(`Night ${p.i + 1} · ${LETTERS[p.cond]} · ${plain(fmtVal(fd.f, p.v))}`)}"/>`;
  }
  return s + '</svg>';
}

function confounderCard(exp) {
  const k = exp.conditions.length; const sch = schedule(exp);
  const rows = [];
  // adherence
  const adh = Array.from({ length: k }, () => ({ y: 0, n: 0 }));
  for (const s of sch) { const e = peekEntry(exp, s.date); if (!e || s.cond == null || !e.v.adherence) continue; adh[s.cond].n++; if (e.v.adherence === 'Yes') adh[s.cond].y++; }
  rows.push(['Protocol followed', adh.map((a) => a.n ? `${Math.round((a.y / a.n) * 100)}%` : '–')]);
  for (const fd of activeFields(exp, 'evening')) {
    if (NUMERIC.has(fd.f.type)) {
      const { groups } = metricSeries(exp, fd);
      rows.push([fd.f.label, groups.map((g) => g.n ? plain(fmtVal(fd.f, g.mean)) : '–')]);
    } else if (fd.f.type === 'bool') {
      const c = Array.from({ length: k }, () => ({ y: 0, n: 0 }));
      for (const s of sch) { const e = peekEntry(exp, s.date); const v = e?.v[fd.key]; if (s.cond == null || v == null) continue; c[s.cond].n++; if (v) c[s.cond].y++; }
      rows.push([fd.f.label, c.map((a) => a.n ? `${Math.round((a.y / a.n) * 100)}%` : '–')]);
    } else if (fd.f.type === 'choice') {
      const last = fd.f.options[fd.f.options.length - 1];
      const c = Array.from({ length: k }, () => ({ y: 0, n: 0 }));
      for (const s of sch) { const e = peekEntry(exp, s.date); const v = e?.v[fd.key]; if (s.cond == null || !v) continue; c[s.cond].n++; if (v === last) c[s.cond].y++; }
      rows.push([`${fd.f.label}: ${last}`, c.map((a) => a.n ? `${Math.round((a.y / a.n) * 100)}%` : '–')]);
    }
  }
  return `<p class="section-title">Balance check</p>
  <div class="card">
    <p class="muted small" style="margin:0 0 12px">Were conditions comparable? Big gaps here can explain differences above.</p>
    <table class="t"><thead><tr><th></th>${exp.conditions.map((c, i) => `<th>${badge(i, 'sm')}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([l, vals]) => `<tr><td>${esc(l)}</td>${vals.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
  </div>`;
}

/* ---------- export view ---------- */
const exportOpts = { notes: true, empty: false };
function viewExport(exp) {
  const sch = schedule(exp);
  const logged = sch.filter((s) => { const e = peekEntry(exp, s.date); return e && Object.values(e.v).some(hasVal); }).length;
  const md = buildMarkdown(exp);
  return `
    ${topBar(exp.name, 'Export', gearBtn())}
    <div class="card">
      <div class="row"><span class="src-ico">${icon('sparkle')}</span><div class="grow"><h2>Ready for AI analysis</h2><p class="muted small" style="margin:0">${logged} of ${exp.nights} nights logged · ${activeFields(exp).length} metrics</p></div></div>
      <div class="stack" style="margin-top:16px">
        <button class="btn primary block" data-action="share">${icon('share')} Share for AI</button>
        <div class="btn-grid">
          <button class="btn" data-action="copy">${icon('copy')} Copy text</button>
          <button class="btn" data-action="dl-md">${icon('note')} .md file</button>
          <button class="btn" data-action="dl-csv">${icon('download')} CSV</button>
          <button class="btn" data-action="dl-json">${icon('download')} JSON</button>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="field inline"><div class="field-head"><span class="lbl">Include notes</span></div><label class="switch"><input type="checkbox" data-opt="notes" ${exportOpts.notes ? 'checked' : ''}/><span></span></label></div>
      <div class="field inline"><div class="field-head"><span class="lbl">Include unlogged nights</span></div><label class="switch"><input type="checkbox" data-opt="empty" ${exportOpts.empty ? 'checked' : ''}/><span></span></label></div>
    </div>
    <div class="card">
      <h2>How to analyse</h2>
      <ol class="steps">
        <li>Tap <b>Share for AI</b> and pick ChatGPT, Claude or Files. The text already contains the analysis prompt, design and every night.</li>
        ${exp.sources.h10 ? '<li>Add your <b>Polar H10</b> exports (RR-interval / HR CSV from Polar Flow, Elite HRV, HRV4Training or Polar Sensor Logger).</li>' : ''}
        ${exp.sources.apple ? '<li>Add your <b>Apple Health</b> export: Health app → profile picture → <b>Export All Health Data</b> (or a sleep CSV from an export app).</li>' : ''}
        <li>Send. The prompt tells the AI how to match files to nights by date.</li>
      </ol>
    </div>
    <div class="card">
      <details><summary>Preview export</summary><pre class="preview">${esc(md)}</pre></details>
    </div>`;
}

/* =========================================================================
   Export builders
   ========================================================================= */
function exportRows(exp) {
  const sch = schedule(exp); const fields = activeFields(exp);
  return sch.map((s) => {
    const e = peekEntry(exp, s.date);
    const any = e && Object.values(e.v).some(hasVal);
    return { s, e, any, fields };
  }).filter((r) => exportOpts.empty || r.any);
}
function colName(fd) {
  const u = fd.f.type === 'duration' ? 'min' : fd.f.unit && fd.f.type !== 'scale' ? fd.f.unit.replace(/[^a-z0-9%]/gi, '') : '';
  return `${fd.src.id}_${fd.f.id}${u ? '_' + (u === '%' ? 'pct' : u) : ''}`;
}
function rawCell(fd, v) {
  if (!hasVal(v)) return '';
  if (fd.f.type === 'bool') return v ? 'yes' : 'no';
  if (fd.f.type === 'duration' || fd.f.type === 'int' || fd.f.type === 'dec' || fd.f.type === 'scale') return String(v);
  return String(v);
}
const csvEsc = (v) => { v = String(v ?? ''); return /[",\n;]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };

function buildCSV(exp) {
  const fields = activeFields(exp);
  const head = ['night', 'date_bed', 'date_wake', 'weekday', 'condition', 'condition_label', 'adherence', ...fields.map(colName)];
  if (exportOpts.notes) head.push('notes');
  const lines = [head.join(',')];
  for (const { s, e } of exportRows(exp)) {
    const v = e?.v || {};
    const row = [s.i + 1, s.date, addDays(s.date, 1), parseISO(s.date).toLocaleDateString('en-US', { weekday: 'short' }), s.cond == null ? '' : LETTERS[s.cond], s.cond == null ? '' : exp.conditions[s.cond].label, v.adherence || '', ...fields.map((fd) => rawCell(fd, v[fd.key]))];
    if (exportOpts.notes) row.push(v.notes || '');
    lines.push(row.map(csvEsc).join(','));
  }
  return lines.join('\n');
}

function summaryTable(exp) {
  const k = exp.conditions.length;
  const metrics = activeFields(exp).filter((x) => NUMERIC.has(x.f.type));
  const head = `| Metric | ${exp.conditions.map((c, i) => `${LETTERS[i]} mean ± SD (n)`).join(' | ')} |${k > 1 ? ' Δ B−A | Cohen d |' : ''}`;
  const sep = `|---|${exp.conditions.map(() => '---').join('|')}|${k > 1 ? '---|---|' : ''}`;
  const rows = metrics.map((fd) => {
    const { groups } = metricSeries(exp, fd);
    const f = (v) => v == null ? '–' : fd.f.type === 'duration' ? fmtDur(v) : fd.f.type === 'time' ? minToTime(v) : round(v, 1);
    const sdf = (v) => v == null ? '' : fd.f.type === 'duration' || fd.f.type === 'time' ? ` ± ${fmtDur(v)}` : ` ± ${round(v, 1)}`;
    const cells = groups.map((g) => g.n ? `${f(g.mean)}${sdf(g.sd)} (${g.n})` : '–');
    let extra = '';
    if (k > 1) {
      const a = groups[0], b = groups[1];
      const diff = a.n && b.n ? b.mean - a.mean : null;
      const d = cohensD(a, b);
      extra = ` ${diff == null ? '–' : fd.f.type === 'duration' || fd.f.type === 'time' ? (diff >= 0 ? '+' : '−') + fmtDur(Math.abs(diff)) : (diff >= 0 ? '+' : '') + round(diff, 2)} | ${d == null ? '–' : round(d, 2)} |`;
    }
    return `| ${fd.f.label}${fd.f.unit && fd.f.type !== 'scale' ? ` (${fd.f.unit})` : ''} [${fd.src.short}] | ${cells.join(' | ')} |${extra}`;
  });
  return [head, sep, ...rows].join('\n');
}

function buildMarkdown(exp) {
  const sch = schedule(exp); const fields = activeFields(exp);
  const last = addDays(exp.start, exp.nights - 1);
  const rows = exportRows(exp);
  const prim = exp.primary && findField(exp, exp.primary);
  const schemeTxt = exp.scheme === 'blocks' ? `Blocks of ${exp.blockLen} nights per condition` : SCHEMES[exp.scheme].name + (exp.scheme === 'balanced' ? ` (random order within each block of ${exp.conditions.length} nights)` : '');
  const overrides = sch.filter((s) => s.overridden).length;
  const dict = fields.map((fd) => {
    const unit = fd.f.type === 'duration' ? 'minutes' : fd.f.type === 'time' ? 'HH:MM (24h, local)' : fd.f.type === 'scale' ? `${fd.f.min}–${fd.f.max} scale${fd.f.ends ? ` (${fd.f.min} = ${fd.f.ends[0]}, ${fd.f.max} = ${fd.f.ends[1]})` : ''}` : fd.f.type === 'bool' ? 'yes/no' : fd.f.type === 'choice' ? fd.f.options.join(' / ') : fd.f.unit || (fd.f.type === 'text' ? 'text' : 'count');
    const when = fd.src.when === 'evening' || (fd.src.id === 'custom' && (exp.custom.find((c) => c.id === fd.f.id) || {}).when === 'evening') ? 'evening before' : 'next morning';
    return `| ${colName(fd)} | ${fd.f.label} | ${unit} | ${fd.src.name} | ${when} | ${fd.f.better ? (fd.f.better === 'up' ? 'higher' : 'lower') : '–'} |`;
  }).join('\n');
  const enabledSources = SOURCES.filter((s) => exp.sources[s.id]).map((s) => s.name).concat((exp.custom || []).length ? ['Custom metrics'] : []);

  return `# Sleep experiment: ${exp.name}

_Exported ${new Date().toLocaleString()} from Sleep A/B Logger._

## Analysis request
You are an expert in sleep science, HRV and n-of-1 (single-subject) experiments. Analyse my personal sleep experiment below.

**Files I may attach alongside this text**
${exp.sources.h10 ? '- **Polar H10** recordings (RR intervals and/or heart rate, CSV/TXT). Compute nightly or morning HRV (RMSSD, ln RMSSD, SDNN) and resting HR yourself from the raw RR data where possible; prefer that over the hand-typed values in the table, but use the table to cross-check.\n' : ''}${exp.sources.apple ? `- **Apple Health export** (\`export.zip\` → \`export.xml\`, or CSVs). Relevant types: \`HKCategoryTypeIdentifierSleepAnalysis\` (stages: InBed, AsleepCore, AsleepDeep, AsleepREM, Awake), \`HKQuantityTypeIdentifierHeartRateVariabilitySDNN\`, \`HKQuantityTypeIdentifierRestingHeartRate\`, \`HKQuantityTypeIdentifierRespiratoryRate\`, \`HKQuantityTypeIdentifierAppleSleepingWristTemperature\`, \`HKQuantityTypeIdentifierOxygenSaturation\`. Only use records between ${exp.start} and ${addDays(last, 1)}.\n` : ''}- If no files are attached, analyse the table alone.

**How to match data to nights:** each row is one night, named by the **evening I went to bed** (\`date_bed\`). The sleep itself and morning readings fall on \`date_wake\` (the next calendar day). Assign any sleep/HRV record that starts between 18:00 on \`date_bed\` and 12:00 on \`date_wake\` to that night. Evening fields describe the day *before* the night.

**Please do this**
1. Check data quality: missing nights, outliers, adherence, and whether my typed values agree with the device files.
2. Compare conditions on every outcome${prim ? `, focusing on the primary outcome **${prim.f.label}**` : ''}: means, medians, mean difference with 95% CI (bootstrap or t), and standardised effect size. ${exp.scheme === 'balanced' ? 'Exploit the block-randomised design (compare within blocks / paired) where it helps.' : ''}
3. Look for confounders (caffeine, alcohol, workouts, stress, bedtime, weekday/weekend) and time trends or carry-over effects from the previous night; adjust (e.g. regression with condition + covariates + night index) if the data allow.
4. Be honest about power: with this few nights, say what effect sizes are detectable and how many more nights would be needed.
5. Give a clear verdict per condition (likely helps / likely no effect / inconclusive), the 3 most useful charts to look at, and concrete next steps for the next experiment.

## Design
- **Hypothesis / goal:** ${exp.goal || '_not stated_'}
- **Period:** ${exp.start} → ${last} (${exp.nights} nights planned, ${rows.filter((r) => r.any).length} logged)
- **Conditions:**
${exp.conditions.map((c, i) => `  - **${LETTERS[i]} — ${c.label}**${c.desc ? `: ${c.desc}` : ''}`).join('\n')}
- **Assignment:** ${schemeTxt}${overrides ? `; ${overrides} night(s) were manually changed from the plan` : ''}
- **Primary outcome:** ${prim ? `${prim.f.label} (${prim.src.name})` : '_not set_'}
- **Data sources:** ${enabledSources.join(', ')}
- **Adherence** column: did I actually follow the night's condition (Yes / Partly / No)?

## Metric dictionary
| Column | Meaning | Unit / scale | Source | Logged | Better |
|---|---|---|---|---|---|
${dict}

## Nightly log (CSV)
\`\`\`csv
${buildCSV(exp)}
\`\`\`

## Quick summary by condition (from the app, descriptive only)
${summaryTable(exp)}
`;
}

function buildJSON(exp) {
  return JSON.stringify({
    app: 'Sleep A/B Logger', format: 1, exported: new Date().toISOString(),
    experiment: exp,
    schedule: schedule(exp).map((s) => ({ night: s.i + 1, date_bed: s.date, condition: s.cond == null ? null : LETTERS[s.cond], planned: s.planned == null ? null : LETTERS[s.planned] })),
    entries: S.entries[exp.id] || {},
  }, null, 2);
}

function slug(s) { return (s || 'experiment').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'experiment'; }
function download(name, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
}
async function shareExport(exp) {
  const md = buildMarkdown(exp); const base = `sleep-ab-${slug(exp.name)}-${todayISO()}`;
  const files = [new File([md], `${base}.md`, { type: 'text/markdown' }), new File([buildCSV(exp)], `${base}.csv`, { type: 'text/csv' })];
  try {
    if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files, title: `Sleep experiment: ${exp.name}` }); return; }
    if (navigator.share) { await navigator.share({ title: `Sleep experiment: ${exp.name}`, text: md }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  await copyText(md);
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); toast('Copied to clipboard'); }
  catch { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('Copied to clipboard'); }
}

/* =========================================================================
   Sheets
   ========================================================================= */
const sheetStack = [];
function openSheet({ title, sub = '', left = '', right = '', body, onClose, onMount }) {
  const wrap = document.createElement('div'); wrap.className = 'sheet-wrap';
  wrap.innerHTML = `<div class="sheet-backdrop"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <header class="sheet-head"><div class="left">${left}</div><div class="title">${esc(title)}${sub ? `<small>${sub}</small>` : ''}</div><div class="right">${right || `<button class="link" data-action="close-sheet">Done</button>`}</div></header>
    <div class="sheet-body">${body}</div></section>`;
  $('#sheets').appendChild(wrap);
  const rec = { wrap, onClose }; sheetStack.push(rec);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('open')));
  wrap.querySelector('.sheet-backdrop').addEventListener('click', () => closeSheet());
  attachDrag(wrap);
  onMount && onMount(wrap);
  return wrap;
}
function closeSheet(silent) {
  const rec = sheetStack.pop(); if (!rec) return;
  rec.wrap.classList.remove('open');
  setTimeout(() => rec.wrap.remove(), 420);
  if (!sheetStack.length) document.body.style.overflow = '';
  if (!silent && rec.onClose) rec.onClose();
  save(true);
  if (!silent) render();
}
function attachDrag(wrap) {
  const head = wrap.querySelector('.sheet-head'); const sheet = wrap.querySelector('.sheet');
  let y0 = null, dy = 0;
  head.addEventListener('touchstart', (e) => { if (e.target.closest('button')) return; y0 = e.touches[0].clientY; dy = 0; wrap.classList.add('dragging'); }, { passive: true });
  head.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sheet.style.transform = `translateY(${dy}px)`; }, { passive: true });
  head.addEventListener('touchend', () => { if (y0 == null) return; wrap.classList.remove('dragging'); sheet.style.transform = ''; y0 = null; if (dy > 110) closeSheet(); });
}
const topSheet = () => sheetStack[sheetStack.length - 1]?.wrap;

/* ---------- night entry editor ---------- */
let editing = null; // {expId, date}
function openNight(date, focus) {
  const exp = activeExp(); if (!exp) return;
  const sch = schedule(exp); const s = sch.find((x) => x.date === date); if (!s) return;
  editing = { expId: exp.id, date };
  const e = peekEntry(exp, date) || { v: {} };
  const v = e.v;
  const evening = activeFields(exp, 'evening');
  const morningGroups = [];
  for (const src of SOURCES.filter((x) => x.when === 'morning' && exp.sources[x.id])) {
    const fs = activeFields(exp, 'morning').filter((x) => x.src.id === src.id);
    if (fs.length) morningGroups.push({ src, fs });
  }
  const customMorning = activeFields(exp, 'morning').filter((x) => x.src.id === 'custom');
  if (customMorning.length) morningGroups.push({ src: CUSTOM_SRC, fs: customMorning });

  const condSeg = `<div class="seg" data-group="cond">${exp.conditions.map((c, i) => `<button class="c${i} ${s.cond === i ? 'on' : ''}" data-action="set-cond" data-date="${date}" data-c="${i}">${LETTERS[i]} · ${esc(c.label)}</button>`).join('')}</div>`;
  const adh = ['Yes', 'Partly', 'No'];
  const body = `
    <div class="card" style="margin-top:12px">
      <div class="field" style="padding-top:0"><div class="field-head"><span class="lbl">Condition</span>${s.overridden ? `<button class="hint link" style="font-size:12px" data-action="reset-cond" data-date="${date}">Reset to plan (${LETTERS[s.planned]})</button>` : `<span class="hint">${exp.scheme === 'manual' ? 'pick one' : 'planned'}</span>`}</div>${condSeg}</div>
      <div class="field"><div class="field-head"><span class="lbl">Followed the protocol?</span></div>
        <div class="seg" data-key="adherence">${adh.map((o) => `<button class="${v.adherence === o ? 'on' : ''}" data-action="choice" data-key="adherence" data-val="${o}">${o}</button>`).join('')}</div></div>
    </div>
    ${evening.length ? `<div class="group-title" id="sec-evening"><span class="src-ico">${icon('moon')}</span><div><h3>Evening</h3><div class="faint">${esc(fmtDate(date, { weekday: 'long', day: 'numeric', month: 'short' }))}, before bed</div></div></div>
    <div class="card">${evening.map((fd) => fieldHTML(fd, v[fd.key])).join('')}</div>` : ''}
    <div id="sec-morning"></div>
    ${morningGroups.map(({ src, fs }, gi) => `<div class="group-title"><span class="src-ico">${icon(src.icon)}</span><div><h3>${esc(src.name)}</h3><div class="faint">${gi === 0 ? `Morning of ${esc(fmtDate(addDays(date, 1), { weekday: 'long', day: 'numeric', month: 'short' }))}` : esc(src.blurb || '')}</div></div></div>
      <div class="card">${fs.map((fd) => fieldHTML(fd, v[fd.key])).join('')}</div>`).join('')}
    <div class="group-title"><span class="src-ico">${icon('note')}</span><div><h3>Notes</h3><div class="faint">Anything unusual — travel, illness, late dinner…</div></div></div>
    <div class="card"><textarea class="input" data-key="notes" placeholder="Optional">${esc(v.notes || '')}</textarea></div>
    ${Object.values(v).some(hasVal) ? `<button class="btn ghost danger block" data-action="clear-night" data-date="${date}">${icon('trash')} Clear this night</button>` : ''}`;
  const wrap = openSheet({
    title: `Night ${s.i + 1} · ${fmtDate(date, { weekday: 'short', day: 'numeric', month: 'short' })}`,
    sub: `<span id="night-progress"></span>`,
    body,
    onClose: () => { editing = null; },
  });
  updateNightProgress();
  if (focus) setTimeout(() => { const el = wrap.querySelector(`#sec-${focus}`); el && wrap.querySelector('.sheet-body').scrollTo({ top: el.offsetTop - 10, behavior: 'smooth' }); }, 380);
}
function updateNightProgress() {
  if (!editing) return; const exp = activeExp();
  const a = completeness(exp, editing.date, 'evening'), b = completeness(exp, editing.date, 'morning');
  const el = $('#night-progress'); if (el) el.textContent = `${a.done + b.done} of ${a.total + b.total} filled · saved automatically`;
}
function setVal(key, val) {
  if (!editing) return;
  const exp = S.experiments.find((x) => x.id === editing.expId); const e = entryOf(exp, editing.date);
  if (val === null || val === undefined || val === '') delete e.v[key]; else e.v[key] = val;
  e.updated = new Date().toISOString();
  save(); updateNightProgress();
}

function fieldHTML(fd, val) {
  const { key, f } = fd; const id = `f-${key.replace('.', '-')}`;
  const unit = f.unit ? `<span class="unit">${esc(f.unit)}</span>` : '';
  switch (f.type) {
    case 'scale': {
      const n = f.max - f.min + 1;
      return `<div class="field"><div class="field-head"><span class="lbl">${esc(f.label)}</span><span class="hint">${val != null ? `${val}/${f.max}` : ''}</span></div>
        <div class="scale" style="--n:${n}" data-key="${key}">${Array.from({ length: n }, (_, i) => f.min + i).map((x) => `<button data-action="scale" data-key="${key}" data-val="${x}" class="${val === x ? 'on' : val != null && x < val ? 'in' : ''}" aria-label="${x}">${x}</button>`).join('')}</div>
        ${f.ends ? `<div class="scale-ends"><span>${esc(f.ends[0])}</span><span>${esc(f.ends[1])}</span></div>` : ''}</div>`;
    }
    case 'int': case 'dec':
      if (f.stepper) return `<div class="field inline"><div class="field-head"><span class="lbl">${esc(f.label)}</span>${f.unit ? `<span class="hint">${esc(f.unit)}</span>` : ''}</div>
        <div class="stepper" data-key="${key}"><button data-action="step" data-key="${key}" data-d="-1" aria-label="Less">−</button><output class="${val == null ? 'empty' : ''}">${val == null ? '–' : val}</output><button data-action="step" data-key="${key}" data-d="1" data-max="${f.max || 99}" aria-label="More">+</button></div></div>`;
      return `<div class="field inline"><div class="field-head"><label for="${id}">${esc(f.label)}</label></div>
        <div class="input-wrap"><input id="${id}" class="input num short" inputmode="${f.type === 'int' && !f.signed ? 'numeric' : 'decimal'}" data-key="${key}" data-type="${f.type}" value="${val ?? ''}" placeholder="–" autocomplete="off" enterkeyhint="next"/>${unit}</div></div>`;
    case 'duration': {
      const h = val != null ? Math.floor(val / 60) : '', m = val != null ? val % 60 : '';
      return `<div class="field inline"><div class="field-head"><span class="lbl">${esc(f.label)}</span></div>
        <div class="dur" data-key="${key}"><div class="input-wrap"><input class="input num" inputmode="numeric" data-key="${key}" data-type="dur-h" value="${h}" placeholder="–" aria-label="${esc(f.label)} hours"/><span class="unit">h</span></div>
        <div class="input-wrap"><input class="input num" inputmode="numeric" data-key="${key}" data-type="dur-m" value="${m}" placeholder="–" aria-label="${esc(f.label)} minutes"/><span class="unit">min</span></div></div></div>`;
    }
    case 'time':
      return `<div class="field inline"><div class="field-head"><label for="${id}">${esc(f.label)}</label></div>
        <input id="${id}" type="time" class="input short" data-key="${key}" data-type="time" value="${esc(val || '')}"/></div>`;
    case 'bool':
      return `<div class="field inline"><div class="field-head"><label for="${id}">${esc(f.label)}</label></div>
        <label class="switch"><input id="${id}" type="checkbox" data-key="${key}" data-type="bool" ${val ? 'checked' : ''}/><span></span></label></div>`;
    case 'choice':
      return `<div class="field"><div class="field-head"><span class="lbl">${esc(f.label)}</span></div>
        <div class="seg" data-key="${key}">${f.options.map((o) => `<button class="${val === o ? 'on' : ''}" data-action="choice" data-key="${key}" data-val="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;
    default:
      return `<div class="field"><div class="field-head"><label for="${id}">${esc(f.label)}</label></div>
        <input id="${id}" class="input" data-key="${key}" data-type="text" value="${esc(val || '')}" placeholder="Optional" autocomplete="off"/></div>`;
  }
}

/* ---------- experiments list ---------- */
function experimentsBody() {
  return `
    <p class="section-title" style="margin-top:14px">Experiments</p>
    <div class="list">${S.experiments.map((e) => {
      const last = addDays(e.start, e.nights - 1); const { tonight } = nightRefs();
      const status = tonight < e.start ? 'Upcoming' : tonight > last ? 'Finished' : `Night ${diffDays(e.start, tonight) + 1} of ${e.nights}`;
      return `<div class="list-row">
        <button class="grow row" style="text-align:left" data-action="activate" data-id="${e.id}">
          <span class="badge ${e.id === activeExp()?.id ? 'c0' : 'none'}">${e.id === activeExp()?.id ? icon('check') : ''}</span>
          <span class="grow"><div class="t">${esc(e.name)}</div><div class="s">${esc(fmtDate(e.start))} · ${e.nights} nights · ${status}</div></span>
        </button>
        <button class="btn sm" data-action="edit-exp" data-id="${e.id}">Edit</button>
      </div>`;
    }).join('')}</div>
    <button class="btn block" data-action="pick-template">${icon('plus')} New experiment</button>
    <p class="section-title">Backup</p>
    <div class="card">
      <p class="muted small" style="margin:0 0 12px">Data lives only on this device (the home-screen app and Safari keep separate storage). Back up now and then.</p>
      <div class="btn-grid"><button class="btn" data-action="backup">${icon('download')} Back up</button><button class="btn" data-action="import">${icon('upload')} Restore</button></div>
    </div>
    <p class="faint small" style="text-align:center;margin-top:24px">Sleep A/B Logger · offline-ready · no account, no tracking</p>`;
}
function openExperiments() { openSheet({ title: 'Experiments', body: `<div id="exp-list">${experimentsBody()}</div>` }); }
function refreshExperimentsSheet() { const host = $('#exp-list'); if (host) host.innerHTML = experimentsBody(); }

function openTemplatePicker() {
  openSheet({
    title: 'New experiment',
    left: `<button class="link" data-action="close-sheet">Cancel</button>`, right: ' ',
    body: `<p class="muted" style="margin:16px 4px">Start from a template — you can change everything on the next screen.</p>
      <div class="tpl-grid">${TEMPLATES.map((t) => `<button class="tpl" data-action="new-exp" data-tpl="${t.key}"><b>${esc(t.name)}</b><span>${esc(t.blurb)}</span></button>`).join('')}</div>
      ${activeExp() ? `<button class="btn block" style="margin-top:14px" data-action="dup-exp">${icon('copy')} Reuse current setup</button>` : ''}`,
  });
}

/* ---------- experiment editor ---------- */
let draft = null; let draftIsNew = false;
function openExpEditor(exp, isNew) {
  draft = JSON.parse(JSON.stringify(exp)); draftIsNew = isNew;
  openSheet({
    title: isNew ? 'New experiment' : 'Edit experiment',
    left: `<button class="link" data-action="close-sheet">Cancel</button>`,
    right: `<button class="link" data-action="save-exp" style="font-weight:700">${isNew ? 'Create' : 'Save'}</button>`,
    body: `<div id="exp-form">${expFormHTML()}</div>`,
    onClose: () => { draft = null; },
  });
}
function rerenderExpForm() {
  const host = $('#exp-form'); if (!host) return;
  const sb = host.closest('.sheet-body'); const top = sb.scrollTop;
  host.innerHTML = expFormHTML(); sb.scrollTop = top;
}
function expFormHTML() {
  const d = draft; const k = d.conditions.length;
  const primOpts = activeFields(d).filter((x) => NUMERIC.has(x.f.type) && x.src.when !== 'evening' && !(x.src.id === 'custom' && (d.custom.find((c) => c.id === x.f.id) || {}).when === 'evening'));
  const preview = schedule(d).slice(0, 28);
  const hasData = !draftIsNew && Object.keys(S.entries[d.id] || {}).length > 0;
  return `
  <div class="card" style="margin-top:12px">
    <div class="field" style="padding-top:0"><div class="field-head"><label for="x-name">Name</label></div><input id="x-name" class="input" data-x="name" value="${esc(d.name)}" placeholder="e.g. Magnesium vs. nothing"/></div>
    <div class="field"><div class="field-head"><label for="x-goal">Hypothesis</label><span class="hint">goes into the AI export</span></div><textarea id="x-goal" class="input" data-x="goal" rows="2" placeholder="e.g. Magnesium raises my overnight HRV and deep sleep.">${esc(d.goal)}</textarea></div>
  </div>

  <p class="section-title">Testing period</p>
  <div class="card">
    <div class="field inline" style="padding-top:0"><div class="field-head"><label for="x-start">First night</label></div><input id="x-start" type="date" class="input short" style="width:160px" data-x="start" value="${d.start}"/></div>
    <div class="field inline"><div class="field-head"><span class="lbl">Length</span><span class="hint">ends ${esc(fmtDate(addDays(d.start, d.nights - 1)))}</span></div>
      <div class="stepper"><button data-action="x-nights" data-d="-1">−</button><output>${d.nights}</output><button data-action="x-nights" data-d="1">+</button></div></div>
    <div class="filters" style="margin:4px 0 0">${[7, 14, 21, 28, 42, 56].map((n) => `<button class="${d.nights === n ? 'on' : ''}" data-action="x-nights-set" data-n="${n}">${n === 7 ? '1 week' : n % 7 === 0 ? `${n / 7} weeks` : n}</button>`).join('')}</div>
  </div>

  <p class="section-title">Conditions</p>
  <div class="card">
    ${d.conditions.map((c, i) => `<div class="field" ${i === 0 ? 'style="padding-top:0"' : ''}>
      <div class="row" style="margin-bottom:8px">${badge(i)}<input class="input grow" data-x="cond-label" data-i="${i}" value="${esc(c.label)}" placeholder="Condition ${LETTERS[i]}"/>${k > 2 ? `<button class="icon-btn" data-action="x-del-cond" data-i="${i}" aria-label="Remove">${icon('x')}</button>` : ''}</div>
      <input class="input" data-x="cond-desc" data-i="${i}" value="${esc(c.desc)}" placeholder="What exactly you do (dose, timing…)"/>
    </div>`).join('')}
    ${k < COND_MAX ? `<button class="btn sm ghost" style="margin-top:6px" data-action="x-add-cond">${icon('plus')} Add condition ${LETTERS[k]}</button>` : ''}
  </div>

  <p class="section-title">Assignment</p>
  <div class="card">
    <div class="seg">${Object.entries(SCHEMES).map(([id, s]) => `<button class="${d.scheme === id ? 'on' : ''}" data-action="x-scheme" data-v="${id}">${s.name.split(' ')[0]}</button>`).join('')}</div>
    <p class="muted small" style="margin:10px 2px 0">${esc(SCHEMES[d.scheme].desc)}</p>
    ${d.scheme === 'blocks' ? `<div class="field inline" style="margin-top:8px"><div class="field-head"><span class="lbl">Nights per block</span></div><div class="stepper"><button data-action="x-block" data-d="-1">−</button><output>${d.blockLen}</output><button data-action="x-block" data-d="1">+</button></div></div>` : ''}
    ${d.scheme !== 'manual' ? `<div class="strip" style="margin-top:12px">${preview.map((s) => `<div class="night" style="width:40px;padding:8px 0"><span class="d">${s.i + 1}</span>${badge(s.cond, 'sm')}</div>`).join('')}${d.nights > 28 ? '<div class="night" style="width:40px;padding:8px 0"><span class="d">…</span></div>' : ''}</div>` : ''}
    ${d.scheme === 'balanced' ? `<button class="btn sm ghost" data-action="x-reshuffle">${icon('sparkle')} Reshuffle</button>` : ''}
    ${hasData ? `<p class="small" style="color:var(--warn);margin:10px 2px 0">This experiment already has data — changing the schedule changes which condition past nights belong to.</p>` : ''}
  </div>

  <p class="section-title">Data sources</p>
  ${SOURCES.map((src) => `<div class="card">
    <div class="src-head"><span class="src-ico">${icon(src.icon)}</span><div class="grow"><h2 style="margin:0">${esc(src.name)}</h2><div class="faint small">${esc(src.blurb)}</div></div>
      <label class="switch"><input type="checkbox" data-x="source" data-s="${src.id}" ${d.sources[src.id] ? 'checked' : ''}/><span></span></label></div>
    ${d.sources[src.id] ? `<div style="margin-top:10px">${src.fields.map((f) => `<div class="field inline" style="padding:10px 0"><div class="field-head"><span class="lbl" style="font-weight:500">${esc(f.label)}${f.unit ? ` <span class="faint small">${esc(f.unit)}</span>` : ''}</span></div>
      <label class="switch"><input type="checkbox" data-x="field" data-k="${src.id}.${f.id}" ${fieldOn(d, src, f) ? 'checked' : ''}/><span></span></label></div>`).join('')}</div>` : ''}
  </div>`).join('')}

  <p class="section-title">Custom metrics</p>
  <div class="card">
    ${(d.custom || []).map((c, i) => `<div class="field" ${i === 0 ? 'style="padding-top:0"' : ''}>
      <div class="row" style="margin-bottom:8px"><input class="input grow" data-x="c-label" data-i="${i}" value="${esc(c.label)}" placeholder="Name, e.g. Dream recall"/><button class="icon-btn" data-action="x-del-custom" data-i="${i}" aria-label="Remove">${icon('x')}</button></div>
      <div class="row" style="gap:8px">
        <div class="seg grow">${[['dec', 'Number'], ['scale', '1–10'], ['bool', 'Yes/No'], ['text', 'Text']].map(([t, l]) => `<button class="${c.type === t ? 'on' : ''}" data-action="x-c-type" data-i="${i}" data-v="${t}">${l}</button>`).join('')}</div>
      </div>
      <div class="row" style="gap:8px;margin-top:8px">
        <div class="seg grow">${[['evening', 'Evening'], ['morning', 'Morning']].map(([t, l]) => `<button class="${c.when === t ? 'on' : ''}" data-action="x-c-when" data-i="${i}" data-v="${t}">${l}</button>`).join('')}</div>
        ${c.type === 'dec' ? `<input class="input" style="width:90px" data-x="c-unit" data-i="${i}" value="${esc(c.unit || '')}" placeholder="unit"/>` : ''}
      </div>
    </div>`).join('')}
    <button class="btn sm ghost" data-action="x-add-custom">${icon('plus')} Add metric</button>
  </div>

  <p class="section-title">Primary outcome</p>
  <div class="card">
    <p class="muted small" style="margin:0 0 10px">The one metric you care most about. Shown first in Insights and highlighted for the AI.</p>
    <select class="input" data-x="primary">${primOpts.map((x) => `<option value="${x.key}" ${d.primary === x.key ? 'selected' : ''}>${esc(x.src.short)} · ${esc(x.f.label)}</option>`).join('')}</select>
  </div>

  ${!draftIsNew ? `<p class="section-title">Danger zone</p><button class="btn ghost danger block" data-action="del-exp">${icon('trash')} Delete experiment</button>` : ''}
  `;
}

/* =========================================================================
   Events
   ========================================================================= */
document.addEventListener('click', async (ev) => {
  const t = ev.target.closest('[data-tab],[data-action]'); if (!t) return;
  if (t.dataset.tab) { tab = t.dataset.tab; render(); window.scrollTo({ top: 0 }); return; }
  const a = t.dataset.action; const exp = activeExp();
  switch (a) {
    case 'experiments': openExperiments(); break;
    case 'close-sheet': closeSheet(); break;
    case 'open-night': openNight(t.dataset.date, t.dataset.focus); break;
    case 'filter': nightFilter = t.dataset.f; render(); break;
    case 'set-cond': {
      const c = Number(t.dataset.c); const date = t.dataset.date; const s = schedule(exp).find((x) => x.date === date);
      exp.overrides ||= {};
      if (s && s.planned === c) delete exp.overrides[date]; else exp.overrides[date] = c;
      save();
      const seg = t.parentElement; $$('button', seg).forEach((b) => b.classList.toggle('on', b === t));
      if (!sheetStack.length) render();
      break;
    }
    case 'reset-cond': delete exp.overrides[t.dataset.date]; save(); closeSheet(true); render(); openNight(t.dataset.date); break;
    case 'scale': {
      if (!editing) break;
      const key = t.dataset.key; const v = Number(t.dataset.val);
      const cur = entryOf(exp, editing.date).v[key];
      const nv = cur === v ? null : v; setVal(key, nv);
      const host = t.parentElement;
      $$('button', host).forEach((b) => { const x = Number(b.dataset.val); b.className = nv === x ? 'on' : nv != null && x < nv ? 'in' : ''; });
      const hint = host.parentElement.querySelector('.hint'); if (hint) hint.textContent = nv != null ? `${nv}/${$$('button', host).at(-1).dataset.val}` : '';
      break;
    }
    case 'step': {
      if (!editing) break;
      const key = t.dataset.key; const cur = entryOf(exp, editing.date).v[key];
      const d = Number(t.dataset.d);
      let nv = cur == null ? (d > 0 ? 1 : 0) : cur + d;
      const max = Number(t.parentElement.querySelector('[data-max]')?.dataset.max || 99);
      nv = clamp(nv, 0, max);
      if (cur == null && d < 0) nv = 0;
      setVal(key, nv);
      const out = t.parentElement.querySelector('output'); out.textContent = nv; out.classList.remove('empty');
      break;
    }
    case 'choice': {
      const key = t.dataset.key; const v = t.dataset.val;
      if (!editing) break;
      const cur = entryOf(exp, editing.date).v[key];
      const nv = cur === v ? null : v; setVal(key, nv);
      $$('button', t.parentElement).forEach((b) => b.classList.toggle('on', b === t && nv != null));
      break;
    }
    case 'clear-night':
      if (confirm('Clear everything logged for this night?')) { delete entriesOf(exp)[t.dataset.date]; save(true); closeSheet(); toast('Night cleared'); }
      break;
    /* experiments */
    case 'activate': S.activeId = t.dataset.id; save(true); refreshExperimentsSheet(); render(); toast('Switched experiment'); break;
    case 'edit-exp': openExpEditor(S.experiments.find((e) => e.id === t.dataset.id), false); break;
    case 'pick-template': openTemplatePicker(); break;
    case 'new-exp': {
      const tpl = TEMPLATES.find((x) => x.key === t.dataset.tpl) || TEMPLATES[0];
      if (sheetStack.length) closeSheet(true);
      openExpEditor(newExperiment(tpl), true); break;
    }
    case 'dup-exp': {
      const src = activeExp(); const copy = JSON.parse(JSON.stringify(src));
      Object.assign(copy, { id: uid(), name: `${src.name} (2)`, start: todayISO(), overrides: {}, seed: Math.floor(Math.random() * 2 ** 31), created: new Date().toISOString() });
      closeSheet(true); openExpEditor(copy, true); break;
    }
    case 'save-exp': {
      if (!draft.name.trim()) { toast('Give it a name', 'x'); return; }
      if (draft.conditions.some((c) => !c.label.trim())) { toast('Name every condition', 'x'); return; }
      const i = S.experiments.findIndex((e) => e.id === draft.id);
      if (i >= 0) S.experiments[i] = draft; else S.experiments.unshift(draft);
      S.activeId = draft.id; const wasNew = draftIsNew; save(true);
      closeSheet(true); draft = null;
      while (sheetStack.length) closeSheet(true);
      tab = 'today'; render(); toast(wasNew ? 'Experiment created' : 'Saved');
      break;
    }
    case 'del-exp': {
      if (!confirm(`Delete “${draft.name}” and all its nights? This can't be undone.`)) return;
      S.experiments = S.experiments.filter((e) => e.id !== draft.id); delete S.entries[draft.id];
      if (S.activeId === draft.id) S.activeId = S.experiments[0]?.id || null;
      save(true); draft = null; while (sheetStack.length) closeSheet(true); render(); toast('Deleted'); break;
    }
    case 'x-nights': draft.nights = clamp(draft.nights + Number(t.dataset.d), 2, 365); rerenderExpForm(); break;
    case 'x-nights-set': draft.nights = Number(t.dataset.n); rerenderExpForm(); break;
    case 'x-block': draft.blockLen = clamp(draft.blockLen + Number(t.dataset.d), 1, 60); rerenderExpForm(); break;
    case 'x-scheme': draft.scheme = t.dataset.v; rerenderExpForm(); break;
    case 'x-reshuffle': draft.seed = Math.floor(Math.random() * 2 ** 31); draft.overrides = {}; rerenderExpForm(); break;
    case 'x-add-cond': if (draft.conditions.length < COND_MAX) draft.conditions.push({ label: '', desc: '' }); rerenderExpForm(); break;
    case 'x-del-cond': draft.conditions.splice(Number(t.dataset.i), 1); draft.overrides = {}; rerenderExpForm(); break;
    case 'x-add-custom': (draft.custom ||= []).push({ id: uid(), label: '', type: 'dec', unit: '', when: 'morning' }); rerenderExpForm(); break;
    case 'x-del-custom': draft.custom.splice(Number(t.dataset.i), 1); rerenderExpForm(); break;
    case 'x-c-type': draft.custom[Number(t.dataset.i)].type = t.dataset.v; rerenderExpForm(); break;
    case 'x-c-when': draft.custom[Number(t.dataset.i)].when = t.dataset.v; rerenderExpForm(); break;
    /* export */
    case 'share': await shareExport(exp); break;
    case 'copy': await copyText(buildMarkdown(exp)); break;
    case 'dl-md': download(`sleep-ab-${slug(exp.name)}-${todayISO()}.md`, buildMarkdown(exp), 'text/markdown'); break;
    case 'dl-csv': download(`sleep-ab-${slug(exp.name)}-${todayISO()}.csv`, buildCSV(exp), 'text/csv'); break;
    case 'dl-json': download(`sleep-ab-${slug(exp.name)}-${todayISO()}.json`, buildJSON(exp), 'application/json'); break;
    case 'backup': download(`sleep-ab-backup-${todayISO()}.json`, JSON.stringify({ app: 'Sleep A/B Logger', backup: 1, ...S }, null, 2), 'application/json'); toast('Backup saved'); break;
    case 'import': importBackup(); break;
  }
});

document.addEventListener('input', (ev) => {
  const t = ev.target;
  if (t.dataset.x && draft) return onDraftInput(t, false);
  if (!t.dataset.key || !editing) return;
  const key = t.dataset.key; const type = t.dataset.type;
  if (key === 'notes' || type === 'text') return setVal(key, t.value);
  if (type === 'int' || type === 'dec') return setVal(key, parseNum(t.value));
  if (type === 'dur-h' || type === 'dur-m') {
    const host = t.closest('.dur'); const h = parseNum(host.querySelector('[data-type="dur-h"]').value); const m = parseNum(host.querySelector('[data-type="dur-m"]').value);
    return setVal(key, h == null && m == null ? null : Math.round((h || 0) * 60 + (m || 0)));
  }
  if (type === 'time') return setVal(key, t.value || null);
});
document.addEventListener('change', (ev) => {
  const t = ev.target;
  if (t.dataset.opt) { exportOpts[t.dataset.opt] = t.checked; render(); return; }
  if (t.dataset.x && draft) return onDraftInput(t, true);
  if (t.dataset.type === 'bool' && editing) return setVal(t.dataset.key, t.checked);
  if (t.dataset.type === 'time' && editing) return setVal(t.dataset.key, t.value || null);
});

function onDraftInput(t, isChange) {
  const x = t.dataset.x; const i = Number(t.dataset.i);
  switch (x) {
    case 'name': draft.name = t.value; break;
    case 'goal': draft.goal = t.value; break;
    case 'start': if (t.value) { draft.start = t.value; if (isChange) rerenderExpForm(); } break;
    case 'cond-label': draft.conditions[i].label = t.value; break;
    case 'cond-desc': draft.conditions[i].desc = t.value; break;
    case 'c-label': draft.custom[i].label = t.value; if (isChange) rerenderExpForm(); break;
    case 'c-unit': draft.custom[i].unit = t.value; break;
    case 'source': if (isChange) { draft.sources[t.dataset.s] = t.checked; fixPrimary(); rerenderExpForm(); } break;
    case 'field': if (isChange) { draft.fields[t.dataset.k] = t.checked; fixPrimary(); rerenderExpForm(); } break;
    case 'primary': draft.primary = t.value; break;
  }
}
function fixPrimary() {
  const opts = activeFields(draft).filter((x) => NUMERIC.has(x.f.type) && x.src.when !== 'evening');
  if (!opts.some((o) => o.key === draft.primary)) draft.primary = opts[0]?.key || null;
}

function importBackup() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
  inp.onchange = async () => {
    const f = inp.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (d.backup && Array.isArray(d.experiments)) {
        // merge: incoming wins per experiment id
        for (const e of d.experiments) { const i = S.experiments.findIndex((x) => x.id === e.id); if (i >= 0) S.experiments[i] = e; else S.experiments.push(e); }
        Object.assign(S.entries, d.entries || {});
        S.activeId = S.activeId || d.activeId || S.experiments[0]?.id;
      } else if (d.experiment && d.entries) {
        const e = d.experiment; const i = S.experiments.findIndex((x) => x.id === e.id);
        if (i >= 0) S.experiments[i] = e; else S.experiments.push(e);
        S.entries[e.id] = d.entries; S.activeId = e.id;
      } else throw new Error('Unknown file');
      save(true); while (sheetStack.length) closeSheet(true); render(); toast('Data restored');
    } catch (e) { toast('That file could not be read', 'x'); }
  };
  inp.click();
}

/* chart tooltips (tap / hover) */
const tip = $('#tip');
function showTip(el) {
  const r = el.getBoundingClientRect(); tip.textContent = el.dataset.tip;
  tip.style.left = `${clamp(r.left + r.width / 2, 80, innerWidth - 80)}px`; tip.style.top = `${r.top + r.height / 2}px`; tip.classList.add('show');
}
document.addEventListener('pointerover', (e) => { const el = e.target.closest?.('[data-tip]'); if (el) showTip(el); });
document.addEventListener('pointerout', (e) => { if (e.target.closest?.('[data-tip]')) tip.classList.remove('show'); });
document.addEventListener('pointerdown', (e) => { const el = e.target.closest?.('[data-tip]'); if (el) showTip(el); else tip.classList.remove('show'); });
window.addEventListener('scroll', () => tip.classList.remove('show'), { passive: true });

/* keep "today" fresh when app returns from background */
let lastDay = todayISO();
document.addEventListener('visibilitychange', () => { if (!document.hidden && todayISO() !== lastDay) { lastDay = todayISO(); if (!sheetStack.length) render(); } });

/* service worker */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then((reg) => {
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        nw && nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) toast('Update ready — reopen the app', 'sparkle'); });
      });
    }).catch(() => {});
  });
}

if (!S.activeId && S.experiments[0]) S.activeId = S.experiments[0].id;
render();
