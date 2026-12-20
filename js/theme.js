// Personalizar: tema (fondo) y color principal de cada perfil.
// Cada tema es un juego de colores neutros; el color principal (acento) lo elige cada persona
// y la app lo ajusta para que siempre se lea bien sobre el fondo.

export const DEFAULT_THEME = 'calido';
export const DEFAULT_ACCENT = '#E0905F'; // cobre

const DARK_DANGER = { danger: '#FF7A6E', 'danger-bg': '#3A1714', 'danger-line': '#5A2A25', overlay: 'rgba(0,0,0,.6)' };
export const THEMES = {
  calido: { name: 'Negro cálido', dark: true, v: { bg: '#0C0B0A', card: '#161412', card2: '#1B1916', line: '#282522', chip: '#1F1C1A',
    text: '#F3F1EE', text2: '#CBC7C2', muted: '#8D8882', dim: '#716C66', faint: '#3C3834', sel: '#3A3531', line2: '#363230', track: '#2C2826',
    'rpe-line': '#312D2A', miss: '#5A5A60', sheet: '#13110F', dialog: '#171513', toast: '#24211E', 'toast-line': '#36322E', ...DARK_DANGER } },
  negro: { name: 'Negro puro', dark: true, v: { bg: '#000000', card: '#111111', card2: '#161616', line: '#262626', chip: '#1A1A1A',
    text: '#F5F5F5', text2: '#C9C9C9', muted: '#8C8C8C', dim: '#707070', faint: '#3A3A3A', sel: '#363636', line2: '#333333', track: '#2A2A2A',
    'rpe-line': '#2F2F2F', miss: '#5A5A5A', sheet: '#0E0E0E', dialog: '#141414', toast: '#222222', 'toast-line': '#333333', ...DARK_DANGER } },
  azul: { name: 'Gris azulado', dark: true, v: { bg: '#0F1217', card: '#171B22', card2: '#1C2129', line: '#2A303A', chip: '#1F242C',
    text: '#EEF1F5', text2: '#C5CBD4', muted: '#8890A0', dim: '#6D7685', faint: '#3A414D', sel: '#363D49', line2: '#353C47', track: '#2B313B',
    'rpe-line': '#303641', miss: '#5A6070', sheet: '#13171D', dialog: '#181C23', toast: '#232831', 'toast-line': '#363D48', ...DARK_DANGER } },
  claro: { name: 'Claro', dark: false, v: { bg: '#F5F3F0', card: '#FFFFFF', card2: '#FAF8F6', line: '#E3DFDA', chip: '#ECE8E3',
    text: '#1A1715', text2: '#3E3A35', muted: '#6B655F', dim: '#837D77', faint: '#C6C0B9', sel: '#FFFFFF', line2: '#D5D0CA', track: '#D9D4CE',
    'rpe-line': '#DAD5CF', miss: '#A8A29C', sheet: '#FFFFFF', dialog: '#FFFFFF', toast: '#FFFFFF', 'toast-line': '#D5D0CA',
    danger: '#C8392C', 'danger-bg': '#FBE4E1', 'danger-line': '#EDB8B1', overlay: 'rgba(20,18,16,.35)' } },
};

// Colores rápidos para elegir (cualquier otro se elige con los deslizadores o a mano)
export const SWATCHES = [
  ['Cobre', '#E0905F'], ['Arena', '#D9B36C'], ['Ámbar', '#F2A93B'], ['Coral', '#F07B6B'], ['Rojo', '#E5534B'], ['Rosa', '#E879A6'],
  ['Violeta', '#A98BF0'], ['Azul', '#5B9BF0'], ['Celeste', '#5CC3E6'], ['Turquesa', '#3FC1A5'], ['Verde', '#6CC27A'], ['Lima', '#B5D35A'],
];

// ---------- Utilidades de color ----------
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export function validHex(h) { return typeof h === 'string' && /^#[0-9a-f]{6}$/i.test(h); }
function rgbOf(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function hexOf([r, g, b]) { return '#' + [r, g, b].map((x) => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, '0')).join('').toUpperCase(); }
export function hslOf(h) {
  const [r, g, b] = rgbOf(h).map((x) => x / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(hh * 60 + 360) % 360, s, l];
}
export function hexFromHsl(hh, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((hh / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = hh < 60 ? [c, x, 0] : hh < 120 ? [x, c, 0] : hh < 180 ? [0, c, x] : hh < 240 ? [0, x, c] : hh < 300 ? [x, 0, c] : [c, 0, x];
  return hexOf([(r + m) * 255, (g + m) * 255, (b + m) * 255]);
}
function lum(h) {
  return rgbOf(h).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; })
    .reduce((a, x, k) => a + x * [0.2126, 0.7152, 0.0722][k], 0);
}
export function contrast(a, b) { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }
function mix(a, b, t) { const A = rgbOf(a), B = rgbOf(b); return hexOf(A.map((x, k) => x * t + B[k] * (1 - t))); }
const rgba = (h, a) => `rgba(${rgbOf(h).join(',')},${a})`;

export const themeOf = (settings) => THEMES[settings?.theme] || THEMES[DEFAULT_THEME];
export const accentOf = (settings) => (validHex(settings?.accent) ? settings.accent.toUpperCase() : DEFAULT_ACCENT);

// El color elegido, aclarado u oscurecido lo justo para que se lea bien sobre el fondo del tema
export function readableAccent(hex, theme) {
  const bg = theme.v.bg;
  let [hh, s, l] = hslOf(hex);
  let out = hex.toUpperCase();
  for (let k = 0; k < 60 && contrast(out, bg) < 4.5; k++) {
    l = clamp(l + (theme.dark ? 0.015 : -0.015), 0, 1);
    out = hexFromHsl(hh, s, l);
  }
  return out;
}

// Todas las variables de color de un perfil
export function themeVars(settings) {
  const t = themeOf(settings);
  const acc = readableAccent(accentOf(settings), t);
  const darkInk = contrast(acc, '#000000') >= contrast(acc, '#FFFFFF');
  return {
    ...t.v,
    acc, 'acc-ink': darkInk ? (t.dark ? t.v.bg : '#141210') : '#FFFFFF',
    'acc-bg': mix(acc, t.v.bg, t.dark ? 0.18 : 0.14), 'acc-half': rgba(acc, 0.5),
    nav: rgba(t.v.bg, 0.96),
  };
}

let applied = '';
// Pone los colores en la página (solo si han cambiado)
export function applyTheme(settings) {
  if (typeof document === 'undefined') return;
  const t = themeOf(settings), v = themeVars(settings);
  const key = JSON.stringify(v);
  if (key === applied) return;
  applied = key;
  const st = document.documentElement.style;
  for (const [k, x] of Object.entries(v)) st.setProperty('--' + k, x);
  st.setProperty('color-scheme', t.dark ? 'dark' : 'light');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', v.bg);
}

// Logo con los colores del perfil (corona de olivo con antorcha, sobre el color principal)
export const LOGO = '<svg class="logo" viewBox="0 0 512 512" aria-hidden="true"><defs> <g id="klh"> <path d="M228.6 411.6A158 158 0 0 1 202 107.5" fill="none" style="stroke:var(--acc-ink)"  stroke-width="12" stroke-linecap="round"/> <g style="fill:var(--acc-ink)"> <ellipse cx="202.5" cy="420.5" rx="8" ry="23" transform="rotate(-280 202.5 420.5)"/> <ellipse cx="202.3" cy="388.9" rx="8" ry="23" transform="rotate(-224 202.3 388.9)"/> <ellipse cx="150.2" cy="392.9" rx="8" ry="23" transform="rotate(-260.3 150.2 392.9)"/> <ellipse cx="160.6" cy="363" rx="8" ry="23" transform="rotate(-204.3 160.6 363)"/> <ellipse cx="110.2" cy="349.1" rx="8" ry="23" transform="rotate(-240.6 110.2 349.1)"/> <ellipse cx="130.1" cy="324.6" rx="8" ry="23" transform="rotate(-184.6 130.1 324.6)"/> <ellipse cx="87.3" cy="294.5" rx="8" ry="23" transform="rotate(-220.9 87.3 294.5)"/> <ellipse cx="114.4" cy="278.1" rx="8" ry="23" transform="rotate(-164.9 114.4 278.1)"/> <ellipse cx="84.2" cy="235.3" rx="8" ry="23" transform="rotate(-201.1 84.2 235.3)"/> <ellipse cx="115.2" cy="229" rx="8" ry="23" transform="rotate(-145.1 115.2 229)"/> <ellipse cx="101.3" cy="178.6" rx="8" ry="23" transform="rotate(-181.4 101.3 178.6)"/> <ellipse cx="132.6" cy="183.1" rx="8" ry="23" transform="rotate(-125.4 132.6 183.1)"/> <ellipse cx="136.4" cy="131" rx="8" ry="23" transform="rotate(-161.7 136.4 131)"/> <ellipse cx="164.4" cy="145.7" rx="8" ry="23" transform="rotate(-105.7 164.4 145.7)"/> <ellipse cx="185.6" cy="98" rx="8" ry="23" transform="rotate(-142 185.6 98)"/> <ellipse cx="207" cy="121.3" rx="8" ry="23" transform="rotate(-86 207 121.3)"/> </g> </g> </defs> <rect width="512" height="512" rx="114" style="fill:var(--acc)"/> <use href="#klh"/> <use href="#klh" transform="translate(512 0) scale(-1 1)"/> <g transform="translate(256 258) scale(0.52) translate(-256 -256)" style="fill:var(--acc-ink)"> <path d="M256 84C292 134 318 158 318 198C318 236 290 258 256 258C222 258 194 236 194 198C194 168 212 148 228 128C232 156 244 170 256 174C250 144 248 114 256 84Z"/> <path d="M186 268H326L302 316H210Z"/> <path d="M228 316H284L268 428H244Z"/> </g></svg>';
