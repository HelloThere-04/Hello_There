/* Sleep A/B Logger — local-first PWA with optional cloud sync.
   Data lives in this browser (localStorage); sync mirrors it to Cloudflare KV under a private code. */
'use strict';

/* =========================================================================
   Icons
   ========================================================================= */
const ICONS = {
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sunrise: '<path d="M17 18a5 5 0 0 0-10 0M12 2v7M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M8 6l4-4 4 4"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M16 6l-4-4-4 4M12 2v14"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  chev: '<path d="M9 18l6-6-6-6"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  watch: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 10v2l1 1"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  wind: '<path d="M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4z"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>',
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  cloud: '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
  skip: '<path d="M5 4l10 8-10 8V4zM19 5v14"/>',
  history: '<path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/>',
  bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
};
const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* =========================================================================
   Metric registry
   ========================================================================= */
// type: scale | int | dec | duration (minutes) | time (HH:MM) | bool | choice | text
// better: 'up' | 'down' ; wrap: a time after midnight counts as late evening ; dyn: uses the experiment's rating scale
const SOURCES = [
  {
    id: 'evening', name: 'Evening load', short: 'Evening', icon: 'moon', when: 'evening',
    blurb: 'Habits that can confound sleep.',
    fields: [
      { id: 'bedtime', label: 'Lights out', type: 'time', wrap: true, def: true },
      { id: 'workout', label: 'Workout', type: 'choice', options: ['None', 'Light', 'Moderate', 'Hard'], def: true },
      { id: 'workoutEnd', label: 'Workout ended', type: 'time', wrap: true, def: true, showIf: (v) => v['evening.workout'] && v['evening.workout'] !== 'None' },
      { id: 'lastMeal', label: 'Last meal', type: 'time', wrap: true, def: true },
      { id: 'mealSize', label: 'Meal size', type: 'choice', options: ['Light', 'Normal', 'Heavy'], def: true },
      { id: 'caffeine', label: 'Caffeine today', type: 'int', unit: 'cups', stepper: true, max: 15, def: true },
      { id: 'caffeineLast', label: 'Last caffeine', type: 'time', def: false, showIf: (v) => !(v['evening.caffeine'] === 0) },
      { id: 'alcohol', label: 'Alcohol', type: 'int', unit: 'drinks', stepper: true, max: 15, def: true },
      { id: 'stress', label: 'Stress today', type: 'scale', min: 1, max: 5, ends: ['Calm', 'Very stressed'], def: true },
      { id: 'screens', label: 'Screens in the last hour', type: 'bool', def: false },
      { id: 'nap', label: 'Napped today', type: 'bool', def: false },
    ],
  },
  {
    id: 'room', name: 'Airway & room', short: 'Room', icon: 'wind', when: 'evening',
    blurb: 'Breathing and bedroom conditions.',
    fields: [
      { id: 'congestion', label: 'Nasal congestion before bed', type: 'scale', min: 0, max: 3, labels: ['Clear', 'Mild', 'Moderate', 'Blocked'], better: 'down', def: true },
      { id: 'roomFeel', label: 'Room feel', type: 'choice', options: ['Cool', 'Normal', 'Warm'], def: true },
      { id: 'window', label: 'Window', type: 'choice', options: ['Closed', 'Cracked', 'Open'], def: true },
      { id: 'roomTemp', label: 'Room temperature', type: 'dec', unit: '°C', def: false },
    ],
  },
  {
    id: 'subjective', name: 'How you slept', short: 'Subjective', icon: 'smile', when: 'morning',
    blurb: 'Your own rating, right after waking.',
    fields: [
      { id: 'wake', label: 'Wake time', type: 'time', def: true },
      { id: 'wakeType', label: 'Woke by', type: 'choice', options: ['Alarm', 'Natural'], def: true },
      { id: 'quality', label: 'Sleep quality', type: 'scale', min: 1, dyn: true, ends: ['Poor', 'Great'], better: 'up', def: true },
      { id: 'energy', label: 'Alertness', hint: '30 min after waking', type: 'scale', min: 1, dyn: true, ends: ['Groggy', 'Sharp'], better: 'up', def: true },
      { id: 'dryMouth', label: 'Dry mouth on waking', type: 'bool', better: 'down', def: false },
      { id: 'latency', label: 'Time to fall asleep', type: 'int', unit: 'min', better: 'down', def: false },
      { id: 'awakenings', label: 'Awakenings', type: 'int', stepper: true, max: 20, better: 'down', def: true },
    ],
  },
  {
    id: 'h10', name: 'Polar H10', short: 'H10', device: 'Polar H10', icon: 'pulse', when: 'morning',
    blurb: 'Chest-strap RR/HRV (Polar Sensor Logger, Elite HRV, HRV4Training…).',
    fields: [
      { id: 'rmssd', label: 'RMSSD', type: 'dec', unit: 'ms', better: 'up', def: true },
      { id: 'rhr', label: 'Resting HR', type: 'dec', unit: 'bpm', better: 'down', def: true },
      { id: 'sdnn', label: 'SDNN', type: 'dec', unit: 'ms', better: 'up', def: false },
      { id: 'file', label: 'File / session name', type: 'text', def: false },
    ],
  },
  {
    id: 'apple', name: 'Apple Health', short: 'Apple', device: 'Apple Watch', icon: 'watch', when: 'morning',
    blurb: 'Apple Watch sleep stages & vitals from the Health app.',
    fields: [
      { id: 'score', label: 'Sleep Score', type: 'int', unit: 'pts', better: 'up', def: true },
      { id: 'asleep', label: 'Time asleep', type: 'duration', better: 'up', def: true },
      { id: 'inBed', label: 'Time in bed (Watch)', type: 'duration', def: false },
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
  {
    id: 'video', name: 'Time-lapse video', short: 'Video', device: 'Time-lapse video', icon: 'video', when: 'morning',
    blurb: 'Phone recording of the night (mouth, position, disturbances).',
    fields: [
      { id: 'obs', label: 'What the video shows', type: 'text', placeholder: 'e.g. mouth open ~03:00, restless 04–05', def: true },
      { id: 'file', label: 'File name', type: 'text', def: false },
    ],
  },
];
const DEVICE_SOURCES = SOURCES.filter((s) => s.device);
const NUMERIC = new Set(['scale', 'int', 'dec', 'duration', 'time']);
const COND_MAX = 3;
const SCHEMES = {
  balanced: { name: 'Balanced random', desc: 'Random order inside every block of one night per condition (e.g. AB, BA, BA, AB…). Strongest design.' },
  alternate: { name: 'Alternating', desc: 'A, B, A, B… Simple and predictable.' },
  blocks: { name: 'Blocks', desc: 'Several nights of each condition in a row (e.g. AA BB AA BB).' },
  manual: { name: 'Manual', desc: 'You pick the condition each night.' },
};
const DEFAULT_CHECKLIST = [
  'Lights out within 30 min of target',
  'Same duvet, room temperature & darkness',
  'Polar H10 strap wet & snug, RR logging running',
  'Apple Watch on wrist and charged',
  'Phone on Do Not Disturb (recording time-lapse)',
];

const TEMPLATES = [
  { key: 'blank', name: 'Blank A/B', blurb: 'Two conditions, your rules.', conds: [['Baseline', 'Normal routine'], ['Intervention', '']], primary: 'subjective.quality' },
  {
    key: 'tape', name: 'Mouth tape', blurb: '8 nights, UU TT UU TT, with tape integrity.', conds: [['Untaped', 'Sleep as usual'], ['Taped', 'Mouth tape on at lights out']], primary: 'subjective.quality',
    setup(e) {
      Object.assign(e, { nights: 8, scheme: 'blocks', blockLen: 2, scaleMax: 5, targetBedtime: '23:00', goal: 'Mouth taping improves my sleep quality and overnight HRV and reduces dry mouth.' });
      e.sources.video = true; e.fields['subjective.dryMouth'] = true;
      e.custom = [
        { id: 'tapeInt', label: 'Tape integrity', type: 'choice', options: ['100% sealed', 'Loosened', 'Came off'], when: 'morning', cond: 1 },
        { id: 'tapeOff', label: 'Time tape came off', type: 'time', when: 'morning', cond: 1, showIf: { id: 'tapeInt', val: 'Came off' } },
      ];
    },
  },
  { key: 'mag', name: 'Magnesium', blurb: 'Supplement vs. nothing.', conds: [['No supplement', 'Normal routine'], ['Magnesium', 'Magnesium glycinate ~300 mg, 1 h before bed']], primary: 'h10.rmssd' },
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
const nowISO = () => new Date().toISOString();
const fmtDate = (s, o = { weekday: 'short', day: 'numeric', month: 'short' }) => parseISO(s).toLocaleDateString(undefined, o);
const uid = () => Math.random().toString(36).slice(2, 10);
const LETTERS = ['A', 'B', 'C'];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const slugify = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 32);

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
function inBedMinutes(lightsOut, wake) {
  const a = timeToMin(lightsOut), b = timeToMin(wake);
  if (a == null || b == null) return null;
  let d = b - a; if (d <= 0) d += 1440; return d;
}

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
  return { version: 2, activeId: null, experiments: [], entries: {}, deleted: {}, sync: null };
}
let saveTimer = null;
function writeLocal() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('Could not save — storage full?', 'x'); }
}
function save(now) {
  clearTimeout(saveTimer);
  now ? writeLocal() : (saveTimer = setTimeout(writeLocal, 250));
  scheduleSync();
}
window.addEventListener('pagehide', () => { clearTimeout(saveTimer); writeLocal(); });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

const activeExp = () => S.experiments.find((e) => e.id === S.activeId) || S.experiments[0] || null;
const entriesOf = (exp) => (S.entries[exp.id] ||= {});
const entryOf = (exp, date) => { const all = entriesOf(exp); return (all[date] ||= { v: {} }); };
const peekEntry = (exp, date) => (S.entries[exp.id] || {})[date];
const touch = (exp) => { exp.updated = nowISO(); };
const hasData = (e) => !!e && Object.values(e.v || {}).some(hasVal);

function newExperiment(tpl = TEMPLATES[0]) {
  const e = {
    id: uid(),
    name: tpl.key === 'blank' ? 'My sleep experiment' : tpl.name,
    goal: '',
    start: todayISO(),
    nights: 14,
    conditions: tpl.conds.map(([label, desc]) => ({ label, desc })),
    scheme: 'balanced',
    blockLen: 2,
    seed: Math.floor(Math.random() * 2 ** 31),
    targetBedtime: '',
    scaleMax: 10,
    sources: { evening: true, room: true, subjective: true, h10: true, apple: true, video: false },
    fields: {},
    custom: [],
    checklist: DEFAULT_CHECKLIST.map((text) => ({ id: uid(), text })),
    primary: tpl.primary,
    overrides: {},
    skips: [],
    created: nowISO(),
    updated: nowISO(),
  };
  tpl.setup && tpl.setup(e);
  return e;
}
/* older saved experiments get the newer fields */
function migrate(e) {
  e.sources ||= {}; e.fields ||= {}; e.custom ||= []; e.overrides ||= {}; e.skips ||= [];
  if (e.checklist == null) e.checklist = [];
  if (e.scaleMax == null) e.scaleMax = 10;
  if (e.targetBedtime == null) e.targetBedtime = '';
  if (e.sources.room == null) e.sources.room = false;
  if (e.sources.video == null) e.sources.video = false;
  return e;
}
S.experiments.forEach(migrate);
S.deleted ||= {};
S.prefs ||= { h10App: 'ios', appleApp: 'healthsave' };

/* ---------- fields of an experiment ---------- */
const CUSTOM_SRC = { id: 'custom', name: 'Custom', short: 'Custom', icon: 'sliders' };
const DERIVED_SRC = { id: 'derived', name: 'Calculated', short: 'Calc', icon: 'bed' };
function fieldOn(exp, src, f) { return !!exp.sources[src.id] && (exp.fields[`${src.id}.${f.id}`] ?? f.def); }
function resolveF(exp, f) {
  if (!f.dyn) return f;
  const m = exp.scaleMax || 10;
  return { ...f, max: m };
}
function customField(exp, c) {
  const f = { id: c.id, label: c.label || 'Untitled', type: c.type, unit: c.unit || '', better: c.better || undefined, def: true, cond: c.cond ?? null };
  if (c.type === 'scale') { f.min = 1; f.max = exp.scaleMax || 10; }
  if (c.type === 'choice') f.options = (c.options || []).filter(Boolean);
  if (c.showIf) f.showIf = (v) => v[`custom.${c.showIf.id}`] === c.showIf.val;
  return f;
}
/* cond: when given, custom fields bound to another condition are dropped */
function activeFields(exp, when, cond) {
  const out = [];
  for (const src of SOURCES) {
    if (when && src.when !== when) continue;
    for (const f of src.fields) if (fieldOn(exp, src, f)) out.push({ key: `${src.id}.${f.id}`, src, f: resolveF(exp, f) });
  }
  for (const c of exp.custom || []) {
    if (when && c.when !== when) continue;
    if (cond !== undefined && c.cond != null && c.cond !== cond) continue;
    if (c.type === 'choice' && !(c.options || []).filter(Boolean).length) continue;
    out.push({ key: `custom.${c.id}`, src: { ...CUSTOM_SRC, when: c.when }, f: customField(exp, c) });
  }
  return out;
}
const fieldWhen = (fd) => fd.src.when || 'morning';
function derivedFields(exp) {
  const on = new Set(activeFields(exp).map((x) => x.key));
  const out = [];
  if (on.has('evening.bedtime') && on.has('subjective.wake')) {
    out.push({ key: 'derived.tib', src: DERIVED_SRC, f: { id: 'tib', label: 'Time in bed', type: 'duration', hint: 'lights out → wake' }, compute: (v) => inBedMinutes(v['evening.bedtime'], v['subjective.wake']) });
  }
  if (exp.targetBedtime && on.has('evening.bedtime')) {
    out.push({
      key: 'derived.bedDev', src: DERIVED_SRC, f: { id: 'bedDev', label: 'Lights out vs. target', type: 'int', unit: 'min', signed: true },
      compute: (v) => { const b = timeToMin(v['evening.bedtime']); if (b == null) return null; let d = b - timeToMin(exp.targetBedtime); if (d > 720) d -= 1440; if (d < -720) d += 1440; return d; },
    });
  }
  return out;
}
function findField(exp, key) {
  if (key.startsWith('derived.')) return derivedFields(exp).find((x) => x.key === key) || null;
  return activeFields(exp).find((x) => x.key === key) || null;
}
const applies = (fd, v, cond) => (!fd.f.showIf || fd.f.showIf(v || {})) && (fd.f.cond == null || fd.f.cond === cond);

/* ---------- schedule ---------- */
function schedule(exp) {
  const k = exp.conditions.length; const rnd = mulberry32(exp.seed || 1);
  const skips = new Set(exp.skips || []);
  let block = []; const out = []; let date = exp.start;
  for (let i = 0; i < exp.nights; i++) {
    while (skips.has(date)) date = addDays(date, 1);
    let c = null;
    if (exp.scheme === 'alternate') c = i % k;
    else if (exp.scheme === 'balanced') { if (!block.length) block = shuffle([...Array(k).keys()], rnd); c = block.shift(); }
    else if (exp.scheme === 'blocks') c = Math.floor(i / Math.max(1, exp.blockLen || 2)) % k;
    const ov = exp.overrides?.[date];
    const cond = ov != null && ov < k ? ov : c;
    out.push({ i, date, cond, planned: c, overridden: ov != null && ov !== c });
    date = addDays(date, 1);
  }
  return out;
}
const lastDate = (exp) => { const s = schedule(exp); return s.length ? s[s.length - 1].date : exp.start; };
const nightOf = (exp, date) => schedule(exp).find((x) => x.date === date) || null;
const condOn = (exp, date) => nightOf(exp, date)?.cond ?? null;

/* which night is "tonight" / "last night" — a night is named by the evening you go to bed */
function nightRefs() {
  const now = new Date(); const t = todayISO();
  const tonight = now.getHours() < 5 ? addDays(t, -1) : t;
  return { tonight, lastNight: addDays(tonight, -1), isMorning: now.getHours() >= 5 && now.getHours() < 15 };
}
const hasVal = (v) => v !== undefined && v !== null && v !== '';
function completeness(exp, date, when) {
  const e = peekEntry(exp, date); const v = e?.v || {}; const cond = condOn(exp, date);
  const fs = activeFields(exp, when, cond).filter((x) => x.f.type !== 'text' && x.f.type !== 'bool' && applies(x, v, cond));
  if (!fs.length) return { done: 0, total: 0, pct: 1 };
  const done = fs.filter((x) => hasVal(v[x.key])).length;
  return { done, total: fs.length, pct: done / fs.length };
}
function checklistState(exp, date) {
  const v = peekEntry(exp, date)?.v || {}; const items = exp.checklist || [];
  return { done: items.filter((c) => v[`check.${c.id}`]).length, total: items.length };
}

/* ---------- values ---------- */
function numVal(f, v) {
  if (!hasVal(v)) return null;
  if (f.type === 'time') { let m = timeToMin(v); if (f.wrap && m < 12 * 60) m += 1440; return m; }
  if (f.type === 'bool') return v ? 1 : 0;
  return typeof v === 'number' ? v : parseNum(v);
}
const valueOf = (fd, vals) => fd.compute ? fd.compute(vals || {}) : numVal(fd.f, (vals || {})[fd.key]);
function fmtVal(f, v, withUnit = true) {
  if (v == null || v === '' || (typeof v === 'number' && isNaN(v))) return '–';
  switch (f.type) {
    case 'duration': return fmtDur(v);
    case 'time': return typeof v === 'number' ? minToTime(v) : v;
    case 'scale': return `${round(v, 1)}${withUnit ? `<small>/${f.max}</small>` : ''}`;
    case 'bool': return typeof v === 'number' && v !== 0 && v !== 1 ? `${Math.round(v * 100)}%` : v ? 'Yes' : 'No';
    case 'int': case 'dec': {
      const s = (f.signed && v > 0 ? '+' : '') + round(v, 1);
      return withUnit && f.unit ? `${s}<small>${esc(f.unit)}</small>` : s;
    }
    default: return esc(v);
  }
}
const plain = (h) => String(h).replace(/<small>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const fmtDiff = (fd, d) => {
  const sign = d >= 0 ? '+' : '−';
  if (fd.f.type === 'duration' || fd.f.type === 'time') return `${sign}${fmtDur(Math.abs(d))}`;
  if (fd.f.type === 'bool') return `${sign}${Math.round(Math.abs(d) * 100)} pts`;
  return `${sign}${round(Math.abs(d), 1)}${fd.f.unit ? ' ' + fd.f.unit : ''}`;
};

/* ---------- stats ---------- */
function stats(arr) {
  const n = arr.length; if (!n) return { n: 0, mean: null, sd: null };
  const mean = arr.reduce((a, b) => a + b, 0) / n;
  const sd = n > 1 ? Math.sqrt(arr.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1)) : null;
  return { n, mean, sd };
}
function cohensD(a, b) {
  if (a.n < 2 || b.n < 2 || a.sd == null || b.sd == null) return null;
  const sp = Math.sqrt(((a.n - 1) * a.sd ** 2 + (b.n - 1) * b.sd ** 2) / (a.n + b.n - 2));
  return sp > 0 ? (b.mean - a.mean) / sp : null;
}
function metricSeries(exp, fd) {
  const sch = schedule(exp); const k = exp.conditions.length;
  const groups = Array.from({ length: k }, () => []); const points = [];
  for (const s of sch) {
    const e = peekEntry(exp, s.date); if (!e || s.cond == null) continue;
    const v = valueOf(fd, e.v); if (v == null) continue;
    groups[s.cond].push(v); points.push({ i: s.i, date: s.date, cond: s.cond, v });
  }
  return { groups: groups.map(stats), raw: groups, points };
}

/* =========================================================================
   Cloud sync (Cloudflare KV via /api/sync/<code>)
   ========================================================================= */
let syncTimer = null, syncing = false, syncState = S.sync?.key ? 'idle' : 'off';
function newSyncCode() {
  const b = crypto.getRandomValues(new Uint8Array(18));
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function setSyncState(s) {
  syncState = s;
  $$('.sync-dot').forEach((el) => { el.className = `sync-dot ${s}`; });
  const st = $('#sync-status'); if (st) st.textContent = syncLabel();
}
function syncLabel() {
  if (!S.sync?.key) return 'Off';
  if (syncState === 'busy') return 'Syncing…';
  if (syncState === 'error') return 'Offline — will retry';
  return S.sync.last ? `Synced ${ago(S.sync.last)}` : 'Not synced yet';
}
function ago(isoStr) {
  const s = (Date.now() - new Date(isoStr)) / 1000;
  if (s < 60) return 'just now'; if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`; return new Date(isoStr).toLocaleDateString();
}
function scheduleSync() { if (!S.sync?.key) return; clearTimeout(syncTimer); syncTimer = setTimeout(() => syncNow(), 3500); }
const newer = (a, b) => (a?.updated || '') > (b?.updated || '');
function mergeRemote(remote) {
  let changed = false;
  for (const [id, ts] of Object.entries(remote.deleted || {})) if (!S.deleted[id] || S.deleted[id] < ts) { S.deleted[id] = ts; changed = true; }
  for (const re of remote.experiments || []) {
    if (S.deleted[re.id] && S.deleted[re.id] >= (re.updated || '')) continue;
    if (draft && draft.id === re.id) continue;
    const i = S.experiments.findIndex((x) => x.id === re.id);
    if (i < 0) { S.experiments.push(migrate(re)); changed = true; }
    else if (newer(re, S.experiments[i])) { S.experiments[i] = migrate(re); changed = true; }
  }
  const before = S.experiments.length;
  S.experiments = S.experiments.filter((e) => !(S.deleted[e.id] && S.deleted[e.id] >= (e.updated || '')));
  if (S.experiments.length !== before) changed = true;
  for (const id of Object.keys(S.deleted)) if (S.entries[id] && !S.experiments.some((e) => e.id === id)) delete S.entries[id];
  for (const [expId, dates] of Object.entries(remote.entries || {})) {
    if (!S.experiments.some((e) => e.id === expId)) continue;
    const local = (S.entries[expId] ||= {});
    for (const [date, re] of Object.entries(dates)) {
      if (editing && editing.expId === expId && editing.date === date) continue;
      if (!local[date] || newer(re, local[date])) { local[date] = re; changed = true; }
    }
  }
  if (!S.experiments.some((e) => e.id === S.activeId)) S.activeId = S.experiments[0]?.id || null;
  return changed;
}
async function syncNow(manual) {
  if (!S.sync?.key || syncing) return;
  syncing = true; clearTimeout(syncTimer); setSyncState('busy');
  try {
    const url = `api/sync/${encodeURIComponent(S.sync.key)}`;
    const r = await fetch(url, { cache: 'no-store' });
    if (!r.ok) throw new Error(`GET ${r.status}`);
    const remote = await r.json();
    const changed = remote && remote.experiments ? mergeRemote(remote) : false;
    const body = JSON.stringify({ v: 2, at: nowISO(), experiments: S.experiments, entries: S.entries, deleted: S.deleted });
    const p = await fetch(url, { method: 'PUT', body, headers: { 'content-type': 'application/json' } });
    if (!p.ok) throw new Error(`PUT ${p.status}`);
    S.sync.last = nowISO(); writeLocal(); setSyncState('ok');
    if (changed) { if (!sheetStack.length) render(); else refreshExperimentsSheet(); }
    if (manual) toast(changed ? 'Synced — new data pulled' : 'Synced');
  } catch (e) {
    console.warn('sync', e); setSyncState('error');
    if (manual) toast('Sync failed — offline?', 'x');
  } finally { syncing = false; }
}

/* =========================================================================
   UI plumbing
   ========================================================================= */
let tab = 'today';
const TABS = [['today', 'Today', 'moon'], ['nights', 'Nights', 'list'], ['insights', 'Insights', 'chart'], ['export', 'Export', 'share']];

function render() {
  const exp = activeExp();
  let html;
  if (!exp) html = viewWelcome();
  else if (tab === 'nights') html = viewNights(exp);
  else if (tab === 'insights') html = viewInsights(exp);
  else if (tab === 'export') html = viewExport(exp);
  else html = viewToday(exp);
  $('#app').innerHTML = `<div class="view">${html}</div>`;
  const tb = $('#tabbar');
  tb.classList.toggle('hidden', !exp);
  tb.innerHTML = `<div class="inner">${TABS.map(([id, label, ic]) => `<button data-tab="${id}" class="${tab === id ? 'on' : ''}" aria-current="${tab === id}">${icon(ic)}<span>${label}</span></button>`).join('')}</div>`;
  if (tab === 'today') requestAnimationFrame(() => { const el = $('.night.today'); el && el.scrollIntoView({ inline: 'center', block: 'nearest' }); });
}

let toastTimer;
function toast(msg, ic = 'check') {
  const t = $('#toast'); t.innerHTML = `${icon(ic)}<span>${esc(msg)}</span>`; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1900);
}
function confirmDialog({ title, text = '', ok = 'Delete', danger = true }) {
  return new Promise((resolve) => {
    const el = document.createElement('div'); el.className = 'dialog-wrap';
    el.innerHTML = `<div class="dialog" role="alertdialog" aria-modal="true"><h3>${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ''}
      <div class="btn-grid"><button class="btn" data-d="0">Cancel</button><button class="btn ${danger ? 'danger-fill' : 'primary'}" data-d="1">${esc(ok)}</button></div></div>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('open'));
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-d]'); if (!b && e.target !== el) return;
      e.stopPropagation(); el.classList.remove('open'); setTimeout(() => el.remove(), 200);
      resolve(!!b && b.dataset.d === '1');
    });
  });
}

function topBar(exp, title) {
  const right = `<button class="icon-btn" data-action="experiments" aria-label="Experiments & settings">${icon('gear')}${S.sync?.key ? `<span class="sync-dot ${syncState}"></span>` : ''}</button>`;
  return `<header class="top"><div class="grow"><p class="eyebrow">${esc(exp.name)}</p><h1>${esc(title)}</h1></div>${right}</header>`;
}
const badge = (c, size = '') => c == null ? `<span class="badge none ${size}">?</span>` : `<span class="badge c${c} ${size}">${LETTERS[c]}</span>`;
const condName = (exp, c) => c == null ? 'Not set' : exp.conditions[c]?.label || LETTERS[c];

/* =========================================================================
   Views
   ========================================================================= */
function viewWelcome() {
  return `
  <div class="empty-state" style="padding-top:10vh">
    <div class="big-ico">${icon('flask')}</div>
    <h2>Sleep A/B Logger</h2>
    <p>Test what actually improves your sleep. Pick a setup, log each night in seconds, then export everything for an AI to analyse.</p>
  </div>
  <p class="section-title">Start from a template</p>
  <div class="tpl-grid">
    ${TEMPLATES.map((t) => `<button class="tpl" data-action="new-exp" data-tpl="${t.key}"><b>${esc(t.name)}</b><span>${esc(t.blurb)}</span></button>`).join('')}
  </div>
  <p class="faint small" style="text-align:center;margin-top:22px">Stored on this device; optional cloud sync.<br/>Using it on another device? <button class="link" data-action="link-device">Enter sync code</button> · <button class="link" data-action="import">Restore backup</button></p>`;
}

function viewToday(exp) {
  const sch = schedule(exp);
  const { tonight, lastNight, isMorning } = nightRefs();
  const first = sch[0]?.date || exp.start, last = lastDate(exp);
  const loggedCount = sch.filter((s) => hasData(peekEntry(exp, s.date))).length;
  const target = exp.targetBedtime ? `<span class="chip" style="margin-top:12px">${icon('moon', 'i sm')} Lights out by ${esc(exp.targetBedtime)}</span>` : '';
  let hero;

  if (tonight < first) {
    const days = diffDays(tonight, first); const c0 = sch[0]?.cond;
    hero = `
    <div class="card hero">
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
        ${ringSVG(loggedCount / exp.nights, `<b>${loggedCount}</b><span>of ${exp.nights}</span>`)}
        <div class="grow">
          <h2>Experiment complete</h2>
          <p class="cond-title">Time to analyse</p>
          <p class="cond-desc">Export your log together with your H10, Apple Health and video files.</p>
        </div>
      </div>
      <div class="btn-grid" style="margin-top:16px">
        <button class="btn" data-action="add-night">${icon('plus')} Extra night</button>
        <button class="btn primary" data-tab="export">${icon('share')} Export</button>
      </div>
    </div>`;
  } else {
    const s = sch.find((x) => x.date === tonight);
    if (!s) {
      hero = `<div class="card hero"><div class="hero-main">${ringSVG(0, `<b>–</b><span>skipped</span>`)}
        <div class="grow"><h2>Tonight · ${esc(fmtDate(tonight, { weekday: 'long' }))}</h2><p class="cond-title">Night skipped</p><p class="cond-desc">The schedule continues tomorrow.</p></div></div>
        <button class="btn sm" style="margin-top:14px" data-action="unskip" data-date="${tonight}">${icon('history')} Undo skip</button></div>`;
    } else {
      const c = s.cond;
      const glow = c == null ? 'rgba(154,168,255,.25)' : ['rgba(51,140,237,.35)', 'rgba(231,102,36,.32)', 'rgba(0,168,136,.32)'][c];
      hero = `
      <div class="card hero" style="--glow:${glow}">
        <div class="hero-main">
          ${ringSVG((s.i + 1) / exp.nights, `<b>${s.i + 1}</b><span>of ${exp.nights}</span>`)}
          <div class="grow">
            <h2>Tonight · ${esc(fmtDate(tonight, { weekday: 'long' }))}</h2>
            <div class="row" style="gap:10px">${badge(c, 'lg')}<p class="cond-title grow">${esc(condName(exp, c))}</p></div>
            ${c != null && exp.conditions[c].desc ? `<p class="cond-desc">${esc(exp.conditions[c].desc)}</p>` : ''}
            ${c == null ? `<p class="cond-desc">Manual schedule — choose tonight's condition.</p>` : ''}
          </div>
        </div>
        ${target}
        ${c == null ? `<div class="seg" style="margin-top:16px">${exp.conditions.map((x, i) => `<button class="c${i}" data-action="set-cond" data-date="${tonight}" data-c="${i}">${LETTERS[i]} · ${esc(x.label)}</button>`).join('')}</div>` : ''}
      </div>`;
    }
  }

  const inSched = (d) => sch.some((x) => x.date === d);
  const tasks = [];
  if (inSched(lastNight) && completeness(exp, lastNight, 'morning').total) tasks.push(taskCard(exp, lastNight, 'morning', 'Morning check-in', `Last night · ${condName(exp, condOn(exp, lastNight))}`));
  if (inSched(tonight)) {
    const cl = checklistState(exp, tonight); const cm = completeness(exp, tonight, 'evening');
    if (cm.total || cl.total) tasks.push(taskCard(exp, tonight, 'evening', 'Evening check-in', `Before bed${cl.total ? ` · checklist ${cl.done}/${cl.total}` : ''}`));
  }
  if (!isMorning) tasks.reverse();

  const strip = `<div class="strip" role="list">${sch.map((s) => {
    const cm = completeness(exp, s.date, 'morning'); const any = hasData(peekEntry(exp, s.date));
    return `<button role="listitem" class="night ${s.date === tonight ? 'today' : ''} ${s.date > tonight ? 'future' : ''}" data-action="open-night" data-date="${s.date}" aria-label="Night ${s.i + 1}, ${esc(fmtDate(s.date))}, condition ${s.cond == null ? 'not set' : LETTERS[s.cond]}">
      <span class="d">${esc(fmtDate(s.date, { weekday: 'short' }).slice(0, 2))}</span>
      ${badge(s.cond, 'sm')}
      <span class="n num">${parseISO(s.date).getDate()}</span>
      <span class="dot ${cm.total && cm.pct === 1 ? 'ok' : any ? 'part' : ''}"></span>
    </button>`;
  }).join('')}</div>`;

  return `
    ${topBar(exp, tonight > last ? 'Done' : tonight < first ? 'Get ready' : isMorning ? 'Good morning' : 'Tonight')}
    ${hero}
    ${tasks.join('')}
    <div class="row between" style="margin:26px 4px 10px"><p class="section-title" style="margin:0">Schedule · ${loggedCount}/${exp.nights} logged</p></div>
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
  const c = completeness(exp, date, when);
  const cl = when === 'evening' ? checklistState(exp, date) : { done: 0, total: 0 };
  const done = c.done + cl.done, total = c.total + cl.total;
  const fin = total && done === total;
  return `<button class="card task pressable ${fin ? 'done' : ''}" data-action="open-night" data-date="${date}" data-focus="${when}">
    <span class="ico">${icon(fin ? 'check' : when === 'morning' ? 'sunrise' : 'moon')}</span>
    <span class="grow">
      <h3>${esc(title)}</h3>
      <p>${esc(sub)}</p>
      <div class="progress"><i style="width:${total ? Math.round((done / total) * 100) : 0}%"></i></div>
    </span>
    <span class="chev">${icon('chev')}</span>
  </button>`;
}

let nightFilter = 'all';
function viewNights(exp) {
  const sch = schedule(exp); const { tonight } = nightRefs();
  const prim = exp.primary && findField(exp, exp.primary);
  const qual = findField(exp, 'subjective.quality');
  const list = sch.filter((s) => nightFilter === 'all' || String(s.cond) === nightFilter);
  const shown = list.filter((s) => s.date <= tonight).reverse();
  const upcoming = list.filter((s) => s.date > tonight);
  const row = (s) => {
    const e = peekEntry(exp, s.date); const v = e?.v || {};
    const cm = completeness(exp, s.date, 'morning'), ce = completeness(exp, s.date, 'evening');
    const p = (cm.done + ce.done) / Math.max(1, cm.total + ce.total);
    const pv = prim && e ? valueOf(prim, v) : null;
    const bits = [];
    if (v['evening.bedtime'] || v['subjective.wake']) bits.push(`${v['evening.bedtime'] || '–'} → ${v['subjective.wake'] || '–'}`);
    const tib = inBedMinutes(v['evening.bedtime'], v['subjective.wake']); if (tib) bits.push(fmtDur(tib));
    if (qual && hasVal(v['subjective.quality']) && prim?.key !== 'subjective.quality') bits.push(`Q ${v['subjective.quality']}/${qual.f.max}`);
    if (v.adherence && v.adherence !== 'Yes') bits.push(`adherence: ${v.adherence}`);
    for (const c of exp.custom || []) if (c.type === 'choice' && hasVal(v[`custom.${c.id}`])) bits.push(v[`custom.${c.id}`]);
    return `<button class="list-row" data-action="open-night" data-date="${s.date}">
      ${badge(s.cond)}
      <div class="grow">
        <div class="t">${esc(fmtDate(s.date))}</div>
        <div class="s">Night ${s.i + 1} · ${esc(condName(exp, s.cond))}${s.overridden ? ' (changed)' : ''}</div>
        ${bits.length ? `<div class="s faint">${esc(bits.join(' · '))}</div>` : ''}
        ${v.notes ? `<div class="s note">“${esc(v.notes.length > 90 ? v.notes.slice(0, 90) + '…' : v.notes)}”</div>` : ''}
      </div>
      ${prim ? `<div class="v">${pv == null ? '<span class="faint">–</span>' : fmtVal(prim.f, pv)}<span class="cap">${esc(prim.f.label)}</span></div>` : ''}
      ${miniRing(p)}
    </button>`;
  };
  let html = '', curWeek = null, buf = [];
  const flush = () => { if (buf.length) html += `<div class="week-label">${esc(curWeek)}</div><div class="list">${buf.join('')}</div>`; buf = []; };
  for (const s of shown) {
    const w = `Week ${Math.floor(s.i / 7) + 1}`;
    if (w !== curWeek) { flush(); curWeek = w; }
    buf.push(row(s));
  }
  flush();
  return `
    ${topBar(exp, 'Nights')}
    <div class="filters">
      <button class="${nightFilter === 'all' ? 'on' : ''}" data-action="filter" data-f="all">All</button>
      ${exp.conditions.map((c, i) => `<button class="${nightFilter === String(i) ? 'on' : ''}" data-action="filter" data-f="${i}">${badge(i, 'sm')} ${esc(c.label)}</button>`).join('')}
    </div>
    ${html || `<div class="empty-state"><div class="big-ico">${icon('moon')}</div><h2>No nights yet</h2><p>Your first night is ${esc(fmtDate(sch[0]?.date || exp.start, { weekday: 'long', day: 'numeric', month: 'long' }))}.</p></div>`}
    ${upcoming.length ? `<div class="week-label">Upcoming</div><div class="list">${upcoming.slice(0, 14).map(row).join('')}</div>${upcoming.length > 14 ? `<p class="faint small" style="text-align:center">+ ${upcoming.length - 14} more</p>` : ''}` : ''}
    <button class="btn block ghost" style="margin-top:4px" data-action="add-night">${icon('plus')} Add an extra night</button>`;
}

/* ---------- insights ---------- */
function viewInsights(exp) {
  const k = exp.conditions.length;
  const morning = activeFields(exp, 'morning');
  const metrics = [...morning.filter((x) => NUMERIC.has(x.f.type)), ...derivedFields(exp)];
  if (exp.primary) { const i = metrics.findIndex((m) => m.key === exp.primary); if (i > 0) metrics.unshift(metrics.splice(i, 1)[0]); }
  const bools = morning.filter((x) => x.f.type === 'bool');
  const sch = schedule(exp);
  const logged = Array.from({ length: k }, () => 0);
  for (const s of sch) if (s.cond != null && hasData(peekEntry(exp, s.date))) logged[s.cond]++;
  const total = logged.reduce((a, b) => a + b, 0);

  if (!total) {
    return `${topBar(exp, 'Insights')}
    <div class="card empty-state"><div class="big-ico">${icon('chart')}</div><h2>Nothing to compare yet</h2><p>Log a few mornings in each condition and your comparisons appear here.</p></div>`;
  }
  const prim = metrics[0];
  const hasPts = (fd) => metricSeries(exp, fd).points.length > 0;
  const rest = metrics.slice(1).filter(hasPts), empty = metrics.slice(1).filter((m) => !hasPts(m));
  const bWith = bools.filter(hasPts);
  return `
    ${topBar(exp, 'Insights')}
    <div class="kpis" style="--k:${k}">
      ${exp.conditions.map((c, i) => `<div class="kpi"><div class="lab">${badge(i, 'sm')} ${esc(c.label)}</div><div class="big">${logged[i]}<small>nights</small></div></div>`).join('')}
    </div>
    <p class="faint small" style="margin:4px 4px 0">Descriptive only — with few nights, differences are often noise. Export for a proper analysis.</p>
    ${prim ? `<p class="section-title">Primary outcome</p>${metricCard(exp, prim, true)}` : ''}
    ${bWith.length ? `<p class="section-title">Yes / no</p>${bWith.map((b) => boolCard(exp, b)).join('')}` : ''}
    ${rest.length ? `<p class="section-title">All metrics</p>${rest.map((m) => metricCard(exp, m, false)).join('')}` : ''}
    ${empty.length || bools.length > bWith.length ? `<p class="faint small" style="margin:4px 4px 0">No data yet: ${esc([...empty, ...bools.filter((b) => !bWith.includes(b))].map((m) => m.f.label).join(', '))}</p>` : ''}
    ${confounderCard(exp)}`;
}

function effectLine(exp, fd, groups) {
  const a = groups[0]; const parts = [];
  for (let i = 1; i < groups.length; i++) {
    const b = groups[i];
    if (a.n < 1 || b.n < 1) { parts.push(`<div class="effect">${badge(i, 'sm')} vs ${badge(0, 'sm')} <span class="faint">needs nights in both</span></div>`); continue; }
    const diff = b.mean - a.mean;
    const pct = a.mean && fd.f.type !== 'time' && fd.f.type !== 'bool' && !fd.f.signed ? (diff / Math.abs(a.mean)) * 100 : null;
    const d = fd.f.type === 'bool' ? null : cohensD(a, b);
    let verdict = '';
    if (fd.f.better && Math.abs(diff) > 1e-9) {
      const good = (diff > 0) === (fd.f.better === 'up');
      verdict = `<span class="tag ${good ? 'good' : 'bad'}">${good ? 'better' : 'worse'}</span>`;
    }
    parts.push(`<div class="effect">${badge(i, 'sm')} vs ${badge(0, 'sm')} <b>${esc(fmtDiff(fd, diff))}</b>${pct != null ? `<span>(${pct >= 0 ? '+' : '−'}${Math.abs(round(pct, 0))}%)</span>` : ''}${d != null ? `<span class="faint">d = ${round(d, 2)}</span>` : ''}${verdict}</div>`);
  }
  return parts.join('');
}

function metricCard(exp, fd, big) {
  const { groups, points } = metricSeries(exp, fd); const k = exp.conditions.length;
  const head = `<div class="metric-head"><h3>${esc(fd.f.label)}</h3><span class="src">${esc(fd.src.short)}${fd.f.better ? ` · ${fd.f.better === 'up' ? 'higher' : 'lower'} is better` : ''}</span></div>`;
  if (!points.length) return `<div class="card">${head}<p class="faint small" style="margin:8px 0 0">No values logged yet.</p></div>`;
  const sdTxt = (g) => g.sd == null ? '' : ` · SD ${fd.f.type === 'duration' || fd.f.type === 'time' ? fmtDur(g.sd) : round(g.sd, 1)}`;
  const cmp = `<div class="cmp" style="--k:${k}">${groups.map((g, i) => `<div><div class="row" style="gap:6px">${badge(i, 'sm')}<span class="m">${g.n ? fmtVal(fd.f, g.mean) : '–'}</span></div><div class="sd">${g.n ? `n=${g.n}${sdTxt(g)}` : 'no data'}</div></div>`).join('')}</div>`;
  return `<div class="card">${head}${cmp}${fd.f.cond != null ? '' : effectLine(exp, fd, groups)}${stripChart(exp, fd, groups, points)}${big ? timelineChart(exp, fd, points) : ''}</div>`;
}

function boolCard(exp, fd) {
  const { groups } = metricSeries(exp, fd);
  if (!groups.some((g) => g.n)) return `<div class="card"><div class="metric-head"><h3>${esc(fd.f.label)}</h3><span class="src">${esc(fd.src.short)}</span></div><p class="faint small" style="margin:8px 0 0">No values logged yet.</p></div>`;
  return `<div class="card"><div class="metric-head"><h3>${esc(fd.f.label)}</h3><span class="src">${esc(fd.src.short)} · % of nights “yes”</span></div>
    <div class="bars">${groups.map((g, i) => `<div class="bar-row">${badge(i, 'sm')}<div class="bar-track"><i style="width:${g.n ? Math.max(2, g.mean * 100) : 0}%;background:var(--c${i})"></i></div><span class="num">${g.n ? Math.round(g.mean * 100) + '%' : '–'}<small> n=${g.n}</small></span></div>`).join('')}</div>
    ${effectLine(exp, fd, groups)}</div>`;
}

function yScale(vals, h, top, bottom) {
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (lo === hi) { lo -= 1; hi += 1; }
  const padv = (hi - lo) * 0.12; lo -= padv; hi += padv;
  return { lo, hi, y: (v) => top + (1 - (v - lo) / (hi - lo)) * (h - top - bottom) };
}
const tickFmt = (fd, v) => fd.f.type === 'duration' ? fmtDur(v) : fd.f.type === 'time' ? minToTime(v) : String(round(v, Math.abs(v) < 10 ? 1 : 0));

function stripChart(exp, fd, groups, points) {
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
    pts.forEach((p) => {
      const x = cx + (mulberry32(p.i * 7919 + 3)() - 0.5) * colW * 0.5, y = sc.y(p.v);
      s += `<circle class="dot" cx="${x}" cy="${y}" r="5" fill="var(--c${c})" opacity=".9"/>`;
      s += `<circle class="hit" cx="${x}" cy="${y}" r="12" data-tip="${esc(`${LETTERS[c]} · ${fmtDate(p.date)} · ${plain(fmtVal(fd.f, p.v))}`)}"/>`;
    });
    if (groups[c].n) { const y = sc.y(groups[c].mean); s += `<line class="mean" x1="${cx - colW * 0.32}" x2="${cx + colW * 0.32}" y1="${y}" y2="${y}"/>`; }
  });
  s += `</svg><div class="legend">${exp.conditions.map((c, i) => `<span>${badge(i, 'sm')} ${esc(c.label)}</span>`).join('')}<span><svg width="18" height="4"><line x1="1" x2="17" y1="2" y2="2" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/></svg> mean</span></div>`;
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
  const pctRow = (label, test) => {
    const c = Array.from({ length: k }, () => ({ y: 0, n: 0 }));
    for (const s of sch) { const e = peekEntry(exp, s.date); if (s.cond == null || !hasData(e)) continue; const r = test(e.v); if (r == null) continue; c[s.cond].n++; if (r) c[s.cond].y++; }
    rows.push([label, c.map((a) => a.n ? `${Math.round((a.y / a.n) * 100)}%` : '–')]);
  };
  pctRow('Protocol followed', (v) => v.adherence ? v.adherence === 'Yes' : null);
  if ((exp.checklist || []).length) pctRow('Checklist complete', (v) => exp.checklist.every((c) => v[`check.${c.id}`]));
  const evening = [...activeFields(exp, 'evening'), ...derivedFields(exp).filter((d) => d.key === 'derived.bedDev')];
  for (const fd of evening) {
    if (fd.compute || NUMERIC.has(fd.f.type)) {
      const { groups } = metricSeries(exp, fd);
      rows.push([fd.f.label, groups.map((g) => g.n ? plain(fmtVal(fd.f, g.mean)) : '–')]);
    } else if (fd.f.type === 'bool') {
      pctRow(fd.f.label, (v) => hasVal(v[fd.key]) ? !!v[fd.key] : null);
    } else if (fd.f.type === 'choice') {
      const lastOpt = fd.f.options[fd.f.options.length - 1];
      pctRow(`${fd.f.label}: ${lastOpt}`, (v) => hasVal(v[fd.key]) ? v[fd.key] === lastOpt : null);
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
/* =========================================================================
   Collecting device files (guide + naming scheme)
   ========================================================================= */
const FILE_EXT = { h10: 'csv', video: 'mov' };
const fileBase = (exp, s) => `N${pad(s.i + 1)}_${s.date}_${s.cond == null ? 'X' : LETTERS[s.cond]}`;
const fileName = (exp, s, src) => `${fileBase(exp, s)}_${src}.${FILE_EXT[src] || 'csv'}`;
const folderName = (exp) => `SleepAB_${slug(exp.name)}`;
const appleFile = (exp) => `apple_health_${schedule(exp)[0]?.date || exp.start}_to_${addDays(lastDate(exp), 1)}.csv`;
const H10_APPS = {
  ios: { name: 'iPhone app', full: 'an iPhone RR logger (ECG Logger for Polar H10, EphorPolar, HRV Logger…)', rr: true },
  psl: { name: 'Android', full: 'Polar Sensor Logger (Android)', rr: true },
  flow: { name: 'Flow', full: 'Polar Flow / Polar Beat', rr: false },
  other: { name: 'Other', full: 'another H10 app', rr: true },
};
const APPLE_APPS = {
  healthsave: { name: 'HealthSave', full: 'HealthSave (CSV export)' },
  health: { name: 'Health app', full: 'the Health app’s “Export All Health Data” (export.zip / export.xml)' },
};
function guideSteps(exp) {
  const sch = schedule(exp); const first = sch[0]?.date || exp.start; const end = addDays(lastDate(exp), 1);
  const ex = sch.find((x) => x.date === nightRefs().tonight) || sch[0];
  const exH10 = ex ? fileName(exp, ex, 'h10') : 'N01_…_h10.csv';
  const out = [];
  if (exp.sources.h10) {
    const app = S.prefs.h10App;
    const steps = {
      ios: [
        'At lights out: wet the strap electrodes, strap on snug, start a recording in your logger app with <b>RR intervals</b> on (ECG is optional and makes huge files).',
        'Phone on the charger and allowed to keep the app running — test one night first, some apps stop when the screen locks.',
        `In the morning: stop, export / share the RR file (CSV or TXT) to <b>Files → ${esc(folderName(exp))}</b> and rename it like <code>${esc(exH10)}</code>.`,
      ],
      psl: [
        'At lights out: wet the strap, connect the H10 in Polar Sensor Logger, enable <b>HR + RR</b> (ECG/ACC optional — large files), start logging.',
        'Phone on the charger; keep the app in the foreground or allow background activity.',
        `In the morning: stop, share the generated RR/HR files to your experiment folder and rename like <code>${esc(exH10)}</code>.`,
      ],
      flow: [
        '<span style="color:var(--warn)">Heads-up:</span> Polar’s RR-interval (HRV) export is not available for sessions recorded with the Flow/Beat phone app or from the H10’s internal memory — you get heart rate only. For HRV, use a logger app instead.',
        'Record the night as a session; in the morning sync it.',
        `On <b>flow.polar.com</b> → Diary → open the session → <b>Export session → CSV</b>, save and rename like <code>${esc(exH10)}</code>.`,
      ],
      other: [
        'Record the whole night with <b>RR intervals</b> if your app offers them (that is what HRV is computed from).',
        `In the morning export the raw file (CSV/TXT/FIT) and rename it like <code>${esc(exH10)}</code>.`,
      ],
    }[app];
    out.push({ id: 'h10', icon: 'pulse', title: 'Polar H10', sub: H10_APPS[app].full, pick: ['h10App', H10_APPS], steps: [...steps, 'Tap <b>Polar H10</b> under “Captured” in that night’s log.'] });
  }
  if (exp.sources.apple) {
    const app = S.prefs.appleApp;
    const steps = app === 'healthsave' ? [
      'Nightly: Apple Watch on, charged, sleep tracking on. Nothing to export each morning.',
      `At the end (or weekly as a backup): open <b>HealthSave</b>, choose the period <b>${esc(first)}</b> to <b>${esc(end)}</b>.`,
      'Select: <b>Sleep analysis</b> (stages), <b>Heart rate variability</b>, <b>Resting heart rate</b>, <b>Heart rate</b>, <b>Respiratory rate</b>, <b>Sleeping wrist temperature</b>, <b>Blood oxygen</b>.',
      `Export as <b>CSV</b> → Save to Files → your experiment folder (e.g. <code>${esc(appleFile(exp))}</code>). One export covers all nights — the AI splits it by night.`,
    ] : [
      'Nightly: Apple Watch on, charged, sleep tracking on.',
      'At the end: Health app → your profile picture → <b>Export All Health Data</b> → save <code>export.zip</code> into your experiment folder.',
      'It is often hundreds of MB: fine for an agent that can run code, but many chat apps reject it — a CSV export app (HealthSave) is easier there.',
    ];
    out.push({ id: 'apple', icon: 'watch', title: 'Apple Watch / Health', sub: APPLE_APPS[app].full, pick: ['appleApp', APPLE_APPS], steps });
  }
  if (exp.sources.video) {
    out.push({ id: 'video', icon: 'video', title: 'Time-lapse video', sub: 'iPhone Camera → Time-lapse', steps: [
      'At lights out: phone on a stand facing you, on the charger, Do Not Disturb, Camera → <b>Time-lapse</b> → record.',
      'In the morning: scrub through it (a whole night becomes ~30–40 s) and type what you see into <b>What the video shows</b> — e.g. “mouth open ~03:00, restless 04–05”. That text is what most AIs will actually use.',
      `Optional: Save to Files and rename like <code>${esc(ex ? fileName(exp, ex, 'video') : 'N01_…_video.mov')}</code>, or keep 2–3 screenshots of key moments. Most AI chats can’t watch video; screenshots work everywhere.`,
    ] });
  }
  return out;
}
function viewCollect(exp) {
  const sch = schedule(exp); const { tonight } = nightRefs();
  const devs = DEVICE_SOURCES.filter((d) => exp.sources[d.id]);
  const past = sch.filter((s) => s.date <= tonight);
  const guides = guideSteps(exp);
  const missing = past.reduce((n, s) => n + devs.filter((d) => !peekEntry(exp, s.date)?.v?.[`cap.${d.id}`]).length, 0);
  const table = devs.length && past.length ? `
    <table class="t files"><thead><tr><th>Night</th>${devs.map((d) => `<th>${icon(d.icon, 'i sm')}</th>`).join('')}</tr></thead>
    <tbody>${past.map((s) => { const v = peekEntry(exp, s.date)?.v || {}; return `<tr><td><span class="row" style="gap:8px">${badge(s.cond, 'sm')}<span>N${s.i + 1} · ${esc(fmtDate(s.date, { day: 'numeric', month: 'short' }))}</span></span></td>${devs.map((d) => `<td>${v[`cap.${d.id}`] ? `<span class="ok">${icon('check', 'i sm')}</span>` : '<span class="faint">–</span>'}</td>`).join('')}</tr>`; }).join('')}</tbody></table>
    <p class="faint small" style="margin:10px 0 0">${missing ? `${missing} recording${missing === 1 ? '' : 's'} not marked as captured yet — tap the chips in each night’s log.` : 'Every recording so far is marked as captured.'}</p>` : '';
  return `
    <p class="section-title">Collect your device files</p>
    <div class="card">
      <p class="muted small" style="margin:0 0 12px">H10, Apple Watch and video stay in their own apps — this log is the glue. Keep everything in one Files folder, named by night, and the AI can line it all up.</p>
      <div class="code-box"><code>${esc(folderName(exp))}/<br/>${esc(sch[0] ? fileBase(exp, sch[0]) : 'N01')}_h10.csv … ${exp.sources.apple ? `<br/>${esc(appleFile(exp))}` : ''}</code><button class="btn sm" data-action="copy-fnames">${icon('copy')} Names</button></div>
      ${table ? `<div style="margin-top:14px">${table}</div>` : ''}
    </div>
    ${guides.map((g) => `<div class="card guide"><details ${g.id === 'h10' ? '' : ''}>
      <summary><span class="src-ico">${icon(g.icon)}</span><span class="grow"><b>${esc(g.title)}</b><small>${esc(g.sub)}</small></span><span class="chev">${icon('chev')}</span></summary>
      ${g.pick ? `<div class="seg" style="margin-top:14px">${Object.entries(g.pick[1]).map(([k, a]) => `<button class="${S.prefs[g.pick[0]] === k ? 'on' : ''}" data-action="pref" data-k="${g.pick[0]}" data-v="${k}">${esc(a.name)}</button>`).join('')}</div>` : ''}
      <ol class="steps">${g.steps.map((x) => `<li>${x}</li>`).join('')}</ol></details></div>`).join('')}
    <div class="card guide"><details>
      <summary><span class="src-ico">${icon('share')}</span><span class="grow"><b>Send it to the AI</b><small>One bundle, one message</small></span><span class="chev">${icon('chev')}</span></summary>
      <ol class="steps">
        <li>In the Files app create the folder <code>${esc(folderName(exp))}</code> (once).</li>
        <li>Tap <b>Share for AI</b> above → <b>Save to Files</b> → that folder (the .md has the prompt, design and every night; the .csv is the table).</li>
        <li>Check the table above — every captured night should have its file in the folder.</li>
        <li><b>Chat app</b> (Claude, ChatGPT…): attach the .md plus the device files and send. <b>Agent</b> (Claude Code, Codex…): give it the whole folder, or long-press the folder → <b>Compress</b> and upload the zip.</li>
      </ol></details></div>`;
}
function filesSection(exp) {
  const devs = DEVICE_SOURCES.filter((d) => exp.sources[d.id] && d.id !== 'apple');
  const ex = schedule(exp)[0];
  const lines = [`Device files are named \`N<night>_<date_bed>_<condition>_<source>.<ext>\` (e.g. \`${ex ? fileName(exp, ex, devs[0]?.id || 'h10') : 'N01_2026-01-01_A_h10.csv'}\`); if a name doesn't follow this, match the file by the timestamps inside it.${exp.sources.apple ? ` Apple Health is a single export for the whole period${S.prefs.appleApp === 'healthsave' ? ` (\`${appleFile(exp)}\` or similar)` : ' (`export.zip`)'}.` : ''} \`captured_*\` = no means no file is expected for that night.`];
  if (devs.length) {
    lines.push('', `| night | date_bed | condition | ${devs.map((d) => `${d.id} file (captured?)`).join(' | ')} |`, `|---|---|---|${devs.map(() => '---').join('|')}|`);
    for (const { s, e } of exportRows(exp)) {
      const v = e?.v || {};
      lines.push(`| ${s.i + 1} | ${s.date} | ${s.cond == null ? '?' : LETTERS[s.cond]} | ${devs.map((d) => `${fileName(exp, s, d.id)} (${v[`cap.${d.id}`] ? 'yes' : 'no'})`).join(' | ')} |`);
    }
  }
  return lines.join('\n');
}
function fileNameList(exp) {
  const lines = [`${folderName(exp)}/`];
  for (const s of schedule(exp)) {
    if (exp.sources.h10) lines.push(`  ${fileName(exp, s, 'h10')}`);
    if (exp.sources.video) lines.push(`  ${fileName(exp, s, 'video')}`);
  }
  if (exp.sources.apple) lines.push(`  ${S.prefs.appleApp === 'health' ? 'export.zip' : appleFile(exp)}`);
  return lines.join('\n');
}

const exportOpts = { notes: true, empty: false };
function viewExport(exp) {
  const sch = schedule(exp);
  const logged = sch.filter((s) => hasData(peekEntry(exp, s.date))).length;
  const md = buildMarkdown(exp);
  return `
    ${topBar(exp, 'Export')}
    <div class="card">
      <div class="row"><span class="src-ico">${icon('sparkle')}</span><div class="grow"><h2>Ready for AI analysis</h2><p class="muted small" style="margin:0">${logged} of ${exp.nights} nights logged · ${activeFields(exp).length + derivedFields(exp).length} metrics</p></div></div>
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
    ${viewCollect(exp)}
    <p class="section-title">Preview</p>
    <div class="card"><details><summary>Show the export text</summary><pre class="preview">${esc(md)}</pre></details></div>`;
}

/* =========================================================================
   Export builders
   ========================================================================= */
function exportRows(exp) {
  return schedule(exp).map((s) => ({ s, e: peekEntry(exp, s.date) })).filter((r) => exportOpts.empty || hasData(r.e));
}
function colName(fd) {
  const u = fd.f.type === 'duration' ? 'min' : fd.f.unit && fd.f.type !== 'scale' ? fd.f.unit.replace(/[^a-z0-9%]/gi, '') : '';
  const id = fd.src.id === 'custom' ? slugify(fd.f.label) || fd.f.id : fd.f.id;
  return `${fd.src.id}_${id}${u ? '_' + (u === '%' ? 'pct' : u) : ''}`;
}
function rawCell(fd, vals) {
  if (fd.compute) { const x = fd.compute(vals); return x == null ? '' : String(Math.round(x)); }
  const v = vals[fd.key];
  if (!hasVal(v)) return '';
  if (fd.f.type === 'bool') return v ? 'yes' : 'no';
  return String(v);
}
const csvEsc = (v) => { v = String(v ?? ''); return /[",\n;]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
function exportColumns(exp) {
  const cols = [];
  const evening = activeFields(exp, 'evening'), morning = activeFields(exp, 'morning');
  for (const fd of evening) cols.push({ name: colName(fd), get: (v) => rawCell(fd, v) });
  for (const c of exp.checklist || []) cols.push({ name: `check_${slugify(c.text) || c.id}`, get: (v) => v[`check.${c.id}`] ? 'yes' : (hasData({ v }) ? 'no' : '') });
  for (const src of DEVICE_SOURCES) if (exp.sources[src.id]) cols.push({ name: `captured_${src.id}`, get: (v) => v[`cap.${src.id}`] ? 'yes' : (hasData({ v }) ? 'no' : '') });
  for (const fd of morning) cols.push({ name: colName(fd), get: (v) => rawCell(fd, v) });
  for (const fd of derivedFields(exp)) cols.push({ name: colName(fd), get: (v) => rawCell(fd, v) });
  return cols;
}
function buildCSV(exp) {
  const cols = exportColumns(exp);
  const head = ['night', 'date_bed', 'date_wake', 'weekday', 'condition', 'condition_label', 'adherence', ...cols.map((c) => c.name)];
  if (exportOpts.notes) head.push('notes');
  const lines = [head.join(',')];
  for (const { s, e } of exportRows(exp)) {
    const v = e?.v || {};
    const row = [s.i + 1, s.date, addDays(s.date, 1), parseISO(s.date).toLocaleDateString('en-US', { weekday: 'short' }), s.cond == null ? '' : LETTERS[s.cond], s.cond == null ? '' : exp.conditions[s.cond].label, v.adherence || '', ...cols.map((c) => c.get(v))];
    if (exportOpts.notes) row.push(v.notes || '');
    lines.push(row.map(csvEsc).join(','));
  }
  return lines.join('\n');
}
function summaryTable(exp) {
  const k = exp.conditions.length;
  const metrics = [...activeFields(exp).filter((x) => NUMERIC.has(x.f.type) || x.f.type === 'bool'), ...derivedFields(exp)];
  const head = `| Metric | ${exp.conditions.map((c, i) => `${LETTERS[i]} mean ± SD (n)`).join(' | ')} |${k > 1 ? ' Δ B−A | Cohen d |' : ''}`;
  const sep = `|---|${exp.conditions.map(() => '---').join('|')}|${k > 1 ? '---|---|' : ''}`;
  const rows = metrics.map((fd) => {
    const { groups } = metricSeries(exp, fd);
    const isT = fd.f.type === 'duration' || fd.f.type === 'time';
    const f = (v) => v == null ? '–' : fd.f.type === 'bool' ? `${Math.round(v * 100)}% yes` : fd.f.type === 'duration' ? fmtDur(v) : fd.f.type === 'time' ? minToTime(v) : round(v, 1);
    const sdf = (v) => v == null || fd.f.type === 'bool' ? '' : isT ? ` ± ${fmtDur(v)}` : ` ± ${round(v, 1)}`;
    const cells = groups.map((g) => g.n ? `${f(g.mean)}${sdf(g.sd)} (${g.n})` : '–');
    let extra = '';
    if (k > 1) {
      const a = groups[0], b = groups[1];
      const diff = a.n && b.n ? b.mean - a.mean : null;
      const d = fd.f.type === 'bool' ? null : cohensD(a, b);
      extra = ` ${diff == null ? '–' : fmtDiff(fd, diff)} | ${d == null ? '–' : round(d, 2)} |`;
    }
    return `| ${fd.f.label}${fd.f.unit && fd.f.type !== 'scale' ? ` (${fd.f.unit})` : ''} [${fd.src.short}] | ${cells.join(' | ')} |${extra}`;
  });
  return [head, sep, ...rows].join('\n');
}
function buildMarkdown(exp) {
  const sch = schedule(exp);
  const last = lastDate(exp);
  const rows = exportRows(exp);
  const prim = exp.primary && findField(exp, exp.primary);
  const condTxt = (c) => c == null ? 'every night' : `${LETTERS[c]} (${exp.conditions[c]?.label}) nights only`;
  const schemeTxt = exp.scheme === 'blocks' ? `Blocks of ${exp.blockLen} night(s) per condition (${sch.slice(0, Math.min(sch.length, exp.blockLen * exp.conditions.length * 2)).map((s) => LETTERS[s.cond] ?? '?').join('')}…)` : SCHEMES[exp.scheme].name + (exp.scheme === 'balanced' ? ` (random order within each block of ${exp.conditions.length} nights)` : '');
  const overrides = sch.filter((s) => s.overridden).length;
  const allF = [...activeFields(exp), ...derivedFields(exp)];
  const dict = allF.map((fd) => {
    const f = fd.f;
    const unit = f.type === 'duration' ? 'minutes' : f.type === 'time' ? 'HH:MM (24h, local)' : f.type === 'scale' ? `${f.min}–${f.max} scale${f.labels ? ` (${f.labels.map((l, i) => `${f.min + i} = ${l}`).join(', ')})` : f.ends ? ` (${f.min} = ${f.ends[0]}, ${f.max} = ${f.ends[1]})` : ''}` : f.type === 'bool' ? 'yes/no' : f.type === 'choice' ? f.options.join(' / ') : f.unit || (f.type === 'text' ? 'text' : 'count');
    const when = fd.compute ? 'calculated' : fieldWhen(fd) === 'evening' ? 'evening before' : 'next morning';
    const extra = [f.hint, f.cond != null ? condTxt(f.cond) : '', fd.src.id === 'custom' && f.showIf ? 'conditional' : ''].filter(Boolean).join('; ');
    return `| ${colName(fd)} | ${f.label}${extra ? ` (${extra})` : ''} | ${unit} | ${fd.src.name} | ${when} | ${f.better ? (f.better === 'up' ? 'higher' : 'lower') : '–'} |`;
  });
  for (const c of exp.checklist || []) dict.push(`| check_${slugify(c.text) || c.id} | Pre-bed checklist: ${c.text} | yes/no | Checklist | evening before | – |`);
  for (const src of DEVICE_SOURCES) if (exp.sources[src.id]) dict.push(`| captured_${src.id} | ${src.device} data was captured that night | yes/no | Capture log | next morning | – |`);
  const enabledSources = SOURCES.filter((s) => exp.sources[s.id]).map((s) => s.name).concat((exp.custom || []).length ? ['Custom metrics'] : []);
  const notes = exportOpts.notes ? rows.filter(({ e }) => e?.v?.notes?.trim()).map(({ s, e }) => `- **${s.date}** (night ${s.i + 1}, ${s.cond == null ? '?' : LETTERS[s.cond] + ' ' + exp.conditions[s.cond].label}): ${e.v.notes.trim().replace(/\n+/g, ' ')}`) : [];

  return `# Sleep experiment: ${exp.name}

_Exported ${new Date().toLocaleString()} from Sleep A/B Logger._

## Analysis request
You are an expert in sleep science, HRV and n-of-1 (single-subject) experiments. Analyse my personal sleep experiment below.

**Files I may attach alongside this text**
${exp.sources.h10 ? `- **Polar H10** recordings from ${H10_APPS[S.prefs.h10App].full}${H10_APPS[S.prefs.h10App].rr ? '' : ' — heart rate only, no RR intervals, so HRV must come from the typed values or Apple Watch'}.` + ': RR intervals and/or heart rate (CSV/TXT). Compute nightly HRV (RMSSD, ln RMSSD, SDNN), resting HR and HR dips yourself from the raw RR data where possible; prefer that over the hand-typed values in the table, but use them to cross-check. Flag artefacts (strap contact loss, ectopic beats).\n' : ''}${exp.sources.apple ? `- **Apple Health export** (${S.prefs.appleApp === 'healthsave' ? 'HealthSave CSV export covering the whole period' : '`export.zip` → `export.xml`'}). Relevant types: \`HKCategoryTypeIdentifierSleepAnalysis\` (InBed, AsleepCore, AsleepDeep, AsleepREM, Awake), \`HKQuantityTypeIdentifierHeartRateVariabilitySDNN\`, \`HKQuantityTypeIdentifierRestingHeartRate\`, \`HKQuantityTypeIdentifierRespiratoryRate\`, \`HKQuantityTypeIdentifierAppleSleepingWristTemperature\`, \`HKQuantityTypeIdentifierOxygenSaturation\`, \`HKQuantityTypeIdentifierHeartRate\`. Only use records between ${sch[0]?.date || exp.start} and ${addDays(last, 1)}.\n` : ''}${exp.sources.video ? '- **Time-lapse videos** of the night (or frames from them), named by date. Note mouth opening, sleep position changes, restlessness and disturbances with approximate times, and relate them to the condition and the HR/HRV data.\n' : ''}- If no files are attached, analyse the table alone.

**How to match data to nights:** each row is one night, named by the **evening I went to bed** (\`date_bed\`). The sleep itself and morning readings fall on \`date_wake\` (the next calendar day). Assign any sleep/HRV/video record that starts between 18:00 on \`date_bed\` and 12:00 on \`date_wake\` to that night. Evening fields describe the day *before* the night. \`captured_*\` columns say which device files should exist for each night.

**Please do this**
1. Check data quality: missing nights, outliers, adherence, checklist failures, and whether my typed values agree with the device files.
2. Compare conditions on every outcome${prim ? `, focusing on the primary outcome **${prim.f.label}**` : ''}: means, medians, mean difference with 95% CI (bootstrap or t), and standardised effect size. ${exp.scheme === 'balanced' || exp.scheme === 'blocks' ? 'Use the block structure of the design (compare within blocks / paired) where it helps.' : ''}
3. Look for confounders (bedtime vs target, caffeine, alcohol, workouts, meals, congestion, room temperature, stress, weekday/weekend) and time trends or carry-over from the previous night; adjust (e.g. regression with condition + covariates + night index) if the data allow.
4. Be honest about power: with this few nights, say what effect sizes are detectable and how many more nights would be needed.
5. Give a clear verdict per condition (likely helps / likely no effect / inconclusive), the 3 most useful charts, and concrete next steps for the next experiment.

## Design
- **Hypothesis / goal:** ${exp.goal || '_not stated_'}
- **Period:** ${sch[0]?.date || exp.start} → ${last} (${exp.nights} nights planned, ${rows.filter((r) => hasData(r.e)).length} logged${(exp.skips || []).length ? `; skipped dates: ${exp.skips.join(', ')}` : ''})
- **Conditions:**
${exp.conditions.map((c, i) => `  - **${LETTERS[i]} — ${c.label}**${c.desc ? `: ${c.desc}` : ''}`).join('\n')}
- **Assignment:** ${schemeTxt}${overrides ? `; ${overrides} night(s) were manually changed from the plan` : ''}
- **Target lights out:** ${exp.targetBedtime || '_none_'}
- **Primary outcome:** ${prim ? `${prim.f.label} (${prim.src.name})` : '_not set_'}
- **Data sources:** ${enabledSources.join(', ')}
${(exp.checklist || []).length ? `- **Pre-bed checklist:** ${exp.checklist.map((c) => c.text).join('; ')}\n` : ''}- **Adherence** column: did I actually follow the night's condition (Yes / Partly / No)?

## Metric dictionary
| Column | Meaning | Unit / scale | Source | Logged | Better |
|---|---|---|---|---|---|
${dict.join('\n')}

## Data files
${filesSection(exp)}

## Nightly log (CSV)
\`\`\`csv
${buildCSV(exp)}
\`\`\`
${notes.length ? `\n## Nightly notes\n${notes.join('\n')}\n` : ''}
## Quick summary by condition (from the app, descriptive only)
${summaryTable(exp)}
`;
}
function buildJSON(exp) {
  return JSON.stringify({
    app: 'Sleep A/B Logger', format: 2, exported: nowISO(),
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
  catch { const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('Copied to clipboard'); }
}

/* =========================================================================
   Sheets
   ========================================================================= */
const sheetStack = [];
function openSheet({ title, sub = '', left = '', right = '', body, onClose, instant }) {
  const wrap = document.createElement('div'); wrap.className = 'sheet-wrap' + (instant ? ' open instant' : '');
  wrap.innerHTML = `<div class="sheet-backdrop"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <header class="sheet-head"><div class="left">${left}</div><div class="title">${esc(title)}${sub ? `<small>${sub}</small>` : ''}</div><div class="right">${right || `<button class="link" data-action="close-sheet">Done</button>`}</div></header>
    <div class="sheet-body">${body}</div></section>`;
  $('#sheets').appendChild(wrap);
  sheetStack.push({ wrap, onClose });
  document.body.style.overflow = 'hidden';
  if (!instant) requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('open')));
  else requestAnimationFrame(() => wrap.classList.remove('instant'));
  wrap.querySelector('.sheet-backdrop').addEventListener('click', () => closeSheet());
  attachDrag(wrap);
  return wrap;
}
function closeSheet(silent) {
  const rec = sheetStack.pop(); if (!rec) return;
  if (silent) rec.wrap.remove();
  else { rec.wrap.classList.remove('open'); setTimeout(() => rec.wrap.remove(), 420); }
  if (!sheetStack.length) document.body.style.overflow = '';
  if (!silent && rec.onClose) rec.onClose();
  clearTimeout(saveTimer); writeLocal();
  if (!silent) render();
}
function attachDrag(wrap) {
  const head = wrap.querySelector('.sheet-head'); const sheet = wrap.querySelector('.sheet');
  let y0 = null, dy = 0;
  head.addEventListener('touchstart', (e) => { if (e.target.closest('button')) return; y0 = e.touches[0].clientY; dy = 0; wrap.classList.add('dragging'); }, { passive: true });
  head.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sheet.style.transform = `translateY(${dy}px)`; }, { passive: true });
  head.addEventListener('touchend', () => { if (y0 == null) return; wrap.classList.remove('dragging'); sheet.style.transform = ''; y0 = null; if (dy > 110) closeSheet(); });
}

/* ---------- night entry editor ---------- */
let editing = null; // {expId, date}
function groupBlock(src, sub, inner, extraRight = '') {
  return `<div class="group-title"><span class="src-ico">${icon(src.icon)}</span><div class="grow"><h3>${esc(src.name)}</h3>${sub ? `<div class="faint">${sub}</div>` : ''}</div>${extraRight}</div><div class="card">${inner}</div>`;
}
function prevEveningNight(exp, date) {
  return schedule(exp).filter((x) => x.date < date).reverse().find((x) => Object.keys(peekEntry(exp, x.date)?.v || {}).some((k) => /^(evening|room)\./.test(k)));
}
/* reopen = rebuild the open night sheet in place (keeps scroll) */
function reopenNight(date, focus) {
  const sb = $('.sheet-wrap:last-child .sheet-body'); const top = sb ? sb.scrollTop : 0;
  closeSheet(true); openNight(date, focus, true);
  if (!focus) { const nb = $('.sheet-wrap:last-child .sheet-body'); if (nb) nb.scrollTop = top; }
}
function openNight(date, focus, instant) {
  const exp = activeExp(); if (!exp) return;
  const s = nightOf(exp, date); if (!s) return;
  editing = { expId: exp.id, date };
  const v = peekEntry(exp, date)?.v || {};
  const cond = s.cond;
  const fieldsFor = (srcId, when) => activeFields(exp, when, cond).filter((x) => x.src.id === srcId);
  const card = (fs) => fs.map((fd) => fieldHTML(fd, v[fd.key], applies(fd, v, cond))).join('');

  let evening = '';
  if ((exp.checklist || []).length) {
    evening += groupBlock({ name: 'Pre-bed checklist', icon: 'clipboard' }, 'Run through ~10 min before lights out',
      exp.checklist.map((c) => `<button class="check-row ${v[`check.${c.id}`] ? 'on' : ''}" data-action="check" data-key="check.${c.id}"><span class="box">${icon('check')}</span><span>${esc(c.text)}</span></button>`).join(''));
  }
  for (const src of SOURCES.filter((x) => x.when === 'evening' && exp.sources[x.id])) {
    const fs = fieldsFor(src.id, 'evening'); if (!fs.length) continue;
    evening += groupBlock(src, src.id === 'evening' && exp.targetBedtime ? `Target lights out ${esc(exp.targetBedtime)}` : esc(src.blurb), card(fs));
  }
  const customEve = activeFields(exp, 'evening', cond).filter((x) => x.src.id === 'custom');
  if (customEve.length) evening += groupBlock(CUSTOM_SRC, 'Your own metrics', card(customEve));

  let morning = '';
  const devs = DEVICE_SOURCES.filter((d) => exp.sources[d.id]);
  if (devs.length) {
    morning += groupBlock({ name: 'Captured', icon: 'check' }, 'Which recordings exist for this night?',
      `<div class="chips">${devs.map((d) => `<button class="tchip ${v[`cap.${d.id}`] ? 'on' : ''}" data-action="cap" data-key="cap.${d.id}">${icon(d.icon)} ${esc(d.device)}</button>`).join('')}</div>
      ${devs.some((d) => d.id !== 'apple') ? `<button class="fname" data-action="copy-fname" data-name="${esc(fileBase(exp, s))}">Name files <code>${esc(fileBase(exp, s))}_${devs.find((d) => d.id !== 'apple').id}…</code> ${icon('copy', 'i sm')}</button>` : ''}`);
  }
  for (const src of SOURCES.filter((x) => x.when === 'morning' && exp.sources[x.id])) {
    const fs = fieldsFor(src.id, 'morning'); if (!fs.length) continue;
    const right = src.id === 'subjective' && fs.some((x) => x.key === 'subjective.wake') ? `<span class="chip tib" id="tib-live">${tibLabel(v)}</span>` : '';
    morning += groupBlock(src, esc(src.blurb), card(fs), right);
  }
  const customMorn = activeFields(exp, 'morning', cond).filter((x) => x.src.id === 'custom');
  if (customMorn.length) morning += groupBlock(CUSTOM_SRC, cond != null && customMorn.some((x) => x.f.cond != null) ? `Includes ${esc(exp.conditions[cond].label)}-only questions` : 'Your own metrics', card(customMorn));

  const condSeg = `<div class="seg">${exp.conditions.map((c, i) => `<button class="c${i} ${cond === i ? 'on' : ''}" data-action="set-cond" data-date="${date}" data-c="${i}">${LETTERS[i]} · ${esc(c.label)}</button>`).join('')}</div>`;
  const adh = ['Yes', 'Partly', 'No'];
  const body = `
    <div class="card" style="margin-top:12px">
      <div class="field" style="padding-top:0"><div class="field-head"><span class="lbl">Condition</span>${s.overridden ? `<button class="hint link" style="font-size:12px" data-action="reset-cond" data-date="${date}">Reset to plan (${LETTERS[s.planned]})</button>` : `<span class="hint">${exp.scheme === 'manual' ? 'pick one' : 'planned'}</span>`}</div>${condSeg}</div>
      <div class="field"><div class="field-head"><span class="lbl">Followed the protocol?</span></div>
        <div class="seg">${adh.map((o) => `<button class="${v.adherence === o ? 'on' : ''}" data-action="choice" data-key="adherence" data-val="${o}">${o}</button>`).join('')}</div></div>
    </div>
    ${evening ? `<div class="part-title" id="sec-evening"><div><b>${icon('moon')} Evening</b><span class="faint">${esc(fmtDate(date, { weekday: 'long', day: 'numeric', month: 'short' }))}</span></div>${prevEveningNight(exp, date) ? `<button class="btn sm" data-action="fill-prev" data-date="${date}">${icon('history')} Same as last night</button>` : ''}</div>${evening}` : ''}
    <div class="part-title" id="sec-morning"><div><b>${icon('sunrise')} Morning</b><span class="faint">${esc(fmtDate(addDays(date, 1), { weekday: 'long', day: 'numeric', month: 'short' }))}</span></div></div>
    ${morning}
    ${groupBlock({ name: 'Notes', icon: 'note' }, 'AI-readable — anything special or changed?', `<textarea class="input" data-key="notes" placeholder="e.g. woke hot at 04:30, late kickboxing, tape edge lifted, strap lost contact…">${esc(v.notes || '')}</textarea>`)}
    <div class="stack" style="margin-top:18px">
      ${hasData({ v }) ? `<button class="btn ghost danger block" data-action="clear-night" data-date="${date}">${icon('trash')} Delete this night's log</button>` : `<button class="btn ghost block" data-action="skip-night" data-date="${date}">${icon('skip')} Skip this night (shift the rest)</button>`}
    </div>`;
  const wrap = openSheet({
    title: `Night ${s.i + 1} · ${fmtDate(date, { weekday: 'short', day: 'numeric', month: 'short' })}`,
    sub: `<span id="night-progress"></span>`,
    body, instant,
    onClose: () => { editing = null; },
  });
  updateNightProgress();
  if (focus) setTimeout(() => { const el = wrap.querySelector(`#sec-${focus}`); el && wrap.querySelector('.sheet-body').scrollTo({ top: el.offsetTop - 8, behavior: instant ? 'auto' : 'smooth' }); }, instant ? 0 : 380);
}
const tibLabel = (v) => { const t = inBedMinutes(v['evening.bedtime'], v['subjective.wake']); return t ? `In bed ${fmtDur(t)}` : 'In bed –'; };
function updateNightProgress() {
  if (!editing) return; const exp = activeExp();
  const a = completeness(exp, editing.date, 'evening'), b = completeness(exp, editing.date, 'morning'), c = checklistState(exp, editing.date);
  const el = $('#night-progress'); if (el) el.textContent = `${a.done + b.done + c.done} of ${a.total + b.total + c.total} done · saves automatically`;
}
function refreshConditional() {
  if (!editing) return; const exp = activeExp(); const v = peekEntry(exp, editing.date)?.v || {}; const cond = condOn(exp, editing.date);
  for (const el of $$('[data-fw]')) {
    const fd = findField(exp, el.dataset.fw); if (!fd || !fd.f.showIf) continue;
    el.classList.toggle('is-hidden', !applies(fd, v, cond));
  }
  const t = $('#tib-live'); if (t) t.textContent = tibLabel(v);
}
function setVal(key, val) {
  if (!editing) return;
  const exp = S.experiments.find((x) => x.id === editing.expId); const e = entryOf(exp, editing.date);
  if (val === null || val === undefined || val === '') delete e.v[key]; else e.v[key] = val;
  e.updated = nowISO();
  save(); updateNightProgress(); refreshConditional();
}

function fieldHTML(fd, val, visible = true) {
  const { key, f } = fd; const id = `f-${key.replace('.', '-')}`;
  const unit = f.unit ? `<span class="unit">${esc(f.unit)}</span>` : '';
  const hint = f.hint ? `<span class="hint">${esc(f.hint)}</span>` : '';
  const wrapAttr = `data-fw="${key}"`;
  const hidden = visible ? '' : ' is-hidden';
  switch (f.type) {
    case 'scale': {
      const n = f.max - f.min + 1;
      const opts = Array.from({ length: n }, (_, i) => f.min + i);
      return `<div class="field${hidden}" ${wrapAttr}><div class="field-head"><span class="lbl">${esc(f.label)}</span>${hint}</div>
        <div class="scale ${f.labels ? 'labeled' : ''}" style="--n:${n}">${opts.map((x, i) => `<button data-action="scale" data-key="${key}" data-val="${x}" class="${val === x ? 'on' : val != null && x < val && !f.labels ? 'in' : ''}" aria-label="${x}${f.labels ? ' ' + esc(f.labels[i]) : ''}">${x}${f.labels ? `<small>${esc(f.labels[i])}</small>` : ''}</button>`).join('')}</div>
        ${f.ends && !f.labels ? `<div class="scale-ends"><span>${esc(f.ends[0])}</span><span>${esc(f.ends[1])}</span></div>` : ''}</div>`;
    }
    case 'int': case 'dec':
      if (f.stepper) return `<div class="field inline${hidden}" ${wrapAttr}><div class="field-head"><span class="lbl">${esc(f.label)}</span>${f.unit ? `<span class="hint">${esc(f.unit)}</span>` : ''}</div>
        <div class="stepper"><button data-action="step" data-key="${key}" data-d="-1" aria-label="Less">−</button><output class="${val == null ? 'empty' : ''}">${val == null ? '–' : val}</output><button data-action="step" data-key="${key}" data-d="1" data-max="${f.max || 99}" aria-label="More">+</button></div></div>`;
      return `<div class="field inline${hidden}" ${wrapAttr}><div class="field-head"><label for="${id}">${esc(f.label)}</label>${hint}</div>
        <div class="input-wrap"><input id="${id}" class="input num short" inputmode="${f.type === 'int' && !f.signed ? 'numeric' : 'decimal'}" data-key="${key}" data-type="${f.type}" value="${val ?? ''}" placeholder="–" autocomplete="off" enterkeyhint="next"/>${unit}</div></div>`;
    case 'duration': {
      const h = val != null ? Math.floor(val / 60) : '', m = val != null ? val % 60 : '';
      return `<div class="field inline${hidden}" ${wrapAttr}><div class="field-head"><span class="lbl">${esc(f.label)}</span></div>
        <div class="dur"><div class="input-wrap"><input class="input num" inputmode="numeric" data-key="${key}" data-type="dur-h" value="${h}" placeholder="–" aria-label="${esc(f.label)} hours"/><span class="unit">h</span></div>
        <div class="input-wrap"><input class="input num" inputmode="numeric" data-key="${key}" data-type="dur-m" value="${m}" placeholder="–" aria-label="${esc(f.label)} minutes"/><span class="unit">min</span></div></div></div>`;
    }
    case 'time':
      return `<div class="field inline${hidden}" ${wrapAttr}><div class="field-head"><label for="${id}">${esc(f.label)}</label>${hint}</div>
        <input id="${id}" type="time" class="input short" data-key="${key}" data-type="time" value="${esc(val || '')}"/></div>`;
    case 'bool':
      return `<div class="field inline${hidden}" ${wrapAttr}><div class="field-head"><span class="lbl">${esc(f.label)}</span>${hint}</div>
        <div class="seg yn">${['No', 'Yes'].map((o) => `<button class="${(val === true && o === 'Yes') || (val === false && o === 'No') ? 'on' : ''}" data-action="yn" data-key="${key}" data-val="${o}">${o}</button>`).join('')}</div></div>`;
    case 'choice':
      return `<div class="field${hidden}" ${wrapAttr}><div class="field-head"><span class="lbl">${esc(f.label)}</span>${hint}</div>
        <div class="seg">${f.options.map((o) => `<button class="${val === o ? 'on' : ''}" data-action="choice" data-key="${key}" data-val="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;
    default:
      return `<div class="field${hidden}" ${wrapAttr}><div class="field-head"><label for="${id}">${esc(f.label)}</label>${hint}</div>
        <input id="${id}" class="input" data-key="${key}" data-type="text" value="${esc(val || '')}" placeholder="${esc(f.placeholder || 'Optional')}" autocomplete="off"/></div>`;
  }
}

/* ---------- experiments sheet ---------- */
function experimentsBody() {
  const { tonight } = nightRefs(); const cur = activeExp();
  return `
    <p class="section-title" style="margin-top:14px">Experiments</p>
    <div class="list">${S.experiments.map((e) => {
      const sch = schedule(e); const first = sch[0]?.date || e.start, last = lastDate(e);
      const n = sch.find((x) => x.date === tonight);
      const status = tonight < first ? 'Upcoming' : tonight > last ? 'Finished' : n ? `Night ${n.i + 1} of ${e.nights}` : 'Running';
      const on = e.id === cur?.id;
      return `<div class="list-row">
        <button class="grow row" style="text-align:left" data-action="activate" data-id="${e.id}">
          <span class="badge ${on ? 'c0' : 'none'}">${on ? icon('check') : ''}</span>
          <span class="grow"><div class="t">${esc(e.name)}</div><div class="s">${esc(fmtDate(first))} · ${e.nights} nights · ${status}</div></span>
        </button>
        <button class="btn sm" data-action="edit-exp" data-id="${e.id}">Edit</button>
      </div>`;
    }).join('')}</div>
    <button class="btn block" data-action="pick-template">${icon('plus')} New experiment</button>

    <p class="section-title">Cloud sync</p>
    <div class="card">
      ${S.sync?.key ? `
        <div class="row between"><div class="row" style="gap:10px"><span class="sync-dot ${syncState}"></span><b id="sync-status">${esc(syncLabel())}</b></div><button class="btn sm" data-action="sync-now">${icon('refresh')} Sync</button></div>
        <p class="muted small" style="margin:12px 0 6px">Your private sync code — enter it on another device (or in Safari vs. the home-screen app) to share the same data. Anyone with the code can read the data.</p>
        <div class="code-box"><code>${esc(S.sync.key)}</code><button class="btn sm" data-action="copy-code">${icon('copy')} Copy</button></div>
        <button class="btn sm ghost danger" style="margin-top:10px" data-action="sync-off">Turn off on this device</button>`
      : `
        <p class="muted small" style="margin:0 0 12px">Mirror your data to the cloud (Cloudflare, free) under a private code. Protects against data loss and lets you use several devices.</p>
        <div class="btn-grid"><button class="btn primary" data-action="sync-on">${icon('cloud')} Turn on</button><button class="btn" data-action="link-device">Enter code</button></div>`}
    </div>

    <p class="section-title">Backup</p>
    <div class="card">
      <p class="muted small" style="margin:0 0 12px">A JSON file with every experiment and night.</p>
      <div class="btn-grid"><button class="btn" data-action="backup">${icon('download')} Back up</button><button class="btn" data-action="import">${icon('upload')} Restore</button></div>
    </div>
    <p class="faint small" style="text-align:center;margin-top:24px">Sleep A/B Logger · works offline · no account, no tracking</p>`;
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
  draft = migrate(JSON.parse(JSON.stringify(exp))); draftIsNew = isNew;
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
  const primOpts = [...activeFields(d, 'morning').filter((x) => NUMERIC.has(x.f.type) || x.f.type === 'bool'), ...derivedFields(d)];
  const preview = schedule(d).slice(0, 28);
  const hasEntries = !draftIsNew && Object.values(S.entries[d.id] || {}).some(hasData);
  const ctypes = [['dec', 'Number'], ['scale', 'Rating'], ['bool', 'Yes/No'], ['choice', 'Choice'], ['time', 'Time'], ['text', 'Text']];
  return `
  <div class="card" style="margin-top:12px">
    <div class="field" style="padding-top:0"><div class="field-head"><label for="x-name">Name</label></div><input id="x-name" class="input" data-x="name" value="${esc(d.name)}" placeholder="e.g. Mouth tape"/></div>
    <div class="field"><div class="field-head"><label for="x-goal">Hypothesis</label><span class="hint">goes into the AI export</span></div><textarea id="x-goal" class="input" data-x="goal" rows="2" placeholder="e.g. Mouth taping raises my HRV and reduces dry mouth.">${esc(d.goal)}</textarea></div>
  </div>

  <p class="section-title">Testing period</p>
  <div class="card">
    <div class="field inline" style="padding-top:0"><div class="field-head"><label for="x-start">First night</label></div><input id="x-start" type="date" class="input short" style="width:160px" data-x="start" value="${d.start}"/></div>
    <div class="field inline"><div class="field-head"><span class="lbl">Length</span><span class="hint">ends ${esc(fmtDate(lastDate(d)))}</span></div>
      <div class="stepper"><button data-action="x-nights" data-d="-1">−</button><output>${d.nights}</output><button data-action="x-nights" data-d="1">+</button></div></div>
    <div class="filters" style="margin:4px 0 0">${[8, 14, 21, 28, 42, 56].map((n) => `<button class="${d.nights === n ? 'on' : ''}" data-action="x-nights-set" data-n="${n}">${n % 7 === 0 ? `${n / 7} weeks` : `${n} nights`}</button>`).join('')}</div>
    <div class="field inline"><div class="field-head"><label for="x-target">Target lights out</label><span class="hint">optional</span></div>
      <div class="row" style="gap:6px"><input id="x-target" type="time" class="input short" style="width:120px" data-x="target" value="${esc(d.targetBedtime || '')}"/>${d.targetBedtime ? `<button class="icon-btn" data-action="x-target-clear" aria-label="Clear">${icon('x')}</button>` : ''}</div></div>
    ${d.skips.length ? `<p class="small faint" style="margin:8px 0 0">Skipped: ${d.skips.map((x) => esc(fmtDate(x))).join(', ')} · <button class="link small" data-action="x-unskip-all">Undo skips</button></p>` : ''}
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
    ${hasEntries ? `<p class="small" style="color:var(--warn);margin:10px 2px 0">This experiment already has data — changing the schedule changes which condition past nights belong to.</p>` : ''}
  </div>

  <p class="section-title">Pre-bed checklist</p>
  <div class="card">
    ${d.checklist.map((c, i) => `<div class="row" style="margin-bottom:8px"><input class="input grow" data-x="check" data-i="${i}" value="${esc(c.text)}" placeholder="Checklist item"/><button class="icon-btn" data-action="x-del-check" data-i="${i}" aria-label="Remove">${icon('x')}</button></div>`).join('')}
    <button class="btn sm ghost" data-action="x-add-check">${icon('plus')} Add item</button>
  </div>

  <p class="section-title">Ratings</p>
  <div class="card">
    <div class="field inline" style="padding:0"><div class="field-head"><span class="lbl">Quality & alertness scale</span></div>
      <div class="seg" style="width:150px">${[5, 10].map((m) => `<button class="${d.scaleMax === m ? 'on' : ''}" data-action="x-scale" data-v="${m}">1–${m}</button>`).join('')}</div></div>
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
      <div class="row" style="margin-bottom:8px"><input class="input grow" data-x="c-label" data-i="${i}" value="${esc(c.label)}" placeholder="Name, e.g. Tape integrity"/><button class="icon-btn" data-action="x-del-custom" data-i="${i}" aria-label="Remove">${icon('x')}</button></div>
      <div class="seg wrap">${ctypes.map(([t, l]) => `<button class="${c.type === t ? 'on' : ''}" data-action="x-c-type" data-i="${i}" data-v="${t}">${l}</button>`).join('')}</div>
      ${c.type === 'choice' ? `<input class="input" style="margin-top:8px" data-x="c-options" data-i="${i}" value="${esc((c.options || []).join(', '))}" placeholder="Options, comma separated: Sealed, Loosened, Came off"/>` : ''}
      <div class="row" style="gap:8px;margin-top:8px">
        <div class="seg grow">${[['evening', 'Evening'], ['morning', 'Morning']].map(([t, l]) => `<button class="${c.when === t ? 'on' : ''}" data-action="x-c-when" data-i="${i}" data-v="${t}">${l}</button>`).join('')}</div>
        ${c.type === 'dec' ? `<input class="input" style="width:90px" data-x="c-unit" data-i="${i}" value="${esc(c.unit || '')}" placeholder="unit"/>` : ''}
      </div>
      <div class="seg" style="margin-top:8px"><button class="${c.cond == null ? 'on' : ''}" data-action="x-c-cond" data-i="${i}" data-v="">Every night</button>${d.conditions.map((cc, j) => `<button class="${c.cond === j ? 'on' : ''}" data-action="x-c-cond" data-i="${i}" data-v="${j}">${LETTERS[j]} only</button>`).join('')}</div>
      ${c.showIf ? `<p class="faint small" style="margin:6px 2px 0">Only asked when “${esc((d.custom.find((x) => x.id === c.showIf.id) || {}).label || '?')}” = ${esc(c.showIf.val)}</p>` : ''}
    </div>`).join('')}
    <button class="btn sm ghost" data-action="x-add-custom">${icon('plus')} Add metric</button>
  </div>

  <p class="section-title">Primary outcome</p>
  <div class="card">
    <p class="muted small" style="margin:0 0 10px">The one metric you care most about. Shown first in Insights and highlighted for the AI.</p>
    <select class="input" data-x="primary">${primOpts.map((x) => `<option value="${x.key}" ${d.primary === x.key ? 'selected' : ''}>${esc(x.src.short)} · ${esc(x.f.label)}</option>`).join('')}</select>
  </div>

  ${!draftIsNew ? `<p class="section-title">Danger zone</p><button class="btn ghost danger block" data-action="del-exp">${icon('trash')} Delete experiment</button>` : ''}`;
}

/* =========================================================================
   Events
   ========================================================================= */
document.addEventListener('click', async (ev) => {
  const t = ev.target.closest('[data-tab],[data-action]'); if (!t) return;
  if (t.dataset.tab) { tab = t.dataset.tab; render(); window.scrollTo({ top: 0 }); return; }
  const a = t.dataset.action; const exp = activeExp();
  const cur = (key) => entryOf(exp, editing.date).v[key];
  switch (a) {
    case 'experiments': openExperiments(); break;
    case 'close-sheet': closeSheet(); break;
    case 'open-night': openNight(t.dataset.date, t.dataset.focus); break;
    case 'filter': nightFilter = t.dataset.f; render(); break;
    case 'set-cond': {
      const c = Number(t.dataset.c); const date = t.dataset.date; const s = nightOf(exp, date);
      if (s && s.planned === c) delete exp.overrides[date]; else exp.overrides[date] = c;
      touch(exp); save();
      if (editing) reopenNight(date); else render();
      break;
    }
    case 'reset-cond': delete exp.overrides[t.dataset.date]; touch(exp); save(); reopenNight(t.dataset.date); break;
    case 'scale': {
      if (!editing) break;
      const key = t.dataset.key; const v = Number(t.dataset.val);
      const nv = cur(key) === v ? null : v; setVal(key, nv);
      const host = t.parentElement; const labeled = host.classList.contains('labeled');
      $$('button', host).forEach((b) => { const x = Number(b.dataset.val); b.className = nv === x ? 'on' : nv != null && x < nv && !labeled ? 'in' : ''; });
      break;
    }
    case 'step': {
      if (!editing) break;
      const key = t.dataset.key; const c0 = cur(key); const d = Number(t.dataset.d);
      const max = Number(t.parentElement.querySelector('[data-max]')?.dataset.max || 99);
      const nv = c0 == null ? (d > 0 ? 1 : 0) : clamp(c0 + d, 0, max);
      setVal(key, nv);
      const out = t.parentElement.querySelector('output'); out.textContent = nv; out.classList.remove('empty');
      break;
    }
    case 'choice': case 'yn': {
      if (!editing) break;
      const key = t.dataset.key; let v = t.dataset.val;
      if (a === 'yn') v = v === 'Yes';
      const nv = cur(key) === v ? null : v; setVal(key, nv);
      $$('button', t.parentElement).forEach((b) => b.classList.toggle('on', b === t && nv != null));
      break;
    }
    case 'check': case 'cap': {
      if (!editing) break;
      const nv = !cur(t.dataset.key); setVal(t.dataset.key, nv || null); t.classList.toggle('on', nv);
      break;
    }
    case 'fill-prev': {
      const date = t.dataset.date; const prev = prevEveningNight(exp, date);
      if (!prev) break;
      const pv = peekEntry(exp, prev.date).v; const e = entryOf(exp, date); let n = 0;
      for (const [k, v] of Object.entries(pv)) if (/^(evening|room)\./.test(k) && !hasVal(e.v[k])) { e.v[k] = v; n++; }
      e.updated = nowISO(); save();
      reopenNight(date);
      toast(n ? `Copied ${n} values from ${fmtDate(prev.date, { weekday: 'short' })}` : 'Already filled in');
      break;
    }
    case 'clear-night': {
      if (!(await confirmDialog({ title: 'Delete this night’s log?', text: 'Everything logged for this night is removed.' }))) break;
      entriesOf(exp)[t.dataset.date] = { v: {}, updated: nowISO() }; save(true); closeSheet(); toast('Night deleted');
      break;
    }
    case 'skip-night': {
      const date = t.dataset.date;
      if (!(await confirmDialog({ title: `Skip ${fmtDate(date)}?`, text: 'This night and every later night move one day later. You can undo it in Edit experiment.', ok: 'Skip night', danger: false }))) break;
      exp.skips = [...new Set([...(exp.skips || []), date])].sort(); delete exp.overrides[date]; touch(exp); save(true); closeSheet(); toast('Night skipped — schedule shifted');
      break;
    }
    case 'unskip': exp.skips = (exp.skips || []).filter((x) => x !== t.dataset.date); touch(exp); save(true); render(); break;
    case 'add-night': exp.nights += 1; touch(exp); save(true); render(); toast(`Added night ${exp.nights} · ${fmtDate(lastDate(exp))}`); break;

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
      Object.assign(copy, { id: uid(), name: `${src.name} (2)`, start: todayISO(), overrides: {}, skips: [], seed: Math.floor(Math.random() * 2 ** 31), created: nowISO() });
      closeSheet(true); openExpEditor(copy, true); break;
    }
    case 'save-exp': {
      if (!draft.name.trim()) { toast('Give it a name', 'x'); return; }
      if (draft.conditions.some((c) => !c.label.trim())) { toast('Name every condition', 'x'); return; }
      draft.checklist = draft.checklist.filter((c) => c.text.trim());
      draft.custom = draft.custom.filter((c) => c.label.trim());
      touch(draft);
      const i = S.experiments.findIndex((e) => e.id === draft.id);
      if (i >= 0) S.experiments[i] = draft; else S.experiments.unshift(draft);
      S.activeId = draft.id; const wasNew = draftIsNew; save(true);
      draft = null; while (sheetStack.length) closeSheet(true);
      tab = 'today'; render(); toast(wasNew ? 'Experiment created' : 'Saved');
      break;
    }
    case 'del-exp': {
      if (!(await confirmDialog({ title: `Delete “${draft.name}”?`, text: 'The experiment and all its nights are removed (also from synced devices).' }))) return;
      S.experiments = S.experiments.filter((e) => e.id !== draft.id); delete S.entries[draft.id]; S.deleted[draft.id] = nowISO();
      if (S.activeId === draft.id) S.activeId = S.experiments[0]?.id || null;
      save(true); draft = null; while (sheetStack.length) closeSheet(true); render(); toast('Deleted'); break;
    }
    case 'x-nights': draft.nights = clamp(draft.nights + Number(t.dataset.d), 2, 365); rerenderExpForm(); break;
    case 'x-nights-set': draft.nights = Number(t.dataset.n); rerenderExpForm(); break;
    case 'x-block': draft.blockLen = clamp(draft.blockLen + Number(t.dataset.d), 1, 60); rerenderExpForm(); break;
    case 'x-scheme': draft.scheme = t.dataset.v; rerenderExpForm(); break;
    case 'x-scale': draft.scaleMax = Number(t.dataset.v); rerenderExpForm(); break;
    case 'x-target-clear': draft.targetBedtime = ''; fixPrimary(); rerenderExpForm(); break;
    case 'x-unskip-all': draft.skips = []; rerenderExpForm(); break;
    case 'x-reshuffle': draft.seed = Math.floor(Math.random() * 2 ** 31); draft.overrides = {}; rerenderExpForm(); break;
    case 'x-add-cond': if (draft.conditions.length < COND_MAX) draft.conditions.push({ label: '', desc: '' }); rerenderExpForm(); break;
    case 'x-del-cond': {
      const i = Number(t.dataset.i); draft.conditions.splice(i, 1); draft.overrides = {};
      for (const c of draft.custom) if (c.cond === i) c.cond = null; else if (c.cond > i) c.cond--;
      rerenderExpForm(); break;
    }
    case 'x-add-check': draft.checklist.push({ id: uid(), text: '' }); rerenderExpForm(); $$('[data-x="check"]').at(-1)?.focus(); break;
    case 'x-del-check': draft.checklist.splice(Number(t.dataset.i), 1); rerenderExpForm(); break;
    case 'x-add-custom': draft.custom.push({ id: uid(), label: '', type: 'dec', unit: '', when: 'morning', cond: null }); rerenderExpForm(); break;
    case 'x-del-custom': {
      const [gone] = draft.custom.splice(Number(t.dataset.i), 1);
      for (const c of draft.custom) if (c.showIf?.id === gone.id) delete c.showIf;
      fixPrimary(); rerenderExpForm(); break;
    }
    case 'x-c-type': draft.custom[Number(t.dataset.i)].type = t.dataset.v; fixPrimary(); rerenderExpForm(); break;
    case 'x-c-when': draft.custom[Number(t.dataset.i)].when = t.dataset.v; fixPrimary(); rerenderExpForm(); break;
    case 'x-c-cond': draft.custom[Number(t.dataset.i)].cond = t.dataset.v === '' ? null : Number(t.dataset.v); rerenderExpForm(); break;

    /* sync */
    case 'sync-on': S.sync = { key: newSyncCode(), last: null }; save(true); setSyncState('idle'); refreshExperimentsSheet(); await syncNow(true); refreshExperimentsSheet(); break;
    case 'sync-now': await syncNow(true); refreshExperimentsSheet(); break;
    case 'copy-code': await copyText(S.sync.key); break;
    case 'copy-fname': await copyText(t.dataset.name); break;
    case 'copy-fnames': await copyText(fileNameList(exp)); break;
    case 'pref': { S.prefs[t.dataset.k] = t.dataset.v; save(true); const open = $$('.guide details').map((d) => d.open); render(); $$('.guide details').forEach((d, i) => { d.open = !!open[i]; }); break; }
    case 'sync-off':
      if (!(await confirmDialog({ title: 'Turn off sync here?', text: 'Data stays on this device and in the cloud. You can re-link with the same code later.', ok: 'Turn off', danger: false }))) break;
      S.sync = null; setSyncState('off'); save(true); refreshExperimentsSheet(); render(); break;
    case 'link-device': {
      const code = (prompt('Enter the sync code from your other device:') || '').trim();
      if (!code) break;
      if (!/^[A-Za-z0-9_-]{16,64}$/.test(code)) { toast('That code doesn’t look right', 'x'); break; }
      S.sync = { key: code, last: null }; save(true); setSyncState('idle');
      await syncNow(true); refreshExperimentsSheet(); render(); break;
    }

    /* export */
    case 'share': await shareExport(exp); break;
    case 'copy': await copyText(buildMarkdown(exp)); break;
    case 'dl-md': download(`sleep-ab-${slug(exp.name)}-${todayISO()}.md`, buildMarkdown(exp), 'text/markdown'); break;
    case 'dl-csv': download(`sleep-ab-${slug(exp.name)}-${todayISO()}.csv`, buildCSV(exp), 'text/csv'); break;
    case 'dl-json': download(`sleep-ab-${slug(exp.name)}-${todayISO()}.json`, buildJSON(exp), 'application/json'); break;
    case 'backup': download(`sleep-ab-backup-${todayISO()}.json`, JSON.stringify({ app: 'Sleep A/B Logger', backup: 2, experiments: S.experiments, entries: S.entries, deleted: S.deleted, activeId: S.activeId }, null, 2), 'application/json'); toast('Backup saved'); break;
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
  if (t.dataset.type === 'time' && editing) return setVal(t.dataset.key, t.value || null);
});

function onDraftInput(t, isChange) {
  const x = t.dataset.x; const i = Number(t.dataset.i);
  switch (x) {
    case 'name': draft.name = t.value; break;
    case 'goal': draft.goal = t.value; break;
    case 'start': if (t.value) { draft.start = t.value; draft.skips = draft.skips.filter((s) => s >= t.value); if (isChange) rerenderExpForm(); } break;
    case 'target': draft.targetBedtime = t.value || ''; if (isChange) { fixPrimary(); rerenderExpForm(); } break;
    case 'cond-label': draft.conditions[i].label = t.value; break;
    case 'cond-desc': draft.conditions[i].desc = t.value; break;
    case 'check': draft.checklist[i].text = t.value; break;
    case 'c-label': draft.custom[i].label = t.value; if (isChange) rerenderExpForm(); break;
    case 'c-unit': draft.custom[i].unit = t.value; break;
    case 'c-options': draft.custom[i].options = t.value.split(',').map((s) => s.trim()).filter(Boolean); if (isChange) rerenderExpForm(); break;
    case 'source': if (isChange) { draft.sources[t.dataset.s] = t.checked; fixPrimary(); rerenderExpForm(); } break;
    case 'field': if (isChange) { draft.fields[t.dataset.k] = t.checked; fixPrimary(); rerenderExpForm(); } break;
    case 'primary': draft.primary = t.value; break;
  }
}
function fixPrimary() {
  const opts = [...activeFields(draft, 'morning').filter((x) => NUMERIC.has(x.f.type) || x.f.type === 'bool'), ...derivedFields(draft)];
  if (!opts.some((o) => o.key === draft.primary)) draft.primary = opts[0]?.key || null;
}

function importBackup() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
  inp.onchange = async () => {
    const f = inp.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (d.backup && Array.isArray(d.experiments)) {
        for (const e of d.experiments) { const i = S.experiments.findIndex((x) => x.id === e.id); if (i >= 0) S.experiments[i] = migrate(e); else S.experiments.push(migrate(e)); }
        for (const [id, dates] of Object.entries(d.entries || {})) S.entries[id] = { ...(S.entries[id] || {}), ...dates };
        S.activeId = S.activeId || d.activeId || S.experiments[0]?.id;
      } else if (d.experiment && d.entries) {
        const e = migrate(d.experiment); const i = S.experiments.findIndex((x) => x.id === e.id);
        if (i >= 0) S.experiments[i] = e; else S.experiments.push(e);
        S.entries[e.id] = d.entries; S.activeId = e.id;
      } else throw new Error('Unknown file');
      S.experiments.forEach(touch);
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

/* refresh on return from background; sync on open/close */
let lastDay = todayISO();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { clearTimeout(saveTimer); writeLocal(); if (S.sync?.key && syncTimer) syncNow(); return; }
  if (todayISO() !== lastDay) { lastDay = todayISO(); if (!sheetStack.length) render(); }
  if (S.sync?.key) syncNow();
});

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
if (S.sync?.key) syncNow();
