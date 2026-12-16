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

Tema oscuro, minimalista y "premium": fondo `#0B0B0C`, acento verde lima `#C8F25A`.
Logo: corona de olivo con antorcha, negro sobre lima (`icons/kleos.svg`).

## Estructura técnica

JavaScript puro con módulos ES, **sin herramientas de compilación** (no hay npm ni build).

| Archivo | Qué hace |
|---|---|
| `index.html` | Página única de la app |
| `css/styles.css` | Estilos |
| `js/app.js` | Interfaz (pantallas, cronómetros, registro de series) |
| `js/plan.js` | Plan: ejercicios, sesiones por fase y semana, descargas, tests, modo exámenes |
| `js/engine.js` | Calendario y progresión de pesos (doble progresión con RIR) |
| `js/storage.js` | Guardado en `localStorage` y copias de seguridad JSON |
| `js/tech.js` | Técnica de cada ejercicio |
| `sw.js` | *Service worker* (funcionamiento sin conexión y actualizaciones) |
| `manifest.webmanifest` | Datos de la app instalable |
| `icons/kleos-*.png`, `icons/kleos.svg` | Iconos |

## Reglas para no romper nada

- **Cada vez que cambies cualquier archivo de la app, sube `VERSION` en `sw.js`**
  (`entreno-v5` → `entreno-v6`…). Si no, el móvil no recibe la actualización.
- Si añades un archivo nuevo a la app, añádelo también a `FILES` en `sw.js`.
- Los datos del usuario viven **solo en su móvil** (`localStorage`, clave `entreno.v1`).
  No cambies la estructura guardada sin una migración y sin avisarle antes.
- Si tocas el plan o la técnica, comprueba que todas las sesiones siguen construyéndose sin errores:
  semanas 0-12 y siguientes ciclos, opción de 4 y 5 días, descargas, tests, modo exámenes (E1-E3)
  y la sustitución curl nórdico / femoral. Comprobación rápida con Node (desde la raíz del repo):

  ```bash
  node --input-type=module -e "
  const P = await import(process.cwd() + '/js/plan.js');
  const T = await import(process.cwd() + '/js/tech.js');
  let n = 0;
  for (let w = 0; w <= 30; w++) for (const days of [4, 5]) for (const useFemoral of [false, true]) {
    for (const c of P.daysForWeek(w, days)) { P.buildSession(w, c, { useFemoral }).steps.forEach(T.techFor); n++; }
    for (const e of [1, 2, 3]) { P.buildExam(e, w, { useFemoral }).steps.forEach(T.techFor); n++; }
  }
  console.log('OK', n, 'sesiones');"
  ```
