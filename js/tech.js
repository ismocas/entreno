// Técnica de cada ejercicio: cómo se hace y cómo es cada fase.
// tempo: resumen corto · steps: claves · phases: [fase, cómo]

export const NOTE_STRENGTH = 'Que las últimas repeticiones salgan más lentas es normal: sigue intentando subir rápido. Cuenta cada repetición mientras la técnica y el recorrido sean buenos, y para al llegar al RIR objetivo. Si la técnica se rompe, esa repetición no cuenta y la serie termina.';
export const NOTE_POWER = 'Cada repetición, al máximo. Si una sale claramente peor que las anteriores, termina la serie: una repetición lenta ya no entrena la potencia.';

const T = {
  // ---------- Fuerza ----------
  sentadilla: {
    tempo: 'Bajada 3 s · Subida explosiva',
    steps: ['Barra sobre los trapecios, no sobre el cuello. Agarre algo más ancho que los hombros',
      'Pies a la anchura de los hombros, puntas un poco hacia fuera',
      'Coge aire y aprieta el abdomen antes de bajar; suéltalo al terminar de subir',
      'Rodillas en la dirección de las puntas de los pies y talones siempre apoyados'],
    phases: [['Bajada (excéntrica)', '3 s, cadera atrás y abajo, hasta que los muslos queden paralelos al suelo o algo más'],
      ['Subida (concéntrica)', 'Explosiva: empuja el suelo con todo el pie; pecho y cadera suben a la vez']],
  },
  rumano: {
    tempo: 'Bajada 3 s · Subida potente',
    steps: ['De pie, barra agarrada a la anchura de los hombros, rodillas un poco flexionadas y fijas',
      'Espalda recta en todo momento y hombros hacia atrás', 'La barra baja pegada a los muslos y las tibias'],
    phases: [['Bajada (excéntrica)', '3 s llevando la cadera hacia atrás, hasta media tibia o hasta donde la espalda siga recta. Notarás estiramiento en los isquios'],
      ['Subida (concéntrica)', 'Potente, llevando la cadera adelante hasta quedar recto, sin echar la espalda hacia atrás arriba']],
  },
  bulgara: {
    tempo: 'Bajada 2-3 s · Subida explosiva',
    steps: ['Empeine del pie de atrás apoyado en un banco a la altura de la rodilla', 'Pie de delante a un paso largo del banco',
      'Tronco algo inclinado hacia delante, mancuernas colgando a los lados', 'Haz todas las repeticiones con una pierna y luego cambia'],
    phases: [['Bajada (excéntrica)', '2-3 s bajando recto hasta que la rodilla de atrás casi toque el suelo'],
      ['Subida (concéntrica)', 'Explosiva, empujando con el talón del pie de delante. La pierna de atrás solo apoya']],
  },
  femoral: {
    tempo: 'Flexión 1 s · pausa 1 s · Vuelta 3 s',
    steps: ['Ajusta la máquina para que la rodilla quede alineada con el eje de giro', 'Cadera pegada al banco todo el rato', 'Sin balanceos ni tirones'],
    phases: [['Flexión (concéntrica)', '1 s llevando los talones hacia el glúteo; aguanta 1 s arriba'],
      ['Vuelta (excéntrica)', '3 s controlando hasta casi estirar la pierna']],
  },
  nordico: {
    tempo: 'Bajada lo más lenta posible (3-5 s)',
    steps: ['De rodillas sobre una esterilla, con los talones sujetos (barra cargada, banco o compañero)',
      'Cuerpo recto de las rodillas a la cabeza, glúteos apretados', 'Manos delante del pecho para frenar la caída'],
    phases: [['Bajada (excéntrica)', 'Lo más lenta posible, 3-5 s, frenando con los isquios sin doblar la cadera'],
      ['Vuelta', 'Al final frena con las manos y empújate para volver arriba; no hace falta subir solo con las piernas']],
  },
  gemelo: {
    tempo: 'Subida 1 s · pausa · Bajada 2 s · pausa',
    steps: ['Puntas de los pies en un escalón o en la máquina, talones en el aire', 'Rodillas casi rectas', 'Recorrido completo, sin rebotes'],
    phases: [['Subida (concéntrica)', '1 s hasta ponerte de puntillas al máximo; aguanta 1 s'],
      ['Bajada (excéntrica)', '2 s hasta que el talón quede por debajo del escalón; aguanta 1 s estirado']],
  },
  press: {
    tempo: 'Bajada 3 s · Subida explosiva',
    steps: ['Tumbado en el banco, pies firmes en el suelo', 'Junta las escápulas y llévalas hacia abajo; mantenlas así toda la serie',
      'Codos a unos 45° del cuerpo, no abiertos en cruz: cuida hombro y codo', 'Muñecas rectas, mancuernas encima de los codos'],
    phases: [['Bajada (excéntrica)', '3 s hasta que las mancuernas lleguen a la altura del pecho'],
      ['Subida (concéntrica)', 'Explosiva, acercando un poco las mancuernas arriba, sin bloquear los codos de golpe']],
  },
  jalon: {
    tempo: 'Tirón explosivo · pausa 1 s · Vuelta 3 s',
    steps: ['Agarre algo más ancho que los hombros, muslos sujetos bajo el rodillo', 'Pecho alto e inclínate un poco hacia atrás',
      'Tira pensando en llevar los codos hacia abajo y atrás, no en las manos'],
    phases: [['Tirón (concéntrica)', 'Explosivo, hasta que la barra toque la parte alta del pecho; aguanta 1 s'],
      ['Vuelta (excéntrica)', '3 s controlando hasta estirar los brazos del todo']],
  },
  remo: {
    tempo: 'Tirón explosivo · pausa 1 s · Bajada 2-3 s',
    steps: ['Mano y rodilla del mismo lado en el banco, espalda plana y paralela al suelo', 'La mancuerna cuelga con el brazo estirado',
      'No gires el tronco para subir el peso'],
    phases: [['Tirón (concéntrica)', 'Explosivo, llevando el codo hacia la cadera; aguanta 1 s arriba'],
      ['Bajada (excéntrica)', '2-3 s hasta estirar el brazo y notar el estiramiento en la espalda']],
  },
  militar: {
    tempo: 'Subida explosiva · Bajada 2-3 s',
    steps: ['Sentado con el respaldo vertical y la espalda apoyada', 'Mancuernas a la altura de los hombros, palmas hacia delante',
      'Abdomen apretado, sin arquear la zona lumbar'],
    phases: [['Subida (concéntrica)', 'Explosiva, hasta casi estirar los brazos encima de la cabeza'],
      ['Bajada (excéntrica)', '2-3 s hasta la altura de los hombros']],
  },
  facepull: {
    tempo: 'Tirón 1 s · pausa 1-2 s · Vuelta 2 s',
    steps: ['Polea a la altura de la cara, con la cuerda', 'Pulgares hacia ti y un paso atrás para tener tensión', 'Codos altos, por encima de las manos'],
    phases: [['Tirón (concéntrica)', '1 s llevando la cuerda hacia la frente y separando las manos; aguanta 1-2 s juntando las escápulas'],
      ['Vuelta (excéntrica)', '2 s controlando hasta estirar los brazos']],
  },
  pallof: {
    tempo: 'Empuje · aguanta 2 s · Vuelta 2 s',
    steps: ['De lado a la polea, que queda a la altura del pecho', 'Pies a la anchura de los hombros, rodillas un poco flexionadas',
      'Agarre con las dos manos pegado al pecho'],
    phases: [['Empuje', 'Estira los brazos al frente y aguanta 2 s sin que el tronco ni la cadera giren'],
      ['Vuelta', '2 s volviendo al pecho. Haz todas de un lado y luego cambia']],
  },
  trapbar: {
    tempo: 'Subida explosiva · Bajada 2-3 s',
    steps: ['Dentro de la barra, pies a la anchura de la cadera', 'Agarra las asas con la cadera atrás, rodillas dobladas y pecho alto',
      'Espalda neutra; coge aire y aprieta el abdomen antes de subir'],
    phases: [['Subida (concéntrica)', 'Explosiva, "empujando el suelo" con las piernas hasta quedar recto'],
      ['Bajada (excéntrica)', '2-3 s controlada hasta que los discos rocen el suelo, sin rebotar']],
  },
  zancada: {
    tempo: 'Bajada 2 s · Subida explosiva',
    steps: ['Mancuernas a los lados, tronco recto', 'Paso largo hacia delante', 'Rodilla de delante alineada con el pie, sin irse hacia dentro'],
    phases: [['Bajada (excéntrica)', '2 s hasta que la rodilla de atrás casi toque el suelo'],
      ['Subida (concéntrica)', 'Explosiva, empujando con la pierna de delante y llevando la de atrás al siguiente paso']],
  },
  zancadaLateral: {
    tempo: 'Bajada 2 s · Vuelta explosiva',
    steps: ['Mancuernas a los lados o una sujeta delante del pecho', 'Paso lateral amplio, puntas mirando al frente',
      'La pierna que no se dobla queda estirada'],
    phases: [['Bajada (excéntrica)', '2 s llevando la cadera atrás sobre la pierna que se dobla, pecho alto'],
      ['Vuelta (concéntrica)', 'Explosiva, empujando con esa pierna hasta volver al centro']],
  },
  flexiones: {
    tempo: 'Bajada 2-3 s · Subida explosiva',
    steps: ['Manos algo más abiertas que los hombros', 'Cuerpo en bloque de cabeza a talones: glúteos y abdomen apretados',
      'Codos a unos 45° del cuerpo', 'Nivel 2: los pies apoyados sobre un banco'],
    phases: [['Bajada (excéntrica)', '2-3 s hasta que el pecho casi toque el suelo'],
      ['Subida (concéntrica)', 'Explosiva, hasta estirar los brazos']],
  },
  dominadas: {
    tempo: 'Subida al máximo · Bajada 3 s · Negativas 4 s',
    steps: ['Agarre con las palmas hacia delante, algo más abierto que los hombros', 'Empieza colgado con los brazos estirados y los hombros activos, no hundidos',
      'Sin balanceos ni patadas'],
    phases: [['Subida (concéntrica)', 'Lo más rápido que puedas, hasta que la barbilla pase la barra'],
      ['Bajada (excéntrica)', '3 s hasta estirar los brazos'],
      ['Negativas', 'Sube con un salto desde un banco y baja en unos 4 s, controlando todo el recorrido']],
  },

  // ---------- Potencia ----------
  'Salto al cajón': {
    power: true,
    steps: ['De pie frente al cajón, a medio paso', 'Elige una altura que superes con margen', 'Antes de saltar, baja rápido la cadera y lleva los brazos atrás'],
    phases: [['Impulso', 'Salta con todo: brazos arriba y extensión completa de cadera, rodillas y tobillos'],
      ['Caída', 'Aterriza suave sobre el cajón, con las dos piernas a la vez, en posición de media sentadilla. Bájate andando, nunca saltando']],
  },
  'Salto horizontal a pies juntos': {
    power: true,
    steps: ['Pies a la anchura de la cadera', 'Antes de saltar, lleva rápido los brazos y la cadera atrás'],
    phases: [['Impulso', 'Salta hacia delante lo más lejos posible, con un buen balanceo de brazos'],
      ['Caída', 'Aterriza con las dos piernas, rodillas flexionadas, y aguanta 1 s estable. Vuelve andando']],
  },
  'Saltos laterales a una pierna': {
    power: true,
    steps: ['Apoyado en una pierna, rodilla un poco flexionada', 'Cada salto de un lado al otro cuenta como 1'],
    phases: [['Impulso', 'Empuja de lado con fuerza, como en un cambio de dirección en el pádel'],
      ['Caída', 'Aterriza sobre la otra pierna y aguanta 1 s estable, rodilla alineada con el pie']],
  },
  'Lanzamiento rotacional de balón medicinal contra la pared': {
    power: true,
    steps: ['De lado a la pared, a 1-2 m, balón a la altura de la cadera', 'Pies a la anchura de los hombros, rodillas un poco flexionadas'],
    phases: [['Carga', 'Gira el tronco hacia atrás llevando el balón a la cadera de atrás'],
      ['Lanzamiento', 'Explosivo: el giro empieza en pies y cadera, sigue el tronco y terminan los brazos. Recoge el balón y repite']],
  },
  'Lanzamiento de balón medicinal de pecho contra la pared': {
    power: true,
    steps: ['De frente a la pared, a 1-2 m, un pie algo adelantado', 'Balón pegado al pecho, codos abiertos'],
    phases: [['Lanzamiento', 'Empuja el balón contra la pared lo más fuerte que puedas, estirando los brazos'],
      ['Recepción', 'Recógelo amortiguando con los brazos y vuelve a lanzar']],
  },
  'Progresivos de técnica': {
    steps: ['Empieza trotando y acelera poco a poco', 'Llega al final a un 85-90 %, nunca al máximo', 'Postura alta y brazos sueltos'],
  },

  // ---------- Planchas ----------
  'Plancha Copenhague (versión corta)': {
    steps: ['De lado, apoyado en el antebrazo, codo debajo del hombro', 'Rodilla de la pierna de arriba apoyada sobre un banco; la de abajo, libre',
      'Sube la cadera hasta que el cuerpo quede recto'],
    phases: [['Aguante', 'Cuerpo recto y cadera alta el tiempo indicado. Respira normal']],
  },
  'Plancha Copenhague (versión larga)': {
    steps: ['De lado, apoyado en el antebrazo, codo debajo del hombro', 'Ahora apoyas el pie (no la rodilla) de la pierna de arriba sobre el banco: es más difícil',
      'Sube la cadera hasta que el cuerpo quede recto'],
    phases: [['Aguante', 'Cuerpo recto y cadera alta el tiempo indicado. Respira normal']],
  },
  'Plancha lateral': {
    steps: ['De lado, apoyado en el antebrazo, codo debajo del hombro', 'Pies uno encima del otro', 'Cuerpo en línea recta de la cabeza a los pies'],
    phases: [['Aguante', 'Cadera alta, sin dejarla caer. Respira normal']],
  },

  // ---------- Pista y cardio ----------
  'Aceleraciones': {
    steps: ['Salida de pie: pie fuerte delante y el peso sobre él', 'Cuerpo inclinado hacia delante los primeros pasos; ve enderezándote poco a poco',
      'Brazos potentes, de la cadera a la cara', 'Empuja el suelo hacia atrás en cada paso'],
  },
  'Sprints repetidos': {
    steps: ['Misma salida que en las aceleraciones', 'A partir de unos 10-15 m, cuerpo erguido y relajado', 'Mantén la técnica aunque llegue el cansancio: el objetivo es no perder velocidad'],
  },
  'Sprint lanzado': {
    steps: ['Acelera de forma progresiva hasta la 3.ª marca', 'En la zona cronometrada, a tope pero relajado: cara y hombros sueltos',
      'Pasos rápidos, con los apoyos debajo de la cadera'],
  },
  'Cambios de dirección 5-10-5': {
    steps: ['Empieza en el centro, de frente, con un pie a cada lado de la línea', 'Corre 5 m hacia un lado y toca la línea con la mano',
      'Gira y corre 10 m hacia el otro lado; toca la línea', 'Gira y vuelve al centro (5 m)', 'En cada giro, baja la cadera y frena con la pierna de fuera'],
  },
  'Intermitente 15-15': {
    steps: ['15 s rápido (un 85-90 %, no al máximo) y 15 s trotando suave', 'Corre por la calle 4: intenta cubrir la misma distancia en cada tramo rápido',
      'La app vibra al empezar cada parte'],
  },
  'Intervalos en bici': {
    steps: ['Ajusta la resistencia para llegar al RPE indicado', 'En los tramos suaves, pedalea muy suave sin parar', 'La app vibra al empezar cada parte'],
  },
  'Rodaje continuo': {
    steps: ['Ritmo en el que puedas hablar sin ahogarte', 'Pasos cortos y ligeros, postura alta'],
  },
  'Circuito': {
    steps: ['Pasa de una estación a la siguiente sin parar, siguiendo el temporizador', 'Intensidad alta pero manteniendo la técnica',
      'Toca cada estación para ver cómo se hace'],
  },

  // ---------- Estaciones del circuito ----------
  'Swing con kettlebell': {
    steps: ['Pies algo más abiertos que los hombros, kettlebell agarrada con las dos manos', 'Lleva la pesa entre las piernas empujando la cadera atrás, espalda recta',
      'Extiende la cadera de golpe: la pesa sube sola hasta la altura del pecho. Los brazos solo la guían'],
  },
  'Remo ergómetro': {
    steps: ['Al tirar: primero piernas, luego tronco y al final brazos', 'Al volver: brazos, tronco y piernas', 'Potencia en cada palada, sin prisa en la vuelta'],
  },
  'Saltos laterales a una pierna (skater)': {
    steps: ['Salta de lado de una pierna a la otra', 'Aterriza suave y estable antes del siguiente salto', 'Brazos acompañando, como un patinador'],
  },
  'Cuerdas de batalla': {
    steps: ['Pies a la anchura de los hombros, rodillas flexionadas, espalda recta', 'Ondas alternas rápidas que lleguen hasta el final de la cuerda'],
  },
  'Escaladores': {
    steps: ['Posición de plancha alta, manos debajo de los hombros', 'Lleva las rodillas al pecho alternando, rápido', 'Cadera baja y estable'],
  },
};

// Alias de nombres que comparten técnica
T['Plancha Copenhague'] = T['Plancha Copenhague (versión corta)'];
T['Test · sprint 30 m'] = T['Sprints repetidos'];
T['Test · 6 × 30 m'] = T['Sprints repetidos'];
T['Test · 5-10-5'] = T['Cambios de dirección 5-10-5'];

export function techFor(step) {
  return (step.key && T[step.key]) || T[step.name] || null;
}

// Explicación breve de los ejercicios de calentamiento y estiramientos
const HOW = {
  'Remo ergómetro': 'Al tirar: primero piernas, luego tronco y al final brazos. Al volver, al revés. Ritmo suave',
  'Movilidad de tobillo': 'En zancada frente a la pared, lleva la rodilla de delante hacia la pared sin levantar el talón. Aleja el pie si llegas con facilidad',
  "World's greatest stretch": 'Zancada larga y mano del lado de la pierna de atrás al suelo. Lleva el otro codo hacia el tobillo de delante y luego gira el tronco abriendo ese brazo hacia el techo',
  'Puente de glúteo': 'Boca arriba, rodillas dobladas y pies apoyados. Sube la cadera apretando los glúteos hasta alinear rodillas, cadera y hombros',
  'Pasos laterales con banda': 'Banda por encima de las rodillas o en los tobillos, medio agachado. Pasos laterales sin juntar los pies',
  'Saltitos de tobillo': 'Saltitos pequeños y rápidos con las piernas casi rectas, rebotando con los tobillos',
  'Aperturas con banda': 'Banda al frente a la altura del pecho, brazos estirados. Ábrela hasta que toque el pecho juntando las escápulas',
  'Rotación externa con banda': 'Codo pegado al costado y doblado a 90°. Gira el antebrazo hacia fuera sin despegar el codo',
  'Flexiones escapulares': 'En posición de flexión con los brazos estirados: deja bajar el pecho juntando las escápulas y luego empuja separándolas. Los codos no se doblan',
  'Series previas del press': 'Una serie ligera para calentar el movimiento antes de las series de verdad',
  'Balanceo de pierna adelante': 'Apoyado en una valla, balancea la pierna adelante y atrás, aumentando el recorrido poco a poco',
  'Balanceo de pierna lateral': 'De frente a la valla, balancea la pierna de un lado a otro por delante del cuerpo',
  'Zancada con giro de tronco': 'Zancada larga y, abajo, gira el tronco hacia el lado de la pierna de delante',
  'Skipping bajo': 'Pasos muy cortos y rápidos apoyando la parte delantera del pie, rodillas a poca altura',
  'Skipping alto': 'Sube las rodillas a la altura de la cadera, braceo coordinado y apoyos rápidos',
  'Talones al glúteo': 'Lleva los talones hacia el glúteo con un ritmo rápido, avanzando poco',
  'Desplazamiento lateral': 'De lado y medio agachado, pasos rápidos sin cruzar ni juntar los pies',
  'Progresivos': 'Empieza trotando y acelera poco a poco hasta llegar al % indicado al final',
  'Movilidad de cadera 90/90': 'Sentado con las dos piernas dobladas a 90° (una delante y otra al lado), gira las rodillas hacia el otro lado, sin usar las manos si puedes',
  'Gato-camello': 'A cuatro patas, redondea la espalda mirando al ombligo y luego húndela mirando al frente',
  'Saltos de tijera': 'Saltando, abre las piernas y sube los brazos; vuelve a juntarlos',
  'Cuádriceps': 'De pie, agarra el empeine y lleva el talón al glúteo, rodillas juntas',
  'Isquiotibiales': 'Pierna estirada sobre un apoyo bajo, espalda recta; inclínate desde la cadera',
  'Flexor de cadera': 'Rodilla de atrás en el suelo: aprieta el glúteo de esa pierna y lleva la cadera hacia delante',
  'Glúteo': 'Tumbado, tobillo sobre la rodilla contraria; tira de esa pierna hacia el pecho',
  'Gemelo': 'Manos en la pared, pierna de atrás estirada con el talón en el suelo; inclínate hacia la pared',
  'Aductores': 'Sentado, plantas de los pies juntas; deja caer las rodillas hacia fuera',
  'Pectoral': 'Antebrazo apoyado en el marco de una puerta a la altura del hombro; gira el cuerpo hacia el lado contrario',
  'Dorsal': 'De rodillas, codos sobre un banco; deja caer el pecho hacia el suelo',
  'Hombro cruzado': 'Lleva el brazo estirado cruzando el pecho y sujétalo con el otro',
  'Tríceps': 'Mano detrás de la cabeza; empuja suavemente el codo con la otra mano',
  'Postura del niño': 'De rodillas, siéntate sobre los talones y estira los brazos al frente con la frente en el suelo',
};

export function howFor(name) {
  const key = Object.keys(HOW).find((k) => name.startsWith(k));
  return key ? HOW[key] : '';
}
