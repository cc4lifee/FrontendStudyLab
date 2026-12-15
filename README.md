# Frontend Interview Lab

Aplicación local para preparar entrevistas Senior Frontend en inglés. Construida sobre el proyecto existente FrontendStudyLab con Angular **22.3.3**, CLI/build **22.3.1**, TypeScript **6.0.3**, componentes standalone y Signals. El progreso comienza en cero y se calcula a partir de actividad guardada.

## Instalación y ejecución

Requiere **Node 22.22.3 o superior compatible** y npm. Las versiones están fijadas en `package-lock.json`.

```bash
npm ci
npm start
```

Abre `http://localhost:4200`. En este entorno la instalación original de `node_modules` proviene de Windows: la validación Linux se realiza en una copia en `/home/vscode/.cache/frontend-interview-lab`, sin modificar esos binarios. En tu equipo ejecuta `npm ci` en la carpeta del proyecto para instalar las dependencias correspondientes a tu sistema.

```bash
npm run build
npm run typecheck
npm test
npm run check:guided
npx playwright install chromium
npm run test:e2e
```

`check:guided` compila los archivos de **referencia** Angular/TypeScript y verifica sus templates y tipos; no ejecuta los tests incluidos ni compila las entregas escritas por el usuario. Playwright comprueba navegación, persistencia, ejecución de código, errores, simulaciones, teclado y móvil. Para usar un navegador instalado, configura `LAB_CHROMIUM_PATH`; para un servidor ya iniciado, `LAB_EXTERNAL_SERVER=1` y opcionalmente `LAB_BASE_URL`. La suite de soluciones de referencia usa los Workers de `dist`, por lo que primero debes ejecutar `npm run build`.

## Qué puedes practicar

- 196 lecciones originales y 196 preguntas con explicaciones en español, respuestas en inglés, ejemplos, quizzes y referencias.
- 15 módulos de roadmap con progreso y estados editables.
- 71 challenges: los 45 requeridos, 15 complementarios, 8 adicionales de TypeScript y 3 de testing. Son 52 ejercicios de funciones ejecutables y 19 ejercicios guiados.
- Monaco con JavaScript/TypeScript, archivos HTML/Markdown en modo guiado, autocompletado opcional, formato, paneles redimensionables, drafts, historial, pistas y soluciones con confirmación.
- 13 modos de visualización, Big O con curvas teóricas y un playground que ejecuta los operadores reales de RxJS con TestScheduler.
- 196 flashcards con historial y un algoritmo documentado de repetición espaciada.
- Entrevistas configurables de 15 a 120 minutos, respuestas y código guardados, tests objetivos y rúbricas de autoevaluación.
- 11 escenarios de system design, historias STAR editables, frases de inglés con Speech Synthesis, planner, notas Markdown, favoritos y analíticas.
- Dark/light mode, sidebar colapsable, navegación móvil y búsqueda con Ctrl/Cmd+K.

Consulta `CONTENT_INVENTORY.md` para el listado completo y `IMPLEMENTATION_PLAN.md` para los resultados de validación por fase.

## Arquitectura

`core/models` define los contratos estrictos. `core/services` contiene el catálogo, preferencias, progreso, temporizador y ejecutor. `core/storage` implementa `StudyRepository` mediante IndexedDB. Un futuro backend puede sustituir este adaptador por uno HTTP sin cambiar las pantallas. `features` agrupa rutas lazy y comportamiento por dominio; `shared/components` contiene iconos, editor y gráficos. `data` mantiene el contenido separado de la presentación.

El estado canónico se administra con Signals, computed y linkedSignal. RxJS coordina autosave, temporizadores, eventos y ejercicios reactivos. Angular Material proporciona diálogos y tooltips; CDK permite redimensionar el playground. ECharts carga únicamente los gráficos y componentes utilizados cuando se necesitan.

Los snapshots se escriben secuencialmente en IndexedDB. Preferencias visuales y disponibilidad se guardan en LocalStorage. Settings permite exportar/importar JSON validado y reiniciar el progreso con confirmación. Las notas se exportan también a Markdown. El preview usa interpolación de texto, no HTML ejecutable.

## Ejecución y evaluación

Los ejercicios JavaScript se ejecutan en un **Worker dedicado y desechable**, con un límite de 3 segundos, 100 KB de código, 100 casos y salida acotada. No se evalúa código del usuario en el hilo principal. Run usa ejemplos visibles; Submit incluye los casos adicionales; ambos admiten casos personalizados. Los ejercicios asíncronos pueden retornar Promises. Debounce y throttle usan un reloj determinista para comparar los tiempos sin depender de esperas reales.

TypeScript usa un segundo Worker con el compilador y librerías locales: revisa tipos en modo strict y luego transpila. Se distinguen errores de sintaxis, tipos, ejecución, timeout y resultados incorrectos. El primer diagnóstico puede tardar más mientras carga el compilador. Los diagnósticos cubren la función y las librerías estándar; no resuelven paquetes externos arbitrarios.

Solo una entrega de función con todos sus casos oficiales aprobados cuenta como challenge verificado. Los ejercicios Angular se editan por archivos y se revisan con una checklist. Debes llevarlos a un workspace Angular compatible —el enlace a StackBlitz ayuda a abrirlo— y ejecutar allí tus componentes y tests. Las llamadas `/api` de los ejemplos necesitan un backend o mocks. Las autoevaluaciones guiadas se muestran separadas; no se presentan como compilaciones ni tests aprobados.

Las entrevistas guardan respuestas, tiempo efectivo del temporizador y ejecuciones asociadas. El reporte separa tests de código y puntuaciones teóricas autoasignadas. No hay integración de IA ni evaluación automática del contenido de las respuestas.

## Límites y contenido

El Worker sirve para código de estudio local del propio usuario; **no constituye una sandbox de seguridad para código de terceros**. Tiene acceso a APIs disponibles en su origen. No ejecutes fuentes ajenas como si hubiera aislamiento de seguridad.

El progreso pertenece a este navegador y origen; no hay cuenta, sincronización entre equipos ni backend. Exporta un respaldo antes de borrar datos del navegador. Los temporizadores de foco se detienen al ocultar la pestaña; no se inventan horas estudiadas. Los intervalos de flashcards son una versión sencilla documentada, no una implementación completa de SM-2.

La disponibilidad y las voces de Speech Synthesis dependen del navegador. El editor ofrece un fallback de texto si sus assets no cargan. Los gráficos de Big O representan crecimiento teórico, no benchmarks. El event-loop visualizer traza el ejemplo mostrado, no interpreta programas arbitrarios.

El contenido es original y distingue práctica habitual de ejercicios complementarios. El preset “Tech Mahindra Preparation” organiza la preparación solicitada; **no atribuye preguntas a esa empresa**. La documentación de Angular fue consultada con la versión instalada, incluyendo las APIs públicas de Signal Forms en Angular 22. Algunas referencias externas no pudieron comprobarse en vivo por restricciones del proxy; se conservan sus URLs canónicas sin afirmar verificación de disponibilidad.

## Agregar contenido

1. Agrega una lección, pregunta o challenge tipado en `src/app/data`. Usa un ID estable, contrato explícito, casos límite, referencias y texto original.
2. Vincula las lecciones y challenges al módulo correspondiente en `MODULES` de `lessons.ts`. Las flashcards se generan de las preguntas.
3. Para funciones usa `solve` en nivel superior y casos JSON. Los tipos especiales de pruebas tienen un adaptador explícito en `execution.worker.ts`; no se ejecutan tests arbitrarios del usuario en el hilo principal.
4. Para Angular usa `mode: 'guided'`, starters por archivo, referencias completas y una rúbrica honesta. Incluye `main.ts` y configuración cuando el ejemplo deba arrancar una aplicación.
5. Actualiza el inventario y verifica catálogo, build, typecheck, tests y soluciones con Playwright. Los casos adicionales también se muestran al entregar; no son secretos de evaluación.

## Validación de esta entrega

Build de producción y typecheck aprobados; **29 pruebas unitarias y 14 pruebas de navegador aprobadas**. Se ejecutaron las **214 versiones de soluciones de referencia (TypeScript y JavaScript)** con los Workers reales y se compilaron los archivos de referencia de **18 ejercicios guiados**. El ejercicio guiado restante es una predicción en Markdown. La comprobación de referencias no ejecuta sus tests ni valida la conectividad de sus APIs. Las capturas de desktop, móvil y tema claro están en `artifacts/`.

## Firmas y soluciones de los challenges

Los 52 retos de funciones incluyen parámetros y retorno explícitos en TypeScript, que es el lenguaje predeterminado para ejercicios nuevos. JavaScript conserva una versión ejecutable con JSDoc. Los casos con callbacks, promesas o tareas explican cómo sus descriptores JSON se convierten en los argumentos reales de la función.

Las soluciones se muestran en bloques con sintaxis resaltada, números de línea, ajuste de líneas y copia del código. Incluyen explicación, pasos, estructuras/APIs utilizadas y complejidad. Find Duplicate Elements muestra además cómo cambian `seen` y `duplicates` durante el ejemplo. Las alternativas se pueden expandir por separado después de Reveal Solution.

Los borradores se conservan por ejercicio y lenguaje. Una implementación JavaScript anterior se mantiene como JavaScript; cambiar a TypeScript abre su borrador tipado independiente. Un starter antiguo sin editar se actualiza al nuevo starter. El historial de intentos y el progreso guardado mantienen sus identificadores.

La actualización de firmas se verificó también en 159 fragmentos TypeScript y 159 versiones JavaScript con JSDoc. Las comprobaciones de navegador conservan los borradores antiguos y verifican la vista de soluciones; las capturas están en `artifacts/typed-solution-desktop.png`, `set-explanation-desktop.png` y `typed-solution-mobile.png`.
