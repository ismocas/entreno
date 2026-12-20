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
    steps: ['Acelera de forma progresiva (en pista, hasta la 3.ª marca; en la calle, durante 6 s)', 'En la zona rápida, a tope pero relajado: cara y hombros sueltos',
      'Pasos rápidos, con los apoyos debajo de la cadera'],
  },
  'Cambios de dirección 5-10-5': {
    steps: ['Empieza en el centro, de frente, con un pie a cada lado de la línea', 'Corre 5 m hacia un lado y toca la línea con la mano',
      'Gira y corre 10 m hacia el otro lado; toca la línea', 'Gira y vuelve al centro (5 m)', 'En cada giro, baja la cadera y frena con la pierna de fuera'],
  },
  'Intermitente 15-15': {
    steps: ['15 s rápido (un 85-90 %, no al máximo) y 15 s trotando suave', 'En pista, por la calle 4; fuera, en un tramo recto. Intenta cubrir la misma distancia en cada tramo rápido',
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

// ---------- En casa y en la calle ----------
const STR = (tempo, steps, down, up) => ({ tempo, steps, phases: [['Bajada (excéntrica)', down], ['Subida (concéntrica)', up]] });
Object.assign(T, {
  sentadillaDb: STR('Bajada 3 s · Subida explosiva', ['Una mancuerna en cada mano, colgando a los lados', 'Pies a la anchura de los hombros, pecho alto',
    'Si las mancuernas se te quedan cortas, haz una pausa de 2 s abajo'],
  '3 s hasta que los muslos queden paralelos al suelo', 'Explosiva, empujando el suelo con todo el pie'),
  rumanoDb: STR('Bajada 3 s · Subida potente', ['Mancuernas delante de los muslos, rodillas un poco flexionadas y fijas', 'Espalda recta todo el rato',
    'Las mancuernas bajan pegadas a las piernas'],
  '3 s llevando la cadera atrás hasta media tibia o hasta donde la espalda siga recta', 'Potente, llevando la cadera adelante hasta quedar recto'),
  pesoMuertoDb: STR('Subida explosiva · Bajada 2-3 s', ['Mancuernas a los lados de los pies', 'Cadera atrás, rodillas dobladas y pecho alto para agarrarlas',
    'Espalda neutra; coge aire y aprieta el abdomen antes de subir'],
  '2-3 s controlada hasta que las mancuernas rocen el suelo', 'Explosiva, empujando el suelo hasta quedar recto'),
  gemeloDb: { tempo: 'Subida 1 s · pausa · Bajada 2 s · pausa',
    steps: ['Puntera de un pie en un escalón, talón en el aire', 'Mancuerna en la mano del mismo lado; con la otra te apoyas en la pared', 'Rodilla casi recta'],
    phases: [['Subida (concéntrica)', '1 s hasta ponerte de puntillas al máximo; aguanta 1 s'], ['Bajada (excéntrica)', '2 s hasta que el talón quede por debajo del escalón']] },
  pulloverDb: { tempo: 'Bajada 3 s · Subida 2 s',
    steps: ['Tumbado en el banco, una mancuerna sujeta con las dos manos encima del pecho', 'Codos un poco doblados y fijos', 'Abdomen apretado para no arquear la espalda'],
    phases: [['Bajada (excéntrica)', '3 s llevando la mancuerna por detrás de la cabeza hasta notar estiramiento en la espalda'],
      ['Subida (concéntrica)', '2 s volviendo encima del pecho, tirando con la espalda, no con los brazos']] },
  remoDos: { tempo: 'Tirón explosivo · pausa 1 s · Bajada 2-3 s',
    steps: ['De pie, inclinado unos 45° con la espalda recta y las rodillas flexionadas', 'Una mancuerna en cada mano, brazos estirados'],
    phases: [['Tirón (concéntrica)', 'Explosivo, llevando los codos hacia la cadera; aguanta 1 s juntando las escápulas'],
      ['Bajada (excéntrica)', '2-3 s hasta estirar los brazos']] },
  pajaros: { tempo: 'Subida 1 s · pausa 1 s · Bajada 2 s',
    steps: ['Inclinado hacia delante con la espalda recta, o sentado en el banco con el pecho sobre los muslos', 'Brazos casi rectos y peso ligero'],
    phases: [['Subida', 'Abre los brazos hacia los lados hasta la altura de los hombros, juntando las escápulas; aguanta 1 s'], ['Bajada', '2 s controlando']] },
  zancadaAtras: STR('Bajada 2 s · Subida explosiva', ['Mancuernas a los lados, tronco recto', 'Da un paso largo hacia atrás alternando piernas',
    'Rodilla de delante alineada con el pie'],
  '2 s hasta que la rodilla de atrás casi toque el suelo', 'Explosiva, empujando con la pierna de delante hasta volver a juntar los pies'),
  puenteIsquio: { tempo: 'Subida 1 s · pausa 1 s · Bajada 3 s',
    steps: ['Boca arriba, talón de una pierna sobre el banco y la rodilla un poco doblada', 'La otra pierna, estirada hacia el techo', 'Brazos en el suelo para equilibrarte'],
    phases: [['Subida', 'Empuja con el talón y sube la cadera hasta alinearla con la rodilla y los hombros; aguanta 1 s'], ['Bajada', '3 s hasta casi tocar el suelo']] },
  toques: { tempo: 'Lento y controlado',
    steps: ['Plancha alta: manos debajo de los hombros y pies algo separados', 'Toca con una mano el hombro contrario y vuelve; luego la otra',
      'La cadera no se mueve ni gira: si se mueve, separa más los pies'] },
  sentadillaMochila: STR('Bajada 3 s · pausa 2 s · Subida explosiva', ['Mochila a la espalda con las dos asas, bien pegada', 'Pies a la anchura de los hombros',
    'Rodillas en la dirección de las puntas de los pies'],
  '3 s hasta que los muslos queden paralelos al suelo o algo más; aguanta 2 s abajo', 'Explosiva, empujando el suelo con todo el pie'),
  rumanoUna: STR('Bajada 3 s · Subida potente', ['De pie sobre una pierna, rodilla un poco flexionada', 'Mochila en la mano contraria a la pierna de apoyo',
    'La pierna libre se va hacia atrás alineada con el tronco. Apóyate en la pared con un dedo si hace falta'],
  '3 s inclinando el tronco hasta que quede casi paralelo al suelo, espalda recta', 'Potente, llevando la cadera adelante hasta quedar recto'),
  bulgaraMochila: STR('Bajada 2-3 s · Subida explosiva', ['Empeine del pie de atrás sobre una silla o el sofá', 'Mochila a la espalda',
    'Pie de delante a un paso largo; haz todas con una pierna y luego cambia'],
  '2-3 s bajando recto hasta que la rodilla de atrás casi toque el suelo', 'Explosiva, empujando con el talón del pie de delante'),
  curlToalla: { tempo: 'Talones hacia ti 1 s · Vuelta 3 s',
    steps: ['Boca arriba en suelo liso, talones sobre una toalla doblada', 'Sube la cadera y mantenla arriba toda la serie',
      'Si es muy difícil, hazlo bajando solo (vuelve a la posición doblando sin cadera)'],
    phases: [['Hacia ti', '1 s arrastrando los talones hacia el glúteo'], ['Vuelta', '3 s estirando las piernas sin dejar caer la cadera']] },
  gemeloUna: { tempo: 'Subida 1 s · pausa · Bajada 2 s · pausa',
    steps: ['Puntera de un pie en un escalón, talón en el aire', 'Apóyate en la pared para no perder el equilibrio', 'Con la mochila puesta si te sobra'],
    phases: [['Subida (concéntrica)', '1 s hasta ponerte de puntillas al máximo; aguanta 1 s'], ['Bajada (excéntrica)', '2 s hasta que el talón quede por debajo del escalón']] },
  zancadaAtrasMochila: STR('Bajada 2 s · Subida explosiva', ['Mochila a la espalda, tronco recto', 'Paso largo hacia atrás alternando piernas'],
    '2 s hasta que la rodilla de atrás casi toque el suelo', 'Explosiva, empujando con la pierna de delante'),
  zancadaLatMochila: STR('Bajada 2 s · Vuelta explosiva', ['Mochila sujeta delante del pecho', 'Paso lateral amplio, puntas al frente',
    'La pierna que no se dobla queda estirada'],
  '2 s llevando la cadera atrás sobre la pierna que se dobla', 'Explosiva, empujando hasta volver al centro'),
  flexCasa: STR('Bajada 2-3 s · Subida explosiva', ['Manos algo más abiertas que los hombros', 'Cuerpo en bloque de cabeza a talones',
    'Codos a unos 45° del cuerpo', 'Si haces más de 15 con facilidad, ponte la mochila a la espalda'],
  '2-3 s hasta que el pecho casi toque el suelo', 'Explosiva, hasta estirar los brazos'),
  remoMesa: { tempo: 'Tirón explosivo · pausa 1 s · Bajada 3 s',
    steps: ['Comprueba antes que la mesa es firme y no vuelca', 'Tumbado debajo, agarra el borde con las manos a la anchura de los hombros',
      'Cuerpo recto de talones a cabeza; con las rodillas dobladas es más fácil'],
    phases: [['Tirón (concéntrica)', 'Sube el pecho hacia la mesa llevando los codos hacia atrás; aguanta 1 s'], ['Bajada (excéntrica)', '3 s hasta estirar los brazos']] },
  remoMochila: { tempo: 'Tirón explosivo · pausa 1 s · Bajada 2-3 s',
    steps: ['Mano y rodilla de un lado apoyadas en una silla, espalda plana', 'La mochila cuelga de la otra mano'],
    phases: [['Tirón (concéntrica)', 'Explosivo, llevando el codo hacia la cadera; aguanta 1 s'], ['Bajada (excéntrica)', '2-3 s hasta estirar el brazo']] },
  pica: { tempo: 'Bajada 2-3 s · Subida explosiva',
    steps: ['Manos en el suelo y cadera arriba: el cuerpo forma una V invertida', 'Acerca los pies a las manos para que sea más difícil',
      'Con los pies sobre una silla es aún más difícil'],
    phases: [['Bajada (excéntrica)', '2-3 s llevando la cabeza hacia el suelo entre las manos'], ['Subida (concéntrica)', 'Explosiva, empujando hasta estirar los brazos']] },
  ytw: { tempo: 'Sube 1 s · aguanta 2 s · baja 1 s',
    steps: ['Boca abajo, frente apoyada en el suelo o en una toalla', 'Y: brazos estirados por delante en diagonal. T: en cruz. W: codos doblados junto al cuerpo',
      'Sube los brazos del suelo juntando las escápulas; pulgares hacia el techo'] },
  'Salto vertical máximo': { power: true,
    steps: ['Pies a la anchura de la cadera', 'Antes de saltar, baja rápido la cadera y lleva los brazos atrás'],
    phases: [['Impulso', 'Salta lo más alto que puedas, brazos arriba'], ['Caída', 'Aterriza suave con las rodillas flexionadas y aguanta 1 s estable']] },
  'Sentadilla explosiva hasta puntillas': { power: true,
    steps: ['Pies a la anchura de los hombros', 'Sin despegar los pies del suelo: no hay riesgo con el techo'],
    phases: [['Bajada', 'Controlada hasta media sentadilla'], ['Subida', 'Lo más rápido posible hasta ponerte de puntillas, como si fueras a saltar']] },
  'Zancada lateral explosiva': { power: true,
    steps: ['Paso lateral amplio, sin salto', 'Cada vuelta al centro cuenta como 1'],
    phases: [['Bajada', 'Controlada sobre la pierna que se dobla'], ['Vuelta', 'Empuja lo más rápido que puedas hasta volver al centro, como un cambio de dirección']] },
  'Flexiones explosivas': { power: true,
    steps: ['Posición de flexión, cuerpo en bloque', 'Con las rodillas apoyadas si aún no te despegas del suelo'],
    phases: [['Bajada', 'Controlada hasta casi tocar el suelo'], ['Subida', 'Empuja tan fuerte que las manos se despeguen; amortigua al caer']] },
  'Leñador con mancuerna': { power: true,
    steps: ['Mancuerna sujeta con las dos manos junto a la cadera de un lado', 'Pies a la anchura de los hombros'],
    phases: [['Subida', 'Explosiva, en diagonal hasta encima del hombro contrario, girando desde pies y cadera'], ['Bajada', 'Controlada, de vuelta a la cadera']] },
  'Intervalos (skipping y escaladores)': {
    steps: ['Tramos fuertes: alterna skipping en el sitio (rodillas altas) y escaladores', 'Tramos suaves: marcha en el sitio sin parar',
      'La app vibra al empezar cada parte'] },
  'Swing con mancuerna': { steps: ['Agarra la mancuerna por un extremo con las dos manos', 'Llévala entre las piernas empujando la cadera atrás, espalda recta',
    'Extiende la cadera de golpe: la mancuerna sube hasta la altura del pecho'] },
  'Sentadilla con press': { steps: ['Mancuernas a la altura de los hombros', 'Baja a sentadilla', 'Al subir, aprovecha el impulso para empujarlas hacia arriba'] },
  'Burpees sin salto': { steps: ['Manos al suelo y lleva los pies atrás hasta la plancha', 'Vuelve los pies hacia las manos', 'Ponte de pie sin saltar'] },
  'Sentadilla rápida con mochila': { steps: ['Mochila a la espalda', 'Sentadillas rápidas pero con buen recorrido'] },
  'Paso lateral rápido': { steps: ['Medio agachado', 'Dos pasos rápidos hacia un lado y dos hacia el otro, sin cruzar los pies'] },
});
T['Leñador con mochila'] = { ...T['Leñador con mancuerna'], steps: ['Mochila sujeta con las dos manos por las asas junto a la cadera de un lado', 'Pies a la anchura de los hombros'] };
T['Flexiones'] = T.flexiones;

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

Object.assign(HOW, {
  'Skipping suave en el sitio': 'Trote en el sitio subiendo un poco las rodillas, ritmo cómodo',
  'Marcha en el sitio': 'Camina en el sitio levantando las rodillas, muy suave',
  'Sentadilla lateral lenta': 'Pies muy abiertos: baja sobre una pierna llevando la cadera atrás y pasa a la otra sin subir del todo',
  'Aperturas de brazos sin banda': 'Brazos al frente a la altura del pecho: ábrelos hacia atrás juntando las escápulas y aguanta 1 s',
  'Rotación externa tumbado de lado': 'Tumbado de lado, codo pegado al costado y doblado a 90°: sube el antebrazo girando el hombro, con una botella en la mano',
  'Rodillas al pecho alternas de pie': 'De pie, sube una rodilla al pecho y luego la otra, a ritmo vivo',
  'Flexiones fáciles con las manos en una silla': 'Flexiones con las manos apoyadas en una silla: más fáciles, para calentar',
  'Dorsal apoyado en una silla': 'De rodillas, codos sobre una silla; deja caer el pecho hacia el suelo',
});

export function howFor(name) {
  const key = Object.keys(HOW).filter((k) => name.startsWith(k)).sort((a, b) => b.length - a.length)[0];
  return key ? HOW[key] : '';
}

// ---------- Plan salud (perfil de Mari): técnica explicada paso a paso ----------
// steps: pasos numerados · feel: dónde lo notas · care: cuidado con · easier: versión más fácil · video: vídeo de ejemplo
const yt = (id) => `https://youtube.com/shorts/${id}`;
export const TECH_SALUD = {
  mGoblet: {
    steps: ['De pie, con los pies un poco más abiertos que las caderas y las puntas algo hacia fuera',
      'Sujeta una mancuerna de pie, pegada al pecho, con las dos manos',
      'Baja como si fueras a sentarte en una silla: el culete hacia atrás y hacia abajo',
      'Baja hasta donde puedas con la espalda recta (lo ideal: muslos paralelos al suelo)',
      'Sube empujando el suelo con todo el pie'],
    feel: 'Muslos y glúteos', care: 'Que las rodillas no se vayan hacia dentro y que los talones no se despeguen del suelo',
    easier: 'Baja solo hasta rozar una silla, o hazla sin peso', video: yt('d_8xKB8qYVg'),
  },
  mRemo: {
    steps: ['Apoya en el banco la mano y la rodilla del mismo lado; la otra pierna, en el suelo',
      'Espalda recta, paralela al suelo, y la mirada hacia el suelo',
      'Con la otra mano coge la mancuerna, con el brazo estirado',
      'Tira llevando el codo hacia la cadera, pegado al cuerpo',
      'Baja despacio hasta estirar el brazo. Haz todas con un brazo y luego cambia'],
    feel: 'La espalda, por debajo del hombro, y la parte de atrás del brazo',
    care: 'No gires el tronco para subir el peso ni encojas el hombro hacia la oreja',
    easier: 'Menos peso y un recorrido más corto', video: yt('-RngKKzbEnI'),
  },
  mMilitar: {
    steps: ['Pon el respaldo del banco recto y siéntate con la espalda bien apoyada',
      'Sube las mancuernas a la altura de los hombros, con las palmas mirando al frente',
      'Empuja hacia arriba hasta casi estirar los brazos',
      'Baja despacio hasta la altura de los hombros'],
    feel: 'Hombros y parte de atrás del brazo', care: 'No arquees la espalda ni la despegues del respaldo. No choques las mancuernas arriba',
    easier: 'Menos peso, o un brazo cada vez', video: yt('IuR427toLXE'),
  },
  mRumano: {
    steps: ['De pie, con los pies a la anchura de las caderas y una mancuerna en cada mano delante de los muslos',
      'Dobla un poco las rodillas y déjalas así todo el rato',
      'Lleva el culete hacia atrás, como si cerraras una puerta con él, bajando el tronco con la espalda recta',
      'Las mancuernas bajan pegadas a las piernas, hasta debajo de las rodillas o hasta donde notes que estira la parte de atrás del muslo',
      'Vuelve arriba llevando la cadera hacia delante y apretando los glúteos'],
    feel: 'Parte de atrás de los muslos y glúteos. Nunca en la zona lumbar',
    care: 'La espalda siempre recta, sin redondearla. Si notas la zona lumbar, baja menos',
    easier: 'Menos recorrido o sin peso, mirándote de lado en un espejo', video: yt('SAdzug-v7D0'),
  },
  mPuente: {
    steps: ['Tumbada boca arriba, con las rodillas dobladas y los pies apoyados a la anchura de las caderas',
      'Pon la mancuerna sobre la cadera y sujétala con las dos manos',
      'Sube la cadera apretando los glúteos hasta que rodillas, cadera y hombros queden en línea',
      'Aguanta 1 segundo arriba y baja despacio'],
    feel: 'Glúteos', care: 'No arquees la espalda arriba: lo que sube es el glúteo, no la zona lumbar',
    easier: 'Sin mancuerna', video: yt('HbCT4VFqGnE'),
  },
  mZancada: {
    steps: ['De pie, con una mano en la pared o en una silla si lo necesitas',
      'Da un paso largo hacia atrás con una pierna',
      'Baja recta hasta que la rodilla de atrás casi toque el suelo',
      'Vuelve empujando con el talón de la pierna de delante. Alterna las piernas'],
    feel: 'Muslos y glúteos, sobre todo de la pierna de delante',
    care: 'Que la rodilla de delante no se vaya hacia dentro y el tronco quede recto',
    easier: 'Paso más corto, bajando menos y siempre apoyada', video: yt('8xtGoDqX4c8'),
  },
  mPress: {
    steps: ['Tumbada en el banco plano, con los pies firmes en el suelo',
      'Mancuernas a los lados del pecho, con los codos algo por debajo de los hombros (no abiertos en cruz)',
      'Empuja hacia arriba hasta casi estirar los brazos',
      'Baja despacio hasta la altura del pecho'],
    feel: 'Pecho y parte de atrás del brazo', care: 'Hombros pegados al banco y muñecas rectas. No dejes caer las mancuernas al bajar',
    easier: 'Menos peso o un recorrido más corto', video: yt('JcNt92ufIzM'),
  },
  mRemoApoyado: {
    steps: ['Pon el banco inclinado y túmbate boca abajo, con el pecho apoyado en él',
      'Deja colgar los brazos con una mancuerna en cada mano',
      'Tira llevando los codos hacia atrás, pegados al cuerpo, y junta los omóplatos',
      'Baja despacio hasta estirar los brazos'],
    feel: 'Espalda alta, entre los omóplatos', care: 'No despegues el pecho del banco ni encojas los hombros hacia las orejas',
    easier: 'Menos peso', video: yt('NcV8iQthb8s'),
  },
  mBirdDog: {
    steps: ['A cuatro patas: manos debajo de los hombros y rodillas debajo de la cadera',
      'Estira a la vez un brazo hacia delante y la pierna contraria hacia atrás',
      'Aguanta 2 segundos con la espalda recta, como una mesa',
      'Vuelve despacio y cambia de lado'],
    feel: 'Abdomen, glúteo y espalda', care: 'Que la espalda no se hunda ni gire. Lento y sin balanceos',
    easier: 'Estira solo la pierna o solo el brazo', video: yt('HF4eJtPEVkA'),
  },
  mEscalon: {
    steps: ['Ponte delante de un escalón firme (un peldaño de la escalera vale), con una mano en la pared o la barandilla si hace falta',
      'Sube un pie entero al escalón', 'Empuja con esa pierna hasta subir del todo',
      'Baja despacio. Haz todas con una pierna y luego cambia'],
    feel: 'Muslo y glúteo de la pierna que sube', care: 'Pisa con el pie entero y que la rodilla no se vaya hacia dentro',
    easier: 'Un escalón más bajo', video: yt('qifdH0rizKc'),
  },
  mPmUna: {
    steps: ['De pie junto a una pared, con una mano apoyada', 'Pon el peso en una pierna, con la rodilla un poco doblada',
      'Inclina el tronco hacia delante mientras la otra pierna se va hacia atrás, recta',
      'Baja hasta donde mantengas el equilibrio con la espalda recta y vuelve despacio',
      'Con peso (opcional): la mancuerna en la mano contraria a la pierna de apoyo, colgando junto a la pierna'],
    feel: 'Parte de atrás del muslo y glúteo de la pierna de apoyo. También trabaja el equilibrio',
    care: 'La cadera recta, sin abrirla hacia un lado. Mejor poco recorrido y controlado',
    easier: 'Sin peso, con menos recorrido y la mano siempre en la pared', video: yt('Jsv-wCUnfPU'),
  },
  'Plancha frontal': {
    steps: ['Antebrazos en el suelo, con los codos debajo de los hombros',
      'Estira las piernas y apóyate en las puntas de los pies (o en las rodillas)',
      'Cuerpo recto: ni el culete arriba ni la cadera hundida', 'Aprieta el abdomen y los glúteos y respira con normalidad'],
    feel: 'Abdomen', care: 'Si notas la zona lumbar, apoya las rodillas o para', easier: 'Con las rodillas apoyadas', video: yt('hewhebEguIQ'),
  },
  'Plancha lateral': {
    steps: ['Tumbada de lado, apoyada en el antebrazo, con el codo debajo del hombro', 'Rodillas dobladas y apoyadas en el suelo',
      'Sube la cadera hasta que el cuerpo quede recto de la cabeza a las rodillas', 'Aguanta respirando con normalidad y cambia de lado'],
    feel: 'El costado del abdomen', care: 'Que la cadera no se caiga hacia el suelo ni se vaya hacia atrás',
    easier: 'Menos tiempo, o la otra mano apoyada en el suelo delante de ti', video: yt('fNsxKTKfMNI'),
  },
  'Equilibrio a una pierna': {
    steps: ['De pie, junto a una pared por si acaso', 'Levanta un pie del suelo, con la rodilla doblada',
      'Mira a un punto fijo delante de ti y aguanta', 'Cambia de pierna'],
    feel: 'Tobillo, pierna y abdomen trabajando para no perder el equilibrio', care: 'Ten siempre la pared a mano',
    easier: 'Apoya la punta de un dedo en la pared', video: yt('1uPx_V5BcJk'),
  },
  // ---- Gimnasio ----
  mPrensa: {
    steps: ['Siéntate con la espalda y la cadera bien apoyadas en el respaldo', 'Pies en la plataforma, a la anchura de las caderas',
      'Quita el seguro y baja despacio hasta que las rodillas formen un ángulo recto', 'Empuja hasta casi estirar las piernas, sin bloquear las rodillas'],
    feel: 'Muslos y glúteos', care: 'Que la cadera no se despegue del asiento al bajar', easier: 'Menos peso y bajar menos', video: yt('AlrI7eZXr-w'),
  },
  mRemoPolea: {
    steps: ['Sentada, con los pies apoyados y las rodillas un poco dobladas', 'Coge el agarre con los brazos estirados y la espalda recta',
      'Tira llevando los codos hacia atrás, pegados al cuerpo, y junta los omóplatos', 'Vuelve despacio hasta estirar los brazos'],
    feel: 'Espalda, entre y por debajo de los omóplatos', care: 'No te eches hacia atrás para tirar del peso', easier: 'Menos peso', video: yt('BLk-wXo1628'),
  },
  mHombroMaq: {
    steps: ['Ajusta el asiento para que las asas queden a la altura de los hombros', 'Espalda bien apoyada en el respaldo',
      'Empuja hacia arriba hasta casi estirar los brazos', 'Baja despacio'],
    feel: 'Hombros', care: 'No arquees la espalda ni bloquees los codos de golpe', easier: 'Menos peso', video: yt('Gkk-6q7Rq-s'),
  },
  mPechoMaq: {
    steps: ['Ajusta el asiento para que las asas queden a la altura del pecho', 'Espalda apoyada en el respaldo',
      'Empuja al frente hasta casi estirar los brazos', 'Vuelve despacio'],
    feel: 'Pecho y parte de atrás del brazo', care: 'Los hombros, atrás y abajo, sin encogerlos', easier: 'Menos peso', video: yt('Qu7-ceCvq7w'),
  },
  mJalon: {
    steps: ['Siéntate con los muslos sujetos bajo el rodillo', 'Coge la barra algo más abierta que los hombros',
      'Tira de la barra hacia la parte alta del pecho, llevando los codos hacia abajo', 'Sube despacio hasta estirar los brazos'],
    feel: 'Espalda, a los lados', care: 'No te balancees ni lleves la barra por detrás de la cabeza', easier: 'Menos peso', video: yt('ijicIAS-tzg'),
  },
  // ---- Sin material ----
  mSentSilla: {
    steps: ['De pie delante de una silla, con los pies a la anchura de las caderas', 'Baja despacio llevando el culete hacia atrás',
      'Roza la silla sin dejarte caer', 'Sube empujando el suelo con todo el pie'],
    feel: 'Muslos y glúteos', care: 'Que las rodillas no se vayan hacia dentro', easier: 'Siéntate del todo un momento antes de subir', video: yt('0cR3trxOgAY'),
  },
  mRemoGarrafa: {
    steps: ['Apoya una mano y una rodilla en una silla firme', 'Con la otra mano coge una garrafa de agua o una mochila con peso',
      'Tira llevando el codo hacia la cadera, pegado al cuerpo', 'Baja despacio. Haz todas con un brazo y luego cambia'],
    feel: 'Espalda y parte de atrás del brazo', care: 'No gires el tronco para subir el peso', easier: 'Una garrafa más pequeña', video: yt('T7F4JV8zyTY'),
  },
  mPressBotellas: {
    steps: ['Sentada en una silla, con la espalda recta', 'Una botella de agua llena en cada mano, a la altura de los hombros',
      'Empuja hacia arriba hasta casi estirar los brazos', 'Baja despacio'],
    feel: 'Hombros', care: 'No arquees la espalda', easier: 'Botellas más pequeñas', video: yt('wr8FyeFarec'),
  },
  mBisagra: {
    steps: ['De pie, con una mochila con algo de peso pegada al pecho', 'Rodillas un poco dobladas',
      'Lleva el culete hacia atrás bajando el tronco con la espalda recta', 'Vuelve arriba apretando los glúteos'],
    feel: 'Parte de atrás de los muslos y glúteos', care: 'Espalda siempre recta; si notas la zona lumbar, baja menos', easier: 'Sin mochila', video: yt('dkonQRQedJg'),
  },
  mPuenteSuelo: {
    steps: ['Tumbada boca arriba, rodillas dobladas y pies apoyados', 'Sube la cadera apretando los glúteos',
      'Aguanta 2 segundos arriba', 'Baja despacio'],
    feel: 'Glúteos', care: 'No arquees la espalda arriba', easier: 'Sin la pausa arriba', video: yt('Re9RqrxGKvk'),
  },
  mFlexInclinada: {
    steps: ['Manos en el borde de la encimera o una mesa firme, algo más abiertas que los hombros', 'Da unos pasos atrás hasta que el cuerpo quede recto e inclinado',
      'Baja el pecho hacia la encimera doblando los codos', 'Empuja hasta estirar los brazos'],
    feel: 'Pecho y parte de atrás del brazo', care: 'El cuerpo recto, sin hundir la cadera', easier: 'Más cerca de la encimera, o con las manos en la pared', video: yt('zJVreh4P-K0'),
  },
  mYT: {
    steps: ['Tumbada boca abajo, con la frente apoyada en una toalla doblada', 'Sube los brazos estirados formando una Y y bájalos',
      'Después ábrelos en cruz formando una T y bájalos', 'Junta los omóplatos en cada subida'],
    feel: 'Espalda alta y parte de atrás de los hombros', care: 'No levantes la cabeza ni arquees la zona lumbar', easier: 'Recorrido más pequeño', video: yt('HvdLRWBprws'),
  },
};
TECH_SALUD.mZancadaSin = TECH_SALUD.mZancada;
// Perfil de Lourdes
Object.assign(TECH_SALUD, {
  lFlexPared: {
    steps: ['De pie frente a una pared, a un paso largo de ella', 'Apoya los antebrazos en la pared, a la altura del pecho, con los codos debajo de los hombros',
      'Con el cuerpo recto, acerca el pecho a la pared doblando los brazos', 'Empuja con los antebrazos para volver'],
    feel: 'Pecho, hombros y parte de atrás del brazo', care: 'Cuerpo recto, sin sacar el culete ni hundir la cadera',
    easier: 'Ponte más cerca de la pared', video: yt('EqeVyzyy1Vw'),
  },
  lBisagra: {
    steps: ['De pie, con los pies a la anchura de las caderas y las manos en la cintura', 'Rodillas solo un poco dobladas',
      'Lleva la cadera hacia atrás inclinando el tronco con la espalda recta, como si cerraras una puerta con el culete', 'Vuelve arriba apretando los glúteos'],
    feel: 'Parte de atrás de los muslos y glúteos', care: 'Espalda siempre recta. Las rodillas no se mueven: el movimiento es de la cadera',
    easier: 'Menos recorrido', video: yt('dkonQRQedJg'),
  },
  lAbduccion: {
    steps: ['Tumbada de lado, con la cabeza apoyada en el brazo', 'La pierna de abajo doblada para estar estable; la de arriba, estirada',
      'Sube la pierna de arriba sin girar la cadera ni echarla hacia atrás', 'Baja despacio. Haz todas las de un lado y luego cambia'],
    feel: 'El lateral del glúteo', care: 'La punta del pie mirando al frente, no hacia arriba', easier: 'Sube menos', video: yt('z4RdLqEXmx0'),
  },
  lSuperman: {
    steps: ['Tumbada boca abajo, con los brazos estirados por delante', 'Mira al suelo para no forzar el cuello',
      'Sube un poco a la vez brazos, pecho y piernas', 'Aguanta 2 segundos arriba y baja despacio'],
    feel: 'Espalda, glúteos y parte de atrás de los hombros', care: 'Poco recorrido: no hace falta subir mucho. Si notas la zona lumbar, sube menos',
    easier: 'Sube solo los brazos, o solo las piernas', video: yt('pvbURmMVjkw'),
  },
  lTalones: {
    steps: ['De pie junto a una pared, con los antebrazos o la punta de los dedos apoyados para mantener el equilibrio',
      'Sube de puntillas despacio, todo lo alto que puedas', 'Aguanta 1 segundo arriba', 'Baja controlando, sin dejarte caer'],
    feel: 'Gemelos (la parte de atrás de la pierna, debajo de la rodilla)', care: 'Las rodillas estiradas pero sin bloquearlas',
    easier: 'Menos recorrido', video: yt('EyHze_DHQq0'),
  },
  lDeadBug: {
    steps: ['Tumbada boca arriba, con los brazos estirados hacia el techo', 'Sube las piernas con las rodillas dobladas en ángulo recto',
      'Pega la zona lumbar al suelo y estira a la vez un brazo hacia atrás y la pierna contraria', 'Vuelve y cambia de lado'],
    feel: 'Abdomen', care: 'La zona lumbar no se despega del suelo. Si se despega, estira menos', easier: 'Mueve solo las piernas', video: yt('ZfZnirOwTcU'),
  },
});

// Calentamiento y estiramientos del plan salud
Object.assign(HOW, {
  'Movilidad articular': 'Haz 10 círculos lentos con cada articulación: tobillos, rodillas, hombros, muñecas y cuello (el cuello, despacio y con cuidado)',
  'Gato-vaca': 'A cuatro patas. Al soltar el aire, redondea la espalda mirando al ombligo; al cogerlo, húndela suavemente mirando al frente',
  'Sentadilla al aire': 'Sin peso: baja como si te sentaras en una silla, con la espalda recta, y vuelve a subir',
  'Pectoral sujetándote a algo': 'Sujétate al marco de una puerta o a una pared con el brazo estirado a la altura del hombro y gira el cuerpo hacia el otro lado hasta notar el estiramiento en el pecho',
  'Piriforme': 'Tumbada boca arriba, cruza un tobillo sobre la rodilla contraria y tira suavemente de esa pierna hacia el pecho. Lo notarás en el glúteo',
});
const VIDEO_HOW = {
  'Gato-vaca': yt('BWxZLqWKtGE'), 'Puente de glúteo sin peso': yt('Re9RqrxGKvk'), 'Sentadilla al aire': yt('aT-f3mksVQg'),
  'Pectoral sujetándote a algo': yt('XQTovECG4_c'), 'Isquiotibiales': yt('K0WNeH9ivkw'), 'Piriforme': yt('epLPmRTfPo8'), 'Cuádriceps': yt('WVcBIydHReY'),
  'Movilidad articular': yt('j6ba-TNg7ns'),
  'Flexor de cadera': yt('Sx3tO9yH2yY'), 'Gemelo en la pared': yt('Pb2bzjLjJ4E'), 'Postura del niño': yt('DsuwbRpqOuE'),
};
export function techSalud(step) { return (step.key && TECH_SALUD[step.key]) || TECH_SALUD[step.name] || null; }
export function videoHow(name) { return VIDEO_HOW[name] || null; }
// Búsqueda en YouTube para lo que no tiene vídeo propio
export const searchVideo = (name) => `https://www.youtube.com/results?search_query=${encodeURIComponent(name + ' ejercicio técnica')}`;
