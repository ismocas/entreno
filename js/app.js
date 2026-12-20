// Interfaz de la app: pestañas, entrenamiento en curso, resumen y ajustes.
import { EX, EQUIP, weekInfo, daysForWeek, isTestWeek, intervalPhases, circuitPhases, PLACES, isRun } from './plan.js';
import {
  today, parseDate, fmtDate, addDays, niceDate, planWeek, sessionFor, isDone, flow, weekStart, shiftDate, trainingDates,
  isPlanRec, weekStreak, matchOn, TARGET, placeFor,
  setExamMode, incrementFor, suggest, history, flexLevel, FLEX_LEVELS, pullTarget, negativesFor, exerciseStats,
  testResults, dropPct, todayPlan, mondayOf, e1rm,
} from './engine.js';
import { load, save, askPersist, exportFile, parseImport, PROFILES, lastProfile, setLastProfile, useProfile, peekProfile } from './storage.js';
import { techFor, howFor, NOTE_STRENGTH, NOTE_POWER, techSalud, videoHow, searchVideo } from './tech.js';
import { PLACES_SALUD, targetSalud, weekInfo as sWeekInfo, flow as sFlow, todayPlan as sTodayPlan, stepsGoal, walkMinutes, isTestWeek as sIsTestWeek,
  intro, glosario, PAUTAS, MARGIN, marginLabel, setVariant, isLite, isSaludCode, isFlex, flexToday, FLEX_LEVELS as LV_FLEX, FLEX_STEP } from './salud.js';
import { THEMES, SWATCHES, DEFAULT_THEME, DEFAULT_ACCENT, LOGO, applyTheme, themeOf, accentOf, readableAccent, hslOf, hexFromHsl } from './theme.js';

// Perfiles: cada uno con su plan y sus datos. La app abre el último perfil usado.
let activeId = lastProfile();
const activeProfile = () => PROFILES.find((p) => p.id === activeId) || null;
let state = activeProfile() ? useProfile(activeProfile()) : load();
setVariant(activeProfile()?.variant);
// Plan del perfil activo: kleos (rendimiento) o salud (Mari)
const sal = () => activeProfile()?.plan === 'salud';
const curFlow = () => (sal() ? sFlow(state) : flow(state));
const wInfo = (w) => (sal() ? sWeekInfo(w) : weekInfo(w));
const target = () => (sal() ? targetSalud() : TARGET);
const lite = () => sal() && isLite();
const flexP = () => sal() && isFlex(); // Lourdes
// Papá: los textos del plan salud están en femenino; se pasan a masculino al pintar la pantalla
const MASC = [['Press militar sentada', 'Press militar sentado'], ['Tumbada', 'Tumbado'], ['tumbada', 'tumbado'],
  ['Sentada', 'Sentado'], ['sentada', 'sentado'], ['quedarte corta', 'quedarte corto']];
const masc = (html) => MASC.reduce((h, [a, b]) => h.split(a).join(b), html);
const ofPlan = (k) => (EX[k]?.plan === 'salud') === sal();
const ui = { how: {}, tab: 'hoy', view: null, sub: null, preview: null, showList: false, editSet: null, openWeek: null,
  progressKey: null, dialog: null, toast: null, match: null, calMonth: 0, profiles: !activeProfile(), dic: false, intro: false };
const mem = { restBuzzed: {}, gtIdx: null, gtBeep: {} };

// ---------- Utilidades ----------
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const kgf = (x) => (x === null || x === undefined ? '—' : String(Math.round(x * 100) / 100).replace('.', ','));
const secf = (x) => x.toFixed(2).replace('.', ',');
const clock = (sec) => { sec = Math.max(0, Math.ceil(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };
const num = (v) => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; };
const pct = (x) => (x === null || x === undefined ? '—' : `${x >= 0 ? '+' : ''}${x.toFixed(1).replace('.', ',')} %`);

const P = {
  home: '<path d="M5 12H3l9-9 9 9h-2"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4M8 3v4M4 11h16"/>',
  chart: '<path d="M4 19h16"/><path d="M4 15l4-6 4 2 4-5 4 4"/>',
  sliders: '<path d="M4 6h8M16 6h4M4 12h2M10 12h10M4 18h11M19 18h1"/><circle cx="14" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  rise: '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  right: '<path d="M9 6l6 6-6 6"/>', left: '<path d="M15 6l-6 6 6 6"/>', down: '<path d="M6 9l6 6 6-6"/>', up: '<path d="M6 15l6-6 6 6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M5 6v.01M5 12v.01M5 18v.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  download: '<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12"/>',
  upload: '<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 9l5-5 5 5M12 4v12"/>',
  share: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4"/>',
  pencil: '<path d="M4 20h4L18.5 9.5a2.83 2.83 0 1 0-4-4L4 16v4M13.5 6.5l4 4"/>',
  bulb: '<path d="M9 16a5 5 0 1 1 6 0 3.5 3.5 0 0 0-1 3 2 2 0 0 1-4 0 3.5 3.5 0 0 0-1-3M9.7 17h4.6"/>',
  pin: '<circle cx="12" cy="11" r="3"/><path d="M17.66 16.66l-4.25 4.24a2 2 0 0 1-2.82 0l-4.25-4.24a8 8 0 1 1 11.32 0z"/>',
  pause: '<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>',
  swap: '<path d="M7 10h14l-4-4M17 14H3l4 4"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  shield: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>',
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM19 17H6"/>',
};
const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

const KIND = { L: 'piernas', X: 'tren superior', J: 'velocidad y sprints', V: 'carrera aeróbica', S: 'cuerpo completo', T: 'tests',
  A: 'cuerpo completo A', B: 'cuerpo completo B', MA: 'la sesión A', MB: 'la sesión B', PA: 'la sesión A', PB: 'la sesión B', NA: 'la sesión A', NB: 'la sesión B' };
const SPORT = { futbol: 'Fútbol', padel: 'Pádel' };

function buzz(pattern) {
  if (!state.settings.vibrate) return;
  try { navigator.vibrate?.(pattern); } catch (e) { /* sin soporte */ }
}

function commit() { save(state); render(); }

function toast(text, actionLabel, onAction) {
  ui.toast = { text, actionLabel, onAction, id: Date.now() };
  const id = ui.toast.id;
  render();
  setTimeout(() => { if (ui.toast?.id === id) { ui.toast = null; render(); } }, actionLabel ? 10000 : 2800);
}

function dialog(o) { ui.dialog = o; render(); }

// ---------- Nombres y descripciones ----------
function stepName(s) {
  if (s.type === 'bodyweight' && s.key === 'flexiones') return FLEX_LEVELS[s.level || 0];
  return s.name || EX[s.key]?.name || s.title || '';
}

function stepDesc(s) {
  const ex = EX[s.key] || {};
  switch (s.type) {
    case 'checklist': return `~${s.minutes} min · ${s.items.length} ejercicios`;
    case 'strength': case 'bodyweight': {
      if (s.round) return `Vuelta ${s.round} · ${s.repMin}-${s.repMax} repeticiones${ex.side ? ' ' + ex.side : ''}`;
      const r = s.rir !== null && s.rir !== undefined ? (sal() ? ' · margen ' : ' · RIR ') + (s.rirText || s.rir) : '';
      return sal() ? `${s.sets} series de ${s.repMin}-${s.repMax}${ex.side ? ' ' + ex.side : ''}${r} · descanso ${s.restText}`
        : `${s.sets} × ${s.repMin}-${s.repMax}${ex.side ? ' ' + ex.side : ''}${r} · ${s.restText}`;
    }
    case 'dominadas': return `${s.sets} × ${pullsText(s)} · ${s.restText}`;
    case 'power': return `${s.sets} × ${s.reps}${s.unit ? ' × ' + s.unit : ''}${s.side ? ' por lado' : ''}`;
    case 'hold': return s.round ? `Vuelta ${s.round} · ${s.sec} s` : `${s.sets} × ${s.sec} s${s.side ? ' por lado' : ''}`;
    case 'sprint': return `${s.series > 1 ? s.series + ' series × ' : ''}${s.reps} × ${s.distance} al ${s.intensity} · recuperación ${s.recoveryText}`;
    case 'intervals': return s.desc;
    case 'circuit': return `${s.rounds} vueltas · ${s.work} s trabajo / ${s.rest} s descanso · ${s.stations.length} estaciones`;
    case 'measure': return 'Prueba: apunta tu resultado';
  }
  return '';
}

function pullsText(s) {
  const n = s.pulls ?? 2, neg = s.neg ?? negativesFor(n);
  if (n >= 6) return `${n} dominadas (objetivo 6-8)`;
  return `(${n} dominadas + ${neg} negativas)`;
}

function lastText(key) {
  const h = history(state, key);
  const last = h[h.length - 1];
  if (!last) return null;
  const reps = last.sets.map((x) => x.reps).join(' · ');
  if (last.sets[0].kg !== undefined) {
    const w = Math.min(...last.sets.map((x) => x.kg || 0));
    return w > 0 ? `${reps} con ${kgf(w)} kg` : `${reps} sin peso`;
  }
  return `${reps} reps`;
}

// Añade a cada paso la sugerencia de peso y los objetivos calculados
function prepSteps(steps) {
  return steps.map((s) => {
    const c = { ...s };
    if (s.type === 'strength') {
      c.sug = suggest(state, s.key, { repMin: s.repMin, repMax: s.repMax, rir: s.rir, deload: !!s.deload });
      c.lastText = lastText(s.key);
    } else if (s.type === 'bodyweight') {
      if (s.key === 'flexiones') c.level = flexLevel(state);
      c.lastText = lastText(s.key);
    } else if (s.type === 'dominadas') {
      c.pulls = pullTarget(state); c.neg = negativesFor(c.pulls); c.lastText = lastText('dominadas');
    }
    return c;
  });
}

// ---------- Sesión en curso ----------
const cur = () => state.current;
function logOf(i) {
  const c = cur();
  if (!c.logs[i]) {
    const s = c.steps[i];
    c.logs[i] = s.type === 'checklist' ? { checked: [] }
      : ['strength', 'bodyweight', 'dominadas'].includes(s.type) ? { sets: [] }
      : s.type === 'sprint' ? { times: [] }
      : s.type === 'circuit' ? { rpe: [] }
      : s.type === 'measure' ? { values: {} }
      : {};
  }
  return c.logs[i];
}

function totalOf(s) {
  if (s.type === 'hold') return s.sets * (s.side ? 2 : 1);
  if (s.type === 'power') return s.sets;
  if (s.type === 'sprint') return s.series * s.reps;
  return s.sets;
}

function stepDone(i) {
  const c = cur(), s = c.steps[i], lg = c.logs[i];
  if (!lg) return false;
  switch (s.type) {
    case 'checklist': return lg.checked.length >= s.items.length || lg.visited;
    case 'strength': case 'bodyweight': case 'dominadas': return lg.sets.length >= s.sets;
    case 'power': case 'hold': return (lg.done || 0) >= totalOf(s);
    case 'sprint': return lg.times.length >= totalOf(s);
    default: return !!lg.done;
  }
}

function startSession(item) {
  if (state.current) { toast('Ya tienes una sesión en curso'); return; }
  item = { ...item, place: placeFor(state, item) };
  const def = sessionFor(state, item);
  state.current = {
    key: item.key, code: def.code, week: item.week, date: item.date, title: def.title, subtitle: def.subtitle,
    item: { ...item }, short: !!item.short, re: !!item.re, rw: item.rw || 0,
    exam: !!def.exam, deload: !!def.deload, startedAt: Date.now(), step: 0, logs: {},
    steps: prepSteps(def.steps), rest: null, sw: null, hold: null, gt: null, note: '',
  };
  ui.view = 'session'; ui.editSet = null; ui.showList = false; ui.preview = null;
  pushNav(); askPersist(); commit(); window.scrollTo(0, 0);
}

function startRest(sec, label = 'Descanso') {
  if (!sec) return;
  cur().rest = { endsAt: Date.now() + sec * 1000, total: sec, label };
}

function goStep(i) {
  const c = cur();
  if (i < 0 || i >= c.steps.length) return;
  const prev = c.steps[c.step];
  if (prev?.type === 'checklist') logOf(c.step).visited = true;
  c.step = i; c.sw = null; c.hold = null; c.ct = null; ui.editSet = null; ui.showList = false;
  commit(); window.scrollTo(0, 0);
}

function draftFor(i) {
  const c = cur(), s = c.steps[i], lg = logOf(i);
  if (lg.draft) return lg.draft;
  const prev = lg.sets[lg.sets.length - 1];
  if (s.type === 'strength') return { reps: prev?.reps ?? s.repMin, kg: prev?.kg ?? (s.sug?.kg ?? 0), rir: sal() ? null : prev?.rir ?? (s.rir ?? null) };
  if (s.type === 'bodyweight' && s.round && !prev) {
    const before = c.steps.map((x, k) => (k < i && x.key === s.key ? c.logs[k]?.sets?.slice(-1)[0] : null)).filter(Boolean).pop();
    return { reps: before?.reps ?? s.repMin, rir: null };
  }
  if (s.type === 'bodyweight') return { reps: prev?.reps ?? s.repMin, rir: prev?.rir ?? (s.rir ?? null) };
  return { reps: prev?.reps ?? s.pulls, neg: prev?.neg ?? s.neg };
}

function stepper(field, value, label, i) {
  return `<div><div class="lbl">${label}</div><div class="stp">
    <button data-a="stp" data-i="${i}" data-f="${field}" data-d="-1" aria-label="Menos">${ic('minus')}</button>
    <input data-input="draft" data-i="${i}" data-f="${field}" inputmode="decimal" value="${value === null ? '' : kgf(value)}" aria-label="${label}">
    <button data-a="stp" data-i="${i}" data-f="${field}" data-d="1" aria-label="Más">${ic('plus')}</button></div></div>`;
}

function restCard() {
  const r = cur().rest;
  if (!r) return '';
  const rem = (r.endsAt - Date.now()) / 1000;
  let tip = '';
  if (sal()) {
    const n = Object.values(cur().logs).reduce((a, lg) => a + (lg.sets?.length || 0) + (lg.done && typeof lg.done === 'number' ? lg.done : 0), 0);
    tip = `<div class="muted small" style="padding:0 2px">${n % 2 === 0 ? 'Bebe un trago de agua.' : 'En la próxima serie: suelta el aire al hacer fuerza y cógelo al volver. Nunca lo aguantes.'}</div>`;
  }
  return `${tip ? '<div style="display:flex;flex-direction:column;gap:6px">' : ''}<div class="card row" style="padding:12px 14px">
    <div><div class="muted" data-rest-label>${rem > 0 ? esc(r.label) : 'Descanso terminado'}</div>
    <div class="h2 tabnum" style="font-size:24px" data-rest>${clock(rem)}</div></div>
    <div class="btns" style="width:auto">
      <button class="chip" data-a="restAdd" data-d="-15">−15 s</button>
      <button class="chip" data-a="restAdd" data-d="15">+15 s</button>
      <button class="chip" data-a="restSkip" aria-label="Quitar descanso">${ic('x')}</button>
    </div></div>${tip ? tip + '</div>' : ''}`;
}

function noteCard(s) {
  const bits = [];
  if (s.place) bits.push(`<div class="muted" style="display:flex;gap:8px">${ic('pin')}<span>${esc(s.place)}</span></div>`);
  if (s.note) bits.push(`<div class="muted" style="display:flex;gap:8px;color:var(--text2)">${ic('bulb')}<span>${esc(s.note)}</span></div>`);
  return bits.length ? `<div class="card" style="display:flex;flex-direction:column;gap:8px;padding:12px 14px">${bits.join('')}</div>` : '';
}

function trendChip(sug) {
  if (!sug || sug.trend === 'new' || sug.bw) return '';
  const map = { up: ['up', '↑ sube'], up2: ['up', '↑↑ sube doble'], down: ['down', '↓ baja'], eq: ['', '= mantener'], new: ['', 'Arranque'] };
  const [cls, txt] = map[sug.trend] || ['', ''];
  return `<span class="trend ${cls}">${txt}</span>`;
}

// Cada tipo de paso devuelve { head, body, primary }
const R = {};

// Duración de un elemento del calentamiento o de los estiramientos ("30 s", "30 s por lado", "5 min")
function itemTime(it) {
  const m = /^(\d+)\s*(s|min)(\s+por lado)?$/.exec((it.qty || '').trim());
  return m ? { sec: Number(m[1]) * (m[2] === 'min' ? 60 : 1), sides: m[3] ? 2 : 1 } : null;
}

R.checklist = (s, i, lg) => ({
  body: `<div class="list">${s.items.map((it, k) => {
    const on = lg.checked.includes(k);
    const how = howFor(it.name);
    const hk = `${i}-${k}`, open = ui.how[hk];
    const t = itemTime(it), ct = cur().ct, run = ct && ct.i === i && ct.k === k;
    const side = t?.sides === 2 && !on ? lg.sides?.[k] || 0 : 0;
    const left = run ? Math.max(0, (ct.endsAt - Date.now()) / 1000) : 0;
    return `<div class="li">
      <button class="grow" style="text-align:left" data-a="ck" data-i="${i}" data-k="${k}"><div style="${on ? 'color:var(--muted)' : ''}">${esc(it.name)}</div>
      <div class="muted small">${esc(it.qty)}${it.note ? ' · ' + esc(it.note) : ''}</div>
      ${side === 1 && !run ? '<div class="acc small" style="margin-top:4px">Un lado hecho · pulsa ▷ de nuevo para el otro</div>' : ''}
      ${run ? `<div class="ctbar"><i data-ctbar style="width:${(100 * (1 - left / ct.sec)).toFixed(1)}%"></i></div>` : ''}
      ${open ? `<div class="small" style="color:var(--text2);margin-top:6px">${esc(how)}</div>` : ''}</button>
      ${t ? (run ? `<span class="acc tabnum" data-ct style="font-weight:600">${clock(left)}</span>
        <button class="info on" data-a="ctStop" aria-label="Parar el cronómetro">${ic('x')}</button>`
        : `<button class="info" data-a="ctStart" data-i="${i}" data-k="${k}" aria-label="Empezar ${t.sec} segundos">${ic('play')}</button>`) : ''}
      ${open && sal() && videoHow(it.name) ? `<a class="link" href="${videoHow(it.name)}" target="_blank" rel="noopener" style="flex:none">${ic('play')} Vídeo</a>` : ''}
      ${how ? `<button class="info ${open ? 'on' : ''}" data-a="how" data-k="${hk}" aria-label="Cómo se hace">?</button>` : ''}
      <button data-a="ck" data-i="${i}" data-k="${k}" aria-label="Marcar"><span class="check ${on ? 'on' : ''}">${on ? ic('check') : ''}</span></button></div>`;
  }).join('')}</div>`,
});

// Tarjeta "Cómo hacerlo" de cada ejercicio
function techCardSalud(s) {
  const t = techSalud(s);
  if (!t) return '';
  const open = state.settings.techOpen !== false;
  const vid = t.video || searchVideo(stepName(s));
  const row = (a, b) => (b ? `<div class="phase"><span class="acc">${a}</span><span>${esc(b)}</span></div>` : '');
  return `<div class="card tech">
    <button class="row" style="width:100%" data-a="techToggle"><span style="font-weight:600">Cómo se hace</span><span class="muted">${ic(open ? 'up' : 'down')}</span></button>
    ${open ? `<ol>${t.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      ${row('Dónde lo notas', t.feel)}${row('Cuidado con', t.care)}${row('Más fácil', t.easier)}
      <a class="ghost" href="${vid}" target="_blank" rel="noopener" style="margin-top:14px">${ic('play')} ${t.video ? 'Ver vídeo' : 'Buscar un vídeo'}</a>
      ${['strength', 'bodyweight'].includes(s.type) ? `<div class="muted small" style="margin-top:12px">Las últimas repeticiones cuestan más: es normal. ${lite() || flexP() ? 'Para cuando notes que te quedan 2 o 3 más.' : 'Para cuando te quede el margen que marca la app.'}</div>` : ''}` : ''}
  </div>`;
}

function techCard(s) {
  if (sal()) return techCardSalud(s);
  const t = techFor(s);
  if (!t) return '';
  const open = state.settings.techOpen !== false;
  const note = t.power ? NOTE_POWER : ['strength', 'bodyweight', 'dominadas'].includes(s.type) ? NOTE_STRENGTH : '';
  return `<div class="card tech">
    <button class="row" style="width:100%" data-a="techToggle"><span style="font-weight:600">Cómo hacerlo</span><span class="muted">${ic(open ? 'up' : 'down')}</span></button>
    ${open ? `<ul>${t.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${(t.phases || []).map(([a, b]) => `<div class="phase"><span class="acc">${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}
      ${note ? `<div class="muted small" style="margin-top:12px">${esc(note)}</div>` : ''}` : ''}
  </div>`;
}

function setsBlock(s, i, lg, kind) {
  const total = Math.max(s.sets, lg.sets.length);
  const active = ui.editSet ?? (lg.sets.length < s.sets ? lg.sets.length : null);
  const d = draftFor(i);
  const hasRir = kind !== 'dominadas' && s.rir !== null && s.rir !== undefined;
  const ex = EX[s.key] || {};
  const rows = [];
  for (let k = 0; k < total; k++) {
    const x = lg.sets[k];
    if (k === active) {
      let st = '';
      if (kind === 'strength') {
        st = stepper('reps', d.reps, sal() ? 'Repeticiones' : 'Reps', i) + stepper('kg', d.kg, ex.equip === 'mancuernas' ? 'Kg/mano' : 'Kg', i) + (hasRir && !sal() ? stepper('rir', d.rir, 'RIR', i) : '');
      } else if (kind === 'bodyweight') {
        st = stepper('reps', d.reps, sal() ? 'Repeticiones' : 'Reps', i) + (hasRir ? stepper('rir', d.rir, 'RIR', i) : '');
      } else {
        st = stepper('reps', d.reps, 'Dominadas', i) + stepper('neg', d.neg, 'Negativas', i);
      }
      const n = kind === 'strength' ? (hasRir && !sal() ? 3 : 2) : kind === 'bodyweight' ? (hasRir ? 2 : 1) : 2;
      const margin = sal() && hasRir ? `<div style="margin-top:12px"><div class="lbl" style="text-align:left;font-size:13px">¿Cuántas más podrías haber hecho?</div>
        <div class="seg" style="width:100%">${MARGIN.map(([v, l]) => `<button style="flex:1;padding:8px 2px" class="${d.rir === v ? 'on' : ''}" data-a="margin" data-i="${i}" data-v="${v}">${l}</button>`).join('')}</div></div>` : '';
      rows.push(`<div class="active"><div class="row" style="margin-bottom:10px"><span class="acc small">${s.round ? 'Vuelta ' + s.round : 'Serie ' + (k + 1)}${ui.editSet !== null ? ' · editando' : ''}</span>
        ${ui.editSet !== null ? `<button class="link" data-a="delSet" data-i="${i}" data-k="${k}" style="color:var(--danger);padding:0">Borrar</button>` : ''}</div>
        <div class="stps" style="--n:${n}">${st}</div>${margin}</div>`);
    } else if (x) {
      const c2 = kind === 'strength' ? (x.kg > 0 ? `${kgf(x.kg)} kg` : 'sin peso') : kind === 'dominadas' ? `${x.neg} neg.` : '';
      const c3 = kind === 'dominadas' ? '' : (x.rir !== null && x.rir !== undefined ? (sal() ? `+${marginLabel(x.rir)}` : `RIR ${x.rir}`) : '');
      rows.push(`<button class="setrow done" data-a="editSet" data-i="${i}" data-k="${k}"><span class="muted">${k + 1}</span><span>${x.reps} reps</span><span>${c2}</span><span>${c3}</span><span class="acc">${ic('check')}</span></button>`);
    } else {
      const c1 = kind === 'dominadas' ? `${s.pulls} dom.` : `${s.repMin}-${s.repMax}`;
      const c2 = kind === 'strength' ? `${kgf(s.sug?.kg)} kg` : kind === 'dominadas' ? `${s.neg} neg.` : '';
      const c3 = hasRir ? (sal() ? `+${s.rirText || s.rir}` : `RIR ${s.rirText || s.rir}`) : '';
      rows.push(`<div class="setrow todo"><span>${k + 1}</span><span>${c1}</span><span>${c2}</span><span>${c3}</span><span></span></div>`);
    }
  }
  return { html: `<div style="display:flex;flex-direction:column;gap:6px">${rows.join('')}</div>`, active };
}

function setsPrimary(s, i, lg, active) {
  if (active === null) return null;
  return `<button class="btn" data-a="logSet" data-i="${i}">${ui.editSet !== null ? 'Guardar cambios' : (s.round ? 'Apuntar' : `Apuntar serie ${active + 1}`)}</button>`;
}

// Frases sencillas para explicar el peso de hoy (plan salud)
function friendlyReason(sug) {
  if (!sug) return '';
  if (sug.bw) return 'Si te resulta fácil, ponle una mancuerna en la mano contraria a la pierna de apoyo';
  const r = sug.reason || '';
  if (sug.trend === 'new') return `Primera vez: elige un peso con el que puedas hacer 15 repeticiones ${lite() ? 'sin llegar al límite' : 'con margen'}. Mejor quedarte corta que pasarte`;
  if (r.startsWith('Vuelves')) return r.replace(/: −(\d+) %/, ': empieza con un poco menos de peso (−$1 %)');
  if (r.startsWith('Descarga')) return 'Semana suave: el mismo peso, sin apurar';
  const top = sug.last?.target?.repMax || 15;
  if (sug.trend === 'up2') return 'La última vez te sobró mucho: hoy toca subir el peso';
  if (sug.trend === 'up') return `Hiciste ${top} en todas las series: sube un poco el peso y vuelve a ${sug.last?.target?.repMin || 12}`;
  if (sug.trend === 'down') return r.includes('mínimo') ? 'La última vez no llegaste al mínimo: baja un poco el peso' : 'La última vez costó demasiado: baja un poco el peso';
  return 'El mismo peso: intenta hacer alguna repetición más que la última vez';
}
const hurtLink = (i) => (sal() ? `<button class="link" data-a="hurt" data-i="${i}" style="color:var(--muted)">${ic('shield')} Me molesta: saltar este ejercicio</button>` : '');
function chipsSalud(s, ex) {
  if (s.round) return [`Vuelta ${s.round} de ${s.rounds}`, `${s.repMin}-${s.repMax} repeticiones${ex?.side ? ' ' + ex.side : ''}`, `Después, ${s.rest} s de descanso`];
  const c = [`${s.sets} series`, `${s.repMin}-${s.repMax} repeticiones${ex?.side ? ' ' + ex.side : ''}`];
  if (s.rir !== null && s.rir !== undefined) c.push(`Margen ${s.rirText || s.rir}`);
  c.push(`Descanso ${s.restText}`);
  if (s.deload) c.push('Semana suave');
  return c;
}

R.strength = (s, i, lg) => {
  const ex = EX[s.key];
  const { html, active } = setsBlock(s, i, lg, 'strength');
  let chips = [`${s.sets} × ${s.repMin}-${s.repMax}${ex.side ? ' ' + ex.side : ''}`];
  if (s.rir !== null) chips.push(`RIR ${s.rirText || s.rir}`);
  chips.push(`Descanso ${s.restText}`);
  if (s.deload) chips.push('Descarga');
  if (sal()) chips = chipsSalud(s, ex);
  const kg = s.sug?.kg;
  return {
    chips,
    body: `<div class="card"><div class="row" style="align-items:flex-start">
        <div><div class="muted">${sal() ? 'Peso para hoy' : 'Peso sugerido'}</div>
          <div class="big" style="margin-top:2px">${!kg && ex.optKg ? '<span style="font-size:22px">Sin peso</span>' : kg ? kgf(kg) + ' <small>kg' + (ex.equip === 'mancuernas' ? ' por mano' : '') + '</small>' : `<span style="font-size:22px">${sal() ? 'Elige un peso' : 'Elige peso'}</span>`}</div></div>
        <div style="text-align:right"><div class="muted">Última vez</div><div class="small" style="margin-top:4px;color:var(--text2)">${esc(s.lastText || 'Primera sesión')}</div></div>
      </div>
      <div class="row" style="margin-top:10px"><span class="muted small">${esc(sal() ? friendlyReason(s.sug) : s.sug?.reason || '')}</span>${trendChip(s.sug)}</div>
      ${lite() ? '<div class="small acc" style="margin-top:8px">Para cuando notes que te quedan 2 o 3 más</div>' : ''}</div>
      ${html}${restCard()}${noteCard(s)}${hurtLink(i)}
      ${s.swap ? `<button class="link" data-a="swap" data-i="${i}">${ic('swap')} Cambiar por ${esc(EX[s.swap].name.toLowerCase())}</button>` : ''}`,
    primary: setsPrimary(s, i, lg, active),
  };
};

R.bodyweight = (s, i, lg) => {
  const { html, active } = setsBlock(s, i, lg, 'bodyweight');
  let chips = [`${s.sets} × ${s.repMin}-${s.repMax}`];
  if (s.rir !== null && s.rir !== undefined) chips.push(`RIR ${s.rir}`);
  chips.push(`Descanso ${s.restText}`);
  if (sal()) chips = chipsSalud(s, EX[s.key]);
  let info = '';
  if (s.key === 'flexiones') info = s.level ? 'Nivel 2: pies elevados. Cuando hagas 3 × 15, añade una pausa abajo de 1 segundo.' : 'Cuando hagas 3 × 15, la app te sube a pies elevados.';
  return {
    chips,
    body: `<div class="card row"><div><div class="muted">Última vez</div><div style="margin-top:3px">${esc(s.lastText || 'Primera sesión')}</div></div></div>
      ${info ? `<div class="muted small">${info}</div>` : ''}${html}${restCard()}${noteCard(s)}${hurtLink(i)}
      ${s.swap ? `<button class="link" data-a="swap" data-i="${i}">${ic('swap')} Cambiar por ${esc(EX[s.swap].name.toLowerCase())}</button>` : ''}`,
    primary: setsPrimary(s, i, lg, active),
  };
};

R.dominadas = (s, i, lg) => {
  const { html, active } = setsBlock(s, i, lg, 'dominadas');
  return {
    chips: [`${s.sets} series`, `Descanso ${s.restText}`],
    body: `<div class="card"><div class="muted">Objetivo por serie</div><div class="h2" style="margin-top:4px">${pullsText(s)}</div>
      <div class="muted small" style="margin-top:8px">Si completas las ${s.pulls} dominadas en todas las series, la próxima vez sube a ${Math.min(8, s.pulls + 1)}.</div></div>
      ${html}${restCard()}${noteCard(s)}`,
    primary: setsPrimary(s, i, lg, active),
  };
};

R.power = (s, i, lg) => {
  const done = lg.done || 0;
  const rows = Array.from({ length: s.sets }, (_, k) =>
    `<div class="setrow ${k < done ? 'done' : 'todo'}" style="grid-template-columns:34px 1fr 22px"><span class="${k < done ? 'muted' : ''}">${k + 1}</span>
     <span>${s.reps}${s.unit ? ' × ' + s.unit : ' reps'}${s.side ? ' por lado' : ''}</span><span class="acc">${k < done ? ic('check') : ''}</span></div>`).join('');
  return {
    chips: [`${s.sets} × ${s.reps}${s.unit ? ' × ' + s.unit : ''}${s.side ? ' por lado' : ''}`, `Descanso ${s.rest} s`],
    body: `<div style="display:flex;flex-direction:column;gap:6px">${rows}</div>
      ${done ? `<button class="link" data-a="pwUndo" data-i="${i}">${ic('undo')} Deshacer última</button>` : ''}${restCard()}${noteCard(s)}`,
    primary: done < s.sets ? `<button class="btn" data-a="pwDone" data-i="${i}">Serie ${done + 1} hecha</button>` : null,
  };
};

const sideLabel = (s, k) => (s.side ? (k % 2 === 0 ? ' · lado izquierdo' : ' · lado derecho') : '');

R.hold = (s, i, lg) => {
  const done = lg.done || 0, total = totalOf(s);
  const c = cur();
  const running = c.hold && c.hold.step === i;
  const rem = running ? Math.max(0, Math.ceil((c.hold.endsAt - Date.now()) / 1000)) : s.sec;
  const per = s.side ? 2 : 1;
  const rows = Array.from({ length: total }, (_, k) =>
    `<div class="setrow ${k < done ? 'done' : 'todo'}" style="grid-template-columns:1fr 22px;${k === done ? 'border:1px solid var(--acc);color:var(--text)' : ''}">
     <span>${s.round ? 'Vuelta ' + s.round : 'Serie ' + (Math.floor(k / per) + 1)}${sideLabel(s, k)}</span><span class="acc">${k < done ? ic('check') : ''}</span></div>`).join('');
  return {
    chips: s.round ? [`Vuelta ${s.round} de ${s.rounds}`, `${s.sec} s`, `Después, ${s.rest} s de descanso`] : [`${s.sets} × ${s.sec} s${s.side ? ' por lado' : ''}`, `Descanso ${s.rest} s`],
    body: `${done < total ? `<div class="card" style="text-align:center;padding:22px 14px">
        <div class="muted">${s.round ? 'Vuelta ' + s.round : 'Serie ' + (Math.floor(done / per) + 1)}${sideLabel(s, done)}</div>
        <div class="clock" style="margin-top:6px"><span data-hold>${rem}</span><span style="font-size:20px;color:var(--muted)"> s</span></div></div>` : ''}
      <div style="display:flex;flex-direction:column;gap:6px">${rows}</div>
      ${done < total && !running ? `<button class="link" data-a="holdMark" data-i="${i}">${ic('check')} Marcar hecha sin cronómetro</button>` : ''}
      ${done ? `<button class="link" data-a="holdUndo" data-i="${i}">${ic('undo')} Deshacer última</button>` : ''}
      ${restCard()}${noteCard(s)}${hurtLink(i)}`,
    primary: done >= total ? null : running
      ? `<button class="ghost" data-a="holdCancel">Cancelar</button>`
      : `<button class="btn" data-a="holdStart" data-i="${i}">${ic('play')} Empezar ${s.sec} s</button>`,
  };
};

R.sprint = (s, i, lg) => {
  const c = cur();
  const total = totalOf(s), idx = lg.times.length;
  const running = c.sw && c.sw.step === i;
  const serie = Math.min(s.series - 1, Math.floor(idx / s.reps));
  const series = Array.from({ length: s.series }, (_, b) => {
    const ts = lg.times.slice(b * s.reps, (b + 1) * s.reps);
    const cells = Array.from({ length: s.reps }, (_, r) => {
      const k = b * s.reps + r, t = lg.times[k];
      if (t !== undefined) return `<div>${s.street ? '✓' : t > 0 ? secf(t) : '—'}</div>`;
      return `<div class="${k === idx ? 'cur' : 'pend'}">${k === idx ? '•' : '—'}</div>`;
    }).join('');
    const drop = dropPct(ts);
    return `<div><div class="row" style="margin-bottom:6px"><span class="muted">${s.series > 1 ? 'Serie ' + (b + 1) : 'Repeticiones'}</span>
      <span class="muted">${drop !== null && (s.seriesRest || s.test === 'rsa') ? 'Caída: ' + pct(drop) : ''}</span></div>
      <div class="times" style="--n:${Math.min(s.reps, 6)}">${cells}</div></div>`;
  }).join('');
  const rpeHtml = s.rpe ? rpeRow(i, lg.rpe, null, 'RPE del bloque') : '';
  return {
    chips: [s.series > 1 ? `${s.series} series × ${s.reps}` : `${s.reps} repeticiones`, s.distance, s.intensity, `Recup. ${s.recoveryText}`]
      .concat(s.seriesRest ? [`${Math.round(s.seriesRest / 60)} min entre series`] : []),
    body: `${noteCard(s)}
      ${idx < total ? `<div class="card" style="text-align:center;padding:20px 14px">
        <div class="muted">${s.test ? 'Intento' : 'Sprint'} ${(idx % s.reps) + 1} de ${s.reps}${s.series > 1 ? ' · serie ' + (serie + 1) : ''}</div>
        ${s.street ? `<div class="clock" style="margin:6px 0">${esc(s.distance)}</div><div class="muted">al ${esc(s.intensity)}</div>` : `
        <div class="clock" style="margin:6px 0"><span data-sw>${running ? secf((Date.now() - c.sw.startedAt) / 1000) : '0,00'}</span><span style="font-size:20px;color:var(--muted)"> s</span></div>
        ${running ? '' : `<button class="link" data-a="swSkip" data-i="${i}">Sin tiempo</button>`}`}
        ${s.tip ? `<div class="muted small" style="margin-top:6px">${esc(s.tip)}</div>` : ''}</div>` : ''}
      ${series}
      ${idx && !running ? `<button class="link" data-a="swUndo" data-i="${i}">${ic('undo')} Deshacer último</button>` : ''}
      ${restCard()}
      ${idx >= total ? rpeHtml : ''}`,
    primary: idx >= total ? null : s.street
      ? `<button class="btn" data-a="swSkip" data-i="${i}" style="min-height:64px;font-size:19px">${ic('check')} Hecho</button>`
      : running
      ? `<button class="btn" data-a="swStop" data-i="${i}" style="min-height:64px;font-size:19px">Parar</button>`
      : `<button class="btn" data-a="swStart" data-i="${i}" style="min-height:64px;font-size:19px">${ic('play')} Salir</button>`,
  };
};

// Pruebas del plan salud: un número por campo, con cronómetro de ayuda
R.measure = (s, i, lg) => {
  const c = cur();
  const vals = lg.values || {};
  const mt = c.mt && c.mt.step === i ? c.mt : null;
  const elapsed = mt ? (Date.now() - mt.startedAt) / 1000 : 0;
  let timer = '';
  if (s.timer === 'down') {
    const rem = mt ? Math.max(0, s.sec - elapsed) : s.sec;
    timer = `<div class="card" style="text-align:center;padding:20px 14px"><div class="muted">${mt ? '¡Vamos! Cuenta cada vez que te levantas' : 'Cuando quieras, pulsa Empezar'}</div>
      <div class="clock" style="margin-top:6px"><span data-mt>${Math.ceil(rem)}</span><span style="font-size:20px;color:var(--muted)"> s</span></div>
      ${mt ? `<button class="link" data-a="mCancel">${ic('x')} Cancelar</button>` : `<button class="btn" data-a="mStart" data-i="${i}" data-f="${s.fields[0].k}">${ic('play')} Empezar ${s.sec} s</button>`}</div>`;
  } else if (mt) {
    timer = `<div class="card acc-border" style="text-align:center;padding:20px 14px"><div class="muted">${esc(s.fields.find((f) => f.k === mt.field)?.label || '')}</div>
      <div class="clock" style="margin-top:6px"><span data-mt>${Math.floor(elapsed)}</span><span style="font-size:20px;color:var(--muted)"> s</span></div>
      <button class="btn" data-a="mStop" style="margin-top:10px">Parar</button></div>`;
  }
  const rows = s.fields.map((f) => `<div class="li"><div class="grow"><div>${esc(f.label)}</div>
      ${s.timer === 'up' && !lg.done && !mt ? `<button class="link" data-a="mStart" data-i="${i}" data-f="${f.k}" style="padding:2px 0">${ic('clock')} Cronometrar</button>` : ''}</div>
      <div class="stp" style="width:132px;height:42px"><button data-a="mStp" data-i="${i}" data-f="${f.k}" data-d="-1" style="height:42px" aria-label="Menos">${ic('minus')}</button>
      <input data-input="measure" data-i="${i}" data-f="${f.k}" inputmode="numeric" value="${vals[f.k] ?? ''}" aria-label="${esc(f.label)}">
      <button data-a="mStp" data-i="${i}" data-f="${f.k}" data-d="1" style="height:42px" aria-label="Más">${ic('plus')}</button></div></div>`).join('');
  return {
    chips: s.optional ? ['Prueba opcional', 'Para ver tu progreso'] : ['Prueba', 'Para ver tu progreso'],
    body: `${noteCard(s)}${timer}<div class="list">${rows}</div>
      ${lg.done ? `<div class="card row"><span>Resultado guardado</span><span class="acc">${ic('check')}</span></div><button class="link" data-a="mRedo" data-i="${i}">${ic('undo')} Cambiar resultado</button>` : ''}`,
    primary: lg.done || mt ? null : `<button class="btn" data-a="mSave" data-i="${i}">Guardar resultado</button>`,
  };
};

function rpeRow(i, value, round, label) {
  return `<div><div class="muted" style="margin-bottom:6px">${label}</div><div class="rpe">${Array.from({ length: 10 }, (_, k) =>
    `<button class="${value === k + 1 ? 'on' : ''}" data-a="rpe" data-i="${i}" data-v="${k + 1}" ${round !== null ? `data-r="${round}"` : ''}>${k + 1}</button>`).join('')}</div></div>`;
}

function guidedState(i) {
  const c = cur(), s = c.steps[i];
  const phases = s.type === 'circuit' ? circuitPhases(s) : intervalPhases(s);
  const g = c.gt && c.gt.step === i ? c.gt : null;
  if (!g) return { phases, g: null };
  const now = g.pausedAt ?? Date.now();
  const el = (now - g.startedAt - g.paused) / 1000;
  let acc = 0, idx = phases.length, inPhase = 0;
  for (let k = 0; k < phases.length; k++) { if (el < acc + phases[k].sec) { idx = k; inPhase = el - acc; break; } acc += phases[k].sec; }
  const total = phases.reduce((a, p) => a + p.sec, 0);
  return { phases, g, idx, rem: idx < phases.length ? phases[idx].sec - inPhase : 0, el, total };
}

function guidedCard(i) {
  const st = guidedState(i);
  const lg = logOf(i);
  if (lg.done) return `<div class="card row"><span>Completado</span><span class="acc">${ic('check')}</span></div>`;
  if (!st.g) {
    const total = st.phases.reduce((a, p) => a + p.sec, 0);
    return `<div class="card" style="text-align:center;padding:20px 14px"><div class="muted">Duración total</div>
      <div class="clock" style="font-size:44px;margin-top:4px">${clock(total)}</div>
      <div class="muted small" style="margin-top:6px">Vibra al empezar cada parte. En los descansos, 3 avisos cortos antes de volver.</div></div>
      <button class="link" data-a="gtMark" data-i="${i}">${ic('check')} Marcar como hecho sin temporizador</button>`;
  }
  const p = st.phases[st.idx] || {};
  const nx = st.phases[st.idx + 1];
  const work = p.kind === 'work';
  return `<div class="card ${work ? 'acc-border' : ''}" style="text-align:center;padding:20px 14px">
    <div class="${work ? 'acc' : 'muted'}" style="font-size:15px;font-weight:600" data-gt-label>${esc(p.label || '')}</div>
    <div class="muted small" data-gt-tag>${esc(p.tag || '')}</div>
    <div class="clock" style="margin:8px 0" data-gt-time>${clock(st.rem)}</div>
    <div class="muted small" data-gt-next>${nx ? 'Después: ' + esc(nx.label) + ' · ' + clock(nx.sec) : 'Última parte'}</div>
    <div class="bar" style="margin-top:14px"><div data-gt-bar style="width:${Math.min(100, (st.el / st.total) * 100)}%"></div></div>
    ${st.g.pausedAt ? '<div class="muted small" style="margin-top:8px">En pausa</div>' : ''}</div>
    <button class="link" data-a="gtStop" data-i="${i}" style="color:var(--muted)">${ic('x')} Terminar ahora</button>`;
}

function guidedPrimary(i) {
  const lg = logOf(i), st = guidedState(i);
  if (lg.done) return null;
  if (!st.g) return `<button class="btn" data-a="gtStart" data-i="${i}">${ic('play')} Empezar</button>`;
  return st.g.pausedAt
    ? `<button class="btn" data-a="gtResume" data-i="${i}">${ic('play')} Reanudar</button>`
    : `<button class="ghost acc" data-a="gtPause" data-i="${i}">${ic('pause')} Pausa</button>`;
}

R.intervals = (s, i, lg) => ({
  chips: [s.desc].concat(s.rpeTarget ? [`RPE objetivo ${s.rpeTarget}`] : []),
  body: `${guidedCard(i)}${noteCard(s)}${lg.done ? rpeRow(i, lg.rpe, null, '¿Qué RPE ha sido?') : ''}`,
  primary: guidedPrimary(i),
});

R.circuit = (s, i, lg) => {
  const st = guidedState(i);
  const roundsDone = lg.done ? s.rounds : st.g ? st.phases.slice(0, st.idx).filter((p, k, arr) => p.kind === 'rest' && p.label === 'Descanso entre vueltas').length : 0;
  const rpes = Array.from({ length: s.rounds }, (_, r) => r < roundsDone ? rpeRow(i, lg.rpe[r], r, `RPE de la vuelta ${r + 1}`) : '').join('');
  return {
    chips: [`${s.rounds} vueltas`, `${s.work} s / ${s.rest} s`, `${s.roundRest} s entre vueltas`, `RPE ${s.rpeTarget}`],
    body: `${guidedCard(i)}
      <div class="list">${s.stations.map((x, k) => {
        const hk = `${i}-st${k}`, open = ui.how[hk], t = techFor(x);
        return `<button class="li" style="text-align:left" data-a="how" data-k="${hk}"><div class="grow"><div>${k + 1}. ${esc(x.name)}</div><div class="muted small">${esc(x.note)}</div>
          ${open && t ? `<ul class="small" style="margin:8px 0 0;padding-left:18px;color:var(--text2)">${t.steps.map((y) => `<li style="margin:3px 0">${esc(y)}</li>`).join('')}</ul>` : ''}</div>
          <span class="info ${open ? 'on' : ''}">?</span></button>`;
      }).join('')}</div>
      ${rpes}`,
    primary: guidedPrimary(i),
  };
};

function sectionLabel(i) {
  const c = cur(), n = c.steps.length;
  const s = c.steps[i];
  if (s.type === 'checklist') return s.title;
  if (s.round) return `Vuelta ${s.round} de ${s.rounds} · ejercicio ${s.pos} de ${s.of}`;
  return `Parte principal · ${i} de ${n - 2}`;
}

function sessionView() {
  const c = cur(), i = c.step, s = c.steps[i], lg = logOf(i);
  const r = R[s.type](s, i, lg);
  if (s.type !== 'checklist') r.body += techCard(s);
  const tempo = techFor(s)?.tempo;
  const last = i === c.steps.length - 1;
  const nextBtn = `<button class="btn" data-a="${last ? 'finish' : 'next'}">${last ? 'Terminar sesión' : 'Siguiente'}</button>`;
  const primary = r.primary || nextBtn;
  const title = s.type === 'checklist' ? `${s.title} <span class="muted" style="font-size:15px;font-weight:400">· ~${s.minutes} min</span>` : esc(stepName(s));
  return `<div class="screen session">
    <div class="top"><button data-a="exit" aria-label="Salir">${ic('x')}</button><span>${sectionLabel(i)}</span><button data-a="list" aria-label="Ver todos los ejercicios">${ic('list')}</button></div>
    <div class="prog">${c.steps.map((_, k) => `<div class="${k === i ? 'c' : stepDone(k) ? 'd' : ''}"></div>`).join('')}</div>
    <div><div class="h2" style="font-size:24px">${title}</div>
      ${tempo ? `<div class="acc small" style="margin-top:6px;font-weight:600">${esc(tempo)}</div>` : ''}
      ${r.chips ? `<div class="chips" style="margin-top:10px">${r.chips.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>` : ''}
      ${sal() && r.chips ? `<button class="link" data-a="dicOpen" style="padding:8px 0 0;color:var(--muted)">${ic('book')} ¿Qué significa cada cosa?</button>` : ''}</div>
    ${r.body}
  </div>
  <div class="footer"><div class="in">${primary}
    <div class="stepnav"><button data-a="prev" ${i === 0 ? 'style="visibility:hidden"' : ''}>${ic('left')} Anterior</button>
    <span>${i + 1} / ${c.steps.length}</span>
    ${r.primary ? `<button data-a="${last ? 'finish' : 'next'}">${last ? 'Terminar' : 'Saltar'} ${ic('right')}</button>` : '<span style="width:70px"></span>'}</div>
  </div></div>
  ${ui.showList ? listSheet() : ''}
  ${c.sw ? swOverlay() : ''}`;
}

// Mientras corre el cronómetro, toda la pantalla sirve para pararlo
function swOverlay() {
  const c = cur(), i = c.sw.step, s = c.steps[i], idx = logOf(i).times.length;
  const serie = Math.floor(idx / s.reps);
  return `<div class="swov" data-swov data-i="${i}" role="button" aria-label="Parar el cronómetro">
    <div class="muted" style="font-size:16px">${esc(s.name)} · ${s.test ? 'intento' : 'sprint'} ${(idx % s.reps) + 1} de ${s.reps}${s.series > 1 ? ' · serie ' + (serie + 1) : ''}</div>
    <div class="swclock"><span data-sw>${secf((Date.now() - c.sw.startedAt) / 1000)}</span><small> s</small></div>
    <div class="acc" style="font-size:19px;font-weight:600">Toca en cualquier parte para parar</div>
  </div>`;
}

function stopSprint(i) {
  const c = cur();
  if (!c?.sw) return;
  const t = (Date.now() - c.sw.startedAt) / 1000;
  c.sw = null;
  buzz(60);
  recordSprint(i, Math.round(t * 100) / 100);
}

function listSheet() {
  const c = cur();
  return `<div class="overlay" data-a="closeList"><div class="sheet" data-stop>
    <div class="row"><div class="h2">${esc(c.title)}</div><button data-a="closeList" aria-label="Cerrar">${ic('x')}</button></div>
    <div class="list">${c.steps.map((s, k) => `<button class="li" data-a="goto" data-k="${k}">
      <div class="grow"><div style="${k === c.step ? 'color:var(--acc)' : ''}">${esc(s.type === 'checklist' ? s.title : stepName(s))}</div>
      <div class="muted small">${esc(stepDesc(s))}</div></div>
      ${stepDone(k) ? `<span class="acc">${ic('check')}</span>` : ic('right')}</button>`).join('')}</div>
    <button class="ghost danger" data-a="discard">Descartar sesión</button>
  </div></div>`;
}

// ---------- Resumen ----------
function buildRecord() {
  const c = cur();
  let entries = []; let tests = null;
  c.steps.forEach((s, i) => {
    const lg = c.logs[i] || {};
    if ((s.type === 'strength' || s.type === 'bodyweight') && lg.sets?.length) {
      entries.push({ key: s.key, sets: lg.sets, target: { sets: s.sets, repMin: s.repMin, repMax: s.repMax, rir: s.rir ?? null }, deload: !!s.deload, level: s.level });
    } else if (s.type === 'dominadas' && lg.sets?.length) {
      entries.push({ key: 'dominadas', sets: lg.sets, target: { sets: s.sets, pulls: s.pulls }, deload: !!s.deload });
    } else if (s.type === 'sprint' && lg.times?.length) {
      entries.push({ type: 'sprint', name: s.name, times: lg.times, rpe: lg.rpe ?? null, test: s.test || null, repeated: !!(s.seriesRest || s.test === 'rsa'), street: !!s.street });
      if (s.test) {
        tests = tests || {};
        const ts = lg.times.filter((x) => x > 0);
        if (s.test === 'rsa') { tests.rsa = lg.times; tests.rsaDrop = dropPct(lg.times); }
        else if (ts.length) tests[s.test] = Math.min(...ts);
      }
    } else if (s.type === 'intervals' && (lg.done || lg.rpe)) {
      entries.push({ type: 'intervals', name: s.name, rpe: lg.rpe ?? null });
    } else if (s.type === 'circuit' && (lg.done || lg.rpe?.length)) {
      entries.push({ type: 'circuit', rpe: lg.rpe || [] });
    } else if ((s.type === 'hold' || s.type === 'power') && lg.done) {
      entries.push({ type: s.type, name: s.name, done: lg.done });
    } else if (s.type === 'measure' && lg.done) {
      tests = tests || {};
      s.fields.forEach((f) => { if (lg.values?.[f.k] !== undefined) tests[f.k] = lg.values[f.k]; });
    }
  });
  // Circuito (Lourdes): cada ejercicio sale una vez por vuelta; se guarda como un solo ejercicio con todas sus series
  if (c.steps.some((s) => s.round)) {
    const merged = [];
    for (const e of entries) {
      const same = merged.find((m) => (e.key && m.key === e.key) || (!e.key && e.type === 'hold' && m.type === 'hold' && m.name === e.name));
      if (!same) merged.push({ ...e, sets: e.sets ? [...e.sets] : e.sets, target: e.target ? { ...e.target } : e.target });
      else if (e.sets) { same.sets.push(...e.sets); if (same.target) same.target.sets = (same.target.sets || 0) + (e.target?.sets || 1); }
      else if (e.done) same.done = (same.done || 0) + e.done;
    }
    entries = merged;
  }
  return { key: c.key, code: c.code, week: c.week, date: today(), title: c.title, startedAt: c.startedAt, finishedAt: Date.now(),
    entries, tests, note: c.note || '', exam: !!c.exam, deload: !!c.deload, short: !!c.short, re: !!c.re, rw: c.rw || 0,
    place: c.item?.place || null };
}

function summaryView() {
  const c = cur(), rec = buildRecord();
  const mins = Math.round((Date.now() - c.startedAt) / 60000);
  let sets = 0, kg = 0;
  rec.entries.forEach((e) => {
    if (e.sets) { sets += e.sets.length; e.sets.forEach((x) => { if (x.kg) kg += x.kg * x.reps; }); }
    if (e.done) sets += e.done;
    if (e.times) sets += e.times.length;
  });
  const hasStrength = rec.entries.some((e) => e.sets);
  const rows = rec.entries.map((e) => {
    if (e.key && EX[e.key] && !EX[e.key].bodyweight) {
      const sg = suggest(state, e.key, { ...e.target, deload: false }, { date: rec.date, ...e });
      const w = Math.min(...e.sets.map((x) => x.kg || 0));
      const reps = e.sets.map((x) => x.reps).join(' · ');
      const why = sal() ? friendlyReason(sg) : sg.reason;
      return `<div class="li"><div class="grow"><div>${esc(EX[e.key].name)}</div><div class="muted small">${reps} ${w > 0 ? `con ${kgf(w)} kg` : 'sin peso'}${why ? ' · ' + esc(why) : ''}</div></div>
        <span class="trend ${sg.trend.startsWith('up') ? 'up' : sg.trend === 'down' ? 'down' : ''}">${sg.trend === 'up' ? '↑' : sg.trend === 'up2' ? '↑↑' : sg.trend === 'down' ? '↓' : '='} ${sg.kg > 0 ? kgf(sg.kg) + ' kg' : 'sin peso'}</span></div>`;
    }
    if (e.key === 'flexiones') {
      const lv = flexLevel(state, { date: rec.date, ...e });
      return `<div class="li"><div class="grow"><div>${esc(FLEX_LEVELS[e.level || 0])}</div><div class="muted small">${e.sets.map((x) => x.reps).join(' · ')} reps</div></div>
        <span class="trend ${lv > (e.level || 0) ? 'up' : ''}">${lv > (e.level || 0) ? '↑ pies elevados' : '= mismo nivel'}</span></div>`;
    }
    if (e.key === 'dominadas') {
      const n = pullTarget(state, { date: rec.date, ...e });
      return `<div class="li"><div class="grow"><div>Dominadas + negativas</div><div class="muted small">${e.sets.map((x) => x.reps).join(' · ')} dominadas</div></div>
        <span class="trend ${n > e.target.pulls ? 'up' : ''}">${n > e.target.pulls ? '↑' : '='} ${n} dom.</span></div>`;
    }
    if (e.key === 'nordico') {
      return `<div class="li"><div class="grow"><div>Curl nórdico</div><div class="muted small">${e.sets.map((x) => x.reps).join(' · ')} reps</div></div></div>`;
    }
    if (e.type === 'sprint') {
      const ts = e.times.filter((x) => x > 0);
      const best = ts.length ? Math.min(...ts) : null;
      const drop = dropPct(e.times);
      return `<div class="li"><div class="grow"><div>${esc(e.name)}</div><div class="muted small">${e.street ? `${e.times.length} sprints en la calle` : ts.length ? 'Mejor ' + secf(best) + ' s' : 'Sin tiempos'}${drop !== null && e.repeated ? ' · caída ' + pct(drop) : ''}</div></div>
        ${e.rpe ? `<span class="trend">RPE ${e.rpe}</span>` : ''}</div>`;
    }
    if (e.type === 'intervals') return `<div class="li"><div class="grow">${esc(e.name)}</div>${e.rpe ? `<span class="trend">RPE ${e.rpe}</span>` : ''}</div>`;
    if (e.type === 'circuit') return `<div class="li"><div class="grow">Circuito</div>${e.rpe.length ? `<span class="trend">RPE ${e.rpe.filter(Boolean).join(' · ')}</span>` : ''}</div>`;
    return '';
  }).join('');
  return `<div class="screen">
    <div style="text-align:center;padding-top:10px">
      <div style="width:52px;height:52px;border-radius:50%;background:var(--acc-bg);margin:0 auto;display:flex;align-items:center;justify-content:center" class="acc">${ic('check')}</div>
      <div class="h2" style="margin-top:12px;font-size:22px">Sesión completada</div>
      <div class="muted" style="margin-top:2px">${niceDate(rec.date)} · ${esc(c.title)}</div></div>
    <div class="stats3">
      <div class="card" style="padding:12px 4px"><div class="h2">${mins >= 60 ? Math.floor(mins / 60) + ' h ' + String(mins % 60).padStart(2, '0') : mins + ' min'}</div><div class="muted small">Duración</div></div>
      <div class="card" style="padding:12px 4px"><div class="h2">${sets}</div><div class="muted small">Series</div></div>
      <div class="card" style="padding:12px 4px"><div class="h2">${Math.round(kg).toLocaleString('es-ES')}</div><div class="muted small">Kg totales</div></div></div>
    ${rec.tests ? `<div class="card"><div class="muted">${sal() ? 'Pruebas guardadas' : 'Tests guardados'}</div><div style="margin-top:4px">${testLine(rec.tests)}</div></div>` : ''}
    ${rows ? `<div class="sec">${hasStrength ? 'Resultados y próxima sesión' : 'Resultados'}</div><div class="list">${rows}</div>` : ''}
    <div class="sec">Notas</div>
    <textarea data-input="note" placeholder="Molestias, sensaciones, lo que quieras recordar">${esc(c.note || '')}</textarea>
    <button class="btn" data-a="saveSession">Guardar y salir</button>
    <button class="ghost" data-a="backToSession">Volver a la sesión</button>
  </div>`;
}

function testLine(t) {
  const out = [];
  if (t.chair !== undefined) out.push(`Silla: ${t.chair} veces`);
  if (t.plank !== undefined) out.push(`Plancha: ${t.plank} s`);
  if (t.balR !== undefined || t.balL !== undefined) out.push(`Equilibrio: ${t.balR ?? '—'} s / ${t.balL ?? '—'} s`);
  if (t.waist !== undefined) out.push(`Cintura: ${t.waist} cm`);
  if (t.sprint30) out.push(`Sprint 30 m: ${secf(t.sprint30)} s`);
  if (t.agility) out.push(`5-10-5: ${secf(t.agility)} s`);
  if (t.rsaDrop !== undefined && t.rsaDrop !== null) out.push(`Caída 6 × 30 m: ${pct(t.rsaDrop)}`);
  return out.join(' · ') || '—';
}

// ---------- Pestaña Hoy ----------
function phaseLine(info, fl) {
  if (fl?.rw) return `Vuelta tras parón · semana ${fl.rw} de 2`;
  if (info.phase === 'antes') return 'El plan aún no ha empezado';
  const cyc = info.cycle > 1 ? `Ciclo ${info.cycle} · ` : '';
  if (info.cw === 0) return cyc + 'Semana 0 · arranque';
  return `${cyc}${info.label} · semana ${info.cw} de 12`;
}

// Selector de sitio: Gimnasio · Mancuernas · Sin material (fuerza) o Pista · Calle (correr)
function placeSeg(item) {
  if (flexP() && isSaludCode(item.code)) {
    const on = !!state.settings.express;
    return `<div class="seg" style="width:100%;margin-top:12px">${[[0, 'Normal'], [1, 'Exprés · 10 min']].map(([v, l]) =>
      `<button style="flex:1;padding:7px 4px" class="${on === !!v ? 'on' : ''}" data-a="express" data-v="${v}">${l}</button>`).join('')}</div>`;
  }
  if (item.place || lite()) return '';
  const k = isRun(item.code) ? 'run' : 'str';
  const cur0 = placeFor(state, item);
  return `<div class="seg" style="width:100%;margin-top:12px">${(sal() ? PLACES_SALUD : PLACES[k]).map(([v, l]) =>
    `<button style="flex:1;padding:7px 4px" class="${cur0 === v ? 'on' : ''}" data-a="place" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
}

// Circuito (Lourdes): "5 ejercicios · 2 vueltas" en vez de contar cada vuelta
function blocksChip(def) {
  const rounds = def.steps.find((s) => s.round)?.rounds;
  if (rounds) return `${def.steps.filter((s) => s.round === 1).length} ejercicios · ${rounds} vuelta${rounds > 1 ? 's' : ''}`;
  return `${def.steps.filter((s) => s.type !== 'checklist').length} ejercicios o bloques`;
}

function sessionCard(item, label, def) {
  return `<div class="card pad">
    <div class="tag">${esc(label)}</div>
    <div class="h2" style="margin:6px 0 10px">${esc(def.title)}</div>
    <div class="chips"><span class="chip">${def.minutes} min</span><span class="chip">${blocksChip(def)}</span>${def.tests ? '<span class="chip acc">Pruebas</span>' : ''}${def.deload ? `<span class="chip acc">${sal() ? 'Semana suave' : 'Descarga'}</span>` : ''}${def.re ? '<span class="chip acc">Reenganche</span>' : ''}</div>
    ${placeSeg(item)}
    <div class="btns" style="margin-top:14px">
      <button class="btn" data-a="start" ${itemAttrs(item)}>${ic('play')} Empezar</button>
      <button class="ghost" style="width:auto;padding:0 16px" data-a="preview" ${itemAttrs(item)}>Ver</button>
    </div></div>`;
}

const MONTHS_L = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// Registro: semana, racha y calendario del mes con los días entrenados y los partidos
function registro() {
  const t = today();
  const base = parseDate(t);
  const m0 = new Date(base.getFullYear(), base.getMonth() + ui.calMonth, 1);
  const days = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate();
  const lead = (m0.getDay() + 6) % 7;
  const trained = new Set(trainingDates(state));
  const played = new Set([...(state.matches || []), ...(state.walks || [])].map((x) => x.date));
  const ws = weekStart(t);
  const weekCount = state.sessions.filter((x) => x.date >= ws && x.date <= t).length;
  const tg = target();
  const prefix = fmtDate(m0).slice(0, 7);
  const monthDays = [...trained].filter((d) => d.startsWith(prefix)).length;
  const cells = ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => `<div class="h">${d}</div>`);
  for (let k = 0; k < lead; k++) cells.push('<div></div>');
  for (let d = 1; d <= days; d++) {
    const ds = fmtDate(new Date(m0.getFullYear(), m0.getMonth(), d));
    const cls = [trained.has(ds) ? 'tr' : '', played.has(ds) ? 'mt' : '', ds === t ? 'td' : '', ds > t ? 'fu' : ''].join(' ');
    cells.push(`<div class="d ${cls}">${d}</div>`);
  }
  const streak = weekStreak(state, t);
  return `<div class="sec">Registro</div>
    <div class="stats3">
      <div class="card" style="padding:12px 4px"><div class="h2">${weekCount}<span class="muted">/${tg}</span></div><div class="muted small">Esta semana</div></div>
      ${flexP() ? `<div class="card" style="padding:12px 4px"><div class="h2">${state.sessions.length}</div><div class="muted small">Sesiones en total</div></div>`
    : `<div class="card" style="padding:12px 4px"><div class="h2">${streak}</div><div class="muted small">${streak === 1 ? 'Semana' : 'Semanas'} seguidas</div></div>`}
      <div class="card" style="padding:12px 4px"><div class="h2">${monthDays}</div><div class="muted small">Días este mes</div></div></div>
    <div class="card pad">
      <div class="row" style="margin-bottom:10px">
        <button data-a="cal" data-d="-1" aria-label="Mes anterior">${ic('left')}</button>
        <span style="font-weight:600">${MONTHS_L[m0.getMonth()][0].toUpperCase() + MONTHS_L[m0.getMonth()].slice(1)} ${m0.getFullYear()}</span>
        <button data-a="cal" data-d="1" aria-label="Mes siguiente" ${ui.calMonth >= 0 ? 'disabled style="opacity:.25"' : ''}>${ic('right')}</button></div>
      <div class="cal">${cells.join('')}</div>
      <div class="row muted small" style="justify-content:flex-start;gap:16px;margin-top:10px">
        <span><span class="lg tr"></span> Entreno</span>${flexP() ? '' : `<span><span class="lg mt"></span> ${sal() ? 'Paseo' : 'Partido'}</span>`}</div></div>
    <div class="muted small">Un día sin sesión guardada cuenta como día sin entrenar.</div>`;
}

// Partidos de hoy y de ayer (son los que cambian lo que toca hoy)
function matchesBlock() {
  const t = today(), y = shiftDate(t, -1);
  const list = (state.matches || []).map((x, k) => ({ ...x, k })).filter((x) => x.date === t || x.date === y);
  const rows = list.map((x) => `<div class="li"><div class="grow"><div>Partido de ${SPORT[x.sport].toLowerCase()}</div>
    <div class="muted small">${x.date === t ? 'Hoy' : 'Ayer'} · ${x.minutes} min</div></div>
    <button data-a="matchDel" data-k="${x.k}" aria-label="Borrar partido" class="muted">${ic('x')}</button></div>`).join('');
  return `${rows ? `<div class="list">${rows}</div>` : ''}
    <button class="ghost" data-a="matchOpen">${ic('plus')} Apuntar partido</button>`;
}

function matchHtml() {
  const m = ui.match;
  if (!m) return '';
  const seg = (a, opts) => `<div class="seg" style="width:100%">${opts.map(([v, l]) => `<button style="flex:1" class="${m[a] === v ? 'on' : ''}" data-a="matchSet" data-f="${a}" data-v="${v}">${l}</button>`).join('')}</div>`;
  return `<div class="overlay center"><div class="dialog">
    <div class="h2">Apuntar partido</div>
    ${seg('sport', [['futbol', 'Fútbol'], ['padel', 'Pádel']])}
    ${seg('day', [['hoy', 'Hoy'], ['ayer', 'Ayer']])}
    <div><div class="lbl">Minutos aproximados</div><div class="stp">
      <button data-a="matchMin" data-d="-15" aria-label="Menos">${ic('minus')}</button>
      <input data-input="matchMin" inputmode="numeric" value="${m.minutes}" aria-label="Minutos">
      <button data-a="matchMin" data-d="15" aria-label="Más">${ic('plus')}</button></div></div>
    <div class="muted small">Al día siguiente la app no te mandará pista ni piernas fuertes. No cuenta como una de tus ${TARGET} sesiones.</div>
    <div style="display:flex;flex-direction:column;gap:8px">
      <button class="btn" data-a="matchSave">Guardar</button>
      <button class="ghost" data-a="matchCancel">Cancelar</button></div></div></div>`;
}

function backupBanner() {
  if (!state.sessions.length) return '';
  if (state.lastExport && Date.now() - state.lastExport < 7 * 86400000) return '';
  return `<button class="banner" data-a="export">${ic('shield')}<span class="grow">Haz una copia de seguridad: tus datos solo están en este móvil</span>${ic('right')}</button>`;
}

function hoyView() {
  if (flexP()) return hoyFlex();
  if (sal()) return hoySalud();
  const tp = todayPlan(state);
  const t = today();
  const parts = [];
  if (state.current) {
    parts.push(`<button class="banner" data-a="resume" style="border-color:var(--acc)"><span class="acc">${ic('play')}</span>
      <span class="grow"><b style="font-weight:600;color:var(--text)">Sesión en curso</b><br>${esc(state.current.title)}</span>${ic('right')}</button>`);
  }
  if (tp.mode === 'exam') {
    parts.push(`<div class="head"><div class="grow"><div class="muted">${niceDate(t)}</div><div class="title">Modo exámenes</div>
      <div class="muted" style="margin-top:4px">Plan en pausa en: ${phaseLine(tp.info, tp.fl)}</div></div>${avatarBtn()}</div>`);
    tp.items.forEach((it) => {
      const def = sessionFor(state, it);
      if (isDone(state, it.key)) {
        parts.push(`<div class="card row"><div><div class="muted">${it.optional ? 'Opcional' : 'Esta semana'}</div><div style="margin-top:2px">${esc(def.title)}</div></div><span class="acc">${ic('check')}</span></div>`);
      } else parts.push(sessionCard(it, it.optional ? 'Opcional · 45 min' : 'Esta semana · 45 min', def));
    });
    parts.push(`<div class="muted small">Haz las sesiones 1 y 2 cuando puedas esta semana. Los pesos se siguen actualizando. Desactiva el modo en Ajustes cuando acabes.</div>`);
    parts.push(matchesBlock(), registro(), backupBanner());
    return `<div class="screen">${parts.join('')}</div>`;
  }
  const it = tp.item;
  const def = sessionFor(state, it);
  const titles = { train: `Hoy toca ${KIND[def.code]}`, rest: 'Hoy toca descansar', complete: 'Semana completada', done: 'Sesión de hoy hecha' };
  parts.push(`<div class="head"><div class="grow"><div class="muted">${niceDate(t)}</div><div class="title">${titles[tp.status]}</div>
    <div class="muted" style="margin-top:4px">${phaseLine(tp.info, tp.fl)}</div></div>${avatarBtn()}</div>
    <div class="bar"><div style="width:${Math.max(3, ((tp.fl.rw ? 0 : tp.info.cw + 1) / 13) * 100)}%"></div></div>`);
  const notes = [];
  if (tp.fl.rw) notes.push(`Vuelves tras un parón largo: 2 semanas con sesiones de la fase de vuelta y pesos más bajos. Después sigues en la semana ${weekInfo(tp.fl.retTarget).cw}.`);
  if (tp.re && tp.status !== 'done') notes.push(`Llevas ${tp.off} días sin entrenar: hoy toca sesión de reenganche, con menos series, más margen y pesos algo más bajos.`);
  if (tp.short && tp.status !== 'complete') notes.push('Semana corta: sesiones de cuerpo completo para no dejar nada sin trabajar.');
  if (tp.testsWaiting && tp.status !== 'done') notes.push('Tocan los tests, pero solo se pueden hacer en pista: hoy, sesión de pista en la calle. Los tests te esperan para cuando vuelvas a la pista.');
  if (tp.rest) notes.push(tp.rest);
  notes.forEach((n) => parts.push(`<div class="banner" style="cursor:default">${ic('bulb')}<span class="grow">${esc(n)}</span></div>`));
  const nextRow = (label) => `<button class="card row" style="width:100%;text-align:left" data-a="preview" ${itemAttrs(it)}>
      <div><div class="muted">${label}</div><div style="font-weight:600;margin-top:2px">${esc(def.title)}</div></div>${ic('right')}</button>`;
  if (state.current) { /* la sesión en curso ya sale arriba */ }
  else if (tp.status === 'train') parts.push(sessionCard(it, `Hoy · sesión de ${KIND[def.code]}`, def));
  else if (tp.status === 'rest') parts.push(nextRow('Si aun así quieres entrenar'));
  else if (tp.status === 'complete') {
    parts.push(`<div class="card"><div class="muted">Has hecho tus ${TARGET} sesiones de esta semana</div><div style="margin-top:2px">Descansa o, si estás con ganas, haz la sesión extra.</div></div>`);
    if (tp.extra) parts.push(sessionCard(tp.extra, 'Opcional · 5.ª sesión', sessionFor(state, tp.extra)));
    parts.push(nextRow('Adelantar la siguiente'));
  }
  if (tp.status === 'done') {
    tp.doneToday.forEach((r) => parts.push(`<div class="card row"><div><div class="muted">Completada</div><div style="margin-top:2px">${esc(r.title)}</div></div><span class="acc">${ic('check')}</span></div>`));
    if (!state.current) parts.push(nextRow('Próxima sesión'));
  }
  parts.push(matchesBlock(), registro(), backupBanner());
  return `<div class="screen">${parts.join('')}</div>`;
}

// ---------- Hoy en el plan salud (Mari) ----------
const fmtSteps = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function walkCard(tp, label) {
  return `<div class="card pad">
    <div class="tag">${esc(label)}</div>
    ${lite() ? `<div class="h2" style="margin:6px 0 4px">Andar · ${tp.minutes} minutos</div>
    <div class="muted small">A buen ritmo: que respires algo más rápido pero puedas hablar. Puede ser de una vez o en dos paseos.</div>`
    : `<div class="h2" style="margin:6px 0 4px">Caminar · mínimo ${fmtSteps(tp.steps)} pasos</div>
    <div class="muted small">A buen ritmo: que respires algo más rápido pero puedas hablar. Mira los pasos en el móvil o el reloj.</div>`}
    ${tp.walkedToday
      ? `<div class="row" style="margin-top:14px"><span class="acc" style="display:flex;gap:6px;align-items:center">${ic('check')} Hecho hoy</span><button class="link" data-a="walkUndo" style="padding:0;color:var(--muted)">Deshacer</button></div>`
      : `<button class="btn" data-a="walkDone" style="margin-top:14px">${ic('check')} ${lite() ? 'He andado hoy' : 'Ya he caminado hoy'}</button>`}
  </div>`;
}

function hoySalud() {
  const tp = sTodayPlan(state);
  const t = today();
  const it = tp.item;
  const def = sessionFor(state, it);
  const parts = [];
  if (state.current) {
    parts.push(`<button class="banner" data-a="resume" style="border-color:var(--acc)"><span class="acc">${ic('play')}</span>
      <span class="grow"><b style="font-weight:600;color:var(--text)">Sesión en curso</b><br>${esc(state.current.title)}</span>${ic('right')}</button>`);
  }
  const titles = { train: `Hoy toca ${KIND[it.code]}`, rest: lite() ? 'Hoy toca andar' : 'Hoy toca caminar', complete: lite() ? 'Objetivo cumplido' : 'Semana completada', done: 'Sesión de hoy hecha' };
  parts.push(`<div class="head"><div class="grow"><div class="muted">${niceDate(t)}</div><div class="title">${titles[tp.status]}</div>
    <div class="muted" style="margin-top:4px">${phaseLine(tp.info, tp.fl)}</div></div>${avatarBtn()}</div>
    <div class="bar"><div style="width:${Math.max(3, ((tp.fl.rw ? 0 : tp.info.cw) / 12) * 100)}%"></div></div>`);
  const notes = [];
  if (tp.fl.rw) notes.push(`Vuelves tras un parón largo: 2 semanas más suaves para volver a coger el ritmo. Después sigues en la semana ${sWeekInfo(tp.fl.retTarget).cw}.`);
  if (tp.re && tp.status !== 'done') notes.push(`Llevas ${tp.off} días sin entrenar: hoy toca una sesión más suave, con menos series y algo menos de peso.`);
  if (it.tests && tp.status === 'train') notes.push('Hoy, además, haces unas pruebas cortas para ver cómo estás. Las repetirás al final del plan y verás cuánto has mejorado.');
  if (tp.rest) notes.push(tp.rest);
  notes.forEach((n) => parts.push(`<div class="banner" style="cursor:default">${ic('bulb')}<span class="grow">${esc(n)}</span></div>`));
  const nextRow = (label) => `<button class="card row" style="width:100%;text-align:left" data-a="preview" ${itemAttrs(it)}>
      <div><div class="muted">${label}</div><div style="font-weight:600;margin-top:2px">${esc(def.title)}</div></div>${ic('right')}</button>`;
  if (state.current) { /* la sesión en curso ya sale arriba */ }
  else if (tp.status === 'train') { parts.push(sessionCard(it, `Hoy · ${def.title}`, def)); if (lite()) parts.push(walkCard(tp, 'Además, hoy')); }
  else if (tp.status === 'rest') { parts.push(walkCard(tp, 'Hoy')); parts.push(nextRow('Próxima sesión de fuerza, mañana')); }
  else if (tp.status === 'complete') {
    parts.push(lite()
      ? `<div class="card"><div class="muted">Has hecho tus 2 sesiones de esta semana</div><div style="margin-top:2px">¡Muy bien! ${tp.extra ? 'Si hoy entrenas con Mari, puedes hacer una sesión extra.' : 'Hasta el lunes: sigue andando cada día.'}</div></div>`
      : `<div class="card"><div class="muted">Has hecho tus ${targetSalud()} sesiones de esta semana</div><div style="margin-top:2px">¡Muy bien! Hasta el lunes, a caminar y descansar.</div></div>`);
    parts.push(walkCard(tp, 'Hoy'));
    if (tp.extra && !state.current) parts.push(sessionCard(it, `Extra · ${def.title}`, def));
  }
  if (tp.status === 'done') {
    tp.doneToday.forEach((r) => parts.push(`<div class="card row"><div><div class="muted">Completada</div><div style="margin-top:2px">${esc(r.title)}</div></div><span class="acc">${ic('check')}</span></div>`));
    if (lite()) parts.push(walkCard(tp, 'Además, hoy'));
    if (!state.current) parts.push(nextRow('Próxima sesión, pasado mañana'));
  }
  parts.push(registro(), backupBanner());
  return `<div class="screen">${parts.join('')}</div>`;
}

// ---------- Hoy y plan de Lourdes: sin obligaciones ----------
function hoyFlex() {
  const ft = flexToday(state);
  const t = today();
  const it = ft.item;
  const def = sessionFor(state, it);
  const parts = [];
  if (state.current) {
    parts.push(`<button class="banner" data-a="resume" style="border-color:var(--acc)"><span class="acc">${ic('play')}</span>
      <span class="grow"><b style="font-weight:600;color:var(--text)">Sesión en curso</b><br>${esc(state.current.title)}</span>${ic('right')}</button>`);
  }
  const title = ft.doneToday.length ? 'Sesión de hoy hecha' : ft.n ? `Cuando puedas: ${KIND[it.code]}` : 'Tu primera sesión';
  parts.push(`<div class="head"><div class="grow"><div class="muted">${niceDate(t)}</div><div class="title">${title}</div>
    <div class="muted" style="margin-top:4px">Nivel ${ft.level} de ${LV_FLEX.length} · ${ft.n} sesion${ft.n === 1 ? '' : 'es'} hecha${ft.n === 1 ? '' : 's'}</div></div>${avatarBtn()}</div>
    <div class="bar"><div style="width:${ft.toNext ? Math.max(3, ((FLEX_STEP - ft.toNext) / FLEX_STEP) * 100) : 100}%"></div></div>`);
  const notes = [];
  if (ft.back) notes.push(`Llevas ${ft.off} días sin entrenar: hoy, una sesión más suave para volver sin pasarte.`);
  else if (ft.yesterday && !ft.doneToday.length) notes.push('Ayer entrenaste: si puedes, descansa hoy. Pero si hoy es tu día libre, adelante.');
  if (it.tests && !ft.doneToday.length && !state.current) notes.push('En esta sesión haces también unas pruebas cortas para ver cómo mejoras.');
  notes.forEach((n) => parts.push(`<div class="banner" style="cursor:default">${ic('bulb')}<span class="grow">${esc(n)}</span></div>`));
  ft.doneToday.forEach((r) => parts.push(`<div class="card row"><div><div class="muted">Completada</div><div style="margin-top:2px">${esc(r.title)}</div></div><span class="acc">${ic('check')}</span></div>`));
  if (!state.current) parts.push(sessionCard(it, ft.doneToday.length ? 'La próxima, cuando puedas' : 'Cuando puedas', def));
  parts.push(`<div class="muted small">${ft.toNext ? `Te faltan ${ft.toNext} sesion${ft.toNext === 1 ? '' : 'es'} para subir de nivel. ` : ''}Lo ideal, 2 por semana; pero cada sesión cuenta.</div>`);
  parts.push(registro(), backupBanner());
  return `<div class="screen">${parts.join('')}</div>`;
}

function planFlex() {
  const ft = flexToday(state);
  const t = today();
  const lv = LV_FLEX.map((l, k) => {
    const n = k + 1, cur0 = n === ft.level;
    const from = k * FLEX_STEP + 1;
    const range = n === LV_FLEX.length ? `desde la sesión ${from}` : `sesiones ${from}-${from + FLEX_STEP - 1}`;
    return `<div class="card ${cur0 ? 'acc-border' : ''}" style="padding:11px 14px${n < ft.level ? ';opacity:.7' : ''}">
      <div class="row"><span style="${cur0 ? 'font-weight:600' : ''}">Nivel ${n} · ${range}</span><span class="${cur0 ? 'acc' : 'muted'} small">${cur0 ? 'Actual' : n < ft.level ? 'Hecho' : ''}</span></div>
      <div class="muted small" style="margin-top:4px">${l.rounds} vueltas · piernas ${l.legs[0]}-${l.legs[1]} y el resto ${l.reps[0]}-${l.reps[1]} repeticiones · plancha ${l.plank} s · ~${l.minutes} min</div></div>`;
  }).join('');
  const row = (c) => {
    const item = { ...ft.item, key: `${t}-${c}`, code: c, tests: false, express: false };
    const def = sessionFor(state, item);
    const names = def.steps.filter((s) => s.round === 1).map((s) => stepName(s)).join(' · ');
    return `<button class="li" style="padding:10px 0" data-a="preview" ${itemAttrs(item)}>
      <div class="grow"><div>${esc(def.title)}</div><div class="muted small">${esc(names)}</div></div>${ic('right')}</button>`;
  };
  return `<div class="screen">
    <div class="title">Plan</div>
    <div class="muted small">Sin días fijos ni obligaciones: entrenas cuando puedas, alternando la A y la B. Lo ideal, 2 por semana. Cada ${FLEX_STEP} sesiones subes de nivel, tardes lo que tardes.</div>
    <div class="card" style="padding:4px 14px">${row('NA')}${row('NB')}</div>
    ${lv}
    <div class="muted small">Versión exprés: una sola vuelta, unos 10 minutos. Pruebas (plancha y, si quieres, la cintura): en la 1.ª sesión y cada 12.</div>
  </div>`;
}

// ---------- Plan salud (Mari) ----------
function planSalud() {
  const fl = sFlow(state);
  const w = fl.rw ? fl.retTarget : fl.pw;
  const info = sWeekInfo(w);
  const first = (info.cycle - 1) * 12;
  const weeks = Array.from({ length: 12 }, (_, k) => first + k);
  const open = ui.openWeek ?? w;
  const segs = [[0, 2, 'Aprender', 3], [3, 3, 'Suave', 1], [4, 6, 'Progresar', 3], [7, 7, 'Suave', 1], [8, 10, 'Más fuerte', 3], [11, 11, 'Suave', 1]];
  const bar = segs.map(([a, b, , f]) => {
    const col = w > first + b ? 'var(--acc)' : w >= first + a ? 'var(--acc-half)' : 'var(--track)';
    return `<div style="flex:${f};background:${col}"></div>`;
  }).join('');
  const labels = segs.map(([, , l, f]) => `<span style="flex:${f};text-align:center">${l}</span>`).join('');
  const t = today();
  const recs = state.sessions.filter((r) => isSaludCode(r.code));
  const [cA, cB] = lite() ? ['PA', 'PB'] : ['MA', 'MB'];
  const row = (k, c, label, done) => {
    const it = { key: `${t}-${c}`, code: c, week: k, date: t, re: false, rw: 0 };
    const def = sessionFor(state, it);
    return `<button class="li" style="padding:10px 0" data-a="preview" ${itemAttrs(it)}>
      <div class="grow"><div>${esc(def.title)}</div><div class="muted small">${label}</div></div>${done ? `<span class="acc">${ic('check')}</span>` : ic('right')}</button>`;
  };
  const list = weeks.map((k) => {
    const wi = sWeekInfo(k);
    const isCur = k === w && !fl.rw;
    const mine = recs.filter((r) => r.week === k && !r.rw);
    const done = mine.length;
    const head = `<button class="row" style="width:100%;text-align:left;padding:2px 0" data-a="week" data-w="${k}">
      <span style="${isCur ? 'font-weight:600' : ''}">Semana ${wi.cw} · ${wi.label.toLowerCase()}</span>
      <span class="${isCur ? 'acc' : 'muted'} small">${isCur ? 'Actual' : done ? `${done} hecha${done > 1 ? 's' : ''}` : ''}</span></button>`;
    if (k !== open) return `<div class="card" style="padding:11px 14px${k < w ? ';opacity:.7' : ''}">${head}</div>`;
    const rows = row(k, cA, 'Se alterna con la B', mine.some((r) => r.code === cA)) + row(k, cB, 'Se alterna con la A', mine.some((r) => r.code === cB));
    return `<div class="card ${isCur ? 'acc-border' : ''}" style="padding:11px 14px">${head}<div style="margin-top:6px">${rows}
      <div class="muted small" style="margin-top:10px">${sIsTestWeek(k) ? 'En la primera sesión de esta semana haces también las pruebas. ' : ''}${lite() ? `Andar cada día: ${walkMinutes(k)} minutos.` : `Los días sin fuerza: caminar, mínimo ${fmtSteps(stepsGoal(k))} pasos.`}</div></div></div>`;
  }).join('');
  return `<div class="screen">
    <div class="title">Plan</div>
    ${fl.rw ? `<div class="banner">${ic('bulb')}<span class="grow">Vuelta tras parón: semana ${fl.rw} de 2. Después sigues en la semana ${sWeekInfo(fl.retTarget).cw}.</span></div>` : ''}
    <div class="muted small">No hay días fijos: ${lite() ? '2 sesiones de fuerza por semana (una 3.ª con Mari, si te apetece)' : `${targetSalud()} sesiones de fuerza por semana`}, alternando la A y la B, y nunca dos días seguidos. El plan avanza una semana por cada semana en la que entrenes al menos 2 días.</div>
    <div class="phasebar">${bar}</div>
    <div class="row muted" style="font-size:10px;gap:3px">${labels}</div>
    ${list}
    <div class="muted small">Al acabar la semana 12, el plan vuelve a empezar con tus pesos nuevos.</div>
  </div>`;
}

function saludTests(tests) {
  if (!tests.length) return '<div class="muted small">Las pruebas llegan en la semana 1 y en la 12 del plan, dentro de la primera sesión de la semana.</div>';
  const a = tests[0], b = tests[tests.length - 1];
  const row = (label, k, unit) => {
    const va = a[k], vb = b[k];
    if (va === undefined || va === null) return '';
    const txt = tests.length > 1 && vb !== undefined && vb !== null ? `${va}${unit} → <span class="acc">${vb}${unit}</span>` : `${va}${unit}`;
    return `<div class="li"><span>${label}</span><span class="muted">${txt}</span></div>`;
  };
  return `<div class="list">${row('Levantarse de la silla (30 s)', 'chair', ' veces')}${row('Plancha', 'plank', ' s')}${row('Equilibrio · pierna derecha', 'balR', ' s')}${row('Equilibrio · pierna izquierda', 'balL', ' s')}${row('Cintura', 'waist', ' cm')}</div>
    <div class="muted small">${tests.length} prueba${tests.length > 1 ? 's' : ''} · última el ${niceDate(b.date, false)}</div>`;
}

// ---------- Vista previa de una sesión ----------
function previewView() {
  const it = ui.preview;
  const def = sessionFor(state, it);
  const steps = prepSteps(def.steps);
  const info = wInfo(it.week);
  const fl = curFlow();
  const canStart = !isDone(state, it.key) && !state.current && it.week === fl.pw && (it.code.startsWith('E') ? state.exam.active : (sal() || !state.exam.active) && fl.rw === (it.rw || 0));
  return `<div class="screen">
    <div class="top"><button data-a="back" aria-label="Volver">${ic('left')}</button><span>${esc(flexP() ? `Nivel ${it.level || 1}` : def.exam ? 'Modo exámenes' : it.rw ? phaseLine(info, { rw: it.rw }) : phaseLine(info))}</span><span style="width:20px"></span></div>
    <div><div class="muted">${esc(def.subtitle || '')}</div><div class="title">${esc(def.title)}</div>
      <div class="chips" style="margin-top:10px"><span class="chip">${def.minutes} min</span>${def.tests ? '<span class="chip acc">Pruebas</span>' : ''}${def.deload ? `<span class="chip acc">${sal() ? 'Semana suave' : 'Descarga'}</span>` : ''}${def.re ? '<span class="chip acc">Reenganche</span>' : ''}</div>
      ${state.current ? '' : placeSeg(it)}</div>
    <div class="list">${steps.map((s) => `<div class="li"><div class="grow">
      <div>${esc(s.type === 'checklist' ? s.title : stepName(s))}</div>
      <div class="muted small">${esc(stepDesc(s))}${s.type === 'strength' && s.sug?.kg ? ' · ' + kgf(s.sug.kg) + ' kg' : ''}</div>
      ${s.type === 'checklist' ? `<div class="muted small" style="margin-top:4px">${s.items.map((x) => esc(x.name)).join(' · ')}</div>` : ''}
    </div></div>`).join('')}</div>
    ${canStart ? `<button class="btn" data-a="start" ${itemAttrs(it)}>${ic('play')} Empezar esta sesión</button>` : ''}
    ${isDone(state, it.key) ? '<div class="muted" style="text-align:center">Sesión ya completada</div>' : ''}
  </div>`;
}

// ---------- Pestaña Plan ----------
function shortPhase(wi) {
  if (wi.cw === 0) return 'arranque';
  if (wi.cw === 2 && wi.cycle === 1) return 'vuelta · tests';
  if (wi.cw === 12) return 'descarga · tests';
  return { vuelta: 'vuelta', base: 'base', rend: 'rendimiento', descarga: 'descarga' }[wi.phase] || '';
}

function planView() {
  if (flexP()) return planFlex();
  if (sal()) return planSalud();
  const fl = flow(state);
  const w = fl.rw ? fl.retTarget : fl.pw;
  const info = weekInfo(Math.max(0, w));
  const first = info.cycle === 1 ? 0 : 13 + (info.cycle - 2) * 10;
  const last = info.cycle === 1 ? 12 : first + 9;
  const weeks = []; for (let k = first; k <= last; k++) weeks.push(k);
  const open = ui.openWeek ?? Math.max(0, w);
  const segs = info.cycle === 1
    ? [[0, 0, 'Arranque', 1], [1, 2, 'Vuelta', 2], [3, 6, 'Base', 4], [7, 7, 'Desc.', 1], [8, 11, 'Rendim.', 4], [12, 12, 'Desc.', 1]]
    : [[first, first + 3, 'Base', 4], [first + 4, first + 4, 'Desc.', 1], [first + 5, first + 8, 'Rendim.', 4], [first + 9, first + 9, 'Desc.', 1]];
  const bar = segs.map(([a, b, , f]) => {
    const col = w > b ? 'var(--acc)' : w >= a ? 'var(--acc-half)' : 'var(--track)';
    return `<div style="flex:${f};background:${col}"></div>`;
  }).join('');
  const labels = segs.map(([, , l, f]) => `<span style="flex:${f};text-align:center">${l}</span>`).join('');
  const t = today();
  const recs = state.sessions.filter(isPlanRec);
  const row = (k, c, label, done) => {
    const it = { key: `${t}-${c}`, code: c, week: k, date: t, short: c === 'A' || c === 'B', re: false, rw: 0 };
    const def = sessionFor(state, it);
    return `<button class="li" style="padding:10px 0" data-a="preview" ${itemAttrs(it)}>
      <div class="grow"><div>${esc(def.title)}</div><div class="muted small">${label}</div></div>${done ? `<span class="acc">${ic('check')}</span>` : ic('right')}</button>`;
  };
  const list = weeks.map((k) => {
    const wi = weekInfo(k);
    const isCur = k === w && !fl.rw;
    const codes = daysForWeek(k, 5).map((c) => (c === 'J' && isTestWeek(k) ? 'T' : c)).sort((a, b) => (a === 'V') - (b === 'V'));
    const mine = recs.filter((r) => r.week === k && !r.rw);
    const done = mine.length;
    const head = `<button class="row" style="width:100%;text-align:left;padding:2px 0" data-a="week" data-w="${k}">
      <span style="${isCur ? 'font-weight:600' : ''}">Semana ${wi.cw} · ${shortPhase(wi)}</span>
      <span class="${isCur ? 'acc' : 'muted'} small">${isCur ? 'Actual' : k === w ? 'Después de la vuelta' : done ? `${done} hecha${done > 1 ? 's' : ''}` : ''}</span></button>`;
    if (k !== open) return `<div class="card" style="padding:11px 14px${k < w ? ';opacity:.7' : ''}">${head}</div>`;
    let n = 0;
    const rows = codes.map((c) => row(k, c, c === 'V' ? 'Opcional · 5.ª sesión' : `Sesión ${++n}${c === 'T' ? ' · tests' : ''}`,
      mine.some((r) => r.code === c || (c === 'J' && r.code === 'T')))).join('');
    const shortRows = ['A', 'B'].map((c) => row(k, c, 'Semana corta', mine.some((r) => r.code === c))).join('');
    return `<div class="card ${isCur ? 'acc-border' : ''}" style="padding:11px 14px">${head}<div style="margin-top:6px">${rows}
      <div class="muted small" style="margin-top:10px">Si la semana es corta, la app alterna estas dos con la de pista:</div>${shortRows}</div></div>`;
  }).join('');
  return `<div class="screen">
    <div class="title">Plan</div>
    ${state.exam.active ? '<div class="banner">Modo exámenes activo: el plan está en pausa</div>' : ''}
    ${fl.rw ? `<div class="banner">${ic('bulb')}<span class="grow">Vuelta tras parón: semana ${fl.rw} de 2. Después sigues en la semana ${weekInfo(fl.retTarget).cw}.</span></div>` : ''}
    <div class="muted small">No hay días fijos: haz las sesiones en orden cuando puedas. El plan avanza una semana por cada semana en la que entrenes al menos 2 días.</div>
    <div class="phasebar">${bar}</div>
    <div class="row muted" style="font-size:10px;gap:3px">${labels}</div>
    ${list}
    ${info.cycle === 1 ? '<div class="muted small">Al acabar la semana 12 diseñamos el siguiente ciclo con tus tests. Mientras tanto, la app repite base y rendimiento con tus pesos nuevos.</div>' : ''}
  </div>`;
}

// ---------- Pestaña Progreso ----------
function chartSvg(points) {
  if (!points.length) return '';
  const W = 300, H = 120, pad = 8;
  const vals = points.map((p) => p.e1rm);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (max - min < 1) { min -= 1; max += 1; }
  const x = (k) => pad + (points.length === 1 ? (W - 2 * pad) / 2 : (k * (W - 2 * pad)) / (points.length - 1));
  const y = (v) => H - pad - ((v - min) / (max - min)) * (H - 2 * pad - 12);
  const pts = points.map((p, k) => `${x(k).toFixed(1)},${y(p.e1rm).toFixed(1)}`).join(' ');
  const lk = points.length - 1;
  return `<svg viewBox="0 0 ${W} ${H + 16}" width="100%" role="img" aria-label="Evolución del máximo estimado">
    <line x1="0" y1="${H - pad}" x2="${W}" y2="${H - pad}" style="stroke:var(--line)" stroke-width="0.5"/>
    <polyline fill="none" style="stroke:var(--acc)" stroke-width="2" stroke-linejoin="round" points="${pts}"/>
    <circle cx="${x(lk)}" cy="${y(points[lk].e1rm)}" r="3.5" style="fill:var(--acc)"/>
    <text x="0" y="${H + 12}" style="fill:var(--dim)" font-size="10">${niceDate(points[0].date, false)}</text>
    <text x="${W}" y="${H + 12}" style="fill:var(--dim)" font-size="10" text-anchor="end">${niceDate(points[lk].date, false)}</text></svg>`;
}

function progresoView() {
  const keys = Object.keys(EX).filter((k) => ofPlan(k) && !EX[k].bodyweight && history(state, k).some((e) => e.sets.some((x) => x.kg > 0)));
  const tests = testResults(state);
  let body = '';
  if (flexP()) {
    const ft = flexToday(state);
    body = `<div class="stats2"><div class="card"><div class="muted small">Sesiones hechas</div><div class="h2" style="font-size:22px">${ft.n}</div></div>
      <div class="card"><div class="muted small">Nivel</div><div class="h2" style="font-size:22px">${ft.level} de ${LV_FLEX.length}</div>
      <div class="muted small">${ft.toNext ? `Te faltan ${ft.toNext} para el siguiente` : 'El nivel más alto'}</div></div></div>`;
  } else if (!keys.length) {
    body = `<div class="card empty">Aquí verás tu progreso cuando completes tu primera sesión de fuerza.</div>`;
  } else {
    const key = keys.includes(ui.progressKey) ? ui.progressKey : keys[0];
    const st = exerciseStats(state, key);
    const pts = st.points;
    const lastV = pts[pts.length - 1].e1rm, firstV = pts[0].e1rm;
    const hist = history(state, key).slice(-6).reverse();
    body = `<select data-input="progressKey">${keys.map((k) => `<option value="${k}" ${k === key ? 'selected' : ''}>${esc(EX[k].name)}</option>`).join('')}</select>
      <div class="stats2">
        <div class="card"><div class="muted small">Máximo estimado</div><div class="h2" style="font-size:22px">${kgf(Math.round(lastV))} kg</div>
          <div class="${lastV >= firstV ? 'acc' : 'muted'} small">${pts.length > 1 ? pct(((lastV - firstV) / firstV) * 100) + ' desde el inicio' : 'Primera sesión'}</div></div>
        <div class="card"><div class="muted small">Mejor serie</div><div class="h2" style="font-size:22px">${st.bestSet.reps} × ${kgf(st.bestSet.kg)}</div>
          <div class="muted small">${st.bestSet.rir !== null && st.bestSet.rir !== undefined ? 'RIR ' + st.bestSet.rir + ' · ' : ''}${niceDate(st.bestSet.date, false)}</div></div></div>
      <div class="card" style="padding:12px 10px 6px">${chartSvg(pts)}</div>
      <div class="sec">Historial</div>
      <div class="list">${hist.map((e) => `<div class="li"><div class="grow"><div>${niceDate(e.date)}${e.deload ? ' · descarga' : ''}</div>
        <div class="muted small">${e.sets.map((x) => `${x.reps}×${kgf(x.kg)}`).join(' · ')}</div></div></div>`).join('')}</div>`;
  }
  let testsHtml;
  if (sal()) testsHtml = saludTests(tests);
  else if (!tests.length) testsHtml = '<div class="muted small">Los tests llegan en la semana 2 y en la 12 del plan, en lugar de la sesión de pista.</div>';
  else {
    const a = tests[0], b = tests[tests.length - 1];
    const row = (label, f, unit) => {
      const va = f(a), vb = f(b);
      if (va === undefined || va === null) return '';
      const txt = tests.length > 1 && vb !== undefined && vb !== null ? `${unit(va)} → <span class="acc">${unit(vb)}</span>` : unit(va);
      return `<div class="li"><span>${label}</span><span class="muted">${txt}</span></div>`;
    };
    testsHtml = `<div class="list">${row('Sprint 30 m', (t) => t.sprint30, (v) => secf(v) + ' s')}${row('5-10-5', (t) => t.agility, (v) => secf(v) + ' s')}${row('Caída en 6 × 30 m', (t) => t.rsaDrop, (v) => pct(v))}</div>
      <div class="muted small">${tests.length} test${tests.length > 1 ? 's' : ''} · último el ${niceDate(b.date, false)}</div>`;
  }
  return `<div class="screen"><div class="title">Progreso</div>${body}<div class="sec">${sal() ? 'Pruebas' : 'Tests'}</div>${testsHtml}
    <div class="muted small" style="margin-top:6px">${state.sessions.length} sesiones completadas</div></div>`;
}

// ---------- Pestaña Ajustes ----------
function ajustesView() {
  if (ui.sub === 'inc') return incView();
  if (ui.sub === 'subs') return subsView();
  if (ui.sub === 'colors') return colorsView();
  const s = state.settings;
  const fl = curFlow();
  const sw = (on, a) => `<button class="sw ${on ? 'on' : ''}" data-a="${a}" aria-pressed="${on}" aria-label="Cambiar"></button>`;
  const exp = state.lastExport ? `Última: ${niceDate(fmtDate(new Date(state.lastExport)), false)}` : 'Nunca';
  const pr = activeProfile();
  return `<div class="screen"><div class="title">Ajustes</div>
    <div class="sec">Perfil</div>
    <div class="list">
      <button class="li" data-a="profOpen"><span class="avatar sm">${esc(initial(pr?.name))}</span><div class="grow"><div>${esc(pr?.name)}</div><div class="muted small">Cambiar de perfil</div></div>${ic('right')}</button>
    </div>
    <div class="sec">Personalizar</div>
    <div class="list">
      <button class="li" data-a="sub" data-v="colors"><span class="swt sm" style="background:var(--acc)"></span><div class="grow"><div>Colores</div><div class="muted small">${esc(themeOf(s).name)} · el color que prefieras</div></div>${ic('right')}</button>
    </div>
    <div class="sec">Plan</div>
    <div class="list">
      ${flexP() ? `<div class="li"><div class="grow"><div>Tu plan</div><div class="muted small">Sin días fijos ni obligaciones: lo ideal, 2 sesiones por semana. Cada ${FLEX_STEP} sesiones subes de nivel</div></div></div>` : `<div class="li"><div class="grow"><div>Semana del plan</div><div class="muted small">${esc(phaseLine(wInfo(fl.pw), fl))}. Cámbiala solo si no cuadra</div></div>
        <div class="stp" style="width:118px;height:42px"><button data-a="pw" data-d="-1" style="height:42px" aria-label="Semana anterior">${ic('minus')}</button>
        <span style="flex:1;text-align:center;font-weight:600">${wInfo(fl.pw).cw}</span>
        <button data-a="pw" data-d="1" style="height:42px" aria-label="Semana siguiente">${ic('plus')}</button></div></div>`}
      ${flexP() ? '' : sal() ? `<div class="li"><div class="grow"><div>Objetivo semanal</div><div class="muted small">${lite() ? '2 sesiones de fuerza (una 3.ª con Mari, si te apetece). Andar, cada día' : `${targetSalud()} sesiones de fuerza. Los demás días, caminar`}</div></div></div>`
    : `<div class="li"><div class="grow"><div>Objetivo semanal</div><div class="muted small">${TARGET} sesiones. Con las ${TARGET} hechas, la app te ofrece una 5.ª opcional</div></div></div>
      <div class="li"><div class="grow"><div>Modo exámenes</div><div class="muted small">${state.exam.active ? 'Activo desde el ' + niceDate(state.exam.since, false) : 'Pone el plan en pausa'}</div></div>${sw(state.exam.active, 'exam')}</div>`}
    </div>
    ${sal() ? `<div class="sec">Ayuda</div>
    <div class="list">
      <button class="li" data-a="introAgain"><span>Cómo funciona la app</span>${ic('right')}</button>
      <button class="li" data-a="dicOpen"><div class="grow"><div>Diccionario y consejos</div><div class="muted small">${flexP() ? 'Vuelta, nivel, versión exprés…' : lite() ? 'Serie, repetición, semana suave…' : 'Serie, margen, semana suave…'} explicado con sencillez</div></div>${ic('book')}</button>
    </div>` : ''}
    <div class="sec">Ejercicios</div>
    <div class="list">
      <button class="li" data-a="sub" data-v="inc"><span>Incrementos de peso</span>${ic('right')}</button>
      ${sal() ? '' : `<button class="li" data-a="sub" data-v="subs"><div class="grow"><div>Sustituciones</div><div class="muted small">Curl nórdico ↔ curl femoral</div></div>${ic('right')}</button>`}
    </div>
    <div class="sec">Durante el entrenamiento</div>
    <div class="list">
      <div class="li"><span>Pantalla siempre encendida</span>${sw(s.wakeLock, 'wake')}</div>
      <div class="li"><span>Vibrar al acabar el descanso</span>${sw(s.vibrate, 'vib')}</div>
    </div>
    <div class="sec">Datos</div>
    <div class="list">
      <button class="li" data-a="export"><div class="grow"><div>Exportar copia</div><div class="muted small">${exp} · puedes guardarla en Drive o enviártela</div></div>${ic('share')}</button>
      <button class="li" data-a="download"><span>Descargar copia en el móvil</span>${ic('download')}</button>
      <button class="li" data-a="import"><span>Importar copia</span>${ic('upload')}</button>
    </div>
    <input type="file" id="imp" accept="application/json,.json" style="display:none">
    <div class="muted small" style="text-align:center;margin-top:8px">Entreno · v1.0 · tus datos se guardan solo en este móvil</div>
  </div>`;
}

const INC_OPTS = [1, 1.25, 2, 2.5, 4, 5, 7.5, 10];
function incView() {
  const keys = Object.keys(EX).filter((k) => ofPlan(k) && !EX[k].bodyweight);
  return `<div class="screen">
    <div class="top"><button data-a="subBack" aria-label="Volver">${ic('left')}</button><span>Ajustes</span><span style="width:20px"></span></div>
    <div class="title">Incrementos de peso</div>
    <div class="muted small">Cuánto sube o baja la app el peso de cada ejercicio. Por defecto: barra 2,5 kg (necesita discos de 1,25), mancuernas 2 kg y máquinas 5 kg.</div>
    <div class="list">${keys.map((k) => `<div class="li"><div class="grow"><div>${esc(EX[k].name)}</div><div class="muted small">${EQUIP[EX[k].equip].label}${EX[k].inc ? ` · por defecto ${kgf(EX[k].inc)} kg` : ''}</div></div>
      <div class="stp" style="width:132px;height:42px"><button data-a="inc" data-k="${k}" data-d="-1" style="height:42px">${ic('minus')}</button>
      <span style="flex:1;text-align:center;font-weight:600">${kgf(incrementFor(state, k))}</span>
      <button data-a="inc" data-k="${k}" data-d="1" style="height:42px">${ic('plus')}</button></div></div>`).join('')}</div>
  </div>`;
}

// Personalizar: fondo y color principal del perfil. Se ve al momento
const colorSat = (hex) => { const sat = hslOf(hex)[1]; return sat < 0.25 ? 0.65 : sat; };
function colorTracks(h, sat, l) {
  const lt = Math.min(0.68, Math.max(0.4, l));
  return {
    hue: `linear-gradient(90deg,${[0, 40, 80, 120, 160, 200, 240, 280, 320, 359].map((x) => hexFromHsl(x, sat, lt)).join(',')})`,
    tone: `linear-gradient(90deg,${hexFromHsl(h, sat, 0.2)},${hexFromHsl(h, sat, 0.52)},${hexFromHsl(h, sat, 0.85)})`,
  };
}
function colorsView() {
  const s = state.settings, th = themeOf(s), tk = THEMES[s.theme] ? s.theme : DEFAULT_THEME;
  const chosen = accentOf(s), shown = readableAccent(chosen, th);
  const [h, , l] = hslOf(chosen), sat = colorSat(chosen), tr = colorTracks(h, sat, l);
  const custom = !SWATCHES.some(([, x]) => x === chosen);
  return `<div class="screen">
    <div class="top"><button data-a="subBack" aria-label="Volver">${ic('left')}</button><span>Ajustes</span><span style="width:20px"></span></div>
    <div class="title">Colores</div>
    <div class="muted small">Solo cambian en tu perfil. Lo verás al momento en toda la app.</div>
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div class="row"><span style="font-weight:600">Vista previa</span><span class="chip">Semana 3</span></div>
      <div class="prog"><div class="d"></div><div class="d"></div><div class="c"></div><div></div><div></div></div>
      <div class="row"><span class="muted small">Peso de hoy</span><span class="acc" style="font-weight:600">12 kg</span></div>
      <div class="btn" aria-hidden="true">Empezar sesión</div>
    </div>
    <div class="sec">Fondo</div>
    <div class="themes">${Object.entries(THEMES).map(([k, t]) => `<button class="thm ${k === tk ? 'on' : ''}" data-a="theme" data-v="${k}" aria-pressed="${k === tk}">
      <span class="thm-sw" style="background:${t.v.bg};border-color:${t.v.line2}"><i style="background:${t.v.card};border-color:${t.v.line}"></i><b style="background:${readableAccent(chosen, t)}"></b></span>${esc(t.name)}</button>`).join('')}</div>
    <div class="sec">Color principal</div>
    <div class="swatches">${SWATCHES.map(([n, x]) => `<button class="swt ${x === chosen ? 'on' : ''}" data-a="accent" data-v="${x}" aria-label="${esc(n)}" style="background:${readableAccent(x, th)}"></button>`).join('')}</div>
    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <div class="row"><span>Color</span>${custom ? '<span class="muted small">Personalizado</span>' : ''}</div>
      <input type="range" class="crange" id="cHue" data-input="hue" data-s="${sat}" min="0" max="359" value="${Math.round(h)}" style="background:${tr.hue}" aria-label="Color">
      <div class="row" style="margin-top:4px"><span>Tono</span><span class="muted small">más oscuro · más claro</span></div>
      <input type="range" class="crange" id="cTone" data-input="tone" min="20" max="85" value="${Math.round(l * 100)}" style="background:${tr.tone}" aria-label="Tono">
      <label class="row" style="margin-top:4px;cursor:pointer"><span>Elegir a mano</span><span class="pick"><input type="color" id="cPick" data-input="pick" value="${chosen.toLowerCase()}" aria-label="Elegir a mano"></span></label>
    </div>
    ${shown !== chosen ? `<div class="muted small">Con el fondo ${th.dark ? 'oscuro, la app lo aclara' : 'claro, la app lo oscurece'} un poco para que se lea bien.</div>` : ''}
    ${tk !== DEFAULT_THEME || chosen !== DEFAULT_ACCENT ? '<button class="ghost" data-a="colorsReset">Volver a los colores de siempre</button>' : ''}
  </div>`;
}
// Mientras se arrastra un deslizador o se elige a mano: se aplica sin redibujar la pantalla
function liveColor(el) {
  const hue = document.getElementById('cHue'), tone = document.getElementById('cTone'), pick = document.getElementById('cPick');
  if (!hue || !tone) return;
  const sat = Number(hue.dataset.s) || 0.65;
  let hex;
  if (el.dataset.input === 'pick') {
    hex = el.value.toUpperCase();
    const [h, , l] = hslOf(hex);
    hue.value = Math.round(h); tone.value = Math.round(l * 100); hue.dataset.s = colorSat(hex);
  } else {
    hex = hexFromHsl(Number(hue.value), sat, Number(tone.value) / 100);
    if (pick) pick.value = hex.toLowerCase();
  }
  state.settings.accent = hex;
  applyTheme(state.settings);
  const tr = colorTracks(Number(hue.value), Number(hue.dataset.s) || sat, Number(tone.value) / 100);
  hue.style.background = tr.hue; tone.style.background = tr.tone;
  document.querySelectorAll('.swt.on').forEach((b) => b.classList.remove('on'));
}

function subsView() {
  const on = state.settings.useFemoral;
  return `<div class="screen">
    <div class="top"><button data-a="subBack" aria-label="Volver">${ic('left')}</button><span>Ajustes</span><span style="width:20px"></span></div>
    <div class="title">Sustituciones</div>
    <div class="list"><div class="li"><div class="grow"><div>Usar curl femoral en máquina</div>
      <div class="muted small">En lugar del curl nórdico (fases base y rendimiento). Cada ejercicio guarda su propio historial.</div></div>
      <button class="sw ${on ? 'on' : ''}" data-a="femoral" aria-pressed="${on}" aria-label="Cambiar"></button></div></div>
  </div>`;
}

// ---------- Render ----------
// ---------- Perfiles ----------
const initial = (name) => (String(name || '').trim()[0] || '?').toUpperCase();
function avatarBtn() {
  const pr = activeProfile();
  return `<button class="avatar" data-a="profOpen" aria-label="Cambiar de perfil">${esc(initial(pr?.name))}</button>`;
}

function profilesView() {
  const rows = PROFILES.map((p) => {
    const st = peekProfile(p);
    const last = st?.sessions?.length ? st.sessions.map((r) => r.date).sort().pop() : null;
    const sub = last ? `Último entreno: ${niceDate(last, false)}` : 'Sin entrenos todavía';
    return `<button class="card row prof" data-a="profPick" data-id="${p.id}"><span class="avatar lg">${esc(initial(p.name))}</span>
      <div class="grow"><div class="h2">${esc(p.name)}</div><div class="muted small" style="margin-top:3px">${sub}</div></div>${ic('right')}</button>`;
  }).join('');
  return `<div class="screen profiles">
    ${LOGO}
    <div class="title" style="text-align:center">¿Quién eres?</div>
    ${rows}
    ${activeProfile() ? '<button class="link" data-a="profClose" style="align-self:center">Volver</button>' : ''}
    <div class="muted small" style="text-align:center;margin-top:8px">Cada perfil tiene su propio plan. La app recordará tu elección en este móvil</div>
  </div>`;
}

// Abre un perfil: se cargan sus datos y la app vuelve a Hoy
function openProfile(p) {
  activeId = p.id; setLastProfile(p.id);
  state = useProfile(p); setVariant(p.variant);
  Object.assign(ui, { tab: 'hoy', view: null, sub: null, preview: null, showList: false, editSet: null, openWeek: null, progressKey: null,
    match: null, calMonth: 0, profiles: false });
  mem.restBuzzed = {}; mem.gtIdx = null; mem.gtBeep = {};
  render(); window.scrollTo(0, 0);
}

function introView() {
  const pr = activeProfile();
  return `<div class="screen profiles">
    ${LOGO}
    <div style="text-align:center"><div class="title">Hola, ${esc(pr.name)}</div><div class="muted" style="margin-top:6px">Así funciona tu app</div></div>
    <div class="list">${intro().map(([a, b], k) => `<div class="li" style="align-items:flex-start;gap:12px"><span class="avatar sm" style="margin-top:2px">${k + 1}</span>
      <div class="grow"><div style="font-weight:600">${esc(a)}</div><div class="muted small" style="margin-top:3px">${esc(b)}</div></div></div>`).join('')}</div>
    <button class="btn" data-a="introOk">${ui.intro ? 'Entendido' : 'Empezar'}</button>
  </div>`;
}

function dicSheet() {
  return `<div class="overlay" data-a="dicClose"><div class="sheet" data-stop>
    <div class="row"><div class="h2">Diccionario</div><button data-a="dicClose" aria-label="Cerrar">${ic('x')}</button></div>
    <div class="list">${glosario().map(([a, b]) => `<div class="li" style="display:block"><div style="font-weight:600">${esc(a)}</div><div class="muted small" style="margin-top:3px">${esc(b)}</div></div>`).join('')}</div>
    <div class="h2" style="font-size:17px">Consejos importantes</div>
    <div class="list">${PAUTAS.map((x) => `<div class="li" style="align-items:flex-start;gap:10px"><span class="acc" style="flex:none">${ic('check')}</span><span class="small" style="color:var(--text2)">${esc(x)}</span></div>`).join('')}</div>
  </div></div>`;
}

function navBar() {
  const t = [['hoy', 'home', 'Hoy'], ['plan', 'calendar', 'Plan'], ['progreso', 'chart', 'Progreso'], ['ajustes', 'sliders', 'Ajustes']];
  return `<nav class="nav"><div class="in">${t.map(([k, i, l]) => `<button class="${ui.tab === k ? 'on' : ''}" data-a="tab" data-v="${k}">${ic(i)}${l}</button>`).join('')}</div></nav>`;
}

function dialogHtml() {
  const d = ui.dialog;
  if (!d) return '';
  return `<div class="overlay center"><div class="dialog">
    <div class="h2">${esc(d.title)}</div>${d.text ? `<div class="muted" style="font-size:14px">${esc(d.text)}</div>` : ''}
    <div style="display:flex;flex-direction:column;gap:8px">
      <button class="${d.danger ? 'ghost danger' : 'btn'}" data-a="dlgOk">${esc(d.okLabel || 'Aceptar')}</button>
      <button class="ghost" data-a="dlgCancel">${esc(d.cancelLabel || 'Cancelar')}</button></div></div></div>`;
}

function render() {
  const root = document.getElementById('app');
  applyTheme(activeProfile() ? state.settings : null);
  let html;
  if (ui.profiles || !activeProfile()) html = profilesView();
  else if (sal() && (!state.settings.introSeen || ui.intro)) html = introView();
  else if (ui.view === 'session' && state.current) html = sessionView();
  else if (ui.view === 'summary' && state.current) html = summaryView();
  else if (ui.view === 'preview' && ui.preview) html = previewView() + navBar();
  else {
    ui.view = null;
    const v = { hoy: hoyView, plan: planView, progreso: progresoView, ajustes: ajustesView }[ui.tab];
    html = v() + navBar();
  }
  if (ui.toast) {
    html += `<div class="toast"><span>${esc(ui.toast.text)}</span>${ui.toast.actionLabel ? `<button class="link" data-a="toastAct" style="padding:0">${esc(ui.toast.actionLabel)}</button>` : ''}</div>`;
  }
  if (ui.dic) html += dicSheet();
  html += matchHtml();
  html += dialogHtml();
  html += celeHtml();
  root.innerHTML = activeProfile()?.masc && !ui.profiles ? masc(html) : html;

  if (ui.view === 'session') lockOn(); else lockOff();
}

// ---------- Felicitación al guardar una sesión ----------
// Lo que hace falta saber de antes de guardar: última vez de cada ejercicio, mejores marcas y pruebas anteriores
function celebrateBefore(rec) {
  const c = cur();
  const last = {}, best = {};
  for (const e of rec.entries) {
    if (!e.key || !e.sets) continue;
    const h = history(state, e.key);
    last[e.key] = h[h.length - 1] || null;
    const pts = exerciseStats(state, e.key).points;
    best[e.key] = pts.length ? Math.max(...pts.map((x) => x.e1rm)) : null;
  }
  // Días sin entrenar antes de hoy: 7 o más cuenta como vuelta
  const lastDay = state.sessions.map((r) => r.date).filter((d) => d < rec.date).sort().pop();
  const daysOff = lastDay ? Math.round((parseDate(rec.date) - parseDate(lastDay)) / 864e5) - 1 : 0;
  const prevTests = {};
  for (const t of testResults(state)) for (const [k, v] of Object.entries(t)) if (k !== 'date' && typeof v === 'number') prevTests[k] = v;
  return { first: !state.sessions.length, last, best, prevTests, flex: flexP() ? flexToday(state) : null,
    rounds: c.steps.some((x) => x.round) ? Math.max(...c.steps.map((x) => x.rounds || 0)) : 0, back: daysOff >= 7 };
}

const TEST_LABEL = { chair: ['Silla en 30 s', ' veces', 1], plank: ['Plancha', ' s', 1], balR: ['Equilibrio (derecha)', ' s', 1],
  balL: ['Equilibrio (izquierda)', ' s', 1], waist: ['Cintura', ' cm', -1], sprint30: ['Sprint 30 m', ' s', -1], agility: ['5-10-5', ' s', -1] };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const sumReps = (sets, kg) => sets.filter((x) => kg === undefined || (x.kg || 0) === kg).reduce((a, x) => a + (x.reps || 0), 0);

// Qué ha mejorado respecto a la última vez (como mucho 4, lo más importante primero)
function improvements(rec, before) {
  const out = [];
  for (const e of rec.entries) {
    if (!e.key || !e.sets?.length) continue;
    const prev = before.last[e.key];
    const name = EX[e.key]?.name || (e.key === 'dominadas' ? 'Dominadas' : e.key);
    const kg = Math.max(...e.sets.map((x) => x.kg || 0));
    if (!prev) continue;
    const pkg = Math.max(...prev.sets.map((x) => x.kg || 0));
    if (!sal() && kg > 0 && before.best[e.key] !== null) {
      const top = Math.max(...e.sets.filter((x) => x.kg > 0).map((x) => e1rm(x.kg, x.reps, x.rir)));
      if (top > before.best[e.key] * 1.005) { out.push({ score: 4, text: `¡Tu mejor marca en ${name.toLowerCase()}!`, sub: `${kgf(kg)} kg` }); continue; }
    }
    if (kg > pkg) out.push({ score: 3, text: name, sub: `${pkg > 0 ? kgf(pkg) + ' kg' : 'sin peso'} → ${kgf(kg)} kg` });
    else if (kg === pkg && (e.level || 0) === (prev.level || 0) && e.sets.length >= prev.sets.length) {
      const a = sumReps(prev.sets, kg > 0 ? kg : undefined), b = sumReps(e.sets, kg > 0 ? kg : undefined);
      if (b > a) out.push({ score: 2, text: name, sub: `${a} → ${b} repeticiones en total` });
    }
  }
  for (const [k, v] of Object.entries(rec.tests || {})) {
    const lb = TEST_LABEL[k], pv = before.prevTests[k];
    if (!lb || typeof v !== 'number' || pv === undefined || !v) continue;
    if ((v - pv) * lb[2] > 0) out.push({ score: 3.5, text: lb[0], sub: `${k === 'sprint30' || k === 'agility' ? secf(pv) : pv}${lb[1]} → ${k === 'sprint30' || k === 'agility' ? secf(v) : v}${lb[1]}` });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, 4);
}

function celebration(rec, before) {
  const name = activeProfile()?.name || '';
  const imp = improvements(rec, before);
  let sets = 0;
  rec.entries.forEach((e) => { if (e.sets) sets += e.sets.length; else if (e.done) sets += e.done; else if (e.times) sets += e.times.length; });
  const mins = Math.max(1, Math.round((rec.finishedAt - rec.startedAt) / 60000));
  const stats = [[mins, mins === 1 ? 'minuto' : 'minutos'], [rec.entries.filter((e) => e.key || e.type).length, rec.entries.length === 1 ? 'ejercicio' : 'ejercicios'],
    before.rounds ? [before.rounds, 'vueltas'] : [sets, 'series']].filter(([n], k) => !k || n > 0);
  // Cómo va la semana (o el nivel, en el plan de Lourdes)
  let line = '', title, msg;
  const t = today(), ws = weekStart(t), tg = target();
  const wc = state.sessions.filter((x) => x.date >= ws && x.date <= t).length;
  let levelUp = null;
  if (before.flex) {
    const ft = flexToday(state);
    if (ft.level > before.flex.level) levelUp = ft.level;
    line = ft.toNext ? `Te ${ft.toNext === 1 ? 'falta 1 sesión' : `faltan ${ft.toNext} sesiones`} para subir de nivel` : 'Estás en el nivel más alto';
  } else {
    const st = weekStreak(state, t);
    line = `${wc} de ${tg} esta semana${st >= 2 ? ` · ${st} semanas seguidas` : ''}`;
  }
  const S = sal();
  if (before.first) { title = `¡Primera sesión hecha, ${name}!`; msg = 'Lo más difícil era empezar, y ya lo has hecho.'; }
  else if (levelUp) {
    const a = LV_FLEX[levelUp - 2], b = LV_FLEX[levelUp - 1];
    title = `¡Subes de nivel, ${name}!`; msg = `Desde la próxima sesión, ${b.rounds > a.rounds ? `${b.rounds} vueltas` : 'más repeticiones'}. Se nota lo que has avanzado.`;
  } else if (before.back) { title = `¡Has vuelto, ${name}!`; msg = 'Volver es lo más importante. Poco a poco, todo vuelve.'; }
  else if (!before.flex && wc === tg) { title = '¡Semana completada!'; msg = `Has hecho tus ${tg} sesiones de esta semana.${S ? ' ¡Muy bien!' : ' Así se construye el progreso.'}`; }
  else if (imp.length) {
    title = pick([`¡Bien hecho, ${name}!`, `¡Enhorabuena, ${name}!`, '¡Sesión completada!']);
    msg = pick(S ? ['Hoy lo has hecho mejor que la última vez.', 'Se nota todo lo que has trabajado.', 'Cada día un poco mejor. ¡Así se hace!']
      : ['Hoy has sido más fuerte que la última vez.', 'Se nota el trabajo de estas semanas.', 'Progreso real: sigue así.']);
  } else {
    title = pick([`¡Bien hecho, ${name}!`, '¡Sesión completada!', `¡Otra más, ${name}!`]);
    msg = pick(S ? ['No todos los días se mejora; lo importante es hacerlo.', 'La constancia es lo que da resultados.', 'Hoy has cuidado de tu cuerpo. ¡Muy bien!']
      : ['No todos los días se sube; lo que cuenta es venir.', 'La constancia es lo que da resultados.', 'Trabajo hecho. Ahora, a recuperar.']);
  }
  return { title, msg, stats, line, imp, fresh: true };
}

function celeHtml() {
  const c = ui.cele;
  if (!c || ui.profiles) return '';
  const anim = c.fresh ? ' anim' : ''; c.fresh = false; // la animación de entrada, solo la primera vez
  return `<div class="overlay center cele-ov${anim}"><div class="dialog cele${anim}">
    <div class="cele-ic">${ic('check')}</div>
    <div style="text-align:center"><div class="h2" style="font-size:22px">${esc(c.title)}</div><div class="muted" style="margin-top:6px;font-size:15px">${esc(c.msg)}</div></div>
    <div class="cele-stats" style="grid-template-columns:repeat(${c.stats.length},1fr)">${c.stats.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
    <div class="muted small" style="text-align:center">${esc(c.line)}</div>
    ${c.imp.length ? `<div><div class="sec" style="margin:0 0 6px">Has mejorado</div><div class="list">${c.imp.map((x) => `<div class="li"><span class="acc" style="flex:none">${ic('rise')}</span>
      <div class="grow"><div>${esc(x.text)}</div><div class="muted small">${esc(x.sub)}</div></div></div>`).join('')}</div></div>` : ''}
    <button class="btn" data-a="celeClose">¡Hecho!</button></div></div>`;
}

// Confeti por toda la pantalla durante unos 2 segundos, con el color del perfil
let confettiRaf = null;
function stopConfetti() { if (confettiRaf) cancelAnimationFrame(confettiRaf); confettiRaf = null; document.getElementById('confetti')?.remove(); }
function confetti() {
  stopConfetti();
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas'); cv.id = 'confetti'; document.body.appendChild(cv);
  const dpr = Math.min(2, window.devicePixelRatio || 1), W = window.innerWidth, H = window.innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  const g = cv.getContext('2d'); if (!g) { cv.remove(); return; }
  g.scale(dpr, dpr);
  const acc = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || DEFAULT_ACCENT;
  const cols = [acc, acc, '#F2C94C', '#5B9BF0', '#6CC27A', '#E879A6', '#FFFFFF'];
  const ps = Array.from({ length: 140 }, () => ({
    x: Math.random() * W, y: -20 - Math.random() * H * 0.6, vx: (Math.random() - 0.5) * 3, vy: 2.5 + Math.random() * 4,
    w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.3, c: pick(cols), sh: Math.random() < 0.3,
  }));
  const t0 = performance.now(), DUR = 2300;
  const frame = (now) => {
    const el = now - t0;
    g.clearRect(0, 0, W, H);
    g.globalAlpha = el > DUR - 500 ? Math.max(0, (DUR - el) / 500) : 1;
    for (const p of ps) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.r += p.vr; p.vx *= 0.995;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
      if (p.sh) { g.beginPath(); g.arc(0, 0, p.w / 2, 0, 6.3); g.fill(); } else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r)));
      g.restore();
    }
    if (el < DUR) confettiRaf = requestAnimationFrame(frame); else stopConfetti();
  };
  confettiRaf = requestAnimationFrame(frame);
}

// ---------- Acciones ----------
function itemFrom(d) {
  return { key: d.key, code: d.code, week: Number(d.week), date: d.date, short: d.short === '1', re: d.re === '1', rw: Number(d.rw || 0), tests: d.tests === '1',
    level: Number(d.level || 0) || undefined, back: d.back === '1', express: d.express === '1' };
}
// Atributos de un botón que abre o empieza una sesión
function itemAttrs(it) {
  return `data-key="${it.key}" data-code="${it.code}" data-week="${it.week}" data-date="${it.date}" data-short="${it.short ? 1 : 0}" data-re="${it.re ? 1 : 0}" data-rw="${it.rw || 0}" data-tests="${it.tests ? 1 : 0}" data-level="${it.level || 0}" data-back="${it.back ? 1 : 0}" data-express="${it.express ? 1 : 0}"`;
}

function askExit() {
  dialog({ title: '¿Salir de la sesión?', text: 'Tu progreso se guarda y puedes continuar desde Hoy.', okLabel: 'Salir', cancelLabel: 'Seguir entrenando',
    onOk: () => { ui.view = null; ui.tab = 'hoy'; } });
}

const A = {
  tab: (d) => { ui.tab = d.v; ui.view = null; ui.sub = null; ui.preview = null; render(); window.scrollTo(0, 0); },
  start: (d) => startSession(itemFrom(d)),
  preview: (d) => { ui.preview = itemFrom(d); ui.view = 'preview'; pushNav(); render(); window.scrollTo(0, 0); },
  back: () => { ui.view = null; ui.preview = null; render(); },
  resume: () => { ui.view = 'session'; pushNav(); render(); },
  week: (d) => { const w = Number(d.w); ui.openWeek = ui.openWeek === w ? -99 : w; render(); },

  exit: () => askExit(),
  list: () => { ui.showList = true; render(); },
  closeList: (d, el, e) => { if (e.target.closest('[data-stop]') && !el.matches('button')) return; ui.showList = false; render(); },
  goto: (d) => goStep(Number(d.k)),
  next: () => goStep(cur().step + 1),
  prev: () => goStep(cur().step - 1),
  finish: () => { const c = cur(); logOf(c.step).visited = true; ui.view = 'summary'; commit(); window.scrollTo(0, 0); },
  discard: () => dialog({ title: '¿Descartar la sesión?', text: 'Se borra lo que has apuntado en esta sesión. No se puede deshacer.', okLabel: 'Descartar', danger: true,
    onOk: () => { state.current = null; ui.view = null; ui.showList = false; ui.tab = 'hoy'; } }),
  backToSession: () => { ui.view = 'session'; render(); },
  saveSession: () => {
    const rec = buildRecord();
    const before = celebrateBefore(rec);
    state.sessions.push(rec);
    ui.cele = celebration(rec, before);
    state.current = null; ui.view = null; ui.tab = 'hoy';
    commit(); window.scrollTo(0, 0);
    confetti(); buzz([80, 60, 80]);
  },
  celeClose: () => { ui.cele = null; stopConfetti(); render(); },

  how: (d) => { ui.how[d.k] = !ui.how[d.k]; render(); },
  techToggle: () => { state.settings.techOpen = state.settings.techOpen === false; commit(); },
  ck: (d) => {
    const lg = logOf(Number(d.i)); const k = Number(d.k);
    if (lg.checked.includes(k)) { lg.checked = lg.checked.filter((x) => x !== k); if (lg.sides) delete lg.sides[k]; } else lg.checked = [...lg.checked, k];
    commit();
  },
  ctStart: (d) => {
    const c = cur(), i = Number(d.i), k = Number(d.k), t = itemTime(c.steps[i].items[k]), lg = logOf(i);
    if (!t) return;
    if (lg.checked.includes(k) || (lg.sides?.[k] || 0) >= t.sides) { lg.checked = lg.checked.filter((x) => x !== k); lg.sides = { ...lg.sides, [k]: 0 }; }
    c.ct = { i, k, sec: t.sec, endsAt: Date.now() + t.sec * 1000 };
    buzz(60); commit();
  },
  ctStop: () => { cur().ct = null; commit(); },

  stp: (d) => {
    const i = Number(d.i), lg = logOf(i), s = cur().steps[i];
    const dr = { ...draftFor(i) };
    const step = d.f === 'kg' ? incrementFor(state, s.key) : 1;
    let v = (dr[d.f] ?? (d.f === 'rir' ? s.rir ?? 2 : 0)) + Number(d.d) * step;
    v = Math.max(0, Math.round(v * 100) / 100);
    if (d.f === 'rir') v = Math.min(6, v);
    dr[d.f] = v; lg.draft = dr; commit();
  },
  editSet: (d) => { const i = Number(d.i), k = Number(d.k), lg = logOf(i); ui.editSet = k; lg.draft = { ...lg.sets[k] }; commit(); },
  delSet: (d) => { const lg = logOf(Number(d.i)); lg.sets.splice(Number(d.k), 1); lg.draft = null; ui.editSet = null; commit(); },
  logSet: (d) => {
    const i = Number(d.i), lg = logOf(i), s = cur().steps[i];
    const dr = { ...draftFor(i) };
    if (!(dr.reps > 0) && s.type !== 'dominadas') { toast('Pon las repeticiones'); return; }
    if (s.type === 'strength' && !(dr.kg > 0) && !EX[s.key]?.optKg) { toast('Pon el peso que has usado'); return; }
    if (sal() && s.type === 'strength' && s.rir !== null && s.rir !== undefined && (dr.rir === null || dr.rir === undefined)) { toast('Elige cuántas más podrías haber hecho'); return; }
    if (ui.editSet !== null) { lg.sets[ui.editSet] = dr; ui.editSet = null; lg.draft = null; commit(); return; }
    lg.sets.push(dr); lg.draft = null;
    startRest(s.rest, `Descanso · ${s.restText}`);
    commit();
  },
  swap: (d) => {
    const i = Number(d.i);
    state.settings.useFemoral = !state.settings.useFemoral;
    const c = cur();
    const def = sessionFor(state, c.item || { key: c.key, code: c.code, week: c.week, date: c.date });
    if (def.steps.length === c.steps.length) { c.steps[i] = prepSteps([def.steps[i]])[0]; delete c.logs[i]; }
    commit(); toast(`Cambiado a ${stepName(c.steps[i]).toLowerCase()}`);
  },

  restAdd: (d) => { const r = cur().rest; if (r) { r.endsAt = Math.max(Date.now(), r.endsAt) + Number(d.d) * 1000; delete mem.restBuzzed[r.endsAt]; render(); save(state); } },
  restSkip: () => { cur().rest = null; commit(); },

  pwDone: (d) => { const i = Number(d.i), lg = logOf(i), s = cur().steps[i]; lg.done = (lg.done || 0) + 1; if (lg.done < s.sets) startRest(s.rest, `Descanso · ${s.rest} s`); commit(); },
  pwUndo: (d) => { const lg = logOf(Number(d.i)); lg.done = Math.max(0, (lg.done || 0) - 1); commit(); },

  holdStart: (d) => { const i = Number(d.i), s = cur().steps[i]; cur().rest = null; cur().hold = { step: i, endsAt: Date.now() + s.sec * 1000 }; buzz(120); commit(); },
  holdCancel: () => { cur().hold = null; commit(); },
  holdMark: (d) => finishHold(Number(d.i)),
  holdUndo: (d) => { const lg = logOf(Number(d.i)); lg.done = Math.max(0, (lg.done || 0) - 1); commit(); },

  swStart: (d) => { const c = cur(); c.rest = null; c.sw = { step: Number(d.i), startedAt: Date.now() }; commit(); },
  swStop: (d) => stopSprint(Number(d.i)),
  swSkip: (d) => recordSprint(Number(d.i), 0),
  swUndo: (d) => { const lg = logOf(Number(d.i)); lg.times.pop(); cur().rest = null; commit(); },

  rpe: (d) => {
    const lg = logOf(Number(d.i)), v = Number(d.v);
    if (d.r !== undefined) { lg.rpe = lg.rpe || []; lg.rpe[Number(d.r)] = v; } else lg.rpe = v;
    commit();
  },
  gtStart: (d) => { const c = cur(); c.rest = null; c.gt = { step: Number(d.i), startedAt: Date.now(), paused: 0, pausedAt: null }; mem.gtIdx = 0; buzz([250, 100, 250]); commit(); },
  gtPause: () => { const g = cur().gt; if (g && !g.pausedAt) g.pausedAt = Date.now(); commit(); },
  gtResume: () => { const g = cur().gt; if (g && g.pausedAt) { g.paused += Date.now() - g.pausedAt; g.pausedAt = null; } commit(); },
  gtStop: (d) => dialog({ title: '¿Terminar ahora?', text: 'Se marcará este bloque como hecho.', okLabel: 'Terminar', onOk: () => finishGuided(Number(d.i)) }),
  gtMark: (d) => finishGuided(Number(d.i)),

  dlgOk: () => { const d = ui.dialog; ui.dialog = null; d?.onOk?.(); commit(); },
  dlgCancel: () => { ui.dialog = null; render(); },
  toastAct: () => { const t = ui.toast; ui.toast = null; t?.onAction?.(); render(); },

  express: (d) => {
    state.settings.express = d.v === '1';
    if (ui.preview) ui.preview = flexToday(state).item;
    commit();
  },
  place: (d) => {
    if (d.k === 'run') state.settings.placeRun = d.v; else state.settings.placeStrength = d.v;
    commit();
  },
  pw: (d) => {
    const cur0 = sal() ? sFlow(state).pw : planWeek(state);
    if (cur0 + Number(d.d) < 0) return;
    state.flow.week += Number(d.d); commit();
  },
  cal: (d) => { ui.calMonth = Math.min(0, ui.calMonth + Number(d.d)); render(); },
  matchOpen: () => { ui.match = { sport: 'futbol', day: 'hoy', minutes: 90 }; pushNav(); render(); },
  matchSet: (d) => {
    ui.match[d.f] = d.v;
    if (d.f === 'sport') ui.match.minutes = d.v === 'futbol' ? 90 : 60;
    render();
  },
  matchMin: (d) => { ui.match.minutes = Math.max(15, Math.min(240, (ui.match.minutes || 0) + Number(d.d))); render(); },
  matchCancel: () => { ui.match = null; render(); },
  matchSave: () => {
    const m = ui.match;
    const date = m.day === 'ayer' ? shiftDate(today(), -1) : today();
    state.matches.push({ date, sport: m.sport, minutes: m.minutes });
    ui.match = null; commit(); toast('Partido apuntado');
  },
  matchDel: (d) => {
    const k = Number(d.k), m = state.matches[k];
    if (!m) return;
    state.matches.splice(k, 1); commit();
    toast('Partido borrado', 'Deshacer', () => { state.matches.push(m); save(state); });
  },
  exam: () => {
    if (!state.exam.active) {
      const info = weekInfo(Math.max(0, planWeek(state)));
      dialog({ title: 'Activar modo exámenes', text: `El plan se queda en pausa en: ${phaseLine(info)}. Tendrás 2 sesiones cortas por semana y una tercera opcional.`,
        okLabel: 'Activar', onOk: () => { setExamMode(state, true); } });
    } else {
      dialog({ title: 'Desactivar modo exámenes', text: 'Vuelves al plan donde lo dejaste. Si han pasado más de 3 semanas, retrocedes una semana para readaptarte.',
        okLabel: 'Desactivar', onOk: () => { const long = setExamMode(state, false); setTimeout(() => toast(long ? 'Vuelves una semana atrás para readaptarte' : 'De vuelta al plan'), 50); } });
    }
  },
  theme: (d) => { state.settings.theme = d.v; commit(); },
  accent: (d) => { state.settings.accent = d.v; commit(); },
  colorsReset: () => { state.settings.theme = DEFAULT_THEME; state.settings.accent = DEFAULT_ACCENT; commit(); toast('Colores de siempre'); },
  wake: () => { state.settings.wakeLock = !state.settings.wakeLock; commit(); },
  vib: () => { state.settings.vibrate = !state.settings.vibrate; if (state.settings.vibrate) buzz(200); commit(); },
  femoral: () => { state.settings.useFemoral = !state.settings.useFemoral; commit(); },
  sub: (d) => { ui.sub = d.v; pushNav(); render(); window.scrollTo(0, 0); },
  subBack: () => { ui.sub = null; render(); },
  inc: (d) => {
    const k = d.k, curv = incrementFor(state, k);
    let idx = INC_OPTS.indexOf(curv); if (idx < 0) idx = 3;
    idx = Math.min(INC_OPTS.length - 1, Math.max(0, idx + Number(d.d)));
    state.settings.increments = { ...state.settings.increments, [k]: INC_OPTS[idx] }; commit();
  },
  profOpen: () => { ui.profiles = true; pushNav(); render(); window.scrollTo(0, 0); },
  profClose: () => { ui.profiles = false; render(); },
  profPick: (d) => { const p = PROFILES.find((x) => x.id === d.id); if (p) openProfile(p); },
  margin: (d) => { const i = Number(d.i), lg = logOf(i); lg.draft = { ...draftFor(i), rir: Number(d.v) }; commit(); },
  hurt: (d) => {
    const i = Number(d.i);
    dialog({ title: '¿Te molesta algo?', text: 'Si notas un dolor raro, que no es el cansancio normal del músculo, deja este ejercicio por hoy. Lo apuntamos en las notas y pasas al siguiente.',
      okLabel: 'Saltar este ejercicio', cancelLabel: 'Seguir con él',
      onOk: () => {
        const c = cur(), name = stepName(c.steps[i]);
        c.note = (c.note ? c.note + '\n' : '') + `Molestia en: ${name}`;
        logOf(i).hurt = true; c.rest = null; c.hold = null;
        if (i < c.steps.length - 1) goStep(i + 1);
        setTimeout(() => toast('Apuntado en las notas'), 50);
      } });
  },
  introOk: () => { state.settings.introSeen = true; ui.intro = false; commit(); window.scrollTo(0, 0); },
  introAgain: () => { ui.intro = true; pushNav(); render(); window.scrollTo(0, 0); },
  dicOpen: () => { ui.dic = true; pushNav(); render(); },
  dicClose: (d, el, e) => { if (e.target.closest('[data-stop]') && !el.matches('button')) return; ui.dic = false; render(); },
  walkDone: () => { const t = today(); if (!state.walks.some((x) => x.date === t)) state.walks.push({ date: t }); commit(); toast('Paseo apuntado'); },
  walkUndo: () => { const t = today(); state.walks = state.walks.filter((x) => x.date !== t); commit(); },
  mStart: (d) => { const i = Number(d.i), s = cur().steps[i]; cur().rest = null; cur().mt = { step: i, field: d.f, startedAt: Date.now() }; buzz(120); commit(); },
  mCancel: () => { cur().mt = null; commit(); },
  mStop: () => stopMeasure(),
  mStp: (d) => {
    const lg = logOf(Number(d.i)), f = cur().steps[Number(d.i)].fields.find((x) => x.k === d.f);
    const v = lg.values?.[d.f] ?? (f?.start ? f.start - Number(d.d) : 0);
    lg.values = { ...lg.values, [d.f]: Math.max(0, v + Number(d.d)) }; commit();
  },
  mSave: (d) => {
    const i = Number(d.i), lg = logOf(i), s = cur().steps[i];
    if (!s.fields.some((f) => lg.values?.[f.k] > 0)) { toast('Apunta tu resultado'); return; }
    lg.done = true; commit();
  },
  mRedo: (d) => { logOf(Number(d.i)).done = false; commit(); },
  export: () => doExport(true),
  download: () => doExport(false),
  import: () => document.getElementById('imp')?.click(),
};

function recordSprint(i, t) {
  const c = cur(), s = c.steps[i], lg = logOf(i);
  lg.times.push(t);
  const total = totalOf(s), n = lg.times.length;
  if (n < total) {
    const endSeries = n % s.reps === 0;
    if (endSeries && s.seriesRest) startRest(s.seriesRest, 'Descanso entre series');
    else startRest(s.recovery, 'Recuperación');
  } else c.rest = null;
  commit();
}

// Termina el cronómetro de un estiramiento o del calentamiento
function finishItemTimer(live) {
  const c = cur(), { i, k } = c.ct, lg = logOf(i), t = itemTime(c.steps[i].items[k]);
  c.ct = null;
  const done = (lg.sides?.[k] || 0) + 1;
  lg.sides = { ...lg.sides, [k]: done };
  if (done >= (t?.sides || 1) && !lg.checked.includes(k)) lg.checked = [...lg.checked, k];
  if (live) { buzz([400, 150, 400]); toast(done < (t?.sides || 1) ? 'Ahora, el otro lado: cambia y pulsa ▷' : '¡Hecho!'); }
  commit();
}

function finishHold(i) {
  const c = cur();
  const idx = i ?? c.hold?.step;
  if (idx === undefined || idx === null) return;
  const s = c.steps[idx], lg = logOf(idx);
  lg.done = (lg.done || 0) + 1;
  c.hold = null;
  buzz([400, 150, 400]);
  const total = totalOf(s);
  if ((lg.done < total || s.round) && !(s.side && lg.done % 2 === 1)) startRest(s.rest, `Descanso · ${s.rest} s`);
  commit();
}

function finishGuided(i) {
  const c = cur(), lg = logOf(i);
  lg.done = true;
  if (c.gt && c.gt.step === i) c.gt = null;
  buzz([600, 200, 600]);
  commit();
}

async function doExport(share) {
  const f = exportFile(state, activeProfile()?.name || '');
  try {
    if (share && navigator.canShare && navigator.canShare({ files: [f] })) {
      await navigator.share({ files: [f], title: 'Copia de Entreno' });
    } else {
      const url = URL.createObjectURL(f);
      const a = document.createElement('a'); a.href = url; a.download = f.name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
    state.lastExport = Date.now(); commit(); toast('Copia exportada');
  } catch (e) {
    if (e.name !== 'AbortError') toast('No se pudo exportar la copia');
  }
}

// ---------- Eventos ----------
// Parar el cronómetro al primer contacto con la pantalla (sin esperar a soltar el dedo)
document.addEventListener('pointerdown', (e) => {
  const ov = e.target.closest('[data-swov]');
  if (!ov) return;
  e.preventDefault();
  mem.blockClickUntil = Date.now() + 700; // evita que ese mismo toque pulse el botón de debajo
  stopSprint(Number(ov.dataset.i));
});

document.addEventListener('click', (e) => {
  if (Date.now() < (mem.blockClickUntil || 0)) { e.preventDefault(); e.stopPropagation(); return; }
  const el = e.target.closest('[data-a]');
  if (!el) return;
  const fn = A[el.dataset.a];
  if (fn) fn(el.dataset, el, e);
});

document.addEventListener('change', (e) => {
  const el = e.target;
  const f = el.dataset?.input;
  if (!f) {
    if (el.id === 'imp' && el.files?.[0]) {
      el.files[0].text().then((txt) => {
        try {
          const next = parseImport(txt);
          const who = activeProfile()?.name;
          dialog({ title: 'Importar copia', text: `Se sustituirán los datos actuales${who ? ` del perfil de ${who}` : ''} por los de la copia (${next.sessions.length} sesiones).`, okLabel: 'Importar', danger: true,
            onOk: () => { state = next; setTimeout(() => toast('Copia importada'), 50); } });
        } catch (err) { toast(err.message || 'Archivo no válido'); }
      });
    }
    return;
  }
  if (f === 'draft') {
    const i = Number(el.dataset.i), lg = logOf(i);
    const dr = { ...draftFor(i) };
    dr[el.dataset.f] = el.value === '' && el.dataset.f === 'rir' ? null : num(el.value);
    lg.draft = dr; commit();
  } else if (f === 'note') { cur().note = el.value; save(state); }
  else if (f === 'progressKey') { ui.progressKey = el.value; render(); }
  else if (f === 'measure') { const lg = logOf(Number(el.dataset.i)); lg.values = { ...lg.values, [el.dataset.f]: Math.max(0, Math.round(num(el.value))) }; commit(); }
  else if (f === 'hue' || f === 'tone' || f === 'pick') { liveColor(el); commit(); }
  else if (f === 'matchMin' && ui.match) { ui.match.minutes = Math.max(15, Math.min(240, Math.round(num(el.value)) || 90)); render(); }
});

document.addEventListener('input', (e) => {
  const f = e.target.dataset?.input;
  if (f === 'hue' || f === 'tone' || f === 'pick') liveColor(e.target);
  if (f === 'note' && state.current) { state.current.note = e.target.value; save(state); }
});
document.addEventListener('focusin', (e) => { if (e.target.matches?.('.stp input')) setTimeout(() => e.target.select(), 0); });

// ---------- Temporizadores ----------
// Para el cronómetro de una prueba y apunta los segundos
function stopMeasure() {
  const c = cur();
  if (!c?.mt) return;
  const s = c.steps[c.mt.step], lg = logOf(c.mt.step);
  const sec = Math.floor((Date.now() - c.mt.startedAt) / 1000);
  if (s.timer === 'up') lg.values = { ...lg.values, [c.mt.field]: Math.min(s.max || 9999, sec) };
  c.mt = null; buzz([300, 100, 300]); commit();
}

function tick() {
  const c = state.current;
  if (!c) return;
  const now = Date.now();
  if (c.mt) {
    const s = c.steps[c.mt.step], el = (now - c.mt.startedAt) / 1000;
    const span = $('[data-mt]');
    if (s.timer === 'down') {
      if (span) span.textContent = Math.max(0, Math.ceil(s.sec - el));
      if (el >= s.sec) { c.mt = null; buzz([400, 150, 400]); commit(); toast('¡Tiempo! Apunta cuántas veces te has levantado'); }
    } else {
      if (span) span.textContent = Math.floor(el);
      if (s.max && el >= s.max) stopMeasure();
    }
  }
  if (c.rest) {
    const rem = (c.rest.endsAt - now) / 1000;
    const el = $('[data-rest]'); if (el) el.textContent = clock(rem);
    if (rem <= 0 && !mem.restBuzzed[c.rest.endsAt]) {
      mem.restBuzzed[c.rest.endsAt] = 1;
      if (rem > -3) buzz([400, 150, 400]);
      const l = $('[data-rest-label]'); if (l) l.textContent = 'Descanso terminado';
    }
  }
  if (c.ct) {
    const rem = (c.ct.endsAt - now) / 1000;
    const el = $('[data-ct]'); if (el) el.textContent = clock(Math.max(0, rem));
    const bar = $('[data-ctbar]'); if (bar) bar.style.width = (100 * Math.min(1, 1 - rem / c.ct.sec)).toFixed(1) + '%';
    if (rem <= 0) finishItemTimer(rem > -3);
  }
  if (c.sw) { document.querySelectorAll('[data-sw]').forEach((el) => { el.textContent = secf((now - c.sw.startedAt) / 1000); }); }
  if (c.hold) {
    const rem = (c.hold.endsAt - now) / 1000;
    const el = $('[data-hold]'); if (el) el.textContent = Math.max(0, Math.ceil(rem));
    if (rem <= 0) finishHold();
  }
  if (c.gt && !c.gt.pausedAt) {
    const st = guidedState(c.gt.step);
    if (st.idx >= st.phases.length) { finishGuided(c.gt.step); return; }
    if (mem.gtIdx !== st.idx) {
      const fresh = mem.gtIdx !== null;
      mem.gtIdx = st.idx;
      if (fresh) buzz(st.phases[st.idx].kind === 'work' ? [250, 100, 250] : [600]);
      if (ui.view === 'session') render();
      return;
    }
    const p = st.phases[st.idx], nx = st.phases[st.idx + 1];
    const secLeft = Math.ceil(st.rem);
    if (p.kind === 'rest' && nx?.kind === 'work' && secLeft <= 3 && secLeft > 0) {
      const k = `${st.idx}-${secLeft}`;
      if (!mem.gtBeep[k]) { mem.gtBeep[k] = 1; buzz(90); }
    }
    const t = $('[data-gt-time]'); if (t) t.textContent = clock(st.rem);
    const b = $('[data-gt-bar]'); if (b) b.style.width = Math.min(100, (st.el / st.total) * 100) + '%';
  }
}
setInterval(tick, 250);

// ---------- Pantalla encendida ----------
let wl = null, wlPending = false;
async function lockOn() {
  if (!state.settings.wakeLock || !('wakeLock' in navigator) || wl || wlPending || document.visibilityState !== 'visible') return;
  wlPending = true;
  try { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } catch (e) { /* sin permiso */ }
  wlPending = false;
}
function lockOff() { if (wl) { wl.release().catch(() => {}); wl = null; } }
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') { if (ui.view === 'session') lockOn(); render(); }
});

// ---------- Botón atrás de Android ----------
function pushNav() { try { history.pushState({ n: Date.now() }, ''); } catch (e) { /* nada */ } }
window.addEventListener('popstate', () => {
  if (ui.dialog) { ui.dialog = null; render(); pushNav(); return; }
  if (ui.dic) { ui.dic = false; render(); return; }
  if (ui.intro) { ui.intro = false; render(); return; }
  if (ui.profiles && activeProfile()) { ui.profiles = false; render(); return; }
  if (ui.match) { ui.match = null; render(); return; }
  if (ui.showList) { ui.showList = false; render(); pushNav(); return; }
  if (ui.view === 'session') { askExit(); pushNav(); return; }
  if (ui.view === 'summary') { ui.view = 'session'; render(); pushNav(); return; }
  if (ui.view === 'preview') { ui.view = null; ui.preview = null; render(); return; }
  if (ui.sub) { ui.sub = null; render(); }
});

// ---------- Service worker (modo sin conexión) ----------
// En el PC (localhost) solo se activa con ?sw=1, para que los cambios se vean al momento
const swOn = location.hostname !== 'localhost' || new URLSearchParams(location.search).has('sw');
if ('serviceWorker' in navigator && location.protocol !== 'file:' && swOn) {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw?.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          toast('Hay una versión nueva', 'Actualizar', () => nw.postMessage('skipWaiting'));
        }
      });
    });
  }).catch(() => {});
  // Recarga solo al actualizar (no la primera vez que se instala)
  const hadController = !!navigator.serviceWorker.controller;
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (refreshing || !hadController) return; refreshing = true; location.reload(); });
}

// ---------- Arranque ----------
if (activeProfile() && state.current && state.current.date === today()) { ui.view = 'session'; pushNav(); }
render();

// Para probar desde la consola del navegador
window.__entreno = { get state() { return state; }, set state(v) { state = v; save(state); render(); }, render, get profile() { return activeProfile(); } };
