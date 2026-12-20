// Calendario, progresión de pesos y estadísticas.
import { EX, EQUIP, weekInfo, isTestWeek, buildSession, buildExam, buildShort, buildReturn, reengage, adaptPlace, isRun } from './plan.js';
import { isSaludCode, buildSalud, adaptSalud } from './salud.js';

// ---------- Fechas (siempre en hora local, formato YYYY-MM-DD) ----------
export const DAY_MS = 86400000;
export function parseDate(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
export function fmtDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function today() { return fmtDate(new Date()); }
export function mondayOf(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
export function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
export function weeksBetween(a, b) { return Math.round((mondayOf(b) - mondayOf(a)) / (7 * DAY_MS)); }
export function dayDiff(a, b) { return Math.round((parseDate(b) - parseDate(a)) / DAY_MS); }

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const WDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export function niceDate(s, withDay = true) {
  const d = parseDate(s);
  const base = `${d.getDate()} ${MONTHS[d.getMonth()]}`;
  return withDay ? `${WDAYS[d.getDay()][0].toUpperCase()}${WDAYS[d.getDay()].slice(1)}, ${base}` : base;
}

// ---------- Registro de entrenamientos ----------
// No hay días fijos: la app mira qué has entrenado de verdad. Un día sin sesión guardada es un día sin entrenar.
export const TARGET = 4; // sesiones objetivo por semana (la 5.ª, pista aeróbica, es opcional)
const NORMAL = ['L', 'X', 'J', 'S'];
const SHORT = ['A', 'J', 'B'];
const HARD = new Set(['L', 'J', 'T', 'S', 'A', 'B']); // piernas o sprints: al día siguiente, nada de piernas ni pista
export const isPlanRec = (s) => !s.exam && !String(s.code || '').startsWith('E');
export const weekStart = (dateStr) => fmtDate(mondayOf(parseDate(dateStr)));
export const shiftDate = (dateStr, n) => fmtDate(addDays(parseDate(dateStr), n));
const daysOff = (a, b) => dayDiff(a, b) - 1; // días sin entrenar entre dos entrenos

// Días con algún entrenamiento guardado (plan o exámenes; los partidos no cuentan)
export function trainingDates(state) {
  return [...new Set(state.sessions.map((s) => s.date))].sort();
}
const byDate = (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (a.finishedAt || 0) - (b.finishedAt || 0));
const planRecs = (state) => state.sessions.filter(isPlanRec).sort(byDate);

function cycleStart(w) { return w <= 12 ? 1 : 13 + Math.floor((w - 13) / 10) * 10; }
function returnTarget(w) { return w <= 12 ? 3 : cycleStart(w); }

// Posición en el plan, recalculada desde el historial.
// · El plan avanza una semana por cada semana real (lunes a domingo) con 2 o más sesiones.
// · La semana de tests no termina hasta que haces los tests.
// · 14-27 días sin entrenar: una semana atrás. 28 o más: 2 semanas de vuelta y luego al inicio de la fase base.
// Si hoy aún no has entrenado, se calcula como si fueras a entrenar hoy.
export function flow(state, t = today()) {
  const f = state.flow || { since: weekStart(t), week: 0 };
  let pw = f.week, retLeft = 0, retTarget = 0, tDone = false, realT = false, owed = false, weekCount = 0;
  const all = trainingDates(state);
  const perDay = {};
  for (const s of state.sessions) if (isPlanRec(s)) (perDay[s.date] = perDay[s.date] || []).push(s);
  let prev = [...all].reverse().find((d) => d < f.since) || null;
  const trainedToday = all.includes(t);
  for (let d = f.since; d <= t; d = shiftDate(d, 1)) {
    const real = all.includes(d);
    if (real || d === t) {
      if (prev && (real || !trainedToday)) {
        const off = daysOff(prev, d);
        if (off >= 28) {
          if (retLeft) retLeft = 2;
          else if (pw <= 2) pw = Math.min(pw, 1);
          else { retLeft = 2; retTarget = returnTarget(pw); tDone = false; }
        } else if (off >= 14) {
          if (retLeft) retLeft = 2;
          else { const np = Math.max(Math.min(pw, cycleStart(pw)), pw - 1); if (np !== pw) { pw = np; tDone = false; } }
        }
      }
      if (real) prev = d;
    }
    const recs = d <= t ? perDay[d] || [] : [];
    weekCount += recs.length;
    if (recs.some((r) => r.code === 'T')) { tDone = true; realT = true; owed = false; }
    // Pista en la calle en semana de tests: los tests se aplazan hasta volver a la pista, sin frenar el plan
    if (isTestWeek(pw) && recs.some((r) => r.code === 'J' && r.place === 'street')) tDone = true;
    if (d < t && parseDate(d).getDay() === 0) { // fin de semana real
      if (weekCount >= 2) {
        if (retLeft) { retLeft -= 1; if (!retLeft) { pw = retTarget; tDone = false; } }
        else if (!(isTestWeek(pw) && !tDone)) { if (isTestWeek(pw) && !realT) owed = true; pw += 1; tDone = false; realT = false; }
      }
      weekCount = 0;
    }
  }
  return { pw: Math.max(0, pw), rw: retLeft ? 3 - retLeft : 0, retTarget, tDone, owed };
}

export function planWeek(state, dateStr = today()) { return flow(state, dateStr).pw; }

export function sessionOpts(state) { return { useFemoral: !!state.settings.useFemoral }; }

// Sitio elegido para una sesión: el guardado en la sesión o, si no, el último elegido en la app
export function placeFor(state, item) {
  if (item.place) return item.place;
  if (/^[PN][AB]$/.test(item.code)) return 'db'; // Papá (solo mancuernas) y Lourdes (su circuito ya es sin material): sin cambios
  if (isSaludCode(item.code)) return state.settings.placeStrength || 'db';
  return isRun(item.code) ? state.settings.placeRun || 'track' : state.settings.placeStrength || 'gym';
}

// item: {key, code, week, date, short, re, rw, place}
export function sessionFor(state, item) {
  const o = sessionOpts(state);
  const place = placeFor(state, item);
  // Plan salud (perfil de Mari)
  if (isSaludCode(item.code)) {
    let m = buildSalud(item);
    if (item.re) m = reengage(m);
    return adaptSalud(m, place);
  }
  let s;
  if (item.code.startsWith('E')) s = buildExam(Number(item.code[1]), item.week, o);
  else {
    const code = item.code === 'T' && place === 'street' ? 'J' : item.code; // los tests solo en pista
    if (code === 'A' || code === 'B') s = buildShort(code, item.week, o, item.rw || 0);
    else if (item.rw && code !== 'T') s = buildReturn(item.rw, code, o);
    else s = buildSession(item.week, code, o);
    if (item.re) s = reengage(s);
  }
  return adaptPlace(s, place);
}

export function isDone(state, key) { return state.sessions.some((s) => s.key === key); }

// Clave de semana real para el modo exámenes
export function examKey(n, dateStr = today()) { return `E${n}-${fmtDate(mondayOf(parseDate(dateStr)))}`; }

export function setExamMode(state, on) {
  const t = today();
  if (on && !state.exam.active) {
    state.exam = { active: true, since: t, frozenWeek: planWeek(state, t) };
  } else if (!on && state.exam.active) {
    const long = dayDiff(state.exam.since, t) > 21;
    if (long && state.flow) state.flow.week -= 1;
    state.exam = { active: false, since: null, frozenWeek: null };
    return long;
  }
  return false;
}

// Semanas seguidas con al menos 2 sesiones (la actual cuenta si ya las tiene)
export function weekStreak(state, t = today()) {
  const counts = {};
  for (const s of state.sessions) { const w = weekStart(s.date); counts[w] = (counts[w] || 0) + 1; }
  let w = weekStart(t), n = 0;
  if ((counts[w] || 0) >= 2) n++;
  for (w = shiftDate(w, -7); (counts[w] || 0) >= 2; w = shiftDate(w, -7)) n++;
  return n;
}

// Días con partido apuntado
export function matchOn(state, dateStr) { return (state.matches || []).filter((m) => m.date === dateStr); }

// ---------- Progresión de pesos ----------
export function incrementFor(state, key) {
  const ov = state.settings.increments?.[key];
  if (ov) return ov;
  if (EX[key]?.inc) return EX[key].inc;
  return EQUIP[EX[key]?.equip]?.inc ?? 2.5;
}
const roundTo = (x, inc) => Math.round(Math.round(x / inc) * inc * 100) / 100;

// Historial de un ejercicio: [{date, sets, target, deload}]
export function history(state, key) {
  const out = [];
  for (const s of state.sessions) {
    for (const e of s.entries || []) {
      if (e.key === key && e.sets && e.sets.length) out.push({ date: s.date, sessionKey: s.key, ...e });
    }
  }
  return out.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

// Mayor tramo sin entrenar desde una fecha hasta hoy (contando hoy como día de entreno)
export function longestGap(state, fromDate, t = today()) {
  if (!fromDate || fromDate >= t) return { days: 0, pct: 0 };
  let prev = fromDate, days = 0;
  for (const d of [...trainingDates(state).filter((x) => x > fromDate && x < t), t]) { days = Math.max(days, daysOff(prev, d)); prev = d; }
  return { days, pct: days >= 28 ? 15 : days >= 14 ? 10 : days >= 7 ? 5 : 0 };
}

// Sugerencia de peso para la siguiente sesión.
// target = prescripción de la sesión que se va a hacer ({repMin, repMax, rir, deload})
export function suggest(state, key, target, extraEntry) {
  const ex = EX[key];
  const inc = incrementFor(state, key);
  let hist = history(state, key);
  if (extraEntry) hist = [...hist, extraEntry];
  // Peso opcional (p. ej., peso muerto a una pierna de Mari): si la última vez fue sin peso, sigue sin peso
  if (ex?.optKg) {
    const lastAny = hist.filter((h) => h.sets.some((x) => x.reps > 0)).pop();
    if (!lastAny || !lastAny.sets.some((x) => x.kg > 0)) return { kg: 0, trend: lastAny ? 'eq' : 'new', reason: 'Sin peso', bw: true, last: lastAny };
  }
  const normal = hist.filter((h) => !h.deload && h.sets.some((x) => x.kg > 0));
  const last = normal[normal.length - 1];
  if (!last) {
    const start = state.settings.startWeights?.[key] ?? ex?.start ?? null;
    return { kg: start, trend: 'new', reason: start ? 'Peso de arranque' : 'Elige un peso que te deje el RIR objetivo' };
  }
  const sets = last.sets.filter((x) => x.reps > 0);
  const w = Math.min(...sets.map((x) => x.kg));
  // Primera vez tras un parón: −5 % (7-13 días sin entrenar), −10 % (14-27) o −15 % (28 o más)
  const gap = longestGap(state, hist[hist.length - 1].date);
  if (gap.pct) {
    return { kg: Math.max(inc, roundTo(w * (1 - gap.pct / 100), inc)), trend: 'down', reason: `Vuelves tras ${gap.days} días sin entrenar: −${gap.pct} %`, last };
  }
  if (target?.deload) return { kg: w, trend: 'eq', reason: 'Descarga: mismo peso, más cómodo', last };

  const t = last.target;
  const tr = t.rir;
  const rirOf = (x) => (x.rir === null || x.rir === undefined ? tr : x.rir);
  const allTop = sets.length >= t.sets && sets.every((x) => x.reps >= t.repMax);
  let kg = w, trend = 'eq', reason = 'Intenta 1 repetición más';
  if (tr === null || tr === undefined) {
    if (allTop) { kg = w + inc; trend = 'up'; reason = 'Rango completado'; }
    else if (sets.some((x) => x.reps < t.repMin)) { kg = Math.max(inc, roundTo(w * 0.925, inc)); trend = 'down'; reason = 'No llegaste al mínimo'; }
  } else if (allTop && sets.every((x) => rirOf(x) >= tr + 3)) {
    kg = w + 2 * inc; trend = 'up2'; reason = 'Demasiado fácil';
  } else if (allTop && sets.every((x) => rirOf(x) >= tr)) {
    kg = w + inc; trend = 'up'; reason = 'Rango completado';
  } else if (sets.some((x) => x.reps < t.repMin) || sets.some((x) => rirOf(x) <= tr - 2)) {
    kg = Math.min(w - inc, roundTo(w * 0.925, inc)); kg = Math.max(inc, kg); trend = 'down';
    reason = sets.some((x) => x.reps < t.repMin) ? 'No llegaste al mínimo del rango' : 'Demasiado exigente';
  }
  // Cambio de rango entre fases: ±5 %
  if (target && target.repMax !== undefined && target.repMax !== t.repMax && trend !== 'down') {
    const f = target.repMax < t.repMax ? 1.05 : 0.95;
    kg = roundTo(kg * f, inc);
    reason += target.repMax < t.repMax ? ' · rango más bajo, +5 %' : ' · rango más alto, −5 %';
  }
  return { kg: Math.round(kg * 100) / 100, trend, reason, last };
}

// Flexiones: nivel 0 normal, 1 pies elevados
export function flexLevel(state, extraEntry) {
  let h = history(state, 'flexiones'); if (extraEntry) h = [...h, extraEntry];
  const last = h.filter((e) => !e.deload).pop();
  if (!last) return 0;
  const lv = last.level || 0;
  const top = last.sets.length >= last.target.sets && last.sets.every((x) => x.reps >= last.target.repMax);
  return Math.min(1, lv + (top ? 1 : 0));
}
export const FLEX_LEVELS = ['Flexiones', 'Flexiones con pies elevados en un banco'];

// Dominadas: N dominadas + (5 − N) negativas; desde 6, rango 6-8 sin negativas
export function pullTarget(state, extraEntry) {
  let h = history(state, 'dominadas'); if (extraEntry) h = [...h, extraEntry];
  const last = h.filter((e) => !e.deload).pop();
  if (!last) return 2;
  const n = last.target.pulls;
  const ok = last.sets.length >= last.target.sets && last.sets.every((x) => x.reps >= n);
  return Math.min(8, n + (ok ? 1 : 0));
}
export const negativesFor = (n) => Math.max(0, 5 - n);

// Máximo estimado (Epley con RIR)
export const e1rm = (kg, reps, rir) => kg * (1 + (reps + (rir ?? 0)) / 30);

export function exerciseStats(state, key) {
  const h = history(state, key).filter((e) => e.sets.some((x) => x.kg > 0));
  const points = h.map((e) => {
    const best = Math.max(...e.sets.map((x) => e1rm(x.kg, x.reps, x.rir)));
    return { date: e.date, e1rm: best, entry: e };
  });
  let bestSet = null;
  for (const e of h) for (const x of e.sets) {
    const v = e1rm(x.kg, x.reps, x.rir);
    if (!bestSet || v > bestSet.v) bestSet = { v, ...x, date: e.date };
  }
  return { points, bestSet };
}

// ---------- Tests ----------
export function testResults(state) {
  const out = [];
  for (const s of state.sessions) {
    if (!s.tests) continue;
    out.push({ date: s.date, ...s.tests });
  }
  return out;
}

export function dropPct(times) {
  const t = times.filter((x) => x > 0);
  if (t.length < 2) return null;
  return ((t[t.length - 1] - t[0]) / t[0]) * 100;
}

// ---------- Hoy ----------
// Qué toca hoy según lo que has entrenado: orden de sesiones, semanas cortas, reenganche y descanso.
export function todayPlan(state) {
  const t = today();
  const fl = flow(state, t);
  const w = fl.pw;
  const info = weekInfo(w);
  if (state.exam.active) {
    const items = [1, 2, 3].map((n) => ({ key: examKey(n, t), code: 'E' + n, week: w, date: t, optional: n === 3 }));
    return { mode: 'exam', week: w, info, fl, items };
  }
  const recs = planRecs(state);
  const doneToday = recs.filter((s) => s.date === t);
  const ws = weekStart(t);
  const weekRecs = recs.filter((s) => s.date >= ws && s.date <= t);
  const weekCount = weekRecs.length;
  const lastDay = [...trainingDates(state)].reverse().find((d) => d < t) || null;
  const off = lastDay ? daysOff(lastDay, t) : null;
  const re = !doneToday.length && off !== null && off >= 7 && off < 28 && !fl.rw;

  // Semana corta: jueves o más tarde sin entrenar, sábado o domingo con 1 sesión, o 3 o menos en los últimos 14 días
  const wd = (parseDate(t).getDay() + 6) % 7;
  const last14 = trainingDates(state).filter((d) => d < t && dayDiff(d, t) <= 14).length;
  const short = weekCount < TARGET && (weekRecs.some((s) => s.short) || (wd >= 3 && weekCount === 0) || (wd >= 5 && weekCount <= 1) || last14 <= 3);

  // Orden de sesiones: sigue a la última que hiciste
  const rot = recs.filter((s) => ['L', 'X', 'J', 'S', 'T', 'A', 'B'].includes(s.code));
  const lastRot = rot[rot.length - 1];
  const asJ = (c) => (c === 'T' ? 'J' : c);
  let code;
  if (short) {
    const ls = [...rot].reverse().find((s) => s.short);
    code = ls ? SHORT[(SHORT.indexOf(asJ(ls.code)) + 1) % 3] : 'A';
  } else {
    code = !lastRot || lastRot.short || !NORMAL.includes(asJ(lastRot.code)) ? 'L' : NORMAL[(NORMAL.indexOf(asJ(lastRot.code)) + 1) % 4];
  }
  const testsDue = code === 'J' && ((isTestWeek(w) && !fl.tDone) || fl.owed) && !fl.rw && !re;
  const testsWaiting = testsDue && (state.settings.placeRun || 'track') === 'street';
  if (testsDue && !testsWaiting) code = 'T';
  const mk = (c, extra = {}) => ({ key: `${t}-${c}`, code: c, week: w, date: t, short: short && c !== 'V', re, rw: fl.rw, ...extra });
  const item = mk(code);

  // ¿Descanso?
  const yesterday = shiftDate(t, -1);
  const busy = new Set([...trainingDates(state), ...(state.matches || []).map((m) => m.date)]);
  let streak = 0;
  for (let d = yesterday; busy.has(d); d = shiftDate(d, -1)) streak++;
  const hardY = recs.some((s) => s.date === yesterday && HARD.has(s.code)) ? 'session' : matchOn(state, yesterday).length ? 'match' : null;
  let status = 'train', rest = null;
  if (doneToday.length) status = 'done';
  else if (weekCount >= TARGET) status = 'complete';
  else if (streak >= 3) { status = 'rest'; rest = `Llevas ${streak} días seguidos entrenando: hoy toca descansar.`; }
  else if (hardY && code !== 'X') {
    status = 'rest';
    rest = hardY === 'match' ? 'Ayer jugaste un partido: hoy nada de piernas ni sprints, descansa.' : 'Ayer hiciste piernas o pista y hoy te toca otra sesión con piernas o sprints: mejor descansa.';
  }
  // 5.ª sesión opcional: pista aeróbica, con las 4 hechas y desde la fase base
  const extraOk = weekCount >= TARGET && !fl.rw && (info.cycle > 1 || info.cw >= 3) && !weekRecs.some((s) => s.code === 'V');
  const extra = extraOk ? mk('V', { short: false, re: false }) : null;
  return { mode: 'normal', week: w, info, fl, item, status, rest, extra, weekCount, short, re, off, doneToday, target: TARGET, testsWaiting };
}
