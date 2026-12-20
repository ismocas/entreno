# Entreno — guía para Claude

App de entrenamiento personal (PWA) publicada con GitHub Pages desde la rama `main` (raíz):
https://ismocas.github.io/entreno/

> **Todo lo que hay en este repositorio se publica en la web**, también este archivo.
> No escribas aquí ni en ningún otro archivo datos personales ni de salud.

**Al empezar cada sesión, añade y lee también el repositorio privado `ismocas/entreno-privado`.**
Lo personal va allí, nunca aquí.

## Forma de trabajar con el usuario

- Habla siempre en **español**, de **tú**, claro y sin tecnicismos innecesarios
  (tiene formación básica en informática, pero lleva años sin programar).
- **Diseñar juntos, paso a paso**: no avances un paso sin preguntarle antes.
  Si no sabes algo, pregúntalo; no lo des por hecho.
- Cuando pide varios cambios, hazlos **uno por uno**.
- Propón el contenido (ejercicios, textos, diseño) y **espera su aprobación antes de programarlo**.

## Flujo con GitHub

1. Haz los cambios en una rama y abre un *pull request* contra `main`.
2. El usuario lo fusiona desde GitHub ("Merge pull request").
   **Nunca fusiones tú un PR si no te lo pide expresamente.**
3. A los 1-2 minutos, la app del móvil muestra "Hay una versión nueva → Actualizar".

## Estilo visual

Tema oscuro, minimalista y "premium" (desde `entreno-v8`): fondo negro cálido `#0C0B0A`, acento cobre `#E0905F`.
El cobre se reserva para lo importante (botón principal, progreso y lo clave dentro de la sesión);
menús, selectores, interruptores y calendario van en neutros. Colores en las variables de `:root` (`css/styles.css`).
Logo: corona de olivo con antorcha, negro sobre cobre (`icons/kleos.svg`; los PNG se generan a partir de él).

Colores personalizables (desde `entreno-v18`), por perfil, en Ajustes → Personalizar → Colores (`js/theme.js`):
- Fondo (`settings.theme`): Negro cálido (por defecto), Negro puro, Gris azulado o Claro. Cada tema es un juego de variables (`THEMES`).
- Color principal (`settings.accent`, hex; por defecto el cobre): 12 colores rápidos, deslizadores de color y tono, o elegido a mano.
  `readableAccent()` lo aclara u oscurece lo justo para que se lea sobre el fondo; el texto encima del acento sale negro o blanco solo.
- **No pongas colores fijos** en el CSS ni en `app.js`: usa siempre las variables (`var(--acc)`, `var(--line)`…), o el tema claro se rompe.
- El logo de dentro de la app (`LOGO`) sigue el color elegido; el icono del móvil sigue siendo el cobre.

## Estructura técnica

JavaScript puro con módulos ES, **sin herramientas de compilación** (no hay npm ni build).

| Archivo | Qué hace |
|---|---|
| `index.html` | Página única de la app |
| `css/styles.css` | Estilos |
| `js/app.js` | Interfaz (pantallas, cronómetros, registro de series) |
| `js/plan.js` | Plan: ejercicios, sesiones por fase y semana, descargas, tests, semanas cortas (A/B), reenganche, vuelta tras parón, modo exámenes |
| `js/engine.js` | Qué toca hoy según lo entrenado, avance del plan y progresión de pesos (doble progresión con RIR) |
| `js/storage.js` | Perfiles, guardado en `localStorage` y copias de seguridad JSON |
| `js/salud.js` | Plan salud (perfil de Mari): ejercicios, sesiones A/B, fases, pruebas, versiones y qué toca hoy |
| `js/tech.js` | Técnica de cada ejercicio |
| `js/theme.js` | Colores: temas (fondo), color principal de cada perfil y logo |
| `sw.js` | *Service worker* (funcionamiento sin conexión y actualizaciones) |
| `manifest.webmanifest` | Datos de la app instalable |
| `icons/kleos-*.png`, `icons/kleos.svg` | Iconos |

Felicitación (desde `entreno-v19`, todos los perfiles): al pulsar «Guardar y salir» sale una ventana con confeti (~2 s, color del perfil)
y un mensaje (primera sesión, sube de nivel, vuelta tras 7 días o más, semana completada, ha mejorado o ánimo), minutos, ejercicios
y series (vueltas en el circuito), cómo va la semana (o el nivel) y hasta 4 mejoras frente a la última vez: más peso, más repeticiones
con el mismo peso, mejor marca (solo plan de rendimiento) y pruebas. Está en `celebration()` y `confetti()` de `js/app.js`.

Calentamiento y estiramientos (desde `entreno-v14`, los dos perfiles): lo que va por tiempo ("30 s", "30 s por lado", "5 min")
lleva cuenta atrás (`itemTime()` en `js/app.js`). En "por lado" se pulsa una vez por cada lado y se marca solo al acabar.

## Cómo decide la app qué toca (desde la versión `entreno-v6`)

No hay días fijos: todo se recalcula a partir de las sesiones guardadas (un día sin sesión = día sin entrenar).

- Orden normal: piernas (L) → tren superior (X) → pista (J) → cuerpo completo (S). Objetivo: 4 por semana;
  con las 4 hechas se ofrece una 5.ª opcional (pista aeróbica, V) desde la fase base.
- El plan avanza una semana por cada semana real (lunes a domingo) con 2 o más sesiones.
  La semana de tests (2 y 12) no termina hasta hacer los tests (T sustituye a la pista).
- Semana corta (jueves o más tarde sin entrenar, sábado/domingo con 1 sesión, o ≤ 3 sesiones en 14 días):
  se alterna Cuerpo completo A → pista → Cuerpo completo B.
- Días sin entrenar: 7-13 → sesión de reenganche y pesos −5 %; 14-27 → una semana atrás y −10 %;
  28 o más → 2 semanas de vuelta y −15 %, y luego al inicio de la fase base.
- Descanso: no más de 3 días seguidos, y nada de piernas ni pista el día después de piernas, pista o un partido.
- Partidos (fútbol/pádel): se apuntan aparte (`matches`), no cuentan como sesión.
- Datos guardados (versión 2): `flow` = `{since, week}` (semana del plan en ese lunes) y `matches`.

## Entrenar fuera del gimnasio o de la pista (desde `entreno-v7`)

- Cada sesión se puede hacer en otro sitio: fuerza en **Gimnasio · Mancuernas · Sin material**
  y carrera en **Pista · Calle** (`settings.placeStrength` y `settings.placeRun`; la app recuerda la última elección).
- `adaptPlace()` en `js/plan.js` cambia cada ejercicio por su sustituto (tabla `SUB`), manteniendo series, RIR y descansos.
  Con mancuernas, press, remo, militar y búlgara comparten historial con el gimnasio; el resto lleva su propio historial.
  Sin material: 12-20 repeticiones en piernas y 10-15 en tren superior, sin saltos (techo bajo) y sin goma elástica.
- Calle: todo por tiempo (solo móvil, terreno llano), sprints sin cronómetro. Los tests solo en pista:
  si tocan estando en la calle se aplazan (`owed`) sin frenar el plan.
- Nunca pongas en este repositorio nombres de sitios o casas del usuario: usa nombres genéricos.

## Perfiles (desde `entreno-v10`)

- Cuatro perfiles fijos, definidos en `PROFILES` (`js/storage.js`): **Ismael** (plan `kleos`, el de rendimiento),
  **Mari** (plan `salud`: más sencillo y todo mejor explicado), **Papá** (desde `entreno-v16`: plan `salud`, variante `lite`)
  y **Lourdes** (desde `entreno-v17`: plan `salud`, variante `flex`).
  El usuario aceptó que estos nombres estén en el repositorio; no añadas más datos de ellos.
- La primera vez, la app pregunta "¿Quién eres?"; después recuerda el perfil en ese móvil (`entreno.perfiles` = `{active}`).
  Se cambia con la inicial de arriba en Hoy o en Ajustes → Perfil.
- Datos de cada perfil: Ismael en `entreno.v1` (los de siempre; en un móvil con esos datos, se elige Ismael solo),
  Mari en `entreno.mari`, Papá en `entreno.papa` y Lourdes en `entreno.lourdes`. Un perfil que se usa por primera vez en un móvil empieza ese día en la semana 0.
- Las copias de seguridad son del perfil activo e importar sustituye solo los datos de ese perfil.

## Plan salud: perfil de Mari (desde `entreno-v11`)

Todo está en `js/salud.js`; sus ejercicios (claves `m…`, con `plan: 'salud'`) se añaden a `EX` y llevan su propio historial.
Las sesiones tienen código `MA` / `MB` (`isSaludCode`) y `sessionFor()` las construye con `buildSalud()` + `adaptSalud()`.

- 3 sesiones de fuerza por semana, alternando A y B, y **nunca fuerza dos días seguidos**: el día después toca caminar
  (6.000 pasos; 7.000 desde la semana 5; 8.000 desde la 9). Los paseos se apuntan aparte (`walks`), no cuentan como sesión.
- Ciclo de 12 semanas: 1-3 aprender (2 series, RIR 3-4) · 4 suave · 5-7 progresar (3 series, RIR 2-3) · 8 suave ·
  9-11 más fuerte (RIR 1-2) · 12 suave. 12-15 repeticiones; al hacer 15 en todas las series, sube el peso (de 1 en 1 kg).
- Pruebas (silla 30 s, plancha, equilibrio a una pierna) en la semana 1 y la 12, dentro de la primera sesión de esa semana.
- Mismas reglas de parones que el plan de rendimiento; tras 28 días o más, 2 semanas de vuelta y luego a la semana 3 del ciclo.
- Peso muerto a una pierna (sesión B): peso opcional (`optKg` en `EX`), 8-12 por pierna. Si la última vez fue sin peso, sugiere seguir sin peso;
  si usó peso, progresa como los demás (de 1 en 1 kg).
- Sitios: Mancuernas (en casa con banco inclinable; por defecto) · Gimnasio · Sin material.
- Explicaciones (desde `entreno-v12`): en vez de RIR, la pregunta "¿Cuántas más podrías haber hecho?" (`MARGIN`, guarda el mismo
  número que el RIR); técnica paso a paso con "Dónde lo notas", "Cuidado con", "Más fácil" y vídeo (`TECH_SALUD` en `js/tech.js`;
  sin vídeo propio, botón de búsqueda en YouTube); explicación la primera vez (`INTRO`, `settings.introSeen`), diccionario (`GLOSARIO`)
  y consejos (`PAUTAS`) en Ajustes → Ayuda; avisos de agua y respiración en los descansos y botón "Me molesta" (salta el ejercicio y lo apunta en las notas).
- Todos los textos de su perfil, claros y sin tecnicismos. Lo personal y de salud de Mari está en el repositorio privado (`madre.md`).

## Perfil de Papá: versión corta del plan salud (desde `entreno-v16`)

Usa `js/salud.js` con la variante `lite` (`setVariant()`, que la app fija al abrir el perfil; `isLite()`). Sesiones `PA` / `PB`
(`isLiteCode`): los mismos ejercicios y vídeos que las de Mari, pero menos (para que puedan entrenar juntos y ella le explique).

- A: goblet, remo a una mano, press militar, peso muerto rumano y plancha con rodillas. B: puente con mancuerna, press plano,
  remo con el pecho apoyado y bird dog. Calentamiento y estiramientos cortos. ~35 min (45 desde la semana 5).
- Objetivo: 2 sesiones de fuerza por semana; con las 2 hechas se ofrece una 3.ª extra (`extra`) si ayer no hizo fuerza.
- Sin pregunta de margen (`rir: null`): solo repeticiones y peso (12-15; con 15 en todas, +1 kg) y el aviso fijo
  "Para cuando notes que te quedan 2 o 3 más". Solo mancuernas (`placeFor` devuelve `db`; sin selector de sitio).
- Andar cada día, en minutos (`walkMinutes`: 30 → 40 desde la semana 5 → 45 desde la 9).
- Pruebas (semana 1 y 12): silla 30 s y, opcional, la cintura (`TESTS_LITE`, `waist`).
- Textos: `intro()` y `glosario()` según la variante. Los textos compartidos con Mari están en femenino: al pintar la pantalla
  de Papá se pasan a masculino con la tabla `MASC` de `js/app.js` (añade ahí cualquier texto nuevo en femenino que él vaya a ver).
- Lo personal de Papá está en el repositorio privado (`padre.md`).

## Perfil de Lourdes: circuito corto sin obligaciones (desde `entreno-v17`)

También en `js/salud.js`, variante `flex` (`isFlex()`). Sesiones `NA` / `NB` (`isFlexCode`), construidas con `buildFlex()`.

- Casi sin tiempo: **ningún objetivo semanal obligatorio** (lo ideal, 2). Siempre ofrece la siguiente sesión (A y B alternas)
  y avanza por **sesiones hechas**, no por semanas: cada `FLEX_STEP` (6) sesiones, un nivel más (`FLEX_LEVELS`: 2 vueltas → 3 → más repeticiones).
  `flow()` devuelve siempre la semana 0 y `flexToday()` dice qué toca. 28 días o más sin entrenar: la siguiente, más suave (`back`).
- En casa sin material y **en circuito**: 5 ejercicios, 30 s entre ejercicios y 60 s entre vueltas. Cada vuelta es un paso
  (`round`, `rounds`, `pos`, `of`); al guardar, las series de un mismo ejercicio se juntan en una sola entrada.
- **Versión exprés** de 10 minutos (una vuelta; `settings.express`, selector Normal / Exprés).
- Ejercicios suaves y sin impacto (sin saltos), elegidos a partir de lo que hay en el repositorio privado: no los cambies sin mirarlo.
- Pruebas: plancha y, opcional, la cintura (`TESTS_FLEX`), en la 1.ª sesión y cada 12 (no en la exprés).
- Lo personal de Lourdes está en el repositorio privado (`novia.md`).

## Reglas para no romper nada

- **Cada vez que cambies cualquier archivo de la app, sube `VERSION` en `sw.js`**
  (`entreno-v5` → `entreno-v6`…). Si no, el móvil no recibe la actualización.
- Si añades un archivo nuevo a la app, añádelo también a `FILES` en `sw.js`.
- Los datos del usuario viven **solo en su móvil** (`localStorage`: `entreno.perfiles` y una clave por perfil).
  No cambies la estructura guardada sin una migración y sin avisarle antes.
- Si tocas el plan o la técnica, comprueba que todas las sesiones siguen construyéndose sin errores:
  semanas 0-12 y siguientes ciclos, las 5 sesiones, descargas, tests, semanas cortas (A/B), reenganche,
  vuelta tras parón, modo exámenes (E1-E3), la sustitución curl nórdico / femoral, las versiones en casa y en la calle
  y el plan salud de Mari (A/B, pruebas, semanas suaves, reenganche, vuelta y sus 3 versiones), el de Papá (PA/PB)
  y el de Lourdes (NA/NB: niveles, vuelta tras parón y exprés).
  Comprobación rápida con Node (desde la raíz del repo):

  ```bash
  node --input-type=module -e "
  const P = await import(process.cwd() + '/js/plan.js');
  const T = await import(process.cwd() + '/js/tech.js');
  const E = await import(process.cwd() + '/js/engine.js');
  let n = 0;
  for (let w = 0; w <= 30; w++) for (const useFemoral of [false, true]) {
    const o = { useFemoral };
    const all = [...P.daysForWeek(w, 5).map((c) => P.buildSession(w, c, o)), P.buildSession(w, 'T', o),
      P.buildShort('A', w, o), P.buildShort('B', w, o), P.buildShort('A', w, o, 1), P.buildShort('B', w, o, 2),
      ...['L', 'X', 'J', 'S', 'V'].map((c) => P.buildReturn(1 + (w % 2), c, o)), ...[1, 2, 3].map((e) => P.buildExam(e, w, o))];
    const both = [...all, ...all.map(P.reengage)];
    const away = both.flatMap((s) => (P.isRun(s.code) ? ['street'] : ['db', 'home']).map((pl) => P.adaptPlace(s, pl)));
    const mari = []; // plan salud (Mari y Papá): A y B, con y sin pruebas, reenganche, vuelta tras parón y las 3 versiones
    for (const code of ['MA', 'MB', 'PA', 'PB', 'NA', 'NB']) for (const tests of [false, true]) for (const re of [false, true]) for (const rw of [0, 1, 2])
      for (const pl of ['db', 'gym', 'home']) mari.push(E.sessionFor({ settings: { placeStrength: pl }, sessions: [] },
        { code, week: w, tests, re, rw, level: 1 + (w % 3), back: rw > 0, express: pl === 'home' }));
    for (const s of [...both, ...away, ...mari]) {
      s.steps.forEach((st, i) => { if (!st) throw new Error(s.title + ': paso ' + i + ' vacío, semana ' + w); T.techFor(st); }); n++;
    }
  }
  console.log('OK', n, 'sesiones');"
  ```
