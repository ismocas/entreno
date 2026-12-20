// Plan "salud" (perfil de Mari): 3 sesiones de cuerpo completo por semana (A y B alternas),
// caminar los demás días, fases de 12 semanas con semanas suaves y pruebas en la semana 1 y la 12.
// Todo pensado para casa con mancuernas y banco inclinable, con versiones de gimnasio y sin material.

// ---------- Ejercicios (cada uno con su propio historial: nada se mezcla con el plan de rendimiento) ----------
// inc: cuánto sube el peso de una vez (mancuernas ajustables: de 1 en 1 kg)
export const EX_SALUD = {
  mGoblet: { name: 'Sentadilla goblet', equip: 'mancuernas', inc: 1, start: null, plan: 'salud' },
  mRemo: { name: 'Remo con mancuerna a una mano', equip: 'mancuernas', inc: 1, start: null, side: 'por lado', plan: 'salud' },
  mMilitar: { name: 'Press militar sentada', equip: 'mancuernas', inc: 1, start: null, plan: 'salud' },
  mRumano: { name: 'Peso muerto rumano con mancuernas', equip: 'mancuernas', inc: 1, start: null, plan: 'salud' },
  mPuente: { name: 'Puente de glúteos con mancuerna', equip: 'mancuernas', inc: 1, start: null, plan: 'salud' },
  mZancada: { name: 'Zancada hacia atrás', equip: 'mancuernas', inc: 1, start: null, side: 'por pierna', plan: 'salud' },
  mPress: { name: 'Press plano con mancuernas', equip: 'mancuernas', inc: 1, start: null, plan: 'salud' },
  mRemoApoyado: { name: 'Remo con el pecho apoyado en el banco', equip: 'mancuernas', inc: 1, start: null, plan: 'salud' },
  mBirdDog: { name: 'Bird dog', bodyweight: true, side: 'por lado', plan: 'salud' },
  mEscalon: { name: 'Subidas a un escalón', bodyweight: true, side: 'por pierna', plan: 'salud' },
  mPmUna: { name: 'Peso muerto a una pierna con apoyo', side: 'por pierna', plan: 'salud', inc: 1, optKg: true },
  // ---- Gimnasio ----
  mPrensa: { name: 'Prensa de piernas', equip: 'maquina', inc: 5, start: null, plan: 'salud' },
  mRemoPolea: { name: 'Remo sentada en polea', equip: 'maquina', inc: 2.5, start: null, plan: 'salud' },
  mHombroMaq: { name: 'Press de hombros en máquina', equip: 'maquina', inc: 2.5, start: null, plan: 'salud' },
  mPechoMaq: { name: 'Press de pecho en máquina', equip: 'maquina', inc: 2.5, start: null, plan: 'salud' },
  mJalon: { name: 'Jalón al pecho', equip: 'maquina', inc: 2.5, start: null, plan: 'salud' },
  // ---- Sin material (como mucho, una garrafa de agua o una mochila) ----
  mSentSilla: { name: 'Sentadilla a una silla', bodyweight: true, plan: 'salud' },
  mRemoGarrafa: { name: 'Remo a una mano con garrafa o mochila', bodyweight: true, side: 'por lado', plan: 'salud' },
  mPressBotellas: { name: 'Press de hombros con botellas de agua', bodyweight: true, plan: 'salud' },
  mBisagra: { name: 'Bisagra de cadera con mochila', bodyweight: true, plan: 'salud' },
  mPuenteSuelo: { name: 'Puente de glúteos en el suelo', bodyweight: true, plan: 'salud' },
  mZancadaSin: { name: 'Zancada hacia atrás sin peso', bodyweight: true, side: 'por pierna', plan: 'salud' },
  mFlexInclinada: { name: 'Flexiones con las manos en la encimera', bodyweight: true, plan: 'salud' },
  mYT: { name: 'Y-T tumbada boca abajo', bodyweight: true, plan: 'salud' },
  // ---- Perfil de Lourdes (circuito en casa, sin material) ----
  lFlexPared: { name: 'Flexiones en la pared con antebrazos', bodyweight: true, plan: 'salud' },
  lBisagra: { name: 'Bisagra de cadera', bodyweight: true, plan: 'salud' },
  lAbduccion: { name: 'Abducción de cadera tumbada de lado', bodyweight: true, side: 'por pierna', plan: 'salud' },
  lSuperman: { name: 'Superman', bodyweight: true, plan: 'salud' },
  lTalones: { name: 'Elevación de talones', bodyweight: true, plan: 'salud' },
  lDeadBug: { name: 'Dead bug', bodyweight: true, side: 'por lado', plan: 'salud' },
};

export const PLACES_SALUD = [['db', 'Mancuernas'], ['gym', 'Gimnasio'], ['home', 'Sin material']];
export const TARGET_SALUD = 3; // sesiones de fuerza por semana
// Sesiones del plan salud: MA y MB (Mari) y PA y PB (versión corta y aún más sencilla: perfil de Papá)
export const isSaludCode = (code) => /^(MA|MB|PA|PB|NA|NB)$/.test(String(code || ''));
export const isLiteCode = (code) => /^(PA|PB)$/.test(String(code || ''));
export const isFlexCode = (code) => /^(NA|NB)$/.test(String(code || ''));

// Variante del perfil activo: 'mari', 'lite' (Papá) o 'flex' (Lourdes). La app la fija al abrir el perfil.
let VARIANT = 'mari';
export function setVariant(v) { VARIANT = v === 'lite' || v === 'flex' ? v : 'mari'; }
export const isLite = () => VARIANT === 'lite';
export const isFlex = () => VARIANT === 'flex';
// Papá: objetivo 2 sesiones por semana (una 3.ª, si entrena con Mari, cuenta como extra). Lourdes: lo ideal, 2 (sin obligación)
export const targetSalud = () => (isLite() || isFlex() ? 2 : TARGET_SALUD);

// ---------- Calentamiento y estiramientos ----------
const ck = (title, minutes, items) => ({ type: 'checklist', title, minutes, items: items.map(([name, qty, note]) => ({ name, qty, note: note || '' })) });

const warmup = () => ck('Calentamiento', 10, [
  ['Movilidad articular', '10 de cada', 'Círculos de tobillos, rodillas, hombros, muñecas y cuello'],
  ['Gato-vaca', '10', 'Lento, siguiendo la respiración'],
  ['Puente de glúteo sin peso', '2 × 10', 'Aprieta los glúteos arriba'],
  ['Sentadilla al aire', '10', 'Como si te sentaras en una silla'],
]);

const stretches = () => ck('Estiramientos', 8, [
  ['Pectoral sujetándote a algo', '30 s por lado'],
  ['Isquiotibiales', '30 s'],
  ['Piriforme', '30 s por lado'],
  ['Cuádriceps', '30 s por lado'],
  ['Flexor de cadera', '30 s por lado', 'Muy bueno para relajar la zona lumbar'],
  ['Postura del niño', '30 s', 'Respira hondo y deja que la espalda se relaje'],
]);

// ---------- Fases (ciclo de 12 semanas) ----------
// 1-3 aprender · 4 suave · 5-7 progresar · 8 suave · 9-11 más fuerte · 12 suave + pruebas. Pruebas también en la 1.
// w empieza en 0 (= semana 1). Los ciclos se repiten con los pesos nuevos.
export function weekInfo(w) {
  const ww = Math.max(0, w);
  const cycle = Math.floor(ww / 12) + 1, cw = (ww % 12) + 1;
  let phase, label;
  if (cw <= 3) { phase = 'aprender'; label = 'Aprender'; }
  else if (cw === 4 || cw === 8 || cw === 12) { phase = 'suave'; label = cw === 12 ? 'Semana suave + pruebas' : 'Semana suave'; }
  else if (cw <= 7) { phase = 'progresar'; label = 'Progresar'; }
  else { phase = 'fuerte'; label = 'Más fuerte'; }
  if (cw === 1) label = 'Aprender + pruebas';
  // Las semanas suaves usan los ejercicios de la fase anterior
  const base = cw === 4 ? 'aprender' : cw === 8 ? 'progresar' : cw === 12 ? 'fuerte' : phase;
  return { week: ww, cw, cycle, phase, label, base };
}

export const isTestWeek = (w) => { const { cw } = weekInfo(w); return cw === 1 || cw === 12; };

// Pasos a caminar al día según la semana
export function stepsGoal(w) {
  const { cw, cycle } = weekInfo(w);
  if (cycle > 1 || cw >= 9) return 8000;
  return cw >= 5 ? 7000 : 6000;
}

// Papá: andar cada día, en minutos (no necesita contador de pasos)
export function walkMinutes(w) {
  const { cw, cycle } = weekInfo(w);
  if (cycle > 1 || cw >= 9) return 45;
  return cw >= 5 ? 40 : 30;
}

// ---------- Constructores de pasos ----------
const REST = 75, REST_TXT = '60-90 s';
const FASE = {
  aprender: { sets: 2, rir: 3, rirText: '3-4' },
  progresar: { sets: 3, rir: 2, rirText: '2-3' },
  fuerte: { sets: 3, rir: 1, rirText: '1-2' },
};
const str = (key, f, note, extra = {}) => ({ type: 'strength', key, sets: f.sets, repMin: 12, repMax: 15, rir: f.rir, rirText: f.rirText,
  rest: REST, restText: REST_TXT, note, ...extra });
const bw = (key, sets, repMin, repMax, note, rest = 60) => ({ type: 'bodyweight', key, sets, repMin, repMax, rir: null, rest, restText: `${rest} s`, note });
const hold = (name, sets, sec, note, side) => ({ type: 'hold', name, sets, sec, rest: 45, note, side });

function sessionA(phase) {
  const f = FASE[phase];
  const plank = { aprender: [2, 20], progresar: [3, 30], fuerte: [3, 40] }[phase];
  const bal = { aprender: 20, progresar: 30, fuerte: 40 }[phase];
  return { code: 'MA', title: 'Sesión A', subtitle: 'Cuerpo completo · fuerza, equilibrio y estiramientos', minutes: 60,
    steps: [warmup(),
      str('mGoblet', f, 'Mancuerna pegada al pecho. Baja como si te sentaras en una silla'),
      str('mRemo', f, 'Apoya la mano y la rodilla en el banco. Tira con el codo hacia la cadera'),
      str('mMilitar', f, 'Con el respaldo del banco recto: la espalda bien apoyada todo el rato'),
      str('mRumano', f, 'Cadera hacia atrás y espalda recta. Las mancuernas bajan pegadas a las piernas'),
      hold('Plancha frontal', plank[0], plank[1], 'Si cuesta, con las rodillas apoyadas. Cuerpo recto, sin hundir la cadera', false),
      bw('mEscalon', phase === 'fuerte' ? 3 : 2, 10, 12, 'Agilidad: un escalón firme. Sube con una pierna y baja despacio'),
      hold('Equilibrio a una pierna', 2, bal, 'Equilibrio: cerca de una pared por si acaso. Mirada a un punto fijo', true),
      stretches()] };
}

function sessionB(phase) {
  const f = FASE[phase];
  const side = { aprender: [2, 15], progresar: [3, 20], fuerte: [3, 30] }[phase];
  const zancada = phase === 'aprender'
    ? bw('mZancada', 2, 8, 12, 'Sin peso y apoyada en una pared o una silla. Cuando te salga fácil, la app te pondrá mancuernas', REST)
    : str('mZancada', f, 'Una mancuerna en cada mano. Si pierdes el equilibrio, apóyate con una mano en la pared y usa una sola mancuerna', { repMin: 10, repMax: 12 });
  return { code: 'MB', title: 'Sesión B', subtitle: 'Cuerpo completo · fuerza, equilibrio y estiramientos', minutes: 60,
    steps: [warmup(),
      str('mPuente', f, 'Mancuerna sobre la cadera, sujeta con las dos manos. Aprieta los glúteos arriba 1 segundo'),
      zancada,
      str('mPress', f, 'Tumbada en el banco plano, los pies firmes en el suelo'),
      str('mRemoApoyado', f, 'El banco inclinado, el pecho apoyado en él: así la espalda baja descansa'),
      bw('mBirdDog', phase === 'aprender' ? 2 : 3, 8, 10, 'Lento: estira brazo y pierna contrarios y aguanta 2 segundos'),
      hold('Plancha lateral', side[0], side[1], 'Con las rodillas apoyadas. Cadera arriba, cuerpo en línea recta', true),
      str('mPmUna', f, 'Agilidad y equilibrio: una mano en la pared. Inclínate desde la cadera y vuelve despacio. El peso es opcional: si lo usas, una mancuerna en la mano contraria a la pierna de apoyo', { sets: 2, repMin: 8, repMax: 12 }),
      stretches()] };
}

// ---------- Pruebas (semana 1 y 12, en la primera sesión de la semana) ----------
export const TESTS = [
  { type: 'measure', name: 'Prueba · levantarse de la silla', test: 'chair', timer: 'down', sec: 30,
    fields: [{ k: 'chair', label: 'Veces', unit: '' }],
    note: 'Silla sin ruedas contra la pared y brazos cruzados en el pecho. En 30 segundos, levántate del todo y vuelve a sentarte todas las veces que puedas' },
  { type: 'measure', name: 'Prueba · plancha', test: 'plank', timer: 'up',
    fields: [{ k: 'plank', label: 'Segundos', unit: 's' }],
    note: 'Aguanta la plancha todo lo que puedas con buena postura (de rodillas si es como la haces). Para en cuanto la cadera se hunda' },
  { type: 'measure', name: 'Prueba · equilibrio a una pierna', test: 'balance', timer: 'up', max: 60,
    fields: [{ k: 'balR', label: 'Pierna derecha', unit: 's' }, { k: 'balL', label: 'Pierna izquierda', unit: 's' }],
    note: 'Brazos cruzados y cerca de una pared por seguridad. Cuenta hasta que apoyes el pie o te sujetes. Como mucho, 60 segundos por pierna' },
];

// Papá: solo la silla y, si quiere, la cintura
export const TESTS_LITE = [
  { ...TESTS[0] },
  { type: 'measure', name: 'Prueba · medir la cintura', test: 'waist', optional: true,
    fields: [{ k: 'waist', label: 'Centímetros', unit: ' cm', start: 100 }],
    note: 'Opcional. Con una cinta métrica, a la altura del ombligo, sin apretar y después de soltar el aire. Si no tienes cinta, pulsa Saltar' },
];

function withTests(session) {
  const [wu, ...rest] = session.steps;
  const tests = isLiteCode(session.code) ? TESTS_LITE : TESTS;
  return { ...session, title: session.title + ' + pruebas', steps: [wu, ...tests.map((t) => ({ ...t })), ...rest], tests: true,
    minutes: session.minutes + (isLiteCode(session.code) ? 5 : 10) };
}

// ---------- Semana suave ----------
function easy(session) {
  const steps = session.steps.map((s) => {
    const c = { ...s, deload: true };
    if (s.type === 'strength') { c.sets = 2; if (s.rir !== null) { c.rir = 4; c.rirText = '4 o más'; } }
    else if (s.type === 'bodyweight' || s.type === 'hold') c.sets = Math.min(2, s.sets);
    return c;
  });
  return { ...session, steps, subtitle: 'Semana suave · ' + session.subtitle, deload: true };
}

// ---------- Versión corta (perfil de Papá): solo mancuernas, sin pregunta de margen ----------
// Mismos ejercicios que las sesiones de Mari para que puedan entrenar juntos. Se apunta solo repeticiones y peso;
// al hacer 15 en todas las series, sube 1 kg.
const FASE_LITE = {
  aprender: { sets: 2, rir: null },
  progresar: { sets: 3, rir: null },
  fuerte: { sets: 3, rir: null },
};
const warmupLite = () => ck('Calentamiento', 5, [
  ['Movilidad articular', '10 de cada', 'Círculos de tobillos, rodillas, hombros, muñecas y cuello'],
  ['Gato-vaca', '10', 'Lento, siguiendo la respiración'],
  ['Sentadilla al aire', '10', 'Como si te sentaras en una silla'],
]);
const stretchesLite = () => ck('Estiramientos', 5, [
  ['Pectoral sujetándote a algo', '30 s por lado'],
  ['Isquiotibiales', '30 s'],
  ['Cuádriceps', '30 s por lado'],
  ['Postura del niño', '30 s', 'Respira hondo y deja que la espalda se relaje'],
]);
const liteMin = (phase) => (phase === 'aprender' ? 35 : 45);

function sessionPA(phase) {
  const f = FASE_LITE[phase];
  const plank = { aprender: [2, 20], progresar: [3, 25], fuerte: [3, 30] }[phase];
  return { code: 'PA', title: 'Sesión A', subtitle: 'Cuerpo completo · fuerza y estiramientos', minutes: liteMin(phase),
    steps: [warmupLite(),
      str('mGoblet', f, 'Mancuerna pegada al pecho. Baja como si te sentaras en una silla'),
      str('mRemo', f, 'Apoya la mano y la rodilla en el banco. Tira con el codo hacia la cadera'),
      str('mMilitar', f, 'Con el respaldo del banco recto: la espalda bien apoyada todo el rato'),
      str('mRumano', f, 'Cadera hacia atrás y espalda recta. Las mancuernas bajan pegadas a las piernas'),
      hold('Plancha frontal', plank[0], plank[1], 'Con las rodillas apoyadas. Cuerpo recto, sin hundir la cadera', false),
      stretchesLite()] };
}

function sessionPB(phase) {
  const f = FASE_LITE[phase];
  return { code: 'PB', title: 'Sesión B', subtitle: 'Cuerpo completo · fuerza y estiramientos', minutes: liteMin(phase),
    steps: [warmupLite(),
      str('mPuente', f, 'Tumbado boca arriba, la mancuerna sobre la cadera sujeta con las dos manos. Aprieta los glúteos arriba 1 segundo'),
      str('mPress', f, 'Tumbado en el banco plano, los pies firmes en el suelo'),
      str('mRemoApoyado', f, 'El banco inclinado, el pecho apoyado en él: así la espalda baja descansa'),
      bw('mBirdDog', phase === 'aprender' ? 2 : 3, 8, 10, 'Lento: estira brazo y pierna contrarios y aguanta 2 segundos'),
      stretchesLite()] };
}

const BUILD = { MA: sessionA, MB: sessionB, PA: sessionPA, PB: sessionPB };

// ---------- Perfil de Lourdes: circuito corto en casa, sin material ----------
// Ejercicios suaves y sin impacto (el porqué, en el repositorio privado).
// Avanza por sesiones hechas, no por semanas: cada 6 sesiones, un nivel más. Sin objetivo semanal obligatorio.
export const FLEX_STEP = 6;
export const FLEX_LEVELS = [
  { rounds: 2, reps: [10, 12], legs: [12, 15], plank: 20, minutes: 20 },
  { rounds: 3, reps: [10, 12], legs: [12, 15], plank: 25, minutes: 25 },
  { rounds: 3, reps: [12, 15], legs: [15, 20], plank: 30, minutes: 25 },
];
export const flexLevel = (n) => Math.min(FLEX_LEVELS.length, Math.floor(n / FLEX_STEP) + 1);
const EASY = 'Si algo molesta, baja menos o sáltalo';
const FLEX_A = [
  ['mSentSilla', 'legs', 'Baja despacio hasta rozar la silla; puedes sentarte un momento. ' + EASY],
  ['lFlexPared', 'reps', 'Con los antebrazos apoyados en la pared, el cuerpo recto'],
  ['mPuenteSuelo', 'legs', 'Aprieta los glúteos arriba 1 segundo'],
  ['mYT', 'reps', 'Despacio, juntando los omóplatos. Los brazos no cargan peso'],
  ['Plancha frontal', 'plank', 'Sobre los antebrazos. Con las rodillas apoyadas en un cojín si hace falta'],
];
const FLEX_B = [
  ['lBisagra', 'legs', 'Manos en la cintura. Cadera hacia atrás con la espalda recta; las rodillas, solo un poco dobladas'],
  ['lAbduccion', 'reps', 'Tumbada de lado, la pierna de arriba estirada: súbela sin girar la cadera y baja despacio'],
  ['lSuperman', 'reps', 'Boca abajo: sube a la vez un poco brazos y piernas, aguanta 2 segundos y baja'],
  ['lTalones', 'legs', 'De pie, con los antebrazos o los dedos apoyados en la pared. Sube de puntillas despacio y baja controlando'],
  ['lDeadBug', 'reps', 'Boca arriba, la zona lumbar pegada al suelo todo el rato. Lento'],
];
const warmupFlex = () => ck('Calentamiento', 3, [
  ['Movilidad articular', '10 de cada', 'Círculos de tobillos, rodillas, hombros, muñecas y cuello'],
  ['Gato-vaca', '10', 'Con los puños cerrados y un cojín bajo las rodillas'],
  ['Puente de glúteo sin peso', '10', 'Aprieta los glúteos arriba'],
]);
const stretchesFlex = (express) => ck('Estiramientos', express ? 1 : 3, express
  ? [['Isquiotibiales', '30 s'], ['Gemelo en la pared', '30 s por lado']]
  : [['Isquiotibiales', '30 s'], ['Piriforme', '30 s por lado'], ['Pectoral sujetándote a algo', '30 s por lado'], ['Gemelo en la pared', '30 s por lado']]);
export const TESTS_FLEX = [
  { ...TESTS[1], note: 'Sobre los antebrazos y de rodillas si es como la haces. Aguanta todo lo que puedas con buena postura y para en cuanto la cadera se hunda' },
  { ...TESTS_LITE[1] },
];

// item: {code: 'NA' | 'NB', level, back, express, tests}
export function buildFlex(item) {
  const lv = FLEX_LEVELS[(item.back ? 1 : item.level || 1) - 1];
  const rounds = item.express ? 1 : item.back ? 2 : lv.rounds;
  const list = item.code === 'NB' ? FLEX_B : FLEX_A;
  const circuit = [];
  for (let r = 1; r <= rounds; r++) {
    list.forEach(([key, kind, note], k) => {
      const endRound = k === list.length - 1;
      const rest = endRound ? 60 : 30;
      const base = { sets: 1, rest, restText: `${rest} s`, note, round: r, rounds, pos: k + 1, of: list.length, flex: true };
      if (kind === 'plank') circuit.push({ ...base, type: 'hold', name: key, sec: lv.plank, side: false });
      else {
        const [a, b] = lv[kind];
        circuit.push({ ...base, type: 'bodyweight', key, repMin: a, repMax: b, rir: null });
      }
    });
  }
  const tests = item.tests && !item.express ? TESTS_FLEX.map((t) => ({ ...t })) : [];
  const letter = item.code === 'NB' ? 'B' : 'A';
  const sub = `Circuito en casa · ${rounds} vuelta${rounds > 1 ? 's' : ''}`;
  return { code: item.code, title: `Sesión ${letter}${item.express ? ' exprés' : ''}${tests.length ? ' + pruebas' : ''}`,
    subtitle: item.back ? 'Vuelta tras parón · ' + sub : sub,
    minutes: (item.express ? 10 : lv.minutes) + (tests.length ? 5 : 0), tests: tests.length > 0, express: !!item.express,
    steps: [warmupFlex(), ...tests, ...circuit, stretchesFlex(item.express)] };
}

// item: {code: 'MA' | 'MB', week, tests, re, rw}
export function buildSalud(item) {
  if (isFlexCode(item.code)) return buildFlex(item);
  const code = BUILD[item.code] ? item.code : 'MA';
  let s;
  if (item.rw) s = { ...BUILD[code]('aprender'), subtitle: 'Vuelta tras parón · ' + BUILD[code]('aprender').subtitle };
  else {
    const info = weekInfo(item.week);
    s = BUILD[code](info.base);
    if (info.phase === 'suave') s = easy(s);
  }
  return item.tests ? withTests(s) : s;
}

// ---------- Versiones: gimnasio y sin material ----------
const SUB = {
  mGoblet: { gym: ['mPrensa'], home: ['mSentSilla', [12, 20]] },
  mRemo: { gym: ['mRemoPolea'], home: ['mRemoGarrafa', [12, 20]] },
  mMilitar: { gym: ['mHombroMaq'], home: ['mPressBotellas', [12, 20]] },
  mRumano: { home: ['mBisagra', [12, 20]] },
  mPuente: { home: ['mPuenteSuelo', [15, 20]] },
  mZancada: { home: ['mZancadaSin', [8, 12]] },
  mPress: { gym: ['mPechoMaq'], home: ['mFlexInclinada', [10, 15]] },
  mRemoApoyado: { gym: ['mJalon'], home: ['mYT', [10, 15]] },
};
const SUB_NOTE = {
  mPrensa: 'Espalda bien apoyada en el respaldo. Baja hasta que las rodillas formen un ángulo recto, sin despegar la cadera',
  mRemoPolea: 'Espalda recta, sin echarte hacia atrás. Lleva los codos hacia atrás pegados al cuerpo',
  mHombroMaq: 'Espalda apoyada en el respaldo. Empuja hacia arriba sin bloquear los codos de golpe',
  mPechoMaq: 'Espalda apoyada. Empuja al frente y vuelve despacio',
  mJalon: 'Agarre algo más ancho que los hombros. Lleva la barra al pecho sin balancearte',
  mSentSilla: 'Baja despacio hasta rozar la silla con el culete y vuelve a subir, sin dejarte caer',
  mRemoGarrafa: 'Una mano y una rodilla en una silla. Tira de la garrafa (o una mochila con peso) hacia la cadera',
  mPressBotellas: 'Sentada, una botella de agua llena en cada mano. Empuja hacia arriba sin arquear la espalda',
  mBisagra: 'Mochila con algo de peso pegada al pecho. Cadera atrás con la espalda recta, como en el peso muerto rumano',
  mPuenteSuelo: 'Boca arriba, rodillas dobladas. Sube la cadera apretando los glúteos y aguanta 2 segundos arriba',
  mZancadaSin: 'Apoyada en una pared o una silla si hace falta',
  mFlexInclinada: 'Manos en la encimera o una mesa firme, cuerpo recto. Cuanto más bajo el apoyo, más difícil',
  mYT: 'Boca abajo, frente apoyada en una toalla. Sube los brazos en forma de Y y luego de T, juntando los omóplatos',
};
function adaptStep(st, place) {
  const sub = SUB[st.key]?.[place];
  if (!sub || !(st.type === 'strength' || st.type === 'bodyweight')) return { ...st };
  const [key, range] = sub;
  const ex = EX_SALUD[key];
  const base = { ...st, key, note: SUB_NOTE[key] || st.note };
  if (ex.bodyweight) {
    const [a, b] = range || [st.repMin, st.repMax];
    return { ...base, type: 'bodyweight', repMin: a, repMax: b, rir: null, rirText: undefined, rest: st.rest || REST, restText: st.restText || REST_TXT };
  }
  return { ...base, type: 'strength' };
}

export function adaptSalud(session, place) {
  if (!place || place === 'db') return session;
  const label = { gym: 'En el gimnasio', home: 'En casa sin material' }[place];
  return { ...session, place, steps: session.steps.map((st) => adaptStep(st, place)), subtitle: `${label} · ${session.subtitle}` };
}

// ---------- Qué toca hoy ----------
const DAY = 86400000;
const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const shift = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return fd(d); };
const monday = (s) => { const d = pd(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return fd(d); };
const diff = (a, b) => Math.round((pd(b) - pd(a)) / DAY);
const todayStr = () => fd(new Date());
const recsOf = (state) => state.sessions.filter((s) => isSaludCode(s.code))
  .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (a.finishedAt || 0) - (b.finishedAt || 0)));
const datesOf = (state) => [...new Set(recsOf(state).map((s) => s.date))].sort();

// Posición en el plan, igual que en el plan de rendimiento:
// avanza una semana por cada semana real con 2 o más sesiones; 14-27 días sin entrenar, una semana atrás;
// 28 o más, 2 semanas de vuelta y luego a la semana 3 del ciclo (sin repetir las pruebas).
export function flow(state, t = todayStr()) {
  if (isFlex()) return { pw: 0, rw: 0, retTarget: 0 }; // Lourdes: avanza por sesiones, no por semanas
  const f = state.flow || { since: monday(t), week: 0 };
  let pw = f.week, retLeft = 0, retTarget = 0, weekCount = 0;
  const all = datesOf(state);
  const perDay = {};
  for (const s of recsOf(state)) (perDay[s.date] = perDay[s.date] || []).push(s);
  let prev = [...all].reverse().find((d) => d < f.since) || null;
  const trainedToday = all.includes(t);
  const cycleStart = (w) => w - (w % 12);
  for (let d = f.since; d <= t; d = shift(d, 1)) {
    const real = all.includes(d);
    if (real || d === t) {
      if (prev && (real || !trainedToday)) {
        const off = diff(prev, d) - 1;
        if (off >= 28) {
          if (retLeft) retLeft = 2;
          else if (pw % 12 <= 1) pw = cycleStart(pw);
          else { retLeft = 2; retTarget = cycleStart(pw) + 2; }
        } else if (off >= 14) {
          if (retLeft) retLeft = 2;
          else pw = Math.max(cycleStart(pw), pw - 1);
        }
      }
      if (real) prev = d;
    }
    weekCount += (perDay[d] || []).length;
    if (d < t && pd(d).getDay() === 0) {
      if (weekCount >= 2) {
        if (retLeft) { retLeft -= 1; if (!retLeft) pw = retTarget; }
        else pw += 1;
      }
      weekCount = 0;
    }
  }
  return { pw: Math.max(0, pw), rw: retLeft ? 3 - retLeft : 0, retTarget };
}

export function todayPlan(state) {
  const t = todayStr();
  const fl = flow(state, t);
  const w = fl.pw;
  const info = weekInfo(w);
  const recs = recsOf(state);
  const doneToday = recs.filter((s) => s.date === t);
  const ws = monday(t);
  const weekRecs = recs.filter((s) => s.date >= ws && s.date <= t);
  const weekCount = weekRecs.length;
  const lastDay = [...datesOf(state)].reverse().find((d) => d < t) || null;
  const off = lastDay ? diff(lastDay, t) - 1 : null;
  const re = !doneToday.length && off !== null && off >= 7 && off < 28 && !fl.rw;
  // A y B alternas
  const last = recs[recs.length - 1];
  const [A, B] = isLite() ? ['PA', 'PB'] : ['MA', 'MB'];
  const code = last && last.code === A ? B : A;
  // Pruebas: semana 1 y 12, en la primera sesión que haga esa semana del plan
  const tests = isTestWeek(w) && !fl.rw && !re && !recs.some((r) => r.tests && r.week === w);
  const item = { key: `${t}-${code}`, code, week: w, date: t, re, rw: fl.rw, tests };
  // Descanso: nunca fuerza dos días seguidos
  const yesterday = shift(t, -1);
  let status = 'train', rest = null;
  if (doneToday.length) status = 'done';
  else if (weekCount >= targetSalud()) status = 'complete';
  else if (recs.some((s) => s.date === yesterday)) { status = 'rest'; rest = `Ayer hiciste fuerza: hoy toca ${isLite() ? 'andar' : 'caminar'} para que el cuerpo se recupere.`; }
  // Papá: con las 2 hechas, puede hacer una 3.ª extra (con Mari), si ayer no hizo fuerza
  const extra = isLite() && status === 'complete' && weekCount < 3 && !recs.some((s) => s.date === yesterday);
  const walkedToday = (state.walks || []).some((x) => x.date === t);
  return { week: w, info, fl, item, status, rest, weekCount, re, off, doneToday, target: targetSalud(), steps: stepsGoal(w),
    minutes: walkMinutes(w), extra, walkedToday };
}

// Lourdes: qué toca hoy. Nunca hay obligación: siempre ofrece la siguiente sesión (A y B alternas).
export function flexToday(state) {
  const t = todayStr();
  const recs = recsOf(state);
  const n = recs.length;
  const level = flexLevel(n);
  const doneToday = recs.filter((s) => s.date === t);
  const lastDay = [...datesOf(state)].reverse().find((d) => d < t) || null;
  const off = lastDay ? diff(lastDay, t) - 1 : null;
  const back = !doneToday.length && off !== null && off >= 28;
  const last = recs[recs.length - 1];
  const code = last && last.code === 'NA' ? 'NB' : 'NA';
  const express = !!state.settings.express;
  // Pruebas: en la 1.ª sesión y cada 12 (no en la exprés: se dejan para la siguiente)
  const due = Math.floor(n / 12) * 12;
  const tests = !express && !back && !recs.slice(due).some((r) => r.tests);
  const item = { key: `${t}-${code}${express ? 'x' : ''}`, code, week: 0, date: t, level, back, express, tests };
  const ws = monday(t);
  const weekCount = recs.filter((s) => s.date >= ws && s.date <= t).length;
  const yesterday = recs.some((s) => s.date === shift(t, -1));
  const toNext = level < FLEX_LEVELS.length ? FLEX_STEP - (n % FLEX_STEP) : 0;
  return { item, n, level, toNext, back, off, doneToday, weekCount, yesterday, target: 2 };
}

// ---------- Ayuda: explicación de la primera vez, diccionario y pautas ----------
export const INTRO = [
  ['Cada día te dice qué toca', 'Una sesión de fuerza (la A o la B) o salir a caminar. No hay días fijos: entrenas cuando puedas.'],
  ['3 sesiones de fuerza por semana', 'Nunca dos días seguidos: el día después toca caminar para que el cuerpo se recupere.'],
  ['Te guía paso a paso', 'En cada ejercicio verás cómo se hace, un vídeo, qué peso usar y cuánto descansar. El descanso lo cuenta la app y vibra al acabar.'],
  ['Apunta cada serie', 'Las repeticiones, el peso y cuántas más podrías haber hecho. Con eso, la app sabe cuándo subirte el peso.'],
  ['Si algo no se entiende', 'En Ajustes tienes un diccionario con las palabras del entrenamiento, explicadas con sencillez.'],
];

// Papá: versión aún más corta y sencilla
export const INTRO_LITE = [
  ['Cada día te dice qué toca', 'Una sesión de fuerza (la A o la B) o salir a andar. No hay días fijos: entrenas cuando puedas.'],
  ['2 sesiones de fuerza por semana', 'Nunca dos días seguidos. Si entrenas con Mari y te apetece, puedes hacer una 3.ª.'],
  ['Anda cada día', '30 minutos a buen ritmo, también los días de fuerza. Al volver, pulsa "He andado hoy".'],
  ['Te guía paso a paso', 'En cada ejercicio verás cómo se hace, un vídeo y qué peso usar. El descanso lo cuenta la app.'],
  ['Apunta cada serie', 'Las repeticiones y el peso ya vienen puestos: si has hecho eso, solo pulsa "Apuntar serie". La app te sube el peso cuando toca.'],
  ['Si te tienes que ir', 'Pulsa la ✕ de arriba: la app guarda por dónde ibas y sigues cuando vuelvas.'],
];
// Lourdes: sesiones cortas, sin obligaciones
export const INTRO_FLEX = [
  ['Entrenas cuando puedas', 'No hay días fijos ni obligaciones. Lo ideal serían 2 sesiones por semana, pero cada una cuenta.'],
  ['Sesiones cortas', 'Unos 20 minutos, en casa y sin material. Si un día vas muy justa de tiempo, elige la versión exprés de 10 minutos.'],
  ['En circuito', 'Haces los 5 ejercicios seguidos, con 30 segundos de descanso entre uno y otro, y luego repites la vuelta.'],
  ['Si algo molesta', 'Pulsa "Me molesta" y pasas al siguiente ejercicio. Mejor saltarse uno que forzar.'],
  ['Subes de nivel', 'Cada 6 sesiones, la app te pone un poco más: más vueltas o más repeticiones. Tarde lo que tarde.'],
];
export const intro = () => (isLite() ? INTRO_LITE : isFlex() ? INTRO_FLEX : INTRO);
const GLOSARIO_FLEX = [
  ['Vuelta', 'Hacer los 5 ejercicios del circuito una vez, uno detrás de otro. "3 vueltas" quiere decir que repites el circuito 3 veces.'],
  ['Nivel', 'Cada 6 sesiones subes de nivel: primero 2 vueltas, luego 3, y después más repeticiones. No importa cuánto tardes en hacerlas.'],
  ['Versión exprés', 'Para los días con muy poco tiempo: una sola vuelta, unos 10 minutos. Mejor eso que nada.'],
];
export const glosario = () => (isLite() ? GLOSARIO.filter(([k]) => k !== 'Margen' && k !== 'Equilibrio y agilidad')
  : isFlex() ? [...GLOSARIO.filter(([k]) => !['Margen', 'Equilibrio y agilidad', 'Peso por mano', 'Cómo sube el peso', 'Semana suave', 'Sesión de reenganche', 'Serie'].includes(k)), ...GLOSARIO_FLEX]
  : GLOSARIO);

export const GLOSARIO = [
  ['Serie', 'Un grupo de repeticiones seguidas, sin parar. "2 series de 12-15" quiere decir: haces entre 12 y 15 repeticiones, descansas y lo repites otra vez.'],
  ['Repetición', 'Hacer el movimiento una vez completo: por ejemplo, bajar y subir en la sentadilla.'],
  ['Descanso', 'La pausa entre series. La app lo cuenta por ti y vibra al acabar. Aprovecha para beber agua.'],
  ['Margen', 'Cuántas repeticiones más podrías haber hecho al terminar la serie, sin perder la buena postura. "Margen 3-4" quiere decir: para cuando creas que aún podrías hacer 3 o 4 más. No hay que llegar al límite.'],
  ['Peso por mano', 'El peso de cada mancuerna. "4 kg por mano" quiere decir que cada mancuerna pesa 4 kg.'],
  ['Cómo sube el peso', 'El objetivo es llegar a 15 repeticiones en todas las series. Cuando lo consigas, la app te subirá un poco el peso y volverás a hacer 12. Y así, poco a poco.'],
  ['Semana suave', 'Cada pocas semanas toca una semana más tranquila (menos series y el mismo peso) para que el cuerpo se recupere y luego rinda más.'],
  ['Calentamiento', 'Movimientos suaves al empezar, para preparar las articulaciones y los músculos antes de hacer fuerza.'],
  ['Estiramientos', 'Al terminar, para relajar los músculos. Mantén cada uno 30 segundos, sin rebotes y respirando hondo.'],
  ['Pruebas', 'Unas mediciones sencillas al principio y al final del plan para ver cuánto has mejorado.'],
  ['Sesión de reenganche', 'Si pasas una semana o más sin entrenar, la app te pone una sesión más suave para volver sin pasarte.'],
  ['Equilibrio y agilidad', 'Ejercicios cortos que ayudan a moverte con más seguridad en el día a día y a no perder estabilidad.'],
];

export const PAUTAS = [
  'Descansa entre 60 y 90 segundos entre series: la app lo cuenta por ti.',
  'Suelta el aire al hacer la fuerza y cógelo al volver. Nunca aguantes la respiración durante la serie.',
  'Si notas un dolor raro, que no es el cansancio normal del músculo, para ese ejercicio y pasa al siguiente: para eso está el botón "Me molesta".',
  'Bebe agua durante el entrenamiento: no más de 2 o 3 series sin beber.',
  'Para perder peso, además de entrenar, hace falta cuidar la alimentación: comer algo menos de lo que gastas.',
];

// Respuestas a "¿cuántas más podrías haber hecho?" y el valor que usa la app para decidir el peso
export const MARGIN = [[0, 'Ninguna'], [2, '1-2'], [4, '3-4'], [6, '5 o más']];
export const marginLabel = (v) => (MARGIN.find(([x]) => x === v) || MARGIN.reduce((a, b) => (Math.abs(b[0] - v) < Math.abs(a[0] - v) ? b : a)))[1];
