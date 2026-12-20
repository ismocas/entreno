// Guardado local en el móvil (localStorage) y copias de seguridad.
// Cada perfil guarda sus datos en su propia clave; la lista de perfiles va aparte.
import { today, parseDate, weeksBetween, weekStart } from './engine.js';

const LEGACY = 'entreno.v1'; // datos de antes de los perfiles: son los del perfil de Ismael, sin moverlos
const INDEX = 'entreno.perfiles'; // último perfil usado en este móvil

// Perfiles fijos, cada uno con su plan: kleos (rendimiento) o salud (más sencillo y explicado)
export const PROFILES = [
  { id: 'ismael', name: 'Ismael', plan: 'kleos', key: LEGACY },
  { id: 'mari', name: 'Mari', plan: 'salud', key: 'entreno.mari' },
  // Papá: plan salud en versión corta y aún más sencilla, solo con mancuernas; textos en masculino
  { id: 'papa', name: 'Papá', plan: 'salud', variant: 'lite', masc: true, key: 'entreno.papa' },
  // Lourdes: circuito corto en casa sin material, sin objetivo semanal obligatorio
  { id: 'lourdes', name: 'Lourdes', plan: 'salud', variant: 'flex', key: 'entreno.lourdes' },
];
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
    walks: [], // plan salud: días que ha salido a caminar {date}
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
  if (!Array.isArray(st.walks)) st.walks = [];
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
// Devuelve el id del último perfil usado en este móvil (o null si aún no se ha elegido)
export function lastProfile() {
  let id = null;
  try { id = JSON.parse(localStorage.getItem(INDEX))?.active || null; } catch (e) { id = null; }
  if (!PROFILES.some((p) => p.id === id)) id = null;
  // En el móvil que ya tenía datos de antes de los perfiles, son de Ismael
  if (!id && localStorage.getItem(LEGACY)) { id = 'ismael'; setLastProfile(id); }
  return id;
}

export function setLastProfile(id) {
  try { localStorage.setItem(INDEX, JSON.stringify({ active: id })); } catch (e) { console.error('No se pudo guardar el perfil', e); }
}

// Cambia al perfil indicado y devuelve sus datos.
// La primera vez que se usa un perfil en este móvil, empieza hoy en la semana 0 del plan.
export function useProfile(p) {
  KEY = p.key;
  if (!localStorage.getItem(KEY)) {
    const st = defaults();
    st.settings.startDate = today();
    save(migrate(st));
  }
  const st = load();
  // Plan salud: entrena en casa con mancuernas, así que esa es la opción por defecto
  if (p.plan === 'salud' && !st.sessions.length && st.settings.placeStrength === 'gym') { st.settings.placeStrength = 'db'; save(st); }
  return st;
}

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
