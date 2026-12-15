import { InterviewQuestion } from '../core/models/study.models';
export const QUESTIONS: readonly InterviewQuestion[] = [
  {
    id: 'q-var-let-and-const',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain var, let and const and apply it in a production frontend?',
    translation: 'Explica var, let and const con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I default to const and use let when reassignment is intentional.',
    seniorAnswer:
      'I default to const and use let when reassignment is intentional. Block scope reduces accidental coupling; const protects the reference rather than freezing the object. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'var tiene alcance de función y permite redeclaración. let y const tienen alcance de bloque y no pueden usarse antes de su inicialización. const protege el binding, no el contenido de un objeto; usa const por defecto y let cuando el valor deba cambiar.',
    codeLanguage: 'javascript',
    code: "const user = { name: 'Ana' };\nuser.name = 'Sam'; // valid\nlet attempts = 0;\nattempts += 1;",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir const con un objeto profundamente inmutable; el cambio user.name sí es válido.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-primitive-and-reference-types',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Primitive and reference types and apply it in a production frontend?',
    translation:
      'Explica Primitive and reference types con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'JavaScript passes values.',
    seniorAnswer:
      'JavaScript passes values. For an object, that value is a reference; mutation is shared, but reassignment is local to the parameter. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Los primitivos se comparan por valor; objetos y arrays se comparan por identidad. Al pasar un objeto a una función se copia el valor de su referencia: mutar sus propiedades afecta el mismo objeto, pero reasignar el parámetro no cambia la variable del caller. Este detalle explica muchos bugs de estado compartido.',
    codeLanguage: 'javascript',
    code: 'const a = { id: 1 };\nconst b = a;\nconst c = { id: 1 };\nconsole.log(a === b, a === c); // true, false',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Describir JavaScript como pass-by-reference: todos los argumentos se pasan por valor.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-type-coercion-and-equality',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Type coercion and equality and apply it in a production frontend?',
    translation:
      'Explica Type coercion and equality con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I use strict equality and validate conversions at boundaries.',
    seniorAnswer:
      'I use strict equality and validate conversions at boundaries. Object.is has different semantics for NaN and signed zero, which matters for equality-based caching. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'La igualdad abstracta == aplica conversiones que pueden sorprender, mientras === exige el mismo tipo y valor. Object.is trata NaN como igual a sí mismo y distingue -0 de 0. Usa conversiones explícitas en los límites del sistema, especialmente al leer inputs HTML y parámetros de URL.',
    codeLanguage: 'javascript',
    code: "console.log('0' == 0); // true\nconsole.log('0' === 0); // false\nconsole.log(Object.is(NaN, NaN)); // true",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Asumir que Boolean("false") es false: cualquier string no vacío es truthy.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-scope-and-lexical-scope',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Scope and lexical scope and apply it in a production frontend?',
    translation: 'Explica Scope and lexical scope con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Lexical scope is determined by the declaration location.',
    seniorAnswer:
      'Lexical scope is determined by the declaration location. A function retains access to its surrounding environment regardless of which caller invokes it. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'El alcance léxico depende de dónde se define una función, no de dónde se invoca. Cada función busca identificadores en su entorno exterior hasta llegar al global. Los bloques con let y const crean límites adicionales que evitan que variables temporales se filtren a código ajeno.',
    codeLanguage: 'javascript',
    code: "const label = 'outer';\nfunction read() {\n  return label;\n}\nfunction call() {\n  const label = 'inner';\n  return read();\n}\nconsole.log(call()); // outer",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Esperar que read vea las variables locales de call.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-hoisting-and-temporal-dead-zone',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Hoisting and Temporal Dead Zone and apply it in a production frontend?',
    translation:
      'Explica Hoisting and Temporal Dead Zone con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Hoisting prepares bindings before execution.',
    seniorAnswer:
      'Hoisting prepares bindings before execution. let and const are hoisted but remain uninitialized in the temporal dead zone, so early access throws a ReferenceError. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Las declaraciones se preparan al crear el entorno de ejecución. var se inicializa a undefined y las declaraciones de función quedan disponibles, pero let, const y class permanecen sin inicializar en la Temporal Dead Zone. Hoisting no significa que se pueda usar cualquier variable antes de declararla.',
    codeLanguage: 'javascript',
    code: 'console.log(value); // undefined\nvar value = 4;\n// console.log(total); // ReferenceError\nlet total = 2;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Decir que let no se eleva; el binding existe, pero acceder a él antes de inicializarlo falla.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-truthy-falsy-and-nullish-values',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Truthy, falsy and nullish values and apply it in a production frontend?',
    translation:
      'Explica Truthy, falsy and nullish values con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I use nullish coalescing when zero or an empty string is meaningful.',
    seniorAnswer:
      'I use nullish coalescing when zero or an empty string is meaningful. Truthiness is a control-flow conversion, not an indication that an array has elements. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'false, 0, -0, 0n, "", null, undefined y NaN son falsy. Arrays y objetos vacíos son truthy. El operador ?? usa el fallback solo para null y undefined, mientras || también reemplaza valores válidos como cero y string vacío.',
    codeLanguage: 'javascript',
    code: 'const price = 0;\nconsole.log(price || 10); // 10\nconsole.log(price ?? 10); // 0\nconsole.log(Boolean([])); // true',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar || para cantidades donde cero es un dato válido.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-destructuring-and-default-values',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Destructuring and default values and apply it in a production frontend?',
    translation:
      'Explica Destructuring and default values con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Destructuring improves readability but does not validate a payload.',
    seniorAnswer:
      'Destructuring improves readability but does not validate a payload. Its defaults apply to undefined, so I handle nullable API values explicitly. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Destructuring extrae propiedades o posiciones y puede renombrar variables. Los defaults se aplican a undefined, no a null. Combina destructuring con una validación explícita del contrato para no ocultar respuestas incompletas de la API.',
    codeLanguage: 'javascript',
    code: "const { name: displayName, limit = 10 } = { name: 'Sam' };\nconst [first, ...rest] = [1, 2, 3];\nconsole.log(displayName, limit, first, rest);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Creer que {limit: null} usará el valor por defecto.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-spread-rest-and-immutability',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Spread, rest and immutability and apply it in a production frontend?',
    translation:
      'Explica Spread, rest and immutability con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Spread produces a shallow copy.',
    seniorAnswer:
      'Spread produces a shallow copy. Structural sharing lets me update the changed path without cloning the entire application state. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Spread expande un iterable o copia propiedades propias enumerables; rest recoge lo que sobra. La copia de objetos con spread es superficial, así que las referencias anidadas siguen compartidas. Para actualizar estado, copia únicamente la ruta modificada y conserva las demás identidades.',
    codeLanguage: 'javascript',
    code: "const original = { user: { name: 'Ana' }, active: true };\nconst updated = {\n  ...original,\n  user: { ...original.user, name: 'Sam' },\n};\nfunction sum(...values) {\n  return values.reduce((a, b) => a + b, 0);\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Pensar que {...object} desconecta todos los objetos anidados.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-optional-chaining',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Optional chaining and apply it in a production frontend?',
    translation: 'Explica Optional chaining con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Optional chaining handles absent relationships, not arbitrary errors.',
    seniorAnswer:
      'Optional chaining handles absent relationships, not arbitrary errors. I still validate required data and preserve useful failures at API boundaries. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Optional chaining detiene una cadena si el operando es null o undefined. No reemplaza validación, no captura excepciones del método llamado y no protege un identificador global no declarado. Úsalo para relaciones legítimamente opcionales y evita esconder contratos que deberían ser obligatorios.',
    codeLanguage: 'javascript',
    code: "const city = response.user?.address?.city ?? 'Unknown';\nconst result = callbacks.onSuccess?.();",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Agregar ?. en todos los accesos y convertir bugs de contrato en undefined silencioso.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-map-set-and-identity',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Map, Set and identity and apply it in a production frontend?',
    translation: 'Explica Map, Set and identity con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I use Set for membership and Map for keyed lookup.',
    seniorAnswer:
      'I use Set for membership and Map for keyed lookup. Object identity remains reference-based, so entity deduplication should use a stable business key. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Set mantiene valores únicos y Map asocia claves de cualquier tipo con valores. Sus operaciones tienen eficiencia promedio sublineal según el lenguaje; en implementaciones habituales se espera O(1) promedio para lookup. Los objetos se identifican por referencia, así que para deduplicar entidades suele convenir usar su ID.',
    codeLanguage: 'javascript',
    code: "const seen = new Set([1, 2, 2]);\nconst usersById = new Map(\n  [{ id: 1, name: 'Ana' }].map((u) => [u.id, u]),\n);\nconsole.log([...seen], usersById.get(1));",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Esperar que Set deduplique dos objetos distintos con propiedades iguales.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-map',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.map and apply it in a production frontend?',
    translation: 'Explica Array.map con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'map returns un array nuevo con una salida por elemento visitado.',
    seniorAnswer:
      'map returns un array nuevo con una salida por elemento visitado. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del callback. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'map recibe callback(value, index, array), thisArg opcional. Retorna un array nuevo con una salida por elemento visitado. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) + coste del callback. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Transformar cada elemento manteniendo el orden y la cardinalidad. No usarlo solo para efectos secundarios ni asumir que clona los objetos retornados.',
    codeLanguage: 'javascript',
    code: "const labels = [1, 2, 3].map((n, i) => '#' + i + ': ' + n);\nconst view = users.map(({ id, name }) => ({\n  id,\n  label: name.toUpperCase(),\n}));",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No usarlo solo para efectos secundarios ni asumir que clona los objetos retornados',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-filter',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.filter and apply it in a production frontend?',
    translation: 'Explica Array.filter con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'filter returns un array nuevo con los elementos que cumplen el predicado.',
    seniorAnswer:
      'filter returns un array nuevo con los elementos que cumplen el predicado. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del predicado. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'filter recibe predicate(value, index, array), thisArg opcional. Retorna un array nuevo con los elementos que cumplen el predicado. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) + coste del predicado. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Seleccionar un subconjunto sin modificar la colección. No mutar elementos dentro del predicado; las referencias se comparten.',
    codeLanguage: 'javascript',
    code: "const positive = [-1, 0, 3].filter((n) => n > 0);\nconst visible = users.filter(\n  (user) => user.active && user.role === 'admin',\n);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No mutar elementos dentro del predicado; las referencias se comparten',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-reduce',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.reduce and apply it in a production frontend?',
    translation: 'Explica Array.reduce con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'reduce returns el acumulador final de cualquier tipo.',
    seniorAnswer:
      'reduce returns el acumulador final de cualquier tipo. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n); puede degradarse a O(n²) si se copia un acumulador creciente en cada paso. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'reduce recibe reducer(accumulator, value, index, array), initialValue recomendado. Retorna el acumulador final de cualquier tipo. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n); puede degradarse a O(n²) si se copia un acumulador creciente en cada paso. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Agregar, agrupar o construir un resultado único. Sin initialValue falla en un array vacío; evita spread repetido sobre acumuladores grandes.',
    codeLanguage: 'javascript',
    code: 'const total = [2, 3, 5].reduce((sum, n) => sum + n, 0);\nconst groups = users.reduce((out, user) => {\n  (out[user.role] ??= []).push(user);\n  return out;\n}, {});',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Sin initialValue falla en un array vacío; evita spread repetido sobre acumuladores grandes',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-find',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.find and apply it in a production frontend?',
    translation: 'Explica Array.find con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'find returns primer elemento encontrado o undefined.',
    seniorAnswer:
      'find returns primer elemento encontrado o undefined. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina al encontrar coincidencia. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'find recibe predicate(value, index, array), thisArg opcional. Retorna primer elemento encontrado o undefined. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; termina al encontrar coincidencia. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Buscar una entidad cuando solo interesa el primer match. Distinguir un elemento undefined de no encontrar coincidencia si tu dominio admite undefined.',
    codeLanguage: 'javascript',
    code: 'const first = [1, 4, 7].find((n) => n > 3);\nconst selected = users.find((user) => user.id === selectedId);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Distinguir un elemento undefined de no encontrar coincidencia si tu dominio admite undefined',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-findindex',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.findIndex and apply it in a production frontend?',
    translation: 'Explica Array.findIndex con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'findIndex returns primer índice encontrado o -1.',
    seniorAnswer:
      'findIndex returns primer índice encontrado o -1. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina al encontrar coincidencia. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'findIndex recibe predicate(value, index, array), thisArg opcional. Retorna primer índice encontrado o -1. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; termina al encontrar coincidencia. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Localizar una posición para una actualización o inserción. Comprobar -1 antes de usar splice, porque -1 apunta al final.',
    codeLanguage: 'javascript',
    code: 'const index = [3, 8, 9].findIndex((n) => n === 8);\nconst next = users.findIndex((user) => user.id === targetId);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Comprobar -1 antes de usar splice, porque -1 apunta al final',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-some',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.some and apply it in a production frontend?',
    translation: 'Explica Array.some con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'some returns boolean: existe al menos una coincidencia.',
    seniorAnswer:
      'some returns boolean: existe al menos una coincidencia. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; puede terminar temprano. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'some recibe predicate(value, index, array), thisArg opcional. Retorna boolean: existe al menos una coincidencia. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; puede terminar temprano. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Preguntar por existencia o validación parcial. Evitar filter(...).length para una consulta que puede terminar antes.',
    codeLanguage: 'javascript',
    code: 'const hasError = results.some((result) => result.error);\nconsole.log([].some(Boolean)); // false',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Evitar filter(...).length para una consulta que puede terminar antes',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-every',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.every and apply it in a production frontend?',
    translation: 'Explica Array.every con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'every returns boolean: todos los elementos visitados cumplen.',
    seniorAnswer:
      'every returns boolean: todos los elementos visitados cumplen. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina en el primer false. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'every recibe predicate(value, index, array), thisArg opcional. Retorna boolean: todos los elementos visitados cumplen. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; termina en el primer false. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Validar todas las entradas o comprobar invariantes. Un array vacío devuelve true; comprueba longitud si necesitas al menos un elemento.',
    codeLanguage: 'javascript',
    code: 'const allValid = fields.every((field) => field.valid);\nconsole.log([].every(Boolean)); // true',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Un array vacío devuelve true; comprueba longitud si necesitas al menos un elemento',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-includes',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.includes and apply it in a production frontend?',
    translation: 'Explica Array.includes con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'includes returns boolean de pertenencia; usa samevaluezero.',
    seniorAnswer:
      'includes returns boolean de pertenencia; usa samevaluezero. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'includes recibe searchElement, fromIndex opcional. Retorna boolean de pertenencia; usa samevaluezero. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Pertenencia simple en listas pequeñas. Para muchas búsquedas repetidas en una colección grande, construir un Set puede amortizar el coste.',
    codeLanguage: 'javascript',
    code: "console.log([1, NaN].includes(NaN)); // true\nconst allowed = ['admin', 'editor'].includes(role);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Para muchas búsquedas repetidas en una colección grande, construir un Set puede amortizar el coste',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-sort',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.sort and apply it in a production frontend?',
    translation: 'Explica Array.sort con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'sort returns el mismo array, ordenado in place.',
    seniorAnswer:
      'sort returns el mismo array, ordenado in place. I check mutation, empty inputs and callback cost before choosing it; its complexity is Dependiente del motor; típicamente O(n log n). I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'sort recibe compareFn(a, b) opcional. Retorna el mismo array, ordenado in place. Sí modifica el array original. Su complejidad aproximada es Dependiente del motor; típicamente O(n log n). El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Ordenar con un comparador consistente; usar toSorted o copiar para preservar estado. Sin comparador los números se comparan como strings; el comparador no debe devolver un boolean.',
    codeLanguage: 'javascript',
    code: 'const sorted = [...scores].sort((a, b) => a - b);\nconst byName = users.toSorted((a, b) => a.name.localeCompare(b.name));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Sin comparador los números se comparan como strings; el comparador no debe devolver un boolean',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-slice',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.slice and apply it in a production frontend?',
    translation: 'Explica Array.slice con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'slice returns copia superficial de un rango.',
    seniorAnswer:
      'slice returns copia superficial de un rango. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(k), donde k es el número de elementos copiados. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'slice recibe start opcional, end exclusivo opcional. Retorna copia superficial de un rango. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(k), donde k es el número de elementos copiados. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Paginación local, rangos y copias superficiales. end no está incluido; los objetos del resultado siguen siendo los mismos.',
    codeLanguage: 'javascript',
    code: 'const page = items.slice(offset, offset + size);\nconst lastTwo = [1, 2, 3].slice(-2);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'end no está incluido; los objetos del resultado siguen siendo los mismos',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-splice',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.splice and apply it in a production frontend?',
    translation: 'Explica Array.splice con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'splice returns un array con los elementos eliminados.',
    seniorAnswer:
      'splice returns un array con los elementos eliminados. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) por desplazamientos y cantidad de inserciones. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'splice recibe start, deleteCount, ...items. Retorna un array con los elementos eliminados. Sí modifica el array original. Su complejidad aproximada es O(n) por desplazamientos y cantidad de inserciones. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Insertar, borrar o reemplazar en una estructura mutable local. No usar el retorno como si fuera el array actualizado; usar toSpliced si la identidad debe cambiar.',
    codeLanguage: 'javascript',
    code: 'const values = [1, 2, 3];\nconst removed = values.splice(1, 1, 8, 9);\nconst immutable = [1, 2, 3].toSpliced(1, 1, 8);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No usar el retorno como si fuera el array actualizado; usar toSpliced si la identidad debe cambiar',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-flat',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.flat and apply it in a production frontend?',
    translation: 'Explica Array.flat con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'flat returns array nuevo con niveles aplanados.',
    seniorAnswer:
      'flat returns array nuevo con niveles aplanados. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(N) sobre los elementos visitados. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'flat recibe depth opcional, por defecto 1. Retorna array nuevo con niveles aplanados. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(N) sobre los elementos visitados. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Aplanar estructuras de arrays con profundidad conocida. No aplana propiedades de objetos; profundidad infinita no resuelve ciclos.',
    codeLanguage: 'javascript',
    code: 'const once = [1, [2, [3]]].flat();\nconst deep = [1, [2, [3]]].flat(Infinity);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No aplana propiedades de objetos; profundidad infinita no resuelve ciclos',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-flatmap',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.flatMap and apply it in a production frontend?',
    translation: 'Explica Array.flatMap con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'flatMap returns array nuevo después de map y aplanado de un nivel.',
    seniorAnswer:
      'flatMap returns array nuevo después de map y aplanado de un nivel. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n + m), donde m es el tamaño de salida. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'flatMap recibe callback(value, index, array), thisArg opcional. Retorna array nuevo después de map y aplanado de un nivel. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n + m), donde m es el tamaño de salida. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Expandir cero, uno o varios resultados por entrada. Solo aplana un nivel; no sustituye un flat profundo.',
    codeLanguage: 'javascript',
    code: "const words = ['hello world', 'senior frontend'].flatMap((text) =>\n  text.split(' '),\n);\nconst activeItems = users.flatMap((user) =>\n  user.active ? [user.id] : [],\n);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Solo aplana un nivel; no sustituye un flat profundo',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-from',
    category: 'javascript',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Array.from and apply it in a production frontend?',
    translation: 'Explica Array.from con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Array.from returns array nuevo desde la fuente.',
    seniorAnswer:
      'Array.from returns array nuevo desde la fuente. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del mapper. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Array.from recibe iterable o arrayLike, mapFn opcional, thisArg opcional. Retorna array nuevo desde la fuente. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) + coste del mapper. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Normalizar iterables, NodeLists, Sets o generar secuencias. No modificar el DOM directamente en el mapper; una longitud grande requiere memoria proporcional.',
    codeLanguage: 'javascript',
    code: 'const range = Array.from({ length: 5 }, (_, i) => i);\nconst ids = Array.from(new Set([1, 1, 2]));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No modificar el DOM directamente en el mapper; una longitud grande requiere memoria proporcional',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-array-mutation-vs-immutability',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Array mutation vs immutability and apply it in a production frontend?',
    translation:
      'Explica Array mutation vs immutability con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Immutability makes identity-based updates predictable.',
    seniorAnswer:
      'Immutability makes identity-based updates predictable. Structural sharing preserves unchanged references and avoids the cost of cloning the entire state graph. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'La identidad de una colección es parte del contrato cuando un consumidor usa igualdad por referencia. Actualizar con map, filter o spread facilita invalidar selectors y change detection, pero no implica clonar todos los objetos. Prefiere compartir referencias no cambiadas y copiar la ruta editada; evita deep clone como solución general de estado.',
    codeLanguage: 'javascript',
    code: 'const updated = users.map((u) =>\n  u.id === id ? { ...u, active: true } : u,\n);\nconst removed = users.filter((u) => u.id !== id);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Hacer push sobre un array dentro de una signal y esperar que todos los consumers detecten otra referencia.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-closures',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Closures and apply it in a production frontend?',
    translation: 'Explica Closures con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'A closure keeps access to lexical bindings after the outer function returns.',
    seniorAnswer:
      'A closure keeps access to lexical bindings after the outer function returns. It is useful for encapsulation and factories, but retained callbacks can also retain memory. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Una closure combina una función con el entorno léxico que mantiene accesible. Es útil para encapsular estado, crear factories, memoizar y escribir callbacks; captura bindings, no una foto inmutable de sus valores. Una closure puede retener memoria mientras exista una referencia a la función, así que limpia listeners y caches cuando dejan de ser necesarios.',
    codeLanguage: 'javascript',
    code: 'function counter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = counter();\nconsole.log(next(), next()); // 1, 2',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Capturar datos grandes en un listener permanente y olvidar eliminarlo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-execution-context-and-call-stack',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Execution context and call stack and apply it in a production frontend?',
    translation:
      'Explica Execution context and call stack con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'The call stack executes synchronous work.',
    seniorAnswer:
      'The call stack executes synchronous work. Async syntax does not move CPU work to another thread; long tasks still block rendering unless I yield or use a Worker. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Cada llamada síncrona crea un execution context que se apila sobre el anterior. El stack se vacía antes de que se procesen callbacks asíncronos; una función larga bloquea pintura e interacción aunque use datos obtenidos de forma async. Para trabajo pesado, divide tareas o usa un Worker, porque añadir async a una función no hace paralelo su trabajo CPU.',
    codeLanguage: 'javascript',
    code: "function first() {\n  second();\n}\nfunction second() {\n  console.log('stack');\n}\nfirst();\nconsole.log('after');",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Creer que async function evita bloquear el hilo principal durante un loop CPU.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-event-loop-microtasks-and-tasks',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Event loop, microtasks and tasks and apply it in a production frontend?',
    translation:
      'Explica Event loop, microtasks and tasks con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'After synchronous work, microtasks are drained before the next task.',
    seniorAnswer:
      'After synchronous work, microtasks are drained before the next task. A zero-delay timer is not immediate, and an unbounded microtask chain can starve rendering. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Una task ejecuta su JavaScript y después se drena la cola de microtasks antes de que pueda empezar la siguiente task. Promises y queueMicrotask suelen usar microtasks; setTimeout registra una task futura y su delay es un mínimo, no una hora exacta. El navegador también necesita oportunidades de render: microtasks que se reencolan sin límite pueden impedirlas.',
    codeLanguage: 'javascript',
    code: "console.log('A');\nsetTimeout(() => console.log('D'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('B'); // A, B, C, D",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Describir setTimeout(..., 0) como ejecución inmediata o asumir que una microtask nueva espera a otra task.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-promises-and-async-await',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Promises and async/await and apply it in a production frontend?',
    translation: 'Explica Promises and async/await con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Async/await makes promise sequencing readable.',
    seniorAnswer:
      'Async/await makes promise sequencing readable. I distinguish dependent operations from independent work and use finally for cleanup regardless of success or failure. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Una Promise representa un resultado futuro que se resuelve una sola vez. await suspende la continuación de la función async, no todo el hilo, y una función async siempre retorna una Promise. Maneja errores con try/catch al hacer await, usa finally para cleanup y decide explícitamente si las operaciones dependen entre sí o pueden ejecutarse en paralelo.',
    codeLanguage: 'javascript',
    code: "async function load() {\n  try {\n    return await fetch('/api/items').then((r) => r.json());\n  } finally {\n    console.log('cleanup');\n  }\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Olvidar return o await en un callback y crear una Promise rechazada sin consumidor.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-promise-all',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Promise.all and apply it in a production frontend?',
    translation: 'Explica Promise.all con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Promise.all preserves input order and rejects on the first rejection.',
    seniorAnswer:
      'Promise.all preserves input order and rejects on the first rejection. It does not cancel remaining operations; I use it when all results are required together. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Promise.all mantiene el orden de entrada y rechaza cuando una entrada rechaza. Ese rechazo no cancela las otras operaciones. Úsalo para resultados que forman una unidad lógica y maneja una lista vacía, que se resuelve con un array vacío. Si quieres conocer cada resultado individual aunque falle alguno, el contrato corresponde a allSettled.',
    codeLanguage: 'javascript',
    code: 'const [profile, permissions] = await Promise.all([\n  loadProfile(),\n  loadPermissions(),\n]);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Asumir que fail-fast cancela fetches ya iniciados.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-promise-allsettled',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Promise.allSettled and apply it in a production frontend?',
    translation: 'Explica Promise.allSettled con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'allSettled gives a complete outcome for each input.',
    seniorAnswer:
      'allSettled gives a complete outcome for each input. I explicitly inspect statuses and define partial-success behavior instead of treating completion as total success. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'allSettled espera a que todas las entradas terminen y devuelve objetos fulfilled o rejected por posición. Sirve para procesos parciales, batch work y pantallas con recursos independientes. El caller debe decidir cómo presentar fallos; que la Promise global se resuelva no significa que todo el trabajo haya salido bien.',
    codeLanguage: 'javascript',
    code: "const outcomes = await Promise.allSettled([loadA(), loadB()]);\nconst errors = outcomes.filter((x) => x.status === 'rejected');",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Marcar el batch como exitoso solo porque await allSettled no lanzó un error.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-promise-race-and-promise-any',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Promise.race and Promise.any and apply it in a production frontend?',
    translation:
      'Explica Promise.race and Promise.any con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'race picks the first settled outcome; any picks the first fulfillment.',
    seniorAnswer:
      'race picks the first settled outcome; any picks the first fulfillment. Neither cancels other tasks, so cancellation and cleanup remain separate concerns. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'race adopta el primer resultado settled, sea success o failure; any espera el primer success y solo rechaza si todos fallan, con AggregateError. Una lista vacía deja race pendiente, pero any rechaza. Ambos necesitan cancelación externa si las tareas perdedoras consumen recursos: elegir un ganador no aborta el resto.',
    codeLanguage: 'javascript',
    code: 'const firstResult = await Promise.race([request(), timeout()]);\nconst firstSuccess = await Promise.any([replicaA(), replicaB()]);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar race para buscar el primer success o ignorar el coste de las tareas perdedoras.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-this-call-apply-and-bind',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain this, call, apply and bind and apply it in a production frontend?',
    translation:
      'Explica this, call, apply and bind con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Ordinary functions receive this from the call site.',
    seniorAnswer:
      'Ordinary functions receive this from the call site. Arrow functions capture it lexically; binding a callback once preserves the identity needed for later cleanup. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'En una función ordinaria, this depende de cómo se llama: como método, con new, mediante call/apply o con un binding. Las arrow functions capturan this léxicamente y no pueden rebindearlo con call. bind crea una nueva función y también permite preconfigurar argumentos, pero cambiar la identidad del callback afecta la eliminación de listeners.',
    codeLanguage: 'javascript',
    code: "const user = {\n  name: 'Ana',\n  read() {\n    return this.name;\n  },\n};\nconst read = user.read.bind(user);\nconsole.log(read()); // Ana",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Separar un método de su objeto y asumir que conserva this; usar bind nuevo al removeEventListener.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-prototypal-inheritance',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Prototypal inheritance and apply it in a production frontend?',
    translation: 'Explica Prototypal inheritance con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Prototype delegation lets instances share methods.',
    seniorAnswer:
      'Prototype delegation lets instances share methods. I avoid modifying global prototypes and prefer composition when inheritance would create fragile coupling. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Los objetos delegan búsquedas de propiedades a su prototype cuando no tienen una propiedad propia. class es sintaxis sobre este modelo, con reglas adicionales para constructores y métodos. Distingue prototype de una función constructora y el prototype de una instancia; evita modificar prototypes globales en una aplicación.',
    codeLanguage: 'javascript',
    code: "class Person {\n  constructor(name) {\n    this.name = name;\n  }\n}\nclass Developer extends Person {\n  role() {\n    return 'frontend';\n  }\n}\nconst dev = new Developer('Ana');",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir __proto__ con Function.prototype o extender Array.prototype para un helper local.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-currying-and-partial-application',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Currying and partial application and apply it in a production frontend?',
    translation:
      'Explica Currying and partial application con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Currying separates argument application into stages.',
    seniorAnswer:
      'Currying separates argument application into stages. Partial application pre-fills some arguments; both help composition, but readability should justify the abstraction. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Currying transforma una función de varios argumentos en una cadena de funciones. Partial application fija algunos argumentos y produce una función para los restantes; son conceptos relacionados, no idénticos. Úsalos para componer validadores o configuraciones sin convertir interfaces simples en cadenas difíciles de depurar.',
    codeLanguage: 'javascript',
    code: 'const add = (a) => (b) => a + b;\nconst addFive = add(5);\nconsole.log(addFive(3)); // 8',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Llamar currying a cualquier función que devuelve otra función, sin considerar su contrato de argumentos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-memoization',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Memoization and apply it in a production frontend?',
    translation: 'Explica Memoization con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Memoization trades memory for repeated computation.',
    seniorAnswer:
      'Memoization trades memory for repeated computation. Correct keys, deterministic inputs, invalidation and bounded cache size matter more than adding a Map to every function. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Memoizar guarda resultados de una función determinista para entradas repetidas. Una clave incorrecta provoca collisions o resultados stale; una cache sin límite retiene memoria indefinidamente. En un frontend, identifica primero el coste real y define invalidación y tamaño: cachear operaciones baratas puede empeorar el rendimiento.',
    codeLanguage: 'javascript',
    code: 'function memoize(fn) {\n  const cache = new Map();\n  return (key) => {\n    if (!cache.has(key)) cache.set(key, fn(key));\n    return cache.get(key);\n  };\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar if(cache.get(key)) y recalcular resultados válidos como 0 o false.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-debounce',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Debounce and apply it in a production frontend?',
    translation: 'Explica Debounce con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Debounce waits for a quiet period.',
    seniorAnswer:
      'Debounce waits for a quiet period. I define leading and trailing behavior, preserve arguments and context, and separately handle stale asynchronous responses. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Debounce ejecuta cuando deja de llegar actividad durante un intervalo. Es apropiado para búsquedas y autosave; especifica si soporta leading, trailing, cancel y flush. Una búsqueda debounced también necesita manejar respuestas antiguas: limitar llamadas y cancelar efectos stale son problemas distintos.',
    codeLanguage: 'javascript',
    code: 'function debounce(fn, wait) {\n  let timer;\n  return function (...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), wait);\n  };\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Guardar solo el último argumento pero perder this; olvidar limpiar el timer cuando se destruye la pantalla.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-throttle',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Throttle and apply it in a production frontend?',
    translation: 'Explica Throttle con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Throttle bounds execution frequency during continuous activity.',
    seniorAnswer:
      'Throttle bounds execution frequency during continuous activity. I document leading and trailing semantics and choose frame-based scheduling for visual updates when appropriate. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Throttle limita la frecuencia de ejecución aunque la actividad continúe. Para scroll o resize decide leading y trailing y evita perder el último estado si es importante. Un timer no garantiza un frame exacto; para animación visual suele convenir requestAnimationFrame con un contrato específico de rendering.',
    codeLanguage: 'javascript',
    code: 'function throttle(fn, wait) {\n  let last = -Infinity;\n  return (...args) => {\n    const now = Date.now();\n    if (now - last >= wait) {\n      last = now;\n      fn(...args);\n    }\n  };\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Describir throttle como debounce o bloquear la última actualización sin definir trailing.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-shallow-copy-and-deep-copy',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Shallow copy and deep copy and apply it in a production frontend?',
    translation:
      'Explica Shallow copy and deep copy con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'A clone strategy depends on supported types and identity requirements.',
    seniorAnswer:
      'A clone strategy depends on supported types and identity requirements. structuredClone supports many native values and cycles, while JSON cloning is limited to JSON-compatible data. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Una copia superficial mantiene referencias anidadas, mientras una deep copy reconstruye el grafo compatible. structuredClone soporta ciclos y varios tipos nativos, pero no funciones ni todos los objetos del DOM. JSON stringify/parse pierde undefined, prototypes y tipos como Date; elige una estrategia según el contrato, no como receta universal.',
    codeLanguage: 'javascript',
    code: 'const copy = structuredClone({ date: new Date(), values: [1, 2] });\nconst shallow = { ...copy }; // shallow.values === copy.values',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Afirmar que JSON stringify/parse clona cualquier objeto sin cambios de significado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-garbage-collection-and-memory-leaks',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Garbage collection and memory leaks and apply it in a production frontend?',
    translation:
      'Explica Garbage collection and memory leaks con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Garbage collection is about reachability.',
    seniorAnswer:
      'Garbage collection is about reachability. I look for retained listeners, subscriptions and unbounded caches, then verify cleanup with heap snapshots and repeated navigation. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'El collector recupera objetos inalcanzables, no objetos que ya no te interesan pero siguen referenciados. Listeners, timers, closures, caches y subscriptions pueden retener árboles completos. Usa heap snapshots, compara retención tras navegar varias veces y limpia las conexiones con sistemas externos en el ciclo de vida adecuado.',
    codeLanguage: 'javascript',
    code: "const controller = new AbortController();\nwindow.addEventListener('resize', onResize, {\n  signal: controller.signal,\n});\ncontroller.abort(); // remove listener",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Asumir que salir de una ruta elimina automáticamente timers o listeners registrados globalmente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-weakmap-and-weakset',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain WeakMap and WeakSet and apply it in a production frontend?',
    translation: 'Explica WeakMap and WeakSet con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Weak collections avoid retaining object keys solely because of the collection.',
    seniorAnswer:
      'Weak collections avoid retaining object keys solely because of the collection. They suit per-object metadata, but not iterable caches or primitive-key lookup. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Las colecciones weak no mantienen vivas sus claves objeto y no permiten iteración ni tamaño confiable. Son útiles para metadata asociada a objetos, bookkeeping de ciclos y caches ligadas al lifetime de una instancia. No sustituyen Map cuando necesitas enumerar entradas, inspeccionar tamaño o usar claves primitivas.',
    codeLanguage: 'javascript',
    code: "const metadata = new WeakMap();\nconst element = document.createElement('div');\nmetadata.set(element, { visits: 1 });",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Esperar keys(), size o un orden observable de eliminación en una weak collection.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-recursion',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Recursion and apply it in a production frontend?',
    translation: 'Explica Recursion con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I define a base case and a decreasing problem size.',
    seniorAnswer:
      'I define a base case and a decreasing problem size. Recursion consumes stack space, and branching recursion may have exponential time even when the code is short. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Una función recursiva necesita un caso base y una medida que avance hacia él. El coste depende del árbol de llamadas, no solo de las líneas de código: Fibonacci ingenuo es exponencial aunque parezca corto. Analiza también profundidad de stack y considera iteración para entradas grandes o profundas.',
    codeLanguage: 'javascript',
    code: 'function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir O(n) de tiempo con O(1) de espacio cuando cada llamada queda en el stack.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-error-handling-and-cancellation',
    category: 'javascript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Error handling and cancellation and apply it in a production frontend?',
    translation:
      'Explica Error handling and cancellation con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I distinguish transport, domain and cancellation outcomes.',
    seniorAnswer:
      'I distinguish transport, domain and cancellation outcomes. fetch requires explicit status checks; failures should preserve useful context rather than silently becoming successful empty results. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    explanation:
      'Un error de dominio, una falla HTTP y una cancelación no siempre deben mostrarse igual. fetch no rechaza por un status 404: valida response.ok antes de parsear el payload. Conserva contexto útil, utiliza AbortController para cancellation y no captures errores solo para devolver un valor que parece éxito.',
    codeLanguage: 'javascript',
    code: "const controller = new AbortController();\nconst response = await fetch('/api/items', {\n  signal: controller.signal,\n});\nif (!response.ok) throw new Error('HTTP ' + response.status);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Convertir todos los fallos en [] y presentar un estado vacío engañoso.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-type-inference',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Type inference and apply it in a production frontend?',
    translation: 'Explica Type inference con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I rely on local inference and annotate public boundaries.',
    seniorAnswer:
      'I rely on local inference and annotate public boundaries. satisfies checks compatibility while preserving the specific inferred shape of the value. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'TypeScript infiere tipos a partir de inicializadores y contexto de uso. Una anotación ayuda en límites públicos, pero repetir el tipo de cada variable local reduce legibilidad sin aumentar seguridad. Distingue literal types de widening y utiliza satisfies para verificar un contrato sin perder información específica del valor.',
    codeLanguage: 'typescript',
    code: "const level = 'senior'; // literal\nlet role = 'frontend'; // string\nconst config = { retries: 3 } satisfies { retries: number };",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Anotar todo como string o any y perder información que el compilador ya tenía.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-interfaces-vs-type-aliases',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Interfaces vs type aliases and apply it in a production frontend?',
    translation:
      'Explica Interfaces vs type aliases con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Interfaces support declaration merging; type aliases express unions and transformations.',
    seniorAnswer:
      'Interfaces support declaration merging; type aliases express unions and transformations. Both are erased at runtime, so runtime validation remains a separate responsibility. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Interfaces describen contratos de objetos y admiten declaration merging. Un type alias puede representar unions, tuples, primitives y transformaciones, además de objetos. Ninguno valida datos en runtime; elige según la extensión requerida y la semántica del contrato, no porque uno sea siempre más rápido o más seguro.',
    codeLanguage: 'typescript',
    code: 'interface User {\n  id: number;\n  name: string;\n}\ntype Result = { ok: true; value: User } | { ok: false; error: string };',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Afirmar que interface crea una clase en runtime o que type siempre es inferior.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-union-and-intersection-types',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Union and intersection types and apply it in a production frontend?',
    translation:
      'Explica Union and intersection types con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'A union models alternatives; an intersection requires all contracts.',
    seniorAnswer:
      'A union models alternatives; an intersection requires all contracts. I use narrowing for unions and watch for incompatible property intersections that collapse to never. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Una union representa alternativas: solo puedes usar propiedades comunes hasta hacer narrowing. Una intersection exige satisfacer todos los contratos y puede producir never si dos propiedades son incompatibles. Para estados mutuamente excluyentes, una discriminated union suele ser más clara que muchas propiedades opcionales.',
    codeLanguage: 'typescript',
    code: "type Id = string | number;\ntype AuditedUser = User & { createdAt: Date };\nfunction print(id: Id) {\n  return typeof id === 'string' ? id.toUpperCase() : id.toFixed(0);\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir A | B con un objeto que necesariamente contiene todas las propiedades de A y B.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-generics-and-generic-constraints',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Generics and generic constraints and apply it in a production frontend?',
    translation:
      'Explica Generics and generic constraints con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Generics preserve relationships between inputs and outputs.',
    seniorAnswer:
      'Generics preserve relationships between inputs and outputs. Constraints expose only guaranteed capabilities; an unnecessary generic parameter adds complexity without improving the contract. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Un generic conserva la relación entre tipos de entrada y salida. Una constraint limita qué operaciones son válidas sin convertir todos los argumentos al tipo base. Evita parámetros genéricos que no conectan ningún valor: complican la API sin ofrecer información adicional al caller.',
    codeLanguage: 'typescript',
    code: 'function first<T>(items: readonly T[]): T | undefined {\n  return items[0];\n}\nfunction get<T, K extends keyof T>(object: T, key: K): T[K] {\n  return object[key];\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar any dentro de un generic y romper la relación que prometía la firma.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-keyof-and-typeof',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain keyof and typeof and apply it in a production frontend?',
    translation: 'Explica keyof and typeof con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'keyof gives a key union and type-position typeof derives a type from a value.',
    seniorAnswer:
      'keyof gives a key union and type-position typeof derives a type from a value. Neither replaces runtime iteration or validation. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'keyof obtiene la union de claves de un tipo, mientras typeof en posición de tipo deriva el tipo estático de un valor existente. keyof no devuelve valores en runtime; para iterar necesitas Object.keys y manejar su contrato de strings. Combina estas herramientas para construir APIs de acceso seguras sin mantener interfaces duplicadas.',
    codeLanguage: 'typescript',
    code: "const options = { retries: 3, cache: true };\ntype Options = typeof options;\ntype OptionKey = keyof Options; // 'retries' | 'cache'",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir typeof de TypeScript con el operador JavaScript que retorna un string en runtime.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-mapped-types',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Mapped types and apply it in a production frontend?',
    translation: 'Explica Mapped types con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Mapped types transform contracts at compile time.',
    seniorAnswer:
      'Mapped types transform contracts at compile time. Runtime objects still require explicit transformation; modifiers and key remapping help express reusable APIs. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Los mapped types recorren claves a nivel de tipos y construyen un nuevo contrato. Pueden agregar o quitar readonly y optional, y remapear claves con as. No transforman un objeto en runtime: la implementación real debe producir un valor compatible con el tipo declarado.',
    codeLanguage: 'typescript',
    code: 'type Flags<T> = { [K in keyof T]: boolean };\ntype Mutable<T> = { -readonly [K in keyof T]: T[K] };',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Creer que definir Flags<User> cambia un objeto User existente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-conditional-types',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Conditional types and apply it in a production frontend?',
    translation: 'Explica Conditional types con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Conditional types express type-level decisions.',
    seniorAnswer:
      'Conditional types express type-level decisions. I account for distributivity and use infer to extract structure instead of duplicating type parameters. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Un conditional type selecciona un tipo usando extends. Si el parámetro es una union desnuda, normalmente distribuye la condición entre sus miembros; envolverlo en tuples evita esa distribución. infer permite extraer partes de un tipo sin especificarlas como parámetros separados.',
    codeLanguage: 'typescript',
    code: 'type Unwrap<T> = T extends Promise<infer U> ? U : T;\ntype IsString<T> = [T] extends [string] ? true : false;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Ignorar distribución y obtener un resultado distinto cuando T es una union.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-type-guards-and-narrowing',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Type guards and narrowing and apply it in a production frontend?',
    translation:
      'Explica Type guards and narrowing con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'A type guard narrows unknown data, but its predicate must be truthful.',
    seniorAnswer:
      'A type guard narrows unknown data, but its predicate must be truthful. Assertions only change the compiler view and cannot make malformed runtime data safe. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'TypeScript reduce una union mediante typeof, in, instanceof, checks de null y predicados personalizados. Un predicate user-defined promete al compilador que comprobó una forma; si su implementación miente, el programa conserva errores de runtime. Verifica propiedades requeridas y sus tipos en límites de datos desconocidos.',
    codeLanguage: 'typescript',
    code: "function isString(value: unknown): value is string {\n  return typeof value === 'string';\n}\nfunction normalize(value: unknown) {\n  if (isString(value)) return value.trim();\n  throw new Error('Expected string');\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar as User sobre JSON y llamarlo validación.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-discriminated-unions-and-never',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Discriminated unions and never and apply it in a production frontend?',
    translation:
      'Explica Discriminated unions and never con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Discriminated unions encode valid states.',
    seniorAnswer:
      'Discriminated unions encode valid states. Exhaustive handling with never catches missing variants at compile time when the union evolves. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Una propiedad literal compartida permite discriminar variantes y evitar estados imposibles. Un switch exhaustivo puede asignar el caso restante a never para detectar nuevas variantes sin manejar. Es un patrón útil para estados loading, success y error, respuestas de API y comandos.',
    codeLanguage: 'typescript',
    code: "type State =\n  | { kind: 'loading' }\n  | { kind: 'ready'; data: string[] }\n  | { kind: 'error'; message: string };\nfunction unreachable(value: never): never {\n  throw new Error('Unexpected state');\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Modelar todo con loading:boolean, data?:T y error?:string, permitiendo combinaciones inconsistentes.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-function-overloads',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Function overloads and apply it in a production frontend?',
    translation: 'Explica Function overloads con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Overloads define public call signatures; the implementation must satisfy all of them.',
    seniorAnswer:
      'Overloads define public call signatures; the implementation must satisfy all of them. I prefer a union when it expresses the contract more simply. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Las overloads ofrecen firmas públicas diferentes sobre una implementación compatible con todas. La implementación no es una overload que los callers puedan invocar directamente. Si una union simple expresa la relación entre argumentos y retorno, suele ser más mantenible que muchas firmas.',
    codeLanguage: 'typescript',
    code: "function parse(value: string): number;\nfunction parse(value: number): string;\nfunction parse(value: string | number): string | number {\n  return typeof value === 'string' ? Number(value) : String(value);\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Escribir overloads inconsistentes con el runtime o ignorar cómo se comporta un argumento que ya es una union.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-unknown-any-never-and-void',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain unknown, any, never and void and apply it in a production frontend?',
    translation:
      'Explica unknown, any, never and void con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'unknown protects boundaries by requiring narrowing; any opts out of checking.',
    seniorAnswer:
      'unknown protects boundaries by requiring narrowing; any opts out of checking. never models impossible outcomes, while void says the return value is not part of the caller contract. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'unknown permite recibir cualquier valor pero exige narrowing antes de usarlo; any desactiva comprobaciones y propaga inseguridad. never representa una posibilidad imposible o una función que nunca retorna normalmente. void expresa que el caller no debe depender de un valor retornado, sin ser equivalente a null.',
    codeLanguage: 'typescript',
    code: "function consume(value: unknown) {\n  if (typeof value === 'number') return value + 1;\n}\nfunction fail(message: string): never {\n  throw new Error(message);\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Afirmar que unknown y any ofrecen la misma seguridad o que void significa que la implementación no puede retornar nada.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-structural-typing',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Structural typing and apply it in a production frontend?',
    translation: 'Explica Structural typing con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'TypeScript is primarily structurally typed.',
    seniorAnswer:
      'TypeScript is primarily structurally typed. Branded types can distinguish semantically different identifiers, but runtime validation and controlled constructors still matter. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'TypeScript compara formas, no nombres de clases o interfaces, en la mayoría de contratos. Los excess property checks de object literals no convierten el lenguaje en nominal typing. Puedes usar branded types para distinguir identificadores con la misma representación, pero debes mantener una estrategia coherente de creación y validación.',
    codeLanguage: 'typescript',
    code: "interface Identified {\n  id: number;\n}\nconst detailed = { id: 1, name: 'Ana' };\nconst basic: Identified = detailed;",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Esperar que dos interfaces con igual forma sean incompatibles solo por tener nombres distintos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-template-literal-types',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Template literal types and apply it in a production frontend?',
    translation: 'Explica Template literal types con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Template literal types constrain finite string vocabularies at compile time.',
    seniorAnswer:
      'Template literal types constrain finite string vocabularies at compile time. Large combinations can hurt maintainability, and external strings still need validation. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Los template literal types componen unions de strings y permiten contratos como nombres de eventos y claves de traducción. Una union grande puede aumentar el trabajo del checker y resultar difícil de leer. Úsalos para vocabularios finitos y no como un sustituto de la validación de strings externos.',
    codeLanguage: 'typescript',
    code: "type Action = 'created' | 'updated';\ntype EventName = `user:${Action}`;\nconst event: EventName = 'user:created';",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Pensar que un string obtenido de la red cumple el tipo sin validarlo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-reusable-typed-transformations',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Reusable typed transformations and apply it in a production frontend?',
    translation:
      'Explica Reusable typed transformations con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I extract generics from real repeated use cases.',
    seniorAnswer:
      'I extract generics from real repeated use cases. A typed transformation should preserve an actual input-output relationship rather than promise a shape through a broad assertion. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Una función genérica reutilizable debe preservar información útil sin esconder errores con casts amplios. Diseña primero casos de uso concretos y luego extrae la relación de tipos; demasiados parámetros genéricos suelen indicar sobrearquitectura. Prefiere contratos que devuelvan unknown cuando no puedes demostrar la forma de salida.',
    codeLanguage: 'typescript',
    code: 'function pluck<T, K extends keyof T>(\n  items: readonly T[],\n  key: K,\n): T[K][] {\n  return items.map((item) => item[key]);\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Devolver T desde una operación que acepta cualquier JSON sin una validación que lo justifique.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-partial-utility-type',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Partial utility type and apply it in a production frontend?',
    translation: 'Explica Partial utility type con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Partial transforms a type-level contract.',
    seniorAnswer:
      'Partial transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Vuelve opcionales las propiedades de primer nivel; no hace una transformación profunda ni valida un patch. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    codeLanguage: 'typescript',
    code: 'type UserPatch = Partial<User>;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No aplicar un patch entero sin elegir qué campos se permiten editar.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-required-utility-type',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Required utility type and apply it in a production frontend?',
    translation: 'Explica Required utility type con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Required transforms a type-level contract.',
    seniorAnswer:
      'Required transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Quita el modificador optional de las propiedades; no elimina automáticamente null de un tipo nullable. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    codeLanguage: 'typescript',
    code: 'type CompleteUser = Required<User>;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No confundir presencia obligatoria de la clave con un valor no-null.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-pick-utility-type',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Pick utility type and apply it in a production frontend?',
    translation: 'Explica Pick utility type con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Pick transforms a type-level contract.',
    seniorAnswer:
      'Pick transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Selecciona un subconjunto de claves existentes y conserva sus tipos y modificadores. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    codeLanguage: 'typescript',
    code: "type UserSummary = Pick<User, 'id' | 'name'>;",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No usarlo como filtro runtime de un objeto: las demás propiedades siguen existiendo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-omit-utility-type',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Omit utility type and apply it in a production frontend?',
    translation: 'Explica Omit utility type con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Omit transforms a type-level contract.',
    seniorAnswer:
      'Omit transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Construye un contrato sin las claves seleccionadas, pero no borra propiedades en runtime. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    codeLanguage: 'typescript',
    code: "type PublicUser = Omit<User, 'passwordHash'>;",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No confiar en Omit para evitar que un secreto se serialice; debes construir el objeto público.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-record-utility-type',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Record utility type and apply it in a production frontend?',
    translation: 'Explica Record utility type con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Record transforms a type-level contract.',
    seniorAnswer:
      'Record transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Describe un objeto cuyas claves se asocian con un tipo de valor. Para acceso parcial por claves arbitrarias, modela también la posibilidad de undefined. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    codeLanguage: 'typescript',
    code: 'type Counts = Record<string, number | undefined>;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No asumir que una clave arbitraria existe porque la anotación dice Record<string, number>.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-readonly-utility-type',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Readonly utility type and apply it in a production frontend?',
    translation: 'Explica Readonly utility type con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Readonly transforms a type-level contract.',
    seniorAnswer:
      'Readonly transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Impide asignaciones a propiedades desde ese contrato; no congela objetos ni hace readonly profundo. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    codeLanguage: 'typescript',
    code: 'type ReadonlyUser = Readonly<User>;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No tratarlo como Object.freeze ni como una protección runtime contra otro alias mutable.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-returntype-utility-type',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain ReturnType utility type and apply it in a production frontend?',
    translation: 'Explica ReturnType utility type con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'ReturnType transforms a type-level contract.',
    seniorAnswer:
      'ReturnType transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Extrae el tipo de retorno de una función; para async normalmente obtendrás Promise<T> y puedes usar Awaited. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    codeLanguage: 'typescript',
    code: 'type Output = ReturnType<typeof loadUser>;\ntype UserValue = Awaited<Output>;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No olvidar que una función async retorna una Promise, incluso si su body retorna un objeto.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-parameters-utility-type',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Parameters utility type and apply it in a production frontend?',
    translation: 'Explica Parameters utility type con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Parameters transforms a type-level contract.',
    seniorAnswer:
      'Parameters transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Extrae los parámetros de una función como tuple; ayuda a wrappers que preservan la firma de sus argumentos. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    codeLanguage: 'typescript',
    code: 'type Args = Parameters<typeof fetchUser>;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No perder los elementos optional o rest de la tuple al diseñar el wrapper.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-nonnullable-utility-type',
    category: 'typescript',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain NonNullable utility type and apply it in a production frontend?',
    translation: 'Explica NonNullable utility type con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'NonNullable transforms a type-level contract.',
    seniorAnswer:
      'NonNullable transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    explanation:
      'Elimina null y undefined de una union a nivel de tipos; no hace un check sobre un valor. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    codeLanguage: 'typescript',
    code: 'type ValidId = NonNullable<string | null | undefined>;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No usarlo como excusa para saltarse el narrowing de datos opcionales en runtime.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-angular-architecture',
    category: 'angular',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Angular architecture and apply it in a production frontend?',
    translation: 'Explica Angular architecture con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I organize by feature and make state ownership explicit.',
    seniorAnswer:
      'I organize by feature and make state ownership explicit. Components render and handle interactions, while service boundaries isolate meaningful orchestration and API access. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Angular organiza UI, estado y acceso a sistemas externos mediante componentes, servicios, DI y routing. Una arquitectura por features mantiene juntos contratos y casos de uso que cambian juntos. No conviertas cada helper en un servicio: define primero ownership del estado y límites de la feature, y extrae abstracciones cuando eliminan duplicación real.',
    codeLanguage: 'typescript',
    code: 'src / app / features / orders / orders - page.ts;\norders - state.service.ts;\norders - api.service.ts;\norder.models.ts;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Crear capas pass-through que agregan nombres pero no responsabilidades.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-standalone-components-and-ngmodules',
    category: 'angular',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Standalone Components and NgModules and apply it in a production frontend?',
    translation:
      'Explica Standalone Components and NgModules con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Standalone components simplify dependency visibility and lazy loading.',
    seniorAnswer:
      'Standalone components simplify dependency visibility and lazy loading. NgModules remain relevant in legacy systems; migration must preserve provider scope and behavior. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Standalone Components declaran sus dependencias de template en imports y facilitan lazy loading por ruta. NgModules siguen siendo importantes al mantener aplicaciones legacy y librerías basadas en ese mecanismo. Migrar requiere verificar providers, scopes y routing: eliminar un módulo sin entender su ownership puede cambiar el lifetime de servicios.',
    codeLanguage: 'typescript',
    code: "@Component({\n  selector: 'app-user',\n  imports: [RouterLink],\n  template: '<a routerLink=\"/users\">Users</a>',\n})\nexport class UserPage {}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir imports de template con providers de DI o afirmar que NgModules dejaron de funcionar.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-component-lifecycle',
    category: 'angular',
    difficulty: 'Easy',
    priority: 'High',
    question: 'How would you explain Component lifecycle and apply it in a production frontend?',
    translation: 'Explica Component lifecycle con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I separate initialization from DOM-dependent work.',
    seniorAnswer:
      'I separate initialization from DOM-dependent work. Render lifecycle APIs are appropriate for focus and measurements, while state and business logic should be updated before rendering. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'El constructor establece dependencias y estado inicial; los inputs requeridos pueden no estar disponibles todavía. ngOnInit procesa una inicialización que ya tiene inputs, y los hooks de vista corresponden al DOM creado. Para una operación DOM tras el siguiente render usa afterNextRender; no retrases lógica de negocio con timers para arreglar orden de ejecución.',
    codeLanguage: 'typescript',
    code: 'private readonly injector = inject(Injector);\nfocusNewRow() {\n  afterNextRender(() => this.firstInput()?.nativeElement.focus(), {\n    injector: this.injector,\n  });\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Leer un input.required en el constructor antes de que Angular lo asigne.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-dependency-injection-and-injector-hierarchy',
    category: 'angular',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Dependency Injection and injector hierarchy and apply it in a production frontend?',
    translation:
      'Explica Dependency Injection and injector hierarchy con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Provider scope determines state lifetime.',
    seniorAnswer:
      'Provider scope determines state lifetime. I use root for stateless shared access and page-level providers for feature state that should be isolated. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'DI resuelve un token desde el injector local hacia sus ancestros. Un provider en un componente crea un lifetime distinto al de un servicio root; el alcance debe coincidir con el caso de uso. inject funciona en un injection context, no en cualquier callback asíncrono: captura las dependencias durante construcción o usa un contexto explícito.',
    codeLanguage: 'typescript',
    code: "@Injectable()\nexport class PageState {}\n@Component({ providers: [PageState], template: '' })\nexport class Page {\n  readonly state = inject(PageState);\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Declarar todo providedIn root y compartir accidentalmente estado entre páginas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-component-communication',
    category: 'angular',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Component communication and apply it in a production frontend?',
    translation: 'Explica Component communication con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Inputs carry owned data down and outputs communicate intent up.',
    seniorAnswer:
      'Inputs carry owned data down and outputs communicate intent up. Shared services are useful across unrelated components, but should expose readonly state and explicit mutations. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Inputs expresan datos del owner al consumidor; outputs expresan intents o eventos sin transferir ownership al hijo. model combina un signal input/output para un valor editable cuando el two-way binding expresa bien el contrato. Para consumidores sin relación directa usa un servicio con selectors readonly y métodos explícitos de mutación.',
    codeLanguage: 'typescript',
    code: 'readonly user = input.required<User>();\nreadonly saved = output<User>();\nreadonly selected = model(false);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Mutar en el hijo un objeto recibido del padre y asumir que cambió su identidad.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-signal-inputs-outputs-and-model',
    category: 'angular',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain Signal inputs, outputs and model and apply it in a production frontend?',
    translation:
      'Explica Signal inputs, outputs and model con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Signal APIs make component contracts explicit and typed.',
    seniorAnswer:
      'Signal APIs make component contracts explicit and typed. I avoid mirrored writable copies unless an edit-session policy clearly defines synchronization. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'input produce un valor readonly para el consumidor; output crea un canal de eventos tipado y model expone una edición con evento Change correspondiente. Declara readonly la referencia de estas APIs y separa values obligatorios de opcionales. Un alias cambia el nombre público del binding, no la variable que lees en el componente.',
    codeLanguage: 'typescript',
    code: "readonly count = input(0);\nreadonly closed = output<void>();\nreadonly value = model('');\nclose() {\n  this.closed.emit();\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar effect para copiar automáticamente un input en otro signal sin definir qué ocurre cuando el usuario lo edita.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-viewchild-contentchild-and-projection',
    category: 'angular',
    difficulty: 'Easy',
    priority: 'High',
    question:
      'How would you explain ViewChild, ContentChild and projection and apply it in a production frontend?',
    translation:
      'Explica ViewChild, ContentChild and projection con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'View queries inspect a component view, while content queries inspect projected content.',
    seniorAnswer:
      'View queries inspect a component view, while content queries inspect projected content. Signal queries react to conditional views; neither is a shortcut through a child component boundary. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Las view queries buscan en la vista del componente; content queries buscan contenido proyectado por el caller. Las versiones signal viewChild y contentChild actualizan su resultado reactivamente cuando una vista condicional cambia. ng-content define slots de proyección, pero el componente debe documentar qué puede proyectarse y cómo se maneja la accesibilidad.',
    codeLanguage: 'typescript',
    code: 'readonly editor = viewChild<ElementRef<HTMLInputElement>>(\'editor\');\nreadonly action = contentChild(ActionButton);\n// template: <ng-content select="[actions]" />',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Esperar que ViewChild encuentre automáticamente elementos dentro del template privado de un componente hijo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-change-detection-and-onpush',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Change detection and OnPush and apply it in a production frontend?',
    translation:
      'Explica Change detection and OnPush con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'OnPush is driven by more than input references: events and reactive dependencies also matter.',
    seniorAnswer:
      'OnPush is driven by more than input references: events and reactive dependencies also matter. I design explicit immutable updates rather than using manual detection to hide unclear ownership. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Change detection evalúa los bindings afectados y sincroniza el DOM. OnPush reduce las comprobaciones de subárboles según inputs, eventos y dependencias reactivas, pero no elimina la actualización por eventos ni signals. Una mutación silenciosa de objetos compartidos puede dejar UI stale; usa referencias y ownership claros en lugar de detectChanges como parche permanente.',
    codeLanguage: 'typescript',
    code: 'readonly users = signal<User[]>([]);\nactivate(id: number) {\n  this.users.update((list) =>\n    list.map((u) => (u.id === id ? { ...u, active: true } : u)),\n  );\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Explicar OnPush como un modo que actualiza solo cuando cambia un input.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-zone-js-and-zoneless-angular',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Zone.js and zoneless Angular and apply it in a production frontend?',
    translation:
      'Explica Zone.js and zoneless Angular con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Zoneless change detection relies on explicit framework notifications.',
    seniorAnswer:
      'Zoneless change detection relies on explicit framework notifications. Signals work naturally, but legacy mutable fields and third-party assumptions must be reviewed during migration. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Zone.js intercepta tareas asíncronas para ayudar a Angular a saber cuándo comprobar cambios. Zoneless Angular usa notificaciones explícitas como signals, eventos y APIs del framework, reduciendo dependencias de ese patching global. La migración debe identificar estado mutable que no notifica y comprobar librerías que asumían NgZone.',
    codeLanguage: 'typescript',
    code: 'readonly loading = signal(false);\nasync load() {\n  this.loading.set(true);\n  try {\n    await this.fetch();\n  } finally {\n    this.loading.set(false);\n  }\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Pensar que retirar Zone.js convierte automáticamente todo estado mutable en reactivo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-signals',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Signals and apply it in a production frontend?',
    translation: 'Explica Signals con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Signals track value dependencies and make reactive updates explicit.',
    seniorAnswer:
      'Signals track value dependencies and make reactive updates explicit. I expose readonly selectors and keep write access with the state owner. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Una signal contiene un valor observable por Angular y sus dependencias. set reemplaza el valor y update calcula el siguiente desde el actual; ambos necesitan una actualización que respecte el equality configurado. Expón readonly signals para consumidores y reserva mutaciones para el owner del estado; esto simplifica tracing y pruebas.',
    codeLanguage: 'typescript',
    code: 'private readonly _count = signal(0);\nreadonly count = this._count.asReadonly();\nincrement() {\n  this._count.update((value) => value + 1);\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Leer la signal sin invocarla en un template o mutar un objeto sin notificar un cambio.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-computed',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain computed and apply it in a production frontend?',
    translation: 'Explica computed con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Computed signals derive memoized state with dynamic dependencies.',
    seniorAnswer:
      'Computed signals derive memoized state with dynamic dependencies. I keep them pure and use them instead of synchronizing redundant writable state. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'computed deriva un valor de signals y memoriza el resultado hasta que una dependencia cambia. Sus dependencias son dinámicas: solo se registran las leídas durante esa evaluación. Debe ser una transformación pura; no hagas requests, persistencia ni mutaciones dentro de una computed.',
    codeLanguage: 'typescript',
    code: 'readonly items = signal<Item[]>([]);\nreadonly total = computed(() =>\n  this.items().reduce((sum, item) => sum + item.price, 0),\n);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar effect para mantener un total que puede calcularse directamente con computed.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-effect',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain effect and apply it in a production frontend?',
    translation: 'Explica effect con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I reserve effects for imperative synchronization.',
    seniorAnswer:
      'I reserve effects for imperative synchronization. Derived state belongs in computed selectors; resource-producing effects need cleanup. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'effect es un puente entre signals y sistemas imperativos como charts, almacenamiento o logging. Se reejecuta al cambiar dependencias y debe limpiar recursos creados en la ejecución anterior cuando corresponda. No es el mecanismo normal para propagar estado derivado: computed o un handler explícito suelen expresar mejor ese flujo.',
    codeLanguage: 'typescript',
    code: 'effect((onCleanup) => {\n  const id = setTimeout(() => log(this.query()), 300);\n  onCleanup(() => clearTimeout(id));\n});',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Crear ciclos de escritura entre effects o usarlo para coordinar cada evento de UI.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-linkedsignal',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain linkedSignal and apply it in a production frontend?',
    translation: 'Explica linkedSignal con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'linkedSignal is writable derived state.',
    seniorAnswer:
      'linkedSignal is writable derived state. It is useful when a user selection should reconcile with refreshed options while preserving a still-valid previous value. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'linkedSignal modela estado editable que se reinicia o reconcilia al cambiar una fuente. A diferencia de computed, permite set y update; a diferencia de dos signals con un effect, expresa la relación de dependencia directamente. Puede usar el valor anterior para conservar una selección si sigue siendo válida tras refrescar la lista.',
    codeLanguage: 'typescript',
    code: 'readonly selectedId = linkedSignal({\n  source: this.options,\n  computation: (options, previous) =>\n    options.some((o) => o.id === previous?.value)\n      ? previous!.value\n      : (options[0]?.id ?? null),\n});',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Elegir linkedSignal para un valor que nunca necesita ser editado; computed es más simple en ese caso.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-signal-equality',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Signal equality and apply it in a production frontend?',
    translation: 'Explica Signal equality con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Equality controls which updates propagate.',
    seniorAnswer:
      'Equality controls which updates propagate. A custom comparator must preserve every semantically relevant change; deep comparisons have their own performance cost. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Por defecto una signal detecta cambios con Object.is. Una equality personalizada puede evitar recomputaciones, pero una comparación demasiado amplia oculta cambios importantes y una deep comparison puede costar más que actualizar la UI. Define la semántica del dato antes de optimizar y mide escenarios representativos.',
    codeLanguage: 'typescript',
    code: "readonly filters = signal(\n  { query: '', page: 1 },\n  {\n    equal: (a, b) => a.query === b.query && a.page === b.page,\n  },\n);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Ignorar una propiedad utilizada por la UI dentro del equality y crear estado stale.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-rxjs-interop-with-signals',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain RxJS interop with signals and apply it in a production frontend?',
    translation:
      'Explica RxJS interop with signals con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Signals are good for synchronous state reads; RxJS models asynchronous events and cancellation.',
    seniorAnswer:
      'Signals are good for synchronous state reads; RxJS models asynchronous events and cancellation. Interop should create stable subscriptions with explicit initial and error behavior. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'toSignal convierte un Observable en una lectura de estado y necesita una política inicial antes de la primera emisión. toObservable expone una signal como stream, útil para pipelines de búsqueda y cancellation. Mantén una única suscripción por conversión y entiende que errors y completion del stream no son simplemente un valor extra de UI.',
    codeLanguage: 'typescript',
    code: "readonly query = signal('');\nreadonly results = toSignal(\n  toObservable(this.query).pipe(\n    debounceTime(250),\n    switchMap((q) => this.api.search(q)),\n  ),\n  { initialValue: [] },\n);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Crear toSignal repetidamente dentro de un getter o ignorar la política de errores del stream.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-reactive-forms-and-template-driven-forms',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Reactive Forms and template-driven forms and apply it in a production frontend?',
    translation:
      'Explica Reactive Forms and template-driven forms con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Reactive Forms exposes an explicit control model; template-driven forms favors template declarations.',
    seniorAnswer:
      'Reactive Forms exposes an explicit control model; template-driven forms favors template declarations. I choose based on complexity and maintenance context, and understand disabled-value semantics. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Reactive Forms ofrece un modelo explícito de controles, validators y streams; template-driven forms usa directivas como ngModel para formularios pequeños. Debes conocer ambos en entrevistas y migraciones legacy. En código moderno de esta aplicación se favorecen signals y APIs actuales, sin fingir que los modelos legacy dejaron de existir.',
    codeLanguage: 'typescript',
    code: "const form = new FormGroup({\n  email: new FormControl('', { nonNullable: true }),\n});\nform.controls.email.valueChanges.subscribe((value) =>\n  console.log(value),\n);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir value con getRawValue: los controles disabled se excluyen del primero.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-signal-forms-in-angular-22',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Signal Forms in Angular 22 and apply it in a production frontend?',
    translation:
      'Explica Signal Forms in Angular 22 con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Signal Forms separates model values from field state.',
    seniorAnswer:
      'Signal Forms separates model values from field state. I verify the installed Angular version and bind controls through its supported field directive rather than duplicating form values. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'La instalación de esta aplicación usa Angular 22.3.3, donde form y las APIs públicas de Signal Forms están disponibles en @angular/forms/signals. El backing model signal contiene los valores, y el field tree expone validación, touched y disabled. Verifica la documentación y las anotaciones de tu versión antes de migrar: el API experimental WebMCP es un mecanismo distinto y no cambia el estado de todo Signal Forms.',
    codeLanguage: 'typescript',
    code: "import {\n  form,\n  required,\n  email,\n  FormField,\n} from '@angular/forms/signals';\n\nreadonly values = signal({ email: '' });\nreadonly fields = form(this.values, (path) => {\n  required(path.email);\n  email(path.email);\n});",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar documentación de una versión diferente o tratar el field tree como una segunda copia de todos los valores.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Angular Signal Forms overview',
        url: 'https://angular.dev/guide/forms/signals/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-custom-and-asynchronous-validators',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Custom and asynchronous validators and apply it in a production frontend?',
    translation:
      'Explica Custom and asynchronous validators con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Validators should be pure and predictable.',
    seniorAnswer:
      'Validators should be pure and predictable. Async checks need pending, cancellation and error policies, while server constraints remain the final authority. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Un validator síncrono devuelve errores o null según el contrato del sistema de forms; no modifica otros controles como efecto secundario. Los async validators deben manejar cancellation, pending y errores de transporte sin bloquear para siempre el formulario. Validar disponibilidad de un nombre en el cliente no reemplaza una constraint del servidor.',
    codeLanguage: 'typescript',
    code: "const matching = (group: AbstractControl) =>\n  group.get('password')?.value === group.get('confirm')?.value\n    ? null\n    : { mismatch: true };",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Hacer requests en un validator síncrono o devolver una Promise que nunca termina.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-dynamic-forms-and-controlvalueaccessor',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Dynamic forms and ControlValueAccessor and apply it in a production frontend?',
    translation:
      'Explica Dynamic forms and ControlValueAccessor con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'A custom control must distinguish model writes from user changes.',
    seniorAnswer:
      'A custom control must distinguish model writes from user changes. Stable identity matters in dynamic forms, and the control must implement value, touched and disabled contracts. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Dynamic forms construye campos a partir de un schema o de datos del dominio; conserva IDs estables para no perder foco y estado. ControlValueAccessor conecta un control personalizado con Reactive Forms mediante writeValue, callbacks change/touched y disabled. No debe emitir onChange como consecuencia de writeValue, porque eso crea feedback loops.',
    codeLanguage: 'typescript',
    code: 'writeValue(value: string): void {\n  this.value = value;\n}\nregisterOnChange(fn: (value: string) => void): void {\n  this.onChange = fn;\n}\nuserChanged(value: string): void {\n  this.value = value;\n  this.onChange(value);\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Llamar onChange desde writeValue o olvidar reportar touched y disabled.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-angular-router-guards-and-resolvers',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Angular Router, guards and resolvers and apply it in a production frontend?',
    translation:
      'Explica Angular Router, guards and resolvers con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Routing maps URL state to UI state.',
    seniorAnswer:
      'Routing maps URL state to UI state. Guards improve navigation behavior but are not authorization boundaries; resolvers should load only data that justifies delaying navigation. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'El Router mapea URLs a estados de pantalla y puede lazy-load features. Guards controlan navegación en el cliente y resolvers preparan datos, pero ninguno sustituye autorización del backend. Evita bloquear toda la navegación por datos secundarios; usa loading states y define errores y redirects de forma explícita.',
    codeLanguage: 'typescript',
    code: "export const authGuard: CanActivateFn = () =>\n  inject(AuthState).loggedIn() ||\n  inject(Router).createUrlTree(['/login']);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Retornar false y además navegar manualmente, o usar un guard como límite de seguridad.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-httpclient-and-http-interceptors',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain HttpClient and HTTP interceptors and apply it in a production frontend?',
    translation:
      'Explica HttpClient and HTTP interceptors con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'HttpClient requests are cold and interceptors compose cross-cutting behavior.',
    seniorAnswer:
      'HttpClient requests are cold and interceptors compose cross-cutting behavior. I clone requests, limit credential scope, and coordinate refresh flows instead of retrying blindly. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'HttpClient retorna Observables cold: la request se inicia al subscribirse. Los interceptors funcionales pueden agregar auth, tracing o errores comunes; clona requests porque sus propiedades son inmutables. Una política de refresh token debe coordinar requests concurrentes y no enviar credenciales a origins ajenos.',
    codeLanguage: 'typescript',
    code: "export const auth: HttpInterceptorFn = (request, next) => {\n  const token = inject(AuthState).token();\n  return next(\n    token\n      ? request.clone({\n          setHeaders: { Authorization: 'Bearer ' + token },\n        })\n      : request,\n  );\n};",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Hacer varias subscriptions involuntarias a la misma request o agregar tokens a cualquier URL.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-lazy-loading-and-deferred-views',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Lazy loading and deferred views and apply it in a production frontend?',
    translation:
      'Explica Lazy loading and deferred views con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Lazy routes and deferred views split different UI boundaries.',
    seniorAnswer:
      'Lazy routes and deferred views split different UI boundaries. I measure both initial delivery and the user-visible cost of loading a feature later. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Lazy routes separan código por feature y se cargan cuando una navegación lo necesita. @defer separa una parte del template según triggers y requiere placeholders, loading y error adecuados. No son equivalentes a server-side streaming ni una solución universal: evita diferir contenido crítico visible de inmediato.',
    codeLanguage: 'typescript',
    code: "const routes = [\n  {\n    path: 'reports',\n    loadComponent: () =>\n      import('./reports').then((module) => module.Reports),\n  },\n];\n\n// Template:\n// @defer (on viewport) {\n//   <heavy-chart />\n// } @placeholder {\n//   <chart-skeleton />\n// }",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Medir solo el bundle inicial e ignorar el tiempo de carga y las requests de las rutas más usadas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-dynamic-components',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Dynamic components and apply it in a production frontend?',
    translation: 'Explica Dynamic components con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Dynamic components need explicit lifecycle and provider ownership.',
    seniorAnswer:
      'Dynamic components need explicit lifecycle and provider ownership. I use a typed component registry instead of arbitrary HTML or unchecked configuration. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Los componentes dinámicos permiten cargar contenido según configuración, pero deben conservar contratos claros y ownership de providers. Angular ofrece NgComponentOutlet y creación programática mediante ViewContainerRef; no necesitan construir HTML arbitrario. Define cleanup, inputs, outputs y una política de componentes permitidos antes de usar esta capacidad para un plugin system.',
    codeLanguage: 'typescript',
    code: "readonly host = viewChild.required('host', {\n  read: ViewContainerRef,\n});\nopen() {\n  const ref = this.host().createComponent(Details);\n  ref.setInput('id', 42);\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Mantener ComponentRefs creados sin destruirlos al cambiar de pantalla.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-custom-directives',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Custom directives and apply it in a production frontend?',
    translation: 'Explica Custom directives con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Directives are useful for reusable element behavior.',
    seniorAnswer:
      'Directives are useful for reusable element behavior. I keep business rules outside presentation directives and prefer declarative host bindings over unnecessary DOM mutation. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Una directiva encapsula comportamiento reutilizable asociado a un elemento o a un patrón de template. Puede usar inputs y host bindings para expresar el contrato sin duplicar componentes visuales. Evita acceso directo a DOM cuando un binding expresa lo mismo; limpia listeners y usa abstracciones compatibles con SSR cuando corresponda.',
    codeLanguage: 'typescript',
    code: "@Directive({\n  selector: '[appHighlight]',\n  host: { '[class.highlight]': 'enabled()' },\n})\nexport class Highlight {\n  readonly enabled = input(true);\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Esconder reglas de negocio complejas en una directiva de presentación.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-custom-pipes-pure-and-impure',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Custom pipes, pure and impure and apply it in a production frontend?',
    translation:
      'Explica Custom pipes, pure and impure con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Pure pipes depend on changed inputs; impure pipes can run frequently.',
    seniorAnswer:
      'Pure pipes depend on changed inputs; impure pipes can run frequently. Expensive collection derivation belongs in memoized state rather than repeated formatting work. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Un pipe pure se recalcula cuando cambian sus entradas por referencia o valor, no por cualquier mutación interna. Un pipe impure puede ejecutarse con mucha frecuencia y debe ser realmente barato. Para formatos simples usa pipes; para estado derivado complejo usa computed o selectors y evita filtrar una gran colección en cada comprobación.',
    codeLanguage: 'typescript',
    code: "@Pipe({ name: 'initials' })\nexport class Initials implements PipeTransform {\n  transform(name: string): string {\n    return name\n      .split(' ')\n      .map((x) => x[0])\n      .join('');\n  }\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Hacer requests dentro de un pipe o usar pure:false para ocultar mutaciones de estado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-angular-material-and-angular-cdk',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Angular Material and Angular CDK and apply it in a production frontend?',
    translation:
      'Explica Angular Material and Angular CDK con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Material provides themed accessible components; CDK provides lower-level interaction primitives.',
    seniorAnswer:
      'Material provides themed accessible components; CDK provides lower-level interaction primitives. Application-level labeling, focus flow and contrast still need verification. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Material aporta componentes visuales con comportamiento accesible, y CDK ofrece primitivas de interacción sin imponer una apariencia completa. Usa los tokens de tema y las APIs documentadas en vez de selectores profundos frágiles. La accesibilidad no termina al importar Material: labels, foco, contraste y flujo de teclado siguen siendo responsabilidad de la aplicación.',
    codeLanguage: 'typescript',
    code: "import { MatDialog } from '@angular/material/dialog';\n\nprivate readonly dialog = inject(MatDialog);\nopen() {\n  this.dialog.open(DetailsDialog, { restoreFocus: true });\n}",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Modificar elementos internos por clases privadas y asumir que sobrevivirán una actualización de versión.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-virtual-scrolling',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Virtual scrolling and apply it in a production frontend?',
    translation: 'Explica Virtual scrolling con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Virtualization limits rendered DOM, not necessarily loaded data.',
    seniorAnswer:
      'Virtualization limits rendered DOM, not necessarily loaded data. Stable identity and sizing matter; large datasets may also need server-side pagination. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Virtual scrolling renderiza un subconjunto visible y reduce nodos DOM, pero no reduce automáticamente el coste de descargar todos los datos. Item size, IDs estables y estrategias de alturas variables importan para que el scroll no salte. Combina virtualización con paginación o carga incremental cuando el dataset es muy grande.',
    codeLanguage: 'typescript',
    code: '// template: <cdk-virtual-scroll-viewport itemSize="48">\n// <div *cdkVirtualFor="let row of rows; trackBy: trackId">{{row.name}}</div>\n// </cdk-virtual-scroll-viewport>',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir virtualizar el DOM con resolver consumo de memoria o requests masivas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-ssr-and-hydration',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain SSR and hydration and apply it in a production frontend?',
    translation: 'Explica SSR and hydration con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'SSR improves initial HTML delivery; hydration reuses it on the client.',
    seniorAnswer:
      'SSR improves initial HTML delivery; hydration reuses it on the client. Browser-only APIs and inconsistent server-client data can break hydration. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'SSR genera HTML inicial en el servidor; hydration conecta Angular con ese HTML sin recrear todo el árbol. Evita acceder a window, localStorage o DOM durante código que también corre en servidor. Datos inconsistentes entre servidor y cliente pueden provocar mismatches, por lo que necesitas una estrategia coherente de transferencia de estado y rendering.',
    codeLanguage: 'typescript',
    code: 'afterNextRender(() => {\n  /* browser-only DOM work */\n});\n// Prefer HttpClient transfer caching for eligible SSR requests.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Acceder a window en el constructor de un componente usado en SSR.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-angular-performance-optimization',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Angular performance optimization and apply it in a production frontend?',
    translation:
      'Explica Angular performance optimization con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I profile before optimizing.',
    seniorAnswer:
      'I profile before optimizing. Reactive APIs help scheduling, but algorithm cost, DOM volume and delivery size still determine user-visible performance. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Optimiza después de medir: identifica long tasks, render repetido, transferencias y bundle cost. Signals y OnPush ayudan a limitar trabajo reactivo, pero una computed con un algoritmo caro sigue siendo cara. Usa lazy loading, IDs estables, virtualización y APIs de profiling para atacar el cuello de botella real.',
    codeLanguage: 'typescript',
    code: 'readonly visible = computed(() =>\n  this.items().filter((item) => item.active),\n);\n\n// Template:\n// @for (item of items(); track item.id) {\n//   <app-item [item]="item" />\n// }',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Agregar memoización y caches por intuición sin medir invalidación, memoria y tiempo de interacción.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-angular-security',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Angular security and apply it in a production frontend?',
    translation: 'Explica Angular security con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Angular provides contextual protections, not complete application security.',
    seniorAnswer:
      'Angular provides contextual protections, not complete application security. I avoid bypass APIs for untrusted data and enforce authorization on the server. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Angular escapa interpolaciones y sanitiza varios contextos, pero no hace seguro todo HTML externo ni todas las URLs. No uses bypassSecurityTrustHtml sobre datos no confiables. Auth guards son UI behavior; la autorización, validación y protección de datos deben imponerse también en el backend.',
    codeLanguage: 'typescript',
    code: '// Preferred: <p>{{userText}}</p>\n// Never blindly trust: bypassSecurityTrustHtml(externalHtml)',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Tratar sanitización del framework como autorización del servidor o como una política completa de HTML.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-angular-accessibility',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Angular accessibility and apply it in a production frontend?',
    translation: 'Explica Angular accessibility con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Accessibility requires meaningful semantics and focus behavior.',
    seniorAnswer:
      'Accessibility requires meaningful semantics and focus behavior. Automated checks catch some problems; manual keyboard testing validates the actual user flow. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Estructura semántica, nombres accesibles y foco predecible hacen que la aplicación sea usable sin mouse. Los componentes dinámicos deben anunciar estados importantes y restaurar foco tras un diálogo. Usa pruebas manuales de teclado junto a automatización: un checker no sabe si el orden y las instrucciones son comprensibles.',
    codeLanguage: 'typescript',
    code: '// <button type="button" aria-label="Close dialog">...</button>\n// <p role="status">Results loaded</p>\n// <main id="main-content" tabindex="-1">...</main>',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar div con click como botón sin teclado o mover foco después de cada actualización de estado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-angular-testing-and-migration',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Angular testing and migration and apply it in a production frontend?',
    translation:
      'Explica Angular testing and migration con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I migrate incrementally with behavior-focused regression tests.',
    seniorAnswer:
      'I migrate incrementally with behavior-focused regression tests. Creation checks are insufficient for state transitions, API failures and real user interactions. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Una migración debe proteger comportamiento observado, no solo actualizar imports. Usa TestBed para DI y rendering, HTTP testing para requests y tests directos para lógica pura. Migra una feature a la vez, documenta contracts y elimina dependencias antiguas solo después de comprobar callers, rutas y casos de error.',
    codeLanguage: 'typescript',
    code: "TestBed.configureTestingModule({\n  providers: [provideHttpClient(), provideHttpClientTesting()],\n});\nconst request = TestBed.inject(HttpTestingController).expectOne(\n  '/api/items',\n);\nrequest.flush([{ id: 1 }]);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar únicamente should create como prueba de una migración funcional.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-local-and-shared-state',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Local and shared state and apply it in a production frontend?',
    translation: 'Explica Local and shared state con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I keep one canonical owner for mutable state.',
    seniorAnswer:
      'I keep one canonical owner for mutable state. Local interaction state stays local; shared state needs explicit scope, readonly selectors and mutation intents. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'El estado local pertenece a una interacción o componente; el compartido necesita un owner con lifetime explícito. No agregues un store global para un toggle local ni dupliques colecciones mutables entre servicio y componente. Deriva vistas de la colección canónica y expón intents de modificación claros.',
    codeLanguage: 'typescript',
    code: 'private readonly _items = signal<Item[]>([]);\nreadonly items = this._items.asReadonly();\nreadonly total = computed(() => this.items().length);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Mantener dos listas editables de la misma información en capas diferentes.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-behaviorsubject-and-signal-stores',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain BehaviorSubject and signal stores and apply it in a production frontend?',
    translation:
      'Explica BehaviorSubject and signal stores con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Signals and BehaviorSubject solve different consumption needs.',
    seniorAnswer:
      'Signals and BehaviorSubject solve different consumption needs. Store consistency, cancellation and persistence remain explicit design responsibilities. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'BehaviorSubject es útil si el consumidor necesita streams con un valor actual y composición RxJS. Signals ofrecen lecturas síncronas y derivación con computed. Ninguno garantiza por sí solo consistencia, persistencia o cancelación: esas políticas pertenecen al store y a sus métodos.',
    codeLanguage: 'typescript',
    code: 'private readonly subject = new BehaviorSubject<State>({ items: [] });\nreadonly state$ = this.subject.asObservable();\nupdate(items: Item[]) {\n  this.subject.next({ items });\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Elegir una tecnología de store sin definir ownership ni transición de estados.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-ngrx-store-actions-reducers-and-selectors',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain NgRx Store: actions, reducers and selectors and apply it in a production frontend?',
    translation:
      'Explica NgRx Store: actions, reducers and selectors con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'NgRx separates events, pure state transitions and external effects.',
    seniorAnswer:
      'NgRx separates events, pure state transitions and external effects. I adopt it when predictable workflows and tooling justify the extra structure. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Actions describen eventos o intents, reducers producen el siguiente estado de manera pura y selectors derivan lecturas memoizadas. Effects manejan trabajo externo y deben elegir intencionalmente concurrency y cancellation. NgRx aporta disciplina y tooling, pero su coste de estructura debe justificarlo la complejidad y el equipo.',
    codeLanguage: 'typescript',
    code: "const increment = createAction('[Counter] Increment');\nconst reducer = createReducer(\n  { count: 0 },\n  on(increment, (state) => ({ ...state, count: state.count + 1 })),\n);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Hacer requests en reducers o usar actions sin un vocabulario de dominio coherente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-ngrx-signalstore',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain NgRx SignalStore and apply it in a production frontend?',
    translation: 'Explica NgRx SignalStore con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'SignalStore gives composable conventions around signals.',
    seniorAnswer:
      'SignalStore gives composable conventions around signals. It still needs clear methods, concurrency policies and testing; less boilerplate is not the only architectural criterion. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'SignalStore compone estado, selectors y métodos sobre signals y puede integrarse con RxJS para flujos asíncronos. Es una opción para equipos que quieren convenciones de store sin todo el patrón clásico de actions/reducers. La decisión debe considerar testing, debugging, ownership y reglas de concurrency, no solo menos código.',
    codeLanguage: 'typescript',
    code: 'const CounterStore = signalStore(\n  withState({ count: 0 }),\n  withMethods((store) => ({\n    increment: () => patchState(store, { count: store.count() + 1 }),\n  })),\n);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Asumir que SignalStore elimina la necesidad de diseñar métodos y políticas de errores.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-normalized-state-and-immutable-updates',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Normalized state and immutable updates and apply it in a production frontend?',
    translation:
      'Explica Normalized state and immutable updates con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Normalization reduces duplication and makes updates targeted.',
    seniorAnswer:
      'Normalization reduces duplication and makes updates targeted. I keep ordering and selection separately and preserve unchanged references through structural sharing. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'Normalizar entidades por ID evita actualizar copias inconsistentes y facilita lookup. Guarda orden o selección por separado cuando tienen un significado propio. Una actualización inmutable debe conservar referencias de entidades no cambiadas para que selectors y rendering puedan aprovechar estabilidad de identidad.',
    codeLanguage: 'typescript',
    code: "const state = {\n  entities: { 1: { id: 1, name: 'Ana' } },\n  selectedId: 1,\n};\nconst next = {\n  ...state,\n  entities: {\n    ...state.entities,\n    1: { ...state.entities[1], name: 'Sam' },\n  },\n};",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Duplicar una entidad editable en varias listas y actualizar solo una copia.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-state-persistence-and-stale-responses',
    category: 'angular',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain State persistence and stale responses and apply it in a production frontend?',
    translation:
      'Explica State persistence and stale responses con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Persistence needs versioned validated snapshots, and asynchronous state needs stale-response protection.',
    seniorAnswer:
      'Persistence needs versioned validated snapshots, and asynchronous state needs stale-response protection. I apply results only if they still belong to the current request context. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    explanation:
      'La persistencia necesita versionado, validación de imports y una estrategia de serialización. Guardar toda la UI en LocalStorage no es apropiado para datos grandes o sensibles; IndexedDB permite operaciones asíncronas y transacciones. Para requests concurrentes identifica qué respuesta todavía pertenece al query actual antes de aplicar resultados.',
    codeLanguage: 'typescript',
    code: 'let requestId = 0;\nasync function search(query: string) {\n  const id = ++requestId;\n  const result = await api(query);\n  if (id === requestId) setRows(result);\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Aceptar una respuesta antigua después de que el usuario cambió el filtro.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-observable-vs-promise',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Observable vs Promise and apply it in a production frontend?',
    translation: 'Explica Observable vs Promise con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'An Observable models a stream and subscription lifecycle; a Promise models one settled outcome.',
    seniorAnswer:
      'An Observable models a stream and subscription lifecycle; a Promise models one settled outcome. Cancellation depends on the underlying producer. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'Una Promise representa un resultado único y suele comenzar al construirse; un Observable puede emitir cero, uno o múltiples valores y normalmente es lazy. Subscribirse produce ejecución y unsubscribe puede detener trabajo si el producer implementa cleanup. No todo Observable puede cancelar una operación subyacente, especialmente si solo envuelve una Promise ya iniciada.',
    codeLanguage: 'javascript',
    code: "const stream$ = new Observable((subscriber) => {\n  subscriber.next(1);\n  return () => console.log('cleanup');\n});",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No asumir que unsubscribe cancela una Promise ya en marcha.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-cold-and-hot-observables',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Cold and hot Observables and apply it in a production frontend?',
    translation: 'Explica Cold and hot Observables con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Cold subscribers own separate executions; hot subscribers observe a shared producer.',
    seniorAnswer:
      'Cold subscribers own separate executions; hot subscribers observe a shared producer. Sharing and replay are separate lifecycle decisions. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'Un Observable cold crea ejecución para cada subscriber; uno hot comparte un producer que existe independientemente de ese subscriber. HttpClient suele ser cold y eventos de un DOM element son hot. Compartir un stream requiere decidir replay, errores, lifetime y desconexión cuando ya no hay consumidores.',
    codeLanguage: 'javascript',
    code: "const cold$ = defer(() => of(Math.random()));\nconst hot$ = fromEvent(button, 'click');",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No interpretar hot como un sinónimo automático de cached o replayed.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-subject',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain Subject and apply it in a production frontend?',
    translation: 'Explica Subject con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'A Subject multicasts future emissions without retaining previous values.',
    seniorAnswer:
      'A Subject multicasts future emissions without retaining previous values. I keep mutation private and expose the observable side to consumers. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'Subject es un Observable y Observer que multicasts valores futuros a subscribers actuales. No retiene automáticamente un valor previo, por lo que un subscriber tardío puede no ver emisiones anteriores. Mantén next privado en el owner cuando el stream es parte de una API de estado.',
    codeLanguage: 'javascript',
    code: 'private readonly events = new Subject<Event>();\nreadonly events$ = this.events.asObservable();',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No exponer next globalmente y perder control sobre el origen de eventos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-behaviorsubject',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain BehaviorSubject and apply it in a production frontend?',
    translation: 'Explica BehaviorSubject con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'BehaviorSubject retains one current value.',
    seniorAnswer:
      'BehaviorSubject retains one current value. Its initial value must encode a valid state rather than pretending that data has already loaded. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'BehaviorSubject necesita un valor inicial y entrega el actual a cada subscriber nuevo. Resulta útil para stores sencillos, pero el valor inicial debe representar un estado válido como idle o loading. No lo uses para esconder la diferencia entre no cargado y una colección realmente vacía.',
    codeLanguage: 'javascript',
    code: "const state$ = new BehaviorSubject({ kind: 'idle' });",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No representar una request aún no realizada como success con array vacío.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-replaysubject-and-asyncsubject',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain ReplaySubject and AsyncSubject and apply it in a production frontend?',
    translation:
      'Explica ReplaySubject and AsyncSubject con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'ReplaySubject replays a configured history; AsyncSubject emits the final value upon completion.',
    seniorAnswer:
      'ReplaySubject replays a configured history; AsyncSubject emits the final value upon completion. Buffer limits and completion behavior matter. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'ReplaySubject retiene un buffer de emisiones para nuevos subscribers y puede limitarlo por cantidad o tiempo. AsyncSubject entrega el último valor cuando completa, por lo que sin completion no produce ese resultado. Un replay buffer sin límite puede consumir memoria indefinidamente.',
    codeLanguage: 'javascript',
    code: 'replay = new ReplaySubject<number>(2);\nlast = new AsyncSubject<number>();',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No esperar una emisión de AsyncSubject antes de complete.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-map-filter-and-tap',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain map, filter and tap and apply it in a production frontend?',
    translation: 'Explica map, filter and tap con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'map transforms values, filter gates values and tap observes side effects.',
    seniorAnswer:
      'map transforms values, filter gates values and tap observes side effects. A tap return value does not replace the stream emission. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'map transforma cada emisión, filter decide si continúa y tap observa efectos secundarios sin cambiar el valor emitido. Un return dentro de tap no reemplaza el valor del stream. Mantén derivaciones puras y usa tap para logging o sincronización explícita, no para ocultar transformaciones.',
    codeLanguage: 'javascript',
    code: 'of(1, 2, 3).pipe(\n  filter((n) => n > 1),\n  map((n) => n * 2),\n  tap(console.log),\n);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No intentar transformar el stream con return dentro de tap.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-switchmap',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain switchMap and apply it in a production frontend?',
    translation: 'Explica switchMap con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'switchMap keeps the latest inner subscription.',
    seniorAnswer:
      'switchMap keeps the latest inner subscription. It fits latest-query search, but can discard important work when used carelessly for mutations. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'switchMap unsubscribe del inner anterior cuando llega una nueva emisión y conserva el más reciente. Es adecuado para búsquedas donde solo importa el query actual, pero puede descartar writes importantes si lo eliges para guardar. Cancellation de una request subyacente depende de que esa fuente soporte cleanup.',
    codeLanguage: 'javascript',
    code: 'query$.pipe(switchMap((query) => api.search(query)));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No usarlo para writes que deben terminar todos sin una política explícita.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-mergemap',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain mergeMap and apply it in a production frontend?',
    translation: 'Explica mergeMap con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'mergeMap allows concurrent inner work and interleaved outputs.',
    seniorAnswer:
      'mergeMap allows concurrent inner work and interleaved outputs. I bound concurrency and use it only when independent completion is acceptable. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'mergeMap permite inner subscriptions concurrentes y las salidas pueden intercalarse según sus tiempos. Tiene un límite opcional de concurrency para controlar presión sobre recursos. Úsalo cuando el orden no es obligatorio y cada operación puede terminar de forma independiente.',
    codeLanguage: 'javascript',
    code: 'tasks$.pipe(mergeMap((task) => execute(task), 3));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No asumir que el orden de salida coincide con el de entrada.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-concatmap',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain concatMap and apply it in a production frontend?',
    translation: 'Explica concatMap con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'concatMap queues inner work sequentially.',
    seniorAnswer:
      'concatMap queues inner work sequentially. It preserves execution order but requires bounded input or a policy for backlog and non-completing work. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'concatMap procesa inner streams uno por uno y guarda las emisiones siguientes en una cola. Preserva orden de ejecución, pero una fuente rápida o un inner que no completa puede crear backlog permanente. Para writes secuenciales suele ser apropiado cuando cada operación es necesaria.',
    codeLanguage: 'javascript',
    code: 'commands$.pipe(concatMap((command) => save(command)));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No ignorar crecimiento de cola ni un inner que nunca completa.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-exhaustmap',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain exhaustMap and apply it in a production frontend?',
    translation: 'Explica exhaustMap con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'exhaustMap ignores triggers while work is active.',
    seniorAnswer:
      'exhaustMap ignores triggers while work is active. It suits single-flight submit behavior, but does not queue or replay ignored events. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'exhaustMap ignora nuevas emisiones mientras un inner está activo. Es útil para evitar submit duplicado, pero no las guarda para después. La UI debe comunicar el estado busy y tu aplicación debe decidir si ignorar eventos es realmente el comportamiento requerido.',
    codeLanguage: 'javascript',
    code: 'submit$.pipe(exhaustMap(() => api.save()));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No confundirlo con un debounce ni prometer que procesará el último evento ignorado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-combinelatest',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain combineLatest and apply it in a production frontend?',
    translation: 'Explica combineLatest con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'combineLatest produces the latest tuple once every source has emitted.',
    seniorAnswer:
      'combineLatest produces the latest tuple once every source has emitted. Initial values and non-emitting sources determine whether the UI can produce a result. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'combineLatest emite la combinación más reciente después de que cada fuente haya emitido al menos una vez. Una fuente que nunca emite puede impedir resultados aunque las otras cambien. Para forms y filtros, define valores iniciales con startWith cuando corresponda al contrato.',
    codeLanguage: 'javascript',
    code: 'combineLatest([query$, page$]).pipe(\n  switchMap(([query, page]) => load(query, page)),\n);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No esperar un resultado antes de que todas las fuentes tengan un valor inicial.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-forkjoin',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain forkJoin and apply it in a production frontend?',
    translation: 'Explica forkJoin con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'forkJoin collects final values from completing streams.',
    seniorAnswer:
      'forkJoin collects final values from completing streams. It fits finite HTTP batches, but long-lived or empty sources change the result contract. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'forkJoin espera completion de todas las fuentes y entrega su último valor en una única emisión. Es apropiado para batches HTTP finitos, no para Subjects o interval streams que siguen activos. Una fuente que completa sin emitir puede impedir que se entregue un tuple de resultados.',
    codeLanguage: 'javascript',
    code: 'forkJoin({ profile: api.profile(), permissions: api.permissions() });',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No usar forkJoin con un stream que no completa.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-zip-and-withlatestfrom',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain zip and withLatestFrom and apply it in a production frontend?',
    translation: 'Explica zip and withLatestFrom con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'zip pairs values by emission index; withLatestFrom is driven by the primary source.',
    seniorAnswer:
      'zip pairs values by emission index; withLatestFrom is driven by the primary source. The triggering event should match the application intent. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'zip empareja emisiones por posición y puede acumular buffers si una fuente avanza mucho más rápido. withLatestFrom emite solo cuando lo hace la fuente principal y toma los últimos valores auxiliares disponibles. Elegir uno u otro define qué evento controla la cadencia del flujo.',
    codeLanguage: 'javascript',
    code: 'clicks$.pipe(withLatestFrom(selection$));\nzip(ids$, results$);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No usar combineLatest cuando solo los clicks deben disparar una acción.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-debouncetime-and-distinctuntilchanged',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain debounceTime and distinctUntilChanged and apply it in a production frontend?',
    translation:
      'Explica debounceTime and distinctUntilChanged con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Debouncing controls frequency and distinctUntilChanged filters consecutive duplicates.',
    seniorAnswer:
      'Debouncing controls frequency and distinctUntilChanged filters consecutive duplicates. I define meaningful equality and separately protect against stale results. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'debounceTime espera silencio antes de emitir y distinctUntilChanged compara con la emisión previa. Para objetos, el comparator por defecto compara referencias; elige una clave o comparator que corresponda al query. Esto reduce requests repetidas pero no reemplaza cancellation de resultados stale.',
    codeLanguage: 'javascript',
    code: 'search$.pipe(\n  debounceTime(250),\n  distinctUntilChanged(),\n  switchMap((q) => api.search(q)),\n);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No esperar deduplicación profunda de objetos con distintas referencias.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-sharereplay',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain shareReplay and apply it in a production frontend?',
    translation: 'Explica shareReplay con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'shareReplay combines sharing and replay.',
    seniorAnswer:
      'shareReplay combines sharing and replay. Buffering, ref counting and cache invalidation must match the data lifetime and query context. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'shareReplay comparte una ejecución y entrega valores retenidos a subscribers tardíos. Su configuración de buffer y refCount afecta memoria, desconexión y cuánto vive la cache. Una request cached necesita invalidación explícita; compartir el stream no define cuándo el dato deja de ser vigente.',
    codeLanguage: 'javascript',
    code: 'const items$ = api\n  .items()\n  .pipe(shareReplay({ bufferSize: 1, refCount: true }));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No cachear datos de usuarios o queries distintos en un único stream sin clave e invalidación.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-catcherror-and-retry',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain catchError and retry and apply it in a production frontend?',
    translation: 'Explica catchError and retry con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Error recovery placement determines which stream survives.',
    seniorAnswer:
      'Error recovery placement determines which stream survives. Retries repeat producer effects and need bounded attempts and idempotency for writes. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'catchError reemplaza un stream fallido por otro Observable; su ubicación determina si el stream exterior sobrevive. retry resubscribe y puede repetir efectos del producer, por lo que en writes requiere idempotencia. No conviertas todos los errores en [] si la UI necesita diferenciar empty y failure.',
    codeLanguage: 'javascript',
    code: "query$.pipe(\n  switchMap((q) =>\n    api\n      .search(q)\n      .pipe(catchError((error) => of({ kind: 'error', error }))),\n  ),\n);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No colocar catchError de forma que cierre permanentemente una búsqueda interactiva.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-finalize',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question: 'How would you explain finalize and apply it in a production frontend?',
    translation: 'Explica finalize con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'finalize runs for completion, error and unsubscribe.',
    seniorAnswer:
      'finalize runs for completion, error and unsubscribe. Shared busy state still needs intentional concurrency ownership so one operation cannot release another. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'finalize ejecuta cleanup cuando el stream completa, falla o se cancela por unsubscribe. Es distinto del callback complete, que no se ejecuta ante error o cancellation. Un estado busy puede liberarse en finalize, pero si permites requests concurrentes debes evitar que una libere el estado de otra.',
    codeLanguage: 'javascript',
    code: 'request$.pipe(finalize(() => loading.set(false)));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No pensar que complete cubre el cleanup de una request fallida.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-take-takeuntil-and-takeuntildestroyed',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain take, takeUntil and takeUntilDestroyed and apply it in a production frontend?',
    translation:
      'Explica take, takeUntil and takeUntilDestroyed con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I tie long-lived subscriptions to their owner lifetime.',
    seniorAnswer:
      'I tie long-lived subscriptions to their owner lifetime. Completion behavior and injection context matter; a completed notifier alone does not trigger takeUntil. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'take limita una cantidad de emisiones; takeUntil termina cuando un notifier emite y takeUntilDestroyed conecta cleanup con DestroyRef de Angular. Streams HTTP que completan solos no tienen el mismo lifetime que listeners o Subjects. Un notifier que solo completa sin emitir no dispara takeUntil.',
    codeLanguage: 'javascript',
    code: 'events$.pipe(takeUntilDestroyed()).subscribe((event) => handle(event));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No usar takeUntilDestroyed fuera de injection context sin proporcionar el DestroyRef requerido.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-subscription-management-and-marble-tests',
    category: 'rxjs',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'How would you explain Subscription management and marble tests and apply it in a production frontend?',
    translation:
      'Explica Subscription management and marble tests con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Marble tests make timing and subscription behavior deterministic.',
    seniorAnswer:
      'Marble tests make timing and subscription behavior deterministic. I test cancellation and errors rather than relying only on final values. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    explanation:
      'Los tests de mármoles usan tiempo virtual para verificar orden, cancellation y completion sin esperar timers reales. Mantén subscriptions agregadas cuando no hay completion fiable y evita nested subscribe para flujos que pueden componerse. Testea particularmente errores internos y fuentes que nunca completan.',
    codeLanguage: 'javascript',
    code: "scheduler.run(({ cold, expectObservable }) => {\n  expectObservable(\n    cold('-a-b-|').pipe(map((x) => x.toUpperCase())),\n  ).toBe('-A-B-|');\n});",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inferir semántica de tiempo a partir de console logs aislados.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-semantic-html-and-the-dom',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question:
      'How would you explain Semantic HTML and the DOM and apply it in a production frontend?',
    translation:
      'Explica Semantic HTML and the DOM con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Semantic elements give controls their native meaning and keyboard behavior.',
    seniorAnswer:
      'Semantic elements give controls their native meaning and keyboard behavior. I choose elements based on intent instead of reproducing native interaction with generic containers. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'El HTML semántico comunica roles y estructura a navegadores, lectores de pantalla y herramientas. Usa button para acciones, a para navegación y headings que expresen jerarquía. El DOM es un árbol mutable del documento, pero su apariencia y comportamiento dependen también de CSS, eventos y estado del navegador.',
    codeLanguage: 'html',
    code: '<main>\n  <h1>Orders</h1>\n  <button type="button">Refresh</button\n  ><a href="/orders/new">Create order</a>\n</main>',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Reemplazar controles nativos por divs clicables y perder teclado y semántica.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-event-bubbling-capturing-and-delegation',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question:
      'How would you explain Event bubbling, capturing and delegation and apply it in a production frontend?',
    translation:
      'Explica Event bubbling, capturing and delegation con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Delegation handles dynamic descendants through an ancestor listener.',
    seniorAnswer:
      'Delegation handles dynamic descendants through an ancestor listener. preventDefault and stopPropagation solve different problems, and not every event bubbles. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'Los eventos recorren fases de captura, target y bubbling cuando el tipo de evento lo soporta. Delegation usa un listener en un ancestro y reconoce el target, útil para listas dinámicas. preventDefault evita la acción por defecto; stopPropagation cambia propagación y no son equivalentes.',
    codeLanguage: 'javascript',
    code: "list.addEventListener('click', (event) => {\n  const button = event.target.closest('button[data-id]');\n  if (button) select(button.dataset.id);\n});",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar stopPropagation para evitar submit o asumir que todos los eventos bubblean.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-css-specificity-and-cascade',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question:
      'How would you explain CSS specificity and cascade and apply it in a production frontend?',
    translation:
      'Explica CSS specificity and cascade con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'The cascade resolves more than specificity.',
    seniorAnswer:
      'The cascade resolves more than specificity. I keep selectors simple and use layers and design tokens to avoid escalating override conflicts. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'La cascade considera origen, importancia, layers, specificity y orden, no solo el número de selectores. Un selector con alta specificity crea deuda al impedir overrides sencillos. Usa clases y design tokens, y evita !important como estrategia general de integración de componentes.',
    codeLanguage: 'css',
    code: '.card {\n  color: var(--text);\n}\n.card.is-active {\n  border-color: var(--primary);\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Decir que la última regla siempre gana o acumular IDs para forzar estilos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-box-model-and-box-sizing',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question:
      'How would you explain Box model and box-sizing and apply it in a production frontend?',
    translation: 'Explica Box model and box-sizing con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'border-box makes declared dimensions include padding and borders.',
    seniorAnswer:
      'border-box makes declared dimensions include padding and borders. Intrinsic sizing and flex item minimums still need explicit handling. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'El box model combina content, padding, border y margin. Con content-box, width excluye padding y border; con border-box los incluye, facilitando layouts predecibles. Revisa también min-width de flex items y el tamaño intrínseco de contenidos que pueden desbordar.',
    codeLanguage: 'css',
    code: '* {\n  box-sizing: border-box;\n}\n\n.panel {\n  width: 100%;\n  padding: 1rem;\n  min-width: 0;\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Sumar padding a un width 100% y producir overflow horizontal inesperado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-flexbox',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question: 'How would you explain Flexbox and apply it in a production frontend?',
    translation: 'Explica Flexbox con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Flexbox is a one-dimensional layout system.',
    seniorAnswer:
      'Flexbox is a one-dimensional layout system. I account for basis, shrinking and intrinsic minimum sizes when building responsive panels. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'Flexbox distribuye elementos en un eje principal y uno transversal; flex grow, shrink y basis influyen en el tamaño final. min-width:auto puede impedir que un hijo se reduzca aunque tenga flex-shrink. Es adecuado para grupos lineales; no lo conviertas en una simulación compleja de layouts bidimensionales.',
    codeLanguage: 'css',
    code: '.row {\n  display: flex;\n  gap: 1rem;\n}\n.main {\n  flex: 1 1 0;\n  min-width: 0;\n}\n.sidebar {\n  flex: 0 0 15rem;\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No agregar min-width:0 a un panel que contiene un editor o un pre largo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-css-grid',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question: 'How would you explain CSS Grid and apply it in a production frontend?',
    translation: 'Explica CSS Grid con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Grid handles two-dimensional layouts.',
    seniorAnswer:
      'Grid handles two-dimensional layouts. I use minmax and responsive tracks while preserving meaningful DOM order for accessibility. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'Grid define columnas y filas explícitas o implícitas y facilita layouts bidimensionales. minmax(0,1fr) evita que contenido intrínseco ancho haga crecer columnas más de lo esperado. Usa auto-fit con un mínimo razonable para cards responsive, manteniendo un orden DOM comprensible.',
    codeLanguage: 'css',
    code: '.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));\n  gap: 1rem;\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar 1fr sin revisar min-content y crear una pantalla que desborda con strings largos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-positioning-and-stacking-contexts',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question:
      'How would you explain Positioning and stacking contexts and apply it in a production frontend?',
    translation:
      'Explica Positioning and stacking contexts con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Positioning depends on containing and scroll blocks.',
    seniorAnswer:
      'Positioning depends on containing and scroll blocks. z-index is scoped by stacking contexts, so I inspect ancestor styles instead of escalating numbers. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'absolute se posiciona según su containing block; fixed suele referirse al viewport y sticky depende del scroll container. Un stacking context encierra el orden de z-index: un número enorme no permite escapar del contexto de un ancestro. transform, opacity y otros estilos pueden crear contextos nuevos.',
    codeLanguage: 'css',
    code: '.panel {\n  position: relative;\n}\n.action {\n  position: absolute;\n  inset-inline-end: 1rem;\n  inset-block-start: 1rem;\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Subir z-index indefinidamente sin inspeccionar los stacking contexts de los ancestros.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-responsive-design-and-css-variables',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question:
      'How would you explain Responsive design and CSS variables and apply it in a production frontend?',
    translation:
      'Explica Responsive design and CSS variables con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Responsive design preserves functionality as available space changes.',
    seniorAnswer:
      'Responsive design preserves functionality as available space changes. Design tokens centralize intent, and I test zoom, long content and keyboard flows. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'Responsive design adapta contenido y controles a espacio disponible, no solo a nombres de dispositivos. Centraliza color, spacing y dimensiones en custom properties y usa breakpoints donde el contenido necesita cambiar. Comprueba textos largos, zoom y teclado, no únicamente un screenshot de escritorio.',
    codeLanguage: 'css',
    code: ':root {\n  --space: 1rem;\n}\n.layout {\n  gap: var(--space);\n}\n@media (max-width: 48rem) {\n  .layout {\n    grid-template-columns: 1fr;\n  }\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Ocultar funcionalidad esencial en mobile para que el layout parezca limpio.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-browser-rendering-reflow-and-repaint',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question:
      'How would you explain Browser rendering, reflow and repaint and apply it in a production frontend?',
    translation:
      'Explica Browser rendering, reflow and repaint con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Layout and paint have different costs.',
    seniorAnswer:
      'Layout and paint have different costs. I batch DOM reads and writes and use profiling to verify whether a change causes forced layout or expensive repainting. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'El navegador construye estructuras de estilo y layout, pinta y compone capas. Cambiar dimensiones puede disparar layout; leer medidas inmediatamente después de escribir estilos puede forzar trabajo síncrono. Agrupa lecturas y escrituras, evita layout thrashing y mide el resultado en DevTools.',
    codeLanguage: 'javascript',
    code: "const widths = elements.map(\n  (element) => element.getBoundingClientRect().width,\n);\nelements.forEach((element, i) => {\n  element.style.width = widths[i] + 'px';\n});",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Alternar lectura y escritura dentro de un loop y forzar layout repetidamente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-aria-keyboard-and-focus-management',
    category: 'html-css',
    difficulty: 'Easy',
    priority: 'Normal',
    question:
      'How would you explain ARIA, keyboard and focus management and apply it in a production frontend?',
    translation:
      'Explica ARIA, keyboard and focus management con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'ARIA describes semantics but does not implement interaction.',
    seniorAnswer:
      'ARIA describes semantics but does not implement interaction. Native controls, predictable keyboard behavior and deliberate focus management are the foundation. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    explanation:
      'ARIA agrega significado cuando HTML nativo no lo expresa, pero no crea comportamiento de teclado. Una UI con tabs, menú o diálogo debe tener roles, nombres, teclas y foco coherentes. Restaura foco tras cerrar overlays y anuncia resultados importantes sin interrumpir al usuario en cada actualización.',
    codeLanguage: 'html',
    code: '<button aria-expanded="false" aria-controls="menu">Options</button>\n<p role="status">3 results loaded</p>',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Agregar role=button sin Enter/Space o usar aria-label para esconder texto visible incoherente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-unit-integration-and-end-to-end-testing',
    category: 'testing',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Unit, integration and end-to-end testing and apply it in a production frontend?',
    translation:
      'Explica Unit, integration and end-to-end testing con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I choose test levels based on risk and behavior.',
    seniorAnswer:
      'I choose test levels based on risk and behavior. Coverage helps find gaps, but a meaningful assertion and realistic failure scenario matter more than a number. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    explanation:
      'Unit tests verifican lógica aislada, integration tests validan colaboración entre partes y E2E ejercitan un flujo desde el punto de vista del usuario. Ningún nivel reemplaza a todos los demás: equilibra coste, velocidad y fidelidad según el riesgo. Un test que solo replica la implementación suele ser frágil y poco informativo.',
    codeLanguage: 'javascript',
    code: 'expect(calculateTotal([{ price: 10, quantity: 2 }])).toBe(20);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Medir calidad exclusivamente por porcentaje de coverage o por cantidad de tests.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-vitest-jest-and-test-isolation',
    category: 'testing',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Vitest, Jest and test isolation and apply it in a production frontend?',
    translation:
      'Explica Vitest, Jest and test isolation con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I isolate test state and use deterministic fixtures.',
    seniorAnswer:
      'I isolate test state and use deterministic fixtures. Mocks should control boundaries, not replace the behavior that the test is meant to verify. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    explanation:
      'Vitest integra tooling moderno basado en Vite y ofrece mocks, spies y timers similares a Jest. Tests deterministas no deben depender del orden de ejecución ni de red real. Restaura mocks y timers cuando cambias comportamiento compartido, y usa fixtures pequeñas que hagan visible el contrato.',
    codeLanguage: 'javascript',
    code: 'const save = vi.fn().mockResolvedValue({ id: 1 });\nawait service.save();\nexpect(save).toHaveBeenCalledTimes(1);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Compartir un mock mutable entre tests y crear resultados que dependen del orden.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-mocking-and-spies',
    category: 'testing',
    difficulty: 'Medium',
    priority: 'Normal',
    question: 'How would you explain Mocking and spies and apply it in a production frontend?',
    translation: 'Explica Mocking and spies con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Mocks control external boundaries; spies observe calls.',
    seniorAnswer:
      'Mocks control external boundaries; spies observe calls. I assert user-visible state transitions so the test remains useful through refactoring. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    explanation:
      'Un mock reemplaza una dependencia y un spy observa o modifica un método existente. Debes testear el comportamiento público y elegir el menor conjunto de dependencias a controlar. Un exceso de mocks puede hacer que un test pase aunque las piezas reales no colaboren correctamente.',
    codeLanguage: 'javascript',
    code: "const request = vi.spyOn(api, 'load').mockResolvedValue([]);\nawait state.refresh();\nexpect(state.items()).toEqual([]);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Assertar únicamente que se llamó un método privado, sin comprobar el estado observable.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-angular-testbed-and-dependency-injection-in-tests',
    category: 'testing',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Angular TestBed and dependency injection in tests and apply it in a production frontend?',
    translation:
      'Explica Angular TestBed and dependency injection in tests con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'TestBed models Angular DI and rendering.',
    seniorAnswer:
      'TestBed models Angular DI and rendering. Provider scope affects mocking, and pure state logic can be tested without rendering an entire page. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    explanation:
      'TestBed construye un entorno de DI y permite crear componentes, configurar providers y probar templates reales. Para lógica que no necesita DOM, runInInjectionContext permite construir objetos con inject. Los providers declarados en un componente pueden requerir overrideComponent en vez de un mock a nivel de módulo.',
    codeLanguage: 'javascript',
    code: 'TestBed.configureTestingModule({\n  providers: [{ provide: Api, useValue: mockApi }],\n});\nconst state = TestBed.runInInjectionContext(() => new State());',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Asumir que un provider global siempre reemplaza un provider local del componente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-http-testing',
    category: 'testing',
    difficulty: 'Medium',
    priority: 'Normal',
    question: 'How would you explain HTTP testing and apply it in a production frontend?',
    translation: 'Explica HTTP testing con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'HTTP tests verify request contracts and controlled responses.',
    seniorAnswer:
      'HTTP tests verify request contracts and controlled responses. I cover failure cleanup and unexpected requests, not only happy-path payloads. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    explanation:
      'HTTP testing intercepta requests del cliente y permite inspeccionar URL, método, parámetros y payload antes de responder. Cubre success, errores y cancellation cuando importan para el flujo. Verifica que no queden requests inesperadas después del test y evita llamadas de red reales para unit tests.',
    codeLanguage: 'javascript',
    code: "const request = http.expectOne('/api/items');\nexpect(request.request.method).toBe('GET');\nrequest.flush([{ id: 1 }]);\nhttp.verify();",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Probar solo el retorno y no detectar una URL o un filtro incorrecto.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-testing-signals-and-observables',
    category: 'testing',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Testing signals and Observables and apply it in a production frontend?',
    translation:
      'Explica Testing signals and Observables con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I assert reactive outcomes and lifecycle semantics.',
    seniorAnswer:
      'I assert reactive outcomes and lifecycle semantics. Deterministic schedulers are better than arbitrary delays for timing-sensitive behavior. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    explanation:
      'Los tests de signals deben comprobar valores derivados y transiciones relevantes, no el número de efectos internos. Los tests de streams también necesitan orden, completion, errores y cancellation. Para timing determinista usa TestScheduler o fake timers en lugar de sleeps arbitrarios.',
    codeLanguage: 'javascript',
    code: 'const count = signal(1);\nconst double = computed(() => count() * 2);\ncount.set(3);\nexpect(double()).toBe(6);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Agregar setTimeout en tests solo para dar tiempo sin entender qué tarea está pendiente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-async-testing-and-fake-timers',
    category: 'testing',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Async testing and fake timers and apply it in a production frontend?',
    translation:
      'Explica Async testing and fake timers con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Async tests must await the actual outcome.',
    seniorAnswer:
      'Async tests must await the actual outcome. Controlled promises and fake timers let me verify pending states and cleanup without real waiting. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    explanation:
      'Await debe cubrir la operación que produce el resultado, y los timers falsos necesitan avanzar tanto scheduling como Promises cuando la librería lo requiere. Define una Promise controlada para mantener una request pendiente y comprobar concurrency. Un test de debounce debe verificar que no ejecuta temprano y que utiliza la última entrada.',
    codeLanguage: 'javascript',
    code: "vi.useFakeTimers();\nrunDebounced('A');\nrunDebounced('B');\nawait vi.advanceTimersByTimeAsync(300);\nexpect(save).toHaveBeenCalledExactlyOnceWith('B');",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Olvidar await o permitir que el test termine antes de la aserción asíncrona.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-coverage-testing-pyramid-and-tdd',
    category: 'testing',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Coverage, testing pyramid and TDD and apply it in a production frontend?',
    translation:
      'Explica Coverage, testing pyramid and TDD con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Coverage is evidence of execution, not proof of correctness.',
    seniorAnswer:
      'Coverage is evidence of execution, not proof of correctness. I use behavior-focused regression tests and a test mix appropriate to the product risk. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    explanation:
      'Coverage indica qué código se ejecutó, no si las aserciones detectan defects. La pirámide busca muchas pruebas rápidas y pocas lentas, pero su distribución depende del producto. TDD usa red, green y refactor para definir un contrato: escribir un test que ya pasa no demuestra que protege el bug esperado.',
    codeLanguage: 'javascript',
    code: '// Regression: keep request A pending, trigger B, and assert A still owns busy state.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir branch coverage alto con una validación completa de casos de negocio.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-bdd-cypress-and-ci-cd',
    category: 'testing',
    difficulty: 'Medium',
    priority: 'Normal',
    question: 'How would you explain BDD, Cypress and CI/CD and apply it in a production frontend?',
    translation: 'Explica BDD, Cypress and CI/CD con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I use stable behavior-oriented selectors and observable readiness.',
    seniorAnswer:
      'I use stable behavior-oriented selectors and observable readiness. CI should produce reproducible checks and useful artifacts rather than hiding flaky behavior behind retries. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    explanation:
      'BDD describe comportamiento con ejemplos comprensibles; E2E tools como Cypress o Playwright ejercitan ese flujo en navegador. La pipeline debe instalar dependencias reproducibles, ejecutar checks y publicar artefactos útiles para investigar fallos. No ocultes flaky tests con retries ilimitados: identifica el race o dependencia ambiental.',
    codeLanguage: 'javascript',
    code: '// Given a saved draft, when the page reloads, then the editor restores that exact draft.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar selectores frágiles o timeouts largos para compensar un estado de UI no observable.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-core-web-vitals',
    category: 'performance',
    difficulty: 'Hard',
    priority: 'Normal',
    question: 'How would you explain Core Web Vitals and apply it in a production frontend?',
    translation: 'Explica Core Web Vitals con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Core Web Vitals describe loading, interaction and stability.',
    seniorAnswer:
      'Core Web Vitals describe loading, interaction and stability. I distinguish field data from lab measurements and prioritize changes based on actual user impact. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    explanation:
      'LCP mide contenido principal visible, INP mide respuesta de interacción y CLS mide estabilidad visual. Los datos de campo reflejan usuarios reales, mientras Lighthouse es una medición de laboratorio con condiciones controladas. Optimizar una métrica puede afectar otra: prioriza recursos críticos, reserva espacio y reduce long tasks.',
    codeLanguage: 'javascript',
    code: '// Reserve media dimensions and defer non-critical code.\n<img src="hero.webp" width="800" height="450" alt="Product overview" />;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar un score aislado de Lighthouse como garantía para todos los usuarios.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://web.dev/articles/vitals',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-bundle-optimization-code-splitting-and-tree-shaking',
    category: 'performance',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Bundle optimization, code splitting and tree shaking and apply it in a production frontend?',
    translation:
      'Explica Bundle optimization, code splitting and tree shaking con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Code splitting defers delivery and tree shaking removes unused code.',
    seniorAnswer:
      'Code splitting defers delivery and tree shaking removes unused code. I inspect dependency cost and route-level performance rather than optimizing only initial size. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    explanation:
      'Code splitting controla cuándo se entrega código, mientras tree shaking elimina exports no usados cuando el módulo permite análisis estático. Una dependencia aparentemente pequeña puede traer mucho código o side effects. Inspecciona los chunks de rutas frecuentes y mide transferencia y ejecución, no solo kilobytes del bundle inicial.',
    codeLanguage: 'javascript',
    code: "const chart = await import('echarts');\n// Load the chart library only when the visualization is used.",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Mover código a un lazy chunk y afirmar que dejó de tener coste.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-http-caching-and-image-optimization',
    category: 'performance',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain HTTP caching and image optimization and apply it in a production frontend?',
    translation:
      'Explica HTTP caching and image optimization con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Caching needs a key and lifetime that match the data ownership.',
    seniorAnswer:
      'Caching needs a key and lifetime that match the data ownership. I optimize image size and priority separately from application data caching. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    explanation:
      'Cache-Control, validators como ETag y caches de aplicación tienen diferentes scopes y políticas. Datos personalizados requieren cuidado para evitar compartir respuestas entre usuarios. En imágenes, elige dimensiones adecuadas, formatos modernos y loading policy; lazy loading del recurso principal puede perjudicar LCP.',
    codeLanguage: 'javascript',
    code: '// Static hashed assets: Cache-Control: public, max-age=31536000, immutable\n// Personalized responses need an appropriate private cache policy.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Cachear respuestas auth de usuarios distintos con una clave basada solo en la URL.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-devtools-and-lighthouse',
    category: 'performance',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain DevTools and Lighthouse and apply it in a production frontend?',
    translation: 'Explica DevTools and Lighthouse con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I use profiling to test a hypothesis with reproducible conditions.',
    seniorAnswer:
      'I use profiling to test a hypothesis with reproducible conditions. Audit tools help discover issues, but real interaction traces guide the fix. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    explanation:
      'DevTools ayuda a investigar CPU, requests, memory y layout en condiciones concretas. Lighthouse detecta oportunidades y calcula scores, pero no reemplaza un perfil de interacción real. Formula una hipótesis, reproduce un flujo, mide antes y después y evita optimizaciones que solo mejoran un benchmark irrelevante.',
    codeLanguage: 'javascript',
    code: "performance.mark('search-start');\n// render results\nperformance.mark('search-end');\nperformance.measure('search', 'search-start', 'search-end');",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Comparar mediciones con condiciones de red o CPU distintas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-xss-and-contextual-sanitization',
    category: 'security',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain XSS and contextual sanitization and apply it in a production frontend?',
    translation:
      'Explica XSS and contextual sanitization con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'XSS prevention is contextual.',
    seniorAnswer:
      'XSS prevention is contextual. I prefer text rendering, constrain allowed markup and use CSP as defense in depth rather than a replacement for safe rendering. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    explanation:
      'XSS ejecuta script mediante contenido no confiable en un contexto vulnerable. Interpolación de texto, atributos, URLs y HTML necesitan políticas distintas. Evita HTML arbitrario, usa sanitización adecuada cuando sea necesario y no trates una CSP como sustituto de encoding y validación de contenidos.',
    codeLanguage: 'javascript',
    code: 'element.textContent = userInput; // text, not HTML\n// Avoid element.innerHTML = userInput;',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Usar un sanitizer genérico para justificar cualquier HTML o bypass del framework.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-csrf-and-samesite-cookies',
    category: 'security',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain CSRF and SameSite cookies and apply it in a production frontend?',
    translation:
      'Explica CSRF and SameSite cookies con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'CSRF targets automatically attached credentials.',
    seniorAnswer:
      'CSRF targets automatically attached credentials. Cookie policy and server-side request validation matter; CORS is not a universal CSRF defense. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    explanation:
      'CSRF aprovecha credenciales que el navegador envía automáticamente para ejecutar una acción no deseada. SameSite reduce escenarios de cross-site requests, pero necesita configuración adecuada y puede requerir tokens CSRF para workflows específicos. El frontend no puede imponer por sí solo todas las defensas del servidor.',
    codeLanguage: 'javascript',
    code: '// Server response: Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Confundir XSS con CSRF o suponer que CORS es una protección completa contra CSRF.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-cors',
    category: 'security',
    difficulty: 'Hard',
    priority: 'Normal',
    question: 'How would you explain CORS and apply it in a production frontend?',
    translation: 'Explica CORS con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'CORS controls browser cross-origin access, not API authorization.',
    seniorAnswer:
      'CORS controls browser cross-origin access, not API authorization. The server must define allowed origins and independently authenticate and authorize requests. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    explanation:
      'CORS es una política del navegador que controla lectura cross-origin según headers del servidor. No es autorización y no impide a un cliente fuera del navegador llamar una API. Una configuración con credentials requiere origins específicos y una evaluación de qué consumidores deben recibir datos.',
    codeLanguage: 'javascript',
    code: '// Server: Access-Control-Allow-Origin: https://app.example.com\n// Server: Access-Control-Allow-Credentials: true',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Intentar arreglar CORS desde el cliente agregando Access-Control-Allow-Origin a la request.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-jwt-cookies-and-secure-token-handling',
    category: 'security',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain JWT, cookies and secure token handling and apply it in a production frontend?',
    translation:
      'Explica JWT, cookies and secure token handling con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Token storage has trade-offs: JavaScript-readable storage increases XSS exposure, while cookies need CSRF considerations.',
    seniorAnswer:
      'Token storage has trade-offs: JavaScript-readable storage increases XSS exposure, while cookies need CSRF considerations. Validation and authorization belong on the server. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    explanation:
      'Un JWT firmado no es necesariamente cifrado; su payload puede leerse. LocalStorage es accesible a JavaScript y expone tokens ante XSS, mientras HttpOnly cookies reducen esa lectura pero requieren considerar CSRF. Elige almacenamiento, expiración, refresh y revocación como una política completa, no una receta aislada.',
    codeLanguage: 'javascript',
    code: '// Frontend: do not log tokens or store secrets in source code.\n// Server: validate signature, issuer, audience, expiration and permissions.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Asumir que decodificar un JWT prueba que el token es auténtico.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-localstorage-sessionstorage-and-indexeddb',
    category: 'security',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain LocalStorage, SessionStorage and IndexedDB and apply it in a production frontend?',
    translation:
      'Explica LocalStorage, SessionStorage and IndexedDB con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Storage choice depends on size, lifetime and consistency.',
    seniorAnswer:
      'Storage choice depends on size, lifetime and consistency. IndexedDB supports asynchronous structured persistence; all browser storage still needs failure handling and schema versioning. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    explanation:
      'LocalStorage y SessionStorage son APIs síncronas para valores string, con scopes de persistencia distintos. IndexedDB permite datos estructurados, acceso asíncrono y transacciones, útil para drafts y progreso local. Ninguna es un almacén secreto; valida imports, versiona schema y maneja falta de espacio o bloqueo.',
    codeLanguage: 'javascript',
    code: "localStorage.setItem('theme', 'dark');\n// IndexedDB transactions store structured study snapshots asynchronously.",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Guardar datos grandes en cada keystroke con LocalStorage y bloquear interacción.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-content-security-policy-and-workers',
    category: 'security',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Content Security Policy and Workers and apply it in a production frontend?',
    translation:
      'Explica Content Security Policy and Workers con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Workers isolate CPU scheduling, not hostile-code capabilities.',
    seniorAnswer:
      'Workers isolate CPU scheduling, not hostile-code capabilities. I use timeouts for local practice and document that a stronger trust boundary requires a different architecture. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    explanation:
      'CSP limita fuentes de recursos y ejecución según una política del servidor, pero requiere probar third-party scripts y Workers. Un Web Worker separa trabajo CPU del hilo principal y puede terminarse ante timeout. No es una sandbox segura de código hostil: puede tener acceso a red y otros recursos del origin.',
    codeLanguage: 'javascript',
    code: "const worker = new Worker(new URL('./runner.worker', import.meta.url), {\n  type: 'module',\n});\nconst timeout = setTimeout(() => worker.terminate(), 3000);",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Presentar un Worker con eval como una sandbox segura para código arbitrario de terceros.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-authentication-vs-authorization',
    category: 'security',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Authentication vs authorization and apply it in a production frontend?',
    translation:
      'Explica Authentication vs authorization con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Authentication establishes identity and authorization controls actions on resources.',
    seniorAnswer:
      'Authentication establishes identity and authorization controls actions on resources. Frontend permission checks improve UX but are not the enforcement boundary. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    explanation:
      'Authentication verifica identidad; authorization decide qué puede hacer esa identidad con un recurso. La UI puede esconder acciones no permitidas, pero el servidor debe validar cada operación y cada object ID. Modela permisos por caso de uso y no dependas de un rol visible en el navegador como fuente de autoridad.',
    codeLanguage: 'javascript',
    code: "if (permissions.canEdit) showEditAction();\n// API must independently verify the user's permission for the specific resource.",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Considerar que esconder el botón impide una request directa a la API.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-frontend-security-responsibilities',
    category: 'security',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Frontend security responsibilities and apply it in a production frontend?',
    translation:
      'Explica Frontend security responsibilities con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I make client and server responsibilities explicit.',
    seniorAnswer:
      'I make client and server responsibilities explicit. The frontend is an untrusted execution environment, so critical integrity and authorization checks belong on the server. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    explanation:
      'El frontend puede reducir exposición, manejar rendering seguro y no filtrar secretos, pero el backend debe imponer reglas de acceso, validación y rate limits. El cliente es modificable y sus checks no son confiables para integridad. Documenta límites y trade-offs, y prueba errores sin mostrar detalles internos sensibles.',
    codeLanguage: 'javascript',
    code: '// UI: safe text, explicit permission affordances, generic error notices.\n// API: authorization, input validation, constraints, rate limiting.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Atribuir al frontend responsabilidad exclusiva de seguridad del sistema completo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-solid-and-separation-of-concerns',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain SOLID and separation of concerns and apply it in a production frontend?',
    translation:
      'Explica SOLID and separation of concerns con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I apply SOLID to change boundaries rather than class counts.',
    seniorAnswer:
      'I apply SOLID to change boundaries rather than class counts. Clear responsibilities and dependency contracts should reduce coupling, not add ceremonial layers. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'SOLID ofrece preguntas sobre responsabilidades, extensión, sustitución, contratos y dependencias. En frontend evita aplicarlo como una obligación de crear muchas clases: lo relevante es que cambios de UI, estado y API no se propaguen innecesariamente. Un componente pequeño no implica single responsibility si mezcla autorización, networking y rendering.',
    codeLanguage: 'typescript',
    code: 'interface OrdersRepository {\n  load(): Promise<Order[]>;\n}\nclass OrdersState {\n  constructor(private repository: OrdersRepository) {}\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Crear interfaces para cada helper sin un caso de sustitución o un límite útil.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-clean-architecture-and-dependency-inversion',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Clean architecture and dependency inversion and apply it in a production frontend?',
    translation:
      'Explica Clean architecture and dependency inversion con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I invert dependencies at meaningful boundaries such as persistence.',
    seniorAnswer:
      'I invert dependencies at meaningful boundaries such as persistence. The goal is replaceable behavior and testable use cases, not a mandatory stack of pass-through layers. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'Dependency inversion coloca contratos alrededor de decisiones que pueden cambiar, como persistencia o acceso remoto. La lógica de progreso puede depender de una interfaz de repository en vez de IndexedDB directamente. No conviertas cada capa en un passthrough: una frontera debe proteger un caso de uso real o permitir una sustitución útil.',
    codeLanguage: 'typescript',
    code: 'interface StudyRepository {\n  load(): Promise<Progress>;\n  save(value: Progress): Promise<void>;\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Copiar estructuras backend sin considerar el flujo y lifetime del frontend.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-patterns-and-feature-architecture',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design patterns and feature architecture and apply it in a production frontend?',
    translation:
      'Explica Design patterns and feature architecture con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Patterns are tools for recurring constraints.',
    seniorAnswer:
      'Patterns are tools for recurring constraints. I favor feature cohesion and choose an adapter or strategy only when it removes real duplication or coupling. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'Patterns como adapter, strategy y observer ayudan a nombrar soluciones repetidas, pero deben aparecer por necesidad. Feature architecture agrupa UI, estado y contratos que cambian juntos, con shared utilities solo cuando son reutilizables. Evalúa el coste cognitivo de introducir un pattern frente a una función directa.',
    codeLanguage: 'typescript',
    code: 'const runners = { javascript: jsRunner, typescript: tsRunner };\nconst runner = runners[language];',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Introducir patterns para demostrar seniority aunque hagan más difícil el cambio simple.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-caching-and-error-boundaries',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Caching and error boundaries and apply it in a production frontend?',
    translation:
      'Explica Caching and error boundaries con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I model resource states explicitly and key caches by query purpose.',
    seniorAnswer:
      'I model resource states explicitly and key caches by query purpose. Failure boundaries allow independent sections to recover without pretending that errors are empty data. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'Un frontend con varios recursos necesita diferenciar loading, empty, error y stale data. La cache requiere claves por query, invalidación y ownership de datos; no basta con almacenar el último array global. Define qué parte de la pantalla puede fallar sin bloquear el resto y cómo reintentar sin duplicar operaciones.',
    codeLanguage: 'typescript',
    code: "type State<T> =\n  | { kind: 'loading' }\n  | { kind: 'ready'; data: T; stale: boolean }\n  | { kind: 'error'; message: string };",
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Mezclar resultados de filtros diferentes en la misma colección mutable.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-system-design-requirements-and-trade-offs',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain System design requirements and trade-offs and apply it in a production frontend?',
    translation:
      'Explica System design requirements and trade-offs con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I clarify requirements first and make decisions traceable to constraints.',
    seniorAnswer:
      'I clarify requirements first and make decisions traceable to constraints. A senior design explains ownership, failure behavior and trade-offs rather than just listing tools. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'Antes de dibujar componentes, pregunta por usuarios, volumen, latencia, consistencia, dispositivos y requisitos de negocio. Separa functional de non-functional requirements y prioriza un MVP coherente. Explica trade-offs con un escenario concreto y un criterio de decisión, en vez de enumerar tecnologías sin conexión.',
    codeLanguage: 'plaintext',
    code: 'Requirements → UI boundaries → state ownership → API contract → caching → failures → tests',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Empezar con microfrontends o un store global antes de conocer el problema.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-microfrontend-architecture',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Microfrontend architecture and apply it in a production frontend?',
    translation:
      'Explica Microfrontend architecture con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Microfrontends trade integration complexity for team autonomy.',
    seniorAnswer:
      'Microfrontends trade integration complexity for team autonomy. I compare them with a modular monolith and require stable domain contracts and independent delivery needs. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'Microfrontends pueden dar autonomía de delivery a equipos con límites estables, pero agregan integración, versionado, routing y costes de performance. Define contratos compartidos y evita duplicar frameworks o auth state sin coordinación. Un monolito modular puede ser mejor cuando el equipo y el producto no necesitan deployment independiente.',
    codeLanguage: 'plaintext',
    code: 'Shell → feature contracts → independently delivered domains\nShared: design tokens, auth contract, navigation protocol',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Elegir microfrontends solo porque la aplicación es grande.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-enterprise-dashboard',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design: Enterprise dashboard and apply it in a production frontend?',
    translation:
      'Explica Design: Enterprise dashboard con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I would clarify parallel widgets, filters and permissions before choosing the architecture.',
    seniorAnswer:
      'I would clarify parallel widgets, filters and permissions before choosing the architecture. My design focuses on independent resource states and query-keyed caches, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere parallel widgets, filters and permissions. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar independent resource states and query-keyed caches; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-e-commerce-application',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design: E-commerce application and apply it in a production frontend?',
    translation:
      'Explica Design: E-commerce application con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I would clarify catalogue, cart and checkout before choosing the architecture.',
    seniorAnswer:
      'I would clarify catalogue, cart and checkout before choosing the architecture. My design focuses on server-owned prices, inventory and payment transitions, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere catalogue, cart and checkout. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar server-owned prices, inventory and payment transitions; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-shopping-cart-architecture',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design: Shopping cart architecture and apply it in a production frontend?',
    translation:
      'Explica Design: Shopping cart architecture con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I would clarify line items, discounts and totals before choosing the architecture.',
    seniorAnswer:
      'I would clarify line items, discounts and totals before choosing the architecture. My design focuses on one canonical cart and derived totals with server validation, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere line items, discounts and totals. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar one canonical cart and derived totals with server validation; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-user-management-system',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design: User management system and apply it in a production frontend?',
    translation:
      'Explica Design: User management system con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I would clarify search, pagination and role management before choosing the architecture.',
    seniorAnswer:
      'I would clarify search, pagination and role management before choosing the architecture. My design focuses on stable list contracts and per-resource authorization, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere search, pagination and role management. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar stable list contracts and per-resource authorization; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-search-autocomplete-system',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design: Search autocomplete system and apply it in a production frontend?',
    translation:
      'Explica Design: Search autocomplete system con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I would clarify debounced queries and ranked results before choosing the architecture.',
    seniorAnswer:
      'I would clarify debounced queries and ranked results before choosing the architecture. My design focuses on cancellation, stale-response protection and accessible keyboard navigation, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere debounced queries and ranked results. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar cancellation, stale-response protection and accessible keyboard navigation; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-large-data-table',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design: Large data table and apply it in a production frontend?',
    translation: 'Explica Design: Large data table con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I would clarify sorting, filtering and very large datasets before choosing the architecture.',
    seniorAnswer:
      'I would clarify sorting, filtering and very large datasets before choosing the architecture. My design focuses on server pagination, stable keys and virtualized rendering, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere sorting, filtering and very large datasets. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar server pagination, stable keys and virtualized rendering; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-real-time-notification-system',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design: Real-time notification system and apply it in a production frontend?',
    translation:
      'Explica Design: Real-time notification system con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I would clarify connection lifecycle and unread counts before choosing the architecture.',
    seniorAnswer:
      'I would clarify connection lifecycle and unread counts before choosing the architecture. My design focuses on reconnection policy, deduplication and ordered events, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere connection lifecycle and unread counts. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar reconnection policy, deduplication and ordered events; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-design-system',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question: 'How would you explain Design: Design system and apply it in a production frontend?',
    translation: 'Explica Design: Design system con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I would clarify tokens, accessible controls and component APIs before choosing the architecture.',
    seniorAnswer:
      'I would clarify tokens, accessible controls and component APIs before choosing the architecture. My design focuses on versioned contracts, theme support and visual regression, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere tokens, accessible controls and component APIs. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar versioned contracts, theme support and visual regression; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-file-upload-application',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design: File upload application and apply it in a production frontend?',
    translation:
      'Explica Design: File upload application con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I would clarify file selection, upload and retry before choosing the architecture.',
    seniorAnswer:
      'I would clarify file selection, upload and retry before choosing the architecture. My design focuses on size/type validation, progress, resumability and server checks, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere file selection, upload and retry. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar size/type validation, progress, resumability and server checks; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-design-authentication-system',
    category: 'architecture',
    difficulty: 'Hard',
    priority: 'Normal',
    question:
      'How would you explain Design: Authentication system and apply it in a production frontend?',
    translation:
      'Explica Design: Authentication system con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I would clarify login, refresh and logout before choosing the architecture.',
    seniorAnswer:
      'I would clarify login, refresh and logout before choosing the architecture. My design focuses on secure credential policy and coordinated refresh concurrency, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    explanation:
      'El escenario requiere login, refresh and logout. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar secure credential policy and coordinated refresh concurrency; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    codeLanguage: 'plaintext',
    code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-star-and-tell-me-about-yourself',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to star and tell me about yourself. How would you support your answer with a real example?',
    translation:
      'Explica STAR and tell me about yourself con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I structure my story with context, my responsibility, specific actions and an evidence-backed result.',
    seniorAnswer:
      'I structure my story with context, my responsibility, specific actions and an evidence-backed result. I distinguish my contribution from the team outcome and explain what I learned. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'STAR estructura Situation, Task, Action y Result sin inventar logros. Describe tu contribución, límites y aprendizaje, y utiliza cifras solo si las puedes respaldar. Para presentarte, conecta experiencia real, fortalezas técnicas y el tipo de responsabilidad que quieres asumir.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-leadership-and-project-ownership',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to leadership and project ownership. How would you support your answer with a real example?',
    translation:
      'Explica Leadership and project ownership con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I explain how I clarified the problem, aligned the team and followed through after delivery.',
    seniorAnswer:
      'I explain how I clarified the problem, aligned the team and followed through after delivery. Ownership includes communicating risk and asking for help early when the situation requires it. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Liderazgo técnico no requiere un cargo formal: puede ser aclarar decisiones, reducir riesgo y coordinar trabajo. Explica cómo identificaste el problema, acordaste criterios y mantuviste a otros informados. Ownership incluye seguimiento después de la entrega y reconocer cuándo pedir ayuda.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-conflict-resolution-and-technical-disagreements',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to conflict resolution and technical disagreements. How would you support your answer with a real example?',
    translation:
      'Explica Conflict resolution and technical disagreements con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I focus on shared constraints and evidence rather than personal preferences.',
    seniorAnswer:
      'I focus on shared constraints and evidence rather than personal preferences. I listen, propose a measurable comparison and support the agreed decision even when my initial option is not selected. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Un desacuerdo técnico mejora cuando se comparan opciones con constraints compartidos y evidencia. Cuenta cómo escuchaste la preocupación, propusiste un experimento o criterio y apoyaste la decisión final. Evita atribuir malas intenciones a la otra persona o presentar cada conflicto como una victoria personal.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-mentoring-and-code-reviews',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to mentoring and code reviews. How would you support your answer with a real example?',
    translation:
      'Explica Mentoring and code reviews con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I give actionable feedback with reasons and examples.',
    seniorAnswer:
      'I give actionable feedback with reasons and examples. My goal is to help another developer build judgment, and I distinguish correctness blockers from suggestions and style preferences. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Mentoría efectiva ayuda a desarrollar criterio, no solo a corregir líneas. Describe preguntas, ejemplos y follow-up que permitieron a otra persona resolver problemas de forma más independiente. En code review diferencia blockers, recomendaciones y preferencias, y explica el impacto de cada comentario.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-working-under-pressure',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to working under pressure. How would you support your answer with a real example?',
    translation: 'Explica Working under pressure con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I prioritize impact and risk, communicate scope clearly and protect critical validation.',
    seniorAnswer:
      'I prioritize impact and risk, communicate scope clearly and protect critical validation. I also preserve a rollback path and use the incident to improve the process. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Bajo presión prioriza por impacto y riesgo, comunica qué puede entregarse con seguridad y evita promesas sin evidencia. Describe cómo dividiste el trabajo, verificaste lo crítico y mantuviste rollback disponible. Un buen resultado incluye aprendizaje sobre cómo prevenir la misma urgencia.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-handling-ambiguity',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to handling ambiguity. How would you support your answer with a real example?',
    translation: 'Explica Handling ambiguity con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I turn ambiguity into explicit assumptions and focused questions.',
    seniorAnswer:
      'I turn ambiguity into explicit assumptions and focused questions. I validate the highest-risk uncertainty first and favor reversible decisions while requirements become clearer. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'La ambigüedad requiere preguntas concretas, supuestos explícitos y decisiones reversibles. Explica qué información faltaba, qué pudiste validar y cómo evitaste bloquear al equipo. Un prototype sirve para aprender, pero no debe presentarse como una solución completa sin límites.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-technical-debt-and-legacy-systems',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to technical debt and legacy systems. How would you support your answer with a real example?',
    translation:
      'Explica Technical debt and legacy systems con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I prioritize debt by business risk and change frequency.',
    seniorAnswer:
      'I prioritize debt by business risk and change frequency. Incremental migration with regression tests often delivers more value than a broad rewrite with unclear benefits. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Technical debt describe costes futuros de decisiones y constraints actuales, no todo código que no te gusta. Explica el riesgo, frecuencia de cambio y oportunidad de refactor antes de pedir una reescritura. Usa migraciones incrementales y tests de regresión para mantener comportamiento importante.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-difficult-stakeholders',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to difficult stakeholders. How would you support your answer with a real example?',
    translation: 'Explica Difficult stakeholders con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I translate technical constraints into business impact and align expectations through concrete options.',
    seniorAnswer:
      'I translate technical constraints into business impact and align expectations through concrete options. I focus on the problem and the communication process rather than blaming people. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Un stakeholder difícil puede tener prioridades o información que no has entendido. Explica cómo aclaraste expectativas, tradujiste constraints técnicos a impactos y acordaste un plan verificable. No uses una historia para desacreditar a una persona: muestra comunicación y resolución.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-learning-new-technologies',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to learning new technologies. How would you support your answer with a real example?',
    translation:
      'Explica Learning new technologies con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I evaluate a technology through a representative use case and verified documentation.',
    seniorAnswer:
      'I evaluate a technology through a representative use case and verified documentation. I distinguish experimentation from production experience and share the findings with the team. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Aprender una tecnología incluye probar su compatibilidad, limites y coste de adopción en un caso real. Describe cómo comparaste opciones, consultaste documentación y compartiste conocimientos con el equipo. Evita confundir un tutorial completado con experiencia de producción.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-production-incidents',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to production incidents. How would you support your answer with a real example?',
    translation: 'Explica Production incidents con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I describe the incident timeline, containment and evidence that guided the fix.',
    seniorAnswer:
      'I describe the incident timeline, containment and evidence that guided the fix. I communicate uncertainty, preserve rollback options and follow up with prevention work. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Una historia de incidente debe explicar detección, contención, comunicación, diagnóstico y prevención. Separa hechos de hipótesis y menciona evidencia y rollback cuando correspondan. No inventes métricas de impacto: deja el resultado editable hasta poder respaldarlo.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-angular-migration-story',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to angular migration story. How would you support your answer with a real example?',
    translation: 'Explica Angular migration story con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I explain the real migration constraints, dependency checks and regression strategy.',
    seniorAnswer:
      'I explain the real migration constraints, dependency checks and regression strategy. I report only outcomes I can substantiate and make my own contribution explicit. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Una migración de Angular puede demostrar evaluación de dependencias, automatización y coordinación entre features. Completa la historia con tu versión de origen/destino, constraints y pruebas realmente realizadas. No presentes una migración idealizada como un logro propio si solo la estás usando como plantilla.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-testing-pipelines-and-performance-stories',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to testing, pipelines and performance stories. How would you support your answer with a real example?',
    translation:
      'Explica Testing, pipelines and performance stories con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I connect technical decisions to delivery quality and verify outcomes against a baseline.',
    seniorAnswer:
      'I connect technical decisions to delivery quality and verify outcomes against a baseline. When exact metrics are unavailable, I state that openly instead of inventing numbers. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Usa experiencias reales de unit testing, CI/CD y optimización para mostrar cómo conectas decisiones técnicas con calidad de entrega. Explica un baseline, un cambio verificable y cómo mediste el resultado. Si no tienes cifras, describe evidencia cualitativa honesta y lo que medirías después.',
    codeLanguage: 'plaintext',
    code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-clarifying-a-live-coding-problem',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to clarifying a live coding problem. How would you support your answer with a real example?',
    translation:
      'Explica Clarifying a live coding problem con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'Could you clarify the expected output? Can I assume the input is valid? My initial approach would be a simple scan, and then I would examine whether a hash map improves the complexity.',
    seniorAnswer:
      'Could you clarify the expected output? Can I assume the input is valid? My initial approach would be a simple scan, and then I would examine whether a hash map improves the complexity. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Antes de escribir código confirma inputs, output, constraints y edge cases. Expresa un enfoque simple, analiza su coste y luego busca una optimización si el tiempo lo permite. Mantén al entrevistador informado: programar en silencio no demuestra tu razonamiento.',
    codeLanguage: 'plaintext',
    code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-explaining-algorithms-in-english',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to explaining algorithms in english. How would you support your answer with a real example?',
    translation:
      'Explica Explaining algorithms in English con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Let me walk you through the invariant.',
    seniorAnswer:
      'Let me walk you through the invariant. At each step, the map contains only previously visited values; that lets us find a valid complement without reusing the current element. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Explica el invariant que mantienes y qué cambia en cada iteración, no solo cada línea. Usa un ejemplo pequeño y un caso límite antes de generalizar. Termina con complejidad temporal y espacial, incluyendo estructuras auxiliares y stack de recursión.',
    codeLanguage: 'plaintext',
    code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-handling-mistakes-during-live-coding',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to handling mistakes during live coding. How would you support your answer with a real example?',
    translation:
      'Explica Handling mistakes during live coding con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I noticed an issue with the boundary condition.',
    seniorAnswer:
      'I noticed an issue with the boundary condition. Let me validate it with a small example and correct that before optimizing further. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Cuando detectes un error, dilo con claridad, identifica la causa y corrige un caso pequeño verificable. No reinicies toda la solución sin explicar qué falló. Si te falta tiempo, prioriza una implementación correcta y comunica límites antes de prometer una optimización incompleta.',
    codeLanguage: 'plaintext',
    code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-discussing-architecture-and-trade-offs',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to discussing architecture and trade-offs. How would you support your answer with a real example?',
    translation:
      'Explica Discussing architecture and trade-offs con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I would choose a feature-scoped state service because the data is shared within this page.',
    seniorAnswer:
      'I would choose a feature-scoped state service because the data is shared within this page. A global store becomes more attractive if cross-feature coordination and auditability increase. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Presenta una decisión junto al constraint que resuelve y el coste que introduce. Explica qué alternativa descartaste y bajo qué condiciones la reconsiderarías. Este formato muestra criterio y hace que el entrevistador pueda cuestionar una hipótesis específica.',
    codeLanguage: 'plaintext',
    code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-client-technical-interview-preparation',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to client technical interview preparation. How would you support your answer with a real example?',
    translation:
      'Explica Client technical interview preparation con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I would first clarify the business flow and expected failure behavior.',
    seniorAnswer:
      'I would first clarify the business flow and expected failure behavior. Then I would explain a simple design, validate the important assumptions and make the trade-offs explicit. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'La entrevista con cliente evalúa comunicación, comprensión del dominio y capacidad de diseñar soluciones bajo constraints reales. Practica explicar arquitectura, riesgos y validación en lenguaje claro y acompaña el segundo code challenge con razonamiento visible. No asumas que las preguntas de una empresa están garantizadas por reportes anecdóticos.',
    codeLanguage: 'plaintext',
    code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-technical-behavioral-and-custom-mock-interviews',
    category: 'behavioral',
    difficulty: 'Medium',
    priority: 'High',
    question:
      'Tell me about your approach to technical, behavioral and custom mock interviews. How would you support your answer with a real example?',
    translation:
      'Explica Technical, behavioral and custom mock interviews con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'I assess my explanations against a rubric and use real test outcomes for code.',
    seniorAnswer:
      'I assess my explanations against a rubric and use real test outcomes for code. I separate confidence and self-assessment from objectively verified correctness. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    explanation:
      'Un mock útil tiene duración, prompts, constraints de herramientas y una rúbrica explícita. Autoevalúa claridad, corrección y trade-offs, y separa esa reflexión de los resultados objetivos de tests. Esta aplicación usa evidencia y autoevaluación; no simula un evaluador de inteligencia artificial.',
    codeLanguage: 'plaintext',
    code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
  },
  {
    id: 'q-big-o-and-complexity-analysis',
    category: 'algorithms',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Big O and complexity analysis and apply it in a production frontend?',
    translation:
      'Explica Big O and complexity analysis con un ejemplo real y justifica tus decisiones.',
    shortAnswer:
      'I analyze growth rather than exact runtime and state whether the bound is expected, amortized or worst-case.',
    seniorAnswer:
      'I analyze growth rather than exact runtime and state whether the bound is expected, amortized or worst-case. Output and auxiliary structures contribute to space complexity. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    explanation:
      'Big O describe crecimiento asintótico, no milisegundos exactos. Cuenta trabajo según tamaño de entrada, operaciones repetidas y tamaño de salida. Distingue expected, amortized y worst-case cuando uses hash collections o estructuras dinámicas; el espacio auxiliar no incluye automáticamente el input original.',
    codeLanguage: 'javascript',
    code: 'for (const value of values) {\n  seen.add(value);\n} // expected O(n)\nfor (const a of values) for (const b of values) compare(a, b); // O(n²)',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Afirmar O(1) espacio para una solución que construye un Set con todas las entradas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-hash-maps-and-frequency-counting',
    category: 'algorithms',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Hash maps and frequency counting and apply it in a production frontend?',
    translation:
      'Explica Hash maps and frequency counting con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'A frequency map replaces repeated scans with keyed counting.',
    seniorAnswer:
      'A frequency map replaces repeated scans with keyed counting. I clarify output order and key semantics before implementing the single-pass approach. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    explanation:
      'Una tabla de frecuencias permite resumir ocurrencias en una pasada y consultar counts sin rescans. Mantén el valor previo y la condición de agregar un duplicate para no repetirlo en el output. El orden de salida y el tipo de clave son parte del contrato que debes aclarar.',
    codeLanguage: 'javascript',
    code: 'const counts = new Map();\nfor (const value of values)\n  counts.set(value, (counts.get(value) ?? 0) + 1);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Agregar el mismo duplicate cada vez que aparece y cambiar el formato de salida esperado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-two-pointers',
    category: 'algorithms',
    difficulty: 'Medium',
    priority: 'Normal',
    question: 'How would you explain Two pointers and apply it in a production frontend?',
    translation: 'Explica Two pointers con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Two pointers needs an invariant that justifies discarding candidates.',
    seniorAnswer:
      'Two pointers needs an invariant that justifies discarding candidates. Sorted input enables directional decisions; without that precondition the same algorithm is not valid. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    explanation:
      'Two pointers funciona cuando una propiedad permite descartar candidatos sin perder soluciones, como un array ordenado o una comparación simétrica. El invariant explica por qué mover izquierda o derecha es correcto. No uses el patrón en datos sin el orden requerido solo porque logra un loop lineal.',
    codeLanguage: 'javascript',
    code: 'while (left < right) {\n  const sum = values[left] + values[right];\n  if (sum === target) return [left, right];\n  if (sum < target) left++;\n  else right--;\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Aplicarlo a un array no ordenado y descartar posibles pares correctos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-sliding-window',
    category: 'algorithms',
    difficulty: 'Medium',
    priority: 'Normal',
    question: 'How would you explain Sliding window and apply it in a production frontend?',
    translation: 'Explica Sliding window con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'A sliding window maintains an invariant over a moving range.',
    seniorAnswer:
      'A sliding window maintains an invariant over a moving range. Each element enters and leaves at most once, so nested-looking loops can still be linear overall. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    explanation:
      'Una sliding window mantiene un rango y actualiza su estado al agregar o quitar extremos. Es útil cuando la validez se puede restaurar avanzando un extremo, como un substring sin repetidos. Incluye el coste de cada avance: aunque haya un while dentro del for, cada elemento puede entrar y salir una sola vez.',
    codeLanguage: 'javascript',
    code: 'while (seen.has(text[right])) {\n  seen.delete(text[left]);\n  left++;\n}\nseen.add(text[right]);\nbest = Math.max(best, right - left + 1);',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Concluir O(n²) solo por ver loops anidados sin analizar amortización.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-binary-search',
    category: 'algorithms',
    difficulty: 'Medium',
    priority: 'Normal',
    question: 'How would you explain Binary search and apply it in a production frontend?',
    translation: 'Explica Binary search con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Binary search relies on sorted or monotonic structure.',
    seniorAnswer:
      'Binary search relies on sorted or monotonic structure. I state my interval convention and ensure every iteration strictly reduces the search space. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    explanation:
      'Binary search descarta la mitad del espacio de búsqueda manteniendo un invariant sobre dónde puede existir el target. Necesita un orden o predicate monotónico; los límites inclusivos y exclusivos requieren fórmulas consistentes. Valida input vacío, target fuera del rango y casos con uno o dos elementos.',
    codeLanguage: 'javascript',
    code: 'while (left <= right) {\n  const mid = left + Math.floor((right - left) / 2);\n  if (a[mid] === target) return mid;\n  if (a[mid] < target) left = mid + 1;\n  else right = mid - 1;\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Cambiar un límite a mid en vez de mid±1 y crear un loop que no progresa.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-stacks-and-balanced-brackets',
    category: 'algorithms',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Stacks and balanced brackets and apply it in a production frontend?',
    translation:
      'Explica Stacks and balanced brackets con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'A stack checks nesting order, not just counts.',
    seniorAnswer:
      'A stack checks nesting order, not just counts. Every closing bracket must match the current top, and the final stack must be empty. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    explanation:
      'Una stack modela último en entrar, primero en salir. Al validar brackets, guarda aperturas y comprueba que cada cierre corresponde a la cima; un count total no detecta nesting incorrecto. El resultado es válido solo si no hubo mismatch y la stack terminó vacía.',
    codeLanguage: 'javascript',
    code: 'const stack = [];\nfor (const char of text) {\n  if (opening.has(char)) stack.push(char);\n  else if (stack.pop() !== matching[char]) return false;\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Validar solo cantidades iguales y aceptar un string como ([)].',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-maximum-subarray-and-kadane',
    category: 'algorithms',
    difficulty: 'Medium',
    priority: 'Normal',
    question:
      'How would you explain Maximum subarray and Kadane and apply it in a production frontend?',
    translation:
      'Explica Maximum subarray and Kadane con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Kadane keeps the best sum ending at the current position and a global best.',
    seniorAnswer:
      'Kadane keeps the best sum ending at the current position and a global best. Input-based initialization handles all-negative arrays correctly. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    explanation:
      'Kadane decide en cada posición si conviene extender la suma anterior o comenzar un nuevo rango. El mejor global debe inicializarse con un valor de entrada para soportar arrays con todos los números negativos. Define explícitamente qué hacer con input vacío antes de elegir una inicialización.',
    codeLanguage: 'javascript',
    code: 'let current = values[0],\n  best = values[0];\nfor (let i = 1; i < values.length; i++) {\n  current = Math.max(values[i], current + values[i]);\n  best = Math.max(best, current);\n}',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Inicializar best en cero y devolver un resultado incorrecto para todos negativos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
  {
    id: 'q-sorting-and-merging',
    category: 'algorithms',
    difficulty: 'Medium',
    priority: 'Normal',
    question: 'How would you explain Sorting and merging and apply it in a production frontend?',
    translation: 'Explica Sorting and merging con un ejemplo real y justifica tus decisiones.',
    shortAnswer: 'Sorted merging is linear with two indices.',
    seniorAnswer:
      'Sorted merging is linear with two indices. I account for output space and preserve input order or mutation constraints explicitly. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    explanation:
      'Ordenar permite técnicas posteriores como two pointers, pero cambia la complejidad y puede alterar el orden original. Para unir arrays ya ordenados, dos índices producen un resultado lineal y evitan volver a ordenar todo. Diferencia mutation permitida, estabilidad de sort y coste de construir el output.',
    codeLanguage: 'javascript',
    code: 'while (i < a.length && j < b.length)\n  result.push(a[i] <= b[j] ? a[i++] : b[j++]);\nreturn result.concat(a.slice(i), b.slice(j));',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    mistakes: [
      'Ordenar inputs que debían preservarse o ignorar los elementos restantes después del loop principal.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
  },
];
