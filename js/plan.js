// Plan de entrenamiento: ejercicios, sesiones por fase y semana, descargas, tests y modo exámenes.
import { EX_SALUD } from './salud.js';

export const EQUIP = {
  barra: { label: 'Barra', inc: 2.5 },
  mancuernas: { label: 'Mancuernas (por mano)', inc: 2 },
  maquina: { label: 'Máquina o polea', inc: 5 },
};

// Ejercicios con progresión de peso o de repeticiones
export const EX = {
  sentadilla: { name: 'Sentadilla trasera', equip: 'barra', start: 40 },
  rumano: { name: 'Peso muerto rumano', equip: 'barra', start: 50 },
  bulgara: { name: 'Sentadilla búlgara con mancuernas', equip: 'mancuernas', start: 8, side: 'por pierna' },
  femoral: { name: 'Curl femoral en máquina', equip: 'maquina', start: null },
  nordico: { name: 'Curl nórdico', bodyweight: true },
  gemelo: { name: 'Gemelo de pie', equip: 'maquina', start: null },
  press: { name: 'Press de banca con mancuernas', equip: 'mancuernas', start: 16 },
  jalon: { name: 'Jalón al pecho', equip: 'maquina', start: 50 },
  remo: { name: 'Remo con mancuerna a una mano', equip: 'mancuernas', start: 18, side: 'por lado' },
  militar: { name: 'Press militar sentado con mancuernas', equip: 'mancuernas', start: 12 },
  facepull: { name: 'Face pull en polea', equip: 'maquina', start: null },
  pallof: { name: 'Pallof press en polea', equip: 'maquina', start: null, side: 'por lado' },
  trapbar: { name: 'Peso muerto con barra hexagonal', equip: 'barra', start: 60 },
  zancada: { name: 'Zancada caminando con mancuernas', equip: 'mancuernas', start: 12, side: 'pasos por pierna' },
  zancadaLateral: { name: 'Zancada lateral con mancuernas', equip: 'mancuernas', start: null, side: 'por lado' },
  flexiones: { name: 'Flexiones', bodyweight: true },
  dominadas: { name: 'Dominadas + negativas', bodyweight: true },
  // ---- En casa con mancuernas y banco (llevan su propio historial de pesos) ----
  sentadillaDb: { name: 'Sentadilla con mancuernas', equip: 'mancuernas', start: null },
  rumanoDb: { name: 'Peso muerto rumano con mancuernas', equip: 'mancuernas', start: null },
  pesoMuertoDb: { name: 'Peso muerto con mancuernas', equip: 'mancuernas', start: null },
  gemeloDb: { name: 'Gemelo a una pierna con mancuerna', equip: 'mancuernas', start: null, side: 'por pierna' },
  pulloverDb: { name: 'Pullover con mancuerna en el banco', equip: 'mancuernas', start: null },
  remoDos: { name: 'Remo inclinado con dos mancuernas', equip: 'mancuernas', start: null },
  pajaros: { name: 'Pájaros con mancuernas', equip: 'mancuernas', start: null },
  zancadaAtras: { name: 'Zancada atrás con mancuernas', equip: 'mancuernas', start: null, side: 'por pierna' },
  puenteIsquio: { name: 'Puente de isquios a una pierna (talón en el banco)', bodyweight: true, side: 'por pierna' },
  toques: { name: 'Plancha con toques de hombro', bodyweight: true, side: 'en total' },
  // ---- Sin material (como mucho, una mochila con peso) ----
  sentadillaMochila: { name: 'Sentadilla con mochila (pausa 2 s abajo)', bodyweight: true },
  rumanoUna: { name: 'Peso muerto rumano a una pierna con mochila', bodyweight: true, side: 'por pierna' },
  bulgaraMochila: { name: 'Sentadilla búlgara con mochila', bodyweight: true, side: 'por pierna' },
  curlToalla: { name: 'Curl de isquios deslizando con toalla', bodyweight: true },
  gemeloUna: { name: 'Gemelo a una pierna en un escalón', bodyweight: true, side: 'por pierna' },
  zancadaAtrasMochila: { name: 'Zancada atrás con mochila', bodyweight: true, side: 'por pierna' },
  zancadaLatMochila: { name: 'Zancada lateral con mochila', bodyweight: true, side: 'por lado' },
  flexCasa: { name: 'Flexiones (con mochila si te sobran)', bodyweight: true },
  remoMesa: { name: 'Remo invertido bajo una mesa', bodyweight: true },
  remoMochila: { name: 'Remo a una mano con mochila', bodyweight: true, side: 'por lado' },
  pica: { name: 'Flexiones en pica', bodyweight: true },
  ytw: { name: 'Y-T-W tumbado boca abajo', bodyweight: true, side: 'de cada letra' },
  // ---- Plan salud (perfil de Mari): sus ejercicios están en salud.js ----
  ...EX_SALUD,
};

// Sitios donde se puede entrenar: fuerza (gimnasio, en casa con mancuernas, sin material) y carrera (pista, calle)
export const PLACES = {
  str: [['gym', 'Gimnasio'], ['db', 'Mancuernas'], ['home', 'Sin material']],
  run: [['track', 'Pista'], ['street', 'Calle']],
};
export const isRun = (code) => ['J', 'T', 'V', 'E3'].includes(code);

export const DAY_NAMES = { L: 'Lunes', X: 'Miércoles', J: 'Jueves', V: 'Viernes', S: 'Sábado' };
export const DAY_INDEX = { L: 0, X: 2, J: 3, V: 4, S: 5 }; // 0 = lunes

// ---------- Calentamientos y vueltas a la calma ----------
const ck = (title, minutes, items) => ({
  type: 'checklist', title, minutes,
  items: items.map(([name, qty, note]) => ({ name, qty, note: note || '' })),
});

const WU = {
  piernas: () => ck('Calentamiento', 15, [
    ['Bici estática suave', '5 min', 'Que puedas hablar sin esfuerzo'],
    ['Movilidad de tobillo (rodilla a la pared)', '2 × 10 por lado', 'Talón pegado al suelo'],
    ["World's greatest stretch", '2 × 5 por lado', 'Lento y controlado'],
    ['Puente de glúteo', '2 × 12', 'Aprieta arriba 1 segundo'],
    ['Pasos laterales con banda elástica', '2 × 10 pasos por lado', 'Rodillas hacia fuera'],
    ['Saltitos de tobillo (pogo)', '2 × 15', 'Contacto corto con el suelo'],
  ]),
  superior: () => ck('Calentamiento', 12, [
    ['Remo ergómetro suave', '5 min', 'Ritmo cómodo'],
    ['Aperturas con banda elástica', '2 × 15', 'Brazos estirados, junta las escápulas'],
    ['Rotación externa con banda', '2 × 12 por lado', 'Codo pegado al cuerpo'],
    ['Flexiones escapulares', '2 × 10', 'Solo se mueven los omóplatos'],
    ['Series previas del press con mancuernas', '1 × 10 con 10 kg', 'Justo antes del press'],
  ]),
  pista: () => ck('Calentamiento', 20, [
    ['Trote suave', '8 min', 'Ritmo de conversación'],
    ['Balanceo de pierna adelante y atrás', '10 por lado', 'Apoyado en una valla'],
    ['Balanceo de pierna lateral', '10 por lado', 'Apoyado en una valla'],
    ['Zancada con giro de tronco', '5 por lado', 'Gira hacia la pierna de delante'],
    ['Skipping bajo', '2 × 21,5 m', 'Salida del 100 m → 2.ª marca de vallas. Pasos cortos y rápidos'],
    ['Skipping alto', '2 × 21,5 m', 'Salida → 2.ª marca. Rodillas a la altura de la cadera'],
    ['Talones al glúteo', '2 × 21,5 m', 'Salida → 2.ª marca. Tobillo relajado'],
    ['Desplazamiento lateral', '2 × 21,5 m', 'Salida → 2.ª marca. 1 hacia cada lado'],
    ['Progresivos', '3 × 55,5 m', 'Salida → 6.ª marca. Al 60, 70 y 80 %. Vuelta andando'],
  ]),
  completo: () => ck('Calentamiento', 12, [
    ['Remo ergómetro suave', '5 min', 'Ritmo cómodo'],
    ['Movilidad de cadera 90/90', '2 × 6 por lado', 'Tronco recto'],
    ['Gato-camello', '2 × 8', 'Lento, vértebra a vértebra'],
    ['Aperturas con banda elástica', '2 × 15', 'Junta las escápulas'],
    ['Saltos de tijera', '2 × 20', 'Para subir pulsaciones'],
  ]),
  corto: () => ck('Calentamiento', 8, [
    ['Bici estática suave', '4 min', 'Ritmo cómodo'],
    ["World's greatest stretch", '1 × 5 por lado', 'Lento y controlado'],
    ['Aperturas con banda elástica', '1 × 15', 'Junta las escápulas'],
    ['Puente de glúteo', '1 × 12', 'Aprieta arriba 1 segundo'],
  ]),
  rodaje: () => ck('Calentamiento', 10, [
    ['Trote suave', '5 min', 'Ritmo de conversación'],
    ['Balanceo de pierna adelante y atrás', '10 por lado', ''],
    ['Balanceo de pierna lateral', '10 por lado', ''],
    ['Progresivos', '2 × 55,5 m', 'Salida del 100 m → 6.ª marca de vallas. Vuelta andando'],
  ]),
};

const CD = {
  piernas: () => ck('Vuelta a la calma', 10, [
    ['Bici muy suave', '3 min'], ['Cuádriceps de pie', '30 s por lado'], ['Isquiotibiales', '30 s por lado'],
    ['Flexor de cadera (de rodillas)', '30 s por lado'], ['Glúteo (postura del 4)', '30 s por lado'],
    ['Gemelo en la pared', '30 s por lado'], ['Aductores en mariposa', '30 s'],
  ]),
  superior: () => ck('Vuelta a la calma', 8, [
    ['Bici muy suave', '3 min'], ['Pectoral en el marco de una puerta', '30 s por lado'],
    ['Dorsal apoyado en un banco', '30 s'], ['Hombro cruzado', '30 s por lado'],
    ['Tríceps', '30 s por lado'], ['Postura del niño', '30 s'],
  ]),
  pista: () => ck('Vuelta a la calma', 10, [
    ['Trote muy suave', '5 min'], ['Isquiotibiales', '30 s por lado'], ['Cuádriceps', '30 s por lado'],
    ['Flexor de cadera', '30 s por lado'], ['Gemelo', '30 s por lado'], ['Glúteo', '30 s por lado'],
    ['Aductores', '30 s por lado'],
  ]),
  completo: () => ck('Vuelta a la calma', 8, [
    ['Bici o remo muy suave', '3 min'], ['Isquiotibiales', '30 s por lado'], ['Cuádriceps', '30 s por lado'],
    ['Flexor de cadera', '30 s por lado'], ['Glúteo', '30 s por lado'], ['Aductores', '30 s'],
    ['Pectoral', '30 s por lado'], ['Dorsal', '30 s'],
  ]),
  corto: () => ck('Vuelta a la calma', 5, [
    ['Bici muy suave', '2 min'], ['Isquiotibiales', '30 s por lado'], ['Cuádriceps', '30 s por lado'],
    ['Pectoral', '30 s por lado'], ['Dorsal', '30 s'],
  ]),
  rodaje: () => ck('Vuelta a la calma', 8, [
    ['Andar', '5 min'], ['Isquiotibiales', '30 s por lado'], ['Cuádriceps', '30 s por lado'],
    ['Gemelo', '30 s por lado'], ['Flexor de cadera', '30 s por lado'], ['Glúteo', '30 s por lado'],
  ]),
};

// ---------- Constructores de pasos ----------
const str = (key, sets, repMin, repMax, rir, rest, restText, note = '', extra = {}) =>
  ({ type: 'strength', key, sets, repMin, repMax, rir, rest, restText, note, ...extra });

const pw = (name, sets, reps, rest, note = '', extra = {}) =>
  ({ type: 'power', name, sets, reps, rest, note, ...extra });

const hold = (name, sets, sec, rest, note = '', side = true) =>
  ({ type: 'hold', name, sets, sec, rest, note, side });

const sprint = (name, o) => ({
  type: 'sprint', name, rpe: true, seriesRest: 0,
  tip: o.distance === '5-10-5' ? TIP_5105 : String(o.distance).includes('+') ? TIP_FLYING : TIP_STAND, ...o,
});

// Intervalos guiados: bloques × repeticiones de trabajo/descanso
const intervals = (name, o) => ({ type: 'intervals', name, warmup: 0, reps: 1, setRest: 0, ...o });

const STATIONS = [
  { name: 'Swing con kettlebell', note: '16 kg (de prueba). El impulso sale de la cadera, no de los brazos' },
  { name: 'Remo ergómetro', note: 'Lo más fuerte que puedas mantener' },
  { name: 'Saltos laterales a una pierna (skater)', note: 'Cambio de dirección lateral, como en el pádel' },
  { name: 'Cuerdas de batalla', note: 'Ondas alternas' },
  { name: 'Escaladores', note: 'Cadera baja' },
];
const circuit = (rounds, work, rest, roundRest) =>
  ({ type: 'circuit', name: 'Circuito', rounds, work, rest, roundRest, stations: STATIONS, rpeTarget: 8 });

// Referencias fijas: recta del 100 m, marcas de las vallas del 100 m (13 m y luego cada 8,5 m), calle 4
const PLACE = {
  acc20: 'Calle 4. Salida del 100 m → 2.ª marca de vallas (21,5 m)',
  c5105: 'Centro: línea entre la calle 4 y la 5. Extremos: borde interior de la calle 1 y borde exterior de la calle 8 (4 calles ≈ 5 m)',
  m30: 'Calle 4. Salida del 100 m → 3.ª marca de vallas (30 m)',
  flying: 'Calle 4. Aceleras de la salida del 100 m a la 3.ª marca (30 m) y cronometras de la 3.ª a la 5.ª marca (17 m)',
};
const TIP_STAND = 'Sal parado, con el pie adelantado justo detrás de la línea. Para el cronómetro al pasar la marca, no antes';
const TIP_FLYING = 'Pulsa Salir justo al pasar la 3.ª marca, ya lanzado, y para al pasar la 5.ª';
const TIP_5105 = 'Pulsa Salir al arrancar desde el centro y para al cruzar el centro al final';

function rirFor(phase, week) {
  if (phase === 'vuelta') return 3;
  if (phase === 'base') return week <= 4 ? 3 : 2;
  return 2;
}

// ---------- Sesiones por día ----------
function lunes(phase, week, o) {
  const r = rirFor(phase, week);
  const nordic = (sets, min, max, fmin, fmax) => o.useFemoral
    ? str('femoral', sets, fmin, fmax, r, 90, '90 s', 'Bajada lenta, 3 segundos', { swap: 'nordico' })
    : { type: 'bodyweight', key: 'nordico', sets, repMin: min, repMax: max, rir: null, rest: 120, restText: '2 min',
      note: 'Talones sujetos. Baja lo más lento que puedas y frena con las manos al final', swap: 'femoral' };
  let main;
  if (phase === 'vuelta') {
    main = [
      pw('Salto al cajón', 3, 4, 90, 'Máxima intención al saltar y caída suave. Bájate andando'),
      str('sentadilla', 3, 8, 10, 3, 150, '2-3 min', 'Antes: barra vacía × 10 y 30 kg × 5'),
      str('rumano', 3, 6, 8, 3, 120, '2 min', 'Cadera atrás, barra pegada a las piernas'),
      str('bulgara', 3, 8, 10, 3, 90, '90 s', 'Tronco ligeramente inclinado'),
      str('femoral', 2, 10, 12, 3, 90, '90 s', 'Bajada lenta, 3 segundos'),
      hold('Plancha Copenhague (versión corta)', 2, 20, 45, 'Previene lesiones de aductor, muy típicas en fútbol'),
      str('gemelo', 2, 12, 15, 2, 60, '60 s', 'Pausa abajo y arriba', { rirText: '2-3' }),
      hold('Plancha lateral', 2, 30, 45, 'Cuerpo en línea recta'),
    ];
  } else if (phase === 'base') {
    main = [
      pw('Salto al cajón', 4, 4, 90, 'Cajón más alto. Caída suave y bájate andando'),
      str('sentadilla', 4, 6, 8, r, 150, '2-3 min', 'Series previas: barra vacía × 10 y 2 series progresivas × 5'),
      str('rumano', 4, 6, 8, r, 120, '2 min', 'Cadera atrás, barra pegada a las piernas'),
      str('bulgara', 3, 8, 10, r, 90, '90 s', 'Tronco ligeramente inclinado'),
      nordic(3, 4, 6, 10, 12),
      hold('Plancha Copenhague (versión corta)', 3, 25, 45, 'Previene lesiones de aductor'),
      str('gemelo', 3, 12, 15, r, 60, '60 s', 'Pausa abajo y arriba'),
      hold('Plancha lateral', 3, 35, 45, 'Cuerpo en línea recta'),
    ];
  } else {
    main = [
      pw('Salto horizontal a pies juntos', 4, 3, 90, 'Caída estable, aguanta 1 segundo'),
      pw('Saltos laterales a una pierna', 3, 4, 60, 'Cambio de dirección explosivo, como en el pádel', { side: true }),
      str('sentadilla', 4, 4, 6, r, 180, '3 min', 'Justo después de cada serie: 3 saltos verticales máximos'),
      str('rumano', 3, 6, 8, r, 120, '2 min', 'Cadera atrás, barra pegada a las piernas'),
      str('bulgara', 3, 6, 8, r, 90, '90 s', 'Tronco ligeramente inclinado'),
      nordic(3, 5, 7, 8, 10),
      hold('Plancha Copenhague (versión larga)', 3, 20, 45, 'Apoyo en el pie: más difícil'),
      str('gemelo', 3, 12, 15, r, 60, '60 s', 'Pausa abajo y arriba'),
      hold('Plancha lateral', 3, 40, 45, 'Cuerpo en línea recta'),
    ];
  }
  return { code: 'L', title: 'Piernas + saltos', subtitle: 'Fuerza de piernas, saltos y core', minutes: 75,
    steps: [WU.piernas(), ...main, CD.piernas()] };
}

function miercoles(phase, week) {
  const r = rirFor(phase, week);
  const elbow = 'Si notas el hormigueo hacia el meñique, para y apúntalo en las notas';
  let main, bike;
  if (phase === 'vuelta') {
    main = [
      str('press', 3, 10, 12, 3, 120, '2 min', elbow),
      str('jalon', 3, 6, 8, 3, 120, '2 min', 'Barra al pecho sin balancearte'),
      str('remo', 3, 8, 10, 3, 90, '90 s', 'Tira con el codo hacia la cadera'),
      str('militar', 3, 8, 10, 3, 90, '90 s', 'Sin arquear la espalda'),
      str('facepull', 2, 12, 15, 2, 60, '60 s', 'Salud del hombro', { rirText: '2-3' }),
      str('pallof', 2, 10, 12, null, 60, '60 s', 'Core que resiste el giro'),
    ];
    bike = intervals('Intervalos en bici', { warmup: 180, sets: 6, work: 30, rest: 90, workLabel: 'Fuerte', restLabel: 'Suave',
      rpeTarget: 8, desc: '6 × (30 s fuerte / 90 s suave)', note: 'Duro pero sosteniendo el ritmo en los 6 bloques' });
  } else if (phase === 'base') {
    const n = week === 3 ? 4 : week === 4 ? 5 : 6;
    main = [
      str('press', 4, 8, 10, r, 120, '2 min', elbow),
      str('jalon', 4, 6, 8, r, 120, '2 min', 'Barra al pecho sin balancearte'),
      str('remo', 3, 8, 10, r, 90, '90 s', 'Tira con el codo hacia la cadera'),
      str('militar', 3, 8, 10, r, 90, '90 s', 'Sin arquear la espalda'),
      str('facepull', 2, 12, 15, r, 60, '60 s', 'Salud del hombro'),
      str('pallof', 2, 10, 12, null, 60, '60 s', 'Core que resiste el giro'),
    ];
    bike = intervals('Intervalos en bici', { warmup: 180, sets: n, work: 180, rest: 120, workLabel: 'Fuerte (RPE 7-8)', restLabel: 'Suave',
      rpeTarget: 8, desc: `${n} × (3 min a RPE 7-8 / 2 min suave)`, note: 'Ritmo duro pero constante' });
  } else {
    const blocks = week <= 9 ? 2 : 3;
    main = [
      pw('Lanzamiento de balón medicinal de pecho contra la pared', 3, 5, 60, 'Explosivo, recoge y repite'),
      str('press', 4, 6, 8, r, 150, '2-3 min', elbow),
      str('jalon', 4, 5, 7, r, 120, '2 min', 'Barra al pecho sin balancearte'),
      str('remo', 3, 8, 10, r, 90, '90 s', 'Tira con el codo hacia la cadera'),
      str('militar', 3, 6, 8, r, 120, '2 min', 'Sin arquear la espalda'),
      str('facepull', 2, 12, 15, r, 60, '60 s', 'Salud del hombro'),
      str('pallof', 2, 10, 12, null, 60, '60 s', 'Core que resiste el giro'),
    ];
    bike = intervals('Intervalos en bici', { warmup: 180, sets: blocks, reps: 6, work: 30, rest: 30, setRest: 180,
      workLabel: 'Muy fuerte (RPE 9)', restLabel: 'Suave', rpeTarget: 9,
      desc: `${blocks} bloques de 6 × (30 s a RPE 9 / 30 s suave), 3 min entre bloques`, note: 'Lo más parecido al ritmo de un partido' });
  }
  return { code: 'X', title: 'Tren superior + intervalos', subtitle: 'Fuerza de tren superior y bici', minutes: 75,
    steps: [WU.superior(), ...main, bike, CD.superior()] };
}

function jueves(phase, week) {
  let main;
  const i1515 = (blocks, min, rpe) => intervals('Intermitente 15-15', { sets: blocks, reps: min * 2, work: 15, rest: 15, setRest: 180,
    workLabel: 'Rápido', restLabel: 'Trote suave', rpeTarget: rpe,
    desc: `${blocks} × ${min} min (15 s rápido / 15 s trote suave), 3 min entre bloques`, note: 'Imita el ritmo de un partido' });
  if (phase === 'vuelta') {
    main = [
      sprint('Aceleraciones', { series: 1, reps: 6, distance: '21,5 m', intensity: '90 %', recovery: 80, recoveryText: 'Vuelta andando + 60 s',
        place: PLACE.acc20, note: 'Salida con un pie adelantado, cuerpo inclinado los primeros pasos' }),
      sprint('Cambios de dirección 5-10-5', { series: 1, reps: 4, distance: '5-10-5', intensity: '90 %', recovery: 90, recoveryText: '90 s',
        place: PLACE.c5105, note: 'Toca la línea con la mano en cada giro' }),
      sprint('Sprints repetidos', { series: 2, reps: 5, distance: '30 m', intensity: '90 %', recovery: 25, recoveryText: '25 s', seriesRest: 240,
        place: PLACE.m30, note: 'El objetivo es que el último sprint se parezca al primero' }),
      i1515(2, 6, 8),
    ];
  } else if (phase === 'base') {
    main = [
      sprint('Aceleraciones', { series: 1, reps: 8, distance: '21,5 m', intensity: '95 %', recovery: 80, recoveryText: 'Vuelta andando + 60 s',
        place: PLACE.acc20, note: 'Salida con un pie adelantado, cuerpo inclinado los primeros pasos' }),
      sprint('Cambios de dirección 5-10-5', { series: 1, reps: 6, distance: '5-10-5', intensity: '90-95 %', recovery: 90, recoveryText: '90 s',
        place: PLACE.c5105, note: 'Toca la línea con la mano en cada giro' }),
      sprint('Sprints repetidos', { series: 3, reps: 5, distance: '30 m', intensity: '90 %', recovery: 25, recoveryText: '25 s', seriesRest: 240,
        place: PLACE.m30, note: 'El objetivo es que el último sprint se parezca al primero' }),
      i1515(2, week <= 4 ? 8 : 10, 8),
    ];
  } else {
    main = [
      sprint('Aceleraciones', { series: 1, reps: 6, distance: '21,5 m', intensity: '100 %', recovery: 80, recoveryText: 'Vuelta andando + 60 s',
        place: PLACE.acc20, note: 'Máxima velocidad desde parado' }),
      sprint('Sprint lanzado', { series: 1, reps: 5, distance: '30 + 17 m', intensity: '100 %', recovery: 150, recoveryText: '2-3 min',
        place: PLACE.flying, note: 'Velocidad máxima. Relajado en la zona rápida' }),
      sprint('Cambios de dirección 5-10-5', { series: 1, reps: 6, distance: '5-10-5', intensity: '100 %', recovery: 90, recoveryText: '90 s',
        place: PLACE.c5105, note: 'Cronométralo: es tu referencia de agilidad' }),
      sprint('Sprints repetidos', { series: 3, reps: 6, distance: '30 m', intensity: '100 %', recovery: 20, recoveryText: '20 s', seriesRest: 240,
        place: PLACE.m30, note: 'El objetivo es que el último sprint se parezca al primero' }),
      i1515(2, 8, 9),
    ];
  }
  return { code: 'J', title: 'Velocidad y sprints repetidos', subtitle: 'Pista', minutes: 75,
    steps: [WU.pista(), ...main, CD.pista()] };
}

function viernes(phase, week) {
  const min = phase === 'base' ? (week === 3 ? 25 : week === 4 ? 30 : 35) : 30;
  const prog = phase === 'base' ? 4 : 6;
  return { code: 'V', title: 'Pista aeróbica', subtitle: 'Rodaje y progresivos', minutes: 50,
    steps: [WU.rodaje(),
      intervals('Rodaje continuo', { sets: 1, work: min * 60, rest: 0, workLabel: 'Rodaje a RPE 5-6', restLabel: '', rpeTarget: 6,
        desc: `${min} min a ritmo de conversación (RPE 5-6)`, note: 'Suave: mañana toca cuerpo completo' }),
      pw('Progresivos de técnica', prog, 1, 60, 'Salida del 100 m → 9.ª marca de vallas, acelerando poco a poco. Vuelta andando', { unit: '81 m' }),
      CD.rodaje()] };
}

function sabado(phase, week) {
  const r = rirFor(phase, week);
  let main, circ;
  const dom = { type: 'dominadas', key: 'dominadas', sets: 3, rest: 120, restText: '2 min',
    note: 'Negativas: sube con un salto desde un banco y baja en unos 4 segundos' };
  const flex = { type: 'bodyweight', key: 'flexiones', sets: 3, repMin: 10, repMax: 15, rir: 3, rest: 90, restText: '90 s',
    note: 'Cuerpo recto. Si molesta el codo, apúntalo' };
  if (phase === 'vuelta') {
    main = [
      pw('Lanzamiento rotacional de balón medicinal contra la pared', 3, 5, 60, 'Balón de 4-6 kg. Gira desde la cadera', { side: true }),
      str('trapbar', 3, 6, 8, 3, 150, '2-3 min', 'Empuja el suelo y mantén el pecho alto'),
      dom,
      str('zancada', 3, 8, 10, 3, 90, '90 s', 'Rodilla alineada con el pie'),
      flex,
    ];
    circ = circuit(3, 40, 20, 90);
  } else if (phase === 'base') {
    main = [
      pw('Lanzamiento rotacional de balón medicinal contra la pared', 3, 6, 60, 'Balón de 4-6 kg. Gira desde la cadera', { side: true }),
      str('trapbar', 4, 6, 8, r, 150, '2-3 min', 'Empuja el suelo y mantén el pecho alto'),
      dom,
      str('zancada', 3, 8, 10, r, 90, '90 s', 'Rodilla alineada con el pie'),
      { ...flex, rir: r },
    ];
    circ = week <= 4 ? circuit(4, 40, 20, 90) : circuit(4, 45, 15, 90);
  } else {
    main = [
      pw('Lanzamiento rotacional de balón medicinal contra la pared', 3, 6, 60, 'Balón más pesado que en la fase base', { side: true }),
      str('trapbar', 4, 4, 6, r, 180, '3 min', 'Empuja el suelo y mantén el pecho alto'),
      dom,
      str('zancadaLateral', 3, 8, 10, r, 90, '90 s', 'Empieza con algo menos de peso que en la zancada caminando'),
      { ...flex, rir: r },
    ];
    circ = week <= 9 ? circuit(4, 45, 15, 60) : circuit(5, 45, 15, 60);
  }
  return { code: 'S', title: 'Cuerpo completo + circuito', subtitle: 'Fuerza y alta intensidad', minutes: 75,
    steps: [WU.completo(), ...main, circ, CD.completo()] };
}

function tests() {
  return { code: 'T', title: 'Tests', subtitle: 'Velocidad, agilidad y sprints repetidos', minutes: 60,
    steps: [WU.pista(),
      sprint('Test · sprint 30 m', { series: 1, reps: 2, distance: '30 m', intensity: '100 %', recovery: 180, recoveryText: '3 min',
        place: PLACE.m30, note: 'Dos intentos. Cuenta el mejor', test: 'sprint30', rpe: false }),
      sprint('Test · 5-10-5', { series: 1, reps: 2, distance: '5-10-5', intensity: '100 %', recovery: 180, recoveryText: '3 min',
        place: PLACE.c5105, note: 'Dos intentos. Cuenta el mejor', test: 'agility', rpe: false }),
      sprint('Test · 6 × 30 m', { series: 1, reps: 6, distance: '30 m', intensity: '100 %', recovery: 20, recoveryText: '20 s',
        place: PLACE.m30, note: 'Descansa 5 min antes de empezar. Máximo en cada sprint', test: 'rsa', rpe: false }),
      CD.pista()] };
}

const BUILDERS = { L: lunes, X: miercoles, J: jueves, V: viernes, S: sabado };

// ---------- Descarga ----------
function deload(session) {
  const half = (n) => Math.max(1, Math.ceil(n / 2));
  const steps = session.steps.map((s) => {
    const c = { ...s, deload: true };
    switch (s.type) {
      case 'strength': case 'bodyweight': case 'dominadas':
        c.sets = Math.min(2, half(s.sets)); if (s.rir !== null && s.type !== 'dominadas') { c.rir = 4; c.rirText = '4'; } break;
      case 'hold': c.sets = Math.min(2, half(s.sets)); break;
      case 'power': c.sets = half(s.sets); break;
      case 'sprint':
        if (s.series > 1) c.series = half(s.series); else c.reps = half(s.reps);
        c.intensity = '85-90 %'; break;
      case 'intervals':
        if (s.sets > 1) c.sets = half(s.sets); else if (s.reps > 1) c.reps = half(s.reps); else c.work = Math.round(s.work / 2);
        c.desc = s.desc + ' · descarga: la mitad'; break;
      case 'circuit': c.rounds = half(s.rounds); break;
    }
    return c;
  });
  return { ...session, steps, subtitle: 'Descarga · ' + session.subtitle, deload: true };
}

// ---------- Calendario del ciclo ----------
// Semana 0 arranque · 1-2 vuelta · 3-6 base · 7 descarga · 8-11 rendimiento · 12 descarga (+ tests)
export function weekInfo(w) {
  if (w < 0) return { week: w, phase: 'antes', label: 'Antes de empezar', cycle: 1, cw: w };
  let cycle = 1, cw = w;
  if (w > 12) { cycle = 2 + Math.floor((w - 13) / 10); cw = 3 + ((w - 13) % 10); }
  let phase, label;
  if (cw === 0) { phase = 'vuelta'; label = 'Semana 0 · arranque'; }
  else if (cw <= 2) { phase = 'vuelta'; label = 'Fase de vuelta'; }
  else if (cw <= 6) { phase = 'base'; label = 'Fase base'; }
  else if (cw === 7) { phase = 'descarga'; label = 'Descarga'; }
  else if (cw <= 11) { phase = 'rend'; label = 'Fase de rendimiento'; }
  else { phase = 'descarga'; label = 'Descarga + tests'; }
  return { week: w, cw, cycle, phase, label, base: cw === 7 ? 'base' : cw === 12 ? 'rend' : phase };
}

export function daysForWeek(w, days) {
  const info = weekInfo(w);
  if (info.phase === 'antes') return [];
  const list = ['L', 'X', 'J', 'S'];
  if (days === 5 && info.cw >= 3) list.splice(3, 0, 'V');
  return list;
}

// Semana con tests (la 2 del primer ciclo y la 12 de cada ciclo)
export function isTestWeek(w) {
  const info = weekInfo(w);
  return info.cw === 12 || (info.cw === 2 && info.cycle === 1);
}

export function buildSession(w, code, opts = {}) {
  const info = weekInfo(w);
  if (code === 'T') return tests();
  if (info.phase === 'descarga') {
    const refWeek = info.cw === 7 ? 6 : 11;
    return deload(BUILDERS[code](info.base, refWeek, opts));
  }
  return BUILDERS[code](info.phase, info.cw, opts);
}

// Fase y semana de contenido de una semana del plan (las descargas usan la semana anterior como base)
function contentOf(w) {
  const info = weekInfo(Math.max(0, w));
  let phase = info.phase === 'descarga' ? info.base : info.phase;
  let week = info.phase === 'descarga' ? (info.cw === 7 ? 6 : 11) : info.cw;
  if (phase === 'antes') { phase = 'vuelta'; week = 1; }
  return { info, phase, week };
}

// ---------- Vuelta tras un parón largo (2 semanas con el contenido de la fase de vuelta, sin tests) ----------
export function buildReturn(rw, code, opts = {}) {
  const s = BUILDERS[code]('vuelta', rw, opts);
  return { ...s, subtitle: 'Vuelta tras parón · ' + s.subtitle };
}

// ---------- Semanas cortas: cuerpo completo A y B ----------
// Toman los ejercicios, series y repeticiones de la fase en curso, así que la progresión de pesos es la misma.
export function buildShort(letter, w, opts = {}, rw = 0) {
  const { info, phase, week } = rw ? { info: { phase: 'vuelta' }, phase: 'vuelta', week: rw } : contentOf(w);
  const L = BUILDERS.L(phase, week, opts), X = BUILDERS.X(phase, week, opts), S = BUILDERS.S(phase, week, opts);
  const by = (sess, f) => sess.steps.find(f);
  const three = (st) => ({ ...st, sets: Math.min(3, st.sets) });
  let session;
  if (letter === 'A') {
    session = { code: 'A', title: 'Cuerpo completo A', subtitle: 'Semana corta · fuerza y bici', minutes: 70,
      steps: [WU.completo(),
        by(L, (s) => s.type === 'power'),
        three(by(L, (s) => s.key === 'sentadilla')),
        three(by(X, (s) => s.key === 'press')),
        three(by(X, (s) => s.key === 'jalon')),
        by(L, (s) => s.type === 'hold' && s.name.includes('Copenhague')),
        by(X, (s) => s.type === 'intervals'),
        CD.completo()] };
  } else {
    session = { code: 'B', title: 'Cuerpo completo B', subtitle: 'Semana corta · fuerza y circuito', minutes: 70,
      steps: [WU.completo(),
        by(S, (s) => s.type === 'power'),
        three(by(S, (s) => s.key === 'trapbar')),
        by(S, (s) => s.type === 'dominadas'),
        three(by(X, (s) => s.key === 'remo')),
        by(L, (s) => s.key === 'nordico' || s.key === 'femoral'),
        by(S, (s) => s.type === 'circuit'),
        CD.completo()] };
  }
  return info.phase === 'descarga' ? deload(session) : session;
}

// ---------- Sesión de reenganche (tras 7-27 días sin entrenar) ----------
// Una serie menos, RIR +1 y en pista menos repeticiones y sin sprints al máximo.
export function reengage(session) {
  const less = (n, min = 1) => Math.max(min, n - 1);
  const third = (n) => Math.max(1, Math.round(n * 2 / 3));
  const steps = session.steps.map((s) => {
    const c = { ...s, re: true };
    switch (s.type) {
      case 'strength': case 'bodyweight':
        c.sets = less(s.sets, 2);
        if (s.rir !== null && s.rir !== undefined) { c.rir = s.rir + 1; c.rirText = String(s.rir + 1); }
        break;
      case 'dominadas': c.sets = less(s.sets, 2); break;
      case 'hold': c.sets = less(s.sets); break;
      case 'power': c.sets = less(s.sets, 2); break;
      case 'sprint':
        if (s.test) break;
        if (s.series > 1) c.series = less(s.series); else c.reps = third(s.reps);
        c.intensity = '85-90 %'; break;
      case 'intervals':
        if (s.sets > 1) { c.sets = third(s.sets); c.desc = `${s.desc} · reenganche: solo ${c.sets} bloque${c.sets > 1 ? 's' : ''}`; }
        else if (s.reps > 1) { c.reps = third(s.reps); c.desc = `${s.desc} · reenganche: solo ${Math.round(c.reps / 2)} min`; }
        else { c.work = Math.round(s.work * 2 / 3 / 60) * 60; c.desc = `${s.desc} · reenganche: solo ${c.work / 60} min`; }
        break;
      case 'circuit': c.rounds = less(s.rounds); break;
    }
    return c;
  });
  return { ...session, steps, subtitle: 'Reenganche · ' + session.subtitle, re: true };
}

// ---------- Modo exámenes ----------
function findStep(phase, week, code, key, opts) {
  return BUILDERS[code](phase, week, opts).steps.find((s) => s.key === key || s.name === key);
}

export function buildExam(n, w, opts = {}) {
  const { phase, week } = contentOf(w);
  const pick = (code, key, sets) => ({ ...findStep(phase, week, code, key, opts), sets });
  if (n === 1) {
    return { code: 'E1', title: 'Exámenes · cuerpo completo', subtitle: 'Modo exámenes', minutes: 45, exam: true,
      steps: [WU.corto(), pick('L', 'sentadilla', 3), pick('X', 'press', 3), pick('X', 'jalon', 3),
        { ...hold('Plancha Copenhague', 2, 20, 45, 'Previene lesiones de aductor') }, circuit(2, 40, 20, 90), CD.corto()] };
  }
  if (n === 2) {
    return { code: 'E2', title: 'Exámenes · cuerpo completo + cardio', subtitle: 'Modo exámenes', minutes: 45, exam: true,
      steps: [WU.corto(), pick('S', 'trapbar', 3), pick('X', 'remo', 3), pick('X', 'militar', 3), pick('S', 'dominadas', 3),
        intervals('Intervalos en bici', { sets: 5, work: 60, rest: 60, workLabel: 'Fuerte (RPE 8)', restLabel: 'Suave', rpeTarget: 8,
          desc: '5 × (1 min fuerte / 1 min suave)', note: '10 minutos en total' }), CD.corto()] };
  }
  return { code: 'E3', title: 'Exámenes · carrera (opcional)', subtitle: 'Modo exámenes', minutes: 45, exam: true,
    steps: [WU.pista(),
      sprint('Sprints repetidos', { series: 2, reps: 5, distance: '30 m', intensity: '90 %', recovery: 25, recoveryText: '25 s', seriesRest: 240,
        place: PLACE.m30, note: 'El objetivo es que el último sprint se parezca al primero' }),
      intervals('Intermitente 15-15', { sets: 1, reps: 16, work: 15, rest: 15, workLabel: 'Rápido', restLabel: 'Trote suave', rpeTarget: 8,
        desc: '8 min (15 s rápido / 15 s trote suave)', note: 'Imita el ritmo de un partido' }),
      CD.pista()] };
}

// Lista de pasos de un intervalo guiado: [{label, sec, kind}]
export function intervalPhases(s) {
  const out = [];
  if (s.warmup) out.push({ label: 'Suave para entrar en calor', sec: s.warmup, kind: 'rest' });
  for (let b = 0; b < s.sets; b++) {
    for (let r = 0; r < s.reps; r++) {
      const tag = s.reps > 1 ? `bloque ${b + 1} de ${s.sets} · ${r + 1}/${s.reps}` : (s.sets > 1 ? `${b + 1} de ${s.sets}` : '');
      out.push({ label: s.workLabel, sec: s.work, kind: 'work', tag });
      const lastRep = r === s.reps - 1, lastSet = b === s.sets - 1;
      if (lastRep && lastSet) break;
      if (lastRep && s.setRest) out.push({ label: 'Descanso entre bloques', sec: s.setRest, kind: 'rest' });
      else if (s.rest) out.push({ label: s.restLabel, sec: s.rest, kind: 'rest', tag });
    }
  }
  return out;
}

export function circuitPhases(s) {
  const out = [];
  for (let r = 0; r < s.rounds; r++) {
    s.stations.forEach((st, i) => {
      out.push({ label: st.name, sec: s.work, kind: 'work', tag: `vuelta ${r + 1} de ${s.rounds} · estación ${i + 1}/${s.stations.length}`, round: r });
      const last = i === s.stations.length - 1;
      if (!last) out.push({ label: 'Cambio: ' + s.stations[i + 1].name, sec: s.rest, kind: 'rest', round: r });
      else if (r < s.rounds - 1) out.push({ label: 'Descanso entre vueltas', sec: s.roundRest, kind: 'rest', round: r });
    });
  }
  return out;
}

// ---------- Entrenar fuera del gimnasio o de la pista ----------
// Cada ejercicio tiene su sustituto con el mismo objetivo; se mantienen series, RIR y descansos de la fase.
// db = en casa con mancuernas y banco · home = sin material (mochila como mucho) · street = correr en la calle
const LEGS = [12, 20], UPPER = [10, 15]; // repeticiones sin material
const SUB = {
  sentadilla: { db: ['sentadillaDb'], home: ['sentadillaMochila', LEGS] },
  rumano: { db: ['rumanoDb'], home: ['rumanoUna', LEGS] },
  bulgara: { db: ['bulgara'], home: ['bulgaraMochila', LEGS] },
  femoral: { db: ['puenteIsquio', [8, 12]], home: ['curlToalla', UPPER] },
  nordico: { db: ['puenteIsquio', [8, 12]], home: ['curlToalla', UPPER] },
  gemelo: { db: ['gemeloDb'], home: ['gemeloUna', LEGS] },
  trapbar: { db: ['pesoMuertoDb'], home: ['rumanoUna', LEGS] },
  zancada: { db: ['zancadaAtras'], home: ['zancadaAtrasMochila', LEGS] },
  zancadaLateral: { db: ['zancadaLateral'], home: ['zancadaLatMochila', LEGS] },
  press: { db: ['press'], home: ['flexCasa', UPPER] },
  jalon: { db: ['pulloverDb'], home: ['remoMesa', UPPER] },
  dominadas: { db: ['remoDos', [8, 10]], home: ['remoMesa', UPPER] },
  remo: { db: ['remo'], home: ['remoMochila', UPPER] },
  militar: { db: ['militar'], home: ['pica', UPPER] },
  facepull: { db: ['pajaros'], home: ['ytw', UPPER] },
  pallof: { db: ['toques', [10, 16]], home: ['toques', [10, 16]] },
};
const SUB_NOTE = {
  sentadillaDb: 'Mancuernas colgando a los lados. Si te sobra peso, baja en 3 s y haz una pausa abajo',
  rumanoDb: 'Mancuernas pegadas a los muslos, cadera atrás',
  pesoMuertoDb: 'Mancuernas a los lados, empuja el suelo y sube recto',
  gemeloDb: 'Puntera en un escalón y la mancuerna en la mano del mismo lado',
  pulloverDb: 'Tumbado en el banco: trabaja la espalda, como el jalón',
  remoDos: 'Inclinado con la espalda recta: lleva los codos hacia la cadera',
  pajaros: 'Inclinado, brazos casi rectos: abre hasta la altura de los hombros. Peso ligero',
  zancadaAtras: 'Paso atrás alternando piernas: cabe en poco espacio',
  sentadillaMochila: 'Mochila a la espalda, bien pegada. Baja en 3 s y aguanta 2 s abajo',
  rumanoUna: 'Mochila en la mano contraria a la pierna de apoyo. Apóyate en la pared si pierdes el equilibrio',
  bulgaraMochila: 'Pie de atrás en una silla o el sofá, mochila a la espalda',
  curlToalla: 'Boca arriba, talones sobre una toalla en suelo liso: sube la cadera y lleva los talones hacia ti',
  gemeloUna: 'En un escalón o el borde de una puerta. Con la mochila puesta si te sobra',
  zancadaAtrasMochila: 'Paso atrás alternando piernas, mochila a la espalda',
  zancadaLatMochila: 'Mochila delante del pecho. Paso lateral amplio',
  flexCasa: 'Si haces más de 15 fácil, ponte la mochila a la espalda',
  remoMesa: 'Tumbado bajo una mesa resistente, agarra el borde y sube el pecho hacia ella con el cuerpo recto',
  remoMochila: 'Apoya una mano y una rodilla en una silla y tira de la mochila hacia la cadera',
  pica: 'Cadera arriba (forma de V invertida): baja la cabeza entre las manos. Es el sustituto del press militar',
  ytw: 'Boca abajo, frente en el suelo: sube los brazos en Y, luego en T y luego en W, juntando las escápulas',
  toques: 'En plancha alta, toca el hombro contrario sin que la cadera se mueva',
  puenteIsquio: 'Boca arriba, talón de una pierna en el banco: sube la cadera empujando con el talón',
};
const POWER_SUB = {
  'Salto al cajón': { db: ['Salto vertical máximo', 'En el patio. Caída suave con las rodillas flexionadas'],
    home: ['Sentadilla explosiva hasta puntillas', 'Sube lo más rápido que puedas hasta ponerte de puntillas, sin despegar los pies'] },
  'Salto horizontal a pies juntos': { db: ['Salto vertical máximo', 'En el patio. Caída suave con las rodillas flexionadas'],
    home: ['Sentadilla explosiva hasta puntillas', 'Sube lo más rápido que puedas hasta ponerte de puntillas, sin despegar los pies'] },
  'Saltos laterales a una pierna': { home: ['Zancada lateral explosiva', 'Sin salto: vuelve al centro empujando lo más rápido que puedas'] },
  'Lanzamiento de balón medicinal de pecho contra la pared': { db: ['Flexiones explosivas', 'Empuja tan fuerte que las manos se despeguen del suelo'],
    home: ['Flexiones explosivas', 'Empuja tan fuerte que las manos se despeguen del suelo'] },
  'Lanzamiento rotacional de balón medicinal contra la pared': { db: ['Leñador con mancuerna', 'Gira desde la cadera, rápido arriba y controlado abajo'],
    home: ['Leñador con mochila', 'Gira desde la cadera, rápido arriba y controlado abajo'] },
};
const STATIONS_AWAY = {
  db: [
    { name: 'Swing con mancuerna', note: 'Agarra la mancuerna por un extremo. El impulso sale de la cadera' },
    { name: 'Sentadilla con press', note: 'Mancuernas en los hombros: baja y, al subir, empújalas hacia arriba' },
    { name: 'Saltos laterales a una pierna (skater)', note: 'Cambio de dirección lateral, como en el pádel' },
    { name: 'Escaladores', note: 'Cadera baja' },
    { name: 'Burpees sin salto', note: 'Al subir, ponte de pie sin saltar' },
  ],
  home: [
    { name: 'Sentadilla rápida con mochila', note: 'Rápido pero con buen recorrido' },
    { name: 'Burpees sin salto', note: 'Al subir, ponte de pie sin saltar' },
    { name: 'Paso lateral rápido', note: 'Dos pasos a cada lado, bajo y rápido' },
    { name: 'Escaladores', note: 'Cadera baja' },
    { name: 'Flexiones', note: 'Con las rodillas apoyadas si hace falta para no parar' },
  ],
};
// Calentamientos y vueltas a la calma: lo que necesita máquina o banda
const ITEM_SUB = {
  'Bici estática suave': ['Skipping suave en el sitio', 'Ritmo cómodo'],
  'Remo ergómetro suave': ['Skipping suave en el sitio', 'Ritmo cómodo'],
  'Bici muy suave': ['Marcha en el sitio muy suave', ''],
  'Bici o remo muy suave': ['Marcha en el sitio muy suave', ''],
  'Pasos laterales con banda elástica': ['Sentadilla lateral lenta', 'Cadera atrás, pecho alto'],
  'Aperturas con banda elástica': ['Aperturas de brazos sin banda', 'Abre los brazos y junta las escápulas 1 s'],
  'Rotación externa con banda': ['Rotación externa tumbado de lado', 'Con una botella de agua en la mano'],
};
const ITEM_SUB_HOME = {
  'Saltos de tijera': ['Rodillas al pecho alternas de pie', 'Para subir pulsaciones'],
  'Series previas del press con mancuernas': ['Flexiones fáciles con las manos en una silla', 'Justo antes de las flexiones'],
  'Dorsal apoyado en un banco': ['Dorsal apoyado en una silla', ''],
};
const STREET_PLACE = 'Un tramo recto, llano y sin tráfico: un parque, un camino de tierra o una calle peatonal';
const STREET_5105 = 'Marca el centro y un punto a 5 m a cada lado (unos 7 pasos andando): una piedra, una botella o una línea del suelo';
const STREET_DIST = { '21,5 m': '4 s', '30 m': '5 s', '30 + 17 m': '6 + 3 s' };

function adaptStep(st, place) {
  const c = { ...st };
  delete c.swap;
  if (place === 'street') {
    if (st.type === 'sprint') {
      c.street = true; c.rpe = true;
      if (STREET_DIST[st.distance]) c.distance = STREET_DIST[st.distance];
      c.place = st.distance === '5-10-5' ? STREET_5105 : STREET_PLACE;
      c.tip = st.distance === '30 + 17 m' ? 'Acelera poco a poco durante 6 s y da 3 s a tope. Pulsa Hecho al terminar'
        : st.distance === '5-10-5' ? 'Pulsa Hecho al volver al centro' : 'Sal parado y cuenta los segundos (o mira el móvil). Pulsa Hecho al terminar';
    } else if (st.type === 'power' && st.unit === '81 m') { c.unit = '15 s'; c.note = 'En un tramo recto, acelerando poco a poco. Vuelta andando'; }
    else if (st.type === 'checklist') {
      c.items = st.items.map((it) => {
        const x = { ...it };
        if (it.note === 'Apoyado en una valla') x.note = 'Apoyado en una pared o una farola';
        if (it.qty.includes('21,5 m')) { x.qty = it.qty.replace('21,5 m', '15 m (unos 20 pasos)'); x.note = it.note.replace(/^Salida.*?marca[^.]*\.\s*/, ''); }
        if (it.qty.includes('55,5 m')) { x.qty = it.qty.replace('55,5 m', '10-12 s'); x.note = it.note.replace(/^Salida.*?marca[^.]*\.\s*/, ''); }
        return x;
      });
    } else if (st.type === 'intervals') c.note = (st.note ? st.note + '. ' : '') + 'En un tramo recto y llano';
    return c;
  }
  const sub = SUB[st.key];
  if (sub && (st.type === 'strength' || st.type === 'bodyweight' || st.type === 'dominadas')) {
    const [key, range] = sub[place];
    const ex = EX[key];
    const rir = st.rir ?? (st.type === 'dominadas' ? 2 : null);
    const base = { ...c, key, note: SUB_NOTE[key] || st.note, rir, rirText: st.rirText && st.rir === rir ? st.rirText : undefined };
    delete base.pulls; delete base.neg; delete base.name;
    if (ex.bodyweight) {
      const [a, b] = range || [st.repMin, st.repMax];
      return { ...base, type: 'bodyweight', repMin: a, repMax: b };
    }
    return { ...base, type: 'strength', repMin: range ? range[0] : st.repMin, repMax: range ? range[1] : st.repMax };
  }
  if (st.type === 'power' && POWER_SUB[st.name]?.[place]) {
    const [name, note] = POWER_SUB[st.name][place];
    return { ...c, name, note, side: name.startsWith('Leñador') || name.startsWith('Zancada') ? true : st.side };
  }
  if (st.type === 'hold' && st.name.includes('Copenhague')) c.note = place === 'db' ? 'Rodilla o pie sobre el banco' : 'Rodilla o pie sobre una silla o el sofá';
  if (st.type === 'intervals' && st.name === 'Intervalos en bici') {
    c.name = 'Intervalos (skipping y escaladores)';
    c.note = 'Sin bici: en cada tramo fuerte alterna skipping en el sitio y escaladores; en los suaves, marcha en el sitio. Si puedes salir, hazlos corriendo con los mismos tiempos';
  }
  if (st.type === 'circuit') c.stations = STATIONS_AWAY[place];
  if (st.type === 'checklist') {
    c.items = st.items.map((it) => {
      const r = (place === 'home' && ITEM_SUB_HOME[it.name]) || ITEM_SUB[it.name];
      return r ? { ...it, name: r[0], note: r[1] } : it;
    });
  }
  return c;
}

export function adaptPlace(session, place) {
  if (!place || place === 'gym' || place === 'track') return session;
  const label = { db: 'En casa con mancuernas', home: 'En casa sin material', street: 'En la calle' }[place];
  const sub = place === 'street' ? session.subtitle.replace(/\bPista\b/, 'Carrera') : session.subtitle.replace(/ y bici\b/, ' e intervalos');
  return { ...session, place, steps: session.steps.map((st) => adaptStep(st, place)), subtitle: `${label} · ${sub}` };
}
