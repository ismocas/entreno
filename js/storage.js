// Guardado local en el móvil (localStorage) y copias de seguridad.
import { today, parseDate, weeksBetween, weekStart } from './engine.js';

const KEY = 'entreno.v1';

export function defaults() {
  return {
    version: 2,
    settings: {
      startDate: '2026-11-26',
      days: 4,
      wakeLock: true,
      vibrate: true,
      useFemoral: false,
      increments: {},
      placeStrength: 'gym', // gym · db (en casa con mancuernas) · home (sin material)
      placeRun: 'track', // track (pista) · street (calle)
    },
    exam: { active: false, since: null, frozenWeek: null },
    frozenWeeks: 0,
    sessions: [],
    matches: [], // partidos: {date, sport: 'futbol' | 'padel', minutes}
    flow: null, // posición en el plan: {since: lunes desde el que se cuenta, week: semana del plan en ese lunes}
    current: null,
    lastExport: null,
  };
}

function merge(base, data) {
  return migrate({ ...base, ...data, settings: { ...base.settings, ...(data.settings || {}) }, exam: { ...base.exam, ...(data.exam || {}) } });
}

// Versión 1 → 2: el plan deja de ir por calendario y pasa a seguir lo que entrenas.
// Se empieza desde la semana en la que te tenía el calendario antiguo (sin retroceder) y no se borra nada.
function migrate(st) {
  if (!Array.isArray(st.matches)) st.matches = [];
  if (!st.flow) {
    const t = today();
    const w = st.exam?.active && st.exam.frozenWeek !== null && st.exam.frozenWeek !== undefined
      ? st.exam.frozenWeek
      : weeksBetween(parseDate(st.settings.startDate), parseDate(t)) - (st.frozenWeeks || 0);
    st.flow = { since: weekStart(t), week: Math.max(0, w) };
  }
  st.version = 2;
  return st;
}

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return merge(defaults(), {});
    return merge(defaults(), JSON.parse(raw));
  } catch (e) {
    console.error('No se pudieron leer los datos', e);
    return merge(defaults(), {});
  }
}

export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.error('No se pudo guardar', e); }
}

export async function askPersist() {
  try { if (navigator.storage?.persist) await navigator.storage.persist(); } catch (e) { /* sin soporte */ }
}

export function exportFile(state) {
  const data = JSON.stringify({ app: 'entreno', exportedAt: new Date().toISOString(), state }, null, 1);
  const name = `entreno-copia-${new Date().toISOString().slice(0, 10)}.json`;
  return new File([data], name, { type: 'application/json' });
}

export function parseImport(text) {
  const obj = JSON.parse(text);
  if (!obj || obj.app !== 'entreno' || !obj.state) throw new Error('El archivo no es una copia de esta app');
  return merge(defaults(), obj.state);
}
