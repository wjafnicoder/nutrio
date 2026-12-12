/* Nutrio PWA. Plain JS, no build step, data kept on this device. */
'use strict';
window.__nutrioV = '2.4.2';
(() => {
const VERSION = '2.4.2';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n0 = v => Math.round(+v || 0), n1 = v => Math.round((+v || 0) * 10) / 10;
const fmt = v => n0(v).toLocaleString('en-US');
const pad = x => String(x).padStart(2, '0');
const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); };
const todayKey = () => keyOf(new Date());
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clone = o => JSON.parse(JSON.stringify(o));
const isKey = k => typeof k === 'string' && /^\d{4}-\d\d-\d\d$/.test(k);

/* ---------- icons ---------- */
const sv = (d, o = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${o}>${d}</svg>`;
const ICON = {
  face: sv('<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 9.5v1M15 9.5v1M12 9.5v3.5h-1M9.5 15.5c1.4 1.2 3.6 1.2 5 0"/>'),
  bksp: sv('<path d="M20 12H8M12.5 7.5 8 12l4.5 4.5"/><path d="M4 7v10"/>'),
  home: sv('<path d="M4 11l8-6.5 8 6.5v8a1.5 1.5 0 01-1.5 1.5H15v-5.5H9v5.5H5.5A1.5 1.5 0 014 19z"/>'),
  bell: sv('<path d="M6 10a6 6 0 0112 0c0 4.6 1.8 6.2 1.8 6.2H4.2S6 14.6 6 10zM10 19.5a2.2 2.2 0 004 0"/>'),
  eye: sv('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'),
  eyeoff: sv('<path d="M3 3l18 18M10.6 6a9.6 9.6 0 011.4-.1c6 0 9.5 6.1 9.5 6.1a16 16 0 01-2.8 3.4M6.6 6.7A15.7 15.7 0 002.5 12s3.5 6.5 9.5 6.5a9 9 0 004.4-1.1M9.9 9.9a3 3 0 004.2 4.2"/>'),
  list: sv('<rect x="4.5" y="3.5" width="15" height="17" rx="3.5"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>'),
  down: sv('<path d="M6 9l6 6 6-6"/>', 'stroke-width="2.6"'),
  user: sv('<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>'),
  star: sv('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>'),
  chart: sv('<path d="M5 20v-6M10 20V8M15 20v-9M20 20V4"/>', 'stroke-width="2.5"'),
  scale: sv('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M8.5 10a5 5 0 017 0l-2.2 2.4"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>', 'stroke-width="2.8"'),
  gear: sv('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>'),
  back: sv('<path d="M15 5l-7 7 7 7"/>', 'stroke-width="2.6"'),
  left: sv('<path d="M15 5l-7 7 7 7"/>', 'stroke-width="2.6"'),
  right: sv('<path d="M9 5l7 7-7 7"/>', 'stroke-width="2.6"'),
  search: sv('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'),
  manual: sv('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
  food: sv('<path d="M7 3v8a2 2 0 002 2v8M7 3v5M10 3v5M17 21V3c-2 1.5-3 4-3 7v4h3"/>'),
  label: sv('<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4"/>'),
  photo: sv('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/>'),
  clock: sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  dl: sv('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  up: sv('<path d="M12 15V4M7 9l5-5 5 5M5 20h14"/>'),
  csv: sv('<path d="M4 5h16v14H4zM4 10h16M10 5v14"/>'),
  check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 'stroke-width="2.8"'),
  shuffle: sv('<path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c1.7 0 2.8-1.1 3.7-2.6M14 9.6C15 8 16 7 17 7h3M17 4l3 3-3 3M17 14l3 3-3 3"/>'),
  share: sv('<path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>'),
  shield: sv('<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>'),
  flame: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c.6 3.4 4.8 5.6 4.8 10.6A4.8 4.8 0 0112 18a4.8 4.8 0 01-4.8-4.9c0-2 .9-3.4 2-4.6.2 1.6.9 2.7 2 3.2-.4-3 .2-6.4.8-9.2zM6 15.5c.3 3.7 2.9 6 6 6s5.7-2.3 6-6c-.9 2.3-3.2 4-6 4s-5.1-1.7-6-4z"/></svg>',
  dumb: sv('<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>', 'stroke-width="2.4"'),
  spark: sv('<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'),
  drop: sv('<path d="M12 3.5c3.4 4.1 6 7.5 6 10.5a6 6 0 01-12 0c0-3 2.6-6.4 6-10.5z"/>'),
  bank: sv('<path d="M4 10l8-5 8 5M5.5 10v8M10 10v8M14 10v8M18.5 10v8M3.5 20h17"/>'),
  send: sv('<path d="M5 12h13M13 6l6 6-6 6"/>', 'stroke-width="2.6"'),
  chat: sv('<path d="M4 7a3 3 0 013-3h10a3 3 0 013 3v7a3 3 0 01-3 3h-7l-4.5 3.5V17A3 3 0 014 14z"/>'),
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18.5" cy="12" r="2"/></svg>',
  heart: sv('<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7a4.3 4.3 0 017.5 2.8C19.5 15.4 12 20 12 20z"/>'),
  heartf: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7a4.3 4.3 0 017.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
  medal: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.6 6.1 6.6.6-5 4.4 1.5 6.5L12 16.2 6.3 19.6l1.5-6.5-5-4.4 6.6-.6z"/></svg>',
};
for (const el of $$('[data-i]')) el.innerHTML = ICON[el.dataset.i];

/* ---------- state ---------- */
const KEY = 'nutrio-pwa-v1', CHAT = 'nutrio-chat-v1', GKEY = 'nutrio-gemini-key';
const DEF = { rest: { kcal: 2100, p: 150, f: 60 }, workout: { kcal: 2300, p: 150, f: 60 } };
const S = { settings: { kind: 'settings', targets: clone(DEF), profile: {} }, foods: [], days: {}, sel: todayKey(), view: 'home', prev: 'home' };
let memStore = null;
function storeGet(k) { try { return localStorage.getItem(k); } catch (e) { return memStore && memStore[k] || null; } }
function storeSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { memStore = memStore || {}; memStore[k] = v; return e && e.name === 'SecurityError'; } }
function normalize() {
  const st = S.settings;
  if (!st || typeof st !== 'object') S.settings = { kind: 'settings', targets: clone(DEF), profile: {} };
  S.settings.kind = 'settings'; delete S.settings.skin; delete S.settings.theme;
  if (!S.settings.targets || typeof S.settings.targets !== 'object') S.settings.targets = clone(DEF);
  if (!S.settings.profile || typeof S.settings.profile !== 'object') S.settings.profile = {};
  if (!Array.isArray(S.foods)) S.foods = [];
  if (!S.days || typeof S.days !== 'object') S.days = {};
  for (const [k, d] of Object.entries(S.days)) {
    if (!isKey(k) || !d || typeof d !== 'object') { delete S.days[k]; continue; }
    d.kind = 'day'; d.date = k; if (!Array.isArray(d.entries)) d.entries = [];
  }
}
function load() {
  try { const v = JSON.parse(storeGet(KEY) || 'null'); if (v) { S.settings = v.settings; S.foods = v.foods; S.days = v.days; } } catch (e) {}
  normalize();
}
function persist() {
  const ok = storeSet(KEY, JSON.stringify({ settings: S.settings, foods: S.foods, days: S.days }));
  if (!ok) toast('Could not save. Your phone storage may be full.');
}
const saveDay = () => persist(), saveFoods = () => persist(), saveSettings = () => persist();

/* ---------- targets ---------- */
const carbsOf = t => Math.max(0, Math.round((t.kcal - t.p * 4 - t.f * 9) / 4));
const day = k => S.days[k] || { kind: 'day', date: k, type: null, entries: [] };
const ensureDay = k => S.days[k] || (S.days[k] = { kind: 'day', date: k, type: null, entries: [] });
const dayType = k => { const d = S.days[k]; return d && d.type ? d.type : 'rest'; };
const isSingle = () => true; // rest/workout targets removed in v2.3.1; old split data stays in storage
const r50 = v => Math.round(v / 50) * 50;
const singleT = () => { const T = S.settings.targets; if (T.single) return T.single; const r = T.rest || DEF.rest, w = T.workout || DEF.workout; return { kcal: r50((3 * r.kcal + 4 * w.kcal) / 7), p: r.p, f: r.f }; };
const tgt = k => { const t = isSingle() ? singleT() : (S.settings.targets[dayType(k)] || DEF.rest); return { ...t, c: carbsOf(t) }; };
const sum = es => es.reduce((a, e) => ({ kcal: a.kcal + (+e.kcal || 0), p: a.p + (+e.p || 0), c: a.c + (+e.c || 0), f: a.f + (+e.f || 0) }), { kcal: 0, p: 0, c: 0, f: 0 });
const prof = () => S.settings.profile || (S.settings.profile = {});

/* ---------- body maths ---------- */
const latestWeight = () => { const ws = Object.values(S.days).filter(d => d.weight).sort((a, b) => a.date < b.date ? 1 : -1); return ws[0] || null; };
const avg7 = end => { const v = []; for (let i = 0; i < 7; i++) { const d = S.days[addDays(end, -i)]; if (d && d.weight) v.push(+d.weight); } return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
const SCALES = { asia: [[18.5, 'Underweight', 'pro'], [23, 'Healthy', 'acc'], [27.5, 'Overweight', 'carb'], [99, 'Obese', 'fat']], who: [[18.5, 'Underweight', 'pro'], [25, 'Healthy', 'acc'], [30, 'Overweight', 'carb'], [99, 'Obese', 'fat']] };
const RATES = { lose: [[0.25, '0.25 kg/week'], [0.5, '0.5 kg/week'], [0.75, '0.75 kg/week']], keep: [[0, 'Stay the same']], gain: [[0.25, '0.25 kg/week'], [0.5, '0.5 kg/week']] };
const cv = c => c === 'acc' ? 'var(--accT)' : `var(--${c})`, cs = c => c === 'acc' ? 'var(--accS)' : `var(--${c}S)`;
function calc() {
  const p = prof(), w = latestWeight(); if (!w || !p.h || !p.age) return null;
  const kg = +w.weight, h = +p.h, bmi = kg / ((h / 100) ** 2);
  const sc = SCALES[p.scale || 'asia'], cat = sc.find(s => bmi < s[0]);
  const bmr = 10 * kg + 6.25 * h - 5 * p.age + (p.sex === 'f' ? -161 : 5);
  const tdee = bmr * (p.act || 1.55);
  const goal = p.goal || 'lose', rate = goal === 'keep' ? 0 : (p.rate || 0.5);
  let daily = tdee + (goal === 'lose' ? -1 : 1) * rate * 7700 / 7; if (goal === 'keep') daily = tdee;
  const floor = Math.max(bmr, p.sex === 'f' ? 1200 : 1500), floored = daily < floor; if (floored) daily = floor;
  const wd = p.wd == null ? 4 : +p.wd, gap = wd ? 200 : 0;
  const rest = Math.round((daily - gap * wd / 7) / 10) * 10, work = rest + gap;
  const pr = Math.round(kg * (goal === 'lose' ? 2 : 1.8) / 5) * 5, fat = Math.round(kg * .8 / 5) * 5;
  const lo = sc[0][0] * (h / 100) ** 2, hi = sc[1][0] * (h / 100) ** 2;
  return { kg, bmi, cat, bmr, tdee, daily, floored, rest, work, pr, fat, lo, hi, goal, rate, wd, scale: p.scale || 'asia' };
}

/* ---------- meals ---------- */
const MEALS = [['breakfast', 'Breakfast', 'carb'], ['lunch', 'Lunch', 'acc'], ['dinner', 'Dinner', 'pro'], ['snack', 'Snack', 'fat']];
const mealOfTime = ms => { const h = new Date(ms).getHours(); return h >= 4 && h < 11 ? 'breakfast' : h < 16 && h >= 11 ? 'lunch' : h >= 16 && h < 17 ? 'snack' : h >= 17 && h < 22 ? 'dinner' : 'snack'; };
const mealOf = e => e.meal || mealOfTime(e.t);
const mealName = m => (MEALS.find(x => x[0] === m) || [0, 'Meal'])[1];
const defMeal = () => S.sel === todayKey() ? mealOfTime(Date.now()) : 'lunch';
const mealChips = v => `<div class="mchips" id="ml">${MEALS.map(([k, l, c]) => `<button data-ml="${k}" class="${k === v ? 'on' : ''}"><i style="background:${cv(c)}"></i>${l}</button>`).join('')}</div>`;
const readMeal = () => { const b = $('#ml button.on'); return b ? b.dataset.ml : defMeal(); };
document.addEventListener('click', e => { const b = e.target.closest('#ml button'); if (!b) return; for (const x of $$('#ml button')) x.classList.toggle('on', x === b); const h = $('#sheet-meal'); if (h) h.textContent = mealName(b.dataset.ml); });
const timeOf = ms => new Date(ms).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

/* ---------- built-in Malaysian food list ---------- */
const BUILTIN = [
['Grilled chicken breast','1 piece (150 g)',250,45,0,7,'ms'],['Dada ayam rebus','100 g',165,31,0,4,'s'],['Telur rebus','2 eggs',140,12,1,10,'bs'],
['Whey protein shake','1 scoop + water',120,24,3,2,'bs'],['Greek yogurt','1 cup (150 g)',130,15,8,4,'bs'],['Low fat milk','1 glass (250 ml)',110,8,12,3,'bs'],
['Air soya kurang manis','1 glass (250 ml)',100,7,10,4,'bs'],['Ikan bakar','1 fish (kembung)',200,30,0,8,'m'],['Sotong bakar','1 plate',220,30,8,7,'ms'],
['Satay ayam','10 sticks + sauce',450,35,15,28,'ms'],['Tauhu bakar','1 plate',280,16,18,16,'ms'],['Tempe goreng','4 pieces',230,14,10,15,'ms'],
['Yong tau foo soup','6 pieces',300,20,25,12,'ms'],['Nasi + ikan bakar + sayur','1 plate',520,35,70,10,'m'],['Nasi ayam','1 plate',600,30,75,20,'m'],
['Nasi + ayam masak merah','1 plate',650,30,80,22,'m'],['Nasi + asam pedas ikan','1 plate',520,32,62,14,'m'],['Sup ayam + nasi','1 bowl + rice',520,30,65,14,'m'],
['Mee sup ayam','1 bowl',420,25,55,10,'m'],['Kuey teow sup','1 bowl',380,20,55,8,'m'],['Bihun sup','1 bowl',350,15,55,7,'m'],
['Grilled chicken chop','1 plate',650,40,45,32,'m'],['Nasi goreng kampung','1 plate',650,18,85,25,'m'],['Mee goreng mamak','1 plate',660,20,80,28,'m'],
['Char kuey teow','1 plate',740,23,76,38,'m'],['Nasi lemak ayam goreng','1 plate',780,32,80,36,'m'],['Nasi lemak biasa','1 pack',450,12,55,20,'b'],
['Nasi putih','1 cup (150 g)',200,4,44,0.5,'m'],['Roti canai + dhal','1 piece',360,8,45,16,'b'],['Roti telur','1 piece',400,13,40,20,'b'],
['Tosai + kuah','1 piece',240,6,40,6,'b'],['Chapati + dhal','2 pieces',380,14,60,9,'bm'],['Roti bakar + 2 telur separuh masak','2 slices',330,15,30,16,'b'],
['Tuna sandwich','2 slices bread',300,22,28,10,'bs'],['Oat + susu','1 bowl',280,12,42,7,'b'],['Bubur ayam','1 bowl',300,15,45,6,'bm'],
['Ayam goreng','1 piece',280,20,8,18,'ms'],['Telur dadar','2 eggs',220,12,1,18,'bm'],['Sayur goreng','1 plate',120,4,10,8,'m'],
['Karipap','1 piece',130,3,14,7,'s'],['Popiah basah','1 roll',140,5,22,4,'s'],['Pisang','1 medium',100,1,26,0,'s'],['Epal','1 medium',95,0.5,25,0.3,'s'],
['Kacang tanah','1 handful (30 g)',170,7,5,14,'s'],['Teh tarik','1 glass',150,4,24,4,'bs'],['Milo ais','1 glass',180,4,30,5,'s'],
['Teh O ais kosong','1 glass',5,0,1,0,'s'],['Kopi O kosong','1 cup',5,0,1,0,'bs'],
['Nasi lemak telur','1 pack',520,16,58,25,'b'],['Teh O ais','1 glass',80,0,20,0,'s'],['Teh ais','1 glass',160,4,26,5,'s'],['Teh O panas','1 cup',60,0,15,0,'bs'],
['Kopi O','1 cup',60,0,15,0,'bs'],['Kopi ais','1 glass',150,3,25,4,'s'],['Nescafe ais','1 glass',170,4,28,5,'s'],['Milo panas','1 cup',160,4,26,4,'bs'],
['Sirap ais','1 glass',120,0,30,0,'s'],['Maggi goreng','1 plate',600,15,70,28,'m'],['Mee rebus','1 plate',550,20,75,18,'bm'],['Nasi kandar','1 plate',850,35,95,35,'m'],
['Nasi goreng ayam','1 plate',700,25,85,26,'m'],['Laksa','1 bowl',450,20,65,10,'m'],['Lontong','1 bowl',500,15,55,24,'bm'],['Ikan goreng','1 piece',250,22,5,15,'m'],
['Kuih','1 piece',150,2,22,6,'s'],['Roti canai kosong','1 piece',300,6,38,13,'b'],['Murtabak','1 plate',750,30,60,40,'m'],['Mee kari','1 bowl',600,20,60,30,'m'],
['Wantan mee','1 plate',450,20,60,14,'m'],['Nasi kerabu','1 plate',550,25,75,15,'m'],['Pisang goreng','3 pieces',300,3,40,15,'s'],['Cucur udang','3 pieces',300,6,35,15,'s'],
['Telur mata','1 egg',90,6,0,7,'bm'],['Burger ayam','1 burger',450,20,40,22,'ms'],
].map(([name, serving, kcal, p, c, f, w]) => ({ name, serving, kcal, p, c, f, w, basis: 'serving', builtin: true }));
/* other names people type for a built-in food */
const ALIAS = { 'Nasi lemak biasa': ['nasi lemak'], 'Roti canai + dhal': ['roti canai', 'canai'], 'Telur rebus': ['telur', 'egg', 'eggs', 'boiled egg'], 'Nasi goreng kampung': ['nasi goreng'],
  'Satay ayam': ['satay', 'sate'], 'Teh tarik': ['teh', 'tea'], 'Kopi O': ['kopi', 'coffee'], 'Char kuey teow': ['ckt', 'kuey teow goreng'], 'Nasi ayam': ['chicken rice'],
  'Nasi putih': ['nasi', 'rice'], 'Ayam goreng': ['fried chicken', 'ayam'], 'Whey protein shake': ['whey', 'protein shake'], 'Mee goreng mamak': ['mee goreng'],
  'Grilled chicken breast': ['chicken breast', 'dada ayam'], 'Teh O ais': ['teh o', 'teh o ice'], 'Milo ais': ['milo'], 'Sayur goreng': ['sayur'], 'Pisang': ['banana'], 'Epal': ['apple'] };
for (const b of BUILTIN) if (ALIAS[b.name]) b.a = ALIAS[b.name];
/* menus for mamak mode */
const SHOPS = [
 ['mamak', 'Mamak', ['Roti canai + dhal', 'Roti canai kosong', 'Roti telur', 'Tosai + kuah', 'Chapati + dhal', 'Murtabak', 'Mee goreng mamak', 'Maggi goreng', 'Nasi kandar', 'Nasi goreng kampung', 'Roti bakar + 2 telur separuh masak', 'Teh tarik', 'Teh O ais', 'Teh O ais kosong', 'Milo ais', 'Nescafe ais', 'Kopi O kosong', 'Telur mata']],
 ['campur', 'Mixed rice', ['Nasi + ikan bakar + sayur', 'Nasi + ayam masak merah', 'Nasi + asam pedas ikan', 'Nasi putih', 'Ayam goreng', 'Ikan goreng', 'Ikan bakar', 'Sayur goreng', 'Telur dadar', 'Telur mata', 'Tempe goreng', 'Tauhu bakar', 'Sotong bakar', 'Sup ayam + nasi', 'Teh O ais', 'Sirap ais']],
 ['kopitiam', 'Kopitiam', ['Char kuey teow', 'Wantan mee', 'Nasi ayam', 'Kuey teow sup', 'Mee sup ayam', 'Bihun sup', 'Laksa', 'Mee kari', 'Nasi lemak biasa', 'Roti bakar + 2 telur separuh masak', 'Yong tau foo soup', 'Kopi O', 'Kopi O kosong', 'Kopi ais', 'Teh O ais']],
 ['gerai', 'Breakfast stall', ['Nasi lemak biasa', 'Nasi lemak telur', 'Nasi lemak ayam goreng', 'Mee rebus', 'Lontong', 'Nasi kerabu', 'Bubur ayam', 'Karipap', 'Kuih', 'Pisang goreng', 'Cucur udang', 'Popiah basah', 'Teh O ais', 'Teh tarik']],
];

/* ---------- streaks, stats, badges ---------- */
const counts = k => { const d = S.days[k]; if (!d || !d.entries.length) return false; return d.entries.length >= 2 || sum(d.entries).kcal >= tgt(k).kcal * 0.5; };
const isW = k => { const d = S.days[k]; return !!(d && d.type === 'workout'); };
const wGoal = () => { const w = prof().wd; return w == null || w === '' ? 4 : Math.min(7, Math.max(1, +w || 3)); };
const monday = k => { const d = parseKey(k), w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return keyOf(d); };
const wkCount = s => { let n = 0; for (let i = 0; i < 7; i++) if (isW(addDays(s, i))) n++; return n; };
function wStreak() { const g = wGoal(), m = monday(todayKey()), cur = wkCount(m); let n = cur >= g ? 1 : 0, s = addDays(m, -7), i = 0; while (i++ < 520 && wkCount(s) >= g) { n++; s = addDays(s, -7); } return { n, cur, g, ok: cur >= g }; }
function streak() { let k = todayKey(); if (!counts(k)) k = addDays(k, -1); let n = 0; while (counts(k) && n < 5000) { n++; k = addDays(k, -1); } return n; }
const onTarget = (kc, t) => kc >= t * 0.9 && kc <= t * 1.05;
function stats() {
  const keys = Object.keys(S.days).sort(), logged = keys.filter(k => S.days[k].entries.length);
  let best = 0, run = 0, prev = null; for (const k of logged.filter(counts)) { run = prev && addDays(prev, 1) === k ? run + 1 : 1; best = Math.max(best, run); prev = k; }
  let pRun = 0, pBest = 0, pp = null; for (const k of logged) { const ok = sum(S.days[k].entries).p >= tgt(k).p * 0.9; pRun = ok ? (pp && addDays(pp, 1) === k ? pRun + 1 : 1) : 0; if (ok) pp = k; pBest = Math.max(pBest, pRun); }
  let onT = 0; for (const k of logged) if (onTarget(sum(S.days[k].entries).kcal, tgt(k).kcal)) onT++;
  let photos = 0, labels = 0, meals = 0; for (const k of logged) for (const e of S.days[k].entries) { meals++; if (e.src === 'photo') photos++; if (e.src === 'label') labels++; }
  const ws = keys.filter(k => S.days[k].weight), wi = ws.length;
  let lost = 0; if (wi >= 2) { const first = +S.days[ws[0]].weight, a = avg7(ws[wi - 1]); lost = first - (a ?? +S.days[ws[wi - 1]].weight); }
  let wBest = 0, wTot = 0; { const g = wGoal(), wk = keys.filter(isW); wTot = wk.length; if (wTot) { const end = monday(todayKey()); let s = monday(wk[0]), r = 0, i = 0; while (s <= end && i++ < 1000) { if (wkCount(s) >= g) { r++; if (r > wBest) wBest = r; } else if (s < end) r = 0; s = addDays(s, 7); } } }
  let hBest = 0, hRun = 0, hPrev = null; { const g = Math.max(1, Math.min(20, Math.round(+S.settings.waterGoal) || 8)); for (const k of keys) { if ((+S.days[k].water || 0) < g) continue; hRun = hPrev && addDays(hPrev, 1) === k ? hRun + 1 : 1; hBest = Math.max(hBest, hRun); hPrev = k; } }
  return { best, pBest, onT, photos, labels, meals, wi, lost, wBest, wTot, hBest };
}
const BADGES = [
 ['first','First bite','Log your first meal',s=>s.meals,1,'acc',ICON.manual],
 ['st3','On a roll','3 day streak',s=>s.best,3,'fat',ICON.flame],['st7','One week strong','7 day streak',s=>s.best,7,'fat',ICON.flame],
 ['st14','Two weeks','14 day streak',s=>s.best,14,'fat',ICON.flame],['st30','Habit made','30 day streak',s=>s.best,30,'fat',ICON.flame],
 ['st60','Unstoppable','60 day streak',s=>s.best,60,'fat',ICON.flame],['st100','Century','100 day streak',s=>s.best,100,'fat',ICON.flame],
 ['p3','Protein pro','Hit protein 3 days in a row',s=>s.pBest,3,'pro',ICON.medal],['p7','Protein machine','Hit protein 7 days in a row',s=>s.pBest,7,'pro',ICON.medal],
 ['t5','Bullseye','5 days on calorie target',s=>s.onT,5,'acc',ICON.medal],['t20','Sharpshooter','20 days on calorie target',s=>s.onT,20,'acc',ICON.medal],
 ['ph10','Snap happy','Logged 10 meals by photo',s=>s.photos,10,'acc',ICON.photo],['lb5','Label reader','Scanned 5 nutrition labels',s=>s.labels,5,'lab',ICON.label],
 ['w7','Weigh-in habit','7 weigh-ins',s=>s.wi,7,'carb',ICON.scale],['l1','First kilo','Down 1 kg on your average',s=>s.lost,1,'carb',ICON.medal],
 ['l3','Three down','Down 3 kg on your average',s=>s.lost,3,'carb',ICON.medal],['l5','Big five','Down 5 kg on your average',s=>s.lost,5,'carb',ICON.medal],
];
function earned() { const st = stats(), seen = Array.isArray(S.settings.badges) ? S.settings.badges : []; return BADGES.map(b => { const v = b[3](st); return { b, v, ok: v >= b[4] || seen.includes(b[0]) }; }).filter(x => !x.b[7] || x.ok); }
let bdBusy = false;
function checkBadges() {
  if (bdBusy) return; const seen = S.settings.badges, now = earned().filter(x => x.ok).map(x => x.b[0]);
  if (!Array.isArray(seen)) { S.settings.badges = now; saveSettings(); return; }
  const fresh = now.filter(id => !seen.includes(id)); if (!fresh.length) return;
  bdBusy = true; S.settings.badges = [...seen, ...fresh]; saveSettings(); const b = BADGES.find(x => x[0] === fresh[fresh.length - 1]);
  setTimeout(() => { celebrate(b, fresh.length - 1); bdBusy = false; }, 700);
}

/* ---------- ui helpers ---------- */
let tt, toastAct = null;
function toast(m, act, fn) {
  $('#toast-t').textContent = m; const b = $('#toast-b');
  if (act) { b.textContent = act; b.classList.remove('hidden'); toastAct = fn; } else { b.classList.add('hidden'); toastAct = null; }
  $('#toast').classList.add('show'); clearTimeout(tt); tt = setTimeout(() => { $('#toast').classList.remove('show'); toastAct = null; }, act ? 5000 : 2400);
}
$('#toast-b').onclick = () => { const f = toastAct; toastAct = null; $('#toast').classList.remove('show'); f && f(); };
function ring(pct, color, w, cls = '') { const r = 50 - w / 2, p = Math.max(0, Math.min(100, pct));
  return `<svg viewBox="0 0 100 100" aria-hidden="true" class="${cls}"><circle class="tr" cx="50" cy="50" r="${r}" stroke-width="${w}"/>${p > 0 ? `<circle class="pr" cx="50" cy="50" r="${r}" stroke-width="${w}" stroke="${color}" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - p}"/>` : ''}</svg>`; }
const DOW = k => parseKey(k).toLocaleDateString('en-US', { weekday: 'narrow' });
const fmtD = k => parseKey(k).toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
function greet() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 14 ? 'Good afternoon' : h < 19 ? 'Good evening' : 'Good night'; } // morning to 11:59, afternoon 12 to 1:59, evening 2 to 6:59, night from 7
function dateLabel(k) { const t = todayKey(); if (k === t) return 'Today'; if (k === addDays(t, -1)) return 'Yesterday'; return parseKey(k).toLocaleDateString('en-US', { weekday: 'long' }); }
const ago = ts => { if (!ts) return 'never'; const d = Math.floor((Date.now() - ts) / 864e5); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; };

/* ---------- count-up ---------- */
const shown = {};
function countTo(id, to, ids) {
  const from = shown[id] == null ? to : shown[id]; shown[id] = to; const els = ids.map(i => document.getElementById(i));
  if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { for (const e of els) e.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 700;
  const step = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3), v = from + (to - from) * e; for (const el of els) el.textContent = fmt(v); if (p < 1 && shown[id] === to) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- render: today ---------- */
let lastSt = null, lastOk = null, popUntil = 0, stripKey = '';
function renderStrip() {
  const t = todayKey(), first = Object.keys(S.days).sort()[0];
  let start = addDays(t, -27); if (first && first > start) start = addDays(t, -13); if (S.sel < start) start = S.sel;
  const ks = []; for (let k = start; k <= t; k = addDays(k, 1)) ks.push(k);
  $('#strip').innerHTML = ks.map(k => {
    const d = S.days[k], s = sum(d ? d.entries : []), tg = tgt(k).kcal, has = d && d.entries.length;
    const col = !has ? 'transparent' : onTarget(s.kcal, tg) ? 'var(--accT)' : s.kcal > tg ? 'var(--fat)' : 'var(--pro)';
    return `<button data-k="${k}" class="${k === S.sel ? 'on' : ''}${k === t ? ' today' : ''}" aria-label="${esc(parseKey(k).toDateString())}"><span>${esc(k === t ? 'Today' : DOW(k))}</span><div class="mr">${ring(has ? s.kcal / tg * 100 : 0, col, 11)}<b>${parseKey(k).getDate()}</b></div></button>`;
  }).join('');
  if (stripKey !== S.sel) { stripKey = S.sel; const on = $('#strip .on'); if (on) requestAnimationFrame(() => { const st = $('#strip'); st.scrollLeft = on.offsetLeft - st.clientWidth / 2 + on.offsetWidth / 2; }); }
}
/* ---------- emoji for a food ---------- */
const EMO = [[/nasi lemak|nasi|rice|biryani|briyani|lemang|ketupat/, '🍛'], [/roti|chapati|naan|thosai|tosai|dosa|capati/, '🫓'], [/mee|mi |noodle|laksa|kuey|koay|bihun|meehoon|maggi|ramen|pasta|spaghetti|kolo/, '🍜'],
  [/ayam|chicken|satay|sate/, '🍗'], [/telur|egg/, '🥚'], [/ikan|fish|tuna|salmon|sardin|kembung/, '🐟'], [/daging|beef|steak|kambing|lamb|burger/, '🍔'], [/udang|prawn|sotong|squid|seafood/, '🦐'],
  [/kopi|coffee|latte|espresso|teh|tea|milo|nescafe/, '☕'], [/air|water|jus|juice|sirap|soda|cola|drink|tebu|kelapa/, '🥤'], [/milk|susu|yogurt|yoghurt|whey|protein shake|shake/, '🥛'],
  [/pisang|banana/, '🍌'], [/apple|epal|buah|fruit|tembikai|watermelon|betik|papaya|orange|oren|mango|mangga|durian|grape|anggur/, '🍎'], [/bread|roti bakar|toast|sandwich|bun|kaya/, '🍞'],
  [/kuih|cake|kek|donut|biskut|biscuit|cookie|chocolate|coklat|ais krim|ice cream|dessert|cendol|abc/, '🍰'], [/salad|sayur|vegetable|ulam/, '🥗'], [/oat|cereal|granola/, '🥣'], [/pizza/, '🍕'], [/kentang|fries|potato|chips|kerepek/, '🍟'], [/tauhu|tofu|tempe/, '🧆']];
const MEAL_EMO = { breakfast: '🍳', lunch: '🍛', dinner: '🍽️', snack: '🍪' };
const emo = e => { const n = ' ' + String(e.name || '').toLowerCase() + ' '; for (const [r, x] of EMO) if (r.test(n)) return x; return MEAL_EMO[mealOf(e)] || '🍽️'; };
/* ---------- drawn food art (own flat drawings, 64x64) ---------- */
const bowlA = (c, d, f) => `<path d="M7 31h50c0 12.5-11 21-25 21S7 43.5 7 31z" fill="${c}"/><path d="M25 51.5h14l-1.5 4.5h-11z" fill="${d}"/><ellipse cx="32" cy="31" rx="25" ry="6.5" fill="${d}"/><ellipse cx="32" cy="31" rx="22.5" ry="5" fill="${f}"/>`;
const plateA = '<ellipse cx="32" cy="40" rx="28" ry="12" fill="#dfe7e1"/><ellipse cx="32" cy="38.5" rx="28" ry="11.5" fill="#f7f5ef"/><ellipse cx="32" cy="38.5" rx="20" ry="7.5" fill="#efece4"/>';
const ART = {
  oats: bowlA('#dc6a3e', '#b9532d', '#f1e1bf') + '<circle cx="25" cy="27.5" r="3.8" fill="#3f5fc6"/><circle cx="33" cy="26" r="4.4" fill="#e24a3a"/><circle cx="39.5" cy="28.5" r="3.6" fill="#3f5fc6"/><circle cx="19.5" cy="30.5" r="1.6" fill="#e3c286"/><circle cx="45" cy="31.5" r="1.6" fill="#e3c286"/><path d="M33 21.8c1.6-2.6 4.4-3.2 6.4-2.2" stroke="#5aa245" stroke-width="2" fill="none" stroke-linecap="round"/>',
  salad: bowlA('#5b8fd8', '#4173bd', '#6fb24f') + '<circle cx="22" cy="27" r="5" fill="#7cc35a"/><circle cx="31" cy="24.5" r="5.5" fill="#5fa743"/><circle cx="41" cy="27" r="5" fill="#86c962"/><circle cx="27" cy="27.5" r="3.6" fill="#e24a3a"/><rect x="35" y="22.5" width="7" height="3.2" rx="1.2" fill="#f2c14b" transform="rotate(-12 38 24)"/><rect x="31" y="27" width="7" height="3" rx="1.2" fill="#f2c14b" transform="rotate(10 34 28)"/>',
  noodle: bowlA('#dc6a3e', '#b9532d', '#efc45a') + '<path d="M16 30c3-3 5 3 8 0s5 3 8 0 5 3 8 0 5 3 8 0" stroke="#d9a63a" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="23" cy="27.5" r="2" fill="#6fb24f"/><circle cx="39" cy="28" r="2" fill="#6fb24f"/><ellipse cx="31" cy="27" rx="4.2" ry="2.5" fill="#fbf7ec"/><circle cx="31" cy="27" r="1.7" fill="#f2b632"/><path d="M41 33L55 9M45 33L58 12" stroke="#a5683a" stroke-width="2.6" stroke-linecap="round"/>',
  rice: plateA + '<path d="M14 38c0-8.5 6.5-13.5 13.5-13.5S41 29 41 37.5z" fill="#fffdf8"/><path d="M17 36.5c3-1.4 7 .6 10-.6s7 .6 10-.4" stroke="#ebe3d3" stroke-width="1.4" fill="none"/><path d="M36 42c2-3 8-3 10 0-2 2-8 2-10 0z" fill="#d9452f"/><ellipse cx="46" cy="35" rx="6" ry="4" fill="#fff"/><circle cx="46" cy="35" r="2.4" fill="#f2b632"/><circle cx="21" cy="43" r="3" fill="#8cc66a"/><circle cx="27.5" cy="44.5" r="3" fill="#8cc66a"/><circle cx="21" cy="43" r="1.4" fill="#dff0cf"/><circle cx="27.5" cy="44.5" r="1.4" fill="#dff0cf"/>',
  roti: plateA + '<ellipse cx="27" cy="37" rx="15" ry="7" fill="#e3a54f"/><ellipse cx="27" cy="36.5" rx="12" ry="5.2" fill="#efc17a"/><path d="M20 36c3-2 8-2 12 0M23 38.5c2-1 5-1 7 0" stroke="#d48f3a" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M39 39c0 3.5 3 5.5 7 5.5s7-2 7-5.5z" fill="#dcdcd4"/><ellipse cx="46" cy="39" rx="7" ry="3" fill="#ecece5"/><ellipse cx="46" cy="39" rx="5.6" ry="2.2" fill="#f2b84a"/>',
  bread: '<path d="M14 23c0-7 8.5-11 18-11s18 4 18 11c0 3.2-1.8 4.6-3.2 5.6V51a2 2 0 0 1-2 2H19.2a2 2 0 0 1-2-2V28.6C15.8 27.6 14 26.2 14 23z" fill="#cf8b45"/><path d="M19 24c0-5 6-8 13-8s13 3 13 8c0 2.4-1.4 3.4-2.6 4.2V49H21.6V28.2C20.4 27.4 19 26.4 19 24z" fill="#f3d79f"/>',
  egg: '<path d="M14 34c-2-9 6-17 15-15 5-5 15-3 18 4 7 2 9 11 4 16-3 6-12 8-19 6-7 3-16 0-18-6z" fill="#fffdf8" stroke="#e8e1d1" stroke-width="1.2"/><circle cx="32" cy="32" r="7.5" fill="#f4b331"/><circle cx="29.5" cy="29.5" r="2.2" fill="#f9d77e"/>',
  chicken: '<path d="M40 31.5l9-6" stroke="#f6efe2" stroke-width="4.4" stroke-linecap="round"/><circle cx="50.5" cy="22.5" r="3.6" fill="#f6efe2"/><circle cx="53.8" cy="27.4" r="3.6" fill="#f6efe2"/><path d="M41 32c-3-9-16-12-24-6s-6 19 3 22c7 2.4 13-1.6 15-6 1-2 3.4-3.4 6-4z" fill="#c97436"/><path d="M17 33c2-5 8-7 13-5" stroke="#e3a160" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
  fish: plateA + '<path d="M13 37c6-8 19-9 27-2l9-6v16l-9-6c-8 7-21 6-27-2z" fill="#f08a4b"/><path d="M22 32.5c3 3 3 7.5 0 10.5" stroke="#d96f33" stroke-width="1.6" fill="none"/><circle cx="17.5" cy="36" r="1.6" fill="#2b2b2b"/>',
  burger: '<path d="M12 30c0-10 9-16 20-16s20 6 20 16z" fill="#e3a24c"/><ellipse cx="25" cy="21" rx="1.6" ry="1" fill="#fff4dc"/><ellipse cx="33" cy="19" rx="1.6" ry="1" fill="#fff4dc"/><ellipse cx="40" cy="23" rx="1.6" ry="1" fill="#fff4dc"/><path d="M10 31.5c3-2 5 2 8 0s5 2 8 0 5 2 8 0 5 2 8 0 5 2 8 0v3H10z" fill="#6fb24f"/><path d="M12 34.5h40l-7 5-6-5z" fill="#f2c14b"/><rect x="11" y="35.5" width="42" height="7" rx="3.5" fill="#7a4a2c"/><path d="M12 44h40v2c0 4-3 6-7 6H19c-4 0-7-2-7-6z" fill="#d89443"/>',
  prawn: plateA + '<path d="M19 40c-2-9 6-16 14-14 6 1.5 9 7 7 12" stroke="#ee7a4c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M25.5 29.5l2 4M31.5 27.5l.5 4.5M37 30l-2 3.6" stroke="#f7b08f" stroke-width="1.6" stroke-linecap="round"/><path d="M40 37l6 3-5 2.4z" fill="#ee7a4c"/>',
  cup: '<path d="M43 28h4a6 6 0 0 1 0 12h-4" stroke="#4a7cc6" stroke-width="3.4" fill="none"/><path d="M13 24h31v17a11 11 0 0 1-11 11h-9A11 11 0 0 1 13 41z" fill="#5b8fd8"/><ellipse cx="28.5" cy="24" rx="15.5" ry="4" fill="#4173bd"/><ellipse cx="28.5" cy="24" rx="13" ry="2.8" fill="#9a6235"/><path d="M23 18c-2-3 2-5 0-8M31 18c-2-3 2-5 0-8" stroke="#bfcac3" stroke-width="2" fill="none" stroke-linecap="round"/>',
  drink: '<path d="M38 8l-4 16" stroke="#e24a3a" stroke-width="2.6" stroke-linecap="round"/><path d="M17 18h30l-3.4 32a3 3 0 0 1-3 2.6H23.4a3 3 0 0 1-3-2.6z" fill="#dcecf2"/><path d="M18.6 28h26.8l-2.3 22a2 2 0 0 1-2 1.8H22.9a2 2 0 0 1-2-1.8z" fill="#f2a440"/><rect x="25" y="31" width="5" height="5" rx="1" fill="#fff" opacity=".6"/><rect x="33" y="37" width="5" height="5" rx="1" fill="#fff" opacity=".6"/>',
  milk: '<path d="M18 14h28l-3 37a3 3 0 0 1-3 2.6H24a3 3 0 0 1-3-2.6z" fill="#dcecf2"/><path d="M19.3 26h25.4l-2 24.6a2 2 0 0 1-2 1.8H23.3a2 2 0 0 1-2-1.8z" fill="#fbfbf7"/><path d="M19.3 26c4 2 8-2 12.7 0s8.7 2 12.7 0" stroke="#e1e8e4" stroke-width="1.4" fill="none"/>',
  banana: '<path d="M12 22c2 18 20 28 38 20 2-1 2-3 0-3-16 3-28-5-32-19-1-2-6-2-6 2z" fill="#f4c43f"/><path d="M14 24c4 12 15 18 30 17" stroke="#e0a92a" stroke-width="1.6" fill="none"/><path d="M12 22l-1-4 4-1 2 4z" fill="#7a5a2c"/>',
  fruit: '<path d="M32 22c-6-4-17-2-18 10 0 12 8 21 13 21 3 0 3-1 5-1s2 1 5 1c5 0 13-9 13-21-1-12-12-14-18-10z" fill="#e24a3a"/><path d="M32 22c0-4 1-7 3-9" stroke="#7a5a2c" stroke-width="2.4" stroke-linecap="round"/><path d="M34 15c3-5 9-5 11-3-2 4-7 6-11 3z" fill="#6fb24f"/><ellipse cx="22" cy="31" rx="2.4" ry="4" fill="#f07a68"/>',
  cake: '<path d="M10 36l40-15 4 4v21a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="#f6e5cf"/><path d="M10 36l40-15 4 4-44 13z" fill="#f29aa6"/><rect x="10" y="41" width="44" height="3.4" fill="#f29aa6"/><circle cx="47" cy="18" r="3.4" fill="#e24a3a"/>',
  cookie: '<circle cx="32" cy="33" r="20" fill="#d9a05b"/><circle cx="32" cy="33" r="17" fill="#e6b571"/><circle cx="24" cy="27" r="2.6" fill="#6b3f22"/><circle cx="36" cy="25" r="2.2" fill="#6b3f22"/><circle cx="40" cy="36" r="2.8" fill="#6b3f22"/><circle cx="27" cy="39" r="2.4" fill="#6b3f22"/><circle cx="32" cy="32" r="1.8" fill="#6b3f22"/>',
  pizza: '<path d="M32 54L10 18c14-8 30-8 44 0z" fill="#f2c14b"/><path d="M10 18c14-8 30-8 44 0l-3 5c-12-6-26-6-38 0z" fill="#d89443"/><circle cx="28" cy="27" r="3.4" fill="#d9452f"/><circle cx="38" cy="30" r="3" fill="#d9452f"/><circle cx="32" cy="40" r="2.8" fill="#d9452f"/><circle cx="24" cy="33" r="1.6" fill="#6fb24f"/>',
  fries: '<path d="M20 14v20M26 10v24M32 12v22M38 9v25M44 14v20" stroke="#f2c14b" stroke-width="4.2" stroke-linecap="round"/><path d="M15 26h34l-4 26H19z" fill="#e24a3a"/><path d="M24 34c3 3 13 3 16 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
  soup: bowlA('#f0a646', '#d2862b', '#e9a453') + '<circle cx="24" cy="29.5" r="2.4" fill="#6fb24f"/><circle cx="33" cy="28.5" r="2.8" fill="#f6efe2"/><circle cx="40" cy="30" r="2.2" fill="#e24a3a"/><path d="M24 22c-2-3 2-5 0-8M32 21c-2-3 2-5 0-8M40 22c-2-3 2-5 0-8" stroke="#bfcac3" stroke-width="2" fill="none" stroke-linecap="round"/>',
  tofu: plateA + '<path d="M17 30l9-3 9 3v9l-9 3-9-3z" fill="#f3e3b3"/><path d="M17 30l9 3 9-3M26 33v9" stroke="#e1cd92" stroke-width="1.4" fill="none"/><path d="M33 35l8-2.6 8 2.6v8l-8 2.6-8-2.6z" fill="#efd89c"/><path d="M33 35l8 2.6 8-2.6M41 37.6v8" stroke="#dcc283" stroke-width="1.4" fill="none"/>',
  greens: '<path d="M28 33h8l-1.4 19h-5.2z" fill="#9ccf7c"/><circle cx="22" cy="25" r="8" fill="#5fa743"/><circle cx="42" cy="25" r="8" fill="#5fa743"/><circle cx="32" cy="19" r="9" fill="#6fb24f"/><circle cx="32" cy="28" r="9" fill="#7cc35a"/>',
  carrot: '<path d="M18 50c-2-2-1-5 2-9l16-19 6 6-19 16c-4 3-7 4-5 6z" fill="#f08a3a"/><path d="M25 38l4 3M30 32l4 3" stroke="#d8702a" stroke-width="1.6" stroke-linecap="round"/><path d="M38 24c0-6 2-12 6-14-1 5 0 8 2 10 3-2 7-2 10 0-3 2-6 4-10 4 3 2 4 5 3 8-4-2-7-4-11-8z" fill="#6fb24f"/>',
  avocado: '<path d="M32 10c-8 0-12 10-14 20-3 13 4 23 14 23s17-10 14-23C44 20 40 10 32 10z" fill="#4c8a34"/><path d="M32 14c-6 0-9 8-11 17-2 10 3 18 11 18s13-8 11-18c-2-9-5-17-11-17z" fill="#c8e08a"/><circle cx="32" cy="36" r="7" fill="#9b6a3d"/>',
  lemon: '<circle cx="32" cy="32" r="20" fill="#f4c43f"/><circle cx="32" cy="32" r="16" fill="#fbe08a"/><path d="M32 16v32M16 32h32M21 21l22 22M43 21L21 43" stroke="#f4c43f" stroke-width="1.6"/><circle cx="32" cy="32" r="3" fill="#f4c43f"/>',
  night: '<rect x="12" y="10" width="40" height="44" rx="3" fill="#f6efe2"/><rect x="16" y="14" width="32" height="36" rx="1.5" fill="#2f3f7a"/><path d="M32 14v36M16 32h32" stroke="#f6efe2" stroke-width="2.4"/><path d="M26 19a5.5 5.5 0 1 0 3 9.6 4.4 4.4 0 1 1-3-9.6z" fill="#f4c43f"/><circle cx="40" cy="20" r="1.1" fill="#fff"/><circle cx="38" cy="41" r="1.1" fill="#fff"/><circle cx="22" cy="42" r="1.1" fill="#fff"/>',
};
const ARTMAP = [[/oat|cereal|granola|bubur|porridge|muesli/, 'oats'], [/salad|sayur|vegetable|ulam|kangkung|broccoli|brokoli/, 'salad'], [/nasi|rice|biryani|briyani|lemang|ketupat|lontong/, 'rice'],
  [/roti canai|canai|chapati|capati|naan|thosai|tosai|dosa|prata|murtabak|roti telur|roti tisu|pancake|lempeng/, 'roti'], [/mee|mi |noodle|laksa|kuey|koay|bihun|meehoon|maggi|ramen|pasta|spaghetti|kolo|pho|udon/, 'noodle'],
  [/sup |soup|tom yam|tomyam|curry|kari|gulai|stew/, 'soup'], [/burger|sandwich|wrap|kebab|hotdog|hot dog/, 'burger'], [/pizza/, 'pizza'], [/kentang|fries|potato|chips|kerepek/, 'fries'],
  [/roti|bread|toast|bun |buns|kaya|croissant|bagel/, 'bread'], [/ayam|chicken|satay|sate|daging|beef|steak|kambing|lamb|meat|wings|nugget/, 'chicken'], [/telur|egg/, 'egg'],
  [/ikan|fish|tuna|salmon|sardin|kembung|keli|siakap|cod /, 'fish'], [/udang|prawn|shrimp|sotong|squid|seafood|ketam|crab/, 'prawn'], [/tauhu|tofu|tempe/, 'tofu'],
  [/kopi|coffee|latte|espresso|teh|tea|milo|nescafe|cappuccino|americano|mocha/, 'cup'], [/milk|susu|yogurt|yoghurt|whey|protein shake|shake/, 'milk'],
  [/air|water|jus|juice|sirap|soda|cola|drink|tebu|kelapa|bandung|smoothie|100plus|sky juice/, 'drink'], [/pisang|banana/, 'banana'],
  [/apple|epal|buah|fruit|tembikai|watermelon|betik|papaya|orange|oren|mango|mangga|durian|grape|anggur|berry|berries|pear|kiwi/, 'fruit'],
  [/cake|kek|cendol|abc|ais krim|ice cream|dessert|puding|pudding/, 'cake'], [/kuih|donut|doughnut|biskut|biscuit|cookie|chocolate|coklat|snack|muffin|cracker/, 'cookie']];
const MEAL_ART = { breakfast: 'egg', lunch: 'rice', dinner: 'soup', snack: 'cookie' };
const artKey = e => { const n = ' ' + String(e && e.name || '').toLowerCase() + ' '; for (const [r, k] of ARTMAP) if (r.test(n)) return k; return MEAL_ART[e && (e.meal || (e.t ? mealOf(e) : ''))] || 'soup'; };
const art = (k, cls = '') => `<svg class="art ${cls}" viewBox="0 0 64 64" aria-hidden="true">${ART[k] || ART.soup}</svg>`;
const artOf = (e, cls) => art(artKey(e), cls);
const topOf = es => [...es].sort((a, b) => (+b.kcal || 0) - (+a.kcal || 0))[0];
const PASTEL = ['#e8eeff', '#f0e9ff', '#e3f6ee', '#fff0e3', '#ffe9f1', '#e4f4fb'];

/* ---------- home ---------- */
const hidden = () => S.settings.hideKcal === true;
const initial = () => { const n = String(prof().name || '').trim(); return n ? n[0].toUpperCase() : ''; };
function goalLine() { const p = prof(), g = +p.goalKg || null, cur = curW(); if (g == null) return { v: 'Set a goal', s: 'Get a date for your goal weight' };
  if (cur == null) return { v: `${n1(g).toFixed(1)} kg`, s: 'Log your weight to see a forecast' };
  if (Math.abs(g - cur) <= 0.3) return { v: 'Reached', s: `${n1(g).toFixed(1)} kg, nice work` };
  const tr = wTrend(), diff = g - cur, togo = `${Math.abs(diff).toFixed(1)} kg to go`;
  if (!tr.need && tr.wk * Math.sign(diff) > 0.1) { const d = Math.round(Math.abs(diff) / Math.abs(tr.wk) * 7); if (d <= 1095) return { v: goalDate(addDays(todayKey(), d)), s: `${togo} to ${n1(g).toFixed(1)} kg` }; }
  return { v: togo, s: `Goal ${n1(g).toFixed(1)} kg` }; }
/* ---------- today (home) ---------- */
const MORD = ['breakfast', 'lunch', 'snack', 'dinner'];
const MW = { breakfast: 3, lunch: 4, snack: 1.5, dinner: 4 };
const kc = v => hidden() ? '••••' : fmt(v);
function macroSeg(s) { const c = s.c * 4, p = s.p * 4, f = s.f * 9, tot = c + p + f;
  if (!(s.kcal > 0)) return '';
  if (!tot) return '<i style="flex:1;background:var(--acc)"></i>';
  return [[c, 'carb'], [p, 'pro'], [f, 'fat']].filter(x => x[0] > 0).map(([v, k]) => `<i style="flex:${v.toFixed(1)};background:var(--${k})"></i>`).join(''); }
const mealGroups = k => { const es = day(k).entries; return MORD.map(m => ({ m, es: es.filter(e => mealOf(e) === m) })).filter(g => g.es.length); };
function upcomingSlot(k) { const have = new Set(day(k).entries.map(mealOf)), h = new Date().getHours(), now = k === todayKey();
  if (now && (h >= 22 || h < 4)) return null; // late night: no meal to plan
  const cur = now ? mealOfTime(Date.now()) : 'breakfast', i0 = Math.max(0, MORD.indexOf(cur));
  for (let i = i0; i < MORD.length; i++) if (!have.has(MORD[i])) return MORD[i]; return null; }
function slotKcal(k, slot) { const t = tgt(k), left = t.kcal - sum(day(k).entries).kcal; if (left <= 0) return 0;
  const have = new Set(day(k).entries.map(mealOf)), rest = MORD.slice(MORD.indexOf(slot)).filter(m => !have.has(m)), w = rest.reduce((a, m) => a + MW[m], 0) || 1;
  const fair = t.kcal * MW[slot] / Object.values(MW).reduce((x, y) => x + y, 0) * 1.5; // a normal meal, not the whole day's leftovers
  return r50(Math.min(left * MW[slot] / w, fair)); }
function mealCard(g, wide) { const top = topOf(g.es), s = sum(g.es), more = g.es.length - 1;
  return `<button class="mcard${wide ? ' wide' : ''}" data-meal="${g.m}"><span class="mc-t"><b>${esc(top.name || 'Meal')}</b>${more ? `<em>+ ${more} more</em>` : ''}<small>${mealName(g.m)} · ${kc(s.kcal)} kcal</small></span>${artOf(top, 'mc-a')}<span class="ck" aria-hidden="true">${ICON.check}</span></button>`; }
function renderMeals(k) { const gs = mealGroups(k); let h = '';
  if (!gs.length) h = `<div class="mempty">${art('oats', 'mc-a')}<span><b>Nothing logged yet</b><small>Type what you ate in the bar below, or tap + to snap a photo.</small></span></div>`;
  for (let i = 0, r = 0; i < gs.length; i += 2, r++) h += i + 1 < gs.length ? `<div class="mrow2 ${r % 2 ? 'r' : 'l'}">${mealCard(gs[i], r % 2 === 0)}${mealCard(gs[i + 1], r % 2 === 1)}</div>` : `<div class="mrow1">${mealCard(gs[i], true)}</div>`;
  $('#h-meals').innerHTML = h;
  const slot = upcomingSlot(k), up = $('#h-upc');
  up.classList.toggle('hidden', !slot); up.parentElement.classList.toggle('solo', !slot);
  if (slot) { up.dataset.upc = slot; up.innerHTML = `<span class="ut"><b>${mealName(slot)}</b><small>Upcoming</small></span><span class="dots4" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="up-k num">${hidden() ? '' : '~' + fmt(slotKcal(k, slot)) + ' kcal'}</span>`; up.setAttribute('aria-label', `Add ${mealName(slot)}`); }
  const n = coachNote(k);
  $('#h-note').innerHTML = `<span class="cn-h">${ICON.spark}Note from Nutrio</span><p>${esc(n.m)}</p><span class="cn-i">${n.ic.map(x => art(x, 'ci')).join('')}</span>`; }
function coachNote(k) { const t = tgt(k), s = sum(day(k).entries), left = t.kcal - s.kcal, slot = upcomingSlot(k), P = n0(t.p - s.p);
  if (!s.kcal) { if (!slot || slot === 'breakfast') return { m: `${slot ? 'Start with breakfast.' : 'Nothing logged today.'} You have ${kc(t.kcal)} kcal for today.`, ic: ['oats', 'egg', 'fruit'] };
    return { m: `Nothing logged yet today. ${mealName(slot)} can be about ${kc(slotKcal(k, slot))} kcal, and you have ${kc(t.kcal)} kcal in all.`, ic: slot === 'dinner' ? ['rice', 'chicken', 'greens'] : slot === 'lunch' ? ['rice', 'fish', 'greens'] : ['fruit', 'cup', 'cookie'] }; }
  if (left < 0) { const b = bankOn() ? bank(k) : null;
    if (b && b.cover >= -left) return { m: `You're ${kc(-left)} kcal over, and your weekly bank covers it. Keep the rest of today light.`, ic: ['greens', 'fruit', 'cup'] };
    return { m: `You're ${kc(-left)} kcal over today. A drink without sugar or some fruit is a good way to finish.`, ic: ['cup', 'fruit', 'greens'] }; }
  if (left < 150) return { m: 'You are close to your goal for today. Plain water or tea fits well now.', ic: ['cup', 'lemon'] };
  if (slot) return { m: `${mealName(slot)} can be about ${kc(slotKcal(k, slot))} kcal.${P > 15 ? ' Add lean protein and some greens.' : ' Add some greens.'}`, ic: P > 15 ? ['chicken', 'greens', 'egg', 'fish'] : ['greens', 'salad', 'fruit'] };
  return { m: `${kc(left)} kcal left today.${P > 15 ? ` ${P} g protein to go.` : ' Protein is on track.'}`, ic: ['egg', 'fish', 'greens'] }; }
function renderTiles() { const t = todayKey(), st = streak(), ok = counts(t), gl = goalLine();
  const two = bankOn() ? (() => { const b = bank(t); return `<button class="mtile" data-tl="bank"><span class="mi" style="color:var(--fat);background:var(--fatS)">${ICON.bank}</span><span class="tx"><small>Calorie bank</small><b class="num">${kc(b.bal)} kcal</b></span></button>`; })()
    : (() => { const tg = tgt(t), s = sum(day(t).entries); return `<button class="mtile" data-tl="protein"><span class="mi" style="color:var(--pro);background:var(--proS)">${ICON.dumb}</span><span class="tx"><small>Protein</small><b class="num">${n0(s.p)} / ${n0(tg.p)} g</b></span></button>`; })();
  $('#tiles').innerHTML = `<button class="mtile" data-tl="streak"><span class="mi" style="color:var(--acc);background:var(--accS)">${ICON.flame}</span><span class="tx"><small>Streak</small><b class="num">${st} day${st === 1 ? '' : 's'}${st && !ok ? ' · log today' : ''}</b></span></button>` + two
    + `<button class="mtile" data-tl="goal"><span class="mi" style="color:var(--pro);background:var(--proS)">${ICON.scale}</span><span class="tx"><small>Goal</small><b>${esc(gl.v)}</b></span></button>`
    + `<button class="mtile" data-tl="shop"><span class="mi" style="color:var(--carb);background:var(--carbS)">${ICON.food}</span><span class="tx"><small>Eating out</small><b>See what fits</b></span></button>`; }
function bellItems() { const t = todayKey(), h = new Date().getHours(), st = S.settings, out = [], tg = tgt(t), s = sum(day(t).entries), w = waterOf(t), g = wGoalW(), sk = streak();
  const n = Object.values(S.days).filter(d => d.entries.length).length, last = st.lastBackup || 0;
  if (n >= 5 && Date.now() - last > 14 * 864e5) out.push({ ic: ICON.shield, t: 'Back up your data', m: last ? 'Last backup was ' + ago(last) + '.' : 'Your data lives only on this phone.', a: 'backup' });
  if (sk && !counts(t) && h >= 17) out.push({ ic: ICON.flame, t: `Keep your ${sk}-day streak`, m: 'Log 2 meals today so it keeps going.', a: 'add' });
  if (h >= 18 && tg.p - s.p > 30) out.push({ ic: ICON.dumb, t: `${n0(tg.p - s.p)} g protein to go`, m: 'Ask Nutrio for a high protein idea.', a: 'suggest' });
  return out; }
function bellAct(x) { closeSheet();
  if (x.a === 'backup') exportJSON(); else if (x.a === 'add') sheetAdd('search'); else if (x.a === 'log') go('today'); else if (x.a === 'suggest') { go('chat'); me('suggest'); } }
function sheetBell() { const it = bellItems();
  openSheet(head('Updates', 'Close') + `<div class="list bellsh">${it.length ? it.map((x, i) => `<button class="item" data-bi="${i}"><span class="ic">${x.ic}</span><span class="tx"><span class="nm">${esc(x.t)}</span><span class="mt">${esc(x.m)}</span></span><span class="chev" style="color:var(--mute)">${ICON.right}</span></button>`).join('') : `<div class="empty">All caught up. Nothing needs you right now.</div>`}</div>`, () => {
    $('#sheet-in').onclick = e => { const b = e.target.closest('[data-bi]'); if (b) bellAct(it[+b.dataset.bi]); }; }); }
function sheetMenu() { const it = bellItems(), cur = S.view;
  const rows = [['stats', ICON.chart, 'Week', 'Your weekly statement'], ['today', ICON.list, 'Day by day', 'Every meal, any day'], ['foods', ICON.star, 'My Foods', 'Saved foods and history'], ['body', ICON.scale, 'Body', 'Weight, goal and profile'], ['set', ICON.gear, 'Settings', 'Targets, snap, lock and backup']].filter(r => r[0] !== cur);
  openSheet(head('Menu', 'Close') + (it.length ? `<div class="list bellsh" style="margin-bottom:10px">${it.map((x, i) => `<button class="item" data-bi="${i}"><span class="ic">${x.ic}</span><span class="tx"><span class="nm">${esc(x.t)}</span><span class="mt">${esc(x.m)}</span></span><span class="chev" style="color:var(--mute)">${ICON.right}</span></button>`).join('')}</div>` : '')
    + `<div class="list">${rows.map(([v, ic, l, m]) => `<button class="item" data-mv="${v}"><span class="ic">${ic}</span><span class="tx"><span class="nm">${l}</span><span class="mt">${m}</span></span><span class="chev" style="color:var(--mute)">${ICON.right}</span></button>`).join('')}
    <button class="item" data-mv="eye"><span class="ic">${hidden() ? ICON.eye : ICON.eyeoff}</span><span class="tx"><span class="nm">${hidden() ? 'Show calories' : 'Hide calories'}</span><span class="mt">For when someone can see your screen</span></span></button></div>`, () => {
    $('#sheet-in').onclick = e => { const b = e.target.closest('[data-bi]'); if (b) { bellAct(it[+b.dataset.bi]); return; } const m = e.target.closest('[data-mv]'); if (!m) return; closeSheet(); const v = m.dataset.mv;
      if (v === 'eye') { S.settings.hideKcal = !hidden(); saveSettings(); render(); toast(hidden() ? 'Calories hidden' : 'Calories shown'); } else { if (v === 'today') S.sel = todayKey(); go(v); } }; }); }
function sheetPlus() { const rows = [['snap', ICON.photo, 'Snap a photo', 'A meal, a menu or a food label'], ['add', ICON.search, 'Search foods', 'The food list, Recent or My Foods'], ['weight', ICON.scale, 'Log weight', 'For today'], ['ideas', ICON.spark, 'Food ideas', 'What fits what you have left'], ['shop', ICON.food, 'Eating out', 'Mamak, mixed rice, stalls']];
  openSheet(head('Add', 'Close') + `<div class="list">${rows.map(([a, ic, l, m]) => `<button class="item" data-pa="${a}"><span class="ic">${ic}</span><span class="tx"><span class="nm">${l}</span><span class="mt">${m}</span></span></button>`).join('')}</div>`, () => {
    $('#sheet-in').onclick = e => { const b = e.target.closest('[data-pa]'); if (!b) return; const a = b.dataset.pa; closeSheet(); S.sel = todayKey();
      if (a === 'snap') { go('chat'); startSnap(); } else if (a === 'add') sheetAdd('search'); else if (a === 'weight') sheetWeight(); else if (a === 'ideas') { go('chat'); me('suggest'); } else if (a === 'shop') sheetShop(); }; }); }
function quickWater() { const t = todayKey(); addWater(1, t); const w = waterOf(t), g = wGoalW(); toast(w >= g ? `Water goal hit: ${w}/${g} glasses` : `Water: ${w}/${g} glasses`, 'Undo', () => addWater(-1, t)); }
function sheetWeight() { const t = todayKey(), cur = S.days[t] && S.days[t].weight, lw = latestWeight();
  openSheet(head('Log weight') + `<div class="wq"><button id="qw-m" aria-label="Less">−</button><div class="f"><input id="qw-kg" type="number" inputmode="decimal" step="0.1" min="20" max="400" value="${cur ? esc(n1(cur).toFixed(1)) : ''}" placeholder="${lw ? esc(n1(lw.weight).toFixed(1)) : '75.0'}" aria-label="Weight in kg"></div><button id="qw-p" aria-label="More">+</button></div>
    <p class="note">For today, in kg. Weigh in the morning, before you eat, for the steadiest trend.</p><div class="sh-acts"><button class="btn pri" id="qw-go">Save weight</button></div>`, () => {
    const i = $('#qw-kg'), base = () => parseFloat(i.value) || parseFloat(i.placeholder) || 75;
    $('#qw-m').onclick = () => { i.value = Math.max(20, base() - 0.1).toFixed(1); }; $('#qw-p').onclick = () => { i.value = (base() + 0.1).toFixed(1); };
    $('#qw-go').onclick = () => { const v = parseFloat(i.value || i.placeholder); if (!(v >= 20 && v <= 400)) { toast('That weight looks off'); return; } ensureDay(t).weight = n1(v); saveDay(t); closeSheet(); render(); toast(`Weight saved: ${n1(v).toFixed(1)} kg`); }; }); }
function renderHome() { const t = todayKey(); S.sel = t; const ini = initial(), tg = tgt(t), s = sum(day(t).entries), left = tg.kcal - s.kcal;
  $('#h-av').innerHTML = ini ? esc(ini) : ICON.user;
  $('#h-sub').textContent = `${parseKey(t).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })} · ${kc(Math.abs(left))} kcal ${left < 0 ? 'over' : 'left'}`;
  $('#h-dot').classList.toggle('hidden', !bellItems().length);
  $('#h-mbar').classList.toggle('over', left < 0);
  $('#h-seg').innerHTML = `<span class="fill" style="width:${Math.min(100, s.kcal / Math.max(tg.kcal, 1) * 100).toFixed(1)}%">${macroSeg(s)}</span>`;
  $('#h-eaten').innerHTML = `<b class="num">${kc(s.kcal)}</b> eaten`; $('#h-goal').innerHTML = `<b class="num">${kc(tg.kcal)}</b> goal`;
  renderNudge(); renderWeek(); renderMeals(t); renderIdeas(); renderTiles(); }
function renderDaySum(k) { const t = tgt(k), s = sum(day(k).entries), left = t.kcal - s.kcal;
  const M = [['Protein', s.p, t.p, 'pro'], ['Carbs', s.c, t.c, 'carb'], ['Fat', s.f, t.f, 'fat']];
  $('#t-sum').innerHTML = `<div class="row" style="justify-content:space-between;align-items:flex-end"><div><div class="eyebrow" style="text-transform:none">Eaten</div><b class="num">${fmt(s.kcal)}<small style="font:700 14px var(--text);color:var(--mute)"> / ${fmt(t.kcal)} kcal</small></b></div><span class="tag" style="background:${left < 0 ? 'var(--redS)' : 'var(--proS)'};color:${left < 0 ? 'var(--red)' : 'var(--pro)'}">${fmt(Math.abs(left))} ${left < 0 ? 'over' : 'left'}</span></div>
    <div class="hc-bar"><i style="width:${Math.min(100, s.kcal / Math.max(t.kcal, 1) * 100)}%;${left < 0 ? 'background:linear-gradient(90deg,#ff8a6b,var(--red))' : ''}"></i></div>
    <div class="macros" id="macros">${M.map(([n, v, g, c]) => { const lf = g - v, hit = c === 'pro' ? v >= g * 0.9 : false;
    return `<div class="mac ${c}"><div class="lb">${n}${hit ? ICON.check : ''}</div><b class="num">${n0(lf >= 0 ? lf : -lf)}<small> g ${lf >= 0 ? 'left' : 'over'}</small></b><div class="cap"><i style="width:${g ? Math.min(100, v / g * 100) : 0}%"></i></div><div class="lbl num mx">${n0(v)} / ${n0(g)} g</div></div>`; }).join('')}</div>`; }
function renderToday() {
  const k = S.sel, d = day(k), t = todayKey();
  $('#t-title').textContent = dateLabel(k);
  $('#t-date').textContent = (k === t ? greet() + ' · ' : '') + parseKey(k).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
  renderStrip();
  for (const b of $$('#daytype button')) b.classList.toggle('on', b.dataset.t === dayType(k));
  const st = streak(), okT = counts(t), W = wStreak(), ch = $('#streak');
  if (lastSt != null && st > lastSt) popUntil = Date.now() + 800;
  if (lastOk === false && okT && st > 1) setTimeout(() => toast(`${st} day streak! Keep it up`), 1300);
  lastSt = st; lastOk = okT;
  ch.className = 'chip fl ' + (st === 0 ? 'cold' : okT ? 'lit' : 'risk') + (Date.now() < popUntil ? ' pop' : '');
  ch.innerHTML = `<span class="fx">${ICON.flame}</span><b class="num">${st}</b>`;
  ch.setAttribute('aria-label', `Logging streak ${st} days. Open streaks`);
  renderDaySum(k); renderBank(k);
  const y = S.days[addDays(k, -1)], cp = $('#b-copy');
  cp.classList.toggle('hidden', !(!d.entries.length && y && y.entries.length));
  if (y) cp.textContent = `Copy yesterday's ${y.entries.length} meals`;
  const es = [...d.entries].sort((a, b) => a.t - b.t);
  $('#m-tot').textContent = es.length ? `${es.length} item${es.length === 1 ? '' : 's'} · ${fmt(sum(es).kcal)} kcal` : '';
  const row = e => `<button class="item" data-e="${esc(e.id)}"><span class="ic art-ic">${artOf(e)}</span><span class="tx"><span class="nm">${esc(e.name || 'Meal')}</span><span class="mt">${esc(timeOf(e.t))}${e.qty ? ' · ' + esc(e.qty) : ''}</span></span><span class="kc num">${fmt(e.kcal)}<small>P ${n0(e.p)} · C ${n0(e.c)} · F ${n0(e.f)}</small></span></button>`;
  $('#log').innerHTML = MEALS.map(([mk, l, c]) => { const g = es.filter(e => mealOf(e) === mk);
    return `<div class="mg"><div class="mgh"><span class="l"><i style="background:${cv(c)}"></i>${l}</span><span class="r"><span class="num">${g.length ? fmt(sum(g).kcal) + ' kcal' : ''}</span><button class="add" data-addm="${mk}" aria-label="Add to ${l}">${ICON.plus}</button></span></div>${g.length ? `<div class="list">${g.map(row).join('')}</div>` : ''}</div>`; }).join('')
    + (es.length ? '' : '<p class="note" style="text-align:center;margin-top:14px">Nothing logged yet. Tap + to add your first meal.</p>');
}
function renderNudge() {
  const el = $('#nudge'), st = S.settings, n = Object.values(S.days).filter(d => d.entries.length).length, last = st.lastBackup || 0;
  const due = S.sel === todayKey() && n >= 5 && Date.now() - last > 14 * 864e5 && (!st.bkSnooze || Date.now() - st.bkSnooze > 3 * 864e5);
  el.innerHTML = due ? `<div class="nudge"><span class="ic">${ICON.shield}</span><span class="tx">${last ? 'Last backup was ' + ago(last) + '.' : 'Your data lives only on this phone.'} Back it up?</span><button class="btn soft sm" id="nd-go">Back up</button><button class="icb" id="nd-x" aria-label="Later" style="width:34px;height:34px;background:var(--c2)">✕</button></div>` : '';
  if (due) { $('#nd-go').onclick = exportJSON; $('#nd-x').onclick = () => { st.bkSnooze = Date.now(); saveSettings(); renderNudge(); }; }
}

/* ---------- up next ---------- */
let nxPage = 0, nxSig = '', nxShown = [];
const nxMeal = () => upcomingSlot(todayKey()) || 'snack';
const nxSlot = () => { const m = nxMeal(); return m === 'breakfast' ? 'b' : m === 'snack' ? 's' : 'm'; };
const nxSlotName = () => ({ breakfast: 'breakfast', lunch: 'lunch', dinner: 'dinner', snack: 'a snack' })[nxMeal()];
const nxLeft = () => { const k = S.sel, t = tgt(k), s = sum(day(k).entries); return { kcal: t.kcal - s.kcal, p: t.p - s.p }; };
function nxRank(L) {
  const slot = nxSlot(), cut = L.p > 10, cap = Math.max(L.kcal, 0) * 1.08 + 40;
  const mine = S.foods.filter(f => f.basis !== '100g' && +f.kcal > 0).map(f => ({ name: String(f.name || 'Food'), serving: f.serving || '1 serving', kcal: +f.kcal, p: +f.p || 0, c: +f.c || 0, f: +f.f || 0, w: 'bms', mine: true }));
  const own = new Set(mine.map(x => x.name.toLowerCase()));
  return [...mine, ...BUILTIN.filter(x => !own.has(x.name.toLowerCase()))].filter(x => x.kcal <= cap).map(x => {
    const pd = x.p * 4 / Math.max(x.kcal, 40), fill = Math.min(x.p, Math.max(L.p, 0)) / Math.max(L.p, 1), use = x.kcal / Math.max(L.kcal, 1);
    let s = (cut ? 3 * pd + 1.2 * fill : 0.6 * pd) + (x.w.includes(slot) ? 1 : 0) + (x.mine ? 0.4 : 0);
    if (slot === 'm' && L.kcal > 450 && use < 0.2) s -= 0.6;
    if (x.kcal < 20 && L.kcal > 150) s -= 2;
    return { ...x, s };
  }).sort((a, b) => b.s - a.s);
}
function renderIdeas() {
  const k = todayKey(), L = nxLeft(), sig = k + ':' + day(k).entries.length + ':' + n0(L.kcal) + ':' + n0(L.p);
  if (sig !== nxSig) { if (nxSig) nxPage = 0; nxSig = sig; }
  const pool = nxRank(L).slice(0, 12), pages = Math.max(1, Math.ceil(pool.length / 2)), list = pool.slice((nxPage % pages) * 2, (nxPage % pages) * 2 + 2); nxShown = list;
  const slot = upcomingSlot(k) || 'snack';
  $('#nx-t').innerHTML = `Ideas for ${slot === 'snack' ? 'a snack' : mealName(slot).toLowerCase()}${list.length ? ` <small>· ${list.length} pick${list.length === 1 ? '' : 's'}</small>` : ''}`;
  $('#nx-more').classList.toggle('hidden', pool.length <= 2);
  $('#nx').innerHTML = list.length ? list.map((x, i) => `<button class="idea" data-nx="${i}" aria-label="${esc(x.name)}"><span class="mc-t"><b>${esc(x.name)}</b><small>${kc(x.kcal)} kcal · P ${n0(x.p)} g</small></span>${art(artKey({ name: x.name, meal: slot }), 'mc-a')}<span class="ck add" data-nxa="${i}" role="button" aria-label="Add ${esc(x.name)}">${ICON.plus}</span></button>`).join('')
    : `<div class="mempty"><span><b>Nothing in the list fits what's left</b><small>Tap + to key in your own food.</small></span></div>`; }
$('#nx-more').onclick = () => { nxPage++; renderIdeas(); };
$('#nx').onclick = e => {
  const a = e.target.closest('[data-nxa]'), b = e.target.closest('[data-nx]'); if (!b) return; const x = nxShown[+b.dataset.nx]; if (!x) return;
  const slot = upcomingSlot(todayKey()) || defMeal();
  if (!a) { openMeal({ mode: 'idea', x, meal: slot }); return; }
  S.sel = todayKey(); b.classList.add('done');
  const en = addEntry({ name: x.name, src: 'food', qty: x.serving, meal: slot, kcal: n0(x.kcal), p: n1(x.p), c: n1(x.c), f: n1(x.f) }, true);
  toast('Added ' + x.name, 'Undo', () => removeEntry(en.k, en.id, true));
};

/* ---------- meal detail ---------- */
let MD = null, mdMac = false;
function openMeal(m) { MD = m; mdMac = false; go('meal'); }
function mdItems() { if (!MD) return []; if (MD.mode === 'meal') return day(MD.k).entries.filter(e => mealOf(e) === MD.meal).sort((a, b) => a.t - b.t);
  const x = MD.x; return [{ name: x.name, kcal: +x.kcal || 0, p: +x.p || 0, c: +x.c || 0, f: +x.f || 0, qty: x.serving || '1 serving', meal: MD.meal }]; }
const mealFoodName = es => es.length === 1 ? String(es[0].name || 'Meal') : es.map(e => String(e.name || 'Meal')).join(' + ').slice(0, 60);
const isFav = es => { const n = mealFoodName(es).toLowerCase(); return S.foods.some(f => String(f.name || '').toLowerCase() === n); };
function renderMeal() { const es = mdItems(); if (!es.length) { setTimeout(goBack, 0); return; }
  const s = sum(es), top = topOf(es), idea = MD.mode === 'idea', more = es.length - 1;
  $('#md-h').textContent = idea ? (MD.meal === 'snack' ? 'Snack idea' : `${mealName(MD.meal)} idea`) : mealName(MD.meal);
  $('#md-art').innerHTML = artOf(top, 'big');
  $('#md-ings').innerHTML = es.slice(0, 5).map(e => `<div class="ing">${artOf(e, 'ci')}<span><b>${esc(e.name || 'Meal')}</b><small>${esc(e.qty || '1 serving')}</small></span></div>`).join('') + (es.length > 5 ? `<div class="ing more">+ ${es.length - 5} more</div>` : '');
  $('#md-n').textContent = idea || !more ? (top.name || 'Meal') : `${top.name || 'Meal'} + ${more} more`;
  $('#md-s').textContent = idea ? (MD.x.mine ? 'From My Foods' : 'Fits what you have left today') : `${es.length} item${es.length === 1 ? '' : 's'} · ${MD.k === todayKey() ? 'Today' : parseKey(MD.k).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}`;
  $('#md-k').textContent = `${kc(s.kcal)} kcal`;
  $('#md-per').textContent = idea ? 'Per serving' : 'Whole meal';
  $('#md-mac').checked = mdMac; $('#md-macs').classList.toggle('hidden', !mdMac);
  const ck = s.c * 4, pk = s.p * 4, fk = s.f * 9, T = ck + pk + fk || 1;
  $('#md-macs').innerHTML = [['carb', 'Carbs', s.c, ck], ['pro', 'Protein', s.p, pk], ['fat', 'Fat', s.f, fk]].map(([c, l, g, v]) => `<div class="mc ${c}"><b class="num">${n0(g)}g</b><span>${l}</span><small class="num">${Math.round(v / T * 100)}%</small></div>`).join('');
  $('#md-list').innerHTML = idea ? '' : `<h2>In this meal</h2><div class="list">${es.map(e => `<button class="item" data-e="${esc(e.id)}"><span class="ic art-ic">${artOf(e)}</span><span class="tx"><span class="nm">${esc(e.name || 'Meal')}</span><span class="mt">${esc(timeOf(e.t))}${e.qty ? ' · ' + esc(e.qty) : ''}</span></span><span class="kc num">${kc(e.kcal)}<small>kcal</small></span></button>`).join('')}</div><p class="note">Tap an item to change or remove it.</p>`;
  $('#md-al').textContent = idea ? `Add to ${mealName(MD.meal)}` : `Add more to ${mealName(MD.meal)}`;
  $('#md-ak').textContent = idea ? `+${kc(s.kcal)} kcal` : '';
  const fav = isFav(es); $('#md-fav').innerHTML = fav ? ICON.heartf : ICON.heart; $('#md-fav').classList.toggle('on', fav); $('#md-fav').setAttribute('aria-label', fav ? 'Saved in My Foods' : 'Save to My Foods'); }
$('#md-mac').onchange = e => { mdMac = e.target.checked; renderMeal(); };
$('#md-list').onclick = e => { const b = e.target.closest('[data-e]'); if (!b || !MD || MD.mode !== 'meal') return; S.sel = MD.k; const en = day(MD.k).entries.find(x => x.id === b.dataset.e); if (en) sheetEntry(en); };
$('#md-add').onclick = () => { if (!MD) return;
  if (MD.mode === 'meal') { S.sel = MD.k; sheetAdd('search', MD.meal); return; }
  const x = MD.x, meal = MD.meal; S.sel = todayKey();
  const en = addEntry({ name: x.name, src: 'food', qty: x.serving, meal, kcal: n0(x.kcal), p: n1(x.p), c: n1(x.c), f: n1(x.f) }, true);
  goBack(); toast(`Added to ${mealName(meal)}`, 'Undo', () => removeEntry(en.k, en.id, true)); };
$('#md-fav').onclick = () => { const es = mdItems(); if (!es.length) return; if (isFav(es)) { toast('Already in My Foods'); return; }
  const s = sum(es); saveAsFood({ name: mealFoodName(es), serving: es.length === 1 ? (es[0].qty || '1 serving') : '1 meal', kcal: n0(s.kcal), p: n1(s.p), c: n1(s.c), f: n1(s.f) }); renderMeal(); toast('Saved to My Foods'); };
$('#md-menu').onclick = () => { const es = mdItems(); if (!es.length) return; const idea = MD.mode === 'idea';
  openSheet(head(idea ? 'This idea' : mealName(MD.meal), 'Close') + `<div class="list">${idea ? '' : `<button class="item" data-mm="day"><span class="ic">${ICON.list}</span><span class="tx"><span class="nm">Open this day</span><span class="mt">Every meal for the day</span></span></button>`}
    <button class="item" data-mm="chat"><span class="ic">${ICON.chat}</span><span class="tx"><span class="nm">Ask Nutrio</span><span class="mt">Type what you ate in the chat</span></span></button></div>`, () => {
    $('#sheet-in').onclick = e => { const b = e.target.closest('[data-mm]'); if (!b) return; closeSheet(); if (b.dataset.mm === 'day') { S.sel = MD.k; go('today'); } else go('chat'); }; }); };

/* ---------- weekly summary ---------- */
function weekSum(start) {
  const t = todayKey(), all = [...Array(7)].map((_, i) => addDays(start, i)), days = all.filter(k => k <= t);
  const lg = days.filter(k => S.days[k] && S.days[k].entries.length).map(k => ({ k, s: sum(S.days[k].entries), tg: tgt(k) }));
  const n = lg.length, av = f => n ? lg.reduce((a, r) => a + r.s[f], 0) / n : 0, ta = f => days.reduce((a, k) => a + tgt(k)[f], 0) / days.length;
  const a1 = avg7(all[6]), a0 = avg7(addDays(all[6], -7));
  return { n, kcal: av('kcal'), tk: ta('kcal'), p: av('p'), tp: ta('p'), onT: lg.filter(r => onTarget(r.s.kcal, r.tg.kcal)).length, ch: a1 != null && a0 != null ? a1 - a0 : null, wo: wkCount(start), g: wGoal() };
}
function renderWeek() {
  const el = $('#wsum'), t = todayKey(), dow = parseKey(t).getDay();
  const start = dow === 0 ? monday(t) : dow === 1 ? addDays(monday(t), -7) : null;
  if (S.sel !== t || !start || S.settings.wkSeen === start) { el.innerHTML = ''; return; }
  const w = weekSum(start); if (!w.n && !w.wo) { el.innerHTML = ''; return; }
  const title = w.onT >= 5 ? 'You crushed this week' : w.n >= 6 ? 'Solid week of logging' : w.n >= 3 ? 'Good week, room to grow' : 'New week, fresh start';
  const pc = w.n && w.p >= w.tp * 0.9 ? 'var(--accT)' : 'inherit', cc = w.ch == null ? 'inherit' : w.ch <= 0 ? 'var(--accT)' : 'var(--fat)';
  el.innerHTML = `<div class="wsum"><div class="eyebrow" style="color:var(--accT)">Week in review · ${esc(fmtD(start))} – ${esc(fmtD(addDays(start, 6)))}</div><h3>${title}</h3><div class="tiles">
   <div class="tile"><span style="color:var(--accT)">Avg calories</span><b class="num">${w.n ? fmt(w.kcal) : '–'}</b><small>target ${fmt(w.tk)} kcal</small></div>
   <div class="tile"><span style="color:var(--pro)">Avg protein</span><b class="num" style="color:${pc}">${w.n ? n0(w.p) + ' g' : '–'}</b><small>target ${n0(w.tp)} g</small></div>
   <div class="tile"><span style="color:var(--carb)">On target</span><b class="num">${w.onT}/${w.n}</b><small>days in your kcal range</small></div>
   <div class="tile"><span style="color:var(--lab)">Days logged</span><b class="num">${w.n}/7</b><small>days with meals</small></div>
   <div class="tile" style="grid-column:1/-1"><span style="color:var(--mute)">Weight change</span><b class="num" style="color:${cc}">${w.ch == null ? '–' : (w.ch > 0 ? '+' : '') + w.ch.toFixed(1) + ' kg'}</b><small>7-day average vs the week before</small></div>
  </div><div class="wsa"><button class="btn soft" id="ws-more">See stats</button><button class="btn pri" id="ws-ok">Got it</button></div></div>`;
  $('#ws-more').onclick = () => { pMode = 'week'; pOff = start === monday(t) ? 0 : -1; go('stats'); };
  $('#ws-ok').onclick = () => { S.settings.wkSeen = start; saveSettings(); renderWeek(); toast('See you next Sunday'); };
}

/* ---------- stats view ---------- */
function area(vals, color, id) { const W = 140, H = 56, pts = vals.map((v, i) => v == null ? null : [i / (vals.length - 1) * W, v]).filter(Boolean);
  if (!pts.length) return `<svg class="ar" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="M0 ${H - 2}H${W}" stroke="var(--c3)" stroke-width="2" stroke-dasharray="3 4" fill="none"/></svg>`;
  const ys = pts.map(p => p[1]), lo = Math.min(...ys), hi = Math.max(...ys), span = hi - lo || Math.max(hi, 1), base = id === 'w' ? lo - span * 0.25 : 0, top = hi + span * 0.15;
  const P = pts.map(([x, v]) => [x, H - 4 - (v - base) / Math.max(top - base, 1e-6) * (H - 10)]);
  let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], cx = (x0 + x1) / 2; d += ` C${cx.toFixed(1)} ${y0.toFixed(1)} ${cx.toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`; }
  const g = 'ag' + id, last = P[P.length - 1], fill = P.length > 1 ? `${d} L${last[0].toFixed(1)} ${H} L${P[0][0].toFixed(1)} ${H} Z` : '';
  return `<svg class="ar" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".32"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${fill ? `<path d="${fill}" fill="url(#${g})"/>` : ''}<path d="${d}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3" fill="${color}" vector-effect="non-scaling-stroke"/></svg>`; }
/* ---------- week view (statement) ---------- */
let pMode = 'week', pOff = 0;
const isoWeek = k => { const d = parseKey(k); d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7); const y1 = new Date(d.getFullYear(), 0, 4); return 1 + Math.round(((d - y1) / 864e5 - 3 + (y1.getDay() + 6) % 7) / 7); };
const MON3 = k => parseKey(k).toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
const DAY3 = k => parseKey(k).toLocaleDateString('en-US', { weekday: 'short' });
const keysFrom = (a, b) => { const out = []; for (let k = a; k <= b && out.length < 400; k = addDays(k, 1)) out.push(k); return out; };
function periodRows() { const t = todayKey(), rows = [];
  if (pMode === 'month') { const d = parseKey(t); d.setDate(1); d.setMonth(d.getMonth() + pOff); const s = keyOf(d), e = keyOf(new Date(d.getFullYear(), d.getMonth() + 1, 0));
    for (let ws = monday(s); ws <= e; ws = addDays(ws, 7)) { const a = ws < s ? s : ws, b = addDays(ws, 6) > e ? e : addDays(ws, 6); rows.push({ lab: `${MON3(a)} ${parseKey(a).getDate()}–${parseKey(b).getDate()}`, ks: keysFrom(a, b), cur: t >= a && t <= b }); }
    return { s, e, rows }; }
  if (pMode === 'year') { const y = new Date().getFullYear() + pOff;
    for (let m = 0; m < 12; m++) { const a = keyOf(new Date(y, m, 1)), b = keyOf(new Date(y, m + 1, 0)); rows.push({ lab: MON3(a), ks: keysFrom(a, b), cur: t >= a && t <= b }); }
    return { s: keyOf(new Date(y, 0, 1)), e: keyOf(new Date(y, 11, 31)), rows }; }
  const s = addDays(monday(t), pOff * 7); for (let i = 0; i < 7; i++) { const k = addDays(s, i); rows.push({ lab: `${DAY3(k).toUpperCase()} ${parseKey(k).getDate()}`, ks: [k], cur: k === t }); }
  return { s, e: addDays(s, 6), rows }; }
const logged = k => !!(S.days[k] && S.days[k].entries.length);
const lateEater = k => (S.days[k] ? S.days[k].entries : []).some(e => { const h = new Date(e.t).getHours(); return h >= 21 || h < 4; });
function aggRow(r, t) { const lg = r.ks.filter(k => k <= t && logged(k)), n = lg.length;
  if (!n) return { n, v: 0, tg: tgt(r.ks[0]).kcal, c: 0, p: 0, f: 0, sum: 0 };
  const a = lg.reduce((o, k) => { const s = sum(S.days[k].entries); o.kcal += s.kcal; o.c += s.c; o.p += s.p; o.f += s.f; o.tg += tgt(k).kcal; return o; }, { kcal: 0, c: 0, p: 0, f: 0, tg: 0 });
  return { n, v: a.kcal / n, tg: a.tg / n, c: a.c / n, p: a.p / n, f: a.f / n, sum: a.kcal }; }
const joinAnd = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' & ' + xs[xs.length - 1];
function renderStats() {
  const st = streak(), ok = counts(todayKey()), t = todayKey();
  $('#st-fire').innerHTML = `<span class="fl ${st ? '' : 'off'}">${ICON.flame}</span><span><b class="num">${st}</b><div class="s">day streak${st && !ok ? ' · log today' : ''}</div></span><span class="w"><b class="num">${stats().best}</b><div class="s">best streak</div></span>`;
  for (const b of $$('#wk-mode [data-pm]')) b.classList.toggle('on', b.dataset.pm === pMode);
  const P = periodRows(), A = P.rows.map(r => aggRow(r, t)), past = keysFrom(P.s, P.e < t ? P.e : t), lgDays = past.filter(logged);
  const total = A.reduce((a, x) => a + x.sum, 0), nD = lgDays.length, onG = lgDays.filter(k => onTarget(sum(S.days[k].entries).kcal, tgt(k).kcal)).length;
  const yr = parseKey(P.e).getFullYear();
  $('#wk-h').textContent = pMode === 'week' ? `Week ${isoWeek(P.s)}` : pMode === 'month' ? parseKey(P.s).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : String(yr);
  $('#wk-r').textContent = `${pMode === 'week' ? `${fmtD(P.s)} – ${fmtD(P.e)}` : pMode === 'month' ? `${nD} day${nD === 1 ? '' : 's'} logged` : `${nD} day${nD === 1 ? '' : 's'} logged`} · ${kc(total)} kcal`;
  const mx = Math.max(...A.map(a => Math.max(a.v, a.tg)), 1) * 1.12;
  const rowH = (r, a) => { const over = a.n && a.v > a.tg * 1.05, w = a.v / mx * 100, ck = a.c * 4, pk = a.p * 4, fk = a.f * 9;
    const seg = a.n ? (ck + pk + fk ? [[ck, 'carb'], [pk, 'pro'], [fk, 'fat']].filter(x => x[0] > 0).map(([v, c]) => `<i style="flex:${v.toFixed(1)};background:var(--${c})"></i>`).join('') : '<i style="flex:1;background:var(--acc)"></i>') : '';
    return `<div class="rr${r.cur ? ' cur' : ''}"><span class="rl">${esc(r.lab)}</span><span class="rb"><span class="rf" style="width:${w.toFixed(1)}%">${seg}</span><i class="tk" style="left:${(a.tg / mx * 100).toFixed(1)}%"></i></span><span class="rv">${over ? '<em>OVER</em>' : ''}${a.n ? kc(a.v) : '–'}</span></div>`; };
  const ttl = { week: 'WEEKLY', month: 'MONTHLY', year: 'YEARLY' }[pMode], col = { week: 'DAY', month: 'WEEK', year: 'MONTH' }[pMode];
  $('#rcpt').innerHTML = `<div class="rc-h"><button data-po="-1" aria-label="Earlier">${ICON.left}</button><span>${ttl} STATEMENT</span><button data-po="1" aria-label="Later"${pOff >= 0 ? ' disabled' : ''}>${ICON.right}</button></div>
    <div class="rc-c"><span>${col}</span><span>${pMode === 'week' ? 'KCAL' : 'AVG KCAL'}</span></div>${P.rows.map((r, i) => rowH(r, A[i])).join('')}
    <div class="rc-d"></div>
    <div class="rc-t"><span>TOTAL</span><b class="num">${kc(total)}</b></div>
    <div class="rc-t"><span>AVERAGE / DAY</span><b class="num">${nD ? kc(total / nD) : '–'}</b></div>
    <div class="rc-t"><span>ON GOAL</span><b class="num">${onG} / ${past.length} DAYS</b></div>
    <div class="rc-l"><span><i style="background:var(--carb)"></i>Carbs</span><span><i style="background:var(--pro)"></i>Protein</span><span><i style="background:var(--fat)"></i>Fat</span><span><i class="tkl"></i>Target</span></div>`;
  /* note */
  const overDays = lgDays.filter(k => sum(S.days[k].entries).kcal > tgt(k).kcal * 1.05), late = overDays.filter(lateEater).length;
  let m, ic;
  if (!nD) { m = "Log a few days and I'll point out patterns here."; ic = ['oats', 'rice', 'fruit']; }
  else if (!overDays.length) { m = `No day went over. ${onG} of ${nD} logged day${nD === 1 ? ' was' : 's were'} on goal.`; ic = ['greens', 'fruit', 'fish']; }
  else { const what = pMode === 'week' ? `${joinAnd(overDays.map(DAY3))} went over.` : `${overDays.length} day${overDays.length === 1 ? '' : 's'} went over.`;
    const lt = !late ? '' : late === overDays.length ? (late === 1 ? ' It had food after 9 PM.' : late === 2 ? ' Both had food after 9 PM.' : ' All of them had food after 9 PM.') : ` ${late} of them had food after 9 PM.`;
    m = what + lt; ic = late ? ['night', 'cup', 'bread', 'cookie'] : ['rice', 'noodle', 'cake']; }
  $('#wk-note').innerHTML = `<span class="cn-h">${ICON.spark}Note from Nutrio</span><p>${esc(m)}</p><span class="cn-i">${ic.map(x => art(x, 'ci')).join('')}</span>`;
  const cw = curW(), ws = keysFrom(addDays(t, -20), t).map(k => S.days[k] && S.days[k].weight ? +S.days[k].weight : null);
  $('#wk-w').innerHTML = `<span class="wl">Weight</span><b class="num">${cw == null ? '–' : n1(cw).toFixed(1)}<small> kg</small></b><span class="sp">${area(ws, 'var(--fat)', 'w')}</span><small class="ws">${cw == null ? 'Tap to log' : '7-day average'}</small>`;
  const list = earned(), got = list.filter(x => x.ok).length;
  $('#bd-c').textContent = `${got} of ${list.length} unlocked`;
  $('#badges').innerHTML = list.map(({ b, v, ok }) => `<div class="bd ${ok ? '' : 'off'}"><div class="medal" style="background:${cs(b[5])};color:${cv(b[5])}">${b[6]}</div><b>${esc(b[1])}</b><small>${esc(b[2])}</small>${ok ? '' : `<div class="pbar"><i style="width:${Math.max(0, Math.min(100, v / b[4] * 100))}%"></i></div>`}</div>`).join('');
}
$('#wk-mode').onclick = e => { const b = e.target.closest('[data-pm]'); if (!b) return; if (b.dataset.pm === 'day') { S.sel = todayKey(); go('today'); return; } pMode = b.dataset.pm; pOff = 0; renderStats(); };
$('#rcpt').onclick = e => { const b = e.target.closest('[data-po]'); if (!b || b.disabled) return; pOff = Math.min(0, pOff + +b.dataset.po); renderStats(); };
$('#wk-w').onclick = () => go('body');
$('#wk-menu').onclick = sheetMenu;
const MILES = [3, 7, 14, 30, 60, 100];
function sheetStreak() {
  const t = todayKey(), st = streak(), ok = counts(t), s = stats(), W = wStreak(), nx = MILES.find(m => m > st), pv = [...MILES].reverse().find(m => m <= st) || 0;
  const nb = nx ? BADGES.find(b => b[0] === 'st' + nx) : null;
  const msg = ok ? 'Today counts. Your streak is safe until tomorrow.' : st ? `Log today to keep your ${st}-day streak alive.` : 'Log 2 meals today to light a new streak.';
  const d14 = [...Array(14)].map((_, i) => addDays(t, i - 13)), m = monday(t), wk = [...Array(7)].map((_, i) => addDays(m, i)), left = W.g - W.cur;
  const dot = k => `<div><i class="${counts(k) ? 'on' : ''}${k === t && !counts(k) ? ' now' : ''}"></i>${esc(DOW(k))}</div>`;
  openSheet(head('Streaks', 'Done') + `<div class="card hero2"><div class="fl ${st ? '' : 'off'}">${ICON.flame}</div><div class="n num">${st}</div><div class="lbl">day logging streak</div><p class="note" style="margin:8px 0 0;font-size:14px">${msg}</p></div>
   <div class="tiles"><div class="tile"><span style="color:var(--fat)">Best streak</span><b class="num">${s.best}</b><small>days in a row</small></div>
    <div class="tile"><span style="color:var(--mute)">Next badge</span><b class="num">${nx ? nx - st : '–'}</b><small>${nb ? `day${nx - st === 1 ? '' : 's'} to ${esc(nb[1])}` : 'You have them all'}</small>${nx ? `<div class="pbar" style="width:100%;margin-top:8px"><i style="width:${Math.round((st - pv) / (nx - pv) * 100)}%"></i></div>` : ''}</div></div>
   <div class="card" style="margin-top:10px"><b class="d">Last 14 days</b><div class="dots">${d14.map(dot).join('')}</div></div>
   <p class="note">A day counts when you log at least 2 meals, or half your calories.</p>
   <div class="sh-acts"><button class="btn pri" data-x="close">Keep it going</button></div>`);
}
function confetti() { const box = document.createElement('div'), C = ['--acc', '--fat', '--carb', '--pro', '--lab']; box.className = 'cf'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = [...Array(44)].map(() => `<i style="left:${(Math.random() * 100).toFixed(1)}%;background:var(${C[Math.floor(Math.random() * C.length)]});--dx:${Math.round((Math.random() - .5) * 180)}px;--r:${Math.round(Math.random() * 720 - 360)}deg;animation-delay:${(Math.random() * .4).toFixed(2)}s"></i>`).join('');
  document.body.appendChild(box); setTimeout(() => box.remove(), 3000); }
function celebrate(b, more) {
  if (!b) return; if ($('#sheet').classList.contains('show')) { toast('Badge unlocked: ' + b[1]); return; }
  openSheet(head('Badge unlocked', 'Close') + `<div class="card hero2" style="padding:26px 16px"><div class="medal big" style="background:${cs(b[5])};color:${cv(b[5])}">${b[6]}</div><div class="d" style="font-size:28px;font-weight:800;margin-top:12px">${esc(b[1])}</div><div class="lbl">${esc(b[2])}</div>${more ? `<p class="note">Plus ${more} more on the Week page.</p>` : ''}</div>
   <div class="sh-acts"><button class="btn pri" data-x="close">${b[0].startsWith('st') ? 'Keep the fire going' : 'Nice'}</button></div>`);
  confetti();
}

/* ---------- foods + history view ---------- */
const foodSub = f => f.basis === '100g' ? 'per 100 g' : esc(f.serving || '1 serving');
let fMode = 'foods', hFilter = 'all', hDays = 30;
function renderFoods() {
  for (const b of $$('#f-mode button')) b.classList.toggle('on', b.dataset.fm === fMode);
  const h = fMode === 'hist'; $('#fv-foods').classList.toggle('hidden', h); $('#fv-hist').classList.toggle('hidden', !h); $('#f-new').classList.toggle('hidden', h);
  $('#f-h').textContent = h ? 'History' : 'My Foods'; $('#f-sub').textContent = h ? 'Everything you ate before' : 'Saved for quick logging';
  if (h) { renderHist(); return; }
  const q = $('#f-q').value.trim().toLowerCase();
  const fs = S.foods.filter(f => !q || String(f.name).toLowerCase().includes(q)).sort((a, b) => String(a.name).localeCompare(String(b.name)));
  $('#foods').innerHTML = fs.length ? fs.map(f => `<button class="item" data-f="${esc(f.id)}"><span class="ic ${f.src === 'label' ? 'label' : 'mine'}">${f.src === 'label' ? ICON.label : ICON.star}</span><span class="tx"><span class="nm">${esc(f.name)}</span><span class="mt">${foodSub(f)}</span></span><span class="kc num">${fmt(f.kcal)}<small>P ${n0(f.p)} · C ${n0(f.c)} · F ${n0(f.f)}</small></span></button>`).join('')
    : `<div class="empty">${q ? 'No match.' : 'No saved foods yet.<br>Tap + up top to add one, or turn on "Save to My Foods" when you log.'}</div>`;
}
function renderHist() {
  $('#h-f').innerHTML = [['all', 'All', null], ...MEALS].map(([k, l, c]) => `<button data-hf="${k}" class="${k === hFilter ? 'on' : ''}">${c ? `<i style="background:${cv(c)}"></i>` : ''}${l}</button>`).join('');
  const keys = Object.keys(S.days).filter(k => S.days[k].entries.length).sort().reverse(), rows = [];
  for (const k of keys) { const es = S.days[k].entries.filter(e => hFilter === 'all' || mealOf(e) === hFilter).sort((a, b) => a.t - b.t); if (es.length) rows.push([k, es]); }
  const t = todayKey(), lab = k => k === t ? 'Today' : k === addDays(t, -1) ? 'Yesterday' : parseKey(k).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
  $('#hist').innerHTML = rows.length ? rows.slice(0, hDays).map(([k, es]) => `<div class="mg"><div class="mgh"><span class="l">${esc(lab(k))}</span><span class="r num">${fmt(sum(es).kcal)} kcal${hFilter === 'all' ? ` · ${n0(sum(es).p)} g P` : ''}</span></div><div class="list">${es.map(e => `<div class="item"><span class="ic ${esc(e.src)}">${ICON[e.src] || ICON.manual}</span><span class="tx"><span class="nm">${esc(e.name || 'Meal')}</span><span class="mt">${mealName(mealOf(e))} · ${esc(timeOf(e.t))}${e.qty ? ' · ' + esc(e.qty) : ''}</span></span><span class="kc num">${fmt(e.kcal)}<small>P ${n0(e.p)} · C ${n0(e.c)} · F ${n0(e.f)}</small></span></div>`).join('')}</div></div>`).join('')
    : `<div class="list"><div class="empty">${hFilter === 'all' ? 'No meals logged yet.' : 'No ' + mealName(hFilter).toLowerCase() + ' logged yet.'}</div></div>`;
  $('#h-more').classList.toggle('hidden', rows.length <= hDays);
}

/* ---------- body view ---------- */
function renderBody() {
  renderGoal();
  const wd = $('#w-date'); if (!wd.value) wd.value = todayKey();
  const cur = S.days[wd.value]; if (document.activeElement !== $('#w-kg')) { const lw0 = latestWeight(); $('#w-kg').value = cur && cur.weight ? cur.weight : ''; $('#w-kg').placeholder = lw0 ? n1(lw0.weight).toFixed(1) : '75.0'; }
  const lw = latestWeight(), t = todayKey(), a1 = avg7(t), a0 = avg7(addDays(t, -7)), ch = a1 != null && a0 != null ? a1 - a0 : null;
  const show = a1 != null ? a1 : lw ? +lw.weight : null;
  $('#cw-v').innerHTML = show != null ? `${show.toFixed(1)}<small> kg</small>` : '–';
  const cc = $('#cw-ch'); cc.textContent = ch == null ? (lw ? 'Last ' + fmtD(lw.date) : 'No weigh-in yet') : `${ch > 0 ? '+' : ''}${ch.toFixed(1)} kg this week`;
  cc.style.background = ch == null ? 'var(--c2)' : ch <= 0 ? 'var(--accS)' : 'var(--fatS)'; cc.style.color = ch == null ? 'var(--mute)' : ch <= 0 ? 'var(--accT)' : 'var(--fat)';
  const ws = Object.values(S.days).filter(d => d.weight).sort((a, b) => a.date < b.date ? 1 : -1);
  $('#w-list').innerHTML = ws.length ? ws.slice(0, 30).map((d, i) => { const nx = ws[i + 1], df = nx ? d.weight - nx.weight : null;
    return `<button class="item" data-wd="${d.date}" style="min-height:54px"><span class="tx"><span class="nm" style="font-weight:600">${esc(parseKey(d.date).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }))}</span></span><span class="kc num">${n1(d.weight).toFixed(1)} kg${df != null ? `<small style="color:${df <= 0 ? 'var(--accT)' : 'var(--fat)'}">${df > 0 ? '+' : ''}${df.toFixed(1)}</small>` : ''}</span></button>`; }).join('') : '<div class="empty">No weigh-ins yet.</div>';
  const p = prof(); if (!(document.activeElement && document.activeElement.closest && document.activeElement.closest('.pf'))) {
    $('#p-name').value = p.name || ''; $('#p-h').value = p.h || ''; $('#p-a').value = p.age || ''; $('#p-s').value = p.sex || 'm'; $('#p-scale').value = p.scale || 'asia'; $('#p-act').value = String(p.act || 1.55); $('#p-g').value = p.goal || 'lose'; $('#p-wd').value = String(wGoal()); fillRates(p.rate); }
  const c = calc();
  if (!c) { const miss = !lw ? 'your weight' : 'your height and age';
    $('#bmi-card').innerHTML = `<div class="empty" style="padding:12px">Add ${miss} to see your BMI.</div>`;
    $('#sug-card').innerHTML = `<div class="empty" style="padding:12px">Fill in your profile below and Nutrio will suggest daily calories for your goal.</div>`; drawW(); return; }
  const sc = SCALES[c.scale], min = 15, max = 35, pos = v => Math.max(0, Math.min(100, (v - min) / (max - min) * 100));
  let prev = min; const segs = sc.map(([lim, , col]) => { const e = Math.min(lim, max), w = pos(e) - pos(prev); prev = e; return `<i style="width:${w}%;background:${cv(col)};opacity:.85"></i>`; }).join('');
  $('#bmi-card').innerHTML = `<div class="row" style="justify-content:space-between;align-items:baseline"><div class="bigw num" style="font-size:46px">${c.bmi.toFixed(1)}</div><span class="tag" style="background:${cs(c.cat[2])};color:${cv(c.cat[2])}">${c.cat[1]}</span></div>
    <div class="gwrap"><div class="gauge">${segs}</div><div class="gpin" style="left:${pos(c.bmi)}%"></div></div>
    <div class="gl"><span>15</span><span>${c.scale === 'asia' ? 'Asian scale (Malaysia)' : 'WHO scale'}</span><span>35</span></div>
    <p class="note" style="margin:10px 0 0">Healthy weight for your height: <b class="num">${c.lo.toFixed(1)}–${c.hi.toFixed(1)} kg</b>. BMI can't tell muscle from fat, so read it with your trend.</p>`;
  const T = S.settings.targets, one = Math.round(c.daily / 10) * 10, single = isSingle(), so = singleT();
  const same = single ? (Math.abs(so.kcal - one) <= 20 && so.p === c.pr && so.f === c.fat) : (T.rest && T.workout && Math.abs(T.rest.kcal - c.rest) <= 20 && Math.abs(T.workout.kcal - c.work) <= 20 && T.rest.p === c.pr && T.rest.f === c.fat);
  const gl = c.goal === 'lose' ? `lose ${c.rate} kg a week` : c.goal === 'gain' ? `gain ${c.rate} kg a week` : 'stay at your weight';
  const tile = (l, v, s2, col) => `<div class="tile" style="background:${cs(col)};border:0"><span style="color:${cv(col)}">${l}</span><b class="num">${v}</b><small>${s2}</small></div>`;
  $('#sug-card').innerHTML = `<div class="eyebrow" style="text-transform:none">To ${gl}</div><div class="tiles">${single ? tile('Every day', fmt(one), 'kcal', 'acc') + tile('Carbs', carbsOf({ kcal: one, p: c.pr, f: c.fat }) + ' g', "what's left", 'fat') : tile('Rest day', fmt(c.rest), 'kcal', 'acc') + tile('Workout day', fmt(c.work), 'kcal', 'fat')}
    ${tile('Protein', c.pr + ' g', (c.goal === 'lose' ? '2.0' : '1.8') + ' g per kg', 'pro')}${tile('Fat', c.fat + ' g', '0.8 g per kg', 'carb')}</div>
    <p class="note" style="margin:10px 2px 0">Burn at rest (BMR) ${fmt(c.bmr)} kcal · Daily burn ${fmt(c.tdee)} kcal${c.floored ? ' · Raised to a safe minimum' : ''}</p>
    <div class="sh-acts">${same ? '<button class="btn soft" disabled>These are your current targets</button>' : '<button class="btn pri" id="use-t">Use these targets</button>'}</div>`;
  const u = $('#use-t'); if (u) u.onclick = () => { if (single) S.settings.targets = { ...S.settings.targets, single: { kcal: one, p: c.pr, f: c.fat } }; else S.settings.targets = { ...S.settings.targets, rest: { kcal: c.rest, p: c.pr, f: c.fat }, workout: { kcal: c.work, p: c.pr, f: c.fat } }; saveSettings(); render(); toast('Targets updated'); };
  drawW();
}
function fillRates(sel) { const g = $('#p-g').value, r = RATES[g], el = $('#p-r'); el.innerHTML = r.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
  el.value = String(r.some(x => x[0] == sel) ? sel : r[Math.min(1, r.length - 1)][0]); el.disabled = g === 'keep'; }
function drawW() {
  const s = $('#w-fig svg'), W = s.clientWidth || 320, H = s.clientHeight || 200;
  const t = todayKey(), pts = []; for (let i = 29; i >= 0; i--) { const k = addDays(t, -i), d = S.days[k]; pts.push({ i: 29 - i, k, w: d && d.weight ? +d.weight : null }); }
  const av = pts.map((p, j) => { const v = pts.slice(Math.max(0, j - 6), j + 1).filter(x => x.w).map(x => x.w); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; });
  const all = pts.filter(p => p.w).map(p => p.w);
  $('#w-rng').textContent = all.length ? `${Math.min(...all).toFixed(1)}–${Math.max(...all).toFixed(1)} kg` : '';
  if (!all.length) { s.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="var(--mute)" font-size="14" font-weight="600">Your weigh-ins will show here</text>`; return; }
  let lo = Math.min(...all), hi = Math.max(...all); if (hi - lo < 2) { const m = (hi + lo) / 2; lo = m - 1; hi = m + 1; }
  const L = 36, R = 8, T = 10, B = 22, x = i => L + i / 29 * (W - L - R), y = v => T + (hi - v) / (hi - lo) * (H - T - B);
  let g = `<defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accT);stop-opacity:.35"/><stop offset="1" style="stop-color:var(--accT);stop-opacity:0"/></linearGradient></defs>`;
  g += [lo, (lo + hi) / 2, hi].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--mute)" font-weight="600">${v.toFixed(1)}</text>`).join('');
  const path = av.map((v, j) => v == null ? null : [x(j), y(v)]).filter(Boolean);
  if (path.length > 1) { const d = 'M' + path.map(p => p.map(n => n.toFixed(1)).join(',')).join('L');
    g += `<path d="${d}L${path[path.length - 1][0].toFixed(1)},${H - B}L${path[0][0].toFixed(1)},${H - B}Z" fill="url(#wg)"/><path d="${d}" fill="none" stroke="var(--accT)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; }
  g += pts.filter(p => p.w).map(p => `<circle cx="${x(p.i).toFixed(1)}" cy="${y(p.w).toFixed(1)}" r="3.2" fill="var(--mute)" opacity=".5"/>`).join('');
  g += [0, 15, 29].map(i => `<text x="${x(i)}" y="${H - 5}" text-anchor="${i === 0 ? 'start' : i === 29 ? 'end' : 'middle'}" font-size="11" font-weight="600" fill="var(--mute)">${esc(fmtD(pts[i].k))}</text>`).join('');
  s.innerHTML = g;
}
if (window.ResizeObserver) new ResizeObserver(() => { if (S.view === 'body') drawW(); }).observe($('#w-fig'));

/* ---------- goal forecast ---------- */
const dDiff = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 864e5);
const curW = () => { const a = avg7(todayKey()); if (a != null) return a; const l = latestWeight(); return l ? +l.weight : null; };
const goalDate = k => { const d = parseKey(k), o = { day: 'numeric', month: 'short' }; if (d.getFullYear() !== new Date().getFullYear()) o.year = 'numeric'; return d.toLocaleDateString('en-US', o); };
const inDays = d => d < 14 ? `${d} day${d === 1 ? '' : 's'}` : d < 70 ? `${Math.round(d / 7)} weeks` : `${Math.round(d / 30.4)} months`;
function wTrend() {
  const t = todayKey(), from = addDays(t, -27), ws = Object.keys(S.days).filter(k => k >= from && k <= t && S.days[k].weight).sort();
  const span = ws.length ? dDiff(ws[0], t) : 0, last = ws.length ? dDiff(ws[ws.length - 1], t) : null;
  if (ws.length < 5 || span < 10 || last > 7) return { need: true, n: ws.length, span, last };
  const xs = ws.map(k => dDiff(ws[0], k)), ys = ws.map(k => +S.days[k].weight), n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; }
  const slope = sxx ? sxy / sxx : 0;
  const kc = []; for (let k = ws[0]; k < t; k = addDays(k, 1)) { const d = S.days[k]; if (d && d.entries.length) kc.push(sum(d.entries).kcal); }
  let burn = kc.length >= 7 ? kc.reduce((a, b) => a + b, 0) / kc.length - slope * 7700 : null; if (burn != null && (burn < 1000 || burn > 5000)) burn = null;
  return { need: false, n, span, wk: slope * 7, burn, logDays: kc.length };
}
function renderGoal() {
  const el = $('#goal-card'), p = prof(), g = +p.goalKg || null, cur = curW(), tr = wTrend(), t = todayKey(), plan = +p.rate || 0;
  const reached = g != null && cur != null && Math.abs(g - cur) <= 0.3;
  const want = g != null && cur != null ? (reached ? 0 : Math.sign(g - cur)) : p.goal === 'lose' ? -1 : p.goal === 'gain' ? 1 : 0;
  const kgw = v => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(2)}`;
  let h = '';
  if (g == null) h += `<div class="row" style="justify-content:space-between"><div><div class="eyebrow" style="text-transform:none">Goal weight</div><div class="bigw" style="font-size:36px">Not set</div></div><button class="btn soft sm" id="g-set">Set goal</button></div><p class="note" style="margin:8px 2px 0">Set a goal weight and Nutrio will forecast the date you get there.</p>`;
  else { const from = +p.goalFrom || null, dir = from != null ? Math.sign(from - g) : 0, tot = from != null ? Math.abs(from - g) : 0, done = dir && cur != null ? Math.max(0, Math.min(tot, (from - cur) * dir)) : 0;
    h += `<div class="row" style="justify-content:space-between"><div><div class="eyebrow" style="text-transform:none">Goal weight</div><div class="bigw num" style="font-size:40px">${n1(g).toFixed(1)}<small> kg</small></div></div><button class="btn soft sm" id="g-set">Edit</button></div>`;
    if (tot > 0.3 && cur != null) h += `<div class="cap" style="height:10px;margin-top:14px;background:var(--c2)"><i style="width:${done / tot * 100}%;background:linear-gradient(90deg,var(--acc),var(--acc2))"></i></div><div class="gl" style="margin-top:6px"><span class="num">${done.toFixed(1)} kg done</span><span class="num">${Math.max(0, (cur - g) * dir).toFixed(1)} kg to go</span></div>`; }
  if (tr.need) { const msg = tr.n === 0 ? 'Log your weight a few times a week and Nutrio will show your trend here.' : tr.last > 7 ? `Your last weigh-in was ${tr.last} days ago. Weigh in again to refresh your forecast.` : `Nutrio needs at least 5 weigh-ins over 10 days or more. You have ${tr.n} over ${tr.span} day${tr.span === 1 ? '' : 's'} so far.`;
    h += `<div class="callout" style="background:var(--c2)"><b>Needs a few more days</b>${msg}</div>`; }
  else {
    const r = tr.wk, pct = cur ? Math.abs(r) / cur * 100 : 0; let eta = '–', etaS = 'set a goal';
    if (g != null && cur != null) { const diff = g - cur;
      if (reached) { eta = 'Reached'; etaS = 'you made it'; }
      else if (r * Math.sign(diff) > 0.1) { const d = Math.round(Math.abs(diff) / Math.abs(r) * 7); if (d > 1095) { eta = '3+ yrs'; etaS = 'at this pace'; } else { eta = goalDate(addDays(t, d)); etaS = 'in about ' + inDays(d); } }
      else { eta = 'Not yet'; etaS = Math.abs(r) <= 0.1 ? 'trend is flat' : 'trend goes the other way'; } }
    h += `<div class="minis"><div><span>Trend</span><b class="num" style="color:${Math.abs(r) <= 0.05 ? 'inherit' : (r < 0) === (want <= 0) ? 'var(--accT)' : 'var(--fat)'}">${kgw(r)}</b><small>kg a week</small></div><div><span>Now</span><b class="num">${cur != null ? cur.toFixed(1) : '–'}</b><small>kg, 7-day avg</small></div><div><span>Goal date</span><b class="num">${esc(eta)}</b><small>${esc(etaS)}</small></div></div>`;
    const a = Math.abs(r).toFixed(2), pl = plan && ((want < 0 && p.goal === 'lose') || (want > 0 && p.goal === 'gain')) ? plan : 0; let st;
    if (reached) st = ['acc', 'You reached your goal', 'Nice work! Set a new goal, or switch your goal to Maintain in your profile to hold it here.'];
    else if (want < 0) {
      if (r > 0.1) st = ['fat', 'Going up while cutting', `Your trend is up ${a} kg a week. Check what might slip through, like drinks, sauces and snacks, or trim about 200 kcal a day.`];
      else if (r > -0.1) st = ['carb', 'Looks stalled', `Your weight has barely moved over ${tr.span} days. Water can hide fat loss for a week or two, so keep going. If it's still flat next week, try 100 to 200 kcal less a day.`];
      else if (pct > 1) st = ['fat', 'Losing fast', `You're dropping ${a} kg a week, more than 1% of your weight. Eating about 200 kcal more a day helps you keep muscle and energy.`];
      else if (pl && -r < pl * 0.6) st = ['carb', 'Slower than plan', `You planned ${pl} kg a week and you're at ${a}. Still progress. Check your logging is complete before you cut more.`];
      else st = ['acc', 'On plan', `Steady loss of ${a} kg a week. Keep doing what you're doing.`];
    } else if (want > 0) {
      if (r < -0.1) st = ['fat', 'Going down while building', `Your trend is down ${a} kg a week. Eat about 200 kcal more a day to start gaining.`];
      else if (r < 0.05) st = ['carb', 'Not gaining yet', 'Your weight is flat. Add about 150 kcal a day and give it two weeks.'];
      else if (pct > 0.5) st = ['carb', 'Gaining fast', `You're gaining ${a} kg a week. Most of a fast gain is fat, so try about 150 kcal less a day.`];
      else st = ['acc', 'On plan', `Steady gain of ${a} kg a week. Keep it up.`];
    } else st = Math.abs(r) > 0.25 ? ['carb', r < 0 ? 'Drifting down' : 'Drifting up', `Your weight is moving ${a} kg a week. Adjust by about 200 kcal a day to hold steady.`] : ['acc', 'Holding steady', 'Your weight is stable. Nice and consistent.'];
    h += `<div class="callout" style="background:${cs(st[0])}"><b style="color:${cv(st[0])}">${st[1]}</b>${st[2]}</div>`;
    if (tr.burn != null) { const tk = tgt(t).kcal, ex = (tk - tr.burn) * 7 / 7700;
      h += `<div class="callout" style="background:var(--labS)"><b style="color:var(--lab)">Your real daily burn</b>About <strong class="num">${fmt(Math.round(tr.burn / 10) * 10)} kcal</strong>, worked out from ${tr.logDays} logged days and your weight trend. At your ${fmt(tk)} kcal target you'd ${Math.abs(ex) < 0.05 ? 'hold steady' : (ex < 0 ? 'lose' : 'gain') + ' about ' + Math.abs(ex).toFixed(2) + ' kg a week'}. This is only right if you log everything you eat.</div>`; }
  }
  if (g != null && cur != null && !reached) { const pl = plan && ((want < 0 && p.goal === 'lose') || (want > 0 && p.goal === 'gain')) ? plan : 0;
    if (pl) { const d = Math.round(Math.abs(g - cur) / pl * 7); h += `<p class="note" style="margin:10px 2px 0">At your planned ${pl} kg a week you'd get there around ${esc(goalDate(addDays(t, d)))}.</p>`; } }
  el.innerHTML = h; $('#g-set').onclick = sheetGoal;
}
function sheetGoal() { const p = prof();
  openSheet(head('Goal weight') + `<div class="f"><label for="g-kg">Goal weight (kg)</label><input id="g-kg" type="number" inputmode="decimal" step="0.1" min="30" max="300" value="${p.goalKg ? esc(p.goalKg) : ''}" placeholder="e.g. 68"></div><p class="note">Pick a weight you'd be happy to hold. Nutrio forecasts the date from your weigh-in trend.</p><div class="sh-acts"><button class="btn pri" id="g-go">Save goal</button>${p.goalKg ? '<button class="btn danger" id="g-del">Clear goal</button>' : ''}</div>`, () => {
    $('#g-go').onclick = () => { const v = parseFloat($('#g-kg').value); if (!(v >= 30 && v <= 300)) { toast('Enter a goal in kg, e.g. 68'); return; }
      const pp = prof(), cur = curW(); if (pp.goalKg !== n1(v) || pp.goalFrom == null) { if (cur != null) pp.goalFrom = n1(cur); else delete pp.goalFrom; } pp.goalKg = n1(v);
      saveSettings(); render(); closeSheet(); toast('Goal saved'); };
    const del = $('#g-del'); if (del) del.onclick = () => { if (del.dataset.sure) { const pp = prof(); delete pp.goalKg; delete pp.goalFrom; saveSettings(); render(); closeSheet(); toast('Goal cleared'); } else { del.dataset.sure = 1; del.textContent = 'Tap again to clear'; } };
  }); }

/* ---------- settings view ---------- */
function applyLook() { const r = document.documentElement; delete r.dataset.skin; delete r.dataset.theme; const m = $('meta[name="theme-color"]'); if (m) m.content = '#f3f7f4'; }
const standalone = () => window.navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
function renderSet() {
  const T = S.settings.targets, single = isSingle(); $('#s-split').checked = !single; $('#s-onewrap').classList.toggle('hidden', !single); $('#s-splitwrap').classList.toggle('hidden', single);
  for (const [key, el] of single ? [['single', '#s-one']] : [['rest', '#s-rest'], ['workout', '#s-work']]) { const t = key === 'single' ? singleT() : (T[key] || DEF[key]);
    $(el).innerHTML = [['kcal', 'Calories'], ['p', 'Protein g'], ['f', 'Fat g']].map(([f, l]) => `<div class="f"><label for="t-${key}-${f}">${l}</label><input id="t-${key}-${f}" data-k="${key}" data-f="${f}" type="number" inputmode="numeric" value="${n0(t[f])}"></div>`).join('');
    $(el + '-c').textContent = `Carbs fill the rest: ${carbsOf(t)} g`; }
  $('#bk-last').textContent = 'last ' + ago(S.settings.lastBackup);
  $('#install').innerHTML = standalone() ? '' : `<div class="card" style="margin-top:4px"><b class="d" style="font-size:18px">Put Nutrio on your home screen</b><ol class="steps"><li>Open this page in Safari.</li><li>Tap Share, then Add to Home Screen.</li><li>Tap Add. Nutrio opens full screen with its own icon.</li></ol><p class="note" style="margin:8px 0 0">Data in Safari and data in the home screen app are kept apart on iPhone, so import your backup inside the home screen app.</p></div>`;
  $('#ver').textContent = VERSION; $('#bk-on').checked = bankOn(); $('#bk-day').value = String(bankDay()); gStatus(); renderLockSet();
}

/* ---------- sheet ---------- */
let onClose = null;
function openSheet(html, after) { onClose && onClose(); onClose = null; $('#sheet-in').innerHTML = html; $('#sheet').classList.add('show'); $('#scrim').classList.add('show'); $('#sheet').scrollTop = 0; after && after(); }
function closeSheet() { $('#sheet').classList.remove('show'); $('#scrim').classList.remove('show'); const f = onClose; onClose = null; f && f(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }
$('#scrim').onclick = closeSheet;
$('#sheet').addEventListener('click', e => { if (e.target.closest('[data-x="close"]')) closeSheet(); });
{ let y0 = null; const sh = $('#sheet'); // swipe down on the grab bar to close
  sh.addEventListener('touchstart', e => { y0 = sh.scrollTop <= 0 && e.target.closest('.grab,.sh-h') ? e.touches[0].clientY : null; }, { passive: true });
  sh.addEventListener('touchmove', e => { if (y0 == null) return; const dy = e.touches[0].clientY - y0; if (dy > 0) { sh.style.transition = 'none'; sh.style.transform = `translateY(${dy}px)`; } }, { passive: true });
  sh.addEventListener('touchend', e => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; sh.style.transition = ''; sh.style.transform = ''; y0 = null; if (dy > 90) closeSheet(); }); }
const head = (t, btn = 'Cancel') => `<div class="sh-h"><h3>${t}</h3><button data-x="close">${btn}</button></div>`;
const macroFields = (v = {}, pre = 'm') => `<div class="grid4">${[['kcal', 'kcal'], ['p', 'Protein g'], ['c', 'Carbs g'], ['f', 'Fat g']].map(([f, l]) => `<div class="f"><label for="${pre}-${f}">${l}</label><input id="${pre}-${f}" type="number" inputmode="decimal" step="any" min="0" value="${v[f] != null && v[f] !== '' ? esc(f === 'kcal' ? n0(v[f]) : n1(v[f])) : ''}"></div>`).join('')}</div>`;
const readMacros = pre => { const g = f => { const x = parseFloat($('#' + pre + '-' + f).value); return isFinite(x) && x >= 0 ? x : 0; }; const o = { p: n1(g('p')), c: n1(g('c')), f: n1(g('f')) }; let k = g('kcal'); if (!k) k = o.p * 4 + o.c * 4 + o.f * 9; o.kcal = n0(k); return o; };
const prevBox = m => [['kcal', m.kcal, 'acc'], ['Protein', m.p + 'g', 'pro'], ['Carbs', m.c + 'g', 'carb'], ['Fat', m.f + 'g', 'fat']].map(([l, v, c]) => `<div style="background:${cs(c)}"><b class="num">${esc(v)}</b><span style="color:${cv(c)}">${l}</span></div>`).join('');

/* ---------- logging ---------- */
function addEntry(e, quiet) { const k = S.sel, d = ensureDay(k);
  e.id = uid(); e.t = k === todayKey() ? Date.now() : parseKey(k).setHours({ breakfast: 8, lunch: 13, snack: 16, dinner: 20 }[e.meal] || 12);
  e.meal = e.meal || defMeal(); d.entries.push(e); saveDay(k); render(); if (!quiet) toast('Added ' + (e.name || 'meal')); return { k, id: e.id }; }
function removeEntry(k, id, silent) { const d = S.days[k]; if (!d) return null; const i = d.entries.findIndex(x => x.id === id); if (i < 0) return null; const [e] = d.entries.splice(i, 1); saveDay(k); render(); if (!silent) toast('Removed ' + (e.name || 'meal')); return e; }
function saveAsFood(o) { S.foods.push({ id: uid(), name: o.name || 'Food', basis: o.basis || 'serving', serving: o.serving || '', kcal: o.kcal, p: o.p, c: o.c, f: o.f, ...(o.g100 ? { g100: o.g100 } : {}), ...(o.servingG ? { servingG: o.servingG } : {}), ...(o.src ? { src: o.src } : {}) }); saveFoods(); }

/* add sheet: search + recent + key in */
function recentFoods() { const seen = new Set(), out = [];
  for (const k of Object.keys(S.days).sort().reverse().slice(0, 45)) for (const e of [...S.days[k].entries].sort((a, b) => b.t - a.t)) { const nm = String(e.name || '').trim(), key = nm.toLowerCase(); if (!nm || seen.has(key)) continue; seen.add(key); out.push({ name: nm, serving: e.qty || '1 serving', kcal: +e.kcal || 0, p: +e.p || 0, c: +e.c || 0, f: +e.f || 0, basis: 'serving', src: e.src, recent: true, last: k }); if (out.length >= 40) return out; }
  return out; }
function sheetAdd(tab, meal) {
  meal = meal || defMeal(); let pool = [];
  openSheet(`<div class="sh-h"><h3>Add to <span id="sheet-meal">${mealName(meal)}</span></h3><button data-x="close">Done</button></div>${mealChips(meal)}
    <div class="seg" id="a-tab" style="margin-bottom:12px"><button data-t="search">Search</button><button data-t="recent">Recent</button><button data-t="manual">Key in</button></div><div id="a-body"></div>`, () => {
    const row = (f, i) => `<button class="item" data-ai="${i}"><span class="ic ${f.builtin ? 'food' : f.recent ? esc(f.src || 'manual') : 'mine'}">${f.builtin ? ICON.food : f.recent ? (ICON[f.src] || ICON.clock) : ICON.star}</span><span class="tx"><span class="nm">${esc(f.name)}</span><span class="mt">${f.recent ? esc(f.serving) + ' · ' + esc(f.last === todayKey() ? 'today' : fmtD(f.last)) : foodSub(f) + (f.builtin ? '' : ' · My food')}</span></span><span class="kc num">${fmt(f.kcal)}<small>P ${n0(f.p)} g</small></span></button>`;
    const draw = t => { for (const b of $$('#a-tab button')) b.classList.toggle('on', b.dataset.t === t);
      if (t === 'manual') {
        $('#a-body').innerHTML = `<div class="f"><label for="a-name">Food name</label><input id="a-name" placeholder="e.g. Nasi lemak ayam" autocomplete="off"></div>${macroFields({}, 'a')}<p class="note">Leave kcal empty and Nutrio works it out from the macros.</p>
          <label class="toggle"><span>Save to My Foods</span><input type="checkbox" id="a-fav"></label><div class="f hidden" id="a-sv" style="margin-top:10px"><label for="a-serv">Serving size</label><input id="a-serv" placeholder="e.g. 1 plate"></div>
          <div class="sh-acts"><button class="btn pri" id="a-go">Add to log</button></div>`;
        $('#a-fav').onchange = e => $('#a-sv').classList.toggle('hidden', !e.target.checked);
        $('#a-go').onclick = () => { const name = $('#a-name').value.trim(), m = readMacros('a'); if (!name && !m.kcal) { toast('Add a name or some numbers'); return; }
          if ($('#a-fav').checked) saveAsFood({ name, ...m, serving: $('#a-serv').value.trim() }); addEntry({ name: name || 'Food', src: 'manual', meal: readMeal(), ...m }); closeSheet(); };
        return; }
      if (t === 'recent') { pool = recentFoods(); $('#a-body').innerHTML = pool.length ? `<div class="list">${pool.map(row).join('')}</div><p class="note">What you ate lately. Tap to log it again.</p>` : '<div class="list"><div class="empty">Nothing logged yet. Your recent meals will show here.</div></div>'; return; }
      $('#a-body').innerHTML = `<label class="search">${ICON.search}<input id="a-q" type="search" placeholder="Search foods" autocomplete="off" aria-label="Search foods"></label><div id="a-list"></div>`;
      const ls = () => { const q = $('#a-q').value.trim().toLowerCase(), m = f => !q || String(f.name).toLowerCase().includes(q);
        const mine = S.foods.filter(m).sort((a, b) => String(a.name).localeCompare(String(b.name))), own = new Set(S.foods.map(f => String(f.name).toLowerCase()));
        const bi = BUILTIN.filter(f => m(f) && !own.has(f.name.toLowerCase())).sort((a, b) => q ? 0 : a.name.localeCompare(b.name));
        pool = [...mine, ...bi];
        $('#a-list').innerHTML = (mine.length ? `<div class="eyebrow" style="margin:4px 6px 8px">My Foods</div><div class="list">${mine.map((f, i) => row(f, i)).join('')}</div>` : '')
          + (bi.length ? `<div class="eyebrow" style="margin:14px 6px 8px">Malaysian favourites</div><div class="list">${bi.map((f, i) => row(f, i + mine.length)).join('')}</div>` : '')
          + (!pool.length ? `<div class="list"><div class="empty">No match for "${esc(q)}".<br><button class="btn soft sm" id="a-kq" style="margin:12px auto 0">Key it in</button></div></div>` : '');
        const kq = $('#a-kq'); if (kq) kq.onclick = () => { draw('manual'); $('#a-name').value = $('#a-q') ? q : ''; }; };
      ls(); $('#a-q').oninput = ls; };
    $('#a-body').onclick = e => { const b = e.target.closest('[data-ai]'); if (!b) return; const f = pool[+b.dataset.ai]; if (f) sheetQty(f, readMeal()); };
    draw(tab || 'search'); $('#a-tab').onclick = e => { const b = e.target.closest('button'); if (b) draw(b.dataset.t); };
  });
}
function sheetQty(f, meal) { if (!f) return;
  const modes = []; if (f.basis !== '100g') modes.push('serving'); if (f.basis === '100g' || f.g100) modes.push('grams'); let mode = modes[0];
  const per100 = f.basis === '100g' ? f : f.g100;
  openSheet(head(esc(f.name), 'Back') + `${modes.length > 1 ? `<div class="seg" id="q-m"><button data-m="serving">Servings</button><button data-m="grams">Grams</button></div>` : ''}
   <div class="f"><label for="q-v" id="q-l"></label><div class="stepper"><button data-s="-1" aria-label="Less">−</button><input id="q-v" type="number" inputmode="decimal" step="any" min="0"><button data-s="1" aria-label="More">+</button></div></div><div class="prev" id="q-p"></div>
   <div style="margin-top:12px">${mealChips(meal || defMeal())}</div>
   <div class="sh-acts"><button class="btn pri" id="q-go">Add to log</button>${f.id && !f.builtin && !f.recent ? '<button class="btn ghost" id="q-ed">Edit this food</button>' : ''}${(f.builtin || f.recent) && !S.foods.some(x => String(x.name).toLowerCase() === String(f.name).toLowerCase()) ? '<button class="btn ghost" id="q-sv">Save to My Foods</button>' : ''}</div>`, () => {
    const calc2 = () => { const v = Math.max(0, parseFloat($('#q-v').value) || 0), src = mode === 'grams' ? per100 : f, r = mode === 'grams' ? v / 100 : v; return { v, m: { kcal: n0(src.kcal * r), p: n1(src.p * r), c: n1(src.c * r), f: n1(src.f * r) } }; };
    const pv = () => { $('#q-p').innerHTML = prevBox(calc2().m); };
    const setMode = m => { mode = m; for (const b of $$('#q-m button')) b.classList.toggle('on', b.dataset.m === m); $('#q-l').textContent = m === 'grams' ? 'Weight (g)' : 'Servings' + (f.serving ? ' · ' + f.serving : ''); $('#q-v').value = m === 'grams' ? (f.servingG || 100) : 1; pv(); };
    $('#q-v').oninput = pv; const qm = $('#q-m'); if (qm) qm.onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };
    for (const b of $$('[data-s]')) b.onclick = () => { const st = mode === 'grams' ? 10 : 0.5; $('#q-v').value = Math.max(0, n1((parseFloat($('#q-v').value) || 0) + st * b.dataset.s)); pv(); };
    setMode(mode);
    $('#q-go').onclick = () => { const { v, m } = calc2(); if (!v) { toast('Set an amount first'); return; }
      const src = f.recent ? (f.src || 'food') : f.src === 'label' ? 'label' : 'food';
      addEntry({ name: f.name, meal: readMeal(), src, qty: mode === 'grams' ? `${n0(v)} g` : v === 1 ? (f.serving || '1 serving') : `${n1(v)} × ${f.serving || 'serving'}`, ...m }); closeSheet(); };
    const ed = $('#q-ed'); if (ed) ed.onclick = () => sheetFood(f);
    const svb = $('#q-sv'); if (svb) svb.onclick = () => { saveAsFood({ name: f.name, serving: f.serving, kcal: f.kcal, p: f.p, c: f.c, f: f.f }); svb.remove(); toast('Saved to My Foods'); };
  }); }
function sheetFood(f) { const isNew = !f || !f.id; f = f || { name: '', basis: 'serving', serving: '', kcal: '', p: '', c: '', f: '' }; let basis = f.basis || 'serving';
  openSheet(head(isNew ? 'New food' : 'Edit food') + `<div class="f"><label for="e-name">Food name</label><input id="e-name" value="${esc(f.name)}" placeholder="e.g. Roti canai"></div>
   <div class="f"><label>Numbers are</label><div class="seg" id="e-b"><button data-b="serving">Per serving</button><button data-b="100g">Per 100 g</button></div></div>
   <div class="f" id="e-sv"><label for="e-serv">Serving size</label><input id="e-serv" value="${esc(f.serving || '')}" placeholder="e.g. 1 piece"></div>${macroFields(f, 'e')}
   <div class="sh-acts"><button class="btn pri" id="e-go">Save food</button>${isNew ? '' : '<button class="btn danger" id="e-del">Delete food</button>'}</div>`, () => {
    const db = () => { for (const b of $$('#e-b button')) b.classList.toggle('on', b.dataset.b === basis); $('#e-sv').classList.toggle('hidden', basis === '100g'); }; db();
    $('#e-b').onclick = e => { const b = e.target.closest('button'); if (b) { basis = b.dataset.b; db(); } };
    $('#e-go').onclick = () => { const name = $('#e-name').value.trim(); if (!name) { toast('Give it a name'); return; }
      const o = { ...f, id: f.id || uid(), name, basis, serving: basis === '100g' ? '' : $('#e-serv').value.trim(), ...readMacros('e') }; if (basis === '100g') delete o.g100;
      const ix = S.foods.findIndex(x => x.id === o.id); if (ix < 0) S.foods.push(o); else S.foods[ix] = o; saveFoods(); render(); closeSheet(); toast('Food saved'); };
    const del = $('#e-del'); if (del) del.onclick = () => { const i = S.foods.findIndex(x => x.id === f.id); if (i < 0) return; const [gone] = S.foods.splice(i, 1); saveFoods(); render(); closeSheet();
      toast('Food deleted', 'Undo', () => { S.foods.splice(Math.min(i, S.foods.length), 0, gone); saveFoods(); render(); }); };
  }); }
function sheetEntry(e) { const k = S.sel;
  openSheet(head('Edit meal') + `<div class="f"><label for="n-name">Name</label><input id="n-name" value="${esc(e.name)}"></div>${macroFields(e, 'n')}<div style="margin-top:12px">${mealChips(mealOf(e))}</div>
   <div class="sh-acts"><button class="btn pri" id="n-go">Save changes</button><button class="btn soft" id="n-fav">${ICON.star}Save to My Foods</button><button class="btn danger" id="n-del">Delete</button></div>`, () => {
    const curE = () => { const d = S.days[k]; return d && d.entries.find(x => x.id === e.id); };
    $('#n-go').onclick = () => { const c = curE(); if (c) { Object.assign(c, { name: $('#n-name').value.trim() || c.name, meal: readMeal() }, readMacros('n')); saveDay(k); render(); } closeSheet(); };
    $('#n-fav').onclick = () => { saveAsFood({ name: $('#n-name').value.trim() || e.name, ...readMacros('n'), serving: e.qty || '1 serving' }); closeSheet(); toast('Saved to My Foods'); };
    $('#n-del').onclick = () => { const d = S.days[k]; if (!d) return; const i = d.entries.findIndex(x => x.id === e.id); if (i < 0) { closeSheet(); return; } const [gone] = d.entries.splice(i, 1); saveDay(k); render(); closeSheet();
      toast('Deleted ' + (gone.name || 'meal'), 'Undo', () => { const dd = ensureDay(k); dd.entries.push(gone); saveDay(k); render(); }); };
  }); }

/* ---------- backup ---------- */
async function shareFile(name, text, type) {
  const blob = new Blob([text], { type });
  try { const file = new File([blob], name, { type }); if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return true; } }
  catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); return true;
}
const backupJSON = () => JSON.stringify({ app: 'Nutrio', version: 2, exported: new Date().toISOString(), settings: S.settings, foods: S.foods, days: S.days }, null, 1);
async function exportJSON() { const ok = await shareFile(`nutrio-backup-${todayKey()}.json`, backupJSON(), 'application/json'); if (ok) { S.settings.lastBackup = Date.now(); saveSettings(); render(); toast('Backup ready. Save it to Files.'); } }
function exportCSV() { const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"', rows = [['date', 'day type', 'time', 'meal type', 'meal', 'kcal', 'protein g', 'carbs g', 'fat g', 'weight kg']];
  for (const k of Object.keys(S.days).sort()) { const d = S.days[k]; if (!d.entries.length && d.weight) rows.push([k, dayType(k), '', '', '', '', '', '', '', d.weight]);
    [...d.entries].sort((a, b) => a.t - b.t).forEach((e, i) => rows.push([k, dayType(k), timeOf(e.t), mealOf(e), e.name, e.kcal, e.p, e.c, e.f, i === 0 ? (d.weight || '') : ''])); }
  shareFile(`nutrio-log-${todayKey()}.csv`, rows.map(r => r.map(q).join(',')).join('\n'), 'text/csv'); }
function parseBackup(v) {
  if (!v || typeof v !== 'object' || v.app !== 'Nutrio' || !v.days || typeof v.days !== 'object' || Array.isArray(v.days)) throw new Error('not a Nutrio backup');
  const days = {}; let meals = 0, weights = 0;
  for (const [k, d] of Object.entries(v.days)) { if (!isKey(k) || !d || typeof d !== 'object') continue;
    const entries = (Array.isArray(d.entries) ? d.entries : []).filter(e => e && typeof e === 'object').map(e => ({ id: String(e.id || uid()), t: +e.t || parseKey(k).setHours(12), meal: ['breakfast', 'lunch', 'dinner', 'snack'].includes(e.meal) ? e.meal : undefined, name: String(e.name || 'Meal').slice(0, 120), src: ['photo', 'manual', 'food', 'label'].includes(e.src) ? e.src : 'manual', qty: e.qty ? String(e.qty).slice(0, 80) : '', kcal: n0(e.kcal), p: n1(e.p), c: n1(e.c), f: n1(e.f) }));
    for (const e of entries) if (!e.meal) delete e.meal;
    const w = +d.weight > 0 ? n1(d.weight) : null; meals += entries.length; if (w) weights++;
    days[k] = { kind: 'day', date: k, type: d.type === 'workout' || d.type === 'rest' ? d.type : null, entries, ...(w ? { weight: w } : {}), ...(+d.water > 0 ? { water: Math.min(30, Math.round(+d.water)) } : {}) }; }
  const foods = (Array.isArray(v.foods) ? v.foods : []).filter(f => f && typeof f === 'object' && f.name).map(f => { const o = { id: String(f.id || uid()), name: String(f.name).slice(0, 120), basis: f.basis === '100g' ? '100g' : 'serving', serving: String(f.serving || '').slice(0, 80), kcal: n0(f.kcal), p: n1(f.p), c: n1(f.c), f: n1(f.f) };
    if (f.g100 && typeof f.g100 === 'object') o.g100 = { kcal: n0(f.g100.kcal), p: n1(f.g100.p), c: n1(f.g100.c), f: n1(f.g100.f) }; if (+f.servingG > 0) o.servingG = +f.servingG; if (f.src === 'label') o.src = 'label'; return o; });
  const st = v.settings && typeof v.settings === 'object' ? clone(v.settings) : {};
  const settings = { ...st, kind: 'settings', targets: st.targets && typeof st.targets === 'object' ? st.targets : clone(DEF), profile: st.profile && typeof st.profile === 'object' ? st.profile : {} };
  return { settings, foods, days, meals, weights, n: Object.keys(days).length };
}
function applyBackup(b) {
  S.settings = b.settings; delete S.settings.skin; delete S.settings.theme;
  S.settings.welcomed = true; S.foods = b.foods; S.days = b.days; normalize(); persist(); S.sel = todayKey(); nxSig = ''; lastSt = null; lastOk = null; render(); }
async function importFile(file) {
  let b; try { b = parseBackup(JSON.parse(await file.text())); } catch (e) { toast("That file isn't a Nutrio backup"); return; }
  const has = Object.values(S.days).some(d => d.entries.length || d.weight) || S.foods.length;
  openSheet(head('Import backup') + `<div class="card"><div class="tiles" style="margin-top:0"><div class="tile" style="background:var(--c2);border:0"><span style="color:var(--accT)">Days</span><b class="num">${fmt(b.n)}</b></div><div class="tile" style="background:var(--c2);border:0"><span style="color:var(--pro)">Meals</span><b class="num">${fmt(b.meals)}</b></div><div class="tile" style="background:var(--c2);border:0"><span style="color:var(--carb)">Weigh-ins</span><b class="num">${fmt(b.weights)}</b></div><div class="tile" style="background:var(--c2);border:0"><span style="color:var(--fat)">My Foods</span><b class="num">${fmt(b.foods.length)}</b></div></div></div>
    <p class="note">${has ? 'This replaces everything Nutrio has on this phone right now with what is in the file.' : 'Your targets, profile, badges and history all come across.'}</p>
    <div class="sh-acts"><button class="btn pri" id="im-go">${has ? 'Replace and import' : 'Import'}</button></div>`, () => {
    $('#im-go').onclick = () => { applyBackup(b); closeSheet(); toast(`Imported ${fmt(b.n)} days`); confetti(); }; });
}
$('#x-json').onclick = exportJSON; $('#x-csv').onclick = exportCSV; $('#x-imp').onclick = () => $('#impf').click();
$('#impf').onchange = e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) importFile(f); };

/* ---------- water ---------- */
const wGoalW = () => Math.max(1, Math.min(20, Math.round(+S.settings.waterGoal) || 8));
const waterOf = k => +(S.days[k] && S.days[k].water) || 0;
function addWater(n, k = todayKey()) { const d = ensureDay(k), prev = +d.water || 0; d.water = Math.max(0, Math.min(30, prev + n)); if (!d.water) delete d.water; saveDay(k); render(); return prev; }
function waterStreak() { let k = todayKey(), n = 0; if (waterOf(k) < wGoalW()) k = addDays(k, -1); while (waterOf(k) >= wGoalW() && n < 5000) { n++; k = addDays(k, -1); } return n; }
function renderWater(k) { const w = waterOf(k), g = wGoalW(), el = $('#water'); if (!el) return;
  el.innerHTML = `<div class="wt-h"><div><b class="d">Water</b><span class="num">${w}/${g} glasses</span></div><div class="wt-b"><button id="wt-m" aria-label="One glass less"${w ? '' : ' disabled'}>−</button><button id="wt-p" class="pri" aria-label="Add a glass">+</button></div></div>
   <div class="glasses" aria-hidden="true">${Array.from({ length: Math.max(g, w) }, (_, i) => `<i class="${i < w ? 'on' : ''}"></i>`).join('')}</div>
   <p class="note" style="margin:8px 2px 0">${w >= g ? `Water goal hit. Water streak: ${waterStreak()} day${waterStreak() === 1 ? '' : 's'}.` : `Tap + each time you finish a glass.`}</p>`;
  $('#wt-p').onclick = () => addWater(1, k); $('#wt-m').onclick = () => { if (waterOf(k)) addWater(-1, k); }; }

/* ---------- weekly calorie bank ---------- */
const BANK_CAP = 1000;
const bankOn = () => S.settings.bank !== false;
const bankDay = () => [200, 300, 400, 500].includes(+S.settings.bankDay) ? +S.settings.bankDay : 300;
function bank(k = todayKey()) {
  let saved = 0, spent = 0;
  for (let d = monday(k); d < k; d = addDays(d, 1)) { if (!counts(d)) continue; const diff = tgt(d).kcal - sum(S.days[d].entries).kcal; if (diff > 0) saved += Math.min(bankDay(), diff); else spent += -diff; }
  saved = Math.min(BANK_CAP, saved);
  const before = saved - spent, over = Math.max(0, sum(day(k).entries).kcal - tgt(k).kcal);
  return { saved, spent, before, over, cover: Math.max(0, Math.min(over, before)), bal: before - over };
}
function renderBank(k) { const el = $('#bankrow'); if (!el) return; if (!bankOn() || k !== todayKey()) { el.innerHTML = ''; return; } const b = bank(k);
  el.innerHTML = `<button class="bank" id="bk-open"><span class="ic">${ICON.bank}</span><span class="tx"><span class="nm">Weekly bank: <span class="num">${fmt(b.bal)}</span> kcal</span><span class="mt">${b.cover ? `Bank covers ${fmt(b.cover)} kcal of today's extra` : b.bal < 0 ? 'Over target for the week' : 'Weekday leftovers saved for the weekend'}</span></span></button>`;
  $('#bk-open').onclick = sheetBank; }
function sheetBank() { const t = todayKey(), b = bank(t), rows = [];
  for (let d = monday(t); d <= t; d = addDays(d, 1)) { const has = S.days[d] && S.days[d].entries.length, diff = has ? tgt(d).kcal - sum(S.days[d].entries).kcal : 0;
    let v = '–', c = 'var(--mute)', m = has ? '' : 'Not logged';
    if (d === t) { m = 'Today'; if (has && diff < 0) { v = '−' + fmt(-diff); c = 'var(--fat)'; } else if (has) m = 'Today, counted tomorrow'; }
    else if (has && !counts(d)) m = 'Too little logged, not counted';
    else if (has) { if (diff >= 0) { v = '+' + fmt(Math.min(bankDay(), diff)); c = 'var(--pro)'; m = 'Saved'; } else { v = '−' + fmt(-diff); c = 'var(--fat)'; m = 'Used bank'; } }
    rows.push(`<div class="item"><span class="tx"><span class="nm">${esc(parseKey(d).toLocaleDateString('en-US', { weekday: 'long' }))}</span><span class="mt">${esc(m)}</span></span><b class="num" style="color:${c}">${v}</b></div>`); }
  openSheet(head('Calorie bank', 'Close') + `<div class="card hero2"><div class="n num" style="color:${b.bal < 0 ? 'var(--fat)' : 'var(--accT)'}">${fmt(b.bal)}</div><div class="lbl">kcal in this week's bank</div>
    <p class="note" style="margin:8px 0 0;font-size:14px">Every day you eat under target, up to ${fmt(bankDay())} kcal goes into the bank. When you eat more (a wedding, eating out), the bank covers it first. The bank resets every Monday and holds up to ${fmt(BANK_CAP)} kcal.</p></div>
    <div class="list" style="margin-top:10px">${rows.join('')}</div>
    <p class="note">A day counts when you log at least 2 meals or half your calories. Change the daily limit in Settings.</p>`); }

/* ---------- mamak mode ---------- */
const todayLeft = () => { const k = todayKey(), t = tgt(k), s = sum(day(k).entries); return { kcal: t.kcal - s.kcal, p: t.p - s.p }; };
function shopRank(shop, L) { const own = new Set();
  return shop[2].map(n => BUILTIN.find(b => b.name === n)).filter(x => x && !own.has(x.name) && own.add(x.name)).map(x => {
    const fit = x.kcal <= Math.max(L.kcal, 0) + 30, pd = x.p * 4 / Math.max(x.kcal, 40);
    const s = (fit ? 2 : 0) + 3 * pd + (L.p > 10 ? Math.min(x.p, L.p) / Math.max(L.p, 1) : 0) - (x.kcal < 20 && L.kcal > 150 ? 1.5 : 0) - (fit ? 0 : x.kcal / 2000);
    return { ...x, fit, s }; }).sort((a, b) => b.s - a.s); }
function sheetShop(id) { let cur = SHOPS.some(s => s[0] === id) ? id : SHOPS.some(s => s[0] === S.settings.shop) ? S.settings.shop : 'mamak', pool = [];
  openSheet(head('Eating out', 'Close') + `<div class="mchips" id="sh-t">${SHOPS.map(([k, l]) => `<button data-sh="${k}">${esc(l)}</button>`).join('')}</div><p class="note" id="sh-h" style="margin:0 6px 10px"></p><div class="list" id="sh-l"></div><p class="note">Dishes that fit what's left today go to the top. Calories are rough estimates. Tap to log.</p>`, () => {
    const draw = () => { if (S.settings.shop !== cur) { S.settings.shop = cur; saveSettings(); } for (const b of $$('#sh-t button')) b.classList.toggle('on', b.dataset.sh === cur);
      const L = todayLeft(); pool = shopRank(SHOPS.find(s => s[0] === cur), L);
      $('#sh-h').innerHTML = L.kcal > 0 ? `<b>${fmt(L.kcal)} kcal</b> left today, <b>${n0(Math.max(0, L.p))} g</b> protein to go` : `Today's calories are used up${bankOn() && bank().bal > 0 ? `, but this week's bank has <b>${fmt(bank().bal)} kcal</b>` : ''}`;
      $('#sh-l').innerHTML = pool.map((x, i) => `<button class="item" data-si="${i}"><span class="ic ${x.fit ? 'manual' : 'food'}">${x.fit ? ICON.check : ICON.food}</span><span class="tx"><span class="nm">${esc(x.name)}</span><span class="mt">${esc(x.serving)} · ${x.fit ? 'fits' : 'over what is left'}</span></span><span class="kc num">${fmt(x.kcal)}<small>P ${n0(x.p)} g</small></span></button>`).join(''); };
    $('#sh-t').onclick = e => { const b = e.target.closest('[data-sh]'); if (b) { cur = b.dataset.sh; draw(); } };
    $('#sh-l').onclick = e => { const b = e.target.closest('[data-si]'); const x = b && pool[+b.dataset.si]; if (x) { S.sel = todayKey(); sheetQty(x, defMeal()); } };
    draw(); }); }

/* ---------- copy yesterday ---------- */
function copyY(k) { const y = S.days[addDays(k, -1)]; if (!y || !y.entries.length) return null; const d = ensureDay(k); if (!d.type && y.type) d.type = y.type;
  const base = k === todayKey() ? Date.now() : parseKey(k).setHours(12), ids = [];
  [...y.entries].sort((a, b) => a.t - b.t).forEach((e, i) => { const n = { ...clone(e), meal: mealOf(e), id: uid(), t: base + i }; ids.push(n.id); d.entries.push(n); });
  saveDay(k); render(); return { n: ids.length, ids, kcal: sum(y.entries).kcal }; }

/* ---------- chat: words ---------- */
const SYN = { tea: 'teh', coffee: 'kopi', egg: 'telur', eggs: 'telur', telor: 'telur', chicken: 'ayam', rice: 'nasi', fish: 'ikan', noodle: 'mee', noodles: 'mee', mi: 'mee', mihun: 'bihun', meehoon: 'bihun', beehoon: 'bihun',
  kueh: 'kuih', iced: 'ais', ice: 'ais', fried: 'goreng', soup: 'sup', bread: 'roti', sate: 'satay', banana: 'pisang', apple: 'epal', yoghurt: 'yogurt', kuetiau: 'teow', kuew: 'kuey', maggie: 'maggi', nescafe: 'nescafe' };
const STOP = new Set(['aku', 'saya', 'i', 'tadi', 'baru', 'makan', 'minum', 'dah', 'sudah', 'je', 'jer', 'jek', 'sahaja', 'saja', 'untuk', 'for', 'ate', 'had', 'la', 'lah', 'ni', 'tu', 'sikit', 'a', 'an', 'the', 'of', 'dapat', 'order', 'beli', 'ambik', 'ambil',
  'pastu', 'lepas', 'then', 'also', 'jugak', 'juga', 'pun', 'eat', 'drink', 'drank', 'eaten', 'have', 'some', 'my', 'nak', 'kat', 'dekat', 'di', 'hari', 'today', 'just', 'tadi', 'td', 'mkn', 'mnm', 'yang', 'yg']);
const NUMW = { satu: 1, se: 1, one: 1, dua: 2, two: 2, tiga: 3, three: 3, empat: 4, four: 4, lima: 5, five: 5, enam: 6, six: 6, tujuh: 7, lapan: 8, separuh: 0.5, setengah: 0.5, half: 0.5, suku: 0.25,
  sebiji: 1, sepinggan: 1, sebungkus: 1, segelas: 1, secawan: 1, semangkuk: 1, sekeping: 1, seketul: 1 };
const UNITW = /\b(keping|biji|pinggan|plates?|cawan|cups?|gelas|glass(es)?|mangkuk|bowls?|bungkus|packs?|pieces?|pcs|ketul|batang|cucuk|sticks?|scoops?|tin|botol|bottles?|servings?|hidangan)\b/g;
const MEALW = [[/\b(breakfast|sarapan|pagi)\b/, 'breakfast'], [/\b(lunch|tengah ?hari|tgh hari)\b/, 'lunch'], [/\b(dinner|makan malam|malam)\b/, 'dinner'], [/\b(snack|minum petang|petang|supper|moreh)\b/, 'snack']];
const norm = s => ' ' + String(s || '').toLowerCase().replace(/[‘’`]/g, "'").replace(/\b(teh|kopi)[-' ]?o\b/g, '$1 o').replace(/(\d),(\d)/g, '$1.$2').replace(/[^a-z0-9+.,/&\s-]/g, ' ').replace(/\s+/g, ' ') + ' ';
const toks = s => String(s).toLowerCase().replace(/\b(teh|kopi)[-']o\b/g, '$1 o').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean).map(w => SYN[w] || w).filter(w => !STOP.has(w));
function lev(a, b) { if (Math.abs(a.length - b.length) > 1) return 9; const d = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; }
const tokEq = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && lev(a, b) <= 1) || (a.length >= 4 && b.length <= a.length + 3 && b.startsWith(a));
function score(qt, f) { let best = 0;
  for (const nm of [f.name, ...(f.a || [])]) { const nt = toks(nm).filter(w => !/^\d+$/.test(w)); if (!nt.length) continue;
    const mq = qt.filter(q => nt.some(n => tokEq(q, n))).length, mn = nt.filter(n => qt.some(q => tokEq(q, n))).length;
    let s = mq && mn ? 0.6 * mq / qt.length + 0.4 * mn / nt.length : 0; if (mq === qt.length && mn === nt.length) s = nm === f.name ? 1 : 0.98; best = Math.max(best, s); }
  return best ? best + (f.mine ? 0.03 : f.recent ? 0.02 : 0) : 0; }
function foodPool() { const mine = S.foods.filter(f => f && f.name).map(f => ({ ...f, mine: true })), own = new Set(mine.map(f => String(f.name).toLowerCase())), bi = new Set(BUILTIN.map(b => b.name.toLowerCase()));
  const rec = recentFoods().filter(r => !own.has(r.name.toLowerCase()) && !bi.has(r.name.toLowerCase()));
  return [...mine, ...rec, ...BUILTIN.filter(b => !own.has(b.name.toLowerCase()))]; }
const fdOf = f => ({ name: String(f.name), serving: f.serving || '', kcal: +f.kcal || 0, p: +f.p || 0, c: +f.c || 0, f: +f.f || 0, basis: f.basis === '100g' ? '100g' : 'serving', src: f.src === 'label' || f.src === 'photo' ? f.src : 'food', ...(f.g100 ? { g100: f.g100 } : {}) });
function bestFood(qt) { if (!qt.length) return null; const seen = new Set();
  const r = foodPool().map(f => ({ f, s: score(qt, f) })).filter(x => x.s >= 0.45).sort((a, b) => b.s - a.s).filter(x => { const k = x.f.name.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
  if (!r.length) return null; const [a, b] = r;
  return { f: a.f, s: a.s, sure: a.s >= 0.8 && (!b || a.s - b.s >= 0.05), alts: r.slice(1, 4).map(x => fdOf(x.f)) }; }
const servCount = sv => { const m = String(sv || '').match(/^(\d+)\s*(eggs?|sticks?|pieces?|slices?|biji|cucuk|keping|pcs|rolls?)\b/i); return m ? +m[1] : 1; };
const servG = sv => { const m = String(sv || '').match(/(\d+)\s*g\b/i); return m ? +m[1] : 0; };
function qtyOf(t) { const q = {}; let m;
  if ((m = t.match(/(\d+(?:\.\d+)?)\s*(g|gm|gram|grams)\b/))) { q.g = +m[1]; t = t.replace(m[0], ' '); }
  if ((m = t.match(/(?:^|\s)(\d+)\/(\d+)(?=\s|$)/))) { q.n = +m[1] / (+m[2] || 1); t = t.replace(m[0], ' '); }
  else if ((m = t.match(/(?:^|\s)(\d+(?:\.\d+)?)\s*(x|×)?(?=\s|$)/))) { q.n = +m[1]; q.count = !m[2]; t = t.replace(m[0], ' '); }
  else if ((m = t.match(/(?:x|×)\s*(\d+(?:\.\d+)?)(?=\s|$)/))) { q.n = +m[1]; t = t.replace(m[0], ' '); }
  else for (const [w, v] of Object.entries(NUMW)) { const re = new RegExp('(^|\\s)' + w + '(?=\\s|$)'); if (re.test(t)) { q.n = v; q.count = v >= 1; t = t.replace(re, ' '); break; } }
  return { q, t: t.replace(UNITW, ' ') }; }
function toItem(f, q = {}) { f = fdOf(f); const unit = f.basis === '100g' ? '100g' : 'serving'; let mult = 1;
  if (q.g) mult = unit === '100g' ? q.g / 100 : servG(f.serving) ? q.g / servG(f.serving) : f.g100 ? null : 1;
  if (mult === null) { const g = f.g100; f.serving = '100 g'; f.kcal = g.kcal; f.p = g.p; f.c = g.c; f.f = g.f; mult = q.g / 100; }
  else if (!q.g && q.n != null) { const sc = servCount(f.serving); mult = unit === 'serving' && q.count && sc > 1 ? q.n / sc : q.n; }
  return { name: f.name, serving: unit === '100g' ? '100 g' : (f.serving || '1 serving'), base: { kcal: f.kcal, p: f.p, c: f.c, f: f.f }, unit, mult: Math.max(0.25, Math.round(mult * 100) / 100 || 1), src: f.src, fd: f, q }; }
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
function readPart(p) { const x = {}; let t = ' ' + p + ' ', m;
  if ((m = t.match(/(\d+(?:\.\d+)?)\s*(kcal|kal|cal|calories|kalori)\b/))) { x.kcal = +m[1]; t = t.replace(m[0], ' '); }
  if ((m = t.match(/(\d+(?:\.\d+)?)\s*g?\s*(p|protein)\b/))) { x.p = +m[1]; t = t.replace(m[0], ' '); }
  const { q, t: rest } = qtyOf(t), qt = toks(rest), nm = toks(rest.replace(/[^a-z0-9\s]/g, ' ')).join(' ');
  if (x.kcal != null) { const it = toItem({ name: nm ? cap1(nm) : 'Food', serving: '1 serving', kcal: x.kcal, p: x.p || 0, c: 0, f: 0 }, {}); it.src = 'manual'; it.custom = true; return { item: it }; }
  if (!qt.length) return {};
  const r = bestFood(qt); if (!r) return { unknown: nm };
  const it = toItem(r.f, q); it.alts = r.alts; if (!r.sure) { it.unsure = true; it.showAlts = r.alts.length > 0; } return { item: it }; }
const splitParts = t => t.split(/\s*(?:\+|,|&|;|\/|\bdan\b|\band\b|\bwith\b|\bngan\b|\bdengan\b|\bserta\b|\bplus\b|\bdgn\b)\s*/).map(x => x.trim()).filter(Boolean);
function parseFood(raw) { let t = norm(raw), meal = null;
  for (const [re, m] of MEALW) if (re.test(t)) { meal = meal || m; t = t.replace(re, ' '); }
  let ps = splitParts(t); const whole = t.replace(/[+,&;/]/g, ' ');
  if (ps.length > 1) { const w = bestFood(toks(qtyOf(whole).t)); if (w && w.s >= 0.95) ps = [whole]; }
  const items = [], unknown = []; for (const p of ps) { const r = readPart(p); if (r.item) items.push(r.item); else if (r.unknown) unknown.push(r.unknown); }
  return { meal, items, unknown }; }

/* ---------- chat: messages ---------- */
const BOT_DELAY = 420;
let chat = [], typing = 0;
function chatLoad() { try { const v = JSON.parse(storeGet(CHAT) || '[]'); chat = Array.isArray(v) ? v.filter(m => m && typeof m === 'object' && (m.who === 'me' || m.who === 'bot')) : []; } catch (e) { chat = []; } }
function chatSave() { if (chat.length > 120) chat = chat.slice(-120); let ph = 0; for (let i = chat.length - 1; i >= 0; i--) if (chat[i].thumb && ++ph > 6) delete chat[i].thumb; storeSet(CHAT, JSON.stringify(chat)); }
const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
function push(m) { m.id = m.id || uid(); m.t = m.t || Date.now(); chat.push(m); chatSave(); drawChat(); return m; }
function bot(m) { typing++; drawChat(); setTimeout(() => { typing = Math.max(0, typing - 1); push({ who: 'bot', ...m }); }, BOT_DELAY); }
function me(text) { push({ who: 'me', text: String(text).slice(0, 400) }); handle(text); }
const dayLbl = k => k === todayKey() ? 'Today' : k === addDays(todayKey(), -1) ? 'Yesterday' : parseKey(k).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
const qtyLbl = it => it.unit === '100g' ? `${n0(it.mult * 100)} g` : it.mult === 1 ? it.serving : `${n1(it.mult)} × ${it.serving}`;
const itM = it => ({ kcal: n0(it.base.kcal * it.mult), p: n1(it.base.p * it.mult), c: n1(it.base.c * it.mult), f: n1(it.base.f * it.mult) });
function fitLine(kcal, p) { const L = todayLeft(), after = L.kcal - kcal, b = bankOn() ? bank() : null;
  if (after >= 0) return `<div class="fit ok">Fits. ${fmt(after)} kcal left after this${L.p > 0 ? `, ${n0(Math.max(0, L.p - p))} g protein to go` : ''}.</div>`;
  const cov = b && b.bal > 0 ? Math.min(b.bal, -after - Math.max(0, -L.kcal)) : 0;
  return `<div class="fit no">This is ${fmt(-after)} kcal over what's left today.${cov > 0 ? ` This week's bank can cover ${fmt(cov)} kcal.` : ''}</div>`; }
function cardHTML(m, i) { const c = m.card, open = c.status === 'open', tot = sum(c.items.map(itM));
  const rows = c.items.map((it, j) => { const v = itM(it);
    return `<div class="ci"><div class="ct"><b>${esc(it.name)}</b><small>${esc(qtyLbl(it))} · P ${n0(v.p)} g${it.guess ? ' · estimate' : ''}</small>${open && it.alts && it.alts.length ? (it.showAlts ? `<div class="alts"><span>Or:</span>${it.alts.map((a, x) => `<button data-op="alt" data-j="${j}" data-x="${x}">${esc(a.name)}</button>`).join('')}</div>` : `<button class="lnk" data-op="alts" data-j="${j}">Not this?</button>`) : ''}</div>
      <div class="cr"><b class="num">${fmt(v.kcal)}</b><small>kcal</small>${open ? `<div class="st"><button data-op="dec" data-j="${j}" aria-label="Less ${esc(it.name)}">−</button><button data-op="inc" data-j="${j}" aria-label="More ${esc(it.name)}">+</button></div>` : ''}</div>${open ? `<button class="rm" data-op="del" data-j="${j}" aria-label="Remove ${esc(it.name)}">×</button>` : ''}</div>`; }).join('');
  const foot = open ? `<div class="ctot"><span>Total</span><b class="num">${fmt(tot.kcal)} kcal</b></div>${fitLine(tot.kcal, tot.p)}<div class="cmeal">${MEALS.map(([k, l]) => `<button data-op="meal" data-m="${k}" class="${k === c.meal ? 'on' : ''}">${l}</button>`).join('')}</div><div class="cb"><button class="btn pri sm" data-op="ok">${ICON.check}Log it</button><button class="btn ghost sm" data-op="no">Cancel</button></div>`
    : `<div class="stat">${c.status === 'done' ? `${ICON.check}Logged to ${esc(mealName(c.meal))} · ${fmt(tot.kcal)} kcal` : 'Not logged'}</div>`;
  return `<div class="ccard ${esc(c.status)}" data-cc="${i}">${rows}${foot}</div>`; }
function msgHTML(m, i) {
  if (m.who === 'me') return `<div class="msg me">${m.thumb ? `<img class="snap" src="${esc(m.thumb)}" alt="Food photo">` : m.photo ? `<div class="bub">${ICON.photo} Food photo</div>` : ''}${m.text ? `<div class="bub">${esc(m.text)}</div>` : ''}</div>`;
  const acts = (m.acts || []).length ? `<div class="acts">${m.acts.map((a, j) => `<button class="act${a.p ? ' pri' : ''}" data-mi="${i}" data-ai="${j}"${a.done ? ' disabled' : ''}>${esc(a.l)}</button>`).join('')}</div>` : '';
  return `<div class="msg bot"><span class="av">${ICON.spark}</span><div class="bw">${m.text ? `<div class="bub">${md(m.text)}</div>` : ''}${m.card ? cardHTML(m, i) : ''}${acts}</div></div>`; }
function drawChat(scroll = true) { const el = $('#msgs'); if (!el) return; let last = '', h = '';
  chat.forEach((m, i) => { const k = keyOf(new Date(m.t)); if (k !== last) { h += `<div class="dsep"><span>${esc(dayLbl(k))}</span></div>`; last = k; } h += msgHTML(m, i); });
  if (typing > 0) h += `<div class="msg bot"><span class="av">${ICON.spark}</span><div class="bw"><div class="bub typing" aria-label="Nutrio is typing"><i></i><i></i><i></i></div></div></div>`;
  el.innerHTML = h; renderChatSum();
  if (scroll && S.view === 'chat') (window.requestAnimationFrame || setTimeout)(() => window.scrollTo(0, document.documentElement.scrollHeight)); }
function renderChatSum() { const el = $('#c-sum'); if (!el) return; const k = todayKey(), t = tgt(k), s = sum(day(k).entries), left = t.kcal - s.kcal, pct = Math.min(100, Math.max(0, s.kcal / t.kcal * 100));
  const b = bankOn() ? bank(k) : null, M = [['P', s.p, t.p, 'pro'], ['C', s.c, t.c, 'carb'], ['F', s.f, t.f, 'fat']];
  el.innerHTML = `<div class="cs-a"><span class="cs-l">${left >= 0 ? 'Left today' : 'Over today'}</span><b class="num">${fmt(Math.abs(left))}</b><span class="cs-u">kcal</span></div>
   <div class="cs-b">${M.map(([n, v, g, c]) => `<div><span style="color:var(--${c})">${n}</span><i><em style="width:${Math.min(100, v / Math.max(g, 1) * 100)}%;background:var(--${c})"></em></i><small class="num">${n0(v)}/${n0(g)}</small></div>`).join('')}
    <div class="cs-x">${b ? `<span class="num">${ICON.bank}${fmt(b.bal)}</span>` : ''}</div></div>
   <div class="cs-bar"><i style="width:${pct}%"></i></div>`; }

/* ---------- chat: replies ---------- */
const hello = () => greet() + '!';
const pick = a => a[Math.floor(Math.random() * a.length)];
const HELP = 'You can type things like:\n• **nasi lemak telur + teh o ais**\n• **2 roti canai, kopi o** (quantities work)\n• **burger 450kcal 25p** (your own numbers)\n• **weight 74.6** or **berat 74.6**\n• **left**, **this week**, **suggest**, **eat out**, **bank**, **streak**\n• **same as yesterday**, **undo**\nOr tap the camera to snap a meal or a menu.';
function sumMsg() { const k = todayKey(), t = tgt(k), s = sum(day(k).entries), L = t.kcal - s.kcal, P = t.p - s.p, b = bankOn() ? bank(k) : null;
  const n = day(k).entries.length;
  return { text: `${n ? `Today so far: **${fmt(s.kcal)} / ${fmt(t.kcal)} kcal**.` : 'Nothing logged today yet.'} ${L >= 0 ? `**${fmt(L)} kcal** left` : `**${fmt(-L)} kcal** over`}, protein ${P > 0 ? `**${n0(P)} g** to go` : '**goal hit**'}.\nCarbs ${n0(s.c)}/${n0(t.c)} g · Fat ${n0(s.f)}/${n0(t.f)} g${b ? `\nWeekly bank: **${fmt(b.bal)} kcal**${b.cover ? ` (covering ${fmt(b.cover)} kcal today)` : ''}` : ''}`,
    acts: [{ l: 'Suggest food', a: 'say', d: 'suggest', p: true }, { l: 'Open home', a: 'go', d: 'home' }] }; }
function suggestMsg() { S.sel = todayKey(); const L = nxLeft(), list = nxRank(L).slice(0, 3);
  if (!list.length) return { text: "Nothing in your list fits what's left right now. If you're hungry, go for veggies or plain water first.", acts: [{ l: 'Eating out', a: 'say', d: 'eat out' }] };
  return { text: L.kcal <= 50 ? "You've hit today's calories. If you're still hungry, these are the lightest:" : `**${fmt(L.kcal)} kcal** left${L.p > 0 ? `, **${n0(L.p)} g** protein to go` : ''}. For ${nxSlotName()}, try:`,
    acts: [...list.map(x => ({ l: `${x.name} · ${fmt(x.kcal)}`, a: 'pick', d: fdOf(x) })), { l: 'Eating out?', a: 'say', d: 'eat out' }] }; }
function shopMsg(id) { const shop = SHOPS.find(s => s[0] === id);
  if (!shop) return { text: 'What kind of place?', acts: SHOPS.map(s => ({ l: s[1], a: 'say', d: s[1].toLowerCase() })) };
  const L = todayLeft(), r = shopRank(shop, L), top = r.slice(0, 3), b = bankOn() ? bank() : null;
  return { text: `**${shop[1]}**: best fits for what you have left (${fmt(Math.max(0, L.kcal))} kcal${L.p > 0 ? `, ${n0(L.p)} g protein to go` : ''}):${top.some(x => x.fit) ? '' : `\nEverything is over what's left today.${b && b.bal > 0 ? ` This week's bank has ${fmt(b.bal)} kcal.` : ''}`}`,
    acts: [...top.map(x => ({ l: `${x.name} · ${fmt(x.kcal)}`, a: 'pick', d: fdOf(x) })), { l: 'See full menu', a: 'shop', d: shop[0], p: true }] }; }
const dz = n => `${n} day${n === 1 ? '' : 's'}`;
function streakMsg() { const st = streak(), W = wStreak(), ws = waterStreak();
  return { text: `Log streak: **${dz(st)}**${counts(todayKey()) ? '' : ' (log today to keep it going)'}.`, acts: [{ l: 'See streaks', a: 'streak', p: true }] }; }
function bankMsg() { if (!bankOn()) return { text: 'The calorie bank is off. Turn it on in Settings.', acts: [{ l: 'Open Settings', a: 'go', d: 'set' }] };
  const b = bank(); return { text: `Weekly bank: **${fmt(b.bal)} kcal**.${b.cover ? ` Today the bank covers ${fmt(b.cover)} kcal.` : ''}\nEvery day you eat under target, up to ${fmt(bankDay())} kcal is saved. Use it for weddings or eating out. The bank resets on Monday.`, acts: [{ l: 'See bank', a: 'bank', p: true }] }; }
function cardMsg(items, meal, text) { return { text, card: { day: todayKey(), meal: meal || mealOfTime(Date.now()), items, status: 'open' } }; }

/* ---------- chat: what did they say ---------- */
const WATER_RE = /\b(air kosong|air putih|air masak|air mineral|plain water|water|minum air|drank water|drink water)\b/;
function handle(raw) { const t = norm(raw).trim(), k = todayKey(), words = t.split(' ').length; let m; S.sel = k;
  if (!t) return;
  if (/^(help|tolong|bantuan|\?|apa (kau|boleh) buat|macam ?mana|cara guna)/.test(t)) return bot({ text: HELP });
  if (words <= 3 && /^(hi|hai|hello|helo|hey|yo|assalamualaikum|salam|morning|selamat)\b/.test(t)) return bot({ text: `${hello()} What are we logging?`, acts: [{ l: 'Left today', a: 'say', d: 'left today' }, { l: 'Suggest food', a: 'say', d: 'suggest' }] });
  if (words <= 3 && /^(thanks|thank you|terima kasih|tq|ty|tenkiu|thx|ok|okay|baik|noted|nice|mantap|best|good)\b/.test(t)) return bot({ text: pick(['Anytime. Keep it up!', 'Got it. I am here when you need me.', 'Ok! See you at the next meal.']) });
  if (/^(undo|batal|buang (yang )?(tadi|last|terakhir)|padam (yang )?(tadi|last|terakhir)|silap)$/.test(t)) return undoLast();
  if ((m = t.match(/\b(?:berat|weight|timbang|wt)\b\D{0,12}(\d{2,3}(?:\.\d+)?)/) || t.match(/^(\d{2,3}(?:\.\d+)?)\s*kg$/))) return logWeight(+m[1]);
  if (/\bbank\b/.test(t)) return bot(bankMsg());
  if (WATER_RE.test(t) || /^(\+?\d+\s*(gelas|glass|glasses|cawan)?\s*)?air(\s*\+?\d+\s*(gelas|glass|glasses|cawan)?)?$/.test(t)) {
    const rest = t.replace(new RegExp(WATER_RE.source, 'g'), ' ').replace(/\b(\d+|gelas|glass|glasses|cawan|botol|bottles?|minum|drank|drink|dan|and|with|a|of|satu|dua|tiga|air)\b/g, ' ').replace(/[+,&.]/g, ' ').trim();
    if (!rest) return bot({ text: "Plain water has no calories, and Nutrio only tracks your food now, so there's nothing to log. Tell me what you ate and I'll count it." });
    raw = raw.replace(new RegExp(WATER_RE.source, 'gi'), ' ').replace(/\b(minum|drank|drink)\b/gi, ' ').replace(/\s*(\+|,|&)\s*(\+|,|&)\s*/g, ' + ').replace(/^\s*[+,&]\s*|\s*[+,&]\s*$/g, '').trim(); }
  if (/(rest day|hari rehat|off day|tak (pergi )?(gym|workout|exercise)|cuti gym|no workout)/.test(t) || (/\b(workout|gym|senaman|bersenam|exercise|training|jogging|leg day|push day|pull day)\b/.test(t) && !/\b(makan|minum|ate|eat)\b/.test(t))) return bot({ text: 'Nutrio only tracks your food now, so I left that out. Tell me what you ate and I\'ll count it.', acts: [{ l: 'What can I type?', a: 'say', d: 'help' }] });
  if (/(sama (macam|mcm|cam|mcam) semalam|copy (yesterday|semalam)|same as yesterday|ulang semalam|repeat yesterday)/.test(t)) return copyMsg();
  if (/\bstreak\b/.test(t)) return bot(streakMsg());
  if ((m = t.match(/\b(mamak|kopitiam|nasi campur|mixed rice|campur|breakfast stall|gerai|warung|stall|hawker|makan luar|eat out|eating out|kedai|restoran|restaurant)\b/))) { const rest = toks(t.replace(/\b(mamak|kopitiam|nasi campur|mixed rice|campur|breakfast stall|gerai|warung|stall|hawker|makan luar|eat out|eating out|kedai|restoran|restaurant|luar|mode|mod|menu|apa|ok|sesuai|best|ngam|pergi|kat|pagi|at|what|good|go)\b/g, ' '));
    if (!rest.length) return bot(shopMsg({ mamak: 'mamak', kopitiam: 'kopitiam', 'nasi campur': 'campur', 'mixed rice': 'campur', campur: 'campur', 'breakfast stall': 'gerai', gerai: 'gerai', warung: 'gerai', stall: 'gerai' }[m[1]] || (/\b(gerai|warung|stall)\b/.test(t) ? 'gerai' : null))); }
  if (/\b(this week|minggu ni|minggu ini|week|minggu|weekly)\b/.test(t)) return bot(weekMsg());
  if (/(cadang|suggest|nak makan apa|makan apa|idea makan|recommend|lapar|apa (patut|boleh|nak) makan|what (should|can|to) i eat|what to eat|hungry|ideas?)/.test(t)) return bot(suggestMsg());
  if (/(baki|lagi berapa|berapa lagi|\bleft\b|summary|ringkasan|status|macam mana hari|dah makan berapa|total|kira kalori|how am i doing|remaining)/.test(t)) return bot(sumMsg());
  if (/^(snap|gambar|photo|foto|camera|kamera|scan)\b/.test(t)) return startSnap();
  if ((m = t.match(/^(?:buka|open|pergi|go|tunjuk|show)\s+(today|hari ni|stats|statistik|body|badan|foods|my foods|makanan saya|settings|setting|tetapan)/))) {
    return go({ today: 'today', 'hari ni': 'today', stats: 'stats', statistik: 'stats', body: 'body', badan: 'body', foods: 'foods', 'my foods': 'foods', 'makanan saya': 'foods', settings: 'set', setting: 'set', tetapan: 'set' }[m[1]]); }
  const r = parseFood(raw);
  if (r.items.length) bot(cardMsg(r.items, r.meal, r.items.some(i => i.unsure) ? 'I think you mean this. Swap it if I got it wrong:' : r.items.some(i => i.custom) ? 'Ok, using your numbers:' : pick(['Here is what I got:', 'Got it, here you go:', 'Ok, is this right?'])));
  for (const u of r.unknown) bot({ text: `I don't know "${u}" yet. Save it as a new food? Then I'll remember it.`, acts: [{ l: 'Save new food', a: 'newFood', d: { name: cap1(u) }, p: true }, { l: 'Key in once', a: 'keyIn', d: { name: cap1(u) } }] });
  if (!r.items.length && !r.unknown.length) bot({ text: "Hmm, I didn't quite get that. Try something like **nasi lemak telur + teh o ais**, **weight 74.6** or **2 roti canai**.", acts: [{ l: 'What can I type?', a: 'say', d: 'help' }] }); }
function weekMsg() { const t = todayKey(), lg = keysFrom(monday(t), t).filter(logged);
  if (!lg.length) return { text: "Nothing logged this week yet. Tell me what you ate and I'll start counting." };
  const ss = lg.map(k => ({ k, s: sum(S.days[k].entries), tg: tgt(k) })), tot = ss.reduce((a, r) => a + r.s.kcal, 0), on = ss.filter(r => onTarget(r.s.kcal, r.tg.kcal)).length;
  const over = ss.filter(r => r.s.kcal > r.tg.kcal * 1.05).map(r => DAY3(r.k)), pAvg = ss.reduce((a, r) => a + r.s.p, 0) / ss.length;
  return { text: `This week so far: **${fmt(tot)} kcal** over ${lg.length} logged day${lg.length === 1 ? '' : 's'}, about **${fmt(tot / lg.length)} a day**.\nOn goal: ${on} of ${lg.length} days.${over.length ? `\nWent over: ${joinAnd(over)}.` : ''}\nProtein: about ${n0(pAvg)} g a day (target ${n0(tgt(t).p)} g).`, acts: [{ l: 'Open Week', a: 'go', d: 'stats' }] }; }
function undoLast() { const k = todayKey(), d = S.days[k]; if (!d || !d.entries.length) return bot({ text: 'Nothing logged today to remove.' });
  const e = [...d.entries].sort((a, b) => b.t - a.t)[0]; d.entries = d.entries.filter(x => x.id !== e.id); saveDay(k); render();
  bot({ text: `Removed **${e.name || 'Meal'}** (${fmt(e.kcal)} kcal).`, acts: [{ l: 'Put it back', a: 'restore', d: { k, e }, once: true }] }); }
function logWeight(v) { if (!(v >= 20 && v <= 400)) return bot({ text: 'That weight looks off. Type it in kg, like **weight 74.6**.' });
  const k = todayKey(), d = ensureDay(k), prev = d.weight || null; d.weight = n1(v); saveDay(k); render(); const a = avg7(k);
  bot({ text: `Saved **${n1(v)} kg** for today.${a != null ? ` 7-day average: **${n1(a)} kg**.` : ''}`, acts: [{ l: 'Undo', a: 'undoW', d: { k, prev }, once: true }, { l: 'Open Body', a: 'go', d: 'body' }] }); }
function setType(ty) { const k = todayKey(), d = ensureDay(k), prev = d.type || null; d.type = ty; saveDay(k); render(); const W = wStreak();
  bot({ text: ty === 'workout' ? `Today is a **workout** day. Workouts this week: **${W.cur}/${W.g}**.${isSingle() ? '' : ` Target goes up to ${fmt(tgt(k).kcal)} kcal.`}` : `Ok, today is a **rest day**.${isSingle() ? '' : ` Target is ${fmt(tgt(k).kcal)} kcal.`}`, acts: [{ l: 'Undo', a: 'undoType', d: { k, prev }, once: true }] }); }
function logWater(n) { const k = todayKey(), prev = waterOf(k); if (n < 0 && !prev) return bot({ text: 'Water is still at 0 glasses today.' }); addWater(n, k); const w = waterOf(k), g = wGoalW();
  bot({ text: `Water today: **${w}/${g} glasses**.${w >= g && prev < g ? ` Water goal hit! Water streak: ${dz(waterStreak())}.` : w < g ? ` ${g - w} more to go.` : ''}`, acts: [{ l: 'Undo', a: 'undoWater', d: { k, prev }, once: true }, { l: '+1 glass', a: 'say', d: '+1 water' }] }); }
function copyMsg() { const k = todayKey(); if (day(k).entries.length) return bot({ text: "You've already logged food today, so I won't copy yesterday and double it up." });
  const r = copyY(k); if (!r) return bot({ text: 'Nothing was logged yesterday to copy.' });
  bot({ text: `Copied **${r.n} item${r.n === 1 ? '' : 's'}** from yesterday (${fmt(r.kcal)} kcal).`, acts: [{ l: 'Undo', a: 'undoAdd', d: { k, ids: r.ids }, once: true }] }); }
function confirmCard(m) { const c = m.card, k = c.day === todayKey() ? c.day : todayKey(), ids = []; S.sel = k;
  for (const it of c.items) ids.push(addEntry({ name: it.name, src: it.src || 'food', qty: qtyLbl(it), meal: c.meal, ...itM(it) }, true).id);
  c.status = 'done'; c.ids = ids; chatSave(); drawChat(false);
  const L = todayLeft(), b = bankOn() ? bank(k) : null, save = c.items.filter(it => it.custom || it.guess).filter(it => !S.foods.some(f => String(f.name).toLowerCase() === it.name.toLowerCase()));
  bot({ text: `Logged to ${mealName(c.meal)}. ${L.kcal >= 0 ? `**${fmt(L.kcal)} kcal** left today` : `**${fmt(-L.kcal)} kcal** over today${b && b.cover ? `, bank covers ${fmt(b.cover)}` : ''}`}${L.p > 0 ? `, **${n0(L.p)} g** protein to go` : ', protein goal hit'}.`,
    acts: [{ l: 'Undo', a: 'undoAdd', d: { k, ids }, once: true }, ...(save.length ? [{ l: 'Save to My Foods', a: 'saveFoods', d: save.map(it => ({ name: it.name, serving: it.serving, ...it.base })), once: true }] : []), { l: 'What next?', a: 'say', d: 'suggest' }] }); }
function runAct(mi, ai) { const m = chat[mi], a = m && m.acts && m.acts[ai]; if (!a || a.done) return; if (a.once) { a.done = true; chatSave(); drawChat(false); } const d = a.d;
  switch (a.a) {
    case 'say': me(d); break;
    case 'go': go(d); break;
    case 'undoAdd': { const dd = S.days[d.k]; if (dd) { dd.entries = dd.entries.filter(e => !d.ids.includes(e.id)); saveDay(d.k); render(); } bot({ text: 'Ok, removed.' }); break; }
    case 'restore': { ensureDay(d.k).entries.push(d.e); saveDay(d.k); render(); bot({ text: `${d.e.name || 'Meal'} is back.` }); break; }
    case 'undoW': { const dd = ensureDay(d.k); if (d.prev) dd.weight = d.prev; else delete dd.weight; saveDay(d.k); render(); bot({ text: d.prev ? `Weight is back to ${d.prev} kg.` : 'Removed that weight.' }); break; }
    case 'undoType': { const dd = ensureDay(d.k); dd.type = d.prev || null; saveDay(d.k); render(); bot({ text: 'Ok, day type changed back.' }); break; }
    case 'undoWater': { const dd = ensureDay(d.k); if (d.prev) dd.water = d.prev; else delete dd.water; saveDay(d.k); render(); bot({ text: `Water is back to ${d.prev} glass${d.prev === 1 ? '' : 'es'}.` }); break; }
    case 'newFood': sheetFood({ name: d.name, basis: 'serving', serving: '', kcal: '', p: '', c: '', f: '' }); break;
    case 'keyIn': S.sel = todayKey(); sheetAdd('manual'); { const i = $('#a-name'); if (i) i.value = d.name || ''; } break;
    case 'pick': bot(cardMsg([toItem(d)], null, 'Ok, is this right?')); break;
    case 'saveFoods': for (const f of d) saveAsFood(f); bot({ text: d.length === 1 ? `Saved ${d[0].name} to My Foods.` : `Saved ${d.length} foods to My Foods.` }); break;
    case 'snap': startSnap(); break;
    case 'setKey': go('set'); setTimeout(() => { const i = $('#g-key'); if (i) { i.scrollIntoView({ block: 'center' }); i.focus(); } }, 300); break;
    case 'streak': sheetStreak(); break;
    case 'shop': sheetShop(d); break;
    case 'bank': sheetBank(); break;
  } }

/* ---------- photo snap with the person's own Gemini key ---------- */
const MODELS = ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite'];
const gKey = () => String(storeGet(GKEY) || '').trim();
const SNAP_PROMPT = 'You estimate food nutrition for a calorie tracker used in Malaysia. Look at the photo. If it shows food or drinks, set kind to "meal" and list each item you can see with the portion in the photo, using the name people use in Malaysia (Malay names are fine, for example "Nasi lemak ayam goreng", "Teh tarik"). If it is a menu or menu board, set kind to "menu" and list up to 12 dishes from it, each with estimates for one normal serving. If it is a nutrition facts label, set kind to "label" and give the values for one serving as printed. If there is no food, set kind to "none" and items to an empty list. kcal is whole calories, p c f are grams of protein, carbs and fat. confidence is 0 to 1. note is one short, friendly sentence in English.';
const SNAP_SCHEMA = { type: 'OBJECT', properties: { kind: { type: 'STRING', enum: ['meal', 'menu', 'label', 'none'] }, items: { type: 'ARRAY', items: { type: 'OBJECT', properties: { name: { type: 'STRING' }, serving: { type: 'STRING' }, kcal: { type: 'NUMBER' }, p: { type: 'NUMBER' }, c: { type: 'NUMBER' }, f: { type: 'NUMBER' }, confidence: { type: 'NUMBER' } }, required: ['name', 'serving', 'kcal', 'p', 'c', 'f'] } }, note: { type: 'STRING' } }, required: ['kind', 'items'] };
function startSnap() { if (!gKey()) { bot({ text: 'Photo snap uses Gemini, free with your own key. Add your key in Settings first. Until then, just type what you ate.', acts: [{ l: 'Add key', a: 'setKey', p: true }] }); return; } $('#snapf').click(); }
async function shrink(file) { const url = URL.createObjectURL(file);
  try { const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
    const draw = mx => { const r = Math.min(1, mx / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * r)); c.height = Math.max(1, Math.round(im.naturalHeight * r)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c; };
    return { b64: draw(1024).toDataURL('image/jpeg', 0.82).split(',')[1], thumb: draw(240).toDataURL('image/jpeg', 0.6) }; }
  finally { URL.revokeObjectURL(url); } }
async function askGemini(b64) { let last = { code: 404 };
  for (const model of MODELS) { let r;
    try { r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gKey() },
      body: JSON.stringify({ contents: [{ parts: [{ text: SNAP_PROMPT }, { inline_data: { mime_type: 'image/jpeg', data: b64 } }] }], generationConfig: { response_mime_type: 'application/json', response_schema: SNAP_SCHEMA, temperature: 0.2 } }) }); }
    catch (e) { throw { code: 'net' }; }
    if (r.status === 404) { last = { code: 404 }; continue; }
    if (!r.ok) { let msg = ''; try { const j = await r.json(); msg = j.error ? `${j.error.status || ''} ${j.error.message || ''}` : ''; } catch (e) {} throw { code: r.status, msg }; }
    const j = await r.json(), c = j.candidates && j.candidates[0], txt = c && c.content && Array.isArray(c.content.parts) ? c.content.parts.map(p => p.text || '').join('') : '';
    if (!txt) throw { code: 'empty' };
    try { return JSON.parse(txt); } catch (e) { throw { code: 'empty' }; } }
  throw last; }
function snapErr(e) { const c = e && e.code, msg = String(e && e.msg || ''), tail = ' Until then, just type what you ate.';
  if (c === 429) return { text: 'You have hit the Gemini free limit for now (per minute or per day). Try again later.' + tail };
  if (c === 401 || c === 403 || /API_KEY|api key/i.test(msg)) return { text: "Google didn't accept that Gemini key. Check it in Settings." + tail, acts: [{ l: 'Check key', a: 'setKey', p: true }] };
  if (c === 'net') return { text: "Couldn't reach Gemini. Check your internet connection." + tail };
  if (c === 404) return { text: "Couldn't find the Gemini model for snaps. Google may have renamed it." + tail };
  if (c >= 500) return { text: 'Gemini is busy right now. Try again in a moment.' + tail };
  if (c === 400) return { text: "Gemini couldn't read that photo. Try a brighter one." + tail };
  return { text: "Gemini didn't give an answer for that photo." + tail }; }
const clampN = (v, hi) => Math.max(0, Math.min(hi, +v || 0));
function snapResult(o) { const kind = o && ['meal', 'menu', 'label', 'none'].includes(o.kind) ? o.kind : 'none';
  const items = (o && Array.isArray(o.items) ? o.items : []).filter(x => x && x.name && isFinite(+x.kcal)).slice(0, 12).map(x => ({ name: String(x.name).slice(0, 80), serving: String(x.serving || '1 serving').slice(0, 60), kcal: n0(clampN(x.kcal, 5000)), p: n1(clampN(x.p, 400)), c: n1(clampN(x.c, 800)), f: n1(clampN(x.f, 400)), basis: 'serving', src: kind === 'label' ? 'label' : 'photo', conf: clampN(x.confidence, 1) }));
  const note = o && o.note ? String(o.note).slice(0, 200) : '';
  if (kind === 'none' || !items.length) return push({ who: 'bot', text: "I can't see any food in that photo. Try a closer shot, or just type what you ate." });
  if (kind === 'menu') { const L = todayLeft(), r = shopRank(['photo', 'Menu', []], L); void r;
    const ranked = items.map(x => { const fit = x.kcal <= Math.max(L.kcal, 0) + 30, pd = x.p * 4 / Math.max(x.kcal, 40); return { ...x, fit, s: (fit ? 2 : 0) + 3 * pd - (fit ? 0 : x.kcal / 2000) }; }).sort((a, b) => b.s - a.s);
    return push({ who: 'bot', text: `This menu has ${items.length} options. Best fits for what you have left (${fmt(Math.max(0, L.kcal))} kcal${L.p > 0 ? `, ${n0(L.p)} g protein to go` : ''}):\nNumbers are Gemini estimates.`, acts: ranked.slice(0, 4).map(x => ({ l: `${x.name} · ${fmt(x.kcal)}${x.fit ? '' : ' (over)'}`, a: 'pick', d: fdOf(x) })) }); }
  const its = items.map(x => { const it = toItem(x); it.guess = true; it.src = x.src; return it; }), low = items.filter(x => x.conf && x.conf < 0.5).map(x => x.name);
  push({ who: 'bot', text: `${note || (kind === 'label' ? 'Here are the numbers from that label:' : 'Here is my estimate from the photo:')}${low.length ? `\nI'm not too sure about ${low.join(', ')}. Check before logging.` : ''}\nFix the amounts if needed.`, card: { day: todayKey(), meal: mealOfTime(Date.now()), items: its, status: 'open' } }); }
async function onSnapFile(f) { let img; try { img = await shrink(f); } catch (e) { bot({ text: "Couldn't open that photo. Try another one." }); return; }
  push({ who: 'me', thumb: img.thumb, photo: true }); typing++; drawChat(); let out;
  try { out = await askGemini(img.b64); } catch (e) { typing = Math.max(0, typing - 1); push({ who: 'bot', ...snapErr(e) }); return; }
  typing = Math.max(0, typing - 1); snapResult(out); }

/* ---------- chat: wiring ---------- */
const CHIPS = [['Left today', 'left today'], ['This week', 'this week'], ['Suggest food', 'suggest'], ['Weight', '', 'weight '], ['Eating out', 'eat out'], ['Same as yesterday', 'same as yesterday'], ['Bank', 'bank'], ['Help', 'help']];
$('#qchips').innerHTML = CHIPS.map(([l, s, pre], i) => `<button data-q="${i}">${esc(l)}</button>`).join('');
$('#qchips').onclick = e => { const b = e.target.closest('[data-q]'); if (!b) return; const [, s, pre] = CHIPS[+b.dataset.q]; if (pre) { const i = $('#c-in'); i.value = pre; i.focus(); } else me(s); };
$('#c-form').onsubmit = e => { e.preventDefault(); const i = $('#c-in'), v = i.value.trim(); if (!v) return; i.value = ''; me(v); };
$('#c-cam').onclick = startSnap;
$('#snapf').onchange = e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) onSnapFile(f); };
$('#c-in').addEventListener('focus', () => document.body.classList.add('typing'));
$('#c-in').addEventListener('blur', () => setTimeout(() => document.body.classList.remove('typing'), 150));
$('#c-sum').onclick = () => go('home');
$('#c-back').onclick = goBack;
$('#c-set').onclick = () => go('set');
$('#msgs').onclick = e => {
  const a = e.target.closest('[data-ai]'); if (a) { runAct(+a.dataset.mi, +a.dataset.ai); return; }
  const o = e.target.closest('[data-op]'), cc = o && o.closest('[data-cc]'); if (!cc) return; const m = chat[+cc.dataset.cc]; if (!m || !m.card || m.card.status !== 'open') return;
  const c = m.card, j = +o.dataset.j, it = c.items[j], op = o.dataset.op;
  if (op === 'ok') { confirmCard(m); return; }
  if (op === 'no') { c.status = 'cancel'; chatSave(); drawChat(false); bot({ text: pick(['Ok, nothing logged.', 'Got it, cancelled.']) }); return; }
  if (op === 'meal') c.meal = o.dataset.m;
  else if (!it) return;
  else if (op === 'inc' || op === 'dec') it.mult = Math.max(0.25, Math.round((it.mult + (op === 'inc' ? 0.5 : -0.5)) * 100) / 100);
  else if (op === 'del') { c.items.splice(j, 1); if (!c.items.length) c.status = 'cancel'; }
  else if (op === 'alts') it.showAlts = true;
  else if (op === 'alt') { const x = +o.dataset.x, alt = it.alts[x]; if (!alt) return; const n = toItem(alt, it.q || {}); n.alts = [it.fd, ...it.alts.filter((_, y) => y !== x)].filter(Boolean).slice(0, 3); n.showAlts = true; c.items[j] = n; }
  chatSave(); drawChat(false); };
function gStatus() { const k = gKey(); $('#g-st').textContent = k ? `Key saved (ends in ${k.slice(-4)}). Photo snap is ready.` : 'No key yet. Without a key, photo snap is off but the chat still works.'; $('#g-del').classList.toggle('hidden', !k); }
$('#g-save').onclick = () => { const v = $('#g-key').value.trim(); if (!v) { toast('Paste your key first'); return; } if (!/^[A-Za-z0-9_\-.]{20,200}$/.test(v)) { toast('That key looks incomplete'); return; } storeSet(GKEY, v); $('#g-key').value = ''; $('#g-key').blur(); gStatus(); toast('Gemini key saved on this phone'); };
$('#g-del').onclick = () => { try { localStorage.removeItem(GKEY); } catch (e) { if (memStore) delete memStore[GKEY]; } gStatus(); toast('Gemini key removed'); };
$('#bk-on').onchange = e => { S.settings.bank = e.target.checked; saveSettings(); render(); toast(e.target.checked ? 'Calorie bank on' : 'Calorie bank off'); };
$('#bk-day').onchange = e => { S.settings.bankDay = +e.target.value; saveSettings(); render(); };
if ($('#wt-goal')) $('#wt-goal').onchange = e => { const v = Math.round(+e.target.value); if (!(v >= 1 && v <= 20)) { toast('Pick 1 to 20 glasses'); e.target.value = wGoalW(); return; } S.settings.waterGoal = v; saveSettings(); render(); toast('Water goal saved'); };
$('#go-foods').innerHTML = ICON.star; $('#go-foods').onclick = () => go('foods');
$('#c-set').innerHTML = ICON.gear; $('#c-back').innerHTML = ICON.back; $('#t-add').innerHTML = ICON.plus; $('#nx-more').innerHTML = ICON.shuffle + 'Shuffle'; $('#c-cam').innerHTML = ICON.photo; $('#c-send').innerHTML = ICON.send;

/* ---------- navigation + events ---------- */
const ROOT = ['home', 'stats'];
function go(v, back) { if (!$('#v-' + v)) return;
  if (!back && v !== S.view) { if (ROOT.includes(v)) S.hist = []; else { S.hist = S.hist || []; S.hist.push(S.view); if (S.hist.length > 8) S.hist.shift(); } }
  if (v === 'home') S.sel = todayKey(); S.view = v;
  const bb = ROOT.includes(v); $('#bbar').classList.toggle('hidden', !bb); $('#mdbar').classList.toggle('hidden', v !== 'meal');
  $('#bb-ph').textContent = v === 'stats' ? 'Ask about your week…' : 'I ate…';
  $('#bb-sw').innerHTML = v === 'stats' ? ICON.home : ICON.chart; $('#bb-sw').setAttribute('aria-label', v === 'stats' ? 'Today' : 'Week');
  $('#composer').classList.toggle('hidden', v !== 'chat'); document.body.classList.toggle('chatv', v === 'chat'); document.body.classList.toggle('bbv', bb); document.body.classList.toggle('mdv', v === 'meal');
  for (const s of $$('main > section')) { const on = s.id === 'v-' + v; s.classList.toggle('hidden', !on); if (on) { s.classList.remove('view'); void s.offsetWidth; s.classList.add('view'); } }
  window.scrollTo(0, 0); render(); if (v === 'chat') drawChat(); }
function goBack() { const h = S.hist || []; let p = h.pop(); while (p && (p === S.view || !$('#v-' + p))) p = h.pop(); go(p || 'home', true); }
function render() { applyLook(); if (S.view === 'chat') renderChatSum(); else if (S.view === 'home') renderHome(); else if (S.view === 'today') renderToday(); else if (S.view === 'foods') renderFoods(); else if (S.view === 'stats') renderStats(); else if (S.view === 'body') renderBody(); else if (S.view === 'meal') renderMeal();
  else if (S.view === 'set' && !(document.activeElement && document.activeElement.closest && document.activeElement.closest('#v-set'))) renderSet(); checkBadges(); }
document.addEventListener('click', e => { if (e.target.closest('[data-back]')) goBack(); });
for (const b of $$('[data-back]')) b.innerHTML = ICON.back;
$('#t-add').onclick = () => sheetAdd('search');
$('#h-menu').onclick = sheetMenu;
$('#h-av').onclick = () => go('body');
$('#h-mbar').onclick = () => { S.sel = todayKey(); go('today'); };
$('#h-meals').onclick = e => { const b = e.target.closest('[data-meal]'); if (b) openMeal({ mode: 'meal', k: todayKey(), meal: b.dataset.meal }); };
$('#h-upc').onclick = () => { const m = $('#h-upc').dataset.upc; S.sel = todayKey(); sheetAdd('search', m || defMeal()); };
$('#bb-in').onclick = () => { const from = S.view; go('chat'); const i = $('#c-in'); i.placeholder = from === 'stats' ? 'Ask about your week…' : 'I ate…'; i.focus(); };
$('#bb-sw').onclick = () => go(S.view === 'stats' ? 'home' : 'stats');
$('#bb-plus').onclick = sheetPlus;
$('#tiles').onclick = e => { const b = e.target.closest('[data-tl]'); if (!b) return; const a = b.dataset.tl;
  if (a === 'bank') sheetBank(); else if (a === 'protein') { go('chat'); me('suggest'); } else if (a === 'shop') sheetShop(); else if (a === 'streak') sheetStreak();
  else if (a === 'goal') { if (!(+prof().goalKg)) sheetGoal(); else { go('body'); const g = $('#goal-card'); if (g && g.scrollIntoView) g.scrollIntoView({ block: 'center' }); } } };
$('#f-new').innerHTML = ICON.plus;
$('#s-ic1').innerHTML = ICON.search; $('#i-dl').innerHTML = ICON.dl; $('#i-csv').innerHTML = ICON.csv; $('#i-up').innerHTML = ICON.up;
$('#strip').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; S.sel = b.dataset.k; render(); };
$('#daytype').onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = ensureDay(S.sel); if (d.type === b.dataset.t) return; d.type = b.dataset.t; saveDay(S.sel); render(); };
$('#streak').onclick = sheetStreak; $('#st-fire').onclick = sheetStreak;
$('#b-copy').onclick = () => { const k = S.sel, r = copyY(k); if (!r) return; toast('Copied ' + r.n + ' meals', 'Undo', () => { const d = S.days[k]; if (d) { d.entries = d.entries.filter(x => !r.ids.includes(x.id)); saveDay(k); render(); } }); };
$('#log').onclick = e => { const a = e.target.closest('[data-addm]'); if (a) { sheetAdd('search', a.dataset.addm); return; } const b = e.target.closest('[data-e]'); if (!b) return; const en = day(S.sel).entries.find(x => x.id === b.dataset.e); if (en) sheetEntry(en); };
$('#f-mode').onclick = e => { const b = e.target.closest('button'); if (!b) return; fMode = b.dataset.fm; hDays = 30; renderFoods(); };
$('#h-f').onclick = e => { const b = e.target.closest('button'); if (!b) return; hFilter = b.dataset.hf; renderHist(); };
$('#h-more').onclick = () => { hDays += 30; renderHist(); };
$('#f-new').onclick = () => sheetFood(null);
$('#f-q').oninput = renderFoods;
$('#foods').onclick = e => { const b = e.target.closest('[data-f]'); if (b) sheetQty(S.foods.find(f => f.id === b.dataset.f)); };
$('#w-date').onchange = renderBody;
$('#w-m').onclick = () => { const i = $('#w-kg'); i.value = (Math.max(20, (parseFloat(i.value) || parseFloat(i.placeholder) || 75) - 0.1)).toFixed(1); };
$('#w-p').onclick = () => { const i = $('#w-kg'); i.value = ((parseFloat(i.value) || parseFloat(i.placeholder) || 75) + 0.1).toFixed(1); };
$('#w-list').onclick = e => { const b = e.target.closest('[data-wd]'); if (!b) return; $('#w-date').value = b.dataset.wd; renderBody(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
$('#w-save').onclick = () => { const k = $('#w-date').value || todayKey(), v = parseFloat($('#w-kg').value);
  if (k > todayKey()) { toast("You can't log a future weigh-in"); return; }
  const d = ensureDay(k); if (!isFinite(v) || v <= 0) { if (d.weight) { delete d.weight; saveDay(k); render(); toast('Weigh-in cleared'); } else toast('Enter your weight'); return; }
  if (v < 20 || v > 400) { toast('That weight looks off'); return; } d.weight = n1(v); saveDay(k); $('#w-kg').blur(); render(); toast('Weight saved'); };
$('#p-g').onchange = () => fillRates(prof().rate);
$('#p-save').onclick = () => { const h = parseFloat($('#p-h').value), a = parseInt($('#p-a').value, 10);
  if (!(h >= 100 && h <= 250)) { toast('Height should be in cm, e.g. 170'); return; } if (!(a >= 13 && a <= 100)) { toast('Enter your age'); return; }
  const og = prof(); const nmv = $('#p-name').value.trim().slice(0, 30); S.settings.profile = { ...og, name: nmv, h: n1(h), age: a, sex: $('#p-s').value, scale: $('#p-scale').value, act: parseFloat($('#p-act').value), goal: $('#p-g').value, rate: parseFloat($('#p-r').value) || 0, wd: parseInt($('#p-wd').value, 10) };
  document.activeElement && document.activeElement.blur && document.activeElement.blur(); saveSettings(); render(); toast('Profile saved'); };
$('#s-split').onchange = e => { if (!isSingle() && !S.settings.targets.single) S.settings.targets.single = singleT(); S.settings.split = e.target.checked; saveSettings(); renderSet(); toast(e.target.checked ? 'Rest and workout targets on' : 'One target every day'); };
$('#s-save').onclick = () => { const T = clone(S.settings.targets); if (isSingle() && !T.single) T.single = singleT();
  for (const i of $$('#v-set input[data-k]')) { const v = parseFloat(i.value); if (isFinite(v) && v >= 0) { T[i.dataset.k] = T[i.dataset.k] || {}; T[i.dataset.k][i.dataset.f] = n0(v); } }
  S.settings.targets = T; document.activeElement && document.activeElement.blur && document.activeElement.blur(); saveSettings(); renderSet(); toast('Targets saved'); };
$('#v-set').addEventListener('input', e => { const i = e.target; if (!i.dataset.k) return; const t = {}; for (const f of ['kcal', 'p', 'f']) t[f] = parseFloat($(`#t-${i.dataset.k}-${f}`).value) || 0; $({ rest: '#s-rest-c', workout: '#s-work-c', single: '#s-one-c' }[i.dataset.k]).textContent = `Carbs fill the rest: ${carbsOf(t)} g`; });

/* day change while the app stays open */
let lastToday = todayKey();
function tick() { const t = todayKey(); if (t !== lastToday) { if (S.sel === lastToday) S.sel = t; lastToday = t; render(); } }
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
setInterval(tick, 60000);

/* ---------- boot ---------- */
/* ---------- app lock (PIN + Face ID) ---------- */
// A gate against someone holding the unlocked phone. Data itself is not encrypted.
const LK = 'nutrio-lock', LK_AWAY = 60000;
const lockGet = () => { try { const v = JSON.parse(localStorage.getItem(LK) || 'null'); return v && v.hash && v.salt && v.len >= 4 && v.len <= 6 ? v : null; } catch (e) { return null; } };
const lockPut = v => { try { v ? localStorage.setItem(LK, JSON.stringify(v)) : localStorage.removeItem(LK); } catch (e) {} };
const b64u = buf => { let s = ''; for (const b of new Uint8Array(buf)) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), ch => ch.charCodeAt(0));
const rnd = n => crypto.getRandomValues(new Uint8Array(n));
async function pinHash(pin, salt) { return b64u(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pin))); }
async function pinCheck(pin) {
  const L = lockGet(); if (!L) return true; const okp = (await pinHash(pin, L.salt)) === L.hash;
  if (okp) { L.fails = 0; L.until = 0; } else { L.fails = (L.fails || 0) + 1; if (L.fails >= 5) L.until = Date.now() + Math.min(300000, 30000 * 2 ** (L.fails - 5)); }
  lockPut(L); return okp;
}
const waitLeft = () => { const L = lockGet(); return L && L.until > Date.now() ? Math.ceil((L.until - Date.now()) / 1000) : 0; };
let bioOk = false, locked = false, lkBuf = '', hiddenAt = 0, bioBusy = false;
async function bioCheck() {
  try { bioOk = location.protocol === 'https:' && !!(window.PublicKeyCredential && navigator.credentials && PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()); }
  catch (e) { bioOk = false; } return bioOk;
}
async function bioEnroll() {
  const cred = await navigator.credentials.create({ publicKey: { challenge: rnd(32), rp: { name: 'Nutrio', id: location.hostname }, user: { id: rnd(16), name: 'Nutrio app lock', displayName: 'Nutrio app lock' },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' }, timeout: 60000, attestation: 'none' } });
  if (!cred || !cred.rawId) throw new Error('no credential'); return b64u(cred.rawId);
}
async function bioVerify(id) {
  const a = await navigator.credentials.get({ publicKey: { challenge: rnd(32), rpId: location.hostname, allowCredentials: [{ type: 'public-key', id: unb64u(id), transports: ['internal'] }], userVerification: 'required', timeout: 60000 } });
  if (!a || b64u(a.rawId) !== id) return false; const ad = a.response && a.response.authenticatorData;
  return !!ad && (new Uint8Array(ad)[32] & 4) === 4; // UV flag: Face ID / passcode was checked on the device
}
const padHTML = bio => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-k="${n}">${n}</button>`).join('') +
  `<button type="button" class="nb${bio ? '' : ' hide'}" data-k="bio" aria-label="Unlock with Face ID">${ICON.face}</button><button type="button" data-k="0">0</button><button type="button" class="nb" data-k="del" aria-label="Delete">${ICON.bksp}</button>`;
const dotsHTML = (n, f) => Array.from({ length: n }, (_, i) => `<i class="${i < f ? 'on' : ''}"></i>`).join('');
function lkMsg(t) { $('#lk-msg').textContent = t; }
function lkDots() { const L = lockGet(); $('#lk-dots').innerHTML = dotsHTML(L ? L.len : 4, lkBuf.length); }
function lkShake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); try { navigator.vibrate && navigator.vibrate(60); } catch (e) {} }
function lockShow(auto) {
  const L = lockGet(); if (!L) return; locked = true; lkBuf = ''; const el = $('#lock');
  el.classList.remove('hidden', 'cover'); el.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked');
  $('#lk-main').classList.remove('hidden'); $('#lk-forgot').classList.add('hidden'); $('#lk-cf').value = ''; $('#lk-wipe').disabled = true;
  const w = waitLeft(); lkMsg(w ? `Too many tries. Wait ${w} s.` : ''); $('#lk-pad').innerHTML = padHTML(!!(L.cred && bioOk)); lkDots();
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  if (auto && L.cred && bioOk) setTimeout(() => lkBio(true), 400);
}
function lockHide() { locked = false; lkBuf = ''; const el = $('#lock'); el.classList.add('hidden'); el.classList.remove('cover'); el.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked'); }
async function lkBio(quiet) {
  const L = lockGet(); if (!L || !L.cred || !bioOk || bioBusy || !locked) return; bioBusy = true;
  try { if (await bioVerify(L.cred)) { L.fails = 0; L.until = 0; lockPut(L); lockHide(); } else if (!quiet) lkMsg("Face ID didn't match. Use your PIN."); }
  catch (e) { if (!quiet) lkMsg("Face ID didn't work. Use your PIN."); }
  finally { bioBusy = false; }
}
async function lkKey(k) {
  if (!locked) return; if (k === 'bio') return lkBio(false); if (k === 'del') { lkBuf = lkBuf.slice(0, -1); lkDots(); return; }
  const L = lockGet(); if (!L) return lockHide(); const w = waitLeft(); if (w) { lkMsg(`Too many tries. Wait ${w} s.`); return; }
  if (lkBuf.length >= L.len) return; lkBuf += k; lkDots(); if (lkBuf.length < L.len) return;
  const pin = lkBuf; if (await pinCheck(pin)) { lockHide(); return; }
  lkBuf = ''; lkDots(); lkShake($('#lk-dots')); const w2 = waitLeft(); lkMsg(w2 ? `Too many tries. Wait ${w2} s.` : 'Wrong PIN. Try again.');
}
function lockWipe() {
  for (const k of ['nutrio-pwa-v1', 'nutrio-chat-v1', 'nutrio-gemini-key', LK]) { try { localStorage.removeItem(k); } catch (e) {} }
  location.reload();
}
$('#lk-pad').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) lkKey(b.dataset.k); });
document.addEventListener('keydown', e => { if (!locked || $('#lk-main').classList.contains('hidden')) return; if (/^[0-9]$/.test(e.key)) { e.preventDefault(); lkKey(e.key); } else if (e.key === 'Backspace') { e.preventDefault(); lkKey('del'); } });
$('#lk-forgot-b').onclick = () => { $('#lk-main').classList.add('hidden'); $('#lk-forgot').classList.remove('hidden'); };
$('#lk-cancel').onclick = () => { $('#lk-forgot').classList.add('hidden'); $('#lk-main').classList.remove('hidden'); };
$('#lk-cf').oninput = () => { $('#lk-wipe').disabled = $('#lk-cf').value.trim().toUpperCase() !== 'RESET'; };
$('#lk-wipe').onclick = () => { if ($('#lk-cf').value.trim().toUpperCase() === 'RESET') lockWipe(); };
function lkAway() { if (!lockGet()) return; hiddenAt = Date.now(); if (!locked) { const el = $('#lock'); el.classList.remove('hidden'); el.classList.add('cover'); } }
function lkBack() { if (!lockGet()) { lockHide(); return; } if (locked) return; if (hiddenAt && Date.now() - hiddenAt >= LK_AWAY) lockShow(true); else lockHide(); hiddenAt = 0; }
document.addEventListener('visibilitychange', () => document.hidden ? lkAway() : lkBack());
window.addEventListener('pagehide', lkAway); window.addEventListener('pageshow', e => { if (e.persisted) lkBack(); });

/* PIN entry in a sheet: setting, confirming or checking the PIN from Settings */
function sheetPin(o) {
  // o: { title, sub, len (fixed) or 0 for 4 to 6 digits, onPin(pin) -> Promise<true | string>, onCancel }
  let buf = '', done = false; const fixed = o.len || 0;
  openSheet(head(o.title) + `<div class="pin-sh"><p class="lk-m" id="ps-m">${o.sub || ''}</p><div class="lk-dots" id="ps-d"></div><div class="pad" id="ps-pad">${padHTML(false)}</div>
    ${fixed ? '' : '<button class="btn pri" id="ps-next" style="width:100%;margin-top:18px" disabled>Next</button>'}</div>`, () => {
    const dots = () => { $('#ps-d').innerHTML = dotsHTML(fixed || Math.max(4, buf.length), buf.length); if (!fixed) $('#ps-next').disabled = buf.length < 4; };
    const submit = async () => { const pin = buf; buf = ''; let r; try { r = await o.onPin(pin); } catch (err) { r = "Couldn't save a PIN in this browser. Open Nutrio from your home screen."; } if (r === true) { done = true; return; } dots(); lkShake($('#ps-d')); const m = $('#ps-m'); m.textContent = r || 'Try again.'; m.classList.add('err'); };
    $('#ps-pad').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k;
      if (k === 'del') buf = buf.slice(0, -1); else if (/^[0-9]$/.test(k) && buf.length < (fixed || 6)) buf += k; else return;
      dots(); if (fixed && buf.length === fixed) submit(); };
    if (!fixed) $('#ps-next').onclick = () => { if (buf.length >= 4) submit(); };
    dots(); onClose = () => { if (!done && o.onCancel) o.onCancel(); };
  });
}
function pinVerifySheet(title, then) {
  const L = lockGet(); if (!L) return then();
  sheetPin({ title, sub: 'Enter your current PIN', len: L.len, onPin: async pin => { const w = waitLeft(); if (w) return `Too many tries. Wait ${w} s.`; if (await pinCheck(pin)) { then(); return true; } const w2 = waitLeft(); return w2 ? `Too many tries. Wait ${w2} s.` : 'Wrong PIN. Try again.'; }, onCancel: renderLockSet });
}
function pinNewSheet(keep, after) {
  sheetPin({ title: 'Set a PIN', sub: 'Pick 4 to 6 digits', len: 0, onCancel: renderLockSet, onPin: async first => {
    setTimeout(() => sheetPin({ title: 'Confirm your PIN', sub: 'Type the same PIN again', len: first.length, onCancel: renderLockSet, onPin: async again => {
      if (again !== first) return "That didn't match. Try again.";
      const salt = b64u(rnd(16)), old = keep ? lockGet() : null;
      lockPut({ v: 1, salt, hash: await pinHash(first, salt), len: first.length, cred: old && old.cred || null, fails: 0, until: 0 });
      closeSheet(); renderLockSet(); after && after(); return true; } }), 0);
    return true; } });
}
async function bioTurnOn() {
  const L = lockGet(); if (!L) return;
  try { L.cred = await bioEnroll(); lockPut(L); toast('Face ID is on'); }
  catch (e) { toast(e && e.name === 'NotAllowedError' ? 'Face ID was cancelled' : "Face ID couldn't be set up here"); }
  renderLockSet();
}
function renderLockSet() {
  const L = lockGet(); $('#lk-on').checked = !!L; $('#lk-more').classList.toggle('hidden', !L);
  $('#lk-biorow').classList.toggle('hidden', !bioOk); $('#lk-bioon').checked = !!(L && L.cred);
}
$('#lk-on').onchange = e => {
  if (e.target.checked && !(window.crypto && crypto.subtle && crypto.getRandomValues)) { e.target.checked = false; toast("This browser can't keep a PIN. Open Nutrio from your home screen."); return; }
  setTimeout(() => { if (!$('#sheet').classList.contains('show') && !!lockGet() !== $('#lk-on').checked) { renderLockSet(); toast("Couldn't open the PIN screen. Close Nutrio fully and open it again."); } }, 700);
  if (e.target.checked) pinNewSheet(false, () => { toast('App lock is on'); if (bioOk) setTimeout(() => openSheet(head('Use Face ID too?', 'Not now') + `<p class="note" style="margin-top:0">Unlock Nutrio with Face ID. Your PIN still works if Face ID fails.</p><div class="sh-acts"><button class="btn pri" id="fb-yes">${ICON.face}Turn on Face ID</button></div>`, () => { $('#fb-yes').onclick = () => { closeSheet(); bioTurnOn(); }; }), 350); });
  else pinVerifySheet('Turn off app lock', () => { lockPut(null); closeSheet(); renderLockSet(); toast('App lock is off'); });
};
$('#lk-bioon').onchange = e => { const L = lockGet(); if (!L) return renderLockSet(); if (e.target.checked) bioTurnOn(); else { L.cred = null; lockPut(L); renderLockSet(); toast('Face ID is off. Your PIN still works.'); } };
$('#lk-chg').onclick = () => pinVerifySheet('Change PIN', () => setTimeout(() => pinNewSheet(true, () => toast('PIN changed')), 0));
$('#lk-now').onclick = () => lockShow(false);
load(); chatLoad(); try { localStorage.removeItem('nutrio-look'); } catch (e) {} applyLook(); fillRates(0.5);
if (!chat.length) push({ who: 'bot', text: "Hi! I'm Nutrio. Type what you ate, like **nasi lemak telur + teh o ais**, and I'll count it right away.\nYou can also type **weight 74.6** to save your weight. Tap the camera to snap a meal or a menu.", acts: [{ l: 'What else can you do?', a: 'say', d: 'help' }] });
go('home');
if (lockGet()) lockShow(false);
bioCheck().then(() => { renderLockSet(); const L = lockGet(); if (locked && L) { $('#lk-pad').innerHTML = padHTML(!!(L.cred && bioOk)); if (L.cred && bioOk) lkBio(true); } });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol === 'https:') window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
window.__nutrio = { lockGet, lockShow, lockHide, lkKey, pinHash, isLocked: () => locked, lkAway, lkBack, setAway: t => { hiddenAt = t; }, setBio: v => { bioOk = v; }, S, render, sheetWeight, sheetBell, quickWater, emo, renderHome, parseBackup, applyBackup, go, sheetAdd, sheetStreak, me, handle, parseFood, bank, chat: () => chat, snapResult, snapErr, askGemini, sheetShop, sheetBank, addWater, waterStreak, runAct, art, artKey, ART, openMeal, goBack, sheetMenu, sheetPlus, renderStats, coachNote, upcomingSlot, weekMsg, setPeriod: (m, o) => { pMode = m; pOff = o || 0; } };
})();
