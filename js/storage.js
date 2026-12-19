// Guardado local en el móvil (localStorage) y copias de seguridad.
// Cada perfil guarda sus datos en su propia clave; la lista de perfiles va aparte.
import { today, parseDate, weeksBetween, weekStart } from './engine.js';

const LEGACY = 'entreno.v1'; // datos de antes de los perfiles: pasan a ser el primer perfil, sin moverlos
const INDEX = 'entreno.perfiles';
let KEY = null; // clave del perfil activo (sin perfil elegido no se guarda nada)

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

// ---------- Perfiles ----------
// Lista: {active: id del último perfil usado, list: [{id, key, name, plan}]}
export function loadProfiles() {
  let idx = null;
  try { idx = JSON.parse(localStorage.getItem(INDEX)); } catch (e) { idx = null; }
  if (!idx || !Array.isArray(idx.list)) {
    idx = { active: null, list: [] };
    // Si ya había datos de antes, se convierten en el primer perfil (sin nombre: la app lo pide)
    if (localStorage.getItem(LEGACY)) { idx.list.push({ id: 'p1', key: LEGACY, name: '', plan: 'kleos' }); idx.active = 'p1'; }
    saveProfiles(idx);
  }
  return idx;
}

export function saveProfiles(idx) {
  try { localStorage.setItem(INDEX, JSON.stringify(idx)); } catch (e) { console.error('No se pudo guardar la lista de perfiles', e); }
}

export function addProfile(idx, name, plan = 'kleos') {
  const id = 'p' + Date.now().toString(36);
  const p = { id, key: `entreno.p.${id}`, name, plan };
  // Un perfil nuevo empieza hoy desde la semana 0 del plan
  const st = defaults();
  st.settings.startDate = today();
  try { localStorage.setItem(p.key, JSON.stringify(migrate(st))); } catch (e) { console.error('No se pudo crear el perfil', e); }
  idx.list.push(p);
  saveProfiles(idx);
  return p;
}

export function removeProfile(idx, id) {
  const p = idx.list.find((x) => x.id === id);
  if (!p) return;
  try { localStorage.removeItem(p.key); } catch (e) { /* nada */ }
  idx.list = idx.list.filter((x) => x.id !== id);
  if (idx.active === id) idx.active = null;
  saveProfiles(idx);
}

// Cambia al perfil indicado y devuelve sus datos
export function useProfile(p) { KEY = p.key; return load(); }

// Deja la app sin perfil activo (por ejemplo, tras borrar uno): no se guarda nada hasta elegir otro
export function closeProfile() { KEY = null; }

// Datos de un perfil sin activarlo (para la pantalla de perfiles)
export function peekProfile(p) {
  try { const raw = localStorage.getItem(p.key); return raw ? merge(defaults(), JSON.parse(raw)) : null; } catch (e) { return null; }
}

export function load() {
  if (!KEY) return merge(defaults(), {});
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
  if (!KEY) return;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.error('No se pudo guardar', e); }
}

export async function askPersist() {
  try { if (navigator.storage?.persist) await navigator.storage.persist(); } catch (e) { /* sin soporte */ }
}

export function exportFile(state, profileName = '') {
  const data = JSON.stringify({ app: 'entreno', exportedAt: new Date().toISOString(), profile: profileName, state }, null, 1);
  const slug = profileName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const name = `entreno-copia-${slug ? slug + '-' : ''}${new Date().toISOString().slice(0, 10)}.json`;
  return new File([data], name, { type: 'application/json' });
}

export function parseImport(text) {
  const obj = JSON.parse(text);
  if (!obj || obj.app !== 'entreno' || !obj.state) throw new Error('El archivo no es una copia de esta app');
  return merge(defaults(), obj.state);
}
