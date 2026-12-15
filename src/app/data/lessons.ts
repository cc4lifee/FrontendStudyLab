import { Lesson, LearningModule } from '../core/models/study.models';
export const LESSONS: readonly Lesson[] = [
  {
    id: 'var-let-and-const',
    title: 'var, let and const',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'var tiene alcance de función y permite redeclaración.',
    objectives: [
      'Explicar el contrato de var, let and const con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'var tiene alcance de función y permite redeclaración. let y const tienen alcance de bloque y no pueden usarse antes de su inicialización.',
      'const protege el binding, no el contenido de un objeto; usa const por defecto y let cuando el valor deba cambiar.',
    ],
    concepts: ['var, let', 'const'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const user = { name: 'Ana' };\nuser.name = 'Sam'; // valid\nlet attempts = 0;\nattempts += 1;",
        explanation:
          'var tiene alcance de función y permite redeclaración. let y const tienen alcance de bloque y no pueden usarse antes de su inicialización. const protege el binding, no el contenido de un objeto; usa const por defecto y let cuando el valor deba cambiar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: const protege el binding, no el contenido de un objeto; usa const por defecto y let cuando el valor deba cambiar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir const con un objeto profundamente inmutable; el cambio user.name sí es válido.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I default to const and use let when reassignment is intentional. Block scope reduces accidental coupling; const protects the reference rather than freezing the object.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain var, let and const and apply it in a production frontend?',
    shortAnswer: 'I default to const and use let when reassignment is intentional.',
    seniorAnswer:
      'I default to const and use let when reassignment is intentional. Block scope reduces accidental coupling; const protects the reference rather than freezing the object. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de var, let and const sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes var, let and const?',
        options: [
          'I default to const and use let when reassignment is intentional.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I default to const and use let when reassignment is intentional. Block scope reduces accidental coupling; const protects the reference rather than freezing the object. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'primitive-and-reference-types',
    title: 'Primitive and reference types',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'Los primitivos se comparan por valor; objetos y arrays se comparan por identidad.',
    objectives: [
      'Explicar el contrato de Primitive and reference types con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Los primitivos se comparan por valor; objetos y arrays se comparan por identidad. Al pasar un objeto a una función se copia el valor de su referencia: mutar sus propiedades afecta el mismo objeto, pero reasignar el parámetro no cambia la variable del caller.',
      'Este detalle explica muchos bugs de estado compartido.',
    ],
    concepts: ['Primitive', 'reference types'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const a = { id: 1 };\nconst b = a;\nconst c = { id: 1 };\nconsole.log(a === b, a === c); // true, false',
        explanation:
          'Los primitivos se comparan por valor; objetos y arrays se comparan por identidad. Al pasar un objeto a una función se copia el valor de su referencia: mutar sus propiedades afecta el mismo objeto, pero reasignar el parámetro no cambia la variable del caller. Este detalle explica muchos bugs de estado compartido.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Este detalle explica muchos bugs de estado compartido.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Describir JavaScript como pass-by-reference: todos los argumentos se pasan por valor.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'JavaScript passes values. For an object, that value is a reference; mutation is shared, but reassignment is local to the parameter.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Primitive and reference types and apply it in a production frontend?',
    shortAnswer: 'JavaScript passes values.',
    seniorAnswer:
      'JavaScript passes values. For an object, that value is a reference; mutation is shared, but reassignment is local to the parameter. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Primitive and reference types sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Primitive and reference types?',
        options: [
          'It automatically validates every external value at runtime.',
          'JavaScript passes values.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'JavaScript passes values. For an object, that value is a reference; mutation is shared, but reassignment is local to the parameter. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'type-coercion-and-equality',
    title: 'Type coercion and equality',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'La igualdad abstracta == aplica conversiones que pueden sorprender, mientras === exige el mismo tipo y valor.',
    objectives: [
      'Explicar el contrato de Type coercion and equality con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'La igualdad abstracta == aplica conversiones que pueden sorprender, mientras === exige el mismo tipo y valor. Object.is trata NaN como igual a sí mismo y distingue -0 de 0.',
      'Usa conversiones explícitas en los límites del sistema, especialmente al leer inputs HTML y parámetros de URL.',
    ],
    concepts: ['Type coercion', 'equality'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "console.log('0' == 0); // true\nconsole.log('0' === 0); // false\nconsole.log(Object.is(NaN, NaN)); // true",
        explanation:
          'La igualdad abstracta == aplica conversiones que pueden sorprender, mientras === exige el mismo tipo y valor. Object.is trata NaN como igual a sí mismo y distingue -0 de 0. Usa conversiones explícitas en los límites del sistema, especialmente al leer inputs HTML y parámetros de URL.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Usa conversiones explícitas en los límites del sistema, especialmente al leer inputs HTML y parámetros de URL.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Asumir que Boolean("false") es false: cualquier string no vacío es truthy.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I use strict equality and validate conversions at boundaries. Object.is has different semantics for NaN and signed zero, which matters for equality-based caching.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Type coercion and equality and apply it in a production frontend?',
    shortAnswer: 'I use strict equality and validate conversions at boundaries.',
    seniorAnswer:
      'I use strict equality and validate conversions at boundaries. Object.is has different semantics for NaN and signed zero, which matters for equality-based caching. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Type coercion and equality sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Type coercion and equality?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I use strict equality and validate conversions at boundaries.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I use strict equality and validate conversions at boundaries. Object.is has different semantics for NaN and signed zero, which matters for equality-based caching. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'scope-and-lexical-scope',
    title: 'Scope and lexical scope',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'El alcance léxico depende de dónde se define una función, no de dónde se invoca.',
    objectives: [
      'Explicar el contrato de Scope and lexical scope con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El alcance léxico depende de dónde se define una función, no de dónde se invoca. Cada función busca identificadores en su entorno exterior hasta llegar al global.',
      'Los bloques con let y const crean límites adicionales que evitan que variables temporales se filtren a código ajeno.',
    ],
    concepts: ['Scope', 'lexical scope'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const label = 'outer';\nfunction read() {\n  return label;\n}\nfunction call() {\n  const label = 'inner';\n  return read();\n}\nconsole.log(call()); // outer",
        explanation:
          'El alcance léxico depende de dónde se define una función, no de dónde se invoca. Cada función busca identificadores en su entorno exterior hasta llegar al global. Los bloques con let y const crean límites adicionales que evitan que variables temporales se filtren a código ajeno.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Los bloques con let y const crean límites adicionales que evitan que variables temporales se filtren a código ajeno.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Esperar que read vea las variables locales de call.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Lexical scope is determined by the declaration location. A function retains access to its surrounding environment regardless of which caller invokes it.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Scope and lexical scope and apply it in a production frontend?',
    shortAnswer: 'Lexical scope is determined by the declaration location.',
    seniorAnswer:
      'Lexical scope is determined by the declaration location. A function retains access to its surrounding environment regardless of which caller invokes it. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Scope and lexical scope sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Scope and lexical scope?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Lexical scope is determined by the declaration location.',
        ],
        answer: 3,
        explanation:
          'Lexical scope is determined by the declaration location. A function retains access to its surrounding environment regardless of which caller invokes it. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'hoisting-and-temporal-dead-zone',
    title: 'Hoisting and Temporal Dead Zone',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'Las declaraciones se preparan al crear el entorno de ejecución.',
    objectives: [
      'Explicar el contrato de Hoisting and Temporal Dead Zone con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Las declaraciones se preparan al crear el entorno de ejecución. var se inicializa a undefined y las declaraciones de función quedan disponibles, pero let, const y class permanecen sin inicializar en la Temporal Dead Zone.',
      'Hoisting no significa que se pueda usar cualquier variable antes de declararla.',
    ],
    concepts: ['Hoisting', 'Temporal Dead Zone'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'console.log(value); // undefined\nvar value = 4;\n// console.log(total); // ReferenceError\nlet total = 2;',
        explanation:
          'Las declaraciones se preparan al crear el entorno de ejecución. var se inicializa a undefined y las declaraciones de función quedan disponibles, pero let, const y class permanecen sin inicializar en la Temporal Dead Zone. Hoisting no significa que se pueda usar cualquier variable antes de declararla.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Hoisting no significa que se pueda usar cualquier variable antes de declararla.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Decir que let no se eleva; el binding existe, pero acceder a él antes de inicializarlo falla.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Hoisting prepares bindings before execution. let and const are hoisted but remain uninitialized in the temporal dead zone, so early access throws a ReferenceError.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Hoisting and Temporal Dead Zone and apply it in a production frontend?',
    shortAnswer: 'Hoisting prepares bindings before execution.',
    seniorAnswer:
      'Hoisting prepares bindings before execution. let and const are hoisted but remain uninitialized in the temporal dead zone, so early access throws a ReferenceError. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Hoisting and Temporal Dead Zone sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Hoisting and Temporal Dead Zone?',
        options: [
          'Hoisting prepares bindings before execution.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Hoisting prepares bindings before execution. let and const are hoisted but remain uninitialized in the temporal dead zone, so early access throws a ReferenceError. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'truthy-falsy-and-nullish-values',
    title: 'Truthy, falsy and nullish values',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'false, 0, -0, 0n, "", null, undefined y NaN son falsy.',
    objectives: [
      'Explicar el contrato de Truthy, falsy and nullish values con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'false, 0, -0, 0n, "", null, undefined y NaN son falsy. Arrays y objetos vacíos son truthy.',
      'El operador ?? usa el fallback solo para null y undefined, mientras || también reemplaza valores válidos como cero y string vacío.',
    ],
    concepts: ['Truthy, falsy', 'nullish values'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const price = 0;\nconsole.log(price || 10); // 10\nconsole.log(price ?? 10); // 0\nconsole.log(Boolean([])); // true',
        explanation:
          'false, 0, -0, 0n, "", null, undefined y NaN son falsy. Arrays y objetos vacíos son truthy. El operador ?? usa el fallback solo para null y undefined, mientras || también reemplaza valores válidos como cero y string vacío.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: El operador ?? usa el fallback solo para null y undefined, mientras || también reemplaza valores válidos como cero y string vacío.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar || para cantidades donde cero es un dato válido.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I use nullish coalescing when zero or an empty string is meaningful. Truthiness is a control-flow conversion, not an indication that an array has elements.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Truthy, falsy and nullish values and apply it in a production frontend?',
    shortAnswer: 'I use nullish coalescing when zero or an empty string is meaningful.',
    seniorAnswer:
      'I use nullish coalescing when zero or an empty string is meaningful. Truthiness is a control-flow conversion, not an indication that an array has elements. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Truthy, falsy and nullish values sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Truthy, falsy and nullish values?',
        options: [
          'It automatically validates every external value at runtime.',
          'I use nullish coalescing when zero or an empty string is meaningful.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I use nullish coalescing when zero or an empty string is meaningful. Truthiness is a control-flow conversion, not an indication that an array has elements. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'destructuring-and-default-values',
    title: 'Destructuring and default values',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'Destructuring extrae propiedades o posiciones y puede renombrar variables.',
    objectives: [
      'Explicar el contrato de Destructuring and default values con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Destructuring extrae propiedades o posiciones y puede renombrar variables. Los defaults se aplican a undefined, no a null.',
      'Combina destructuring con una validación explícita del contrato para no ocultar respuestas incompletas de la API.',
    ],
    concepts: ['Destructuring', 'default values'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const { name: displayName, limit = 10 } = { name: 'Sam' };\nconst [first, ...rest] = [1, 2, 3];\nconsole.log(displayName, limit, first, rest);",
        explanation:
          'Destructuring extrae propiedades o posiciones y puede renombrar variables. Los defaults se aplican a undefined, no a null. Combina destructuring con una validación explícita del contrato para no ocultar respuestas incompletas de la API.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Combina destructuring con una validación explícita del contrato para no ocultar respuestas incompletas de la API.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Creer que {limit: null} usará el valor por defecto.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Destructuring improves readability but does not validate a payload. Its defaults apply to undefined, so I handle nullable API values explicitly.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Destructuring and default values and apply it in a production frontend?',
    shortAnswer: 'Destructuring improves readability but does not validate a payload.',
    seniorAnswer:
      'Destructuring improves readability but does not validate a payload. Its defaults apply to undefined, so I handle nullable API values explicitly. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Destructuring and default values sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Destructuring and default values?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Destructuring improves readability but does not validate a payload.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Destructuring improves readability but does not validate a payload. Its defaults apply to undefined, so I handle nullable API values explicitly. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'spread-rest-and-immutability',
    title: 'Spread, rest and immutability',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'Spread expande un iterable o copia propiedades propias enumerables; rest recoge lo que sobra.',
    objectives: [
      'Explicar el contrato de Spread, rest and immutability con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Spread expande un iterable o copia propiedades propias enumerables; rest recoge lo que sobra. La copia de objetos con spread es superficial, así que las referencias anidadas siguen compartidas.',
      'Para actualizar estado, copia únicamente la ruta modificada y conserva las demás identidades.',
    ],
    concepts: ['Spread, rest', 'immutability'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const original = { user: { name: 'Ana' }, active: true };\nconst updated = {\n  ...original,\n  user: { ...original.user, name: 'Sam' },\n};\nfunction sum(...values) {\n  return values.reduce((a, b) => a + b, 0);\n}",
        explanation:
          'Spread expande un iterable o copia propiedades propias enumerables; rest recoge lo que sobra. La copia de objetos con spread es superficial, así que las referencias anidadas siguen compartidas. Para actualizar estado, copia únicamente la ruta modificada y conserva las demás identidades.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para actualizar estado, copia únicamente la ruta modificada y conserva las demás identidades.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Pensar que {...object} desconecta todos los objetos anidados.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Spread produces a shallow copy. Structural sharing lets me update the changed path without cloning the entire application state.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Spread, rest and immutability and apply it in a production frontend?',
    shortAnswer: 'Spread produces a shallow copy.',
    seniorAnswer:
      'Spread produces a shallow copy. Structural sharing lets me update the changed path without cloning the entire application state. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Spread, rest and immutability sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Spread, rest and immutability?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Spread produces a shallow copy.',
        ],
        answer: 3,
        explanation:
          'Spread produces a shallow copy. Structural sharing lets me update the changed path without cloning the entire application state. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'optional-chaining',
    title: 'Optional chaining',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'Optional chaining detiene una cadena si el operando es null o undefined.',
    objectives: [
      'Explicar el contrato de Optional chaining con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Optional chaining detiene una cadena si el operando es null o undefined. No reemplaza validación, no captura excepciones del método llamado y no protege un identificador global no declarado.',
      'Úsalo para relaciones legítimamente opcionales y evita esconder contratos que deberían ser obligatorios.',
    ],
    concepts: ['Optional chaining'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const city = response.user?.address?.city ?? 'Unknown';\nconst result = callbacks.onSuccess?.();",
        explanation:
          'Optional chaining detiene una cadena si el operando es null o undefined. No reemplaza validación, no captura excepciones del método llamado y no protege un identificador global no declarado. Úsalo para relaciones legítimamente opcionales y evita esconder contratos que deberían ser obligatorios.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Úsalo para relaciones legítimamente opcionales y evita esconder contratos que deberían ser obligatorios.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Agregar ?. en todos los accesos y convertir bugs de contrato en undefined silencioso.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Optional chaining handles absent relationships, not arbitrary errors. I still validate required data and preserve useful failures at API boundaries.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Optional chaining and apply it in a production frontend?',
    shortAnswer: 'Optional chaining handles absent relationships, not arbitrary errors.',
    seniorAnswer:
      'Optional chaining handles absent relationships, not arbitrary errors. I still validate required data and preserve useful failures at API boundaries. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Optional chaining sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Optional chaining?',
        options: [
          'Optional chaining handles absent relationships, not arbitrary errors.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Optional chaining handles absent relationships, not arbitrary errors. I still validate required data and preserve useful failures at API boundaries. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'map-set-and-identity',
    title: 'Map, Set and identity',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'Set mantiene valores únicos y Map asocia claves de cualquier tipo con valores.',
    objectives: [
      'Explicar el contrato de Map, Set and identity con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Set mantiene valores únicos y Map asocia claves de cualquier tipo con valores. Sus operaciones tienen eficiencia promedio sublineal según el lenguaje; en implementaciones habituales se espera O(1) promedio para lookup.',
      'Los objetos se identifican por referencia, así que para deduplicar entidades suele convenir usar su ID.',
    ],
    concepts: ['Map, Set', 'identity'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const seen = new Set([1, 2, 2]);\nconst usersById = new Map(\n  [{ id: 1, name: 'Ana' }].map((u) => [u.id, u]),\n);\nconsole.log([...seen], usersById.get(1));",
        explanation:
          'Set mantiene valores únicos y Map asocia claves de cualquier tipo con valores. Sus operaciones tienen eficiencia promedio sublineal según el lenguaje; en implementaciones habituales se espera O(1) promedio para lookup. Los objetos se identifican por referencia, así que para deduplicar entidades suele convenir usar su ID.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Los objetos se identifican por referencia, así que para deduplicar entidades suele convenir usar su ID.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Esperar que Set deduplique dos objetos distintos con propiedades iguales.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I use Set for membership and Map for keyed lookup. Object identity remains reference-based, so entity deduplication should use a stable business key.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Map, Set and identity and apply it in a production frontend?',
    shortAnswer: 'I use Set for membership and Map for keyed lookup.',
    seniorAnswer:
      'I use Set for membership and Map for keyed lookup. Object identity remains reference-based, so entity deduplication should use a stable business key. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Map, Set and identity sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Map, Set and identity?',
        options: [
          'It automatically validates every external value at runtime.',
          'I use Set for membership and Map for keyed lookup.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I use Set for membership and Map for keyed lookup. Object identity remains reference-based, so entity deduplication should use a stable business key. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-map',
    title: 'Array.map',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'map recibe callback(value, index, array), thisArg opcional.',
    objectives: [
      'Explicar el contrato de Array.map con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'map recibe callback(value, index, array), thisArg opcional. Retorna un array nuevo con una salida por elemento visitado.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) + coste del callback. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Transformar cada elemento manteniendo el orden y la cardinalidad. No usarlo solo para efectos secundarios ni asumir que clona los objetos retornados.',
    ],
    concepts: ['Array.map'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const labels = [1, 2, 3].map((n, i) => '#' + i + ': ' + n);\nconst view = users.map(({ id, name }) => ({\n  id,\n  label: name.toUpperCase(),\n}));",
        explanation:
          'map recibe callback(value, index, array), thisArg opcional. Retorna un array nuevo con una salida por elemento visitado. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) + coste del callback. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Transformar cada elemento manteniendo el orden y la cardinalidad. No usarlo solo para efectos secundarios ni asumir que clona los objetos retornados.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No usarlo solo para efectos secundarios ni asumir que clona los objetos retornados.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No usarlo solo para efectos secundarios ni asumir que clona los objetos retornados',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'map returns un array nuevo con una salida por elemento visitado. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del callback.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.map and apply it in a production frontend?',
    shortAnswer: 'map returns un array nuevo con una salida por elemento visitado.',
    seniorAnswer:
      'map returns un array nuevo con una salida por elemento visitado. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del callback. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.map sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.map?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'map returns un array nuevo con una salida por elemento visitado.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'map returns un array nuevo con una salida por elemento visitado. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del callback. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-filter',
    title: 'Array.filter',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'filter recibe predicate(value, index, array), thisArg opcional.',
    objectives: [
      'Explicar el contrato de Array.filter con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'filter recibe predicate(value, index, array), thisArg opcional. Retorna un array nuevo con los elementos que cumplen el predicado.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) + coste del predicado. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Seleccionar un subconjunto sin modificar la colección. No mutar elementos dentro del predicado; las referencias se comparten.',
    ],
    concepts: ['Array.filter'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const positive = [-1, 0, 3].filter((n) => n > 0);\nconst visible = users.filter(\n  (user) => user.active && user.role === 'admin',\n);",
        explanation:
          'filter recibe predicate(value, index, array), thisArg opcional. Retorna un array nuevo con los elementos que cumplen el predicado. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) + coste del predicado. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Seleccionar un subconjunto sin modificar la colección. No mutar elementos dentro del predicado; las referencias se comparten.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No mutar elementos dentro del predicado; las referencias se comparten.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No mutar elementos dentro del predicado; las referencias se comparten',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'filter returns un array nuevo con los elementos que cumplen el predicado. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del predicado.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.filter and apply it in a production frontend?',
    shortAnswer: 'filter returns un array nuevo con los elementos que cumplen el predicado.',
    seniorAnswer:
      'filter returns un array nuevo con los elementos que cumplen el predicado. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del predicado. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.filter sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.filter?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'filter returns un array nuevo con los elementos que cumplen el predicado.',
        ],
        answer: 3,
        explanation:
          'filter returns un array nuevo con los elementos que cumplen el predicado. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del predicado. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-reduce',
    title: 'Array.reduce',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'reduce recibe reducer(accumulator, value, index, array), initialValue recomendado.',
    objectives: [
      'Explicar el contrato de Array.reduce con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'reduce recibe reducer(accumulator, value, index, array), initialValue recomendado. Retorna el acumulador final de cualquier tipo.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n); puede degradarse a O(n²) si se copia un acumulador creciente en cada paso. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Agregar, agrupar o construir un resultado único. Sin initialValue falla en un array vacío; evita spread repetido sobre acumuladores grandes.',
    ],
    concepts: ['Array.reduce'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const total = [2, 3, 5].reduce((sum, n) => sum + n, 0);\nconst groups = users.reduce((out, user) => {\n  (out[user.role] ??= []).push(user);\n  return out;\n}, {});',
        explanation:
          'reduce recibe reducer(accumulator, value, index, array), initialValue recomendado. Retorna el acumulador final de cualquier tipo. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n); puede degradarse a O(n²) si se copia un acumulador creciente en cada paso. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Agregar, agrupar o construir un resultado único. Sin initialValue falla en un array vacío; evita spread repetido sobre acumuladores grandes.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Sin initialValue falla en un array vacío; evita spread repetido sobre acumuladores grandes.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Sin initialValue falla en un array vacío; evita spread repetido sobre acumuladores grandes',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'reduce returns el acumulador final de cualquier tipo. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n); puede degradarse a O(n²) si se copia un acumulador creciente en cada paso.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.reduce and apply it in a production frontend?',
    shortAnswer: 'reduce returns el acumulador final de cualquier tipo.',
    seniorAnswer:
      'reduce returns el acumulador final de cualquier tipo. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n); puede degradarse a O(n²) si se copia un acumulador creciente en cada paso. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.reduce sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.reduce?',
        options: [
          'reduce returns el acumulador final de cualquier tipo.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'reduce returns el acumulador final de cualquier tipo. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n); puede degradarse a O(n²) si se copia un acumulador creciente en cada paso. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-find',
    title: 'Array.find',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'find recibe predicate(value, index, array), thisArg opcional.',
    objectives: [
      'Explicar el contrato de Array.find con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'find recibe predicate(value, index, array), thisArg opcional. Retorna primer elemento encontrado o undefined.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; termina al encontrar coincidencia. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Buscar una entidad cuando solo interesa el primer match. Distinguir un elemento undefined de no encontrar coincidencia si tu dominio admite undefined.',
    ],
    concepts: ['Array.find'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const first = [1, 4, 7].find((n) => n > 3);\nconst selected = users.find((user) => user.id === selectedId);',
        explanation:
          'find recibe predicate(value, index, array), thisArg opcional. Retorna primer elemento encontrado o undefined. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; termina al encontrar coincidencia. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Buscar una entidad cuando solo interesa el primer match. Distinguir un elemento undefined de no encontrar coincidencia si tu dominio admite undefined.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Distinguir un elemento undefined de no encontrar coincidencia si tu dominio admite undefined.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Distinguir un elemento undefined de no encontrar coincidencia si tu dominio admite undefined',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'find returns primer elemento encontrado o undefined. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina al encontrar coincidencia.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.find and apply it in a production frontend?',
    shortAnswer: 'find returns primer elemento encontrado o undefined.',
    seniorAnswer:
      'find returns primer elemento encontrado o undefined. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina al encontrar coincidencia. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.find sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.find?',
        options: [
          'It automatically validates every external value at runtime.',
          'find returns primer elemento encontrado o undefined.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'find returns primer elemento encontrado o undefined. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina al encontrar coincidencia. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-findindex',
    title: 'Array.findIndex',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'findIndex recibe predicate(value, index, array), thisArg opcional.',
    objectives: [
      'Explicar el contrato de Array.findIndex con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'findIndex recibe predicate(value, index, array), thisArg opcional. Retorna primer índice encontrado o -1.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; termina al encontrar coincidencia. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Localizar una posición para una actualización o inserción. Comprobar -1 antes de usar splice, porque -1 apunta al final.',
    ],
    concepts: ['Array.findIndex'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const index = [3, 8, 9].findIndex((n) => n === 8);\nconst next = users.findIndex((user) => user.id === targetId);',
        explanation:
          'findIndex recibe predicate(value, index, array), thisArg opcional. Retorna primer índice encontrado o -1. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; termina al encontrar coincidencia. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Localizar una posición para una actualización o inserción. Comprobar -1 antes de usar splice, porque -1 apunta al final.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Comprobar -1 antes de usar splice, porque -1 apunta al final.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Comprobar -1 antes de usar splice, porque -1 apunta al final',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'findIndex returns primer índice encontrado o -1. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina al encontrar coincidencia.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Array.findIndex and apply it in a production frontend?',
    shortAnswer: 'findIndex returns primer índice encontrado o -1.',
    seniorAnswer:
      'findIndex returns primer índice encontrado o -1. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina al encontrar coincidencia. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.findIndex sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.findIndex?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'findIndex returns primer índice encontrado o -1.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'findIndex returns primer índice encontrado o -1. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina al encontrar coincidencia. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-some',
    title: 'Array.some',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'some recibe predicate(value, index, array), thisArg opcional.',
    objectives: [
      'Explicar el contrato de Array.some con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'some recibe predicate(value, index, array), thisArg opcional. Retorna boolean: existe al menos una coincidencia.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; puede terminar temprano. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Preguntar por existencia o validación parcial. Evitar filter(...).length para una consulta que puede terminar antes.',
    ],
    concepts: ['Array.some'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const hasError = results.some((result) => result.error);\nconsole.log([].some(Boolean)); // false',
        explanation:
          'some recibe predicate(value, index, array), thisArg opcional. Retorna boolean: existe al menos una coincidencia. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; puede terminar temprano. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Preguntar por existencia o validación parcial. Evitar filter(...).length para una consulta que puede terminar antes.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Evitar filter(...).length para una consulta que puede terminar antes.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Evitar filter(...).length para una consulta que puede terminar antes',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'some returns boolean: existe al menos una coincidencia. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; puede terminar temprano.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.some and apply it in a production frontend?',
    shortAnswer: 'some returns boolean: existe al menos una coincidencia.',
    seniorAnswer:
      'some returns boolean: existe al menos una coincidencia. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; puede terminar temprano. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.some sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.some?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'some returns boolean: existe al menos una coincidencia.',
        ],
        answer: 3,
        explanation:
          'some returns boolean: existe al menos una coincidencia. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; puede terminar temprano. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-every',
    title: 'Array.every',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'every recibe predicate(value, index, array), thisArg opcional.',
    objectives: [
      'Explicar el contrato de Array.every con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'every recibe predicate(value, index, array), thisArg opcional. Retorna boolean: todos los elementos visitados cumplen.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; termina en el primer false. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Validar todas las entradas o comprobar invariantes. Un array vacío devuelve true; comprueba longitud si necesitas al menos un elemento.',
    ],
    concepts: ['Array.every'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const allValid = fields.every((field) => field.valid);\nconsole.log([].every(Boolean)); // true',
        explanation:
          'every recibe predicate(value, index, array), thisArg opcional. Retorna boolean: todos los elementos visitados cumplen. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso; termina en el primer false. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Validar todas las entradas o comprobar invariantes. Un array vacío devuelve true; comprueba longitud si necesitas al menos un elemento.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un array vacío devuelve true; comprueba longitud si necesitas al menos un elemento.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Un array vacío devuelve true; comprueba longitud si necesitas al menos un elemento',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'every returns boolean: todos los elementos visitados cumplen. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina en el primer false.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.every and apply it in a production frontend?',
    shortAnswer: 'every returns boolean: todos los elementos visitados cumplen.',
    seniorAnswer:
      'every returns boolean: todos los elementos visitados cumplen. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina en el primer false. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.every sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.every?',
        options: [
          'every returns boolean: todos los elementos visitados cumplen.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'every returns boolean: todos los elementos visitados cumplen. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso; termina en el primer false. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-includes',
    title: 'Array.includes',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'includes recibe searchElement, fromIndex opcional.',
    objectives: [
      'Explicar el contrato de Array.includes con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'includes recibe searchElement, fromIndex opcional. Retorna boolean de pertenencia; usa samevaluezero.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Pertenencia simple en listas pequeñas. Para muchas búsquedas repetidas en una colección grande, construir un Set puede amortizar el coste.',
    ],
    concepts: ['Array.includes'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "console.log([1, NaN].includes(NaN)); // true\nconst allowed = ['admin', 'editor'].includes(role);",
        explanation:
          'includes recibe searchElement, fromIndex opcional. Retorna boolean de pertenencia; usa samevaluezero. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) peor caso. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Pertenencia simple en listas pequeñas. Para muchas búsquedas repetidas en una colección grande, construir un Set puede amortizar el coste.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para muchas búsquedas repetidas en una colección grande, construir un Set puede amortizar el coste.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Para muchas búsquedas repetidas en una colección grande, construir un Set puede amortizar el coste',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'includes returns boolean de pertenencia; usa samevaluezero. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Array.includes and apply it in a production frontend?',
    shortAnswer: 'includes returns boolean de pertenencia; usa samevaluezero.',
    seniorAnswer:
      'includes returns boolean de pertenencia; usa samevaluezero. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.includes sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.includes?',
        options: [
          'It automatically validates every external value at runtime.',
          'includes returns boolean de pertenencia; usa samevaluezero.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'includes returns boolean de pertenencia; usa samevaluezero. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) peor caso. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-sort',
    title: 'Array.sort',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'sort recibe compareFn(a, b) opcional.',
    objectives: [
      'Explicar el contrato de Array.sort con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'sort recibe compareFn(a, b) opcional. Retorna el mismo array, ordenado in place.',
      'Sí modifica el array original. Su complejidad aproximada es Dependiente del motor; típicamente O(n log n). El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Ordenar con un comparador consistente; usar toSorted o copiar para preservar estado. Sin comparador los números se comparan como strings; el comparador no debe devolver un boolean.',
    ],
    concepts: ['Array.sort'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const sorted = [...scores].sort((a, b) => a - b);\nconst byName = users.toSorted((a, b) => a.name.localeCompare(b.name));',
        explanation:
          'sort recibe compareFn(a, b) opcional. Retorna el mismo array, ordenado in place. Sí modifica el array original. Su complejidad aproximada es Dependiente del motor; típicamente O(n log n). El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Ordenar con un comparador consistente; usar toSorted o copiar para preservar estado. Sin comparador los números se comparan como strings; el comparador no debe devolver un boolean.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Sin comparador los números se comparan como strings; el comparador no debe devolver un boolean.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Sin comparador los números se comparan como strings; el comparador no debe devolver un boolean',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'sort returns el mismo array, ordenado in place. I check mutation, empty inputs and callback cost before choosing it; its complexity is Dependiente del motor; típicamente O(n log n).',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.sort and apply it in a production frontend?',
    shortAnswer: 'sort returns el mismo array, ordenado in place.',
    seniorAnswer:
      'sort returns el mismo array, ordenado in place. I check mutation, empty inputs and callback cost before choosing it; its complexity is Dependiente del motor; típicamente O(n log n). I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.sort sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.sort?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'sort returns el mismo array, ordenado in place.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'sort returns el mismo array, ordenado in place. I check mutation, empty inputs and callback cost before choosing it; its complexity is Dependiente del motor; típicamente O(n log n). I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-slice',
    title: 'Array.slice',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'slice recibe start opcional, end exclusivo opcional.',
    objectives: [
      'Explicar el contrato de Array.slice con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'slice recibe start opcional, end exclusivo opcional. Retorna copia superficial de un rango.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(k), donde k es el número de elementos copiados. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Paginación local, rangos y copias superficiales. end no está incluido; los objetos del resultado siguen siendo los mismos.',
    ],
    concepts: ['Array.slice'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const page = items.slice(offset, offset + size);\nconst lastTwo = [1, 2, 3].slice(-2);',
        explanation:
          'slice recibe start opcional, end exclusivo opcional. Retorna copia superficial de un rango. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(k), donde k es el número de elementos copiados. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Paginación local, rangos y copias superficiales. end no está incluido; los objetos del resultado siguen siendo los mismos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: end no está incluido; los objetos del resultado siguen siendo los mismos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'end no está incluido; los objetos del resultado siguen siendo los mismos',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'slice returns copia superficial de un rango. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(k), donde k es el número de elementos copiados.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.slice and apply it in a production frontend?',
    shortAnswer: 'slice returns copia superficial de un rango.',
    seniorAnswer:
      'slice returns copia superficial de un rango. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(k), donde k es el número de elementos copiados. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.slice sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.slice?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'slice returns copia superficial de un rango.',
        ],
        answer: 3,
        explanation:
          'slice returns copia superficial de un rango. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(k), donde k es el número de elementos copiados. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-splice',
    title: 'Array.splice',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'splice recibe start, deleteCount, ...items.',
    objectives: [
      'Explicar el contrato de Array.splice con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'splice recibe start, deleteCount, ...items. Retorna un array con los elementos eliminados.',
      'Sí modifica el array original. Su complejidad aproximada es O(n) por desplazamientos y cantidad de inserciones. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Insertar, borrar o reemplazar en una estructura mutable local. No usar el retorno como si fuera el array actualizado; usar toSpliced si la identidad debe cambiar.',
    ],
    concepts: ['Array.splice'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const values = [1, 2, 3];\nconst removed = values.splice(1, 1, 8, 9);\nconst immutable = [1, 2, 3].toSpliced(1, 1, 8);',
        explanation:
          'splice recibe start, deleteCount, ...items. Retorna un array con los elementos eliminados. Sí modifica el array original. Su complejidad aproximada es O(n) por desplazamientos y cantidad de inserciones. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Insertar, borrar o reemplazar en una estructura mutable local. No usar el retorno como si fuera el array actualizado; usar toSpliced si la identidad debe cambiar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No usar el retorno como si fuera el array actualizado; usar toSpliced si la identidad debe cambiar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No usar el retorno como si fuera el array actualizado; usar toSpliced si la identidad debe cambiar',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'splice returns un array con los elementos eliminados. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) por desplazamientos y cantidad de inserciones.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.splice and apply it in a production frontend?',
    shortAnswer: 'splice returns un array con los elementos eliminados.',
    seniorAnswer:
      'splice returns un array con los elementos eliminados. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) por desplazamientos y cantidad de inserciones. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.splice sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.splice?',
        options: [
          'splice returns un array con los elementos eliminados.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'splice returns un array con los elementos eliminados. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) por desplazamientos y cantidad de inserciones. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-flat',
    title: 'Array.flat',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'flat recibe depth opcional, por defecto 1.',
    objectives: [
      'Explicar el contrato de Array.flat con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'flat recibe depth opcional, por defecto 1. Retorna array nuevo con niveles aplanados.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(N) sobre los elementos visitados. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Aplanar estructuras de arrays con profundidad conocida. No aplana propiedades de objetos; profundidad infinita no resuelve ciclos.',
    ],
    concepts: ['Array.flat'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const once = [1, [2, [3]]].flat();\nconst deep = [1, [2, [3]]].flat(Infinity);',
        explanation:
          'flat recibe depth opcional, por defecto 1. Retorna array nuevo con niveles aplanados. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(N) sobre los elementos visitados. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Aplanar estructuras de arrays con profundidad conocida. No aplana propiedades de objetos; profundidad infinita no resuelve ciclos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No aplana propiedades de objetos; profundidad infinita no resuelve ciclos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No aplana propiedades de objetos; profundidad infinita no resuelve ciclos',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'flat returns array nuevo con niveles aplanados. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(N) sobre los elementos visitados.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.flat and apply it in a production frontend?',
    shortAnswer: 'flat returns array nuevo con niveles aplanados.',
    seniorAnswer:
      'flat returns array nuevo con niveles aplanados. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(N) sobre los elementos visitados. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.flat sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.flat?',
        options: [
          'It automatically validates every external value at runtime.',
          'flat returns array nuevo con niveles aplanados.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'flat returns array nuevo con niveles aplanados. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(N) sobre los elementos visitados. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-flatmap',
    title: 'Array.flatMap',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'flatMap recibe callback(value, index, array), thisArg opcional.',
    objectives: [
      'Explicar el contrato de Array.flatMap con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'flatMap recibe callback(value, index, array), thisArg opcional. Retorna array nuevo después de map y aplanado de un nivel.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n + m), donde m es el tamaño de salida. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Expandir cero, uno o varios resultados por entrada. Solo aplana un nivel; no sustituye un flat profundo.',
    ],
    concepts: ['Array.flatMap'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const words = ['hello world', 'senior frontend'].flatMap((text) =>\n  text.split(' '),\n);\nconst activeItems = users.flatMap((user) =>\n  user.active ? [user.id] : [],\n);",
        explanation:
          'flatMap recibe callback(value, index, array), thisArg opcional. Retorna array nuevo después de map y aplanado de un nivel. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n + m), donde m es el tamaño de salida. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Expandir cero, uno o varios resultados por entrada. Solo aplana un nivel; no sustituye un flat profundo.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Solo aplana un nivel; no sustituye un flat profundo.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Solo aplana un nivel; no sustituye un flat profundo',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'flatMap returns array nuevo después de map y aplanado de un nivel. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n + m), donde m es el tamaño de salida.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.flatMap and apply it in a production frontend?',
    shortAnswer: 'flatMap returns array nuevo después de map y aplanado de un nivel.',
    seniorAnswer:
      'flatMap returns array nuevo después de map y aplanado de un nivel. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n + m), donde m es el tamaño de salida. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.flatMap sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.flatMap?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'flatMap returns array nuevo después de map y aplanado de un nivel.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'flatMap returns array nuevo después de map y aplanado de un nivel. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n + m), donde m es el tamaño de salida. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-from',
    title: 'Array.from',
    category: 'javascript',
    moduleId: 'js-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'Array.from recibe iterable o arrayLike, mapFn opcional, thisArg opcional.',
    objectives: [
      'Explicar el contrato de Array.from con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Array.from recibe iterable o arrayLike, mapFn opcional, thisArg opcional. Retorna array nuevo desde la fuente.',
      'No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) + coste del mapper. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Normalizar iterables, NodeLists, Sets o generar secuencias. No modificar el DOM directamente en el mapper; una longitud grande requiere memoria proporcional.',
    ],
    concepts: ['Array.from'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const range = Array.from({ length: 5 }, (_, i) => i);\nconst ids = Array.from(new Set([1, 1, 2]));',
        explanation:
          'Array.from recibe iterable o arrayLike, mapFn opcional, thisArg opcional. Retorna array nuevo desde la fuente. No modifica el array original, aunque los objetos de entrada pueden seguir compartidos. Su complejidad aproximada es O(n) + coste del mapper. El callback añade su propio coste: un loop anidado dentro de una operación lineal cambia el análisis. Normalizar iterables, NodeLists, Sets o generar secuencias. No modificar el DOM directamente en el mapper; una longitud grande requiere memoria proporcional.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No modificar el DOM directamente en el mapper; una longitud grande requiere memoria proporcional.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No modificar el DOM directamente en el mapper; una longitud grande requiere memoria proporcional',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Array.from returns array nuevo desde la fuente. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del mapper.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Array.from and apply it in a production frontend?',
    shortAnswer: 'Array.from returns array nuevo desde la fuente.',
    seniorAnswer:
      'Array.from returns array nuevo desde la fuente. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del mapper. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array.from sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array.from?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Array.from returns array nuevo desde la fuente.',
        ],
        answer: 3,
        explanation:
          'Array.from returns array nuevo desde la fuente. I check mutation, empty inputs and callback cost before choosing it; its complexity is O(n) + coste del mapper. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'array-mutation-vs-immutability',
    title: 'Array mutation vs immutability',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'La identidad de una colección es parte del contrato cuando un consumidor usa igualdad por referencia.',
    objectives: [
      'Explicar el contrato de Array mutation vs immutability con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'La identidad de una colección es parte del contrato cuando un consumidor usa igualdad por referencia. Actualizar con map, filter o spread facilita invalidar selectors y change detection, pero no implica clonar todos los objetos.',
      'Prefiere compartir referencias no cambiadas y copiar la ruta editada; evita deep clone como solución general de estado.',
    ],
    concepts: ['Array mutation vs immutability'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const updated = users.map((u) =>\n  u.id === id ? { ...u, active: true } : u,\n);\nconst removed = users.filter((u) => u.id !== id);',
        explanation:
          'La identidad de una colección es parte del contrato cuando un consumidor usa igualdad por referencia. Actualizar con map, filter o spread facilita invalidar selectors y change detection, pero no implica clonar todos los objetos. Prefiere compartir referencias no cambiadas y copiar la ruta editada; evita deep clone como solución general de estado.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Prefiere compartir referencias no cambiadas y copiar la ruta editada; evita deep clone como solución general de estado.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Hacer push sobre un array dentro de una signal y esperar que todos los consumers detecten otra referencia.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Immutability makes identity-based updates predictable. Structural sharing preserves unchanged references and avoids the cost of cloning the entire state graph.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Array mutation vs immutability and apply it in a production frontend?',
    shortAnswer: 'Immutability makes identity-based updates predictable.',
    seniorAnswer:
      'Immutability makes identity-based updates predictable. Structural sharing preserves unchanged references and avoids the cost of cloning the entire state graph. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Array mutation vs immutability sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Array mutation vs immutability?',
        options: [
          'Immutability makes identity-based updates predictable.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Immutability makes identity-based updates predictable. Structural sharing preserves unchanged references and avoids the cost of cloning the entire state graph. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'closures',
    title: 'Closures',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Una closure combina una función con el entorno léxico que mantiene accesible.',
    objectives: [
      'Explicar el contrato de Closures con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una closure combina una función con el entorno léxico que mantiene accesible. Es útil para encapsular estado, crear factories, memoizar y escribir callbacks; captura bindings, no una foto inmutable de sus valores.',
      'Una closure puede retener memoria mientras exista una referencia a la función, así que limpia listeners y caches cuando dejan de ser necesarios.',
    ],
    concepts: ['Closures'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'function counter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = counter();\nconsole.log(next(), next()); // 1, 2',
        explanation:
          'Una closure combina una función con el entorno léxico que mantiene accesible. Es útil para encapsular estado, crear factories, memoizar y escribir callbacks; captura bindings, no una foto inmutable de sus valores. Una closure puede retener memoria mientras exista una referencia a la función, así que limpia listeners y caches cuando dejan de ser necesarios.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Una closure puede retener memoria mientras exista una referencia a la función, así que limpia listeners y caches cuando dejan de ser necesarios.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Capturar datos grandes en un listener permanente y olvidar eliminarlo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'A closure keeps access to lexical bindings after the outer function returns. It is useful for encapsulation and factories, but retained callbacks can also retain memory.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Closures and apply it in a production frontend?',
    shortAnswer: 'A closure keeps access to lexical bindings after the outer function returns.',
    seniorAnswer:
      'A closure keeps access to lexical bindings after the outer function returns. It is useful for encapsulation and factories, but retained callbacks can also retain memory. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Closures sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Closures?',
        options: [
          'It automatically validates every external value at runtime.',
          'A closure keeps access to lexical bindings after the outer function returns.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'A closure keeps access to lexical bindings after the outer function returns. It is useful for encapsulation and factories, but retained callbacks can also retain memory. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'execution-context-and-call-stack',
    title: 'Execution context and call stack',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Cada llamada síncrona crea un execution context que se apila sobre el anterior.',
    objectives: [
      'Explicar el contrato de Execution context and call stack con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Cada llamada síncrona crea un execution context que se apila sobre el anterior. El stack se vacía antes de que se procesen callbacks asíncronos; una función larga bloquea pintura e interacción aunque use datos obtenidos de forma async.',
      'Para trabajo pesado, divide tareas o usa un Worker, porque añadir async a una función no hace paralelo su trabajo CPU.',
    ],
    concepts: ['Execution context', 'call stack'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "function first() {\n  second();\n}\nfunction second() {\n  console.log('stack');\n}\nfirst();\nconsole.log('after');",
        explanation:
          'Cada llamada síncrona crea un execution context que se apila sobre el anterior. El stack se vacía antes de que se procesen callbacks asíncronos; una función larga bloquea pintura e interacción aunque use datos obtenidos de forma async. Para trabajo pesado, divide tareas o usa un Worker, porque añadir async a una función no hace paralelo su trabajo CPU.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para trabajo pesado, divide tareas o usa un Worker, porque añadir async a una función no hace paralelo su trabajo CPU.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Creer que async function evita bloquear el hilo principal durante un loop CPU.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'The call stack executes synchronous work. Async syntax does not move CPU work to another thread; long tasks still block rendering unless I yield or use a Worker.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Execution context and call stack and apply it in a production frontend?',
    shortAnswer: 'The call stack executes synchronous work.',
    seniorAnswer:
      'The call stack executes synchronous work. Async syntax does not move CPU work to another thread; long tasks still block rendering unless I yield or use a Worker. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Execution context and call stack sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Execution context and call stack?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'The call stack executes synchronous work.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'The call stack executes synchronous work. Async syntax does not move CPU work to another thread; long tasks still block rendering unless I yield or use a Worker. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'event-loop-microtasks-and-tasks',
    title: 'Event loop, microtasks and tasks',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una task ejecuta su JavaScript y después se drena la cola de microtasks antes de que pueda empezar la siguiente task.',
    objectives: [
      'Explicar el contrato de Event loop, microtasks and tasks con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una task ejecuta su JavaScript y después se drena la cola de microtasks antes de que pueda empezar la siguiente task. Promises y queueMicrotask suelen usar microtasks; setTimeout registra una task futura y su delay es un mínimo, no una hora exacta.',
      'El navegador también necesita oportunidades de render: microtasks que se reencolan sin límite pueden impedirlas.',
    ],
    concepts: ['Event loop, microtasks', 'tasks'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "console.log('A');\nsetTimeout(() => console.log('D'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('B'); // A, B, C, D",
        explanation:
          'Una task ejecuta su JavaScript y después se drena la cola de microtasks antes de que pueda empezar la siguiente task. Promises y queueMicrotask suelen usar microtasks; setTimeout registra una task futura y su delay es un mínimo, no una hora exacta. El navegador también necesita oportunidades de render: microtasks que se reencolan sin límite pueden impedirlas.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: El navegador también necesita oportunidades de render: microtasks que se reencolan sin límite pueden impedirlas.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Describir setTimeout(..., 0) como ejecución inmediata o asumir que una microtask nueva espera a otra task.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'After synchronous work, microtasks are drained before the next task. A zero-delay timer is not immediate, and an unbounded microtask chain can starve rendering.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Event loop, microtasks and tasks and apply it in a production frontend?',
    shortAnswer: 'After synchronous work, microtasks are drained before the next task.',
    seniorAnswer:
      'After synchronous work, microtasks are drained before the next task. A zero-delay timer is not immediate, and an unbounded microtask chain can starve rendering. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Event loop, microtasks and tasks sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Event loop, microtasks and tasks?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'After synchronous work, microtasks are drained before the next task.',
        ],
        answer: 3,
        explanation:
          'After synchronous work, microtasks are drained before the next task. A zero-delay timer is not immediate, and an unbounded microtask chain can starve rendering. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'promises-and-async-await',
    title: 'Promises and async/await',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Una Promise representa un resultado futuro que se resuelve una sola vez.',
    objectives: [
      'Explicar el contrato de Promises and async/await con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una Promise representa un resultado futuro que se resuelve una sola vez. await suspende la continuación de la función async, no todo el hilo, y una función async siempre retorna una Promise.',
      'Maneja errores con try/catch al hacer await, usa finally para cleanup y decide explícitamente si las operaciones dependen entre sí o pueden ejecutarse en paralelo.',
    ],
    concepts: ['Promises', 'async/await'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "async function load() {\n  try {\n    return await fetch('/api/items').then((r) => r.json());\n  } finally {\n    console.log('cleanup');\n  }\n}",
        explanation:
          'Una Promise representa un resultado futuro que se resuelve una sola vez. await suspende la continuación de la función async, no todo el hilo, y una función async siempre retorna una Promise. Maneja errores con try/catch al hacer await, usa finally para cleanup y decide explícitamente si las operaciones dependen entre sí o pueden ejecutarse en paralelo.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Maneja errores con try/catch al hacer await, usa finally para cleanup y decide explícitamente si las operaciones dependen entre sí o pueden ejecutarse en paralelo.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Olvidar return o await en un callback y crear una Promise rechazada sin consumidor.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Async/await makes promise sequencing readable. I distinguish dependent operations from independent work and use finally for cleanup regardless of success or failure.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Promises and async/await and apply it in a production frontend?',
    shortAnswer: 'Async/await makes promise sequencing readable.',
    seniorAnswer:
      'Async/await makes promise sequencing readable. I distinguish dependent operations from independent work and use finally for cleanup regardless of success or failure. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Promises and async/await sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Promises and async/await?',
        options: [
          'Async/await makes promise sequencing readable.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Async/await makes promise sequencing readable. I distinguish dependent operations from independent work and use finally for cleanup regardless of success or failure. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'promise-all',
    title: 'Promise.all',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Promise.all mantiene el orden de entrada y rechaza cuando una entrada rechaza.',
    objectives: [
      'Explicar el contrato de Promise.all con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Promise.all mantiene el orden de entrada y rechaza cuando una entrada rechaza. Ese rechazo no cancela las otras operaciones.',
      'Úsalo para resultados que forman una unidad lógica y maneja una lista vacía, que se resuelve con un array vacío. Si quieres conocer cada resultado individual aunque falle alguno, el contrato corresponde a allSettled.',
    ],
    concepts: ['Promise.all'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const [profile, permissions] = await Promise.all([\n  loadProfile(),\n  loadPermissions(),\n]);',
        explanation:
          'Promise.all mantiene el orden de entrada y rechaza cuando una entrada rechaza. Ese rechazo no cancela las otras operaciones. Úsalo para resultados que forman una unidad lógica y maneja una lista vacía, que se resuelve con un array vacío. Si quieres conocer cada resultado individual aunque falle alguno, el contrato corresponde a allSettled.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Si quieres conocer cada resultado individual aunque falle alguno, el contrato corresponde a allSettled.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Asumir que fail-fast cancela fetches ya iniciados.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Promise.all preserves input order and rejects on the first rejection. It does not cancel remaining operations; I use it when all results are required together.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Promise.all and apply it in a production frontend?',
    shortAnswer: 'Promise.all preserves input order and rejects on the first rejection.',
    seniorAnswer:
      'Promise.all preserves input order and rejects on the first rejection. It does not cancel remaining operations; I use it when all results are required together. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Promise.all sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Promise.all?',
        options: [
          'It automatically validates every external value at runtime.',
          'Promise.all preserves input order and rejects on the first rejection.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Promise.all preserves input order and rejects on the first rejection. It does not cancel remaining operations; I use it when all results are required together. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'promise-allsettled',
    title: 'Promise.allSettled',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'allSettled espera a que todas las entradas terminen y devuelve objetos fulfilled o rejected por posición.',
    objectives: [
      'Explicar el contrato de Promise.allSettled con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'allSettled espera a que todas las entradas terminen y devuelve objetos fulfilled o rejected por posición. Sirve para procesos parciales, batch work y pantallas con recursos independientes.',
      'El caller debe decidir cómo presentar fallos; que la Promise global se resuelva no significa que todo el trabajo haya salido bien.',
    ],
    concepts: ['Promise.allSettled'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const outcomes = await Promise.allSettled([loadA(), loadB()]);\nconst errors = outcomes.filter((x) => x.status === 'rejected');",
        explanation:
          'allSettled espera a que todas las entradas terminen y devuelve objetos fulfilled o rejected por posición. Sirve para procesos parciales, batch work y pantallas con recursos independientes. El caller debe decidir cómo presentar fallos; que la Promise global se resuelva no significa que todo el trabajo haya salido bien.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: El caller debe decidir cómo presentar fallos; que la Promise global se resuelva no significa que todo el trabajo haya salido bien.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Marcar el batch como exitoso solo porque await allSettled no lanzó un error.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'allSettled gives a complete outcome for each input. I explicitly inspect statuses and define partial-success behavior instead of treating completion as total success.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Promise.allSettled and apply it in a production frontend?',
    shortAnswer: 'allSettled gives a complete outcome for each input.',
    seniorAnswer:
      'allSettled gives a complete outcome for each input. I explicitly inspect statuses and define partial-success behavior instead of treating completion as total success. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Promise.allSettled sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Promise.allSettled?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'allSettled gives a complete outcome for each input.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'allSettled gives a complete outcome for each input. I explicitly inspect statuses and define partial-success behavior instead of treating completion as total success. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'promise-race-and-promise-any',
    title: 'Promise.race and Promise.any',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'race adopta el primer resultado settled, sea success o failure; any espera el primer success y solo rechaza si todos fallan, con AggregateError.',
    objectives: [
      'Explicar el contrato de Promise.race and Promise.any con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'race adopta el primer resultado settled, sea success o failure; any espera el primer success y solo rechaza si todos fallan, con AggregateError. Una lista vacía deja race pendiente, pero any rechaza.',
      'Ambos necesitan cancelación externa si las tareas perdedoras consumen recursos: elegir un ganador no aborta el resto.',
    ],
    concepts: ['Promise.race', 'Promise.any'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const firstResult = await Promise.race([request(), timeout()]);\nconst firstSuccess = await Promise.any([replicaA(), replicaB()]);',
        explanation:
          'race adopta el primer resultado settled, sea success o failure; any espera el primer success y solo rechaza si todos fallan, con AggregateError. Una lista vacía deja race pendiente, pero any rechaza. Ambos necesitan cancelación externa si las tareas perdedoras consumen recursos: elegir un ganador no aborta el resto.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Ambos necesitan cancelación externa si las tareas perdedoras consumen recursos: elegir un ganador no aborta el resto.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar race para buscar el primer success o ignorar el coste de las tareas perdedoras.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'race picks the first settled outcome; any picks the first fulfillment. Neither cancels other tasks, so cancellation and cleanup remain separate concerns.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Promise.race and Promise.any and apply it in a production frontend?',
    shortAnswer: 'race picks the first settled outcome; any picks the first fulfillment.',
    seniorAnswer:
      'race picks the first settled outcome; any picks the first fulfillment. Neither cancels other tasks, so cancellation and cleanup remain separate concerns. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Promise.race and Promise.any sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Promise.race and Promise.any?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'race picks the first settled outcome; any picks the first fulfillment.',
        ],
        answer: 3,
        explanation:
          'race picks the first settled outcome; any picks the first fulfillment. Neither cancels other tasks, so cancellation and cleanup remain separate concerns. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'this-call-apply-and-bind',
    title: 'this, call, apply and bind',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'En una función ordinaria, this depende de cómo se llama: como método, con new, mediante call/apply o con un binding.',
    objectives: [
      'Explicar el contrato de this, call, apply and bind con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'En una función ordinaria, this depende de cómo se llama: como método, con new, mediante call/apply o con un binding. Las arrow functions capturan this léxicamente y no pueden rebindearlo con call.',
      'bind crea una nueva función y también permite preconfigurar argumentos, pero cambiar la identidad del callback afecta la eliminación de listeners.',
    ],
    concepts: ['this, call, apply', 'bind'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const user = {\n  name: 'Ana',\n  read() {\n    return this.name;\n  },\n};\nconst read = user.read.bind(user);\nconsole.log(read()); // Ana",
        explanation:
          'En una función ordinaria, this depende de cómo se llama: como método, con new, mediante call/apply o con un binding. Las arrow functions capturan this léxicamente y no pueden rebindearlo con call. bind crea una nueva función y también permite preconfigurar argumentos, pero cambiar la identidad del callback afecta la eliminación de listeners.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: bind crea una nueva función y también permite preconfigurar argumentos, pero cambiar la identidad del callback afecta la eliminación de listeners.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Separar un método de su objeto y asumir que conserva this; usar bind nuevo al removeEventListener.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Ordinary functions receive this from the call site. Arrow functions capture it lexically; binding a callback once preserves the identity needed for later cleanup.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain this, call, apply and bind and apply it in a production frontend?',
    shortAnswer: 'Ordinary functions receive this from the call site.',
    seniorAnswer:
      'Ordinary functions receive this from the call site. Arrow functions capture it lexically; binding a callback once preserves the identity needed for later cleanup. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de this, call, apply and bind sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes this, call, apply and bind?',
        options: [
          'Ordinary functions receive this from the call site.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Ordinary functions receive this from the call site. Arrow functions capture it lexically; binding a callback once preserves the identity needed for later cleanup. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'prototypal-inheritance',
    title: 'Prototypal inheritance',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Los objetos delegan búsquedas de propiedades a su prototype cuando no tienen una propiedad propia.',
    objectives: [
      'Explicar el contrato de Prototypal inheritance con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Los objetos delegan búsquedas de propiedades a su prototype cuando no tienen una propiedad propia. class es sintaxis sobre este modelo, con reglas adicionales para constructores y métodos.',
      'Distingue prototype de una función constructora y el prototype de una instancia; evita modificar prototypes globales en una aplicación.',
    ],
    concepts: ['Prototypal inheritance'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "class Person {\n  constructor(name) {\n    this.name = name;\n  }\n}\nclass Developer extends Person {\n  role() {\n    return 'frontend';\n  }\n}\nconst dev = new Developer('Ana');",
        explanation:
          'Los objetos delegan búsquedas de propiedades a su prototype cuando no tienen una propiedad propia. class es sintaxis sobre este modelo, con reglas adicionales para constructores y métodos. Distingue prototype de una función constructora y el prototype de una instancia; evita modificar prototypes globales en una aplicación.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Distingue prototype de una función constructora y el prototype de una instancia; evita modificar prototypes globales en una aplicación.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir __proto__ con Function.prototype o extender Array.prototype para un helper local.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Prototype delegation lets instances share methods. I avoid modifying global prototypes and prefer composition when inheritance would create fragile coupling.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Prototypal inheritance and apply it in a production frontend?',
    shortAnswer: 'Prototype delegation lets instances share methods.',
    seniorAnswer:
      'Prototype delegation lets instances share methods. I avoid modifying global prototypes and prefer composition when inheritance would create fragile coupling. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Prototypal inheritance sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Prototypal inheritance?',
        options: [
          'It automatically validates every external value at runtime.',
          'Prototype delegation lets instances share methods.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Prototype delegation lets instances share methods. I avoid modifying global prototypes and prefer composition when inheritance would create fragile coupling. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'currying-and-partial-application',
    title: 'Currying and partial application',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Currying transforma una función de varios argumentos en una cadena de funciones.',
    objectives: [
      'Explicar el contrato de Currying and partial application con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Currying transforma una función de varios argumentos en una cadena de funciones. Partial application fija algunos argumentos y produce una función para los restantes; son conceptos relacionados, no idénticos.',
      'Úsalos para componer validadores o configuraciones sin convertir interfaces simples en cadenas difíciles de depurar.',
    ],
    concepts: ['Currying', 'partial application'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const add = (a) => (b) => a + b;\nconst addFive = add(5);\nconsole.log(addFive(3)); // 8',
        explanation:
          'Currying transforma una función de varios argumentos en una cadena de funciones. Partial application fija algunos argumentos y produce una función para los restantes; son conceptos relacionados, no idénticos. Úsalos para componer validadores o configuraciones sin convertir interfaces simples en cadenas difíciles de depurar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Úsalos para componer validadores o configuraciones sin convertir interfaces simples en cadenas difíciles de depurar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Llamar currying a cualquier función que devuelve otra función, sin considerar su contrato de argumentos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Currying separates argument application into stages. Partial application pre-fills some arguments; both help composition, but readability should justify the abstraction.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Currying and partial application and apply it in a production frontend?',
    shortAnswer: 'Currying separates argument application into stages.',
    seniorAnswer:
      'Currying separates argument application into stages. Partial application pre-fills some arguments; both help composition, but readability should justify the abstraction. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Currying and partial application sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Currying and partial application?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Currying separates argument application into stages.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Currying separates argument application into stages. Partial application pre-fills some arguments; both help composition, but readability should justify the abstraction. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'memoization',
    title: 'Memoization',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Memoizar guarda resultados de una función determinista para entradas repetidas.',
    objectives: [
      'Explicar el contrato de Memoization con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Memoizar guarda resultados de una función determinista para entradas repetidas. Una clave incorrecta provoca collisions o resultados stale; una cache sin límite retiene memoria indefinidamente.',
      'En un frontend, identifica primero el coste real y define invalidación y tamaño: cachear operaciones baratas puede empeorar el rendimiento.',
    ],
    concepts: ['Memoization'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'function memoize(fn) {\n  const cache = new Map();\n  return (key) => {\n    if (!cache.has(key)) cache.set(key, fn(key));\n    return cache.get(key);\n  };\n}',
        explanation:
          'Memoizar guarda resultados de una función determinista para entradas repetidas. Una clave incorrecta provoca collisions o resultados stale; una cache sin límite retiene memoria indefinidamente. En un frontend, identifica primero el coste real y define invalidación y tamaño: cachear operaciones baratas puede empeorar el rendimiento.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: En un frontend, identifica primero el coste real y define invalidación y tamaño: cachear operaciones baratas puede empeorar el rendimiento.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar if(cache.get(key)) y recalcular resultados válidos como 0 o false.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Memoization trades memory for repeated computation. Correct keys, deterministic inputs, invalidation and bounded cache size matter more than adding a Map to every function.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Memoization and apply it in a production frontend?',
    shortAnswer: 'Memoization trades memory for repeated computation.',
    seniorAnswer:
      'Memoization trades memory for repeated computation. Correct keys, deterministic inputs, invalidation and bounded cache size matter more than adding a Map to every function. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Memoization sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Memoization?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Memoization trades memory for repeated computation.',
        ],
        answer: 3,
        explanation:
          'Memoization trades memory for repeated computation. Correct keys, deterministic inputs, invalidation and bounded cache size matter more than adding a Map to every function. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'debounce',
    title: 'Debounce',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Debounce ejecuta cuando deja de llegar actividad durante un intervalo.',
    objectives: [
      'Explicar el contrato de Debounce con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Debounce ejecuta cuando deja de llegar actividad durante un intervalo. Es apropiado para búsquedas y autosave; especifica si soporta leading, trailing, cancel y flush.',
      'Una búsqueda debounced también necesita manejar respuestas antiguas: limitar llamadas y cancelar efectos stale son problemas distintos.',
    ],
    concepts: ['Debounce'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'function debounce(fn, wait) {\n  let timer;\n  return function (...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), wait);\n  };\n}',
        explanation:
          'Debounce ejecuta cuando deja de llegar actividad durante un intervalo. Es apropiado para búsquedas y autosave; especifica si soporta leading, trailing, cancel y flush. Una búsqueda debounced también necesita manejar respuestas antiguas: limitar llamadas y cancelar efectos stale son problemas distintos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Una búsqueda debounced también necesita manejar respuestas antiguas: limitar llamadas y cancelar efectos stale son problemas distintos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Guardar solo el último argumento pero perder this; olvidar limpiar el timer cuando se destruye la pantalla.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Debounce waits for a quiet period. I define leading and trailing behavior, preserve arguments and context, and separately handle stale asynchronous responses.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Debounce and apply it in a production frontend?',
    shortAnswer: 'Debounce waits for a quiet period.',
    seniorAnswer:
      'Debounce waits for a quiet period. I define leading and trailing behavior, preserve arguments and context, and separately handle stale asynchronous responses. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Debounce sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Debounce?',
        options: [
          'Debounce waits for a quiet period.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Debounce waits for a quiet period. I define leading and trailing behavior, preserve arguments and context, and separately handle stale asynchronous responses. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'throttle',
    title: 'Throttle',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Throttle limita la frecuencia de ejecución aunque la actividad continúe.',
    objectives: [
      'Explicar el contrato de Throttle con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Throttle limita la frecuencia de ejecución aunque la actividad continúe. Para scroll o resize decide leading y trailing y evita perder el último estado si es importante.',
      'Un timer no garantiza un frame exacto; para animación visual suele convenir requestAnimationFrame con un contrato específico de rendering.',
    ],
    concepts: ['Throttle'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'function throttle(fn, wait) {\n  let last = -Infinity;\n  return (...args) => {\n    const now = Date.now();\n    if (now - last >= wait) {\n      last = now;\n      fn(...args);\n    }\n  };\n}',
        explanation:
          'Throttle limita la frecuencia de ejecución aunque la actividad continúe. Para scroll o resize decide leading y trailing y evita perder el último estado si es importante. Un timer no garantiza un frame exacto; para animación visual suele convenir requestAnimationFrame con un contrato específico de rendering.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un timer no garantiza un frame exacto; para animación visual suele convenir requestAnimationFrame con un contrato específico de rendering.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Describir throttle como debounce o bloquear la última actualización sin definir trailing.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Throttle bounds execution frequency during continuous activity. I document leading and trailing semantics and choose frame-based scheduling for visual updates when appropriate.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Throttle and apply it in a production frontend?',
    shortAnswer: 'Throttle bounds execution frequency during continuous activity.',
    seniorAnswer:
      'Throttle bounds execution frequency during continuous activity. I document leading and trailing semantics and choose frame-based scheduling for visual updates when appropriate. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Throttle sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Throttle?',
        options: [
          'It automatically validates every external value at runtime.',
          'Throttle bounds execution frequency during continuous activity.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Throttle bounds execution frequency during continuous activity. I document leading and trailing semantics and choose frame-based scheduling for visual updates when appropriate. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'shallow-copy-and-deep-copy',
    title: 'Shallow copy and deep copy',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una copia superficial mantiene referencias anidadas, mientras una deep copy reconstruye el grafo compatible.',
    objectives: [
      'Explicar el contrato de Shallow copy and deep copy con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una copia superficial mantiene referencias anidadas, mientras una deep copy reconstruye el grafo compatible. structuredClone soporta ciclos y varios tipos nativos, pero no funciones ni todos los objetos del DOM.',
      'JSON stringify/parse pierde undefined, prototypes y tipos como Date; elige una estrategia según el contrato, no como receta universal.',
    ],
    concepts: ['Shallow copy', 'deep copy'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const copy = structuredClone({ date: new Date(), values: [1, 2] });\nconst shallow = { ...copy }; // shallow.values === copy.values',
        explanation:
          'Una copia superficial mantiene referencias anidadas, mientras una deep copy reconstruye el grafo compatible. structuredClone soporta ciclos y varios tipos nativos, pero no funciones ni todos los objetos del DOM. JSON stringify/parse pierde undefined, prototypes y tipos como Date; elige una estrategia según el contrato, no como receta universal.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: JSON stringify/parse pierde undefined, prototypes y tipos como Date; elige una estrategia según el contrato, no como receta universal.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Afirmar que JSON stringify/parse clona cualquier objeto sin cambios de significado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'A clone strategy depends on supported types and identity requirements. structuredClone supports many native values and cycles, while JSON cloning is limited to JSON-compatible data.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Shallow copy and deep copy and apply it in a production frontend?',
    shortAnswer: 'A clone strategy depends on supported types and identity requirements.',
    seniorAnswer:
      'A clone strategy depends on supported types and identity requirements. structuredClone supports many native values and cycles, while JSON cloning is limited to JSON-compatible data. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Shallow copy and deep copy sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Shallow copy and deep copy?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'A clone strategy depends on supported types and identity requirements.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'A clone strategy depends on supported types and identity requirements. structuredClone supports many native values and cycles, while JSON cloning is limited to JSON-compatible data. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'garbage-collection-and-memory-leaks',
    title: 'Garbage collection and memory leaks',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'El collector recupera objetos inalcanzables, no objetos que ya no te interesan pero siguen referenciados.',
    objectives: [
      'Explicar el contrato de Garbage collection and memory leaks con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El collector recupera objetos inalcanzables, no objetos que ya no te interesan pero siguen referenciados. Listeners, timers, closures, caches y subscriptions pueden retener árboles completos.',
      'Usa heap snapshots, compara retención tras navegar varias veces y limpia las conexiones con sistemas externos en el ciclo de vida adecuado.',
    ],
    concepts: ['Garbage collection', 'memory leaks'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const controller = new AbortController();\nwindow.addEventListener('resize', onResize, {\n  signal: controller.signal,\n});\ncontroller.abort(); // remove listener",
        explanation:
          'El collector recupera objetos inalcanzables, no objetos que ya no te interesan pero siguen referenciados. Listeners, timers, closures, caches y subscriptions pueden retener árboles completos. Usa heap snapshots, compara retención tras navegar varias veces y limpia las conexiones con sistemas externos en el ciclo de vida adecuado.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Usa heap snapshots, compara retención tras navegar varias veces y limpia las conexiones con sistemas externos en el ciclo de vida adecuado.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Asumir que salir de una ruta elimina automáticamente timers o listeners registrados globalmente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Garbage collection is about reachability. I look for retained listeners, subscriptions and unbounded caches, then verify cleanup with heap snapshots and repeated navigation.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Garbage collection and memory leaks and apply it in a production frontend?',
    shortAnswer: 'Garbage collection is about reachability.',
    seniorAnswer:
      'Garbage collection is about reachability. I look for retained listeners, subscriptions and unbounded caches, then verify cleanup with heap snapshots and repeated navigation. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Garbage collection and memory leaks sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Garbage collection and memory leaks?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Garbage collection is about reachability.',
        ],
        answer: 3,
        explanation:
          'Garbage collection is about reachability. I look for retained listeners, subscriptions and unbounded caches, then verify cleanup with heap snapshots and repeated navigation. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'weakmap-and-weakset',
    title: 'WeakMap and WeakSet',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Las colecciones weak no mantienen vivas sus claves objeto y no permiten iteración ni tamaño confiable.',
    objectives: [
      'Explicar el contrato de WeakMap and WeakSet con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Las colecciones weak no mantienen vivas sus claves objeto y no permiten iteración ni tamaño confiable. Son útiles para metadata asociada a objetos, bookkeeping de ciclos y caches ligadas al lifetime de una instancia.',
      'No sustituyen Map cuando necesitas enumerar entradas, inspeccionar tamaño o usar claves primitivas.',
    ],
    concepts: ['WeakMap', 'WeakSet'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const metadata = new WeakMap();\nconst element = document.createElement('div');\nmetadata.set(element, { visits: 1 });",
        explanation:
          'Las colecciones weak no mantienen vivas sus claves objeto y no permiten iteración ni tamaño confiable. Son útiles para metadata asociada a objetos, bookkeeping de ciclos y caches ligadas al lifetime de una instancia. No sustituyen Map cuando necesitas enumerar entradas, inspeccionar tamaño o usar claves primitivas.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No sustituyen Map cuando necesitas enumerar entradas, inspeccionar tamaño o usar claves primitivas.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Esperar keys(), size o un orden observable de eliminación en una weak collection.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Weak collections avoid retaining object keys solely because of the collection. They suit per-object metadata, but not iterable caches or primitive-key lookup.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain WeakMap and WeakSet and apply it in a production frontend?',
    shortAnswer: 'Weak collections avoid retaining object keys solely because of the collection.',
    seniorAnswer:
      'Weak collections avoid retaining object keys solely because of the collection. They suit per-object metadata, but not iterable caches or primitive-key lookup. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de WeakMap and WeakSet sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes WeakMap and WeakSet?',
        options: [
          'Weak collections avoid retaining object keys solely because of the collection.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Weak collections avoid retaining object keys solely because of the collection. They suit per-object metadata, but not iterable caches or primitive-key lookup. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'recursion',
    title: 'Recursion',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Una función recursiva necesita un caso base y una medida que avance hacia él.',
    objectives: [
      'Explicar el contrato de Recursion con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una función recursiva necesita un caso base y una medida que avance hacia él. El coste depende del árbol de llamadas, no solo de las líneas de código: Fibonacci ingenuo es exponencial aunque parezca corto.',
      'Analiza también profundidad de stack y considera iteración para entradas grandes o profundas.',
    ],
    concepts: ['Recursion'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}',
        explanation:
          'Una función recursiva necesita un caso base y una medida que avance hacia él. El coste depende del árbol de llamadas, no solo de las líneas de código: Fibonacci ingenuo es exponencial aunque parezca corto. Analiza también profundidad de stack y considera iteración para entradas grandes o profundas.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Analiza también profundidad de stack y considera iteración para entradas grandes o profundas.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir O(n) de tiempo con O(1) de espacio cuando cada llamada queda en el stack.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I define a base case and a decreasing problem size. Recursion consumes stack space, and branching recursion may have exponential time even when the code is short.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion: 'How would you explain Recursion and apply it in a production frontend?',
    shortAnswer: 'I define a base case and a decreasing problem size.',
    seniorAnswer:
      'I define a base case and a decreasing problem size. Recursion consumes stack space, and branching recursion may have exponential time even when the code is short. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Recursion sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Recursion?',
        options: [
          'It automatically validates every external value at runtime.',
          'I define a base case and a decreasing problem size.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I define a base case and a decreasing problem size. Recursion consumes stack space, and branching recursion may have exponential time even when the code is short. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'error-handling-and-cancellation',
    title: 'Error handling and cancellation',
    category: 'javascript',
    moduleId: 'advanced-js',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Un error de dominio, una falla HTTP y una cancelación no siempre deben mostrarse igual.',
    objectives: [
      'Explicar el contrato de Error handling and cancellation con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un error de dominio, una falla HTTP y una cancelación no siempre deben mostrarse igual. fetch no rechaza por un status 404: valida response.ok antes de parsear el payload.',
      'Conserva contexto útil, utiliza AbortController para cancellation y no captures errores solo para devolver un valor que parece éxito.',
    ],
    concepts: ['Error handling', 'cancellation'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const controller = new AbortController();\nconst response = await fetch('/api/items', {\n  signal: controller.signal,\n});\nif (!response.ok) throw new Error('HTTP ' + response.status);",
        explanation:
          'Un error de dominio, una falla HTTP y una cancelación no siempre deben mostrarse igual. fetch no rechaza por un status 404: valida response.ok antes de parsear el payload. Conserva contexto útil, utiliza AbortController para cancellation y no captures errores solo para devolver un valor que parece éxito.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Conserva contexto útil, utiliza AbortController para cancellation y no captures errores solo para devolver un valor que parece éxito.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Convertir todos los fallos en [] y presentar un estado vacío engañoso.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I distinguish transport, domain and cancellation outcomes. fetch requires explicit status checks; failures should preserve useful context rather than silently becoming successful empty results.',
      'I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    ],
    interviewQuestion:
      'How would you explain Error handling and cancellation and apply it in a production frontend?',
    shortAnswer: 'I distinguish transport, domain and cancellation outcomes.',
    seniorAnswer:
      'I distinguish transport, domain and cancellation outcomes. fetch requires explicit status checks; failures should preserve useful context rather than silently becoming successful empty results. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Error handling and cancellation sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Error handling and cancellation?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I distinguish transport, domain and cancellation outcomes.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I distinguish transport, domain and cancellation outcomes. fetch requires explicit status checks; failures should preserve useful context rather than silently becoming successful empty results. I would verify the contract with a minimal example and boundary input, then explain the algorithmic cost. I avoid changing mutation or ordering behavior while optimizing.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['find-duplicate-elements', 'remove-duplicate-elements'],
  },
  {
    id: 'type-inference',
    title: 'Type inference',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'TypeScript infiere tipos a partir de inicializadores y contexto de uso.',
    objectives: [
      'Explicar el contrato de Type inference con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'TypeScript infiere tipos a partir de inicializadores y contexto de uso. Una anotación ayuda en límites públicos, pero repetir el tipo de cada variable local reduce legibilidad sin aumentar seguridad.',
      'Distingue literal types de widening y utiliza satisfies para verificar un contrato sin perder información específica del valor.',
    ],
    concepts: ['Type inference'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "const level = 'senior'; // literal\nlet role = 'frontend'; // string\nconst config = { retries: 3 } satisfies { retries: number };",
        explanation:
          'TypeScript infiere tipos a partir de inicializadores y contexto de uso. Una anotación ayuda en límites públicos, pero repetir el tipo de cada variable local reduce legibilidad sin aumentar seguridad. Distingue literal types de widening y utiliza satisfies para verificar un contrato sin perder información específica del valor.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Distingue literal types de widening y utiliza satisfies para verificar un contrato sin perder información específica del valor.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Anotar todo como string o any y perder información que el compilador ya tenía.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I rely on local inference and annotate public boundaries. satisfies checks compatibility while preserving the specific inferred shape of the value.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Type inference and apply it in a production frontend?',
    shortAnswer: 'I rely on local inference and annotate public boundaries.',
    seniorAnswer:
      'I rely on local inference and annotate public boundaries. satisfies checks compatibility while preserving the specific inferred shape of the value. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Type inference sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Type inference?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'I rely on local inference and annotate public boundaries.',
        ],
        answer: 3,
        explanation:
          'I rely on local inference and annotate public boundaries. satisfies checks compatibility while preserving the specific inferred shape of the value. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'interfaces-vs-type-aliases',
    title: 'Interfaces vs type aliases',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Interfaces describen contratos de objetos y admiten declaration merging.',
    objectives: [
      'Explicar el contrato de Interfaces vs type aliases con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Interfaces describen contratos de objetos y admiten declaration merging. Un type alias puede representar unions, tuples, primitives y transformaciones, además de objetos.',
      'Ninguno valida datos en runtime; elige según la extensión requerida y la semántica del contrato, no porque uno sea siempre más rápido o más seguro.',
    ],
    concepts: ['Interfaces vs type aliases'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'interface User {\n  id: number;\n  name: string;\n}\ntype Result = { ok: true; value: User } | { ok: false; error: string };',
        explanation:
          'Interfaces describen contratos de objetos y admiten declaration merging. Un type alias puede representar unions, tuples, primitives y transformaciones, además de objetos. Ninguno valida datos en runtime; elige según la extensión requerida y la semántica del contrato, no porque uno sea siempre más rápido o más seguro.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Ninguno valida datos en runtime; elige según la extensión requerida y la semántica del contrato, no porque uno sea siempre más rápido o más seguro.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Afirmar que interface crea una clase en runtime o que type siempre es inferior.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Interfaces support declaration merging; type aliases express unions and transformations. Both are erased at runtime, so runtime validation remains a separate responsibility.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Interfaces vs type aliases and apply it in a production frontend?',
    shortAnswer:
      'Interfaces support declaration merging; type aliases express unions and transformations.',
    seniorAnswer:
      'Interfaces support declaration merging; type aliases express unions and transformations. Both are erased at runtime, so runtime validation remains a separate responsibility. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Interfaces vs type aliases sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Interfaces vs type aliases?',
        options: [
          'Interfaces support declaration merging; type aliases express unions and transformations.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Interfaces support declaration merging; type aliases express unions and transformations. Both are erased at runtime, so runtime validation remains a separate responsibility. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'union-and-intersection-types',
    title: 'Union and intersection types',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una union representa alternativas: solo puedes usar propiedades comunes hasta hacer narrowing.',
    objectives: [
      'Explicar el contrato de Union and intersection types con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una union representa alternativas: solo puedes usar propiedades comunes hasta hacer narrowing. Una intersection exige satisfacer todos los contratos y puede producir never si dos propiedades son incompatibles.',
      'Para estados mutuamente excluyentes, una discriminated union suele ser más clara que muchas propiedades opcionales.',
    ],
    concepts: ['Union', 'intersection types'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "type Id = string | number;\ntype AuditedUser = User & { createdAt: Date };\nfunction print(id: Id) {\n  return typeof id === 'string' ? id.toUpperCase() : id.toFixed(0);\n}",
        explanation:
          'Una union representa alternativas: solo puedes usar propiedades comunes hasta hacer narrowing. Una intersection exige satisfacer todos los contratos y puede producir never si dos propiedades son incompatibles. Para estados mutuamente excluyentes, una discriminated union suele ser más clara que muchas propiedades opcionales.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para estados mutuamente excluyentes, una discriminated union suele ser más clara que muchas propiedades opcionales.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir A | B con un objeto que necesariamente contiene todas las propiedades de A y B.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'A union models alternatives; an intersection requires all contracts. I use narrowing for unions and watch for incompatible property intersections that collapse to never.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Union and intersection types and apply it in a production frontend?',
    shortAnswer: 'A union models alternatives; an intersection requires all contracts.',
    seniorAnswer:
      'A union models alternatives; an intersection requires all contracts. I use narrowing for unions and watch for incompatible property intersections that collapse to never. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Union and intersection types sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Union and intersection types?',
        options: [
          'It automatically validates every external value at runtime.',
          'A union models alternatives; an intersection requires all contracts.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'A union models alternatives; an intersection requires all contracts. I use narrowing for unions and watch for incompatible property intersections that collapse to never. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'generics-and-generic-constraints',
    title: 'Generics and generic constraints',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Un generic conserva la relación entre tipos de entrada y salida.',
    objectives: [
      'Explicar el contrato de Generics and generic constraints con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un generic conserva la relación entre tipos de entrada y salida. Una constraint limita qué operaciones son válidas sin convertir todos los argumentos al tipo base.',
      'Evita parámetros genéricos que no conectan ningún valor: complican la API sin ofrecer información adicional al caller.',
    ],
    concepts: ['Generics', 'generic constraints'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'function first<T>(items: readonly T[]): T | undefined {\n  return items[0];\n}\nfunction get<T, K extends keyof T>(object: T, key: K): T[K] {\n  return object[key];\n}',
        explanation:
          'Un generic conserva la relación entre tipos de entrada y salida. Una constraint limita qué operaciones son válidas sin convertir todos los argumentos al tipo base. Evita parámetros genéricos que no conectan ningún valor: complican la API sin ofrecer información adicional al caller.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Evita parámetros genéricos que no conectan ningún valor: complican la API sin ofrecer información adicional al caller.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar any dentro de un generic y romper la relación que prometía la firma.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Generics preserve relationships between inputs and outputs. Constraints expose only guaranteed capabilities; an unnecessary generic parameter adds complexity without improving the contract.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Generics and generic constraints and apply it in a production frontend?',
    shortAnswer: 'Generics preserve relationships between inputs and outputs.',
    seniorAnswer:
      'Generics preserve relationships between inputs and outputs. Constraints expose only guaranteed capabilities; an unnecessary generic parameter adds complexity without improving the contract. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Generics and generic constraints sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Generics and generic constraints?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Generics preserve relationships between inputs and outputs.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Generics preserve relationships between inputs and outputs. Constraints expose only guaranteed capabilities; an unnecessary generic parameter adds complexity without improving the contract. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'keyof-and-typeof',
    title: 'keyof and typeof',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'keyof obtiene la union de claves de un tipo, mientras typeof en posición de tipo deriva el tipo estático de un valor existente.',
    objectives: [
      'Explicar el contrato de keyof and typeof con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'keyof obtiene la union de claves de un tipo, mientras typeof en posición de tipo deriva el tipo estático de un valor existente. keyof no devuelve valores en runtime; para iterar necesitas Object.keys y manejar su contrato de strings.',
      'Combina estas herramientas para construir APIs de acceso seguras sin mantener interfaces duplicadas.',
    ],
    concepts: ['keyof', 'typeof'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "const options = { retries: 3, cache: true };\ntype Options = typeof options;\ntype OptionKey = keyof Options; // 'retries' | 'cache'",
        explanation:
          'keyof obtiene la union de claves de un tipo, mientras typeof en posición de tipo deriva el tipo estático de un valor existente. keyof no devuelve valores en runtime; para iterar necesitas Object.keys y manejar su contrato de strings. Combina estas herramientas para construir APIs de acceso seguras sin mantener interfaces duplicadas.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Combina estas herramientas para construir APIs de acceso seguras sin mantener interfaces duplicadas.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir typeof de TypeScript con el operador JavaScript que retorna un string en runtime.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'keyof gives a key union and type-position typeof derives a type from a value. Neither replaces runtime iteration or validation.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain keyof and typeof and apply it in a production frontend?',
    shortAnswer: 'keyof gives a key union and type-position typeof derives a type from a value.',
    seniorAnswer:
      'keyof gives a key union and type-position typeof derives a type from a value. Neither replaces runtime iteration or validation. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de keyof and typeof sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes keyof and typeof?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'keyof gives a key union and type-position typeof derives a type from a value.',
        ],
        answer: 3,
        explanation:
          'keyof gives a key union and type-position typeof derives a type from a value. Neither replaces runtime iteration or validation. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'mapped-types',
    title: 'Mapped types',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Los mapped types recorren claves a nivel de tipos y construyen un nuevo contrato.',
    objectives: [
      'Explicar el contrato de Mapped types con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Los mapped types recorren claves a nivel de tipos y construyen un nuevo contrato. Pueden agregar o quitar readonly y optional, y remapear claves con as.',
      'No transforman un objeto en runtime: la implementación real debe producir un valor compatible con el tipo declarado.',
    ],
    concepts: ['Mapped types'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'type Flags<T> = { [K in keyof T]: boolean };\ntype Mutable<T> = { -readonly [K in keyof T]: T[K] };',
        explanation:
          'Los mapped types recorren claves a nivel de tipos y construyen un nuevo contrato. Pueden agregar o quitar readonly y optional, y remapear claves con as. No transforman un objeto en runtime: la implementación real debe producir un valor compatible con el tipo declarado.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No transforman un objeto en runtime: la implementación real debe producir un valor compatible con el tipo declarado.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Creer que definir Flags<User> cambia un objeto User existente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Mapped types transform contracts at compile time. Runtime objects still require explicit transformation; modifiers and key remapping help express reusable APIs.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion: 'How would you explain Mapped types and apply it in a production frontend?',
    shortAnswer: 'Mapped types transform contracts at compile time.',
    seniorAnswer:
      'Mapped types transform contracts at compile time. Runtime objects still require explicit transformation; modifiers and key remapping help express reusable APIs. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Mapped types sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Mapped types?',
        options: [
          'Mapped types transform contracts at compile time.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Mapped types transform contracts at compile time. Runtime objects still require explicit transformation; modifiers and key remapping help express reusable APIs. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'conditional-types',
    title: 'Conditional types',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Un conditional type selecciona un tipo usando extends.',
    objectives: [
      'Explicar el contrato de Conditional types con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un conditional type selecciona un tipo usando extends. Si el parámetro es una union desnuda, normalmente distribuye la condición entre sus miembros; envolverlo en tuples evita esa distribución.',
      'infer permite extraer partes de un tipo sin especificarlas como parámetros separados.',
    ],
    concepts: ['Conditional types'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'type Unwrap<T> = T extends Promise<infer U> ? U : T;\ntype IsString<T> = [T] extends [string] ? true : false;',
        explanation:
          'Un conditional type selecciona un tipo usando extends. Si el parámetro es una union desnuda, normalmente distribuye la condición entre sus miembros; envolverlo en tuples evita esa distribución. infer permite extraer partes de un tipo sin especificarlas como parámetros separados.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: infer permite extraer partes de un tipo sin especificarlas como parámetros separados.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Ignorar distribución y obtener un resultado distinto cuando T es una union.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Conditional types express type-level decisions. I account for distributivity and use infer to extract structure instead of duplicating type parameters.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Conditional types and apply it in a production frontend?',
    shortAnswer: 'Conditional types express type-level decisions.',
    seniorAnswer:
      'Conditional types express type-level decisions. I account for distributivity and use infer to extract structure instead of duplicating type parameters. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Conditional types sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Conditional types?',
        options: [
          'It automatically validates every external value at runtime.',
          'Conditional types express type-level decisions.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Conditional types express type-level decisions. I account for distributivity and use infer to extract structure instead of duplicating type parameters. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'type-guards-and-narrowing',
    title: 'Type guards and narrowing',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'TypeScript reduce una union mediante typeof, in, instanceof, checks de null y predicados personalizados.',
    objectives: [
      'Explicar el contrato de Type guards and narrowing con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'TypeScript reduce una union mediante typeof, in, instanceof, checks de null y predicados personalizados. Un predicate user-defined promete al compilador que comprobó una forma; si su implementación miente, el programa conserva errores de runtime.',
      'Verifica propiedades requeridas y sus tipos en límites de datos desconocidos.',
    ],
    concepts: ['Type guards', 'narrowing'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "function isString(value: unknown): value is string {\n  return typeof value === 'string';\n}\nfunction normalize(value: unknown) {\n  if (isString(value)) return value.trim();\n  throw new Error('Expected string');\n}",
        explanation:
          'TypeScript reduce una union mediante typeof, in, instanceof, checks de null y predicados personalizados. Un predicate user-defined promete al compilador que comprobó una forma; si su implementación miente, el programa conserva errores de runtime. Verifica propiedades requeridas y sus tipos en límites de datos desconocidos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Verifica propiedades requeridas y sus tipos en límites de datos desconocidos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar as User sobre JSON y llamarlo validación.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'A type guard narrows unknown data, but its predicate must be truthful. Assertions only change the compiler view and cannot make malformed runtime data safe.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Type guards and narrowing and apply it in a production frontend?',
    shortAnswer: 'A type guard narrows unknown data, but its predicate must be truthful.',
    seniorAnswer:
      'A type guard narrows unknown data, but its predicate must be truthful. Assertions only change the compiler view and cannot make malformed runtime data safe. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Type guards and narrowing sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Type guards and narrowing?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'A type guard narrows unknown data, but its predicate must be truthful.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'A type guard narrows unknown data, but its predicate must be truthful. Assertions only change the compiler view and cannot make malformed runtime data safe. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'discriminated-unions-and-never',
    title: 'Discriminated unions and never',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una propiedad literal compartida permite discriminar variantes y evitar estados imposibles.',
    objectives: [
      'Explicar el contrato de Discriminated unions and never con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una propiedad literal compartida permite discriminar variantes y evitar estados imposibles. Un switch exhaustivo puede asignar el caso restante a never para detectar nuevas variantes sin manejar.',
      'Es un patrón útil para estados loading, success y error, respuestas de API y comandos.',
    ],
    concepts: ['Discriminated unions', 'never'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "type State =\n  | { kind: 'loading' }\n  | { kind: 'ready'; data: string[] }\n  | { kind: 'error'; message: string };\nfunction unreachable(value: never): never {\n  throw new Error('Unexpected state');\n}",
        explanation:
          'Una propiedad literal compartida permite discriminar variantes y evitar estados imposibles. Un switch exhaustivo puede asignar el caso restante a never para detectar nuevas variantes sin manejar. Es un patrón útil para estados loading, success y error, respuestas de API y comandos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Es un patrón útil para estados loading, success y error, respuestas de API y comandos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Modelar todo con loading:boolean, data?:T y error?:string, permitiendo combinaciones inconsistentes.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Discriminated unions encode valid states. Exhaustive handling with never catches missing variants at compile time when the union evolves.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Discriminated unions and never and apply it in a production frontend?',
    shortAnswer: 'Discriminated unions encode valid states.',
    seniorAnswer:
      'Discriminated unions encode valid states. Exhaustive handling with never catches missing variants at compile time when the union evolves. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Discriminated unions and never sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Discriminated unions and never?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Discriminated unions encode valid states.',
        ],
        answer: 3,
        explanation:
          'Discriminated unions encode valid states. Exhaustive handling with never catches missing variants at compile time when the union evolves. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'function-overloads',
    title: 'Function overloads',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Las overloads ofrecen firmas públicas diferentes sobre una implementación compatible con todas.',
    objectives: [
      'Explicar el contrato de Function overloads con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Las overloads ofrecen firmas públicas diferentes sobre una implementación compatible con todas. La implementación no es una overload que los callers puedan invocar directamente.',
      'Si una union simple expresa la relación entre argumentos y retorno, suele ser más mantenible que muchas firmas.',
    ],
    concepts: ['Function overloads'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "function parse(value: string): number;\nfunction parse(value: number): string;\nfunction parse(value: string | number): string | number {\n  return typeof value === 'string' ? Number(value) : String(value);\n}",
        explanation:
          'Las overloads ofrecen firmas públicas diferentes sobre una implementación compatible con todas. La implementación no es una overload que los callers puedan invocar directamente. Si una union simple expresa la relación entre argumentos y retorno, suele ser más mantenible que muchas firmas.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Si una union simple expresa la relación entre argumentos y retorno, suele ser más mantenible que muchas firmas.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Escribir overloads inconsistentes con el runtime o ignorar cómo se comporta un argumento que ya es una union.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Overloads define public call signatures; the implementation must satisfy all of them. I prefer a union when it expresses the contract more simply.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Function overloads and apply it in a production frontend?',
    shortAnswer:
      'Overloads define public call signatures; the implementation must satisfy all of them.',
    seniorAnswer:
      'Overloads define public call signatures; the implementation must satisfy all of them. I prefer a union when it expresses the contract more simply. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Function overloads sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Function overloads?',
        options: [
          'Overloads define public call signatures; the implementation must satisfy all of them.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Overloads define public call signatures; the implementation must satisfy all of them. I prefer a union when it expresses the contract more simply. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'unknown-any-never-and-void',
    title: 'unknown, any, never and void',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'unknown permite recibir cualquier valor pero exige narrowing antes de usarlo; any desactiva comprobaciones y propaga inseguridad.',
    objectives: [
      'Explicar el contrato de unknown, any, never and void con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'unknown permite recibir cualquier valor pero exige narrowing antes de usarlo; any desactiva comprobaciones y propaga inseguridad. never representa una posibilidad imposible o una función que nunca retorna normalmente.',
      'void expresa que el caller no debe depender de un valor retornado, sin ser equivalente a null.',
    ],
    concepts: ['unknown, any, never', 'void'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "function consume(value: unknown) {\n  if (typeof value === 'number') return value + 1;\n}\nfunction fail(message: string): never {\n  throw new Error(message);\n}",
        explanation:
          'unknown permite recibir cualquier valor pero exige narrowing antes de usarlo; any desactiva comprobaciones y propaga inseguridad. never representa una posibilidad imposible o una función que nunca retorna normalmente. void expresa que el caller no debe depender de un valor retornado, sin ser equivalente a null.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: void expresa que el caller no debe depender de un valor retornado, sin ser equivalente a null.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Afirmar que unknown y any ofrecen la misma seguridad o que void significa que la implementación no puede retornar nada.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'unknown protects boundaries by requiring narrowing; any opts out of checking. never models impossible outcomes, while void says the return value is not part of the caller contract.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain unknown, any, never and void and apply it in a production frontend?',
    shortAnswer: 'unknown protects boundaries by requiring narrowing; any opts out of checking.',
    seniorAnswer:
      'unknown protects boundaries by requiring narrowing; any opts out of checking. never models impossible outcomes, while void says the return value is not part of the caller contract. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de unknown, any, never and void sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes unknown, any, never and void?',
        options: [
          'It automatically validates every external value at runtime.',
          'unknown protects boundaries by requiring narrowing; any opts out of checking.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'unknown protects boundaries by requiring narrowing; any opts out of checking. never models impossible outcomes, while void says the return value is not part of the caller contract. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'structural-typing',
    title: 'Structural typing',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'TypeScript compara formas, no nombres de clases o interfaces, en la mayoría de contratos.',
    objectives: [
      'Explicar el contrato de Structural typing con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'TypeScript compara formas, no nombres de clases o interfaces, en la mayoría de contratos. Los excess property checks de object literals no convierten el lenguaje en nominal typing.',
      'Puedes usar branded types para distinguir identificadores con la misma representación, pero debes mantener una estrategia coherente de creación y validación.',
    ],
    concepts: ['Structural typing'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "interface Identified {\n  id: number;\n}\nconst detailed = { id: 1, name: 'Ana' };\nconst basic: Identified = detailed;",
        explanation:
          'TypeScript compara formas, no nombres de clases o interfaces, en la mayoría de contratos. Los excess property checks de object literals no convierten el lenguaje en nominal typing. Puedes usar branded types para distinguir identificadores con la misma representación, pero debes mantener una estrategia coherente de creación y validación.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Puedes usar branded types para distinguir identificadores con la misma representación, pero debes mantener una estrategia coherente de creación y validación.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Esperar que dos interfaces con igual forma sean incompatibles solo por tener nombres distintos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'TypeScript is primarily structurally typed. Branded types can distinguish semantically different identifiers, but runtime validation and controlled constructors still matter.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Structural typing and apply it in a production frontend?',
    shortAnswer: 'TypeScript is primarily structurally typed.',
    seniorAnswer:
      'TypeScript is primarily structurally typed. Branded types can distinguish semantically different identifiers, but runtime validation and controlled constructors still matter. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Structural typing sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Structural typing?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'TypeScript is primarily structurally typed.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'TypeScript is primarily structurally typed. Branded types can distinguish semantically different identifiers, but runtime validation and controlled constructors still matter. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'template-literal-types',
    title: 'Template literal types',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Los template literal types componen unions de strings y permiten contratos como nombres de eventos y claves de traducción.',
    objectives: [
      'Explicar el contrato de Template literal types con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Los template literal types componen unions de strings y permiten contratos como nombres de eventos y claves de traducción. Una union grande puede aumentar el trabajo del checker y resultar difícil de leer.',
      'Úsalos para vocabularios finitos y no como un sustituto de la validación de strings externos.',
    ],
    concepts: ['Template literal types'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "type Action = 'created' | 'updated';\ntype EventName = `user:${Action}`;\nconst event: EventName = 'user:created';",
        explanation:
          'Los template literal types componen unions de strings y permiten contratos como nombres de eventos y claves de traducción. Una union grande puede aumentar el trabajo del checker y resultar difícil de leer. Úsalos para vocabularios finitos y no como un sustituto de la validación de strings externos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Úsalos para vocabularios finitos y no como un sustituto de la validación de strings externos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Pensar que un string obtenido de la red cumple el tipo sin validarlo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Template literal types constrain finite string vocabularies at compile time. Large combinations can hurt maintainability, and external strings still need validation.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Template literal types and apply it in a production frontend?',
    shortAnswer: 'Template literal types constrain finite string vocabularies at compile time.',
    seniorAnswer:
      'Template literal types constrain finite string vocabularies at compile time. Large combinations can hurt maintainability, and external strings still need validation. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Template literal types sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Template literal types?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Template literal types constrain finite string vocabularies at compile time.',
        ],
        answer: 3,
        explanation:
          'Template literal types constrain finite string vocabularies at compile time. Large combinations can hurt maintainability, and external strings still need validation. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'reusable-typed-transformations',
    title: 'Reusable typed transformations',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una función genérica reutilizable debe preservar información útil sin esconder errores con casts amplios.',
    objectives: [
      'Explicar el contrato de Reusable typed transformations con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una función genérica reutilizable debe preservar información útil sin esconder errores con casts amplios. Diseña primero casos de uso concretos y luego extrae la relación de tipos; demasiados parámetros genéricos suelen indicar sobrearquitectura.',
      'Prefiere contratos que devuelvan unknown cuando no puedes demostrar la forma de salida.',
    ],
    concepts: ['Reusable typed transformations'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'function pluck<T, K extends keyof T>(\n  items: readonly T[],\n  key: K,\n): T[K][] {\n  return items.map((item) => item[key]);\n}',
        explanation:
          'Una función genérica reutilizable debe preservar información útil sin esconder errores con casts amplios. Diseña primero casos de uso concretos y luego extrae la relación de tipos; demasiados parámetros genéricos suelen indicar sobrearquitectura. Prefiere contratos que devuelvan unknown cuando no puedes demostrar la forma de salida.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Prefiere contratos que devuelvan unknown cuando no puedes demostrar la forma de salida.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Devolver T desde una operación que acepta cualquier JSON sin una validación que lo justifique.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I extract generics from real repeated use cases. A typed transformation should preserve an actual input-output relationship rather than promise a shape through a broad assertion.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Reusable typed transformations and apply it in a production frontend?',
    shortAnswer: 'I extract generics from real repeated use cases.',
    seniorAnswer:
      'I extract generics from real repeated use cases. A typed transformation should preserve an actual input-output relationship rather than promise a shape through a broad assertion. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Reusable typed transformations sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Reusable typed transformations?',
        options: [
          'I extract generics from real repeated use cases.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I extract generics from real repeated use cases. A typed transformation should preserve an actual input-output relationship rather than promise a shape through a broad assertion. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'partial-utility-type',
    title: 'Partial utility type',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Vuelve opcionales las propiedades de primer nivel; no hace una transformación profunda ni valida un patch.',
    objectives: [
      'Explicar el contrato de Partial utility type con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Vuelve opcionales las propiedades de primer nivel; no hace una transformación profunda ni valida un patch. Estos utility types se calculan durante la compilación y se borran del JavaScript final.',
      'Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    ],
    concepts: ['Partial utility type'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'type UserPatch = Partial<User>;',
        explanation:
          'Vuelve opcionales las propiedades de primer nivel; no hace una transformación profunda ni valida un patch. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No aplicar un patch entero sin elegir qué campos se permiten editar.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Partial transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Partial utility type and apply it in a production frontend?',
    shortAnswer: 'Partial transforms a type-level contract.',
    seniorAnswer:
      'Partial transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Partial utility type sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Partial utility type?',
        options: [
          'It automatically validates every external value at runtime.',
          'Partial transforms a type-level contract.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Partial transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'required-utility-type',
    title: 'Required utility type',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Quita el modificador optional de las propiedades; no elimina automáticamente null de un tipo nullable.',
    objectives: [
      'Explicar el contrato de Required utility type con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Quita el modificador optional de las propiedades; no elimina automáticamente null de un tipo nullable. Estos utility types se calculan durante la compilación y se borran del JavaScript final.',
      'Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    ],
    concepts: ['Required utility type'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'type CompleteUser = Required<User>;',
        explanation:
          'Quita el modificador optional de las propiedades; no elimina automáticamente null de un tipo nullable. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No confundir presencia obligatoria de la clave con un valor no-null.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Required transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Required utility type and apply it in a production frontend?',
    shortAnswer: 'Required transforms a type-level contract.',
    seniorAnswer:
      'Required transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Required utility type sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Required utility type?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Required transforms a type-level contract.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Required transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'pick-utility-type',
    title: 'Pick utility type',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Selecciona un subconjunto de claves existentes y conserva sus tipos y modificadores.',
    objectives: [
      'Explicar el contrato de Pick utility type con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Selecciona un subconjunto de claves existentes y conserva sus tipos y modificadores. Estos utility types se calculan durante la compilación y se borran del JavaScript final.',
      'Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    ],
    concepts: ['Pick utility type'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "type UserSummary = Pick<User, 'id' | 'name'>;",
        explanation:
          'Selecciona un subconjunto de claves existentes y conserva sus tipos y modificadores. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No usarlo como filtro runtime de un objeto: las demás propiedades siguen existiendo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Pick transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Pick utility type and apply it in a production frontend?',
    shortAnswer: 'Pick transforms a type-level contract.',
    seniorAnswer:
      'Pick transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Pick utility type sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Pick utility type?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Pick transforms a type-level contract.',
        ],
        answer: 3,
        explanation:
          'Pick transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'omit-utility-type',
    title: 'Omit utility type',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Construye un contrato sin las claves seleccionadas, pero no borra propiedades en runtime.',
    objectives: [
      'Explicar el contrato de Omit utility type con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Construye un contrato sin las claves seleccionadas, pero no borra propiedades en runtime. Estos utility types se calculan durante la compilación y se borran del JavaScript final.',
      'Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    ],
    concepts: ['Omit utility type'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "type PublicUser = Omit<User, 'passwordHash'>;",
        explanation:
          'Construye un contrato sin las claves seleccionadas, pero no borra propiedades en runtime. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No confiar en Omit para evitar que un secreto se serialice; debes construir el objeto público.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Omit transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Omit utility type and apply it in a production frontend?',
    shortAnswer: 'Omit transforms a type-level contract.',
    seniorAnswer:
      'Omit transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Omit utility type sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Omit utility type?',
        options: [
          'Omit transforms a type-level contract.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Omit transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'record-utility-type',
    title: 'Record utility type',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Describe un objeto cuyas claves se asocian con un tipo de valor.',
    objectives: [
      'Explicar el contrato de Record utility type con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Describe un objeto cuyas claves se asocian con un tipo de valor. Para acceso parcial por claves arbitrarias, modela también la posibilidad de undefined.',
      'Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    ],
    concepts: ['Record utility type'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'type Counts = Record<string, number | undefined>;',
        explanation:
          'Describe un objeto cuyas claves se asocian con un tipo de valor. Para acceso parcial por claves arbitrarias, modela también la posibilidad de undefined. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No asumir que una clave arbitraria existe porque la anotación dice Record<string, number>.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Record transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Record utility type and apply it in a production frontend?',
    shortAnswer: 'Record transforms a type-level contract.',
    seniorAnswer:
      'Record transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Record utility type sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Record utility type?',
        options: [
          'It automatically validates every external value at runtime.',
          'Record transforms a type-level contract.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Record transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'readonly-utility-type',
    title: 'Readonly utility type',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Impide asignaciones a propiedades desde ese contrato; no congela objetos ni hace readonly profundo.',
    objectives: [
      'Explicar el contrato de Readonly utility type con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Impide asignaciones a propiedades desde ese contrato; no congela objetos ni hace readonly profundo. Estos utility types se calculan durante la compilación y se borran del JavaScript final.',
      'Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    ],
    concepts: ['Readonly utility type'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'type ReadonlyUser = Readonly<User>;',
        explanation:
          'Impide asignaciones a propiedades desde ese contrato; no congela objetos ni hace readonly profundo. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No tratarlo como Object.freeze ni como una protección runtime contra otro alias mutable.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Readonly transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Readonly utility type and apply it in a production frontend?',
    shortAnswer: 'Readonly transforms a type-level contract.',
    seniorAnswer:
      'Readonly transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Readonly utility type sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Readonly utility type?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Readonly transforms a type-level contract.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Readonly transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'returntype-utility-type',
    title: 'ReturnType utility type',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Extrae el tipo de retorno de una función; para async normalmente obtendrás Promise<T> y puedes usar Awaited.',
    objectives: [
      'Explicar el contrato de ReturnType utility type con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Extrae el tipo de retorno de una función; para async normalmente obtendrás Promise<T> y puedes usar Awaited. Estos utility types se calculan durante la compilación y se borran del JavaScript final.',
      'Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    ],
    concepts: ['ReturnType utility type'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'type Output = ReturnType<typeof loadUser>;\ntype UserValue = Awaited<Output>;',
        explanation:
          'Extrae el tipo de retorno de una función; para async normalmente obtendrás Promise<T> y puedes usar Awaited. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No olvidar que una función async retorna una Promise, incluso si su body retorna un objeto.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'ReturnType transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain ReturnType utility type and apply it in a production frontend?',
    shortAnswer: 'ReturnType transforms a type-level contract.',
    seniorAnswer:
      'ReturnType transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de ReturnType utility type sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes ReturnType utility type?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'ReturnType transforms a type-level contract.',
        ],
        answer: 3,
        explanation:
          'ReturnType transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'parameters-utility-type',
    title: 'Parameters utility type',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Extrae los parámetros de una función como tuple; ayuda a wrappers que preservan la firma de sus argumentos.',
    objectives: [
      'Explicar el contrato de Parameters utility type con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Extrae los parámetros de una función como tuple; ayuda a wrappers que preservan la firma de sus argumentos. Estos utility types se calculan durante la compilación y se borran del JavaScript final.',
      'Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    ],
    concepts: ['Parameters utility type'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'type Args = Parameters<typeof fetchUser>;',
        explanation:
          'Extrae los parámetros de una función como tuple; ayuda a wrappers que preservan la firma de sus argumentos. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No perder los elementos optional o rest de la tuple al diseñar el wrapper.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Parameters transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain Parameters utility type and apply it in a production frontend?',
    shortAnswer: 'Parameters transforms a type-level contract.',
    seniorAnswer:
      'Parameters transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Parameters utility type sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Parameters utility type?',
        options: [
          'Parameters transforms a type-level contract.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Parameters transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'nonnullable-utility-type',
    title: 'NonNullable utility type',
    category: 'typescript',
    moduleId: 'advanced-ts',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Elimina null y undefined de una union a nivel de tipos; no hace un check sobre un valor.',
    objectives: [
      'Explicar el contrato de NonNullable utility type con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Elimina null y undefined de una union a nivel de tipos; no hace un check sobre un valor. Estos utility types se calculan durante la compilación y se borran del JavaScript final.',
      'Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
    ],
    concepts: ['NonNullable utility type'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'type ValidId = NonNullable<string | null | undefined>;',
        explanation:
          'Elimina null y undefined de una union a nivel de tipos; no hace un check sobre un valor. Estos utility types se calculan durante la compilación y se borran del JavaScript final. Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Son útiles para expresar APIs específicas sin mantener varias interfaces que se puedan desincronizar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No usarlo como excusa para saltarse el narrowing de datos opcionales en runtime.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'NonNullable transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit.',
      'I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    ],
    interviewQuestion:
      'How would you explain NonNullable utility type and apply it in a production frontend?',
    shortAnswer: 'NonNullable transforms a type-level contract.',
    seniorAnswer:
      'NonNullable transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de NonNullable utility type sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes NonNullable utility type?',
        options: [
          'It automatically validates every external value at runtime.',
          'NonNullable transforms a type-level contract.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'NonNullable transforms a type-level contract. It does not transform or validate a runtime value, so I keep data mapping and boundary checks explicit. I separate compile-time guarantees from runtime checks. A strong signature should preserve useful information without relying on assertions that hide invalid external data.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
        kind: 'official',
      },
    ],
    challengeIds: ['typed-pluck', 'safe-unknown-narrowing'],
  },
  {
    id: 'angular-architecture',
    title: 'Angular architecture',
    category: 'angular',
    moduleId: 'angular-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'Angular organiza UI, estado y acceso a sistemas externos mediante componentes, servicios, DI y routing.',
    objectives: [
      'Explicar el contrato de Angular architecture con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Angular organiza UI, estado y acceso a sistemas externos mediante componentes, servicios, DI y routing. Una arquitectura por features mantiene juntos contratos y casos de uso que cambian juntos.',
      'No conviertas cada helper en un servicio: define primero ownership del estado y límites de la feature, y extrae abstracciones cuando eliminan duplicación real.',
    ],
    concepts: ['Angular architecture'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'src / app / features / orders / orders - page.ts;\norders - state.service.ts;\norders - api.service.ts;\norder.models.ts;',
        explanation:
          'Angular organiza UI, estado y acceso a sistemas externos mediante componentes, servicios, DI y routing. Una arquitectura por features mantiene juntos contratos y casos de uso que cambian juntos. No conviertas cada helper en un servicio: define primero ownership del estado y límites de la feature, y extrae abstracciones cuando eliminan duplicación real.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No conviertas cada helper en un servicio: define primero ownership del estado y límites de la feature, y extrae abstracciones cuando eliminan duplicación real.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Crear capas pass-through que agregan nombres pero no responsabilidades.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I organize by feature and make state ownership explicit. Components render and handle interactions, while service boundaries isolate meaningful orchestration and API access.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Angular architecture and apply it in a production frontend?',
    shortAnswer: 'I organize by feature and make state ownership explicit.',
    seniorAnswer:
      'I organize by feature and make state ownership explicit. Components render and handle interactions, while service boundaries isolate meaningful orchestration and API access. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Angular architecture sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Angular architecture?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I organize by feature and make state ownership explicit.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I organize by feature and make state ownership explicit. Components render and handle interactions, while service boundaries isolate meaningful orchestration and API access. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'standalone-components-and-ngmodules',
    title: 'Standalone Components and NgModules',
    category: 'angular',
    moduleId: 'angular-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'Standalone Components declaran sus dependencias de template en imports y facilitan lazy loading por ruta.',
    objectives: [
      'Explicar el contrato de Standalone Components and NgModules con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Standalone Components declaran sus dependencias de template en imports y facilitan lazy loading por ruta. NgModules siguen siendo importantes al mantener aplicaciones legacy y librerías basadas en ese mecanismo.',
      'Migrar requiere verificar providers, scopes y routing: eliminar un módulo sin entender su ownership puede cambiar el lifetime de servicios.',
    ],
    concepts: ['Standalone Components', 'NgModules'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "@Component({\n  selector: 'app-user',\n  imports: [RouterLink],\n  template: '<a routerLink=\"/users\">Users</a>',\n})\nexport class UserPage {}",
        explanation:
          'Standalone Components declaran sus dependencias de template en imports y facilitan lazy loading por ruta. NgModules siguen siendo importantes al mantener aplicaciones legacy y librerías basadas en ese mecanismo. Migrar requiere verificar providers, scopes y routing: eliminar un módulo sin entender su ownership puede cambiar el lifetime de servicios.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Migrar requiere verificar providers, scopes y routing: eliminar un módulo sin entender su ownership puede cambiar el lifetime de servicios.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir imports de template con providers de DI o afirmar que NgModules dejaron de funcionar.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Standalone components simplify dependency visibility and lazy loading. NgModules remain relevant in legacy systems; migration must preserve provider scope and behavior.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Standalone Components and NgModules and apply it in a production frontend?',
    shortAnswer: 'Standalone components simplify dependency visibility and lazy loading.',
    seniorAnswer:
      'Standalone components simplify dependency visibility and lazy loading. NgModules remain relevant in legacy systems; migration must preserve provider scope and behavior. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Standalone Components and NgModules sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Standalone Components and NgModules?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Standalone components simplify dependency visibility and lazy loading.',
        ],
        answer: 3,
        explanation:
          'Standalone components simplify dependency visibility and lazy loading. NgModules remain relevant in legacy systems; migration must preserve provider scope and behavior. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'component-lifecycle',
    title: 'Component lifecycle',
    category: 'angular',
    moduleId: 'angular-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'El constructor establece dependencias y estado inicial; los inputs requeridos pueden no estar disponibles todavía.',
    objectives: [
      'Explicar el contrato de Component lifecycle con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El constructor establece dependencias y estado inicial; los inputs requeridos pueden no estar disponibles todavía. ngOnInit procesa una inicialización que ya tiene inputs, y los hooks de vista corresponden al DOM creado.',
      'Para una operación DOM tras el siguiente render usa afterNextRender; no retrases lógica de negocio con timers para arreglar orden de ejecución.',
    ],
    concepts: ['Component lifecycle'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'private readonly injector = inject(Injector);\nfocusNewRow() {\n  afterNextRender(() => this.firstInput()?.nativeElement.focus(), {\n    injector: this.injector,\n  });\n}',
        explanation:
          'El constructor establece dependencias y estado inicial; los inputs requeridos pueden no estar disponibles todavía. ngOnInit procesa una inicialización que ya tiene inputs, y los hooks de vista corresponden al DOM creado. Para una operación DOM tras el siguiente render usa afterNextRender; no retrases lógica de negocio con timers para arreglar orden de ejecución.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para una operación DOM tras el siguiente render usa afterNextRender; no retrases lógica de negocio con timers para arreglar orden de ejecución.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Leer un input.required en el constructor antes de que Angular lo asigne.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I separate initialization from DOM-dependent work. Render lifecycle APIs are appropriate for focus and measurements, while state and business logic should be updated before rendering.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Component lifecycle and apply it in a production frontend?',
    shortAnswer: 'I separate initialization from DOM-dependent work.',
    seniorAnswer:
      'I separate initialization from DOM-dependent work. Render lifecycle APIs are appropriate for focus and measurements, while state and business logic should be updated before rendering. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Component lifecycle sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Component lifecycle?',
        options: [
          'I separate initialization from DOM-dependent work.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I separate initialization from DOM-dependent work. Render lifecycle APIs are appropriate for focus and measurements, while state and business logic should be updated before rendering. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'dependency-injection-and-injector-hierarchy',
    title: 'Dependency Injection and injector hierarchy',
    category: 'angular',
    moduleId: 'angular-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'DI resuelve un token desde el injector local hacia sus ancestros.',
    objectives: [
      'Explicar el contrato de Dependency Injection and injector hierarchy con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'DI resuelve un token desde el injector local hacia sus ancestros. Un provider en un componente crea un lifetime distinto al de un servicio root; el alcance debe coincidir con el caso de uso.',
      'inject funciona en un injection context, no en cualquier callback asíncrono: captura las dependencias durante construcción o usa un contexto explícito.',
    ],
    concepts: ['Dependency Injection', 'injector hierarchy'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "@Injectable()\nexport class PageState {}\n@Component({ providers: [PageState], template: '' })\nexport class Page {\n  readonly state = inject(PageState);\n}",
        explanation:
          'DI resuelve un token desde el injector local hacia sus ancestros. Un provider en un componente crea un lifetime distinto al de un servicio root; el alcance debe coincidir con el caso de uso. inject funciona en un injection context, no en cualquier callback asíncrono: captura las dependencias durante construcción o usa un contexto explícito.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: inject funciona en un injection context, no en cualquier callback asíncrono: captura las dependencias durante construcción o usa un contexto explícito.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Declarar todo providedIn root y compartir accidentalmente estado entre páginas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Provider scope determines state lifetime. I use root for stateless shared access and page-level providers for feature state that should be isolated.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Dependency Injection and injector hierarchy and apply it in a production frontend?',
    shortAnswer: 'Provider scope determines state lifetime.',
    seniorAnswer:
      'Provider scope determines state lifetime. I use root for stateless shared access and page-level providers for feature state that should be isolated. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Dependency Injection and injector hierarchy sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Dependency Injection and injector hierarchy?',
        options: [
          'It automatically validates every external value at runtime.',
          'Provider scope determines state lifetime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Provider scope determines state lifetime. I use root for stateless shared access and page-level providers for feature state that should be isolated. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'component-communication',
    title: 'Component communication',
    category: 'angular',
    moduleId: 'angular-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'Inputs expresan datos del owner al consumidor; outputs expresan intents o eventos sin transferir ownership al hijo.',
    objectives: [
      'Explicar el contrato de Component communication con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Inputs expresan datos del owner al consumidor; outputs expresan intents o eventos sin transferir ownership al hijo. model combina un signal input/output para un valor editable cuando el two-way binding expresa bien el contrato.',
      'Para consumidores sin relación directa usa un servicio con selectors readonly y métodos explícitos de mutación.',
    ],
    concepts: ['Component communication'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'readonly user = input.required<User>();\nreadonly saved = output<User>();\nreadonly selected = model(false);',
        explanation:
          'Inputs expresan datos del owner al consumidor; outputs expresan intents o eventos sin transferir ownership al hijo. model combina un signal input/output para un valor editable cuando el two-way binding expresa bien el contrato. Para consumidores sin relación directa usa un servicio con selectors readonly y métodos explícitos de mutación.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para consumidores sin relación directa usa un servicio con selectors readonly y métodos explícitos de mutación.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Mutar en el hijo un objeto recibido del padre y asumir que cambió su identidad.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Inputs carry owned data down and outputs communicate intent up. Shared services are useful across unrelated components, but should expose readonly state and explicit mutations.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Component communication and apply it in a production frontend?',
    shortAnswer: 'Inputs carry owned data down and outputs communicate intent up.',
    seniorAnswer:
      'Inputs carry owned data down and outputs communicate intent up. Shared services are useful across unrelated components, but should expose readonly state and explicit mutations. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Component communication sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Component communication?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Inputs carry owned data down and outputs communicate intent up.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Inputs carry owned data down and outputs communicate intent up. Shared services are useful across unrelated components, but should expose readonly state and explicit mutations. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'signal-inputs-outputs-and-model',
    title: 'Signal inputs, outputs and model',
    category: 'angular',
    moduleId: 'angular-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'input produce un valor readonly para el consumidor; output crea un canal de eventos tipado y model expone una edición con evento Change correspondiente.',
    objectives: [
      'Explicar el contrato de Signal inputs, outputs and model con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'input produce un valor readonly para el consumidor; output crea un canal de eventos tipado y model expone una edición con evento Change correspondiente. Declara readonly la referencia de estas APIs y separa values obligatorios de opcionales.',
      'Un alias cambia el nombre público del binding, no la variable que lees en el componente.',
    ],
    concepts: ['Signal inputs, outputs', 'model'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "readonly count = input(0);\nreadonly closed = output<void>();\nreadonly value = model('');\nclose() {\n  this.closed.emit();\n}",
        explanation:
          'input produce un valor readonly para el consumidor; output crea un canal de eventos tipado y model expone una edición con evento Change correspondiente. Declara readonly la referencia de estas APIs y separa values obligatorios de opcionales. Un alias cambia el nombre público del binding, no la variable que lees en el componente.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un alias cambia el nombre público del binding, no la variable que lees en el componente.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar effect para copiar automáticamente un input en otro signal sin definir qué ocurre cuando el usuario lo edita.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Signal APIs make component contracts explicit and typed. I avoid mirrored writable copies unless an edit-session policy clearly defines synchronization.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Signal inputs, outputs and model and apply it in a production frontend?',
    shortAnswer: 'Signal APIs make component contracts explicit and typed.',
    seniorAnswer:
      'Signal APIs make component contracts explicit and typed. I avoid mirrored writable copies unless an edit-session policy clearly defines synchronization. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Signal inputs, outputs and model sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Signal inputs, outputs and model?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Signal APIs make component contracts explicit and typed.',
        ],
        answer: 3,
        explanation:
          'Signal APIs make component contracts explicit and typed. I avoid mirrored writable copies unless an edit-session policy clearly defines synchronization. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'viewchild-contentchild-and-projection',
    title: 'ViewChild, ContentChild and projection',
    category: 'angular',
    moduleId: 'angular-fundamentals',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'Las view queries buscan en la vista del componente; content queries buscan contenido proyectado por el caller.',
    objectives: [
      'Explicar el contrato de ViewChild, ContentChild and projection con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Las view queries buscan en la vista del componente; content queries buscan contenido proyectado por el caller. Las versiones signal viewChild y contentChild actualizan su resultado reactivamente cuando una vista condicional cambia.',
      'ng-content define slots de proyección, pero el componente debe documentar qué puede proyectarse y cómo se maneja la accesibilidad.',
    ],
    concepts: ['ViewChild, ContentChild', 'projection'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'readonly editor = viewChild<ElementRef<HTMLInputElement>>(\'editor\');\nreadonly action = contentChild(ActionButton);\n// template: <ng-content select="[actions]" />',
        explanation:
          'Las view queries buscan en la vista del componente; content queries buscan contenido proyectado por el caller. Las versiones signal viewChild y contentChild actualizan su resultado reactivamente cuando una vista condicional cambia. ng-content define slots de proyección, pero el componente debe documentar qué puede proyectarse y cómo se maneja la accesibilidad.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: ng-content define slots de proyección, pero el componente debe documentar qué puede proyectarse y cómo se maneja la accesibilidad.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Esperar que ViewChild encuentre automáticamente elementos dentro del template privado de un componente hijo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'View queries inspect a component view, while content queries inspect projected content. Signal queries react to conditional views; neither is a shortcut through a child component boundary.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain ViewChild, ContentChild and projection and apply it in a production frontend?',
    shortAnswer:
      'View queries inspect a component view, while content queries inspect projected content.',
    seniorAnswer:
      'View queries inspect a component view, while content queries inspect projected content. Signal queries react to conditional views; neither is a shortcut through a child component boundary. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de ViewChild, ContentChild and projection sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes ViewChild, ContentChild and projection?',
        options: [
          'View queries inspect a component view, while content queries inspect projected content.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'View queries inspect a component view, while content queries inspect projected content. Signal queries react to conditional views; neither is a shortcut through a child component boundary. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'change-detection-and-onpush',
    title: 'Change detection and OnPush',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Change detection evalúa los bindings afectados y sincroniza el DOM.',
    objectives: [
      'Explicar el contrato de Change detection and OnPush con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Change detection evalúa los bindings afectados y sincroniza el DOM. OnPush reduce las comprobaciones de subárboles según inputs, eventos y dependencias reactivas, pero no elimina la actualización por eventos ni signals.',
      'Una mutación silenciosa de objetos compartidos puede dejar UI stale; usa referencias y ownership claros en lugar de detectChanges como parche permanente.',
    ],
    concepts: ['Change detection', 'OnPush'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'readonly users = signal<User[]>([]);\nactivate(id: number) {\n  this.users.update((list) =>\n    list.map((u) => (u.id === id ? { ...u, active: true } : u)),\n  );\n}',
        explanation:
          'Change detection evalúa los bindings afectados y sincroniza el DOM. OnPush reduce las comprobaciones de subárboles según inputs, eventos y dependencias reactivas, pero no elimina la actualización por eventos ni signals. Una mutación silenciosa de objetos compartidos puede dejar UI stale; usa referencias y ownership claros en lugar de detectChanges como parche permanente.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Una mutación silenciosa de objetos compartidos puede dejar UI stale; usa referencias y ownership claros en lugar de detectChanges como parche permanente.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Explicar OnPush como un modo que actualiza solo cuando cambia un input.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'OnPush is driven by more than input references: events and reactive dependencies also matter. I design explicit immutable updates rather than using manual detection to hide unclear ownership.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Change detection and OnPush and apply it in a production frontend?',
    shortAnswer:
      'OnPush is driven by more than input references: events and reactive dependencies also matter.',
    seniorAnswer:
      'OnPush is driven by more than input references: events and reactive dependencies also matter. I design explicit immutable updates rather than using manual detection to hide unclear ownership. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Change detection and OnPush sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Change detection and OnPush?',
        options: [
          'It automatically validates every external value at runtime.',
          'OnPush is driven by more than input references: events and reactive dependencies also matter.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'OnPush is driven by more than input references: events and reactive dependencies also matter. I design explicit immutable updates rather than using manual detection to hide unclear ownership. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'zone-js-and-zoneless-angular',
    title: 'Zone.js and zoneless Angular',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Zone.js intercepta tareas asíncronas para ayudar a Angular a saber cuándo comprobar cambios.',
    objectives: [
      'Explicar el contrato de Zone.js and zoneless Angular con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Zone.js intercepta tareas asíncronas para ayudar a Angular a saber cuándo comprobar cambios. Zoneless Angular usa notificaciones explícitas como signals, eventos y APIs del framework, reduciendo dependencias de ese patching global.',
      'La migración debe identificar estado mutable que no notifica y comprobar librerías que asumían NgZone.',
    ],
    concepts: ['Zone.js', 'zoneless Angular'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'readonly loading = signal(false);\nasync load() {\n  this.loading.set(true);\n  try {\n    await this.fetch();\n  } finally {\n    this.loading.set(false);\n  }\n}',
        explanation:
          'Zone.js intercepta tareas asíncronas para ayudar a Angular a saber cuándo comprobar cambios. Zoneless Angular usa notificaciones explícitas como signals, eventos y APIs del framework, reduciendo dependencias de ese patching global. La migración debe identificar estado mutable que no notifica y comprobar librerías que asumían NgZone.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: La migración debe identificar estado mutable que no notifica y comprobar librerías que asumían NgZone.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Pensar que retirar Zone.js convierte automáticamente todo estado mutable en reactivo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Zoneless change detection relies on explicit framework notifications. Signals work naturally, but legacy mutable fields and third-party assumptions must be reviewed during migration.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Zone.js and zoneless Angular and apply it in a production frontend?',
    shortAnswer: 'Zoneless change detection relies on explicit framework notifications.',
    seniorAnswer:
      'Zoneless change detection relies on explicit framework notifications. Signals work naturally, but legacy mutable fields and third-party assumptions must be reviewed during migration. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Zone.js and zoneless Angular sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Zone.js and zoneless Angular?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Zoneless change detection relies on explicit framework notifications.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Zoneless change detection relies on explicit framework notifications. Signals work naturally, but legacy mutable fields and third-party assumptions must be reviewed during migration. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'signals',
    title: 'Signals',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Una signal contiene un valor observable por Angular y sus dependencias.',
    objectives: [
      'Explicar el contrato de Signals con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una signal contiene un valor observable por Angular y sus dependencias. set reemplaza el valor y update calcula el siguiente desde el actual; ambos necesitan una actualización que respecte el equality configurado.',
      'Expón readonly signals para consumidores y reserva mutaciones para el owner del estado; esto simplifica tracing y pruebas.',
    ],
    concepts: ['Signals'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'private readonly _count = signal(0);\nreadonly count = this._count.asReadonly();\nincrement() {\n  this._count.update((value) => value + 1);\n}',
        explanation:
          'Una signal contiene un valor observable por Angular y sus dependencias. set reemplaza el valor y update calcula el siguiente desde el actual; ambos necesitan una actualización que respecte el equality configurado. Expón readonly signals para consumidores y reserva mutaciones para el owner del estado; esto simplifica tracing y pruebas.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Expón readonly signals para consumidores y reserva mutaciones para el owner del estado; esto simplifica tracing y pruebas.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Leer la signal sin invocarla en un template o mutar un objeto sin notificar un cambio.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Signals track value dependencies and make reactive updates explicit. I expose readonly selectors and keep write access with the state owner.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion: 'How would you explain Signals and apply it in a production frontend?',
    shortAnswer: 'Signals track value dependencies and make reactive updates explicit.',
    seniorAnswer:
      'Signals track value dependencies and make reactive updates explicit. I expose readonly selectors and keep write access with the state owner. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Signals sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Signals?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Signals track value dependencies and make reactive updates explicit.',
        ],
        answer: 3,
        explanation:
          'Signals track value dependencies and make reactive updates explicit. I expose readonly selectors and keep write access with the state owner. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'computed',
    title: 'computed',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'computed deriva un valor de signals y memoriza el resultado hasta que una dependencia cambia.',
    objectives: [
      'Explicar el contrato de computed con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'computed deriva un valor de signals y memoriza el resultado hasta que una dependencia cambia. Sus dependencias son dinámicas: solo se registran las leídas durante esa evaluación.',
      'Debe ser una transformación pura; no hagas requests, persistencia ni mutaciones dentro de una computed.',
    ],
    concepts: ['computed'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'readonly items = signal<Item[]>([]);\nreadonly total = computed(() =>\n  this.items().reduce((sum, item) => sum + item.price, 0),\n);',
        explanation:
          'computed deriva un valor de signals y memoriza el resultado hasta que una dependencia cambia. Sus dependencias son dinámicas: solo se registran las leídas durante esa evaluación. Debe ser una transformación pura; no hagas requests, persistencia ni mutaciones dentro de una computed.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Debe ser una transformación pura; no hagas requests, persistencia ni mutaciones dentro de una computed.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar effect para mantener un total que puede calcularse directamente con computed.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Computed signals derive memoized state with dynamic dependencies. I keep them pure and use them instead of synchronizing redundant writable state.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion: 'How would you explain computed and apply it in a production frontend?',
    shortAnswer: 'Computed signals derive memoized state with dynamic dependencies.',
    seniorAnswer:
      'Computed signals derive memoized state with dynamic dependencies. I keep them pure and use them instead of synchronizing redundant writable state. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de computed sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes computed?',
        options: [
          'Computed signals derive memoized state with dynamic dependencies.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Computed signals derive memoized state with dynamic dependencies. I keep them pure and use them instead of synchronizing redundant writable state. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'effect',
    title: 'effect',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'effect es un puente entre signals y sistemas imperativos como charts, almacenamiento o logging.',
    objectives: [
      'Explicar el contrato de effect con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'effect es un puente entre signals y sistemas imperativos como charts, almacenamiento o logging. Se reejecuta al cambiar dependencias y debe limpiar recursos creados en la ejecución anterior cuando corresponda.',
      'No es el mecanismo normal para propagar estado derivado: computed o un handler explícito suelen expresar mejor ese flujo.',
    ],
    concepts: ['effect'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'effect((onCleanup) => {\n  const id = setTimeout(() => log(this.query()), 300);\n  onCleanup(() => clearTimeout(id));\n});',
        explanation:
          'effect es un puente entre signals y sistemas imperativos como charts, almacenamiento o logging. Se reejecuta al cambiar dependencias y debe limpiar recursos creados en la ejecución anterior cuando corresponda. No es el mecanismo normal para propagar estado derivado: computed o un handler explícito suelen expresar mejor ese flujo.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No es el mecanismo normal para propagar estado derivado: computed o un handler explícito suelen expresar mejor ese flujo.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Crear ciclos de escritura entre effects o usarlo para coordinar cada evento de UI.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I reserve effects for imperative synchronization. Derived state belongs in computed selectors; resource-producing effects need cleanup.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion: 'How would you explain effect and apply it in a production frontend?',
    shortAnswer: 'I reserve effects for imperative synchronization.',
    seniorAnswer:
      'I reserve effects for imperative synchronization. Derived state belongs in computed selectors; resource-producing effects need cleanup. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de effect sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes effect?',
        options: [
          'It automatically validates every external value at runtime.',
          'I reserve effects for imperative synchronization.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I reserve effects for imperative synchronization. Derived state belongs in computed selectors; resource-producing effects need cleanup. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'linkedsignal',
    title: 'linkedSignal',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'linkedSignal modela estado editable que se reinicia o reconcilia al cambiar una fuente.',
    objectives: [
      'Explicar el contrato de linkedSignal con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'linkedSignal modela estado editable que se reinicia o reconcilia al cambiar una fuente. A diferencia de computed, permite set y update; a diferencia de dos signals con un effect, expresa la relación de dependencia directamente.',
      'Puede usar el valor anterior para conservar una selección si sigue siendo válida tras refrescar la lista.',
    ],
    concepts: ['linkedSignal'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'readonly selectedId = linkedSignal({\n  source: this.options,\n  computation: (options, previous) =>\n    options.some((o) => o.id === previous?.value)\n      ? previous!.value\n      : (options[0]?.id ?? null),\n});',
        explanation:
          'linkedSignal modela estado editable que se reinicia o reconcilia al cambiar una fuente. A diferencia de computed, permite set y update; a diferencia de dos signals con un effect, expresa la relación de dependencia directamente. Puede usar el valor anterior para conservar una selección si sigue siendo válida tras refrescar la lista.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Puede usar el valor anterior para conservar una selección si sigue siendo válida tras refrescar la lista.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Elegir linkedSignal para un valor que nunca necesita ser editado; computed es más simple en ese caso.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'linkedSignal is writable derived state. It is useful when a user selection should reconcile with refreshed options while preserving a still-valid previous value.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion: 'How would you explain linkedSignal and apply it in a production frontend?',
    shortAnswer: 'linkedSignal is writable derived state.',
    seniorAnswer:
      'linkedSignal is writable derived state. It is useful when a user selection should reconcile with refreshed options while preserving a still-valid previous value. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de linkedSignal sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes linkedSignal?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'linkedSignal is writable derived state.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'linkedSignal is writable derived state. It is useful when a user selection should reconcile with refreshed options while preserving a still-valid previous value. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'signal-equality',
    title: 'Signal equality',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Por defecto una signal detecta cambios con Object.is.',
    objectives: [
      'Explicar el contrato de Signal equality con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Por defecto una signal detecta cambios con Object.is. Una equality personalizada puede evitar recomputaciones, pero una comparación demasiado amplia oculta cambios importantes y una deep comparison puede costar más que actualizar la UI.',
      'Define la semántica del dato antes de optimizar y mide escenarios representativos.',
    ],
    concepts: ['Signal equality'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "readonly filters = signal(\n  { query: '', page: 1 },\n  {\n    equal: (a, b) => a.query === b.query && a.page === b.page,\n  },\n);",
        explanation:
          'Por defecto una signal detecta cambios con Object.is. Una equality personalizada puede evitar recomputaciones, pero una comparación demasiado amplia oculta cambios importantes y una deep comparison puede costar más que actualizar la UI. Define la semántica del dato antes de optimizar y mide escenarios representativos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Define la semántica del dato antes de optimizar y mide escenarios representativos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Ignorar una propiedad utilizada por la UI dentro del equality y crear estado stale.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Equality controls which updates propagate. A custom comparator must preserve every semantically relevant change; deep comparisons have their own performance cost.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Signal equality and apply it in a production frontend?',
    shortAnswer: 'Equality controls which updates propagate.',
    seniorAnswer:
      'Equality controls which updates propagate. A custom comparator must preserve every semantically relevant change; deep comparisons have their own performance cost. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Signal equality sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Signal equality?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Equality controls which updates propagate.',
        ],
        answer: 3,
        explanation:
          'Equality controls which updates propagate. A custom comparator must preserve every semantically relevant change; deep comparisons have their own performance cost. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'rxjs-interop-with-signals',
    title: 'RxJS interop with signals',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'toSignal convierte un Observable en una lectura de estado y necesita una política inicial antes de la primera emisión.',
    objectives: [
      'Explicar el contrato de RxJS interop with signals con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'toSignal convierte un Observable en una lectura de estado y necesita una política inicial antes de la primera emisión. toObservable expone una signal como stream, útil para pipelines de búsqueda y cancellation.',
      'Mantén una única suscripción por conversión y entiende que errors y completion del stream no son simplemente un valor extra de UI.',
    ],
    concepts: ['RxJS interop with signals'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "readonly query = signal('');\nreadonly results = toSignal(\n  toObservable(this.query).pipe(\n    debounceTime(250),\n    switchMap((q) => this.api.search(q)),\n  ),\n  { initialValue: [] },\n);",
        explanation:
          'toSignal convierte un Observable en una lectura de estado y necesita una política inicial antes de la primera emisión. toObservable expone una signal como stream, útil para pipelines de búsqueda y cancellation. Mantén una única suscripción por conversión y entiende que errors y completion del stream no son simplemente un valor extra de UI.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Mantén una única suscripción por conversión y entiende que errors y completion del stream no son simplemente un valor extra de UI.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Crear toSignal repetidamente dentro de un getter o ignorar la política de errores del stream.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Signals are good for synchronous state reads; RxJS models asynchronous events and cancellation. Interop should create stable subscriptions with explicit initial and error behavior.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain RxJS interop with signals and apply it in a production frontend?',
    shortAnswer:
      'Signals are good for synchronous state reads; RxJS models asynchronous events and cancellation.',
    seniorAnswer:
      'Signals are good for synchronous state reads; RxJS models asynchronous events and cancellation. Interop should create stable subscriptions with explicit initial and error behavior. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de RxJS interop with signals sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes RxJS interop with signals?',
        options: [
          'Signals are good for synchronous state reads; RxJS models asynchronous events and cancellation.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Signals are good for synchronous state reads; RxJS models asynchronous events and cancellation. Interop should create stable subscriptions with explicit initial and error behavior. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'reactive-forms-and-template-driven-forms',
    title: 'Reactive Forms and template-driven forms',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Reactive Forms ofrece un modelo explícito de controles, validators y streams; template-driven forms usa directivas como ngModel para formularios pequeños.',
    objectives: [
      'Explicar el contrato de Reactive Forms and template-driven forms con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Reactive Forms ofrece un modelo explícito de controles, validators y streams; template-driven forms usa directivas como ngModel para formularios pequeños. Debes conocer ambos en entrevistas y migraciones legacy.',
      'En código moderno de esta aplicación se favorecen signals y APIs actuales, sin fingir que los modelos legacy dejaron de existir.',
    ],
    concepts: ['Reactive Forms', 'template-driven forms'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "const form = new FormGroup({\n  email: new FormControl('', { nonNullable: true }),\n});\nform.controls.email.valueChanges.subscribe((value) =>\n  console.log(value),\n);",
        explanation:
          'Reactive Forms ofrece un modelo explícito de controles, validators y streams; template-driven forms usa directivas como ngModel para formularios pequeños. Debes conocer ambos en entrevistas y migraciones legacy. En código moderno de esta aplicación se favorecen signals y APIs actuales, sin fingir que los modelos legacy dejaron de existir.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: En código moderno de esta aplicación se favorecen signals y APIs actuales, sin fingir que los modelos legacy dejaron de existir.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir value con getRawValue: los controles disabled se excluyen del primero.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Reactive Forms exposes an explicit control model; template-driven forms favors template declarations. I choose based on complexity and maintenance context, and understand disabled-value semantics.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Reactive Forms and template-driven forms and apply it in a production frontend?',
    shortAnswer:
      'Reactive Forms exposes an explicit control model; template-driven forms favors template declarations.',
    seniorAnswer:
      'Reactive Forms exposes an explicit control model; template-driven forms favors template declarations. I choose based on complexity and maintenance context, and understand disabled-value semantics. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Reactive Forms and template-driven forms sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Reactive Forms and template-driven forms?',
        options: [
          'It automatically validates every external value at runtime.',
          'Reactive Forms exposes an explicit control model; template-driven forms favors template declarations.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Reactive Forms exposes an explicit control model; template-driven forms favors template declarations. I choose based on complexity and maintenance context, and understand disabled-value semantics. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'signal-forms-in-angular-22',
    title: 'Signal Forms in Angular 22',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'La instalación de esta aplicación usa Angular 22.3.3, donde form y las APIs públicas de Signal Forms están disponibles en @angular/forms/signals.',
    objectives: [
      'Explicar el contrato de Signal Forms in Angular 22 con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'La instalación de esta aplicación usa Angular 22.3.3, donde form y las APIs públicas de Signal Forms están disponibles en @angular/forms/signals. El backing model signal contiene los valores, y el field tree expone validación, touched y disabled.',
      'Verifica la documentación y las anotaciones de tu versión antes de migrar: el API experimental WebMCP es un mecanismo distinto y no cambia el estado de todo Signal Forms.',
    ],
    concepts: ['Signal Forms in Angular 22'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "import {\n  form,\n  required,\n  email,\n  FormField,\n} from '@angular/forms/signals';\n\nreadonly values = signal({ email: '' });\nreadonly fields = form(this.values, (path) => {\n  required(path.email);\n  email(path.email);\n});",
        explanation:
          'La instalación de esta aplicación usa Angular 22.3.3, donde form y las APIs públicas de Signal Forms están disponibles en @angular/forms/signals. El backing model signal contiene los valores, y el field tree expone validación, touched y disabled. Verifica la documentación y las anotaciones de tu versión antes de migrar: el API experimental WebMCP es un mecanismo distinto y no cambia el estado de todo Signal Forms.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Verifica la documentación y las anotaciones de tu versión antes de migrar: el API experimental WebMCP es un mecanismo distinto y no cambia el estado de todo Signal Forms.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar documentación de una versión diferente o tratar el field tree como una segunda copia de todos los valores.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Signal Forms separates model values from field state. I verify the installed Angular version and bind controls through its supported field directive rather than duplicating form values.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Signal Forms in Angular 22 and apply it in a production frontend?',
    shortAnswer: 'Signal Forms separates model values from field state.',
    seniorAnswer:
      'Signal Forms separates model values from field state. I verify the installed Angular version and bind controls through its supported field directive rather than duplicating form values. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Signal Forms in Angular 22 sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Signal Forms in Angular 22?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Signal Forms separates model values from field state.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Signal Forms separates model values from field state. I verify the installed Angular version and bind controls through its supported field directive rather than duplicating form values. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Angular Signal Forms overview',
        url: 'https://angular.dev/guide/forms/signals/overview',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'custom-and-asynchronous-validators',
    title: 'Custom and asynchronous validators',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Un validator síncrono devuelve errores o null según el contrato del sistema de forms; no modifica otros controles como efecto secundario.',
    objectives: [
      'Explicar el contrato de Custom and asynchronous validators con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un validator síncrono devuelve errores o null según el contrato del sistema de forms; no modifica otros controles como efecto secundario. Los async validators deben manejar cancellation, pending y errores de transporte sin bloquear para siempre el formulario.',
      'Validar disponibilidad de un nombre en el cliente no reemplaza una constraint del servidor.',
    ],
    concepts: ['Custom', 'asynchronous validators'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "const matching = (group: AbstractControl) =>\n  group.get('password')?.value === group.get('confirm')?.value\n    ? null\n    : { mismatch: true };",
        explanation:
          'Un validator síncrono devuelve errores o null según el contrato del sistema de forms; no modifica otros controles como efecto secundario. Los async validators deben manejar cancellation, pending y errores de transporte sin bloquear para siempre el formulario. Validar disponibilidad de un nombre en el cliente no reemplaza una constraint del servidor.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Validar disponibilidad de un nombre en el cliente no reemplaza una constraint del servidor.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Hacer requests en un validator síncrono o devolver una Promise que nunca termina.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Validators should be pure and predictable. Async checks need pending, cancellation and error policies, while server constraints remain the final authority.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Custom and asynchronous validators and apply it in a production frontend?',
    shortAnswer: 'Validators should be pure and predictable.',
    seniorAnswer:
      'Validators should be pure and predictable. Async checks need pending, cancellation and error policies, while server constraints remain the final authority. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Custom and asynchronous validators sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Custom and asynchronous validators?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Validators should be pure and predictable.',
        ],
        answer: 3,
        explanation:
          'Validators should be pure and predictable. Async checks need pending, cancellation and error policies, while server constraints remain the final authority. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'dynamic-forms-and-controlvalueaccessor',
    title: 'Dynamic forms and ControlValueAccessor',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Dynamic forms construye campos a partir de un schema o de datos del dominio; conserva IDs estables para no perder foco y estado.',
    objectives: [
      'Explicar el contrato de Dynamic forms and ControlValueAccessor con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Dynamic forms construye campos a partir de un schema o de datos del dominio; conserva IDs estables para no perder foco y estado. ControlValueAccessor conecta un control personalizado con Reactive Forms mediante writeValue, callbacks change/touched y disabled.',
      'No debe emitir onChange como consecuencia de writeValue, porque eso crea feedback loops.',
    ],
    concepts: ['Dynamic forms', 'ControlValueAccessor'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'writeValue(value: string): void {\n  this.value = value;\n}\nregisterOnChange(fn: (value: string) => void): void {\n  this.onChange = fn;\n}\nuserChanged(value: string): void {\n  this.value = value;\n  this.onChange(value);\n}',
        explanation:
          'Dynamic forms construye campos a partir de un schema o de datos del dominio; conserva IDs estables para no perder foco y estado. ControlValueAccessor conecta un control personalizado con Reactive Forms mediante writeValue, callbacks change/touched y disabled. No debe emitir onChange como consecuencia de writeValue, porque eso crea feedback loops.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No debe emitir onChange como consecuencia de writeValue, porque eso crea feedback loops.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Llamar onChange desde writeValue o olvidar reportar touched y disabled.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'A custom control must distinguish model writes from user changes. Stable identity matters in dynamic forms, and the control must implement value, touched and disabled contracts.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Dynamic forms and ControlValueAccessor and apply it in a production frontend?',
    shortAnswer: 'A custom control must distinguish model writes from user changes.',
    seniorAnswer:
      'A custom control must distinguish model writes from user changes. Stable identity matters in dynamic forms, and the control must implement value, touched and disabled contracts. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Dynamic forms and ControlValueAccessor sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Dynamic forms and ControlValueAccessor?',
        options: [
          'A custom control must distinguish model writes from user changes.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'A custom control must distinguish model writes from user changes. Stable identity matters in dynamic forms, and the control must implement value, touched and disabled contracts. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'angular-router-guards-and-resolvers',
    title: 'Angular Router, guards and resolvers',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'El Router mapea URLs a estados de pantalla y puede lazy-load features.',
    objectives: [
      'Explicar el contrato de Angular Router, guards and resolvers con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El Router mapea URLs a estados de pantalla y puede lazy-load features. Guards controlan navegación en el cliente y resolvers preparan datos, pero ninguno sustituye autorización del backend.',
      'Evita bloquear toda la navegación por datos secundarios; usa loading states y define errores y redirects de forma explícita.',
    ],
    concepts: ['Angular Router, guards', 'resolvers'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "export const authGuard: CanActivateFn = () =>\n  inject(AuthState).loggedIn() ||\n  inject(Router).createUrlTree(['/login']);",
        explanation:
          'El Router mapea URLs a estados de pantalla y puede lazy-load features. Guards controlan navegación en el cliente y resolvers preparan datos, pero ninguno sustituye autorización del backend. Evita bloquear toda la navegación por datos secundarios; usa loading states y define errores y redirects de forma explícita.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Evita bloquear toda la navegación por datos secundarios; usa loading states y define errores y redirects de forma explícita.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Retornar false y además navegar manualmente, o usar un guard como límite de seguridad.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Routing maps URL state to UI state. Guards improve navigation behavior but are not authorization boundaries; resolvers should load only data that justifies delaying navigation.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Angular Router, guards and resolvers and apply it in a production frontend?',
    shortAnswer: 'Routing maps URL state to UI state.',
    seniorAnswer:
      'Routing maps URL state to UI state. Guards improve navigation behavior but are not authorization boundaries; resolvers should load only data that justifies delaying navigation. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Angular Router, guards and resolvers sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Angular Router, guards and resolvers?',
        options: [
          'It automatically validates every external value at runtime.',
          'Routing maps URL state to UI state.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Routing maps URL state to UI state. Guards improve navigation behavior but are not authorization boundaries; resolvers should load only data that justifies delaying navigation. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'httpclient-and-http-interceptors',
    title: 'HttpClient and HTTP interceptors',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'HttpClient retorna Observables cold: la request se inicia al subscribirse.',
    objectives: [
      'Explicar el contrato de HttpClient and HTTP interceptors con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'HttpClient retorna Observables cold: la request se inicia al subscribirse. Los interceptors funcionales pueden agregar auth, tracing o errores comunes; clona requests porque sus propiedades son inmutables.',
      'Una política de refresh token debe coordinar requests concurrentes y no enviar credenciales a origins ajenos.',
    ],
    concepts: ['HttpClient', 'HTTP interceptors'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "export const auth: HttpInterceptorFn = (request, next) => {\n  const token = inject(AuthState).token();\n  return next(\n    token\n      ? request.clone({\n          setHeaders: { Authorization: 'Bearer ' + token },\n        })\n      : request,\n  );\n};",
        explanation:
          'HttpClient retorna Observables cold: la request se inicia al subscribirse. Los interceptors funcionales pueden agregar auth, tracing o errores comunes; clona requests porque sus propiedades son inmutables. Una política de refresh token debe coordinar requests concurrentes y no enviar credenciales a origins ajenos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Una política de refresh token debe coordinar requests concurrentes y no enviar credenciales a origins ajenos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Hacer varias subscriptions involuntarias a la misma request o agregar tokens a cualquier URL.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'HttpClient requests are cold and interceptors compose cross-cutting behavior. I clone requests, limit credential scope, and coordinate refresh flows instead of retrying blindly.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain HttpClient and HTTP interceptors and apply it in a production frontend?',
    shortAnswer: 'HttpClient requests are cold and interceptors compose cross-cutting behavior.',
    seniorAnswer:
      'HttpClient requests are cold and interceptors compose cross-cutting behavior. I clone requests, limit credential scope, and coordinate refresh flows instead of retrying blindly. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de HttpClient and HTTP interceptors sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes HttpClient and HTTP interceptors?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'HttpClient requests are cold and interceptors compose cross-cutting behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'HttpClient requests are cold and interceptors compose cross-cutting behavior. I clone requests, limit credential scope, and coordinate refresh flows instead of retrying blindly. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'lazy-loading-and-deferred-views',
    title: 'Lazy loading and deferred views',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Lazy routes separan código por feature y se cargan cuando una navegación lo necesita.',
    objectives: [
      'Explicar el contrato de Lazy loading and deferred views con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Lazy routes separan código por feature y se cargan cuando una navegación lo necesita. @defer separa una parte del template según triggers y requiere placeholders, loading y error adecuados.',
      'No son equivalentes a server-side streaming ni una solución universal: evita diferir contenido crítico visible de inmediato.',
    ],
    concepts: ['Lazy loading', 'deferred views'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "const routes = [\n  {\n    path: 'reports',\n    loadComponent: () =>\n      import('./reports').then((module) => module.Reports),\n  },\n];",
        explanation:
          'Lazy routes separan código por feature y se cargan cuando una navegación lo necesita. @defer separa una parte del template según triggers y requiere placeholders, loading y error adecuados. No son equivalentes a server-side streaming ni una solución universal: evita diferir contenido crítico visible de inmediato.',
      },
      {
        title: 'Deferred template',
        language: 'html',
        code: '@defer (on viewport) {\n  <heavy-chart />\n} @placeholder {\n  <chart-skeleton />\n}',
        explanation:
          'La ruta carga el componente bajo demanda. En el template, @defer espera a que el contenido entre en el viewport y muestra un placeholder mientras tanto.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No son equivalentes a server-side streaming ni una solución universal: evita diferir contenido crítico visible de inmediato.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Medir solo el bundle inicial e ignorar el tiempo de carga y las requests de las rutas más usadas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Lazy routes and deferred views split different UI boundaries. I measure both initial delivery and the user-visible cost of loading a feature later.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Lazy loading and deferred views and apply it in a production frontend?',
    shortAnswer: 'Lazy routes and deferred views split different UI boundaries.',
    seniorAnswer:
      'Lazy routes and deferred views split different UI boundaries. I measure both initial delivery and the user-visible cost of loading a feature later. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Lazy loading and deferred views sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Lazy loading and deferred views?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Lazy routes and deferred views split different UI boundaries.',
        ],
        answer: 3,
        explanation:
          'Lazy routes and deferred views split different UI boundaries. I measure both initial delivery and the user-visible cost of loading a feature later. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'dynamic-components',
    title: 'Dynamic components',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Los componentes dinámicos permiten cargar contenido según configuración, pero deben conservar contratos claros y ownership de providers.',
    objectives: [
      'Explicar el contrato de Dynamic components con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Los componentes dinámicos permiten cargar contenido según configuración, pero deben conservar contratos claros y ownership de providers. Angular ofrece NgComponentOutlet y creación programática mediante ViewContainerRef; no necesitan construir HTML arbitrario.',
      'Define cleanup, inputs, outputs y una política de componentes permitidos antes de usar esta capacidad para un plugin system.',
    ],
    concepts: ['Dynamic components'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "readonly host = viewChild.required('host', {\n  read: ViewContainerRef,\n});\nopen() {\n  const ref = this.host().createComponent(Details);\n  ref.setInput('id', 42);\n}",
        explanation:
          'Los componentes dinámicos permiten cargar contenido según configuración, pero deben conservar contratos claros y ownership de providers. Angular ofrece NgComponentOutlet y creación programática mediante ViewContainerRef; no necesitan construir HTML arbitrario. Define cleanup, inputs, outputs y una política de componentes permitidos antes de usar esta capacidad para un plugin system.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Define cleanup, inputs, outputs y una política de componentes permitidos antes de usar esta capacidad para un plugin system.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Mantener ComponentRefs creados sin destruirlos al cambiar de pantalla.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Dynamic components need explicit lifecycle and provider ownership. I use a typed component registry instead of arbitrary HTML or unchecked configuration.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Dynamic components and apply it in a production frontend?',
    shortAnswer: 'Dynamic components need explicit lifecycle and provider ownership.',
    seniorAnswer:
      'Dynamic components need explicit lifecycle and provider ownership. I use a typed component registry instead of arbitrary HTML or unchecked configuration. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Dynamic components sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Dynamic components?',
        options: [
          'Dynamic components need explicit lifecycle and provider ownership.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Dynamic components need explicit lifecycle and provider ownership. I use a typed component registry instead of arbitrary HTML or unchecked configuration. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'custom-directives',
    title: 'Custom directives',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una directiva encapsula comportamiento reutilizable asociado a un elemento o a un patrón de template.',
    objectives: [
      'Explicar el contrato de Custom directives con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una directiva encapsula comportamiento reutilizable asociado a un elemento o a un patrón de template. Puede usar inputs y host bindings para expresar el contrato sin duplicar componentes visuales.',
      'Evita acceso directo a DOM cuando un binding expresa lo mismo; limpia listeners y usa abstracciones compatibles con SSR cuando corresponda.',
    ],
    concepts: ['Custom directives'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "@Directive({\n  selector: '[appHighlight]',\n  host: { '[class.highlight]': 'enabled()' },\n})\nexport class Highlight {\n  readonly enabled = input(true);\n}",
        explanation:
          'Una directiva encapsula comportamiento reutilizable asociado a un elemento o a un patrón de template. Puede usar inputs y host bindings para expresar el contrato sin duplicar componentes visuales. Evita acceso directo a DOM cuando un binding expresa lo mismo; limpia listeners y usa abstracciones compatibles con SSR cuando corresponda.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Evita acceso directo a DOM cuando un binding expresa lo mismo; limpia listeners y usa abstracciones compatibles con SSR cuando corresponda.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Esconder reglas de negocio complejas en una directiva de presentación.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Directives are useful for reusable element behavior. I keep business rules outside presentation directives and prefer declarative host bindings over unnecessary DOM mutation.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Custom directives and apply it in a production frontend?',
    shortAnswer: 'Directives are useful for reusable element behavior.',
    seniorAnswer:
      'Directives are useful for reusable element behavior. I keep business rules outside presentation directives and prefer declarative host bindings over unnecessary DOM mutation. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Custom directives sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Custom directives?',
        options: [
          'It automatically validates every external value at runtime.',
          'Directives are useful for reusable element behavior.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Directives are useful for reusable element behavior. I keep business rules outside presentation directives and prefer declarative host bindings over unnecessary DOM mutation. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'custom-pipes-pure-and-impure',
    title: 'Custom pipes, pure and impure',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Un pipe pure se recalcula cuando cambian sus entradas por referencia o valor, no por cualquier mutación interna.',
    objectives: [
      'Explicar el contrato de Custom pipes, pure and impure con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un pipe pure se recalcula cuando cambian sus entradas por referencia o valor, no por cualquier mutación interna. Un pipe impure puede ejecutarse con mucha frecuencia y debe ser realmente barato.',
      'Para formatos simples usa pipes; para estado derivado complejo usa computed o selectors y evita filtrar una gran colección en cada comprobación.',
    ],
    concepts: ['Custom pipes, pure', 'impure'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "@Pipe({ name: 'initials' })\nexport class Initials implements PipeTransform {\n  transform(name: string): string {\n    return name\n      .split(' ')\n      .map((x) => x[0])\n      .join('');\n  }\n}",
        explanation:
          'Un pipe pure se recalcula cuando cambian sus entradas por referencia o valor, no por cualquier mutación interna. Un pipe impure puede ejecutarse con mucha frecuencia y debe ser realmente barato. Para formatos simples usa pipes; para estado derivado complejo usa computed o selectors y evita filtrar una gran colección en cada comprobación.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para formatos simples usa pipes; para estado derivado complejo usa computed o selectors y evita filtrar una gran colección en cada comprobación.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Hacer requests dentro de un pipe o usar pure:false para ocultar mutaciones de estado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Pure pipes depend on changed inputs; impure pipes can run frequently. Expensive collection derivation belongs in memoized state rather than repeated formatting work.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Custom pipes, pure and impure and apply it in a production frontend?',
    shortAnswer: 'Pure pipes depend on changed inputs; impure pipes can run frequently.',
    seniorAnswer:
      'Pure pipes depend on changed inputs; impure pipes can run frequently. Expensive collection derivation belongs in memoized state rather than repeated formatting work. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Custom pipes, pure and impure sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Custom pipes, pure and impure?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Pure pipes depend on changed inputs; impure pipes can run frequently.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Pure pipes depend on changed inputs; impure pipes can run frequently. Expensive collection derivation belongs in memoized state rather than repeated formatting work. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'angular-material-and-angular-cdk',
    title: 'Angular Material and Angular CDK',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Material aporta componentes visuales con comportamiento accesible, y CDK ofrece primitivas de interacción sin imponer una apariencia completa.',
    objectives: [
      'Explicar el contrato de Angular Material and Angular CDK con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Material aporta componentes visuales con comportamiento accesible, y CDK ofrece primitivas de interacción sin imponer una apariencia completa. Usa los tokens de tema y las APIs documentadas en vez de selectores profundos frágiles.',
      'La accesibilidad no termina al importar Material: labels, foco, contraste y flujo de teclado siguen siendo responsabilidad de la aplicación.',
    ],
    concepts: ['Angular Material', 'Angular CDK'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "import { MatDialog } from '@angular/material/dialog';\n\nprivate readonly dialog = inject(MatDialog);\nopen() {\n  this.dialog.open(DetailsDialog, { restoreFocus: true });\n}",
        explanation:
          'Material aporta componentes visuales con comportamiento accesible, y CDK ofrece primitivas de interacción sin imponer una apariencia completa. Usa los tokens de tema y las APIs documentadas en vez de selectores profundos frágiles. La accesibilidad no termina al importar Material: labels, foco, contraste y flujo de teclado siguen siendo responsabilidad de la aplicación.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: La accesibilidad no termina al importar Material: labels, foco, contraste y flujo de teclado siguen siendo responsabilidad de la aplicación.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Modificar elementos internos por clases privadas y asumir que sobrevivirán una actualización de versión.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Material provides themed accessible components; CDK provides lower-level interaction primitives. Application-level labeling, focus flow and contrast still need verification.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Angular Material and Angular CDK and apply it in a production frontend?',
    shortAnswer:
      'Material provides themed accessible components; CDK provides lower-level interaction primitives.',
    seniorAnswer:
      'Material provides themed accessible components; CDK provides lower-level interaction primitives. Application-level labeling, focus flow and contrast still need verification. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Angular Material and Angular CDK sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Angular Material and Angular CDK?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Material provides themed accessible components; CDK provides lower-level interaction primitives.',
        ],
        answer: 3,
        explanation:
          'Material provides themed accessible components; CDK provides lower-level interaction primitives. Application-level labeling, focus flow and contrast still need verification. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'virtual-scrolling',
    title: 'Virtual scrolling',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Virtual scrolling renderiza un subconjunto visible y reduce nodos DOM, pero no reduce automáticamente el coste de descargar todos los datos.',
    objectives: [
      'Explicar el contrato de Virtual scrolling con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Virtual scrolling renderiza un subconjunto visible y reduce nodos DOM, pero no reduce automáticamente el coste de descargar todos los datos. Item size, IDs estables y estrategias de alturas variables importan para que el scroll no salte.',
      'Combina virtualización con paginación o carga incremental cuando el dataset es muy grande.',
    ],
    concepts: ['Virtual scrolling'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: '// template: <cdk-virtual-scroll-viewport itemSize="48">\n// <div *cdkVirtualFor="let row of rows; trackBy: trackId">{{row.name}}</div>\n// </cdk-virtual-scroll-viewport>',
        explanation:
          'Virtual scrolling renderiza un subconjunto visible y reduce nodos DOM, pero no reduce automáticamente el coste de descargar todos los datos. Item size, IDs estables y estrategias de alturas variables importan para que el scroll no salte. Combina virtualización con paginación o carga incremental cuando el dataset es muy grande.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Combina virtualización con paginación o carga incremental cuando el dataset es muy grande.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir virtualizar el DOM con resolver consumo de memoria o requests masivas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Virtualization limits rendered DOM, not necessarily loaded data. Stable identity and sizing matter; large datasets may also need server-side pagination.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Virtual scrolling and apply it in a production frontend?',
    shortAnswer: 'Virtualization limits rendered DOM, not necessarily loaded data.',
    seniorAnswer:
      'Virtualization limits rendered DOM, not necessarily loaded data. Stable identity and sizing matter; large datasets may also need server-side pagination. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Virtual scrolling sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Virtual scrolling?',
        options: [
          'Virtualization limits rendered DOM, not necessarily loaded data.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Virtualization limits rendered DOM, not necessarily loaded data. Stable identity and sizing matter; large datasets may also need server-side pagination. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'ssr-and-hydration',
    title: 'SSR and hydration',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'SSR genera HTML inicial en el servidor; hydration conecta Angular con ese HTML sin recrear todo el árbol.',
    objectives: [
      'Explicar el contrato de SSR and hydration con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'SSR genera HTML inicial en el servidor; hydration conecta Angular con ese HTML sin recrear todo el árbol. Evita acceder a window, localStorage o DOM durante código que también corre en servidor.',
      'Datos inconsistentes entre servidor y cliente pueden provocar mismatches, por lo que necesitas una estrategia coherente de transferencia de estado y rendering.',
    ],
    concepts: ['SSR', 'hydration'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'afterNextRender(() => {\n  /* browser-only DOM work */\n});\n// Prefer HttpClient transfer caching for eligible SSR requests.',
        explanation:
          'SSR genera HTML inicial en el servidor; hydration conecta Angular con ese HTML sin recrear todo el árbol. Evita acceder a window, localStorage o DOM durante código que también corre en servidor. Datos inconsistentes entre servidor y cliente pueden provocar mismatches, por lo que necesitas una estrategia coherente de transferencia de estado y rendering.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Datos inconsistentes entre servidor y cliente pueden provocar mismatches, por lo que necesitas una estrategia coherente de transferencia de estado y rendering.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Acceder a window en el constructor de un componente usado en SSR.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'SSR improves initial HTML delivery; hydration reuses it on the client. Browser-only APIs and inconsistent server-client data can break hydration.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain SSR and hydration and apply it in a production frontend?',
    shortAnswer: 'SSR improves initial HTML delivery; hydration reuses it on the client.',
    seniorAnswer:
      'SSR improves initial HTML delivery; hydration reuses it on the client. Browser-only APIs and inconsistent server-client data can break hydration. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de SSR and hydration sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes SSR and hydration?',
        options: [
          'It automatically validates every external value at runtime.',
          'SSR improves initial HTML delivery; hydration reuses it on the client.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'SSR improves initial HTML delivery; hydration reuses it on the client. Browser-only APIs and inconsistent server-client data can break hydration. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'angular-performance-optimization',
    title: 'Angular performance optimization',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Optimiza después de medir: identifica long tasks, render repetido, transferencias y bundle cost.',
    objectives: [
      'Explicar el contrato de Angular performance optimization con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Optimiza después de medir: identifica long tasks, render repetido, transferencias y bundle cost. Signals y OnPush ayudan a limitar trabajo reactivo, pero una computed con un algoritmo caro sigue siendo cara.',
      'Usa lazy loading, IDs estables, virtualización y APIs de profiling para atacar el cuello de botella real.',
    ],
    concepts: ['Angular performance optimization'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'readonly visible = computed(() =>\n  this.items().filter((item) => item.active),\n);',
        explanation:
          'Optimiza después de medir: identifica long tasks, render repetido, transferencias y bundle cost. Signals y OnPush ayudan a limitar trabajo reactivo, pero una computed con un algoritmo caro sigue siendo cara. Usa lazy loading, IDs estables, virtualización y APIs de profiling para atacar el cuello de botella real.',
      },
      {
        title: 'Track rendered items',
        language: 'html',
        code: '@for (item of items(); track item.id) {\n  <app-item [item]="item" />\n}',
        explanation:
          'track item.id conserva la identidad de los elementos al actualizar la lista y permite reutilizar sus vistas.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Usa lazy loading, IDs estables, virtualización y APIs de profiling para atacar el cuello de botella real.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Agregar memoización y caches por intuición sin medir invalidación, memoria y tiempo de interacción.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I profile before optimizing. Reactive APIs help scheduling, but algorithm cost, DOM volume and delivery size still determine user-visible performance.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Angular performance optimization and apply it in a production frontend?',
    shortAnswer: 'I profile before optimizing.',
    seniorAnswer:
      'I profile before optimizing. Reactive APIs help scheduling, but algorithm cost, DOM volume and delivery size still determine user-visible performance. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Angular performance optimization sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Angular performance optimization?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I profile before optimizing.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I profile before optimizing. Reactive APIs help scheduling, but algorithm cost, DOM volume and delivery size still determine user-visible performance. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'angular-security',
    title: 'Angular security',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Angular escapa interpolaciones y sanitiza varios contextos, pero no hace seguro todo HTML externo ni todas las URLs.',
    objectives: [
      'Explicar el contrato de Angular security con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Angular escapa interpolaciones y sanitiza varios contextos, pero no hace seguro todo HTML externo ni todas las URLs. No uses bypassSecurityTrustHtml sobre datos no confiables.',
      'Auth guards son UI behavior; la autorización, validación y protección de datos deben imponerse también en el backend.',
    ],
    concepts: ['Angular security'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: '// Preferred: <p>{{userText}}</p>\n// Never blindly trust: bypassSecurityTrustHtml(externalHtml)',
        explanation:
          'Angular escapa interpolaciones y sanitiza varios contextos, pero no hace seguro todo HTML externo ni todas las URLs. No uses bypassSecurityTrustHtml sobre datos no confiables. Auth guards son UI behavior; la autorización, validación y protección de datos deben imponerse también en el backend.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Auth guards son UI behavior; la autorización, validación y protección de datos deben imponerse también en el backend.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Tratar sanitización del framework como autorización del servidor o como una política completa de HTML.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Angular provides contextual protections, not complete application security. I avoid bypass APIs for untrusted data and enforce authorization on the server.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Angular security and apply it in a production frontend?',
    shortAnswer: 'Angular provides contextual protections, not complete application security.',
    seniorAnswer:
      'Angular provides contextual protections, not complete application security. I avoid bypass APIs for untrusted data and enforce authorization on the server. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Angular security sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Angular security?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Angular provides contextual protections, not complete application security.',
        ],
        answer: 3,
        explanation:
          'Angular provides contextual protections, not complete application security. I avoid bypass APIs for untrusted data and enforce authorization on the server. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'angular-accessibility',
    title: 'Angular accessibility',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Estructura semántica, nombres accesibles y foco predecible hacen que la aplicación sea usable sin mouse.',
    objectives: [
      'Explicar el contrato de Angular accessibility con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Estructura semántica, nombres accesibles y foco predecible hacen que la aplicación sea usable sin mouse. Los componentes dinámicos deben anunciar estados importantes y restaurar foco tras un diálogo.',
      'Usa pruebas manuales de teclado junto a automatización: un checker no sabe si el orden y las instrucciones son comprensibles.',
    ],
    concepts: ['Angular accessibility'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: '// <button type="button" aria-label="Close dialog">...</button>\n// <p role="status">Results loaded</p>\n// <main id="main-content" tabindex="-1">...</main>',
        explanation:
          'Estructura semántica, nombres accesibles y foco predecible hacen que la aplicación sea usable sin mouse. Los componentes dinámicos deben anunciar estados importantes y restaurar foco tras un diálogo. Usa pruebas manuales de teclado junto a automatización: un checker no sabe si el orden y las instrucciones son comprensibles.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Usa pruebas manuales de teclado junto a automatización: un checker no sabe si el orden y las instrucciones son comprensibles.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar div con click como botón sin teclado o mover foco después de cada actualización de estado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Accessibility requires meaningful semantics and focus behavior. Automated checks catch some problems; manual keyboard testing validates the actual user flow.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Angular accessibility and apply it in a production frontend?',
    shortAnswer: 'Accessibility requires meaningful semantics and focus behavior.',
    seniorAnswer:
      'Accessibility requires meaningful semantics and focus behavior. Automated checks catch some problems; manual keyboard testing validates the actual user flow. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Angular accessibility sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Angular accessibility?',
        options: [
          'Accessibility requires meaningful semantics and focus behavior.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Accessibility requires meaningful semantics and focus behavior. Automated checks catch some problems; manual keyboard testing validates the actual user flow. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'angular-testing-and-migration',
    title: 'Angular testing and migration',
    category: 'angular',
    moduleId: 'advanced-angular',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Una migración debe proteger comportamiento observado, no solo actualizar imports.',
    objectives: [
      'Explicar el contrato de Angular testing and migration con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una migración debe proteger comportamiento observado, no solo actualizar imports. Usa TestBed para DI y rendering, HTTP testing para requests y tests directos para lógica pura.',
      'Migra una feature a la vez, documenta contracts y elimina dependencias antiguas solo después de comprobar callers, rutas y casos de error.',
    ],
    concepts: ['Angular testing', 'migration'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "TestBed.configureTestingModule({\n  providers: [provideHttpClient(), provideHttpClientTesting()],\n});\nconst request = TestBed.inject(HttpTestingController).expectOne(\n  '/api/items',\n);\nrequest.flush([{ id: 1 }]);",
        explanation:
          'Una migración debe proteger comportamiento observado, no solo actualizar imports. Usa TestBed para DI y rendering, HTTP testing para requests y tests directos para lógica pura. Migra una feature a la vez, documenta contracts y elimina dependencias antiguas solo después de comprobar callers, rutas y casos de error.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Migra una feature a la vez, documenta contracts y elimina dependencias antiguas solo después de comprobar callers, rutas y casos de error.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar únicamente should create como prueba de una migración funcional.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I migrate incrementally with behavior-focused regression tests. Creation checks are insufficient for state transitions, API failures and real user interactions.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Angular testing and migration and apply it in a production frontend?',
    shortAnswer: 'I migrate incrementally with behavior-focused regression tests.',
    seniorAnswer:
      'I migrate incrementally with behavior-focused regression tests. Creation checks are insufficient for state transitions, API failures and real user interactions. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Angular testing and migration sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Angular testing and migration?',
        options: [
          'It automatically validates every external value at runtime.',
          'I migrate incrementally with behavior-focused regression tests.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I migrate incrementally with behavior-focused regression tests. Creation checks are insufficient for state transitions, API failures and real user interactions. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://angular.dev/guide/signals',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'local-and-shared-state',
    title: 'Local and shared state',
    category: 'angular',
    moduleId: 'state-management',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'El estado local pertenece a una interacción o componente; el compartido necesita un owner con lifetime explícito.',
    objectives: [
      'Explicar el contrato de Local and shared state con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El estado local pertenece a una interacción o componente; el compartido necesita un owner con lifetime explícito. No agregues un store global para un toggle local ni dupliques colecciones mutables entre servicio y componente.',
      'Deriva vistas de la colección canónica y expón intents de modificación claros.',
    ],
    concepts: ['Local', 'shared state'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'private readonly _items = signal<Item[]>([]);\nreadonly items = this._items.asReadonly();\nreadonly total = computed(() => this.items().length);',
        explanation:
          'El estado local pertenece a una interacción o componente; el compartido necesita un owner con lifetime explícito. No agregues un store global para un toggle local ni dupliques colecciones mutables entre servicio y componente. Deriva vistas de la colección canónica y expón intents de modificación claros.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Deriva vistas de la colección canónica y expón intents de modificación claros.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Mantener dos listas editables de la misma información en capas diferentes.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I keep one canonical owner for mutable state. Local interaction state stays local; shared state needs explicit scope, readonly selectors and mutation intents.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Local and shared state and apply it in a production frontend?',
    shortAnswer: 'I keep one canonical owner for mutable state.',
    seniorAnswer:
      'I keep one canonical owner for mutable state. Local interaction state stays local; shared state needs explicit scope, readonly selectors and mutation intents. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Local and shared state sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Local and shared state?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I keep one canonical owner for mutable state.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I keep one canonical owner for mutable state. Local interaction state stays local; shared state needs explicit scope, readonly selectors and mutation intents. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'behaviorsubject-and-signal-stores',
    title: 'BehaviorSubject and signal stores',
    category: 'angular',
    moduleId: 'state-management',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'BehaviorSubject es útil si el consumidor necesita streams con un valor actual y composición RxJS.',
    objectives: [
      'Explicar el contrato de BehaviorSubject and signal stores con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'BehaviorSubject es útil si el consumidor necesita streams con un valor actual y composición RxJS. Signals ofrecen lecturas síncronas y derivación con computed.',
      'Ninguno garantiza por sí solo consistencia, persistencia o cancelación: esas políticas pertenecen al store y a sus métodos.',
    ],
    concepts: ['BehaviorSubject', 'signal stores'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'private readonly subject = new BehaviorSubject<State>({ items: [] });\nreadonly state$ = this.subject.asObservable();\nupdate(items: Item[]) {\n  this.subject.next({ items });\n}',
        explanation:
          'BehaviorSubject es útil si el consumidor necesita streams con un valor actual y composición RxJS. Signals ofrecen lecturas síncronas y derivación con computed. Ninguno garantiza por sí solo consistencia, persistencia o cancelación: esas políticas pertenecen al store y a sus métodos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Ninguno garantiza por sí solo consistencia, persistencia o cancelación: esas políticas pertenecen al store y a sus métodos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Elegir una tecnología de store sin definir ownership ni transición de estados.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Signals and BehaviorSubject solve different consumption needs. Store consistency, cancellation and persistence remain explicit design responsibilities.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain BehaviorSubject and signal stores and apply it in a production frontend?',
    shortAnswer: 'Signals and BehaviorSubject solve different consumption needs.',
    seniorAnswer:
      'Signals and BehaviorSubject solve different consumption needs. Store consistency, cancellation and persistence remain explicit design responsibilities. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de BehaviorSubject and signal stores sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes BehaviorSubject and signal stores?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Signals and BehaviorSubject solve different consumption needs.',
        ],
        answer: 3,
        explanation:
          'Signals and BehaviorSubject solve different consumption needs. Store consistency, cancellation and persistence remain explicit design responsibilities. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'ngrx-store-actions-reducers-and-selectors',
    title: 'NgRx Store: actions, reducers and selectors',
    category: 'angular',
    moduleId: 'state-management',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Actions describen eventos o intents, reducers producen el siguiente estado de manera pura y selectors derivan lecturas memoizadas.',
    objectives: [
      'Explicar el contrato de NgRx Store: actions, reducers and selectors con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Actions describen eventos o intents, reducers producen el siguiente estado de manera pura y selectors derivan lecturas memoizadas. Effects manejan trabajo externo y deben elegir intencionalmente concurrency y cancellation.',
      'NgRx aporta disciplina y tooling, pero su coste de estructura debe justificarlo la complejidad y el equipo.',
    ],
    concepts: ['NgRx Store: actions, reducers', 'selectors'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "const increment = createAction('[Counter] Increment');\nconst reducer = createReducer(\n  { count: 0 },\n  on(increment, (state) => ({ ...state, count: state.count + 1 })),\n);",
        explanation:
          'Actions describen eventos o intents, reducers producen el siguiente estado de manera pura y selectors derivan lecturas memoizadas. Effects manejan trabajo externo y deben elegir intencionalmente concurrency y cancellation. NgRx aporta disciplina y tooling, pero su coste de estructura debe justificarlo la complejidad y el equipo.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: NgRx aporta disciplina y tooling, pero su coste de estructura debe justificarlo la complejidad y el equipo.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Hacer requests en reducers o usar actions sin un vocabulario de dominio coherente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'NgRx separates events, pure state transitions and external effects. I adopt it when predictable workflows and tooling justify the extra structure.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain NgRx Store: actions, reducers and selectors and apply it in a production frontend?',
    shortAnswer: 'NgRx separates events, pure state transitions and external effects.',
    seniorAnswer:
      'NgRx separates events, pure state transitions and external effects. I adopt it when predictable workflows and tooling justify the extra structure. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de NgRx Store: actions, reducers and selectors sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes NgRx Store: actions, reducers and selectors?',
        options: [
          'NgRx separates events, pure state transitions and external effects.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'NgRx separates events, pure state transitions and external effects. I adopt it when predictable workflows and tooling justify the extra structure. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'ngrx-signalstore',
    title: 'NgRx SignalStore',
    category: 'angular',
    moduleId: 'state-management',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'SignalStore compone estado, selectors y métodos sobre signals y puede integrarse con RxJS para flujos asíncronos.',
    objectives: [
      'Explicar el contrato de NgRx SignalStore con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'SignalStore compone estado, selectors y métodos sobre signals y puede integrarse con RxJS para flujos asíncronos. Es una opción para equipos que quieren convenciones de store sin todo el patrón clásico de actions/reducers.',
      'La decisión debe considerar testing, debugging, ownership y reglas de concurrency, no solo menos código.',
    ],
    concepts: ['NgRx SignalStore'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'const CounterStore = signalStore(\n  withState({ count: 0 }),\n  withMethods((store) => ({\n    increment: () => patchState(store, { count: store.count() + 1 }),\n  })),\n);',
        explanation:
          'SignalStore compone estado, selectors y métodos sobre signals y puede integrarse con RxJS para flujos asíncronos. Es una opción para equipos que quieren convenciones de store sin todo el patrón clásico de actions/reducers. La decisión debe considerar testing, debugging, ownership y reglas de concurrency, no solo menos código.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: La decisión debe considerar testing, debugging, ownership y reglas de concurrency, no solo menos código.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Asumir que SignalStore elimina la necesidad de diseñar métodos y políticas de errores.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'SignalStore gives composable conventions around signals. It still needs clear methods, concurrency policies and testing; less boilerplate is not the only architectural criterion.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain NgRx SignalStore and apply it in a production frontend?',
    shortAnswer: 'SignalStore gives composable conventions around signals.',
    seniorAnswer:
      'SignalStore gives composable conventions around signals. It still needs clear methods, concurrency policies and testing; less boilerplate is not the only architectural criterion. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de NgRx SignalStore sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes NgRx SignalStore?',
        options: [
          'It automatically validates every external value at runtime.',
          'SignalStore gives composable conventions around signals.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'SignalStore gives composable conventions around signals. It still needs clear methods, concurrency policies and testing; less boilerplate is not the only architectural criterion. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'normalized-state-and-immutable-updates',
    title: 'Normalized state and immutable updates',
    category: 'angular',
    moduleId: 'state-management',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Normalizar entidades por ID evita actualizar copias inconsistentes y facilita lookup.',
    objectives: [
      'Explicar el contrato de Normalized state and immutable updates con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Normalizar entidades por ID evita actualizar copias inconsistentes y facilita lookup. Guarda orden o selección por separado cuando tienen un significado propio.',
      'Una actualización inmutable debe conservar referencias de entidades no cambiadas para que selectors y rendering puedan aprovechar estabilidad de identidad.',
    ],
    concepts: ['Normalized state', 'immutable updates'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "const state = {\n  entities: { 1: { id: 1, name: 'Ana' } },\n  selectedId: 1,\n};\nconst next = {\n  ...state,\n  entities: {\n    ...state.entities,\n    1: { ...state.entities[1], name: 'Sam' },\n  },\n};",
        explanation:
          'Normalizar entidades por ID evita actualizar copias inconsistentes y facilita lookup. Guarda orden o selección por separado cuando tienen un significado propio. Una actualización inmutable debe conservar referencias de entidades no cambiadas para que selectors y rendering puedan aprovechar estabilidad de identidad.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Una actualización inmutable debe conservar referencias de entidades no cambiadas para que selectors y rendering puedan aprovechar estabilidad de identidad.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Duplicar una entidad editable en varias listas y actualizar solo una copia.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Normalization reduces duplication and makes updates targeted. I keep ordering and selection separately and preserve unchanged references through structural sharing.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain Normalized state and immutable updates and apply it in a production frontend?',
    shortAnswer: 'Normalization reduces duplication and makes updates targeted.',
    seniorAnswer:
      'Normalization reduces duplication and makes updates targeted. I keep ordering and selection separately and preserve unchanged references through structural sharing. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Normalized state and immutable updates sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Normalized state and immutable updates?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Normalization reduces duplication and makes updates targeted.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Normalization reduces duplication and makes updates targeted. I keep ordering and selection separately and preserve unchanged references through structural sharing. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'state-persistence-and-stale-responses',
    title: 'State persistence and stale responses',
    category: 'angular',
    moduleId: 'state-management',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'La persistencia necesita versionado, validación de imports y una estrategia de serialización.',
    objectives: [
      'Explicar el contrato de State persistence and stale responses con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'La persistencia necesita versionado, validación de imports y una estrategia de serialización. Guardar toda la UI en LocalStorage no es apropiado para datos grandes o sensibles; IndexedDB permite operaciones asíncronas y transacciones.',
      'Para requests concurrentes identifica qué respuesta todavía pertenece al query actual antes de aplicar resultados.',
    ],
    concepts: ['State persistence', 'stale responses'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'let requestId = 0;\nasync function search(query: string) {\n  const id = ++requestId;\n  const result = await api(query);\n  if (id === requestId) setRows(result);\n}',
        explanation:
          'La persistencia necesita versionado, validación de imports y una estrategia de serialización. Guardar toda la UI en LocalStorage no es apropiado para datos grandes o sensibles; IndexedDB permite operaciones asíncronas y transacciones. Para requests concurrentes identifica qué respuesta todavía pertenece al query actual antes de aplicar resultados.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para requests concurrentes identifica qué respuesta todavía pertenece al query actual antes de aplicar resultados.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Aceptar una respuesta antigua después de que el usuario cambió el filtro.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Persistence needs versioned validated snapshots, and asynchronous state needs stale-response protection. I apply results only if they still belong to the current request context.',
      'I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    ],
    interviewQuestion:
      'How would you explain State persistence and stale responses and apply it in a production frontend?',
    shortAnswer:
      'Persistence needs versioned validated snapshots, and asynchronous state needs stale-response protection.',
    seniorAnswer:
      'Persistence needs versioned validated snapshots, and asynchronous state needs stale-response protection. I apply results only if they still belong to the current request context. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de State persistence and stale responses sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes State persistence and stale responses?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Persistence needs versioned validated snapshots, and asynchronous state needs stale-response protection.',
        ],
        answer: 3,
        explanation:
          'Persistence needs versioned validated snapshots, and asynchronous state needs stale-response protection. I apply results only if they still belong to the current request context. I would verify state ownership, component API boundaries and lifetime. I would test the interaction and cleanup behavior with the installed Angular version, not just whether the component can be created.',
      },
    ],
    references: [
      {
        label: 'NgRx documentation',
        url: 'https://ngrx.io/guide',
        kind: 'official',
      },
    ],
    challengeIds: ['build-a-registration-form', 'password-confirmation-validator'],
  },
  {
    id: 'observable-vs-promise',
    title: 'Observable vs Promise',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una Promise representa un resultado único y suele comenzar al construirse; un Observable puede emitir cero, uno o múltiples valores y normalmente es lazy.',
    objectives: [
      'Explicar el contrato de Observable vs Promise con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una Promise representa un resultado único y suele comenzar al construirse; un Observable puede emitir cero, uno o múltiples valores y normalmente es lazy. Subscribirse produce ejecución y unsubscribe puede detener trabajo si el producer implementa cleanup.',
      'No todo Observable puede cancelar una operación subyacente, especialmente si solo envuelve una Promise ya iniciada.',
    ],
    concepts: ['Observable vs Promise'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const stream$ = new Observable((subscriber) => {\n  subscriber.next(1);\n  return () => console.log('cleanup');\n});",
        explanation:
          'Una Promise representa un resultado único y suele comenzar al construirse; un Observable puede emitir cero, uno o múltiples valores y normalmente es lazy. Subscribirse produce ejecución y unsubscribe puede detener trabajo si el producer implementa cleanup. No todo Observable puede cancelar una operación subyacente, especialmente si solo envuelve una Promise ya iniciada.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No todo Observable puede cancelar una operación subyacente, especialmente si solo envuelve una Promise ya iniciada.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No asumir que unsubscribe cancela una Promise ya en marcha.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'An Observable models a stream and subscription lifecycle; a Promise models one settled outcome. Cancellation depends on the underlying producer.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain Observable vs Promise and apply it in a production frontend?',
    shortAnswer:
      'An Observable models a stream and subscription lifecycle; a Promise models one settled outcome.',
    seniorAnswer:
      'An Observable models a stream and subscription lifecycle; a Promise models one settled outcome. Cancellation depends on the underlying producer. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Observable vs Promise sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Observable vs Promise?',
        options: [
          'An Observable models a stream and subscription lifecycle; a Promise models one settled outcome.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'An Observable models a stream and subscription lifecycle; a Promise models one settled outcome. Cancellation depends on the underlying producer. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'cold-and-hot-observables',
    title: 'Cold and hot Observables',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Un Observable cold crea ejecución para cada subscriber; uno hot comparte un producer que existe independientemente de ese subscriber.',
    objectives: [
      'Explicar el contrato de Cold and hot Observables con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un Observable cold crea ejecución para cada subscriber; uno hot comparte un producer que existe independientemente de ese subscriber. HttpClient suele ser cold y eventos de un DOM element son hot.',
      'Compartir un stream requiere decidir replay, errores, lifetime y desconexión cuando ya no hay consumidores.',
    ],
    concepts: ['Cold', 'hot Observables'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const cold$ = defer(() => of(Math.random()));\nconst hot$ = fromEvent(button, 'click');",
        explanation:
          'Un Observable cold crea ejecución para cada subscriber; uno hot comparte un producer que existe independientemente de ese subscriber. HttpClient suele ser cold y eventos de un DOM element son hot. Compartir un stream requiere decidir replay, errores, lifetime y desconexión cuando ya no hay consumidores.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Compartir un stream requiere decidir replay, errores, lifetime y desconexión cuando ya no hay consumidores.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No interpretar hot como un sinónimo automático de cached o replayed.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Cold subscribers own separate executions; hot subscribers observe a shared producer. Sharing and replay are separate lifecycle decisions.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain Cold and hot Observables and apply it in a production frontend?',
    shortAnswer:
      'Cold subscribers own separate executions; hot subscribers observe a shared producer.',
    seniorAnswer:
      'Cold subscribers own separate executions; hot subscribers observe a shared producer. Sharing and replay are separate lifecycle decisions. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Cold and hot Observables sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Cold and hot Observables?',
        options: [
          'It automatically validates every external value at runtime.',
          'Cold subscribers own separate executions; hot subscribers observe a shared producer.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Cold subscribers own separate executions; hot subscribers observe a shared producer. Sharing and replay are separate lifecycle decisions. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'subject',
    title: 'Subject',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Subject es un Observable y Observer que multicasts valores futuros a subscribers actuales.',
    objectives: [
      'Explicar el contrato de Subject con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Subject es un Observable y Observer que multicasts valores futuros a subscribers actuales. No retiene automáticamente un valor previo, por lo que un subscriber tardío puede no ver emisiones anteriores.',
      'Mantén next privado en el owner cuando el stream es parte de una API de estado.',
    ],
    concepts: ['Subject'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'private readonly events = new Subject<Event>();\nreadonly events$ = this.events.asObservable();',
        explanation:
          'Subject es un Observable y Observer que multicasts valores futuros a subscribers actuales. No retiene automáticamente un valor previo, por lo que un subscriber tardío puede no ver emisiones anteriores. Mantén next privado en el owner cuando el stream es parte de una API de estado.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Mantén next privado en el owner cuando el stream es parte de una API de estado.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No exponer next globalmente y perder control sobre el origen de eventos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'A Subject multicasts future emissions without retaining previous values. I keep mutation private and expose the observable side to consumers.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion: 'How would you explain Subject and apply it in a production frontend?',
    shortAnswer: 'A Subject multicasts future emissions without retaining previous values.',
    seniorAnswer:
      'A Subject multicasts future emissions without retaining previous values. I keep mutation private and expose the observable side to consumers. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Subject sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Subject?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'A Subject multicasts future emissions without retaining previous values.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'A Subject multicasts future emissions without retaining previous values. I keep mutation private and expose the observable side to consumers. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'behaviorsubject',
    title: 'BehaviorSubject',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'BehaviorSubject necesita un valor inicial y entrega el actual a cada subscriber nuevo.',
    objectives: [
      'Explicar el contrato de BehaviorSubject con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'BehaviorSubject necesita un valor inicial y entrega el actual a cada subscriber nuevo. Resulta útil para stores sencillos, pero el valor inicial debe representar un estado válido como idle o loading.',
      'No lo uses para esconder la diferencia entre no cargado y una colección realmente vacía.',
    ],
    concepts: ['BehaviorSubject'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const state$ = new BehaviorSubject({ kind: 'idle' });",
        explanation:
          'BehaviorSubject necesita un valor inicial y entrega el actual a cada subscriber nuevo. Resulta útil para stores sencillos, pero el valor inicial debe representar un estado válido como idle o loading. No lo uses para esconder la diferencia entre no cargado y una colección realmente vacía.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No lo uses para esconder la diferencia entre no cargado y una colección realmente vacía.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No representar una request aún no realizada como success con array vacío.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'BehaviorSubject retains one current value. Its initial value must encode a valid state rather than pretending that data has already loaded.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain BehaviorSubject and apply it in a production frontend?',
    shortAnswer: 'BehaviorSubject retains one current value.',
    seniorAnswer:
      'BehaviorSubject retains one current value. Its initial value must encode a valid state rather than pretending that data has already loaded. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de BehaviorSubject sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes BehaviorSubject?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'BehaviorSubject retains one current value.',
        ],
        answer: 3,
        explanation:
          'BehaviorSubject retains one current value. Its initial value must encode a valid state rather than pretending that data has already loaded. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'replaysubject-and-asyncsubject',
    title: 'ReplaySubject and AsyncSubject',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'ReplaySubject retiene un buffer de emisiones para nuevos subscribers y puede limitarlo por cantidad o tiempo.',
    objectives: [
      'Explicar el contrato de ReplaySubject and AsyncSubject con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'ReplaySubject retiene un buffer de emisiones para nuevos subscribers y puede limitarlo por cantidad o tiempo. AsyncSubject entrega el último valor cuando completa, por lo que sin completion no produce ese resultado.',
      'Un replay buffer sin límite puede consumir memoria indefinidamente.',
    ],
    concepts: ['ReplaySubject', 'AsyncSubject'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'replay = new ReplaySubject<number>(2);\nlast = new AsyncSubject<number>();',
        explanation:
          'ReplaySubject retiene un buffer de emisiones para nuevos subscribers y puede limitarlo por cantidad o tiempo. AsyncSubject entrega el último valor cuando completa, por lo que sin completion no produce ese resultado. Un replay buffer sin límite puede consumir memoria indefinidamente.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un replay buffer sin límite puede consumir memoria indefinidamente.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No esperar una emisión de AsyncSubject antes de complete.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'ReplaySubject replays a configured history; AsyncSubject emits the final value upon completion. Buffer limits and completion behavior matter.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain ReplaySubject and AsyncSubject and apply it in a production frontend?',
    shortAnswer:
      'ReplaySubject replays a configured history; AsyncSubject emits the final value upon completion.',
    seniorAnswer:
      'ReplaySubject replays a configured history; AsyncSubject emits the final value upon completion. Buffer limits and completion behavior matter. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de ReplaySubject and AsyncSubject sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes ReplaySubject and AsyncSubject?',
        options: [
          'ReplaySubject replays a configured history; AsyncSubject emits the final value upon completion.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'ReplaySubject replays a configured history; AsyncSubject emits the final value upon completion. Buffer limits and completion behavior matter. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'map-filter-and-tap',
    title: 'map, filter and tap',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'map transforma cada emisión, filter decide si continúa y tap observa efectos secundarios sin cambiar el valor emitido.',
    objectives: [
      'Explicar el contrato de map, filter and tap con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'map transforma cada emisión, filter decide si continúa y tap observa efectos secundarios sin cambiar el valor emitido. Un return dentro de tap no reemplaza el valor del stream.',
      'Mantén derivaciones puras y usa tap para logging o sincronización explícita, no para ocultar transformaciones.',
    ],
    concepts: ['map, filter', 'tap'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'of(1, 2, 3).pipe(\n  filter((n) => n > 1),\n  map((n) => n * 2),\n  tap(console.log),\n);',
        explanation:
          'map transforma cada emisión, filter decide si continúa y tap observa efectos secundarios sin cambiar el valor emitido. Un return dentro de tap no reemplaza el valor del stream. Mantén derivaciones puras y usa tap para logging o sincronización explícita, no para ocultar transformaciones.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Mantén derivaciones puras y usa tap para logging o sincronización explícita, no para ocultar transformaciones.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No intentar transformar el stream con return dentro de tap.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'map transforms values, filter gates values and tap observes side effects. A tap return value does not replace the stream emission.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain map, filter and tap and apply it in a production frontend?',
    shortAnswer: 'map transforms values, filter gates values and tap observes side effects.',
    seniorAnswer:
      'map transforms values, filter gates values and tap observes side effects. A tap return value does not replace the stream emission. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de map, filter and tap sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes map, filter and tap?',
        options: [
          'It automatically validates every external value at runtime.',
          'map transforms values, filter gates values and tap observes side effects.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'map transforms values, filter gates values and tap observes side effects. A tap return value does not replace the stream emission. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'switchmap',
    title: 'switchMap',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'switchMap unsubscribe del inner anterior cuando llega una nueva emisión y conserva el más reciente.',
    objectives: [
      'Explicar el contrato de switchMap con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'switchMap unsubscribe del inner anterior cuando llega una nueva emisión y conserva el más reciente. Es adecuado para búsquedas donde solo importa el query actual, pero puede descartar writes importantes si lo eliges para guardar.',
      'Cancellation de una request subyacente depende de que esa fuente soporte cleanup.',
    ],
    concepts: ['switchMap'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'query$.pipe(switchMap((query) => api.search(query)));',
        explanation:
          'switchMap unsubscribe del inner anterior cuando llega una nueva emisión y conserva el más reciente. Es adecuado para búsquedas donde solo importa el query actual, pero puede descartar writes importantes si lo eliges para guardar. Cancellation de una request subyacente depende de que esa fuente soporte cleanup.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Cancellation de una request subyacente depende de que esa fuente soporte cleanup.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No usarlo para writes que deben terminar todos sin una política explícita.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'switchMap keeps the latest inner subscription. It fits latest-query search, but can discard important work when used carelessly for mutations.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion: 'How would you explain switchMap and apply it in a production frontend?',
    shortAnswer: 'switchMap keeps the latest inner subscription.',
    seniorAnswer:
      'switchMap keeps the latest inner subscription. It fits latest-query search, but can discard important work when used carelessly for mutations. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de switchMap sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes switchMap?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'switchMap keeps the latest inner subscription.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'switchMap keeps the latest inner subscription. It fits latest-query search, but can discard important work when used carelessly for mutations. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'mergemap',
    title: 'mergeMap',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'mergeMap permite inner subscriptions concurrentes y las salidas pueden intercalarse según sus tiempos.',
    objectives: [
      'Explicar el contrato de mergeMap con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'mergeMap permite inner subscriptions concurrentes y las salidas pueden intercalarse según sus tiempos. Tiene un límite opcional de concurrency para controlar presión sobre recursos.',
      'Úsalo cuando el orden no es obligatorio y cada operación puede terminar de forma independiente.',
    ],
    concepts: ['mergeMap'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'tasks$.pipe(mergeMap((task) => execute(task), 3));',
        explanation:
          'mergeMap permite inner subscriptions concurrentes y las salidas pueden intercalarse según sus tiempos. Tiene un límite opcional de concurrency para controlar presión sobre recursos. Úsalo cuando el orden no es obligatorio y cada operación puede terminar de forma independiente.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Úsalo cuando el orden no es obligatorio y cada operación puede terminar de forma independiente.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No asumir que el orden de salida coincide con el de entrada.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'mergeMap allows concurrent inner work and interleaved outputs. I bound concurrency and use it only when independent completion is acceptable.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion: 'How would you explain mergeMap and apply it in a production frontend?',
    shortAnswer: 'mergeMap allows concurrent inner work and interleaved outputs.',
    seniorAnswer:
      'mergeMap allows concurrent inner work and interleaved outputs. I bound concurrency and use it only when independent completion is acceptable. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de mergeMap sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes mergeMap?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'mergeMap allows concurrent inner work and interleaved outputs.',
        ],
        answer: 3,
        explanation:
          'mergeMap allows concurrent inner work and interleaved outputs. I bound concurrency and use it only when independent completion is acceptable. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'concatmap',
    title: 'concatMap',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'concatMap procesa inner streams uno por uno y guarda las emisiones siguientes en una cola.',
    objectives: [
      'Explicar el contrato de concatMap con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'concatMap procesa inner streams uno por uno y guarda las emisiones siguientes en una cola. Preserva orden de ejecución, pero una fuente rápida o un inner que no completa puede crear backlog permanente.',
      'Para writes secuenciales suele ser apropiado cuando cada operación es necesaria.',
    ],
    concepts: ['concatMap'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'commands$.pipe(concatMap((command) => save(command)));',
        explanation:
          'concatMap procesa inner streams uno por uno y guarda las emisiones siguientes en una cola. Preserva orden de ejecución, pero una fuente rápida o un inner que no completa puede crear backlog permanente. Para writes secuenciales suele ser apropiado cuando cada operación es necesaria.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para writes secuenciales suele ser apropiado cuando cada operación es necesaria.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No ignorar crecimiento de cola ni un inner que nunca completa.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'concatMap queues inner work sequentially. It preserves execution order but requires bounded input or a policy for backlog and non-completing work.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion: 'How would you explain concatMap and apply it in a production frontend?',
    shortAnswer: 'concatMap queues inner work sequentially.',
    seniorAnswer:
      'concatMap queues inner work sequentially. It preserves execution order but requires bounded input or a policy for backlog and non-completing work. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de concatMap sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes concatMap?',
        options: [
          'concatMap queues inner work sequentially.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'concatMap queues inner work sequentially. It preserves execution order but requires bounded input or a policy for backlog and non-completing work. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'exhaustmap',
    title: 'exhaustMap',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'exhaustMap ignora nuevas emisiones mientras un inner está activo.',
    objectives: [
      'Explicar el contrato de exhaustMap con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'exhaustMap ignora nuevas emisiones mientras un inner está activo. Es útil para evitar submit duplicado, pero no las guarda para después.',
      'La UI debe comunicar el estado busy y tu aplicación debe decidir si ignorar eventos es realmente el comportamiento requerido.',
    ],
    concepts: ['exhaustMap'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'submit$.pipe(exhaustMap(() => api.save()));',
        explanation:
          'exhaustMap ignora nuevas emisiones mientras un inner está activo. Es útil para evitar submit duplicado, pero no las guarda para después. La UI debe comunicar el estado busy y tu aplicación debe decidir si ignorar eventos es realmente el comportamiento requerido.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: La UI debe comunicar el estado busy y tu aplicación debe decidir si ignorar eventos es realmente el comportamiento requerido.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No confundirlo con un debounce ni prometer que procesará el último evento ignorado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'exhaustMap ignores triggers while work is active. It suits single-flight submit behavior, but does not queue or replay ignored events.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion: 'How would you explain exhaustMap and apply it in a production frontend?',
    shortAnswer: 'exhaustMap ignores triggers while work is active.',
    seniorAnswer:
      'exhaustMap ignores triggers while work is active. It suits single-flight submit behavior, but does not queue or replay ignored events. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de exhaustMap sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes exhaustMap?',
        options: [
          'It automatically validates every external value at runtime.',
          'exhaustMap ignores triggers while work is active.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'exhaustMap ignores triggers while work is active. It suits single-flight submit behavior, but does not queue or replay ignored events. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'combinelatest',
    title: 'combineLatest',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'combineLatest emite la combinación más reciente después de que cada fuente haya emitido al menos una vez.',
    objectives: [
      'Explicar el contrato de combineLatest con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'combineLatest emite la combinación más reciente después de que cada fuente haya emitido al menos una vez. Una fuente que nunca emite puede impedir resultados aunque las otras cambien.',
      'Para forms y filtros, define valores iniciales con startWith cuando corresponda al contrato.',
    ],
    concepts: ['combineLatest'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'combineLatest([query$, page$]).pipe(\n  switchMap(([query, page]) => load(query, page)),\n);',
        explanation:
          'combineLatest emite la combinación más reciente después de que cada fuente haya emitido al menos una vez. Una fuente que nunca emite puede impedir resultados aunque las otras cambien. Para forms y filtros, define valores iniciales con startWith cuando corresponda al contrato.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para forms y filtros, define valores iniciales con startWith cuando corresponda al contrato.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No esperar un resultado antes de que todas las fuentes tengan un valor inicial.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'combineLatest produces the latest tuple once every source has emitted. Initial values and non-emitting sources determine whether the UI can produce a result.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion: 'How would you explain combineLatest and apply it in a production frontend?',
    shortAnswer: 'combineLatest produces the latest tuple once every source has emitted.',
    seniorAnswer:
      'combineLatest produces the latest tuple once every source has emitted. Initial values and non-emitting sources determine whether the UI can produce a result. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de combineLatest sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes combineLatest?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'combineLatest produces the latest tuple once every source has emitted.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'combineLatest produces the latest tuple once every source has emitted. Initial values and non-emitting sources determine whether the UI can produce a result. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'forkjoin',
    title: 'forkJoin',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'forkJoin espera completion de todas las fuentes y entrega su último valor en una única emisión.',
    objectives: [
      'Explicar el contrato de forkJoin con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'forkJoin espera completion de todas las fuentes y entrega su último valor en una única emisión. Es apropiado para batches HTTP finitos, no para Subjects o interval streams que siguen activos.',
      'Una fuente que completa sin emitir puede impedir que se entregue un tuple de resultados.',
    ],
    concepts: ['forkJoin'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'forkJoin({ profile: api.profile(), permissions: api.permissions() });',
        explanation:
          'forkJoin espera completion de todas las fuentes y entrega su último valor en una única emisión. Es apropiado para batches HTTP finitos, no para Subjects o interval streams que siguen activos. Una fuente que completa sin emitir puede impedir que se entregue un tuple de resultados.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Una fuente que completa sin emitir puede impedir que se entregue un tuple de resultados.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No usar forkJoin con un stream que no completa.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'forkJoin collects final values from completing streams. It fits finite HTTP batches, but long-lived or empty sources change the result contract.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion: 'How would you explain forkJoin and apply it in a production frontend?',
    shortAnswer: 'forkJoin collects final values from completing streams.',
    seniorAnswer:
      'forkJoin collects final values from completing streams. It fits finite HTTP batches, but long-lived or empty sources change the result contract. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de forkJoin sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes forkJoin?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'forkJoin collects final values from completing streams.',
        ],
        answer: 3,
        explanation:
          'forkJoin collects final values from completing streams. It fits finite HTTP batches, but long-lived or empty sources change the result contract. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'zip-and-withlatestfrom',
    title: 'zip and withLatestFrom',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'zip empareja emisiones por posición y puede acumular buffers si una fuente avanza mucho más rápido.',
    objectives: [
      'Explicar el contrato de zip and withLatestFrom con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'zip empareja emisiones por posición y puede acumular buffers si una fuente avanza mucho más rápido. withLatestFrom emite solo cuando lo hace la fuente principal y toma los últimos valores auxiliares disponibles.',
      'Elegir uno u otro define qué evento controla la cadencia del flujo.',
    ],
    concepts: ['zip', 'withLatestFrom'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'clicks$.pipe(withLatestFrom(selection$));\nzip(ids$, results$);',
        explanation:
          'zip empareja emisiones por posición y puede acumular buffers si una fuente avanza mucho más rápido. withLatestFrom emite solo cuando lo hace la fuente principal y toma los últimos valores auxiliares disponibles. Elegir uno u otro define qué evento controla la cadencia del flujo.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Elegir uno u otro define qué evento controla la cadencia del flujo.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No usar combineLatest cuando solo los clicks deben disparar una acción.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'zip pairs values by emission index; withLatestFrom is driven by the primary source. The triggering event should match the application intent.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain zip and withLatestFrom and apply it in a production frontend?',
    shortAnswer:
      'zip pairs values by emission index; withLatestFrom is driven by the primary source.',
    seniorAnswer:
      'zip pairs values by emission index; withLatestFrom is driven by the primary source. The triggering event should match the application intent. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de zip and withLatestFrom sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes zip and withLatestFrom?',
        options: [
          'zip pairs values by emission index; withLatestFrom is driven by the primary source.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'zip pairs values by emission index; withLatestFrom is driven by the primary source. The triggering event should match the application intent. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'debouncetime-and-distinctuntilchanged',
    title: 'debounceTime and distinctUntilChanged',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'debounceTime espera silencio antes de emitir y distinctUntilChanged compara con la emisión previa.',
    objectives: [
      'Explicar el contrato de debounceTime and distinctUntilChanged con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'debounceTime espera silencio antes de emitir y distinctUntilChanged compara con la emisión previa. Para objetos, el comparator por defecto compara referencias; elige una clave o comparator que corresponda al query.',
      'Esto reduce requests repetidas pero no reemplaza cancellation de resultados stale.',
    ],
    concepts: ['debounceTime', 'distinctUntilChanged'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'search$.pipe(\n  debounceTime(250),\n  distinctUntilChanged(),\n  switchMap((q) => api.search(q)),\n);',
        explanation:
          'debounceTime espera silencio antes de emitir y distinctUntilChanged compara con la emisión previa. Para objetos, el comparator por defecto compara referencias; elige una clave o comparator que corresponda al query. Esto reduce requests repetidas pero no reemplaza cancellation de resultados stale.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Esto reduce requests repetidas pero no reemplaza cancellation de resultados stale.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No esperar deduplicación profunda de objetos con distintas referencias.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Debouncing controls frequency and distinctUntilChanged filters consecutive duplicates. I define meaningful equality and separately protect against stale results.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain debounceTime and distinctUntilChanged and apply it in a production frontend?',
    shortAnswer:
      'Debouncing controls frequency and distinctUntilChanged filters consecutive duplicates.',
    seniorAnswer:
      'Debouncing controls frequency and distinctUntilChanged filters consecutive duplicates. I define meaningful equality and separately protect against stale results. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de debounceTime and distinctUntilChanged sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes debounceTime and distinctUntilChanged?',
        options: [
          'It automatically validates every external value at runtime.',
          'Debouncing controls frequency and distinctUntilChanged filters consecutive duplicates.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Debouncing controls frequency and distinctUntilChanged filters consecutive duplicates. I define meaningful equality and separately protect against stale results. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'sharereplay',
    title: 'shareReplay',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'shareReplay comparte una ejecución y entrega valores retenidos a subscribers tardíos.',
    objectives: [
      'Explicar el contrato de shareReplay con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'shareReplay comparte una ejecución y entrega valores retenidos a subscribers tardíos. Su configuración de buffer y refCount afecta memoria, desconexión y cuánto vive la cache.',
      'Una request cached necesita invalidación explícita; compartir el stream no define cuándo el dato deja de ser vigente.',
    ],
    concepts: ['shareReplay'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const items$ = api\n  .items()\n  .pipe(shareReplay({ bufferSize: 1, refCount: true }));',
        explanation:
          'shareReplay comparte una ejecución y entrega valores retenidos a subscribers tardíos. Su configuración de buffer y refCount afecta memoria, desconexión y cuánto vive la cache. Una request cached necesita invalidación explícita; compartir el stream no define cuándo el dato deja de ser vigente.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Una request cached necesita invalidación explícita; compartir el stream no define cuándo el dato deja de ser vigente.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No cachear datos de usuarios o queries distintos en un único stream sin clave e invalidación.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'shareReplay combines sharing and replay. Buffering, ref counting and cache invalidation must match the data lifetime and query context.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion: 'How would you explain shareReplay and apply it in a production frontend?',
    shortAnswer: 'shareReplay combines sharing and replay.',
    seniorAnswer:
      'shareReplay combines sharing and replay. Buffering, ref counting and cache invalidation must match the data lifetime and query context. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de shareReplay sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes shareReplay?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'shareReplay combines sharing and replay.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'shareReplay combines sharing and replay. Buffering, ref counting and cache invalidation must match the data lifetime and query context. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'catcherror-and-retry',
    title: 'catchError and retry',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'catchError reemplaza un stream fallido por otro Observable; su ubicación determina si el stream exterior sobrevive.',
    objectives: [
      'Explicar el contrato de catchError and retry con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'catchError reemplaza un stream fallido por otro Observable; su ubicación determina si el stream exterior sobrevive. retry resubscribe y puede repetir efectos del producer, por lo que en writes requiere idempotencia.',
      'No conviertas todos los errores en [] si la UI necesita diferenciar empty y failure.',
    ],
    concepts: ['catchError', 'retry'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "query$.pipe(\n  switchMap((q) =>\n    api\n      .search(q)\n      .pipe(catchError((error) => of({ kind: 'error', error }))),\n  ),\n);",
        explanation:
          'catchError reemplaza un stream fallido por otro Observable; su ubicación determina si el stream exterior sobrevive. retry resubscribe y puede repetir efectos del producer, por lo que en writes requiere idempotencia. No conviertas todos los errores en [] si la UI necesita diferenciar empty y failure.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No conviertas todos los errores en [] si la UI necesita diferenciar empty y failure.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No colocar catchError de forma que cierre permanentemente una búsqueda interactiva.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Error recovery placement determines which stream survives. Retries repeat producer effects and need bounded attempts and idempotency for writes.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain catchError and retry and apply it in a production frontend?',
    shortAnswer: 'Error recovery placement determines which stream survives.',
    seniorAnswer:
      'Error recovery placement determines which stream survives. Retries repeat producer effects and need bounded attempts and idempotency for writes. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de catchError and retry sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes catchError and retry?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Error recovery placement determines which stream survives.',
        ],
        answer: 3,
        explanation:
          'Error recovery placement determines which stream survives. Retries repeat producer effects and need bounded attempts and idempotency for writes. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'finalize',
    title: 'finalize',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'finalize ejecuta cleanup cuando el stream completa, falla o se cancela por unsubscribe.',
    objectives: [
      'Explicar el contrato de finalize con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'finalize ejecuta cleanup cuando el stream completa, falla o se cancela por unsubscribe. Es distinto del callback complete, que no se ejecuta ante error o cancellation.',
      'Un estado busy puede liberarse en finalize, pero si permites requests concurrentes debes evitar que una libere el estado de otra.',
    ],
    concepts: ['finalize'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'request$.pipe(finalize(() => loading.set(false)));',
        explanation:
          'finalize ejecuta cleanup cuando el stream completa, falla o se cancela por unsubscribe. Es distinto del callback complete, que no se ejecuta ante error o cancellation. Un estado busy puede liberarse en finalize, pero si permites requests concurrentes debes evitar que una libere el estado de otra.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un estado busy puede liberarse en finalize, pero si permites requests concurrentes debes evitar que una libere el estado de otra.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No pensar que complete cubre el cleanup de una request fallida.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'finalize runs for completion, error and unsubscribe. Shared busy state still needs intentional concurrency ownership so one operation cannot release another.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion: 'How would you explain finalize and apply it in a production frontend?',
    shortAnswer: 'finalize runs for completion, error and unsubscribe.',
    seniorAnswer:
      'finalize runs for completion, error and unsubscribe. Shared busy state still needs intentional concurrency ownership so one operation cannot release another. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de finalize sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes finalize?',
        options: [
          'finalize runs for completion, error and unsubscribe.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'finalize runs for completion, error and unsubscribe. Shared busy state still needs intentional concurrency ownership so one operation cannot release another. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'take-takeuntil-and-takeuntildestroyed',
    title: 'take, takeUntil and takeUntilDestroyed',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'take limita una cantidad de emisiones; takeUntil termina cuando un notifier emite y takeUntilDestroyed conecta cleanup con DestroyRef de Angular.',
    objectives: [
      'Explicar el contrato de take, takeUntil and takeUntilDestroyed con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'take limita una cantidad de emisiones; takeUntil termina cuando un notifier emite y takeUntilDestroyed conecta cleanup con DestroyRef de Angular. Streams HTTP que completan solos no tienen el mismo lifetime que listeners o Subjects.',
      'Un notifier que solo completa sin emitir no dispara takeUntil.',
    ],
    concepts: ['take, takeUntil', 'takeUntilDestroyed'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'events$.pipe(takeUntilDestroyed()).subscribe((event) => handle(event));',
        explanation:
          'take limita una cantidad de emisiones; takeUntil termina cuando un notifier emite y takeUntilDestroyed conecta cleanup con DestroyRef de Angular. Streams HTTP que completan solos no tienen el mismo lifetime que listeners o Subjects. Un notifier que solo completa sin emitir no dispara takeUntil.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un notifier que solo completa sin emitir no dispara takeUntil.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No usar takeUntilDestroyed fuera de injection context sin proporcionar el DestroyRef requerido.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I tie long-lived subscriptions to their owner lifetime. Completion behavior and injection context matter; a completed notifier alone does not trigger takeUntil.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain take, takeUntil and takeUntilDestroyed and apply it in a production frontend?',
    shortAnswer: 'I tie long-lived subscriptions to their owner lifetime.',
    seniorAnswer:
      'I tie long-lived subscriptions to their owner lifetime. Completion behavior and injection context matter; a completed notifier alone does not trigger takeUntil. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de take, takeUntil and takeUntilDestroyed sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes take, takeUntil and takeUntilDestroyed?',
        options: [
          'It automatically validates every external value at runtime.',
          'I tie long-lived subscriptions to their owner lifetime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I tie long-lived subscriptions to their owner lifetime. Completion behavior and injection context matter; a completed notifier alone does not trigger takeUntil. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'subscription-management-and-marble-tests',
    title: 'Subscription management and marble tests',
    category: 'rxjs',
    moduleId: 'rxjs-reactive',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Los tests de mármoles usan tiempo virtual para verificar orden, cancellation y completion sin esperar timers reales.',
    objectives: [
      'Explicar el contrato de Subscription management and marble tests con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Los tests de mármoles usan tiempo virtual para verificar orden, cancellation y completion sin esperar timers reales. Mantén subscriptions agregadas cuando no hay completion fiable y evita nested subscribe para flujos que pueden componerse.',
      'Testea particularmente errores internos y fuentes que nunca completan.',
    ],
    concepts: ['Subscription management', 'marble tests'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "scheduler.run(({ cold, expectObservable }) => {\n  expectObservable(\n    cold('-a-b-|').pipe(map((x) => x.toUpperCase())),\n  ).toBe('-A-B-|');\n});",
        explanation:
          'Los tests de mármoles usan tiempo virtual para verificar orden, cancellation y completion sin esperar timers reales. Mantén subscriptions agregadas cuando no hay completion fiable y evita nested subscribe para flujos que pueden componerse. Testea particularmente errores internos y fuentes que nunca completan.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Testea particularmente errores internos y fuentes que nunca completan.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inferir semántica de tiempo a partir de console logs aislados.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Marble tests make timing and subscription behavior deterministic. I test cancellation and errors rather than relying only on final values.',
      'I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    ],
    interviewQuestion:
      'How would you explain Subscription management and marble tests and apply it in a production frontend?',
    shortAnswer: 'Marble tests make timing and subscription behavior deterministic.',
    seniorAnswer:
      'Marble tests make timing and subscription behavior deterministic. I test cancellation and errors rather than relying only on final values. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Subscription management and marble tests sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Subscription management and marble tests?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Marble tests make timing and subscription behavior deterministic.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Marble tests make timing and subscription behavior deterministic. I test cancellation and errors rather than relying only on final values. I would specify emission order, completion, errors and cancellation, then verify the stream with virtual-time tests. Operator choice is part of the business contract.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://rxjs.dev/guide/operators',
        kind: 'official',
      },
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'semantic-html-and-the-dom',
    title: 'Semantic HTML and the DOM',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'El HTML semántico comunica roles y estructura a navegadores, lectores de pantalla y herramientas.',
    objectives: [
      'Explicar el contrato de Semantic HTML and the DOM con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El HTML semántico comunica roles y estructura a navegadores, lectores de pantalla y herramientas. Usa button para acciones, a para navegación y headings que expresen jerarquía.',
      'El DOM es un árbol mutable del documento, pero su apariencia y comportamiento dependen también de CSS, eventos y estado del navegador.',
    ],
    concepts: ['Semantic HTML', 'the DOM'],
    examples: [
      {
        title: 'Worked example',
        language: 'html',
        code: '<main>\n  <h1>Orders</h1>\n  <button type="button">Refresh</button\n  ><a href="/orders/new">Create order</a>\n</main>',
        explanation:
          'El HTML semántico comunica roles y estructura a navegadores, lectores de pantalla y herramientas. Usa button para acciones, a para navegación y headings que expresen jerarquía. El DOM es un árbol mutable del documento, pero su apariencia y comportamiento dependen también de CSS, eventos y estado del navegador.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: El DOM es un árbol mutable del documento, pero su apariencia y comportamiento dependen también de CSS, eventos y estado del navegador.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Reemplazar controles nativos por divs clicables y perder teclado y semántica.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Semantic elements give controls their native meaning and keyboard behavior. I choose elements based on intent instead of reproducing native interaction with generic containers.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion:
      'How would you explain Semantic HTML and the DOM and apply it in a production frontend?',
    shortAnswer: 'Semantic elements give controls their native meaning and keyboard behavior.',
    seniorAnswer:
      'Semantic elements give controls their native meaning and keyboard behavior. I choose elements based on intent instead of reproducing native interaction with generic containers. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Semantic HTML and the DOM sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Semantic HTML and the DOM?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Semantic elements give controls their native meaning and keyboard behavior.',
        ],
        answer: 3,
        explanation:
          'Semantic elements give controls their native meaning and keyboard behavior. I choose elements based on intent instead of reproducing native interaction with generic containers. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'event-bubbling-capturing-and-delegation',
    title: 'Event bubbling, capturing and delegation',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'Los eventos recorren fases de captura, target y bubbling cuando el tipo de evento lo soporta.',
    objectives: [
      'Explicar el contrato de Event bubbling, capturing and delegation con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Los eventos recorren fases de captura, target y bubbling cuando el tipo de evento lo soporta. Delegation usa un listener en un ancestro y reconoce el target, útil para listas dinámicas.',
      'preventDefault evita la acción por defecto; stopPropagation cambia propagación y no son equivalentes.',
    ],
    concepts: ['Event bubbling, capturing', 'delegation'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "list.addEventListener('click', (event) => {\n  const button = event.target.closest('button[data-id]');\n  if (button) select(button.dataset.id);\n});",
        explanation:
          'Los eventos recorren fases de captura, target y bubbling cuando el tipo de evento lo soporta. Delegation usa un listener en un ancestro y reconoce el target, útil para listas dinámicas. preventDefault evita la acción por defecto; stopPropagation cambia propagación y no son equivalentes.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: preventDefault evita la acción por defecto; stopPropagation cambia propagación y no son equivalentes.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar stopPropagation para evitar submit o asumir que todos los eventos bubblean.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Delegation handles dynamic descendants through an ancestor listener. preventDefault and stopPropagation solve different problems, and not every event bubbles.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion:
      'How would you explain Event bubbling, capturing and delegation and apply it in a production frontend?',
    shortAnswer: 'Delegation handles dynamic descendants through an ancestor listener.',
    seniorAnswer:
      'Delegation handles dynamic descendants through an ancestor listener. preventDefault and stopPropagation solve different problems, and not every event bubbles. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Event bubbling, capturing and delegation sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Event bubbling, capturing and delegation?',
        options: [
          'Delegation handles dynamic descendants through an ancestor listener.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Delegation handles dynamic descendants through an ancestor listener. preventDefault and stopPropagation solve different problems, and not every event bubbles. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'css-specificity-and-cascade',
    title: 'CSS specificity and cascade',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'La cascade considera origen, importancia, layers, specificity y orden, no solo el número de selectores.',
    objectives: [
      'Explicar el contrato de CSS specificity and cascade con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'La cascade considera origen, importancia, layers, specificity y orden, no solo el número de selectores. Un selector con alta specificity crea deuda al impedir overrides sencillos.',
      'Usa clases y design tokens, y evita !important como estrategia general de integración de componentes.',
    ],
    concepts: ['CSS specificity', 'cascade'],
    examples: [
      {
        title: 'Worked example',
        language: 'css',
        code: '.card {\n  color: var(--text);\n}\n.card.is-active {\n  border-color: var(--primary);\n}',
        explanation:
          'La cascade considera origen, importancia, layers, specificity y orden, no solo el número de selectores. Un selector con alta specificity crea deuda al impedir overrides sencillos. Usa clases y design tokens, y evita !important como estrategia general de integración de componentes.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Usa clases y design tokens, y evita !important como estrategia general de integración de componentes.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Decir que la última regla siempre gana o acumular IDs para forzar estilos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'The cascade resolves more than specificity. I keep selectors simple and use layers and design tokens to avoid escalating override conflicts.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion:
      'How would you explain CSS specificity and cascade and apply it in a production frontend?',
    shortAnswer: 'The cascade resolves more than specificity.',
    seniorAnswer:
      'The cascade resolves more than specificity. I keep selectors simple and use layers and design tokens to avoid escalating override conflicts. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de CSS specificity and cascade sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes CSS specificity and cascade?',
        options: [
          'It automatically validates every external value at runtime.',
          'The cascade resolves more than specificity.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'The cascade resolves more than specificity. I keep selectors simple and use layers and design tokens to avoid escalating override conflicts. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'box-model-and-box-sizing',
    title: 'Box model and box-sizing',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'El box model combina content, padding, border y margin.',
    objectives: [
      'Explicar el contrato de Box model and box-sizing con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El box model combina content, padding, border y margin. Con content-box, width excluye padding y border; con border-box los incluye, facilitando layouts predecibles.',
      'Revisa también min-width de flex items y el tamaño intrínseco de contenidos que pueden desbordar.',
    ],
    concepts: ['Box model', 'box-sizing'],
    examples: [
      {
        title: 'Worked example',
        language: 'css',
        code: '* {\n  box-sizing: border-box;\n}\n\n.panel {\n  width: 100%;\n  padding: 1rem;\n  min-width: 0;\n}',
        explanation:
          'El box model combina content, padding, border y margin. Con content-box, width excluye padding y border; con border-box los incluye, facilitando layouts predecibles. Revisa también min-width de flex items y el tamaño intrínseco de contenidos que pueden desbordar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Revisa también min-width de flex items y el tamaño intrínseco de contenidos que pueden desbordar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Sumar padding a un width 100% y producir overflow horizontal inesperado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'border-box makes declared dimensions include padding and borders. Intrinsic sizing and flex item minimums still need explicit handling.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion:
      'How would you explain Box model and box-sizing and apply it in a production frontend?',
    shortAnswer: 'border-box makes declared dimensions include padding and borders.',
    seniorAnswer:
      'border-box makes declared dimensions include padding and borders. Intrinsic sizing and flex item minimums still need explicit handling. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Box model and box-sizing sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Box model and box-sizing?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'border-box makes declared dimensions include padding and borders.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'border-box makes declared dimensions include padding and borders. Intrinsic sizing and flex item minimums still need explicit handling. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'flexbox',
    title: 'Flexbox',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'Flexbox distribuye elementos en un eje principal y uno transversal; flex grow, shrink y basis influyen en el tamaño final.',
    objectives: [
      'Explicar el contrato de Flexbox con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Flexbox distribuye elementos en un eje principal y uno transversal; flex grow, shrink y basis influyen en el tamaño final. min-width:auto puede impedir que un hijo se reduzca aunque tenga flex-shrink.',
      'Es adecuado para grupos lineales; no lo conviertas en una simulación compleja de layouts bidimensionales.',
    ],
    concepts: ['Flexbox'],
    examples: [
      {
        title: 'Worked example',
        language: 'css',
        code: '.row {\n  display: flex;\n  gap: 1rem;\n}\n.main {\n  flex: 1 1 0;\n  min-width: 0;\n}\n.sidebar {\n  flex: 0 0 15rem;\n}',
        explanation:
          'Flexbox distribuye elementos en un eje principal y uno transversal; flex grow, shrink y basis influyen en el tamaño final. min-width:auto puede impedir que un hijo se reduzca aunque tenga flex-shrink. Es adecuado para grupos lineales; no lo conviertas en una simulación compleja de layouts bidimensionales.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Es adecuado para grupos lineales; no lo conviertas en una simulación compleja de layouts bidimensionales.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No agregar min-width:0 a un panel que contiene un editor o un pre largo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Flexbox is a one-dimensional layout system. I account for basis, shrinking and intrinsic minimum sizes when building responsive panels.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion: 'How would you explain Flexbox and apply it in a production frontend?',
    shortAnswer: 'Flexbox is a one-dimensional layout system.',
    seniorAnswer:
      'Flexbox is a one-dimensional layout system. I account for basis, shrinking and intrinsic minimum sizes when building responsive panels. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Flexbox sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Flexbox?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Flexbox is a one-dimensional layout system.',
        ],
        answer: 3,
        explanation:
          'Flexbox is a one-dimensional layout system. I account for basis, shrinking and intrinsic minimum sizes when building responsive panels. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'css-grid',
    title: 'CSS Grid',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'Grid define columnas y filas explícitas o implícitas y facilita layouts bidimensionales.',
    objectives: [
      'Explicar el contrato de CSS Grid con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Grid define columnas y filas explícitas o implícitas y facilita layouts bidimensionales. minmax(0,1fr) evita que contenido intrínseco ancho haga crecer columnas más de lo esperado.',
      'Usa auto-fit con un mínimo razonable para cards responsive, manteniendo un orden DOM comprensible.',
    ],
    concepts: ['CSS Grid'],
    examples: [
      {
        title: 'Worked example',
        language: 'css',
        code: '.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));\n  gap: 1rem;\n}',
        explanation:
          'Grid define columnas y filas explícitas o implícitas y facilita layouts bidimensionales. minmax(0,1fr) evita que contenido intrínseco ancho haga crecer columnas más de lo esperado. Usa auto-fit con un mínimo razonable para cards responsive, manteniendo un orden DOM comprensible.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Usa auto-fit con un mínimo razonable para cards responsive, manteniendo un orden DOM comprensible.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar 1fr sin revisar min-content y crear una pantalla que desborda con strings largos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Grid handles two-dimensional layouts. I use minmax and responsive tracks while preserving meaningful DOM order for accessibility.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion: 'How would you explain CSS Grid and apply it in a production frontend?',
    shortAnswer: 'Grid handles two-dimensional layouts.',
    seniorAnswer:
      'Grid handles two-dimensional layouts. I use minmax and responsive tracks while preserving meaningful DOM order for accessibility. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de CSS Grid sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes CSS Grid?',
        options: [
          'Grid handles two-dimensional layouts.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Grid handles two-dimensional layouts. I use minmax and responsive tracks while preserving meaningful DOM order for accessibility. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'positioning-and-stacking-contexts',
    title: 'Positioning and stacking contexts',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'absolute se posiciona según su containing block; fixed suele referirse al viewport y sticky depende del scroll container.',
    objectives: [
      'Explicar el contrato de Positioning and stacking contexts con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'absolute se posiciona según su containing block; fixed suele referirse al viewport y sticky depende del scroll container. Un stacking context encierra el orden de z-index: un número enorme no permite escapar del contexto de un ancestro.',
      'transform, opacity y otros estilos pueden crear contextos nuevos.',
    ],
    concepts: ['Positioning', 'stacking contexts'],
    examples: [
      {
        title: 'Worked example',
        language: 'css',
        code: '.panel {\n  position: relative;\n}\n.action {\n  position: absolute;\n  inset-inline-end: 1rem;\n  inset-block-start: 1rem;\n}',
        explanation:
          'absolute se posiciona según su containing block; fixed suele referirse al viewport y sticky depende del scroll container. Un stacking context encierra el orden de z-index: un número enorme no permite escapar del contexto de un ancestro. transform, opacity y otros estilos pueden crear contextos nuevos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: transform, opacity y otros estilos pueden crear contextos nuevos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Subir z-index indefinidamente sin inspeccionar los stacking contexts de los ancestros.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Positioning depends on containing and scroll blocks. z-index is scoped by stacking contexts, so I inspect ancestor styles instead of escalating numbers.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion:
      'How would you explain Positioning and stacking contexts and apply it in a production frontend?',
    shortAnswer: 'Positioning depends on containing and scroll blocks.',
    seniorAnswer:
      'Positioning depends on containing and scroll blocks. z-index is scoped by stacking contexts, so I inspect ancestor styles instead of escalating numbers. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Positioning and stacking contexts sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Positioning and stacking contexts?',
        options: [
          'It automatically validates every external value at runtime.',
          'Positioning depends on containing and scroll blocks.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Positioning depends on containing and scroll blocks. z-index is scoped by stacking contexts, so I inspect ancestor styles instead of escalating numbers. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'responsive-design-and-css-variables',
    title: 'Responsive design and CSS variables',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'Responsive design adapta contenido y controles a espacio disponible, no solo a nombres de dispositivos.',
    objectives: [
      'Explicar el contrato de Responsive design and CSS variables con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Responsive design adapta contenido y controles a espacio disponible, no solo a nombres de dispositivos. Centraliza color, spacing y dimensiones en custom properties y usa breakpoints donde el contenido necesita cambiar.',
      'Comprueba textos largos, zoom y teclado, no únicamente un screenshot de escritorio.',
    ],
    concepts: ['Responsive design', 'CSS variables'],
    examples: [
      {
        title: 'Worked example',
        language: 'css',
        code: ':root {\n  --space: 1rem;\n}\n.layout {\n  gap: var(--space);\n}\n@media (max-width: 48rem) {\n  .layout {\n    grid-template-columns: 1fr;\n  }\n}',
        explanation:
          'Responsive design adapta contenido y controles a espacio disponible, no solo a nombres de dispositivos. Centraliza color, spacing y dimensiones en custom properties y usa breakpoints donde el contenido necesita cambiar. Comprueba textos largos, zoom y teclado, no únicamente un screenshot de escritorio.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Comprueba textos largos, zoom y teclado, no únicamente un screenshot de escritorio.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Ocultar funcionalidad esencial en mobile para que el layout parezca limpio.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Responsive design preserves functionality as available space changes. Design tokens centralize intent, and I test zoom, long content and keyboard flows.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion:
      'How would you explain Responsive design and CSS variables and apply it in a production frontend?',
    shortAnswer: 'Responsive design preserves functionality as available space changes.',
    seniorAnswer:
      'Responsive design preserves functionality as available space changes. Design tokens centralize intent, and I test zoom, long content and keyboard flows. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Responsive design and CSS variables sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Responsive design and CSS variables?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Responsive design preserves functionality as available space changes.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Responsive design preserves functionality as available space changes. Design tokens centralize intent, and I test zoom, long content and keyboard flows. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'browser-rendering-reflow-and-repaint',
    title: 'Browser rendering, reflow and repaint',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary: 'El navegador construye estructuras de estilo y layout, pinta y compone capas.',
    objectives: [
      'Explicar el contrato de Browser rendering, reflow and repaint con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El navegador construye estructuras de estilo y layout, pinta y compone capas. Cambiar dimensiones puede disparar layout; leer medidas inmediatamente después de escribir estilos puede forzar trabajo síncrono.',
      'Agrupa lecturas y escrituras, evita layout thrashing y mide el resultado en DevTools.',
    ],
    concepts: ['Browser rendering, reflow', 'repaint'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const widths = elements.map(\n  (element) => element.getBoundingClientRect().width,\n);\nelements.forEach((element, i) => {\n  element.style.width = widths[i] + 'px';\n});",
        explanation:
          'El navegador construye estructuras de estilo y layout, pinta y compone capas. Cambiar dimensiones puede disparar layout; leer medidas inmediatamente después de escribir estilos puede forzar trabajo síncrono. Agrupa lecturas y escrituras, evita layout thrashing y mide el resultado en DevTools.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Agrupa lecturas y escrituras, evita layout thrashing y mide el resultado en DevTools.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Alternar lectura y escritura dentro de un loop y forzar layout repetidamente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Layout and paint have different costs. I batch DOM reads and writes and use profiling to verify whether a change causes forced layout or expensive repainting.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion:
      'How would you explain Browser rendering, reflow and repaint and apply it in a production frontend?',
    shortAnswer: 'Layout and paint have different costs.',
    seniorAnswer:
      'Layout and paint have different costs. I batch DOM reads and writes and use profiling to verify whether a change causes forced layout or expensive repainting. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Browser rendering, reflow and repaint sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Browser rendering, reflow and repaint?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Layout and paint have different costs.',
        ],
        answer: 3,
        explanation:
          'Layout and paint have different costs. I batch DOM reads and writes and use profiling to verify whether a change causes forced layout or expensive repainting. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'aria-keyboard-and-focus-management',
    title: 'ARIA, keyboard and focus management',
    category: 'html-css',
    moduleId: 'html-accessibility',
    difficulty: 'Easy',
    minutes: 12,
    summary:
      'ARIA agrega significado cuando HTML nativo no lo expresa, pero no crea comportamiento de teclado.',
    objectives: [
      'Explicar el contrato de ARIA, keyboard and focus management con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'ARIA agrega significado cuando HTML nativo no lo expresa, pero no crea comportamiento de teclado. Una UI con tabs, menú o diálogo debe tener roles, nombres, teclas y foco coherentes.',
      'Restaura foco tras cerrar overlays y anuncia resultados importantes sin interrumpir al usuario en cada actualización.',
    ],
    concepts: ['ARIA, keyboard', 'focus management'],
    examples: [
      {
        title: 'Worked example',
        language: 'html',
        code: '<button aria-expanded="false" aria-controls="menu">Options</button>\n<p role="status">3 results loaded</p>',
        explanation:
          'ARIA agrega significado cuando HTML nativo no lo expresa, pero no crea comportamiento de teclado. Una UI con tabs, menú o diálogo debe tener roles, nombres, teclas y foco coherentes. Restaura foco tras cerrar overlays y anuncia resultados importantes sin interrumpir al usuario en cada actualización.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Restaura foco tras cerrar overlays y anuncia resultados importantes sin interrumpir al usuario en cada actualización.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Agregar role=button sin Enter/Space o usar aria-label para esconder texto visible incoherente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'ARIA describes semantics but does not implement interaction. Native controls, predictable keyboard behavior and deliberate focus management are the foundation.',
      'I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    ],
    interviewQuestion:
      'How would you explain ARIA, keyboard and focus management and apply it in a production frontend?',
    shortAnswer: 'ARIA describes semantics but does not implement interaction.',
    seniorAnswer:
      'ARIA describes semantics but does not implement interaction. Native controls, predictable keyboard behavior and deliberate focus management are the foundation. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de ARIA, keyboard and focus management sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes ARIA, keyboard and focus management?',
        options: [
          'ARIA describes semantics but does not implement interaction.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'ARIA describes semantics but does not implement interaction. Native controls, predictable keyboard behavior and deliberate focus management are the foundation. I would check semantic structure, responsive constraints, zoom and keyboard navigation. Automated accessibility tooling complements a manual user-flow review.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'unit-integration-and-end-to-end-testing',
    title: 'Unit, integration and end-to-end testing',
    category: 'testing',
    moduleId: 'frontend-testing',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Unit tests verifican lógica aislada, integration tests validan colaboración entre partes y E2E ejercitan un flujo desde el punto de vista del usuario.',
    objectives: [
      'Explicar el contrato de Unit, integration and end-to-end testing con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Unit tests verifican lógica aislada, integration tests validan colaboración entre partes y E2E ejercitan un flujo desde el punto de vista del usuario. Ningún nivel reemplaza a todos los demás: equilibra coste, velocidad y fidelidad según el riesgo.',
      'Un test que solo replica la implementación suele ser frágil y poco informativo.',
    ],
    concepts: ['Unit, integration', 'end-to-end testing'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'expect(calculateTotal([{ price: 10, quantity: 2 }])).toBe(20);',
        explanation:
          'Unit tests verifican lógica aislada, integration tests validan colaboración entre partes y E2E ejercitan un flujo desde el punto de vista del usuario. Ningún nivel reemplaza a todos los demás: equilibra coste, velocidad y fidelidad según el riesgo. Un test que solo replica la implementación suele ser frágil y poco informativo.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un test que solo replica la implementación suele ser frágil y poco informativo.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Medir calidad exclusivamente por porcentaje de coverage o por cantidad de tests.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I choose test levels based on risk and behavior. Coverage helps find gaps, but a meaningful assertion and realistic failure scenario matter more than a number.',
      'I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    ],
    interviewQuestion:
      'How would you explain Unit, integration and end-to-end testing and apply it in a production frontend?',
    shortAnswer: 'I choose test levels based on risk and behavior.',
    seniorAnswer:
      'I choose test levels based on risk and behavior. Coverage helps find gaps, but a meaningful assertion and realistic failure scenario matter more than a number. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Unit, integration and end-to-end testing sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Unit, integration and end-to-end testing?',
        options: [
          'It automatically validates every external value at runtime.',
          'I choose test levels based on risk and behavior.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I choose test levels based on risk and behavior. Coverage helps find gaps, but a meaningful assertion and realistic failure scenario matter more than a number. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'vitest-jest-and-test-isolation',
    title: 'Vitest, Jest and test isolation',
    category: 'testing',
    moduleId: 'frontend-testing',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Vitest integra tooling moderno basado en Vite y ofrece mocks, spies y timers similares a Jest.',
    objectives: [
      'Explicar el contrato de Vitest, Jest and test isolation con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Vitest integra tooling moderno basado en Vite y ofrece mocks, spies y timers similares a Jest. Tests deterministas no deben depender del orden de ejecución ni de red real.',
      'Restaura mocks y timers cuando cambias comportamiento compartido, y usa fixtures pequeñas que hagan visible el contrato.',
    ],
    concepts: ['Vitest, Jest', 'test isolation'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const save = vi.fn().mockResolvedValue({ id: 1 });\nawait service.save();\nexpect(save).toHaveBeenCalledTimes(1);',
        explanation:
          'Vitest integra tooling moderno basado en Vite y ofrece mocks, spies y timers similares a Jest. Tests deterministas no deben depender del orden de ejecución ni de red real. Restaura mocks y timers cuando cambias comportamiento compartido, y usa fixtures pequeñas que hagan visible el contrato.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Restaura mocks y timers cuando cambias comportamiento compartido, y usa fixtures pequeñas que hagan visible el contrato.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Compartir un mock mutable entre tests y crear resultados que dependen del orden.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I isolate test state and use deterministic fixtures. Mocks should control boundaries, not replace the behavior that the test is meant to verify.',
      'I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    ],
    interviewQuestion:
      'How would you explain Vitest, Jest and test isolation and apply it in a production frontend?',
    shortAnswer: 'I isolate test state and use deterministic fixtures.',
    seniorAnswer:
      'I isolate test state and use deterministic fixtures. Mocks should control boundaries, not replace the behavior that the test is meant to verify. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Vitest, Jest and test isolation sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Vitest, Jest and test isolation?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I isolate test state and use deterministic fixtures.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I isolate test state and use deterministic fixtures. Mocks should control boundaries, not replace the behavior that the test is meant to verify. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'mocking-and-spies',
    title: 'Mocking and spies',
    category: 'testing',
    moduleId: 'frontend-testing',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Un mock reemplaza una dependencia y un spy observa o modifica un método existente.',
    objectives: [
      'Explicar el contrato de Mocking and spies con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un mock reemplaza una dependencia y un spy observa o modifica un método existente. Debes testear el comportamiento público y elegir el menor conjunto de dependencias a controlar.',
      'Un exceso de mocks puede hacer que un test pase aunque las piezas reales no colaboren correctamente.',
    ],
    concepts: ['Mocking', 'spies'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const request = vi.spyOn(api, 'load').mockResolvedValue([]);\nawait state.refresh();\nexpect(state.items()).toEqual([]);",
        explanation:
          'Un mock reemplaza una dependencia y un spy observa o modifica un método existente. Debes testear el comportamiento público y elegir el menor conjunto de dependencias a controlar. Un exceso de mocks puede hacer que un test pase aunque las piezas reales no colaboren correctamente.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un exceso de mocks puede hacer que un test pase aunque las piezas reales no colaboren correctamente.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Assertar únicamente que se llamó un método privado, sin comprobar el estado observable.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Mocks control external boundaries; spies observe calls. I assert user-visible state transitions so the test remains useful through refactoring.',
      'I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    ],
    interviewQuestion:
      'How would you explain Mocking and spies and apply it in a production frontend?',
    shortAnswer: 'Mocks control external boundaries; spies observe calls.',
    seniorAnswer:
      'Mocks control external boundaries; spies observe calls. I assert user-visible state transitions so the test remains useful through refactoring. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Mocking and spies sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Mocking and spies?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Mocks control external boundaries; spies observe calls.',
        ],
        answer: 3,
        explanation:
          'Mocks control external boundaries; spies observe calls. I assert user-visible state transitions so the test remains useful through refactoring. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'angular-testbed-and-dependency-injection-in-tests',
    title: 'Angular TestBed and dependency injection in tests',
    category: 'testing',
    moduleId: 'frontend-testing',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'TestBed construye un entorno de DI y permite crear componentes, configurar providers y probar templates reales.',
    objectives: [
      'Explicar el contrato de Angular TestBed and dependency injection in tests con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'TestBed construye un entorno de DI y permite crear componentes, configurar providers y probar templates reales. Para lógica que no necesita DOM, runInInjectionContext permite construir objetos con inject.',
      'Los providers declarados en un componente pueden requerir overrideComponent en vez de un mock a nivel de módulo.',
    ],
    concepts: ['Angular TestBed', 'dependency injection in tests'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'TestBed.configureTestingModule({\n  providers: [{ provide: Api, useValue: mockApi }],\n});\nconst state = TestBed.runInInjectionContext(() => new State());',
        explanation:
          'TestBed construye un entorno de DI y permite crear componentes, configurar providers y probar templates reales. Para lógica que no necesita DOM, runInInjectionContext permite construir objetos con inject. Los providers declarados en un componente pueden requerir overrideComponent en vez de un mock a nivel de módulo.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Los providers declarados en un componente pueden requerir overrideComponent en vez de un mock a nivel de módulo.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Asumir que un provider global siempre reemplaza un provider local del componente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'TestBed models Angular DI and rendering. Provider scope affects mocking, and pure state logic can be tested without rendering an entire page.',
      'I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    ],
    interviewQuestion:
      'How would you explain Angular TestBed and dependency injection in tests and apply it in a production frontend?',
    shortAnswer: 'TestBed models Angular DI and rendering.',
    seniorAnswer:
      'TestBed models Angular DI and rendering. Provider scope affects mocking, and pure state logic can be tested without rendering an entire page. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Angular TestBed and dependency injection in tests sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Angular TestBed and dependency injection in tests?',
        options: [
          'TestBed models Angular DI and rendering.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'TestBed models Angular DI and rendering. Provider scope affects mocking, and pure state logic can be tested without rendering an entire page. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'http-testing',
    title: 'HTTP testing',
    category: 'testing',
    moduleId: 'frontend-testing',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'HTTP testing intercepta requests del cliente y permite inspeccionar URL, método, parámetros y payload antes de responder.',
    objectives: [
      'Explicar el contrato de HTTP testing con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'HTTP testing intercepta requests del cliente y permite inspeccionar URL, método, parámetros y payload antes de responder. Cubre success, errores y cancellation cuando importan para el flujo.',
      'Verifica que no queden requests inesperadas después del test y evita llamadas de red reales para unit tests.',
    ],
    concepts: ['HTTP testing'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const request = http.expectOne('/api/items');\nexpect(request.request.method).toBe('GET');\nrequest.flush([{ id: 1 }]);\nhttp.verify();",
        explanation:
          'HTTP testing intercepta requests del cliente y permite inspeccionar URL, método, parámetros y payload antes de responder. Cubre success, errores y cancellation cuando importan para el flujo. Verifica que no queden requests inesperadas después del test y evita llamadas de red reales para unit tests.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Verifica que no queden requests inesperadas después del test y evita llamadas de red reales para unit tests.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Probar solo el retorno y no detectar una URL o un filtro incorrecto.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'HTTP tests verify request contracts and controlled responses. I cover failure cleanup and unexpected requests, not only happy-path payloads.',
      'I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    ],
    interviewQuestion: 'How would you explain HTTP testing and apply it in a production frontend?',
    shortAnswer: 'HTTP tests verify request contracts and controlled responses.',
    seniorAnswer:
      'HTTP tests verify request contracts and controlled responses. I cover failure cleanup and unexpected requests, not only happy-path payloads. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de HTTP testing sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes HTTP testing?',
        options: [
          'It automatically validates every external value at runtime.',
          'HTTP tests verify request contracts and controlled responses.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'HTTP tests verify request contracts and controlled responses. I cover failure cleanup and unexpected requests, not only happy-path payloads. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'testing-signals-and-observables',
    title: 'Testing signals and Observables',
    category: 'testing',
    moduleId: 'frontend-testing',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Los tests de signals deben comprobar valores derivados y transiciones relevantes, no el número de efectos internos.',
    objectives: [
      'Explicar el contrato de Testing signals and Observables con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Los tests de signals deben comprobar valores derivados y transiciones relevantes, no el número de efectos internos. Los tests de streams también necesitan orden, completion, errores y cancellation.',
      'Para timing determinista usa TestScheduler o fake timers en lugar de sleeps arbitrarios.',
    ],
    concepts: ['Testing signals', 'Observables'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const count = signal(1);\nconst double = computed(() => count() * 2);\ncount.set(3);\nexpect(double()).toBe(6);',
        explanation:
          'Los tests de signals deben comprobar valores derivados y transiciones relevantes, no el número de efectos internos. Los tests de streams también necesitan orden, completion, errores y cancellation. Para timing determinista usa TestScheduler o fake timers en lugar de sleeps arbitrarios.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para timing determinista usa TestScheduler o fake timers en lugar de sleeps arbitrarios.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Agregar setTimeout en tests solo para dar tiempo sin entender qué tarea está pendiente.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I assert reactive outcomes and lifecycle semantics. Deterministic schedulers are better than arbitrary delays for timing-sensitive behavior.',
      'I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    ],
    interviewQuestion:
      'How would you explain Testing signals and Observables and apply it in a production frontend?',
    shortAnswer: 'I assert reactive outcomes and lifecycle semantics.',
    seniorAnswer:
      'I assert reactive outcomes and lifecycle semantics. Deterministic schedulers are better than arbitrary delays for timing-sensitive behavior. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Testing signals and Observables sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Testing signals and Observables?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I assert reactive outcomes and lifecycle semantics.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I assert reactive outcomes and lifecycle semantics. Deterministic schedulers are better than arbitrary delays for timing-sensitive behavior. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'async-testing-and-fake-timers',
    title: 'Async testing and fake timers',
    category: 'testing',
    moduleId: 'frontend-testing',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Await debe cubrir la operación que produce el resultado, y los timers falsos necesitan avanzar tanto scheduling como Promises cuando la librería lo requiere.',
    objectives: [
      'Explicar el contrato de Async testing and fake timers con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Await debe cubrir la operación que produce el resultado, y los timers falsos necesitan avanzar tanto scheduling como Promises cuando la librería lo requiere. Define una Promise controlada para mantener una request pendiente y comprobar concurrency.',
      'Un test de debounce debe verificar que no ejecuta temprano y que utiliza la última entrada.',
    ],
    concepts: ['Async testing', 'fake timers'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "vi.useFakeTimers();\nrunDebounced('A');\nrunDebounced('B');\nawait vi.advanceTimersByTimeAsync(300);\nexpect(save).toHaveBeenCalledExactlyOnceWith('B');",
        explanation:
          'Await debe cubrir la operación que produce el resultado, y los timers falsos necesitan avanzar tanto scheduling como Promises cuando la librería lo requiere. Define una Promise controlada para mantener una request pendiente y comprobar concurrency. Un test de debounce debe verificar que no ejecuta temprano y que utiliza la última entrada.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un test de debounce debe verificar que no ejecuta temprano y que utiliza la última entrada.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Olvidar await o permitir que el test termine antes de la aserción asíncrona.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Async tests must await the actual outcome. Controlled promises and fake timers let me verify pending states and cleanup without real waiting.',
      'I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    ],
    interviewQuestion:
      'How would you explain Async testing and fake timers and apply it in a production frontend?',
    shortAnswer: 'Async tests must await the actual outcome.',
    seniorAnswer:
      'Async tests must await the actual outcome. Controlled promises and fake timers let me verify pending states and cleanup without real waiting. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Async testing and fake timers sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Async testing and fake timers?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Async tests must await the actual outcome.',
        ],
        answer: 3,
        explanation:
          'Async tests must await the actual outcome. Controlled promises and fake timers let me verify pending states and cleanup without real waiting. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'coverage-testing-pyramid-and-tdd',
    title: 'Coverage, testing pyramid and TDD',
    category: 'testing',
    moduleId: 'frontend-testing',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Coverage indica qué código se ejecutó, no si las aserciones detectan defects.',
    objectives: [
      'Explicar el contrato de Coverage, testing pyramid and TDD con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Coverage indica qué código se ejecutó, no si las aserciones detectan defects. La pirámide busca muchas pruebas rápidas y pocas lentas, pero su distribución depende del producto.',
      'TDD usa red, green y refactor para definir un contrato: escribir un test que ya pasa no demuestra que protege el bug esperado.',
    ],
    concepts: ['Coverage, testing pyramid', 'TDD'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: '// Regression: keep request A pending, trigger B, and assert A still owns busy state.',
        explanation:
          'Coverage indica qué código se ejecutó, no si las aserciones detectan defects. La pirámide busca muchas pruebas rápidas y pocas lentas, pero su distribución depende del producto. TDD usa red, green y refactor para definir un contrato: escribir un test que ya pasa no demuestra que protege el bug esperado.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: TDD usa red, green y refactor para definir un contrato: escribir un test que ya pasa no demuestra que protege el bug esperado.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir branch coverage alto con una validación completa de casos de negocio.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Coverage is evidence of execution, not proof of correctness. I use behavior-focused regression tests and a test mix appropriate to the product risk.',
      'I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    ],
    interviewQuestion:
      'How would you explain Coverage, testing pyramid and TDD and apply it in a production frontend?',
    shortAnswer: 'Coverage is evidence of execution, not proof of correctness.',
    seniorAnswer:
      'Coverage is evidence of execution, not proof of correctness. I use behavior-focused regression tests and a test mix appropriate to the product risk. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Coverage, testing pyramid and TDD sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Coverage, testing pyramid and TDD?',
        options: [
          'Coverage is evidence of execution, not proof of correctness.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Coverage is evidence of execution, not proof of correctness. I use behavior-focused regression tests and a test mix appropriate to the product risk. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'bdd-cypress-and-ci-cd',
    title: 'BDD, Cypress and CI/CD',
    category: 'testing',
    moduleId: 'frontend-testing',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'BDD describe comportamiento con ejemplos comprensibles; E2E tools como Cypress o Playwright ejercitan ese flujo en navegador.',
    objectives: [
      'Explicar el contrato de BDD, Cypress and CI/CD con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'BDD describe comportamiento con ejemplos comprensibles; E2E tools como Cypress o Playwright ejercitan ese flujo en navegador. La pipeline debe instalar dependencias reproducibles, ejecutar checks y publicar artefactos útiles para investigar fallos.',
      'No ocultes flaky tests con retries ilimitados: identifica el race o dependencia ambiental.',
    ],
    concepts: ['BDD, Cypress', 'CI/CD'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: '// Given a saved draft, when the page reloads, then the editor restores that exact draft.',
        explanation:
          'BDD describe comportamiento con ejemplos comprensibles; E2E tools como Cypress o Playwright ejercitan ese flujo en navegador. La pipeline debe instalar dependencias reproducibles, ejecutar checks y publicar artefactos útiles para investigar fallos. No ocultes flaky tests con retries ilimitados: identifica el race o dependencia ambiental.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No ocultes flaky tests con retries ilimitados: identifica el race o dependencia ambiental.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar selectores frágiles o timeouts largos para compensar un estado de UI no observable.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I use stable behavior-oriented selectors and observable readiness. CI should produce reproducible checks and useful artifacts rather than hiding flaky behavior behind retries.',
      'I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    ],
    interviewQuestion:
      'How would you explain BDD, Cypress and CI/CD and apply it in a production frontend?',
    shortAnswer: 'I use stable behavior-oriented selectors and observable readiness.',
    seniorAnswer:
      'I use stable behavior-oriented selectors and observable readiness. CI should produce reproducible checks and useful artifacts rather than hiding flaky behavior behind retries. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de BDD, Cypress and CI/CD sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes BDD, Cypress and CI/CD?',
        options: [
          'It automatically validates every external value at runtime.',
          'I use stable behavior-oriented selectors and observable readiness.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I use stable behavior-oriented selectors and observable readiness. CI should produce reproducible checks and useful artifacts rather than hiding flaky behavior behind retries. I would select a test boundary based on risk, control external dependencies and assert meaningful outcomes. I would make the test fail for the original defect before relying on it as regression protection.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'core-web-vitals',
    title: 'Core Web Vitals',
    category: 'performance',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'LCP mide contenido principal visible, INP mide respuesta de interacción y CLS mide estabilidad visual.',
    objectives: [
      'Explicar el contrato de Core Web Vitals con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'LCP mide contenido principal visible, INP mide respuesta de interacción y CLS mide estabilidad visual. Los datos de campo reflejan usuarios reales, mientras Lighthouse es una medición de laboratorio con condiciones controladas.',
      'Optimizar una métrica puede afectar otra: prioriza recursos críticos, reserva espacio y reduce long tasks.',
    ],
    concepts: ['Core Web Vitals'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: '// Reserve media dimensions and defer non-critical code.\n<img src="hero.webp" width="800" height="450" alt="Product overview" />;',
        explanation:
          'LCP mide contenido principal visible, INP mide respuesta de interacción y CLS mide estabilidad visual. Los datos de campo reflejan usuarios reales, mientras Lighthouse es una medición de laboratorio con condiciones controladas. Optimizar una métrica puede afectar otra: prioriza recursos críticos, reserva espacio y reduce long tasks.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Optimizar una métrica puede afectar otra: prioriza recursos críticos, reserva espacio y reduce long tasks.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar un score aislado de Lighthouse como garantía para todos los usuarios.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Core Web Vitals describe loading, interaction and stability. I distinguish field data from lab measurements and prioritize changes based on actual user impact.',
      'I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    ],
    interviewQuestion:
      'How would you explain Core Web Vitals and apply it in a production frontend?',
    shortAnswer: 'Core Web Vitals describe loading, interaction and stability.',
    seniorAnswer:
      'Core Web Vitals describe loading, interaction and stability. I distinguish field data from lab measurements and prioritize changes based on actual user impact. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Core Web Vitals sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Core Web Vitals?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Core Web Vitals describe loading, interaction and stability.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Core Web Vitals describe loading, interaction and stability. I distinguish field data from lab measurements and prioritize changes based on actual user impact. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://web.dev/articles/vitals',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'bundle-optimization-code-splitting-and-tree-shaking',
    title: 'Bundle optimization, code splitting and tree shaking',
    category: 'performance',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'Code splitting controla cuándo se entrega código, mientras tree shaking elimina exports no usados cuando el módulo permite análisis estático.',
    objectives: [
      'Explicar el contrato de Bundle optimization, code splitting and tree shaking con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Code splitting controla cuándo se entrega código, mientras tree shaking elimina exports no usados cuando el módulo permite análisis estático. Una dependencia aparentemente pequeña puede traer mucho código o side effects.',
      'Inspecciona los chunks de rutas frecuentes y mide transferencia y ejecución, no solo kilobytes del bundle inicial.',
    ],
    concepts: ['Bundle optimization, code splitting', 'tree shaking'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const chart = await import('echarts');\n// Load the chart library only when the visualization is used.",
        explanation:
          'Code splitting controla cuándo se entrega código, mientras tree shaking elimina exports no usados cuando el módulo permite análisis estático. Una dependencia aparentemente pequeña puede traer mucho código o side effects. Inspecciona los chunks de rutas frecuentes y mide transferencia y ejecución, no solo kilobytes del bundle inicial.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Inspecciona los chunks de rutas frecuentes y mide transferencia y ejecución, no solo kilobytes del bundle inicial.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Mover código a un lazy chunk y afirmar que dejó de tener coste.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Code splitting defers delivery and tree shaking removes unused code. I inspect dependency cost and route-level performance rather than optimizing only initial size.',
      'I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    ],
    interviewQuestion:
      'How would you explain Bundle optimization, code splitting and tree shaking and apply it in a production frontend?',
    shortAnswer: 'Code splitting defers delivery and tree shaking removes unused code.',
    seniorAnswer:
      'Code splitting defers delivery and tree shaking removes unused code. I inspect dependency cost and route-level performance rather than optimizing only initial size. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Bundle optimization, code splitting and tree shaking sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Bundle optimization, code splitting and tree shaking?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Code splitting defers delivery and tree shaking removes unused code.',
        ],
        answer: 3,
        explanation:
          'Code splitting defers delivery and tree shaking removes unused code. I inspect dependency cost and route-level performance rather than optimizing only initial size. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'http-caching-and-image-optimization',
    title: 'HTTP caching and image optimization',
    category: 'performance',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'Cache-Control, validators como ETag y caches de aplicación tienen diferentes scopes y políticas.',
    objectives: [
      'Explicar el contrato de HTTP caching and image optimization con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Cache-Control, validators como ETag y caches de aplicación tienen diferentes scopes y políticas. Datos personalizados requieren cuidado para evitar compartir respuestas entre usuarios.',
      'En imágenes, elige dimensiones adecuadas, formatos modernos y loading policy; lazy loading del recurso principal puede perjudicar LCP.',
    ],
    concepts: ['HTTP caching', 'image optimization'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: '// Static hashed assets: Cache-Control: public, max-age=31536000, immutable\n// Personalized responses need an appropriate private cache policy.',
        explanation:
          'Cache-Control, validators como ETag y caches de aplicación tienen diferentes scopes y políticas. Datos personalizados requieren cuidado para evitar compartir respuestas entre usuarios. En imágenes, elige dimensiones adecuadas, formatos modernos y loading policy; lazy loading del recurso principal puede perjudicar LCP.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: En imágenes, elige dimensiones adecuadas, formatos modernos y loading policy; lazy loading del recurso principal puede perjudicar LCP.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Cachear respuestas auth de usuarios distintos con una clave basada solo en la URL.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Caching needs a key and lifetime that match the data ownership. I optimize image size and priority separately from application data caching.',
      'I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    ],
    interviewQuestion:
      'How would you explain HTTP caching and image optimization and apply it in a production frontend?',
    shortAnswer: 'Caching needs a key and lifetime that match the data ownership.',
    seniorAnswer:
      'Caching needs a key and lifetime that match the data ownership. I optimize image size and priority separately from application data caching. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de HTTP caching and image optimization sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes HTTP caching and image optimization?',
        options: [
          'Caching needs a key and lifetime that match the data ownership.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Caching needs a key and lifetime that match the data ownership. I optimize image size and priority separately from application data caching. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'devtools-and-lighthouse',
    title: 'DevTools and Lighthouse',
    category: 'performance',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'DevTools ayuda a investigar CPU, requests, memory y layout en condiciones concretas.',
    objectives: [
      'Explicar el contrato de DevTools and Lighthouse con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'DevTools ayuda a investigar CPU, requests, memory y layout en condiciones concretas. Lighthouse detecta oportunidades y calcula scores, pero no reemplaza un perfil de interacción real.',
      'Formula una hipótesis, reproduce un flujo, mide antes y después y evita optimizaciones que solo mejoran un benchmark irrelevante.',
    ],
    concepts: ['DevTools', 'Lighthouse'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "performance.mark('search-start');\n// render results\nperformance.mark('search-end');\nperformance.measure('search', 'search-start', 'search-end');",
        explanation:
          'DevTools ayuda a investigar CPU, requests, memory y layout en condiciones concretas. Lighthouse detecta oportunidades y calcula scores, pero no reemplaza un perfil de interacción real. Formula una hipótesis, reproduce un flujo, mide antes y después y evita optimizaciones que solo mejoran un benchmark irrelevante.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Formula una hipótesis, reproduce un flujo, mide antes y después y evita optimizaciones que solo mejoran un benchmark irrelevante.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Comparar mediciones con condiciones de red o CPU distintas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I use profiling to test a hypothesis with reproducible conditions. Audit tools help discover issues, but real interaction traces guide the fix.',
      'I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    ],
    interviewQuestion:
      'How would you explain DevTools and Lighthouse and apply it in a production frontend?',
    shortAnswer: 'I use profiling to test a hypothesis with reproducible conditions.',
    seniorAnswer:
      'I use profiling to test a hypothesis with reproducible conditions. Audit tools help discover issues, but real interaction traces guide the fix. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de DevTools and Lighthouse sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes DevTools and Lighthouse?',
        options: [
          'It automatically validates every external value at runtime.',
          'I use profiling to test a hypothesis with reproducible conditions.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I use profiling to test a hypothesis with reproducible conditions. Audit tools help discover issues, but real interaction traces guide the fix. I would establish a reproducible baseline and measure the relevant interaction before optimizing. I would distinguish laboratory results, real user data and theoretical algorithm growth.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'xss-and-contextual-sanitization',
    title: 'XSS and contextual sanitization',
    category: 'security',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'XSS ejecuta script mediante contenido no confiable en un contexto vulnerable.',
    objectives: [
      'Explicar el contrato de XSS and contextual sanitization con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'XSS ejecuta script mediante contenido no confiable en un contexto vulnerable. Interpolación de texto, atributos, URLs y HTML necesitan políticas distintas.',
      'Evita HTML arbitrario, usa sanitización adecuada cuando sea necesario y no trates una CSP como sustituto de encoding y validación de contenidos.',
    ],
    concepts: ['XSS', 'contextual sanitization'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'element.textContent = userInput; // text, not HTML\n// Avoid element.innerHTML = userInput;',
        explanation:
          'XSS ejecuta script mediante contenido no confiable en un contexto vulnerable. Interpolación de texto, atributos, URLs y HTML necesitan políticas distintas. Evita HTML arbitrario, usa sanitización adecuada cuando sea necesario y no trates una CSP como sustituto de encoding y validación de contenidos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Evita HTML arbitrario, usa sanitización adecuada cuando sea necesario y no trates una CSP como sustituto de encoding y validación de contenidos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Usar un sanitizer genérico para justificar cualquier HTML o bypass del framework.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'XSS prevention is contextual. I prefer text rendering, constrain allowed markup and use CSP as defense in depth rather than a replacement for safe rendering.',
      'I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    ],
    interviewQuestion:
      'How would you explain XSS and contextual sanitization and apply it in a production frontend?',
    shortAnswer: 'XSS prevention is contextual.',
    seniorAnswer:
      'XSS prevention is contextual. I prefer text rendering, constrain allowed markup and use CSP as defense in depth rather than a replacement for safe rendering. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de XSS and contextual sanitization sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes XSS and contextual sanitization?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'XSS prevention is contextual.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'XSS prevention is contextual. I prefer text rendering, constrain allowed markup and use CSP as defense in depth rather than a replacement for safe rendering. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'csrf-and-samesite-cookies',
    title: 'CSRF and SameSite cookies',
    category: 'security',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'CSRF aprovecha credenciales que el navegador envía automáticamente para ejecutar una acción no deseada.',
    objectives: [
      'Explicar el contrato de CSRF and SameSite cookies con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'CSRF aprovecha credenciales que el navegador envía automáticamente para ejecutar una acción no deseada. SameSite reduce escenarios de cross-site requests, pero necesita configuración adecuada y puede requerir tokens CSRF para workflows específicos.',
      'El frontend no puede imponer por sí solo todas las defensas del servidor.',
    ],
    concepts: ['CSRF', 'SameSite cookies'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: '// Server response: Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax',
        explanation:
          'CSRF aprovecha credenciales que el navegador envía automáticamente para ejecutar una acción no deseada. SameSite reduce escenarios de cross-site requests, pero necesita configuración adecuada y puede requerir tokens CSRF para workflows específicos. El frontend no puede imponer por sí solo todas las defensas del servidor.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: El frontend no puede imponer por sí solo todas las defensas del servidor.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Confundir XSS con CSRF o suponer que CORS es una protección completa contra CSRF.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'CSRF targets automatically attached credentials. Cookie policy and server-side request validation matter; CORS is not a universal CSRF defense.',
      'I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    ],
    interviewQuestion:
      'How would you explain CSRF and SameSite cookies and apply it in a production frontend?',
    shortAnswer: 'CSRF targets automatically attached credentials.',
    seniorAnswer:
      'CSRF targets automatically attached credentials. Cookie policy and server-side request validation matter; CORS is not a universal CSRF defense. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de CSRF and SameSite cookies sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes CSRF and SameSite cookies?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'CSRF targets automatically attached credentials.',
        ],
        answer: 3,
        explanation:
          'CSRF targets automatically attached credentials. Cookie policy and server-side request validation matter; CORS is not a universal CSRF defense. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'cors',
    title: 'CORS',
    category: 'security',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'CORS es una política del navegador que controla lectura cross-origin según headers del servidor.',
    objectives: [
      'Explicar el contrato de CORS con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'CORS es una política del navegador que controla lectura cross-origin según headers del servidor. No es autorización y no impide a un cliente fuera del navegador llamar una API.',
      'Una configuración con credentials requiere origins específicos y una evaluación de qué consumidores deben recibir datos.',
    ],
    concepts: ['CORS'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: '// Server: Access-Control-Allow-Origin: https://app.example.com\n// Server: Access-Control-Allow-Credentials: true',
        explanation:
          'CORS es una política del navegador que controla lectura cross-origin según headers del servidor. No es autorización y no impide a un cliente fuera del navegador llamar una API. Una configuración con credentials requiere origins específicos y una evaluación de qué consumidores deben recibir datos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Una configuración con credentials requiere origins específicos y una evaluación de qué consumidores deben recibir datos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Intentar arreglar CORS desde el cliente agregando Access-Control-Allow-Origin a la request.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'CORS controls browser cross-origin access, not API authorization. The server must define allowed origins and independently authenticate and authorize requests.',
      'I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    ],
    interviewQuestion: 'How would you explain CORS and apply it in a production frontend?',
    shortAnswer: 'CORS controls browser cross-origin access, not API authorization.',
    seniorAnswer:
      'CORS controls browser cross-origin access, not API authorization. The server must define allowed origins and independently authenticate and authorize requests. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de CORS sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes CORS?',
        options: [
          'CORS controls browser cross-origin access, not API authorization.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'CORS controls browser cross-origin access, not API authorization. The server must define allowed origins and independently authenticate and authorize requests. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'jwt-cookies-and-secure-token-handling',
    title: 'JWT, cookies and secure token handling',
    category: 'security',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'Un JWT firmado no es necesariamente cifrado; su payload puede leerse.',
    objectives: [
      'Explicar el contrato de JWT, cookies and secure token handling con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un JWT firmado no es necesariamente cifrado; su payload puede leerse. LocalStorage es accesible a JavaScript y expone tokens ante XSS, mientras HttpOnly cookies reducen esa lectura pero requieren considerar CSRF.',
      'Elige almacenamiento, expiración, refresh y revocación como una política completa, no una receta aislada.',
    ],
    concepts: ['JWT, cookies', 'secure token handling'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: '// Frontend: do not log tokens or store secrets in source code.\n// Server: validate signature, issuer, audience, expiration and permissions.',
        explanation:
          'Un JWT firmado no es necesariamente cifrado; su payload puede leerse. LocalStorage es accesible a JavaScript y expone tokens ante XSS, mientras HttpOnly cookies reducen esa lectura pero requieren considerar CSRF. Elige almacenamiento, expiración, refresh y revocación como una política completa, no una receta aislada.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Elige almacenamiento, expiración, refresh y revocación como una política completa, no una receta aislada.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Asumir que decodificar un JWT prueba que el token es auténtico.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Token storage has trade-offs: JavaScript-readable storage increases XSS exposure, while cookies need CSRF considerations. Validation and authorization belong on the server.',
      'I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    ],
    interviewQuestion:
      'How would you explain JWT, cookies and secure token handling and apply it in a production frontend?',
    shortAnswer:
      'Token storage has trade-offs: JavaScript-readable storage increases XSS exposure, while cookies need CSRF considerations.',
    seniorAnswer:
      'Token storage has trade-offs: JavaScript-readable storage increases XSS exposure, while cookies need CSRF considerations. Validation and authorization belong on the server. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de JWT, cookies and secure token handling sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes JWT, cookies and secure token handling?',
        options: [
          'It automatically validates every external value at runtime.',
          'Token storage has trade-offs: JavaScript-readable storage increases XSS exposure, while cookies need CSRF considerations.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'Token storage has trade-offs: JavaScript-readable storage increases XSS exposure, while cookies need CSRF considerations. Validation and authorization belong on the server. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'localstorage-sessionstorage-and-indexeddb',
    title: 'LocalStorage, SessionStorage and IndexedDB',
    category: 'security',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'LocalStorage y SessionStorage son APIs síncronas para valores string, con scopes de persistencia distintos.',
    objectives: [
      'Explicar el contrato de LocalStorage, SessionStorage and IndexedDB con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'LocalStorage y SessionStorage son APIs síncronas para valores string, con scopes de persistencia distintos. IndexedDB permite datos estructurados, acceso asíncrono y transacciones, útil para drafts y progreso local.',
      'Ninguna es un almacén secreto; valida imports, versiona schema y maneja falta de espacio o bloqueo.',
    ],
    concepts: ['LocalStorage, SessionStorage', 'IndexedDB'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "localStorage.setItem('theme', 'dark');\n// IndexedDB transactions store structured study snapshots asynchronously.",
        explanation:
          'LocalStorage y SessionStorage son APIs síncronas para valores string, con scopes de persistencia distintos. IndexedDB permite datos estructurados, acceso asíncrono y transacciones, útil para drafts y progreso local. Ninguna es un almacén secreto; valida imports, versiona schema y maneja falta de espacio o bloqueo.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Ninguna es un almacén secreto; valida imports, versiona schema y maneja falta de espacio o bloqueo.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Guardar datos grandes en cada keystroke con LocalStorage y bloquear interacción.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Storage choice depends on size, lifetime and consistency. IndexedDB supports asynchronous structured persistence; all browser storage still needs failure handling and schema versioning.',
      'I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    ],
    interviewQuestion:
      'How would you explain LocalStorage, SessionStorage and IndexedDB and apply it in a production frontend?',
    shortAnswer: 'Storage choice depends on size, lifetime and consistency.',
    seniorAnswer:
      'Storage choice depends on size, lifetime and consistency. IndexedDB supports asynchronous structured persistence; all browser storage still needs failure handling and schema versioning. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de LocalStorage, SessionStorage and IndexedDB sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes LocalStorage, SessionStorage and IndexedDB?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Storage choice depends on size, lifetime and consistency.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Storage choice depends on size, lifetime and consistency. IndexedDB supports asynchronous structured persistence; all browser storage still needs failure handling and schema versioning. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'content-security-policy-and-workers',
    title: 'Content Security Policy and Workers',
    category: 'security',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'CSP limita fuentes de recursos y ejecución según una política del servidor, pero requiere probar third-party scripts y Workers.',
    objectives: [
      'Explicar el contrato de Content Security Policy and Workers con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'CSP limita fuentes de recursos y ejecución según una política del servidor, pero requiere probar third-party scripts y Workers. Un Web Worker separa trabajo CPU del hilo principal y puede terminarse ante timeout.',
      'No es una sandbox segura de código hostil: puede tener acceso a red y otros recursos del origin.',
    ],
    concepts: ['Content Security Policy', 'Workers'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "const worker = new Worker(new URL('./runner.worker', import.meta.url), {\n  type: 'module',\n});\nconst timeout = setTimeout(() => worker.terminate(), 3000);",
        explanation:
          'CSP limita fuentes de recursos y ejecución según una política del servidor, pero requiere probar third-party scripts y Workers. Un Web Worker separa trabajo CPU del hilo principal y puede terminarse ante timeout. No es una sandbox segura de código hostil: puede tener acceso a red y otros recursos del origin.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No es una sandbox segura de código hostil: puede tener acceso a red y otros recursos del origin.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Presentar un Worker con eval como una sandbox segura para código arbitrario de terceros.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Workers isolate CPU scheduling, not hostile-code capabilities. I use timeouts for local practice and document that a stronger trust boundary requires a different architecture.',
      'I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    ],
    interviewQuestion:
      'How would you explain Content Security Policy and Workers and apply it in a production frontend?',
    shortAnswer: 'Workers isolate CPU scheduling, not hostile-code capabilities.',
    seniorAnswer:
      'Workers isolate CPU scheduling, not hostile-code capabilities. I use timeouts for local practice and document that a stronger trust boundary requires a different architecture. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Content Security Policy and Workers sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Content Security Policy and Workers?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Workers isolate CPU scheduling, not hostile-code capabilities.',
        ],
        answer: 3,
        explanation:
          'Workers isolate CPU scheduling, not hostile-code capabilities. I use timeouts for local practice and document that a stronger trust boundary requires a different architecture. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'authentication-vs-authorization',
    title: 'Authentication vs authorization',
    category: 'security',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'Authentication verifica identidad; authorization decide qué puede hacer esa identidad con un recurso.',
    objectives: [
      'Explicar el contrato de Authentication vs authorization con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Authentication verifica identidad; authorization decide qué puede hacer esa identidad con un recurso. La UI puede esconder acciones no permitidas, pero el servidor debe validar cada operación y cada object ID.',
      'Modela permisos por caso de uso y no dependas de un rol visible en el navegador como fuente de autoridad.',
    ],
    concepts: ['Authentication vs authorization'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: "if (permissions.canEdit) showEditAction();\n// API must independently verify the user's permission for the specific resource.",
        explanation:
          'Authentication verifica identidad; authorization decide qué puede hacer esa identidad con un recurso. La UI puede esconder acciones no permitidas, pero el servidor debe validar cada operación y cada object ID. Modela permisos por caso de uso y no dependas de un rol visible en el navegador como fuente de autoridad.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Modela permisos por caso de uso y no dependas de un rol visible en el navegador como fuente de autoridad.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Considerar que esconder el botón impide una request directa a la API.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Authentication establishes identity and authorization controls actions on resources. Frontend permission checks improve UX but are not the enforcement boundary.',
      'I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    ],
    interviewQuestion:
      'How would you explain Authentication vs authorization and apply it in a production frontend?',
    shortAnswer:
      'Authentication establishes identity and authorization controls actions on resources.',
    seniorAnswer:
      'Authentication establishes identity and authorization controls actions on resources. Frontend permission checks improve UX but are not the enforcement boundary. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Authentication vs authorization sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Authentication vs authorization?',
        options: [
          'Authentication establishes identity and authorization controls actions on resources.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Authentication establishes identity and authorization controls actions on resources. Frontend permission checks improve UX but are not the enforcement boundary. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'frontend-security-responsibilities',
    title: 'Frontend security responsibilities',
    category: 'security',
    moduleId: 'performance-security',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'El frontend puede reducir exposición, manejar rendering seguro y no filtrar secretos, pero el backend debe imponer reglas de acceso, validación y rate limits.',
    objectives: [
      'Explicar el contrato de Frontend security responsibilities con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El frontend puede reducir exposición, manejar rendering seguro y no filtrar secretos, pero el backend debe imponer reglas de acceso, validación y rate limits. El cliente es modificable y sus checks no son confiables para integridad.',
      'Documenta límites y trade-offs, y prueba errores sin mostrar detalles internos sensibles.',
    ],
    concepts: ['Frontend security responsibilities'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: '// UI: safe text, explicit permission affordances, generic error notices.\n// API: authorization, input validation, constraints, rate limiting.',
        explanation:
          'El frontend puede reducir exposición, manejar rendering seguro y no filtrar secretos, pero el backend debe imponer reglas de acceso, validación y rate limits. El cliente es modificable y sus checks no son confiables para integridad. Documenta límites y trade-offs, y prueba errores sin mostrar detalles internos sensibles.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Documenta límites y trade-offs, y prueba errores sin mostrar detalles internos sensibles.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Atribuir al frontend responsabilidad exclusiva de seguridad del sistema completo.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I make client and server responsibilities explicit. The frontend is an untrusted execution environment, so critical integrity and authorization checks belong on the server.',
      'I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    ],
    interviewQuestion:
      'How would you explain Frontend security responsibilities and apply it in a production frontend?',
    shortAnswer: 'I make client and server responsibilities explicit.',
    seniorAnswer:
      'I make client and server responsibilities explicit. The frontend is an untrusted execution environment, so critical integrity and authorization checks belong on the server. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Frontend security responsibilities sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Frontend security responsibilities?',
        options: [
          'It automatically validates every external value at runtime.',
          'I make client and server responsibilities explicit.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I make client and server responsibilities explicit. The frontend is an untrusted execution environment, so critical integrity and authorization checks belong on the server. I would define the trust boundary and the server responsibilities explicitly. Client checks improve UX but cannot be the authority for protecting data or enforcing authorization.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        kind: 'official',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'solid-and-separation-of-concerns',
    title: 'SOLID and separation of concerns',
    category: 'architecture',
    moduleId: 'frontend-architecture',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'SOLID ofrece preguntas sobre responsabilidades, extensión, sustitución, contratos y dependencias.',
    objectives: [
      'Explicar el contrato de SOLID and separation of concerns con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'SOLID ofrece preguntas sobre responsabilidades, extensión, sustitución, contratos y dependencias. En frontend evita aplicarlo como una obligación de crear muchas clases: lo relevante es que cambios de UI, estado y API no se propaguen innecesariamente.',
      'Un componente pequeño no implica single responsibility si mezcla autorización, networking y rendering.',
    ],
    concepts: ['SOLID', 'separation of concerns'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'interface OrdersRepository {\n  load(): Promise<Order[]>;\n}\nclass OrdersState {\n  constructor(private repository: OrdersRepository) {}\n}',
        explanation:
          'SOLID ofrece preguntas sobre responsabilidades, extensión, sustitución, contratos y dependencias. En frontend evita aplicarlo como una obligación de crear muchas clases: lo relevante es que cambios de UI, estado y API no se propaguen innecesariamente. Un componente pequeño no implica single responsibility si mezcla autorización, networking y rendering.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un componente pequeño no implica single responsibility si mezcla autorización, networking y rendering.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Crear interfaces para cada helper sin un caso de sustitución o un límite útil.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I apply SOLID to change boundaries rather than class counts. Clear responsibilities and dependency contracts should reduce coupling, not add ceremonial layers.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain SOLID and separation of concerns and apply it in a production frontend?',
    shortAnswer: 'I apply SOLID to change boundaries rather than class counts.',
    seniorAnswer:
      'I apply SOLID to change boundaries rather than class counts. Clear responsibilities and dependency contracts should reduce coupling, not add ceremonial layers. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de SOLID and separation of concerns sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes SOLID and separation of concerns?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I apply SOLID to change boundaries rather than class counts.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I apply SOLID to change boundaries rather than class counts. Clear responsibilities and dependency contracts should reduce coupling, not add ceremonial layers. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'clean-architecture-and-dependency-inversion',
    title: 'Clean architecture and dependency inversion',
    category: 'architecture',
    moduleId: 'frontend-architecture',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'Dependency inversion coloca contratos alrededor de decisiones que pueden cambiar, como persistencia o acceso remoto.',
    objectives: [
      'Explicar el contrato de Clean architecture and dependency inversion con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Dependency inversion coloca contratos alrededor de decisiones que pueden cambiar, como persistencia o acceso remoto. La lógica de progreso puede depender de una interfaz de repository en vez de IndexedDB directamente.',
      'No conviertas cada capa en un passthrough: una frontera debe proteger un caso de uso real o permitir una sustitución útil.',
    ],
    concepts: ['Clean architecture', 'dependency inversion'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'interface StudyRepository {\n  load(): Promise<Progress>;\n  save(value: Progress): Promise<void>;\n}',
        explanation:
          'Dependency inversion coloca contratos alrededor de decisiones que pueden cambiar, como persistencia o acceso remoto. La lógica de progreso puede depender de una interfaz de repository en vez de IndexedDB directamente. No conviertas cada capa en un passthrough: una frontera debe proteger un caso de uso real o permitir una sustitución útil.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No conviertas cada capa en un passthrough: una frontera debe proteger un caso de uso real o permitir una sustitución útil.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Copiar estructuras backend sin considerar el flujo y lifetime del frontend.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I invert dependencies at meaningful boundaries such as persistence. The goal is replaceable behavior and testable use cases, not a mandatory stack of pass-through layers.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Clean architecture and dependency inversion and apply it in a production frontend?',
    shortAnswer: 'I invert dependencies at meaningful boundaries such as persistence.',
    seniorAnswer:
      'I invert dependencies at meaningful boundaries such as persistence. The goal is replaceable behavior and testable use cases, not a mandatory stack of pass-through layers. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Clean architecture and dependency inversion sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Clean architecture and dependency inversion?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'I invert dependencies at meaningful boundaries such as persistence.',
        ],
        answer: 3,
        explanation:
          'I invert dependencies at meaningful boundaries such as persistence. The goal is replaceable behavior and testable use cases, not a mandatory stack of pass-through layers. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-patterns-and-feature-architecture',
    title: 'Design patterns and feature architecture',
    category: 'architecture',
    moduleId: 'frontend-architecture',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'Patterns como adapter, strategy y observer ayudan a nombrar soluciones repetidas, pero deben aparecer por necesidad.',
    objectives: [
      'Explicar el contrato de Design patterns and feature architecture con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Patterns como adapter, strategy y observer ayudan a nombrar soluciones repetidas, pero deben aparecer por necesidad. Feature architecture agrupa UI, estado y contratos que cambian juntos, con shared utilities solo cuando son reutilizables.',
      'Evalúa el coste cognitivo de introducir un pattern frente a una función directa.',
    ],
    concepts: ['Design patterns', 'feature architecture'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: 'const runners = { javascript: jsRunner, typescript: tsRunner };\nconst runner = runners[language];',
        explanation:
          'Patterns como adapter, strategy y observer ayudan a nombrar soluciones repetidas, pero deben aparecer por necesidad. Feature architecture agrupa UI, estado y contratos que cambian juntos, con shared utilities solo cuando son reutilizables. Evalúa el coste cognitivo de introducir un pattern frente a una función directa.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Evalúa el coste cognitivo de introducir un pattern frente a una función directa.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Introducir patterns para demostrar seniority aunque hagan más difícil el cambio simple.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Patterns are tools for recurring constraints. I favor feature cohesion and choose an adapter or strategy only when it removes real duplication or coupling.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design patterns and feature architecture and apply it in a production frontend?',
    shortAnswer: 'Patterns are tools for recurring constraints.',
    seniorAnswer:
      'Patterns are tools for recurring constraints. I favor feature cohesion and choose an adapter or strategy only when it removes real duplication or coupling. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design patterns and feature architecture sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Design patterns and feature architecture?',
        options: [
          'Patterns are tools for recurring constraints.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Patterns are tools for recurring constraints. I favor feature cohesion and choose an adapter or strategy only when it removes real duplication or coupling. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'caching-and-error-boundaries',
    title: 'Caching and error boundaries',
    category: 'architecture',
    moduleId: 'frontend-architecture',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'Un frontend con varios recursos necesita diferenciar loading, empty, error y stale data.',
    objectives: [
      'Explicar el contrato de Caching and error boundaries con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un frontend con varios recursos necesita diferenciar loading, empty, error y stale data. La cache requiere claves por query, invalidación y ownership de datos; no basta con almacenar el último array global.',
      'Define qué parte de la pantalla puede fallar sin bloquear el resto y cómo reintentar sin duplicar operaciones.',
    ],
    concepts: ['Caching', 'error boundaries'],
    examples: [
      {
        title: 'Worked example',
        language: 'typescript',
        code: "type State<T> =\n  | { kind: 'loading' }\n  | { kind: 'ready'; data: T; stale: boolean }\n  | { kind: 'error'; message: string };",
        explanation:
          'Un frontend con varios recursos necesita diferenciar loading, empty, error y stale data. La cache requiere claves por query, invalidación y ownership de datos; no basta con almacenar el último array global. Define qué parte de la pantalla puede fallar sin bloquear el resto y cómo reintentar sin duplicar operaciones.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Define qué parte de la pantalla puede fallar sin bloquear el resto y cómo reintentar sin duplicar operaciones.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Mezclar resultados de filtros diferentes en la misma colección mutable.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I model resource states explicitly and key caches by query purpose. Failure boundaries allow independent sections to recover without pretending that errors are empty data.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Caching and error boundaries and apply it in a production frontend?',
    shortAnswer: 'I model resource states explicitly and key caches by query purpose.',
    seniorAnswer:
      'I model resource states explicitly and key caches by query purpose. Failure boundaries allow independent sections to recover without pretending that errors are empty data. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Caching and error boundaries sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Caching and error boundaries?',
        options: [
          'It automatically validates every external value at runtime.',
          'I model resource states explicitly and key caches by query purpose.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I model resource states explicitly and key caches by query purpose. Failure boundaries allow independent sections to recover without pretending that errors are empty data. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'system-design-requirements-and-trade-offs',
    title: 'System design requirements and trade-offs',
    category: 'architecture',
    moduleId: 'frontend-architecture',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'Antes de dibujar componentes, pregunta por usuarios, volumen, latencia, consistencia, dispositivos y requisitos de negocio.',
    objectives: [
      'Explicar el contrato de System design requirements and trade-offs con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Antes de dibujar componentes, pregunta por usuarios, volumen, latencia, consistencia, dispositivos y requisitos de negocio. Separa functional de non-functional requirements y prioriza un MVP coherente.',
      'Explica trade-offs con un escenario concreto y un criterio de decisión, en vez de enumerar tecnologías sin conexión.',
    ],
    concepts: ['System design requirements', 'trade-offs'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Requirements → UI boundaries → state ownership → API contract → caching → failures → tests',
        explanation:
          'Antes de dibujar componentes, pregunta por usuarios, volumen, latencia, consistencia, dispositivos y requisitos de negocio. Separa functional de non-functional requirements y prioriza un MVP coherente. Explica trade-offs con un escenario concreto y un criterio de decisión, en vez de enumerar tecnologías sin conexión.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Explica trade-offs con un escenario concreto y un criterio de decisión, en vez de enumerar tecnologías sin conexión.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Empezar con microfrontends o un store global antes de conocer el problema.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I clarify requirements first and make decisions traceable to constraints. A senior design explains ownership, failure behavior and trade-offs rather than just listing tools.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain System design requirements and trade-offs and apply it in a production frontend?',
    shortAnswer: 'I clarify requirements first and make decisions traceable to constraints.',
    seniorAnswer:
      'I clarify requirements first and make decisions traceable to constraints. A senior design explains ownership, failure behavior and trade-offs rather than just listing tools. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de System design requirements and trade-offs sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes System design requirements and trade-offs?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I clarify requirements first and make decisions traceable to constraints.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I clarify requirements first and make decisions traceable to constraints. A senior design explains ownership, failure behavior and trade-offs rather than just listing tools. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'microfrontend-architecture',
    title: 'Microfrontend architecture',
    category: 'architecture',
    moduleId: 'frontend-architecture',
    difficulty: 'Hard',
    minutes: 30,
    summary:
      'Microfrontends pueden dar autonomía de delivery a equipos con límites estables, pero agregan integración, versionado, routing y costes de performance.',
    objectives: [
      'Explicar el contrato de Microfrontend architecture con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Microfrontends pueden dar autonomía de delivery a equipos con límites estables, pero agregan integración, versionado, routing y costes de performance. Define contratos compartidos y evita duplicar frameworks o auth state sin coordinación.',
      'Un monolito modular puede ser mejor cuando el equipo y el producto no necesitan deployment independiente.',
    ],
    concepts: ['Microfrontend architecture'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → feature contracts → independently delivered domains\nShared: design tokens, auth contract, navigation protocol',
        explanation:
          'Microfrontends pueden dar autonomía de delivery a equipos con límites estables, pero agregan integración, versionado, routing y costes de performance. Define contratos compartidos y evita duplicar frameworks o auth state sin coordinación. Un monolito modular puede ser mejor cuando el equipo y el producto no necesitan deployment independiente.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un monolito modular puede ser mejor cuando el equipo y el producto no necesitan deployment independiente.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Elegir microfrontends solo porque la aplicación es grande.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Microfrontends trade integration complexity for team autonomy. I compare them with a modular monolith and require stable domain contracts and independent delivery needs.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Microfrontend architecture and apply it in a production frontend?',
    shortAnswer: 'Microfrontends trade integration complexity for team autonomy.',
    seniorAnswer:
      'Microfrontends trade integration complexity for team autonomy. I compare them with a modular monolith and require stable domain contracts and independent delivery needs. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Microfrontend architecture sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Microfrontend architecture?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Microfrontends trade integration complexity for team autonomy.',
        ],
        answer: 3,
        explanation:
          'Microfrontends trade integration complexity for team autonomy. I compare them with a modular monolith and require stable domain contracts and independent delivery needs. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-enterprise-dashboard',
    title: 'Design: Enterprise dashboard',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere parallel widgets, filters and permissions.',
    objectives: [
      'Explicar el contrato de Design: Enterprise dashboard con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere parallel widgets, filters and permissions. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar independent resource states and query-keyed caches; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: Enterprise dashboard'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere parallel widgets, filters and permissions. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar independent resource states and query-keyed caches; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify parallel widgets, filters and permissions before choosing the architecture. My design focuses on independent resource states and query-keyed caches, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: Enterprise dashboard and apply it in a production frontend?',
    shortAnswer:
      'I would clarify parallel widgets, filters and permissions before choosing the architecture.',
    seniorAnswer:
      'I would clarify parallel widgets, filters and permissions before choosing the architecture. My design focuses on independent resource states and query-keyed caches, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: Enterprise dashboard sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Design: Enterprise dashboard?',
        options: [
          'I would clarify parallel widgets, filters and permissions before choosing the architecture.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I would clarify parallel widgets, filters and permissions before choosing the architecture. My design focuses on independent resource states and query-keyed caches, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-e-commerce-application',
    title: 'Design: E-commerce application',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere catalogue, cart and checkout.',
    objectives: [
      'Explicar el contrato de Design: E-commerce application con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere catalogue, cart and checkout. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar server-owned prices, inventory and payment transitions; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: E-commerce application'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere catalogue, cart and checkout. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar server-owned prices, inventory and payment transitions; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify catalogue, cart and checkout before choosing the architecture. My design focuses on server-owned prices, inventory and payment transitions, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: E-commerce application and apply it in a production frontend?',
    shortAnswer: 'I would clarify catalogue, cart and checkout before choosing the architecture.',
    seniorAnswer:
      'I would clarify catalogue, cart and checkout before choosing the architecture. My design focuses on server-owned prices, inventory and payment transitions, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: E-commerce application sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Design: E-commerce application?',
        options: [
          'It automatically validates every external value at runtime.',
          'I would clarify catalogue, cart and checkout before choosing the architecture.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I would clarify catalogue, cart and checkout before choosing the architecture. My design focuses on server-owned prices, inventory and payment transitions, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-shopping-cart-architecture',
    title: 'Design: Shopping cart architecture',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere line items, discounts and totals.',
    objectives: [
      'Explicar el contrato de Design: Shopping cart architecture con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere line items, discounts and totals. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar one canonical cart and derived totals with server validation; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: Shopping cart architecture'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere line items, discounts and totals. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar one canonical cart and derived totals with server validation; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify line items, discounts and totals before choosing the architecture. My design focuses on one canonical cart and derived totals with server validation, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: Shopping cart architecture and apply it in a production frontend?',
    shortAnswer:
      'I would clarify line items, discounts and totals before choosing the architecture.',
    seniorAnswer:
      'I would clarify line items, discounts and totals before choosing the architecture. My design focuses on one canonical cart and derived totals with server validation, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: Shopping cart architecture sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Design: Shopping cart architecture?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I would clarify line items, discounts and totals before choosing the architecture.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I would clarify line items, discounts and totals before choosing the architecture. My design focuses on one canonical cart and derived totals with server validation, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-user-management-system',
    title: 'Design: User management system',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere search, pagination and role management.',
    objectives: [
      'Explicar el contrato de Design: User management system con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere search, pagination and role management. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar stable list contracts and per-resource authorization; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: User management system'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere search, pagination and role management. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar stable list contracts and per-resource authorization; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify search, pagination and role management before choosing the architecture. My design focuses on stable list contracts and per-resource authorization, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: User management system and apply it in a production frontend?',
    shortAnswer:
      'I would clarify search, pagination and role management before choosing the architecture.',
    seniorAnswer:
      'I would clarify search, pagination and role management before choosing the architecture. My design focuses on stable list contracts and per-resource authorization, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: User management system sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Design: User management system?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'I would clarify search, pagination and role management before choosing the architecture.',
        ],
        answer: 3,
        explanation:
          'I would clarify search, pagination and role management before choosing the architecture. My design focuses on stable list contracts and per-resource authorization, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-search-autocomplete-system',
    title: 'Design: Search autocomplete system',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere debounced queries and ranked results.',
    objectives: [
      'Explicar el contrato de Design: Search autocomplete system con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere debounced queries and ranked results. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar cancellation, stale-response protection and accessible keyboard navigation; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: Search autocomplete system'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere debounced queries and ranked results. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar cancellation, stale-response protection and accessible keyboard navigation; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify debounced queries and ranked results before choosing the architecture. My design focuses on cancellation, stale-response protection and accessible keyboard navigation, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: Search autocomplete system and apply it in a production frontend?',
    shortAnswer:
      'I would clarify debounced queries and ranked results before choosing the architecture.',
    seniorAnswer:
      'I would clarify debounced queries and ranked results before choosing the architecture. My design focuses on cancellation, stale-response protection and accessible keyboard navigation, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: Search autocomplete system sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Design: Search autocomplete system?',
        options: [
          'I would clarify debounced queries and ranked results before choosing the architecture.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I would clarify debounced queries and ranked results before choosing the architecture. My design focuses on cancellation, stale-response protection and accessible keyboard navigation, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-large-data-table',
    title: 'Design: Large data table',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere sorting, filtering and very large datasets.',
    objectives: [
      'Explicar el contrato de Design: Large data table con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere sorting, filtering and very large datasets. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar server pagination, stable keys and virtualized rendering; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: Large data table'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere sorting, filtering and very large datasets. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar server pagination, stable keys and virtualized rendering; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify sorting, filtering and very large datasets before choosing the architecture. My design focuses on server pagination, stable keys and virtualized rendering, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: Large data table and apply it in a production frontend?',
    shortAnswer:
      'I would clarify sorting, filtering and very large datasets before choosing the architecture.',
    seniorAnswer:
      'I would clarify sorting, filtering and very large datasets before choosing the architecture. My design focuses on server pagination, stable keys and virtualized rendering, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: Large data table sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Design: Large data table?',
        options: [
          'It automatically validates every external value at runtime.',
          'I would clarify sorting, filtering and very large datasets before choosing the architecture.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I would clarify sorting, filtering and very large datasets before choosing the architecture. My design focuses on server pagination, stable keys and virtualized rendering, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-real-time-notification-system',
    title: 'Design: Real-time notification system',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere connection lifecycle and unread counts.',
    objectives: [
      'Explicar el contrato de Design: Real-time notification system con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere connection lifecycle and unread counts. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar reconnection policy, deduplication and ordered events; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: Real-time notification system'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere connection lifecycle and unread counts. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar reconnection policy, deduplication and ordered events; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify connection lifecycle and unread counts before choosing the architecture. My design focuses on reconnection policy, deduplication and ordered events, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: Real-time notification system and apply it in a production frontend?',
    shortAnswer:
      'I would clarify connection lifecycle and unread counts before choosing the architecture.',
    seniorAnswer:
      'I would clarify connection lifecycle and unread counts before choosing the architecture. My design focuses on reconnection policy, deduplication and ordered events, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: Real-time notification system sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Design: Real-time notification system?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I would clarify connection lifecycle and unread counts before choosing the architecture.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I would clarify connection lifecycle and unread counts before choosing the architecture. My design focuses on reconnection policy, deduplication and ordered events, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-design-system',
    title: 'Design: Design system',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere tokens, accessible controls and component APIs.',
    objectives: [
      'Explicar el contrato de Design: Design system con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere tokens, accessible controls and component APIs. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar versioned contracts, theme support and visual regression; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: Design system'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere tokens, accessible controls and component APIs. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar versioned contracts, theme support and visual regression; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify tokens, accessible controls and component APIs before choosing the architecture. My design focuses on versioned contracts, theme support and visual regression, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: Design system and apply it in a production frontend?',
    shortAnswer:
      'I would clarify tokens, accessible controls and component APIs before choosing the architecture.',
    seniorAnswer:
      'I would clarify tokens, accessible controls and component APIs before choosing the architecture. My design focuses on versioned contracts, theme support and visual regression, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: Design system sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Design: Design system?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'I would clarify tokens, accessible controls and component APIs before choosing the architecture.',
        ],
        answer: 3,
        explanation:
          'I would clarify tokens, accessible controls and component APIs before choosing the architecture. My design focuses on versioned contracts, theme support and visual regression, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-file-upload-application',
    title: 'Design: File upload application',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere file selection, upload and retry.',
    objectives: [
      'Explicar el contrato de Design: File upload application con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere file selection, upload and retry. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar size/type validation, progress, resumability and server checks; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: File upload application'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere file selection, upload and retry. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar size/type validation, progress, resumability and server checks; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify file selection, upload and retry before choosing the architecture. My design focuses on size/type validation, progress, resumability and server checks, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: File upload application and apply it in a production frontend?',
    shortAnswer:
      'I would clarify file selection, upload and retry before choosing the architecture.',
    seniorAnswer:
      'I would clarify file selection, upload and retry before choosing the architecture. My design focuses on size/type validation, progress, resumability and server checks, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: File upload application sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Design: File upload application?',
        options: [
          'I would clarify file selection, upload and retry before choosing the architecture.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I would clarify file selection, upload and retry before choosing the architecture. My design focuses on size/type validation, progress, resumability and server checks, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'design-authentication-system',
    title: 'Design: Authentication system',
    category: 'architecture',
    moduleId: 'system-design',
    difficulty: 'Hard',
    minutes: 30,
    summary: 'El escenario requiere login, refresh and logout.',
    objectives: [
      'Explicar el contrato de Design: Authentication system con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'El escenario requiere login, refresh and logout. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías.',
      'La propuesta debe tratar secure credential policy and coordinated refresh concurrency; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
    ],
    concepts: ['Design: Authentication system'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Shell → Feature page → State / facade → API adapter → Backend\n                  ↓\n          Accessible components',
        explanation:
          'El escenario requiere login, refresh and logout. Define flujos principales, estados de carga/error y ownership del dato antes de elegir librerías. La propuesta debe tratar secure credential policy and coordinated refresh concurrency; incluye accesibilidad, observabilidad y un plan de pruebas. Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para un MVP usa límites por feature y un contrato de API claro, y deja capacidades distribuidas para cuando el volumen y el equipo lo justifiquen.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Dibujar componentes sin explicar consistencia, errores y quién puede modificar los datos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would clarify login, refresh and logout before choosing the architecture. My design focuses on secure credential policy and coordinated refresh concurrency, with explicit state ownership, failure handling and measurable performance goals.',
      'I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    ],
    interviewQuestion:
      'How would you explain Design: Authentication system and apply it in a production frontend?',
    shortAnswer: 'I would clarify login, refresh and logout before choosing the architecture.',
    seniorAnswer:
      'I would clarify login, refresh and logout before choosing the architecture. My design focuses on secure credential policy and coordinated refresh concurrency, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Design: Authentication system sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Design: Authentication system?',
        options: [
          'It automatically validates every external value at runtime.',
          'I would clarify login, refresh and logout before choosing the architecture.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I would clarify login, refresh and logout before choosing the architecture. My design focuses on secure credential policy and coordinated refresh concurrency, with explicit state ownership, failure handling and measurable performance goals. I would clarify functional and non-functional requirements, identify a canonical state owner and explain failure behavior. I would choose the simplest design that meets the constraints and document what would justify revisiting it.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'star-and-tell-me-about-yourself',
    title: 'STAR and tell me about yourself',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'STAR estructura Situation, Task, Action y Result sin inventar logros.',
    objectives: [
      'Explicar el contrato de STAR and tell me about yourself con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'STAR estructura Situation, Task, Action y Result sin inventar logros. Describe tu contribución, límites y aprendizaje, y utiliza cifras solo si las puedes respaldar.',
      'Para presentarte, conecta experiencia real, fortalezas técnicas y el tipo de responsabilidad que quieres asumir.',
    ],
    concepts: ['STAR', 'tell me about yourself'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'STAR estructura Situation, Task, Action y Result sin inventar logros. Describe tu contribución, límites y aprendizaje, y utiliza cifras solo si las puedes respaldar. Para presentarte, conecta experiencia real, fortalezas técnicas y el tipo de responsabilidad que quieres asumir.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Para presentarte, conecta experiencia real, fortalezas técnicas y el tipo de responsabilidad que quieres asumir.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I structure my story with context, my responsibility, specific actions and an evidence-backed result. I distinguish my contribution from the team outcome and explain what I learned.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to star and tell me about yourself. How would you support your answer with a real example?',
    shortAnswer:
      'I structure my story with context, my responsibility, specific actions and an evidence-backed result.',
    seniorAnswer:
      'I structure my story with context, my responsibility, specific actions and an evidence-backed result. I distinguish my contribution from the team outcome and explain what I learned. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de STAR and tell me about yourself sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes STAR and tell me about yourself?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I structure my story with context, my responsibility, specific actions and an evidence-backed result.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I structure my story with context, my responsibility, specific actions and an evidence-backed result. I distinguish my contribution from the team outcome and explain what I learned. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'leadership-and-project-ownership',
    title: 'Leadership and project ownership',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Liderazgo técnico no requiere un cargo formal: puede ser aclarar decisiones, reducir riesgo y coordinar trabajo.',
    objectives: [
      'Explicar el contrato de Leadership and project ownership con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Liderazgo técnico no requiere un cargo formal: puede ser aclarar decisiones, reducir riesgo y coordinar trabajo. Explica cómo identificaste el problema, acordaste criterios y mantuviste a otros informados.',
      'Ownership incluye seguimiento después de la entrega y reconocer cuándo pedir ayuda.',
    ],
    concepts: ['Leadership', 'project ownership'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Liderazgo técnico no requiere un cargo formal: puede ser aclarar decisiones, reducir riesgo y coordinar trabajo. Explica cómo identificaste el problema, acordaste criterios y mantuviste a otros informados. Ownership incluye seguimiento después de la entrega y reconocer cuándo pedir ayuda.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Ownership incluye seguimiento después de la entrega y reconocer cuándo pedir ayuda.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I explain how I clarified the problem, aligned the team and followed through after delivery. Ownership includes communicating risk and asking for help early when the situation requires it.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to leadership and project ownership. How would you support your answer with a real example?',
    shortAnswer:
      'I explain how I clarified the problem, aligned the team and followed through after delivery.',
    seniorAnswer:
      'I explain how I clarified the problem, aligned the team and followed through after delivery. Ownership includes communicating risk and asking for help early when the situation requires it. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Leadership and project ownership sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Leadership and project ownership?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'I explain how I clarified the problem, aligned the team and followed through after delivery.',
        ],
        answer: 3,
        explanation:
          'I explain how I clarified the problem, aligned the team and followed through after delivery. Ownership includes communicating risk and asking for help early when the situation requires it. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'conflict-resolution-and-technical-disagreements',
    title: 'Conflict resolution and technical disagreements',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Un desacuerdo técnico mejora cuando se comparan opciones con constraints compartidos y evidencia.',
    objectives: [
      'Explicar el contrato de Conflict resolution and technical disagreements con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un desacuerdo técnico mejora cuando se comparan opciones con constraints compartidos y evidencia. Cuenta cómo escuchaste la preocupación, propusiste un experimento o criterio y apoyaste la decisión final.',
      'Evita atribuir malas intenciones a la otra persona o presentar cada conflicto como una victoria personal.',
    ],
    concepts: ['Conflict resolution', 'technical disagreements'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Un desacuerdo técnico mejora cuando se comparan opciones con constraints compartidos y evidencia. Cuenta cómo escuchaste la preocupación, propusiste un experimento o criterio y apoyaste la decisión final. Evita atribuir malas intenciones a la otra persona o presentar cada conflicto como una victoria personal.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Evita atribuir malas intenciones a la otra persona o presentar cada conflicto como una victoria personal.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I focus on shared constraints and evidence rather than personal preferences. I listen, propose a measurable comparison and support the agreed decision even when my initial option is not selected.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to conflict resolution and technical disagreements. How would you support your answer with a real example?',
    shortAnswer: 'I focus on shared constraints and evidence rather than personal preferences.',
    seniorAnswer:
      'I focus on shared constraints and evidence rather than personal preferences. I listen, propose a measurable comparison and support the agreed decision even when my initial option is not selected. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Conflict resolution and technical disagreements sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Conflict resolution and technical disagreements?',
        options: [
          'I focus on shared constraints and evidence rather than personal preferences.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I focus on shared constraints and evidence rather than personal preferences. I listen, propose a measurable comparison and support the agreed decision even when my initial option is not selected. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'mentoring-and-code-reviews',
    title: 'Mentoring and code reviews',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Mentoría efectiva ayuda a desarrollar criterio, no solo a corregir líneas.',
    objectives: [
      'Explicar el contrato de Mentoring and code reviews con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Mentoría efectiva ayuda a desarrollar criterio, no solo a corregir líneas. Describe preguntas, ejemplos y follow-up que permitieron a otra persona resolver problemas de forma más independiente.',
      'En code review diferencia blockers, recomendaciones y preferencias, y explica el impacto de cada comentario.',
    ],
    concepts: ['Mentoring', 'code reviews'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Mentoría efectiva ayuda a desarrollar criterio, no solo a corregir líneas. Describe preguntas, ejemplos y follow-up que permitieron a otra persona resolver problemas de forma más independiente. En code review diferencia blockers, recomendaciones y preferencias, y explica el impacto de cada comentario.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: En code review diferencia blockers, recomendaciones y preferencias, y explica el impacto de cada comentario.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I give actionable feedback with reasons and examples. My goal is to help another developer build judgment, and I distinguish correctness blockers from suggestions and style preferences.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to mentoring and code reviews. How would you support your answer with a real example?',
    shortAnswer: 'I give actionable feedback with reasons and examples.',
    seniorAnswer:
      'I give actionable feedback with reasons and examples. My goal is to help another developer build judgment, and I distinguish correctness blockers from suggestions and style preferences. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Mentoring and code reviews sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Mentoring and code reviews?',
        options: [
          'It automatically validates every external value at runtime.',
          'I give actionable feedback with reasons and examples.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I give actionable feedback with reasons and examples. My goal is to help another developer build judgment, and I distinguish correctness blockers from suggestions and style preferences. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'working-under-pressure',
    title: 'Working under pressure',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Bajo presión prioriza por impacto y riesgo, comunica qué puede entregarse con seguridad y evita promesas sin evidencia.',
    objectives: [
      'Explicar el contrato de Working under pressure con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Bajo presión prioriza por impacto y riesgo, comunica qué puede entregarse con seguridad y evita promesas sin evidencia. Describe cómo dividiste el trabajo, verificaste lo crítico y mantuviste rollback disponible.',
      'Un buen resultado incluye aprendizaje sobre cómo prevenir la misma urgencia.',
    ],
    concepts: ['Working under pressure'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Bajo presión prioriza por impacto y riesgo, comunica qué puede entregarse con seguridad y evita promesas sin evidencia. Describe cómo dividiste el trabajo, verificaste lo crítico y mantuviste rollback disponible. Un buen resultado incluye aprendizaje sobre cómo prevenir la misma urgencia.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un buen resultado incluye aprendizaje sobre cómo prevenir la misma urgencia.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I prioritize impact and risk, communicate scope clearly and protect critical validation. I also preserve a rollback path and use the incident to improve the process.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to working under pressure. How would you support your answer with a real example?',
    shortAnswer:
      'I prioritize impact and risk, communicate scope clearly and protect critical validation.',
    seniorAnswer:
      'I prioritize impact and risk, communicate scope clearly and protect critical validation. I also preserve a rollback path and use the incident to improve the process. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Working under pressure sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Working under pressure?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I prioritize impact and risk, communicate scope clearly and protect critical validation.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I prioritize impact and risk, communicate scope clearly and protect critical validation. I also preserve a rollback path and use the incident to improve the process. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'handling-ambiguity',
    title: 'Handling ambiguity',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'La ambigüedad requiere preguntas concretas, supuestos explícitos y decisiones reversibles.',
    objectives: [
      'Explicar el contrato de Handling ambiguity con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'La ambigüedad requiere preguntas concretas, supuestos explícitos y decisiones reversibles. Explica qué información faltaba, qué pudiste validar y cómo evitaste bloquear al equipo.',
      'Un prototype sirve para aprender, pero no debe presentarse como una solución completa sin límites.',
    ],
    concepts: ['Handling ambiguity'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'La ambigüedad requiere preguntas concretas, supuestos explícitos y decisiones reversibles. Explica qué información faltaba, qué pudiste validar y cómo evitaste bloquear al equipo. Un prototype sirve para aprender, pero no debe presentarse como una solución completa sin límites.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Un prototype sirve para aprender, pero no debe presentarse como una solución completa sin límites.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I turn ambiguity into explicit assumptions and focused questions. I validate the highest-risk uncertainty first and favor reversible decisions while requirements become clearer.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to handling ambiguity. How would you support your answer with a real example?',
    shortAnswer: 'I turn ambiguity into explicit assumptions and focused questions.',
    seniorAnswer:
      'I turn ambiguity into explicit assumptions and focused questions. I validate the highest-risk uncertainty first and favor reversible decisions while requirements become clearer. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Handling ambiguity sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Handling ambiguity?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'I turn ambiguity into explicit assumptions and focused questions.',
        ],
        answer: 3,
        explanation:
          'I turn ambiguity into explicit assumptions and focused questions. I validate the highest-risk uncertainty first and favor reversible decisions while requirements become clearer. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'technical-debt-and-legacy-systems',
    title: 'Technical debt and legacy systems',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Technical debt describe costes futuros de decisiones y constraints actuales, no todo código que no te gusta.',
    objectives: [
      'Explicar el contrato de Technical debt and legacy systems con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Technical debt describe costes futuros de decisiones y constraints actuales, no todo código que no te gusta. Explica el riesgo, frecuencia de cambio y oportunidad de refactor antes de pedir una reescritura.',
      'Usa migraciones incrementales y tests de regresión para mantener comportamiento importante.',
    ],
    concepts: ['Technical debt', 'legacy systems'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Technical debt describe costes futuros de decisiones y constraints actuales, no todo código que no te gusta. Explica el riesgo, frecuencia de cambio y oportunidad de refactor antes de pedir una reescritura. Usa migraciones incrementales y tests de regresión para mantener comportamiento importante.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Usa migraciones incrementales y tests de regresión para mantener comportamiento importante.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I prioritize debt by business risk and change frequency. Incremental migration with regression tests often delivers more value than a broad rewrite with unclear benefits.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to technical debt and legacy systems. How would you support your answer with a real example?',
    shortAnswer: 'I prioritize debt by business risk and change frequency.',
    seniorAnswer:
      'I prioritize debt by business risk and change frequency. Incremental migration with regression tests often delivers more value than a broad rewrite with unclear benefits. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Technical debt and legacy systems sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Technical debt and legacy systems?',
        options: [
          'I prioritize debt by business risk and change frequency.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I prioritize debt by business risk and change frequency. Incremental migration with regression tests often delivers more value than a broad rewrite with unclear benefits. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'difficult-stakeholders',
    title: 'Difficult stakeholders',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Un stakeholder difícil puede tener prioridades o información que no has entendido.',
    objectives: [
      'Explicar el contrato de Difficult stakeholders con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un stakeholder difícil puede tener prioridades o información que no has entendido. Explica cómo aclaraste expectativas, tradujiste constraints técnicos a impactos y acordaste un plan verificable.',
      'No uses una historia para desacreditar a una persona: muestra comunicación y resolución.',
    ],
    concepts: ['Difficult stakeholders'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Un stakeholder difícil puede tener prioridades o información que no has entendido. Explica cómo aclaraste expectativas, tradujiste constraints técnicos a impactos y acordaste un plan verificable. No uses una historia para desacreditar a una persona: muestra comunicación y resolución.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No uses una historia para desacreditar a una persona: muestra comunicación y resolución.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I translate technical constraints into business impact and align expectations through concrete options. I focus on the problem and the communication process rather than blaming people.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to difficult stakeholders. How would you support your answer with a real example?',
    shortAnswer:
      'I translate technical constraints into business impact and align expectations through concrete options.',
    seniorAnswer:
      'I translate technical constraints into business impact and align expectations through concrete options. I focus on the problem and the communication process rather than blaming people. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Difficult stakeholders sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Difficult stakeholders?',
        options: [
          'It automatically validates every external value at runtime.',
          'I translate technical constraints into business impact and align expectations through concrete options.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I translate technical constraints into business impact and align expectations through concrete options. I focus on the problem and the communication process rather than blaming people. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'learning-new-technologies',
    title: 'Learning new technologies',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Aprender una tecnología incluye probar su compatibilidad, limites y coste de adopción en un caso real.',
    objectives: [
      'Explicar el contrato de Learning new technologies con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Aprender una tecnología incluye probar su compatibilidad, limites y coste de adopción en un caso real. Describe cómo comparaste opciones, consultaste documentación y compartiste conocimientos con el equipo.',
      'Evita confundir un tutorial completado con experiencia de producción.',
    ],
    concepts: ['Learning new technologies'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Aprender una tecnología incluye probar su compatibilidad, limites y coste de adopción en un caso real. Describe cómo comparaste opciones, consultaste documentación y compartiste conocimientos con el equipo. Evita confundir un tutorial completado con experiencia de producción.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Evita confundir un tutorial completado con experiencia de producción.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I evaluate a technology through a representative use case and verified documentation. I distinguish experimentation from production experience and share the findings with the team.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to learning new technologies. How would you support your answer with a real example?',
    shortAnswer:
      'I evaluate a technology through a representative use case and verified documentation.',
    seniorAnswer:
      'I evaluate a technology through a representative use case and verified documentation. I distinguish experimentation from production experience and share the findings with the team. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Learning new technologies sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Learning new technologies?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I evaluate a technology through a representative use case and verified documentation.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I evaluate a technology through a representative use case and verified documentation. I distinguish experimentation from production experience and share the findings with the team. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'production-incidents',
    title: 'Production incidents',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una historia de incidente debe explicar detección, contención, comunicación, diagnóstico y prevención.',
    objectives: [
      'Explicar el contrato de Production incidents con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una historia de incidente debe explicar detección, contención, comunicación, diagnóstico y prevención. Separa hechos de hipótesis y menciona evidencia y rollback cuando correspondan.',
      'No inventes métricas de impacto: deja el resultado editable hasta poder respaldarlo.',
    ],
    concepts: ['Production incidents'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Una historia de incidente debe explicar detección, contención, comunicación, diagnóstico y prevención. Separa hechos de hipótesis y menciona evidencia y rollback cuando correspondan. No inventes métricas de impacto: deja el resultado editable hasta poder respaldarlo.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No inventes métricas de impacto: deja el resultado editable hasta poder respaldarlo.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I describe the incident timeline, containment and evidence that guided the fix. I communicate uncertainty, preserve rollback options and follow up with prevention work.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to production incidents. How would you support your answer with a real example?',
    shortAnswer: 'I describe the incident timeline, containment and evidence that guided the fix.',
    seniorAnswer:
      'I describe the incident timeline, containment and evidence that guided the fix. I communicate uncertainty, preserve rollback options and follow up with prevention work. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Production incidents sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Production incidents?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'I describe the incident timeline, containment and evidence that guided the fix.',
        ],
        answer: 3,
        explanation:
          'I describe the incident timeline, containment and evidence that guided the fix. I communicate uncertainty, preserve rollback options and follow up with prevention work. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'angular-migration-story',
    title: 'Angular migration story',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una migración de Angular puede demostrar evaluación de dependencias, automatización y coordinación entre features.',
    objectives: [
      'Explicar el contrato de Angular migration story con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una migración de Angular puede demostrar evaluación de dependencias, automatización y coordinación entre features. Completa la historia con tu versión de origen/destino, constraints y pruebas realmente realizadas.',
      'No presentes una migración idealizada como un logro propio si solo la estás usando como plantilla.',
    ],
    concepts: ['Angular migration story'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Una migración de Angular puede demostrar evaluación de dependencias, automatización y coordinación entre features. Completa la historia con tu versión de origen/destino, constraints y pruebas realmente realizadas. No presentes una migración idealizada como un logro propio si solo la estás usando como plantilla.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No presentes una migración idealizada como un logro propio si solo la estás usando como plantilla.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I explain the real migration constraints, dependency checks and regression strategy. I report only outcomes I can substantiate and make my own contribution explicit.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to angular migration story. How would you support your answer with a real example?',
    shortAnswer:
      'I explain the real migration constraints, dependency checks and regression strategy.',
    seniorAnswer:
      'I explain the real migration constraints, dependency checks and regression strategy. I report only outcomes I can substantiate and make my own contribution explicit. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Angular migration story sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Angular migration story?',
        options: [
          'I explain the real migration constraints, dependency checks and regression strategy.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I explain the real migration constraints, dependency checks and regression strategy. I report only outcomes I can substantiate and make my own contribution explicit. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'testing-pipelines-and-performance-stories',
    title: 'Testing, pipelines and performance stories',
    category: 'behavioral',
    moduleId: 'behavioral-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Usa experiencias reales de unit testing, CI/CD y optimización para mostrar cómo conectas decisiones técnicas con calidad de entrega.',
    objectives: [
      'Explicar el contrato de Testing, pipelines and performance stories con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Usa experiencias reales de unit testing, CI/CD y optimización para mostrar cómo conectas decisiones técnicas con calidad de entrega. Explica un baseline, un cambio verificable y cómo mediste el resultado.',
      'Si no tienes cifras, describe evidencia cualitativa honesta y lo que medirías después.',
    ],
    concepts: ['Testing, pipelines', 'performance stories'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Situation: [your real context]\nTask: [your responsibility]\nAction: [what you personally did]\nResult: [verified outcome]\nReflection: [what you would improve]',
        explanation:
          'Usa experiencias reales de unit testing, CI/CD y optimización para mostrar cómo conectas decisiones técnicas con calidad de entrega. Explica un baseline, un cambio verificable y cómo mediste el resultado. Si no tienes cifras, describe evidencia cualitativa honesta y lo que medirías después.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Si no tienes cifras, describe evidencia cualitativa honesta y lo que medirías después.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No inventar resultados personales ni atribuir todo el trabajo del equipo a tu contribución.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I connect technical decisions to delivery quality and verify outcomes against a baseline. When exact metrics are unavailable, I state that openly instead of inventing numbers.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to testing, pipelines and performance stories. How would you support your answer with a real example?',
    shortAnswer:
      'I connect technical decisions to delivery quality and verify outcomes against a baseline.',
    seniorAnswer:
      'I connect technical decisions to delivery quality and verify outcomes against a baseline. When exact metrics are unavailable, I state that openly instead of inventing numbers. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Testing, pipelines and performance stories sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Testing, pipelines and performance stories?',
        options: [
          'It automatically validates every external value at runtime.',
          'I connect technical decisions to delivery quality and verify outcomes against a baseline.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I connect technical decisions to delivery quality and verify outcomes against a baseline. When exact metrics are unavailable, I state that openly instead of inventing numbers. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'clarifying-a-live-coding-problem',
    title: 'Clarifying a live coding problem',
    category: 'behavioral',
    moduleId: 'mock-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Antes de escribir código confirma inputs, output, constraints y edge cases.',
    objectives: [
      'Explicar el contrato de Clarifying a live coding problem con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Antes de escribir código confirma inputs, output, constraints y edge cases. Expresa un enfoque simple, analiza su coste y luego busca una optimización si el tiempo lo permite.',
      'Mantén al entrevistador informado: programar en silencio no demuestra tu razonamiento.',
    ],
    concepts: ['Clarifying a live coding problem'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
        explanation:
          'Antes de escribir código confirma inputs, output, constraints y edge cases. Expresa un enfoque simple, analiza su coste y luego busca una optimización si el tiempo lo permite. Mantén al entrevistador informado: programar en silencio no demuestra tu razonamiento.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Mantén al entrevistador informado: programar en silencio no demuestra tu razonamiento.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Could you clarify the expected output? Can I assume the input is valid? My initial approach would be a simple scan, and then I would examine whether a hash map improves the complexity.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to clarifying a live coding problem. How would you support your answer with a real example?',
    shortAnswer:
      'Could you clarify the expected output? Can I assume the input is valid? My initial approach would be a simple scan, and then I would examine whether a hash map improves the complexity.',
    seniorAnswer:
      'Could you clarify the expected output? Can I assume the input is valid? My initial approach would be a simple scan, and then I would examine whether a hash map improves the complexity. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Clarifying a live coding problem sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Clarifying a live coding problem?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Could you clarify the expected output? Can I assume the input is valid? My initial approach would be a simple scan, and then I would examine whether a hash map improves the complexity.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Could you clarify the expected output? Can I assume the input is valid? My initial approach would be a simple scan, and then I would examine whether a hash map improves the complexity. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'explaining-algorithms-in-english',
    title: 'Explaining algorithms in English',
    category: 'behavioral',
    moduleId: 'mock-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Explica el invariant que mantienes y qué cambia en cada iteración, no solo cada línea.',
    objectives: [
      'Explicar el contrato de Explaining algorithms in English con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Explica el invariant que mantienes y qué cambia en cada iteración, no solo cada línea. Usa un ejemplo pequeño y un caso límite antes de generalizar.',
      'Termina con complejidad temporal y espacial, incluyendo estructuras auxiliares y stack de recursión.',
    ],
    concepts: ['Explaining algorithms in English'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
        explanation:
          'Explica el invariant que mantienes y qué cambia en cada iteración, no solo cada línea. Usa un ejemplo pequeño y un caso límite antes de generalizar. Termina con complejidad temporal y espacial, incluyendo estructuras auxiliares y stack de recursión.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Termina con complejidad temporal y espacial, incluyendo estructuras auxiliares y stack de recursión.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Let me walk you through the invariant. At each step, the map contains only previously visited values; that lets us find a valid complement without reusing the current element.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to explaining algorithms in english. How would you support your answer with a real example?',
    shortAnswer: 'Let me walk you through the invariant.',
    seniorAnswer:
      'Let me walk you through the invariant. At each step, the map contains only previously visited values; that lets us find a valid complement without reusing the current element. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Explaining algorithms in English sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Explaining algorithms in English?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Let me walk you through the invariant.',
        ],
        answer: 3,
        explanation:
          'Let me walk you through the invariant. At each step, the map contains only previously visited values; that lets us find a valid complement without reusing the current element. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'handling-mistakes-during-live-coding',
    title: 'Handling mistakes during live coding',
    category: 'behavioral',
    moduleId: 'mock-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Cuando detectes un error, dilo con claridad, identifica la causa y corrige un caso pequeño verificable.',
    objectives: [
      'Explicar el contrato de Handling mistakes during live coding con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Cuando detectes un error, dilo con claridad, identifica la causa y corrige un caso pequeño verificable. No reinicies toda la solución sin explicar qué falló.',
      'Si te falta tiempo, prioriza una implementación correcta y comunica límites antes de prometer una optimización incompleta.',
    ],
    concepts: ['Handling mistakes during live coding'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
        explanation:
          'Cuando detectes un error, dilo con claridad, identifica la causa y corrige un caso pequeño verificable. No reinicies toda la solución sin explicar qué falló. Si te falta tiempo, prioriza una implementación correcta y comunica límites antes de prometer una optimización incompleta.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Si te falta tiempo, prioriza una implementación correcta y comunica límites antes de prometer una optimización incompleta.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I noticed an issue with the boundary condition. Let me validate it with a small example and correct that before optimizing further.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to handling mistakes during live coding. How would you support your answer with a real example?',
    shortAnswer: 'I noticed an issue with the boundary condition.',
    seniorAnswer:
      'I noticed an issue with the boundary condition. Let me validate it with a small example and correct that before optimizing further. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Handling mistakes during live coding sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Handling mistakes during live coding?',
        options: [
          'I noticed an issue with the boundary condition.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I noticed an issue with the boundary condition. Let me validate it with a small example and correct that before optimizing further. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'discussing-architecture-and-trade-offs',
    title: 'Discussing architecture and trade-offs',
    category: 'behavioral',
    moduleId: 'mock-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Presenta una decisión junto al constraint que resuelve y el coste que introduce.',
    objectives: [
      'Explicar el contrato de Discussing architecture and trade-offs con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Presenta una decisión junto al constraint que resuelve y el coste que introduce. Explica qué alternativa descartaste y bajo qué condiciones la reconsiderarías.',
      'Este formato muestra criterio y hace que el entrevistador pueda cuestionar una hipótesis específica.',
    ],
    concepts: ['Discussing architecture', 'trade-offs'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
        explanation:
          'Presenta una decisión junto al constraint que resuelve y el coste que introduce. Explica qué alternativa descartaste y bajo qué condiciones la reconsiderarías. Este formato muestra criterio y hace que el entrevistador pueda cuestionar una hipótesis específica.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Este formato muestra criterio y hace que el entrevistador pueda cuestionar una hipótesis específica.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would choose a feature-scoped state service because the data is shared within this page. A global store becomes more attractive if cross-feature coordination and auditability increase.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to discussing architecture and trade-offs. How would you support your answer with a real example?',
    shortAnswer:
      'I would choose a feature-scoped state service because the data is shared within this page.',
    seniorAnswer:
      'I would choose a feature-scoped state service because the data is shared within this page. A global store becomes more attractive if cross-feature coordination and auditability increase. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Discussing architecture and trade-offs sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Discussing architecture and trade-offs?',
        options: [
          'It automatically validates every external value at runtime.',
          'I would choose a feature-scoped state service because the data is shared within this page.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'I would choose a feature-scoped state service because the data is shared within this page. A global store becomes more attractive if cross-feature coordination and auditability increase. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'client-technical-interview-preparation',
    title: 'Client technical interview preparation',
    category: 'behavioral',
    moduleId: 'mock-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'La entrevista con cliente evalúa comunicación, comprensión del dominio y capacidad de diseñar soluciones bajo constraints reales.',
    objectives: [
      'Explicar el contrato de Client technical interview preparation con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'La entrevista con cliente evalúa comunicación, comprensión del dominio y capacidad de diseñar soluciones bajo constraints reales. Practica explicar arquitectura, riesgos y validación en lenguaje claro y acompaña el segundo code challenge con razonamiento visible.',
      'No asumas que las preguntas de una empresa están garantizadas por reportes anecdóticos.',
    ],
    concepts: ['Client technical interview preparation'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
        explanation:
          'La entrevista con cliente evalúa comunicación, comprensión del dominio y capacidad de diseñar soluciones bajo constraints reales. Practica explicar arquitectura, riesgos y validación en lenguaje claro y acompaña el segundo code challenge con razonamiento visible. No asumas que las preguntas de una empresa están garantizadas por reportes anecdóticos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No asumas que las preguntas de una empresa están garantizadas por reportes anecdóticos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I would first clarify the business flow and expected failure behavior. Then I would explain a simple design, validate the important assumptions and make the trade-offs explicit.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to client technical interview preparation. How would you support your answer with a real example?',
    shortAnswer: 'I would first clarify the business flow and expected failure behavior.',
    seniorAnswer:
      'I would first clarify the business flow and expected failure behavior. Then I would explain a simple design, validate the important assumptions and make the trade-offs explicit. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Client technical interview preparation sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Client technical interview preparation?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'I would first clarify the business flow and expected failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'I would first clarify the business flow and expected failure behavior. Then I would explain a simple design, validate the important assumptions and make the trade-offs explicit. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'technical-behavioral-and-custom-mock-interviews',
    title: 'Technical, behavioral and custom mock interviews',
    category: 'behavioral',
    moduleId: 'mock-interviews',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Un mock útil tiene duración, prompts, constraints de herramientas y una rúbrica explícita.',
    objectives: [
      'Explicar el contrato de Technical, behavioral and custom mock interviews con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Un mock útil tiene duración, prompts, constraints de herramientas y una rúbrica explícita. Autoevalúa claridad, corrección y trade-offs, y separa esa reflexión de los resultados objetivos de tests.',
      'Esta aplicación usa evidencia y autoevaluación; no simula un evaluador de inteligencia artificial.',
    ],
    concepts: ['Technical, behavioral', 'custom mock interviews'],
    examples: [
      {
        title: 'Worked example',
        language: 'plaintext',
        code: 'Clarify → Explain → Implement → Test → Analyze → Reflect',
        explanation:
          'Un mock útil tiene duración, prompts, constraints de herramientas y una rúbrica explícita. Autoevalúa claridad, corrección y trade-offs, y separa esa reflexión de los resultados objetivos de tests. Esta aplicación usa evidencia y autoevaluación; no simula un evaluador de inteligencia artificial.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Esta aplicación usa evidencia y autoevaluación; no simula un evaluador de inteligencia artificial.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'No esconder incertidumbre ni simular una evaluación automática sin un sistema real.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I assess my explanations against a rubric and use real test outcomes for code. I separate confidence and self-assessment from objectively verified correctness.',
      'I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    ],
    interviewQuestion:
      'Tell me about your approach to technical, behavioral and custom mock interviews. How would you support your answer with a real example?',
    shortAnswer: 'I assess my explanations against a rubric and use real test outcomes for code.',
    seniorAnswer:
      'I assess my explanations against a rubric and use real test outcomes for code. I separate confidence and self-assessment from objectively verified correctness. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Technical, behavioral and custom mock interviews sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question:
          'Which statement most accurately describes Technical, behavioral and custom mock interviews?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'I assess my explanations against a rubric and use real test outcomes for code.',
        ],
        answer: 3,
        explanation:
          'I assess my explanations against a rubric and use real test outcomes for code. I separate confidence and self-assessment from objectively verified correctness. I would use a real STAR story, make my contribution explicit and report only evidence-backed outcomes. I would explain the lesson and what I would do differently next time.',
      },
    ],
    references: [
      {
        label: 'Interview handbook',
        url: 'https://www.frontendinterviewhandbook.com/',
        kind: 'community',
      },
    ],
    challengeIds: [],
  },
  {
    id: 'big-o-and-complexity-analysis',
    title: 'Big O and complexity analysis',
    category: 'algorithms',
    moduleId: 'data-structures',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Big O describe crecimiento asintótico, no milisegundos exactos.',
    objectives: [
      'Explicar el contrato de Big O and complexity analysis con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Big O describe crecimiento asintótico, no milisegundos exactos. Cuenta trabajo según tamaño de entrada, operaciones repetidas y tamaño de salida.',
      'Distingue expected, amortized y worst-case cuando uses hash collections o estructuras dinámicas; el espacio auxiliar no incluye automáticamente el input original.',
    ],
    concepts: ['Big O', 'complexity analysis'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'for (const value of values) {\n  seen.add(value);\n} // expected O(n)\nfor (const a of values) for (const b of values) compare(a, b); // O(n²)',
        explanation:
          'Big O describe crecimiento asintótico, no milisegundos exactos. Cuenta trabajo según tamaño de entrada, operaciones repetidas y tamaño de salida. Distingue expected, amortized y worst-case cuando uses hash collections o estructuras dinámicas; el espacio auxiliar no incluye automáticamente el input original.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Distingue expected, amortized y worst-case cuando uses hash collections o estructuras dinámicas; el espacio auxiliar no incluye automáticamente el input original.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Afirmar O(1) espacio para una solución que construye un Set con todas las entradas.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'I analyze growth rather than exact runtime and state whether the bound is expected, amortized or worst-case. Output and auxiliary structures contribute to space complexity.',
      'I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    ],
    interviewQuestion:
      'How would you explain Big O and complexity analysis and apply it in a production frontend?',
    shortAnswer:
      'I analyze growth rather than exact runtime and state whether the bound is expected, amortized or worst-case.',
    seniorAnswer:
      'I analyze growth rather than exact runtime and state whether the bound is expected, amortized or worst-case. Output and auxiliary structures contribute to space complexity. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Big O and complexity analysis sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Big O and complexity analysis?',
        options: [
          'I analyze growth rather than exact runtime and state whether the bound is expected, amortized or worst-case.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'I analyze growth rather than exact runtime and state whether the bound is expected, amortized or worst-case. Output and auxiliary structures contribute to space complexity. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['maximum-subarray', 'valid-parentheses'],
  },
  {
    id: 'hash-maps-and-frequency-counting',
    title: 'Hash maps and frequency counting',
    category: 'algorithms',
    moduleId: 'data-structures',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una tabla de frecuencias permite resumir ocurrencias en una pasada y consultar counts sin rescans.',
    objectives: [
      'Explicar el contrato de Hash maps and frequency counting con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una tabla de frecuencias permite resumir ocurrencias en una pasada y consultar counts sin rescans. Mantén el valor previo y la condición de agregar un duplicate para no repetirlo en el output.',
      'El orden de salida y el tipo de clave son parte del contrato que debes aclarar.',
    ],
    concepts: ['Hash maps', 'frequency counting'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const counts = new Map();\nfor (const value of values)\n  counts.set(value, (counts.get(value) ?? 0) + 1);',
        explanation:
          'Una tabla de frecuencias permite resumir ocurrencias en una pasada y consultar counts sin rescans. Mantén el valor previo y la condición de agregar un duplicate para no repetirlo en el output. El orden de salida y el tipo de clave son parte del contrato que debes aclarar.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: El orden de salida y el tipo de clave son parte del contrato que debes aclarar.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Agregar el mismo duplicate cada vez que aparece y cambiar el formato de salida esperado.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'A frequency map replaces repeated scans with keyed counting. I clarify output order and key semantics before implementing the single-pass approach.',
      'I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    ],
    interviewQuestion:
      'How would you explain Hash maps and frequency counting and apply it in a production frontend?',
    shortAnswer: 'A frequency map replaces repeated scans with keyed counting.',
    seniorAnswer:
      'A frequency map replaces repeated scans with keyed counting. I clarify output order and key semantics before implementing the single-pass approach. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Hash maps and frequency counting sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Hash maps and frequency counting?',
        options: [
          'It automatically validates every external value at runtime.',
          'A frequency map replaces repeated scans with keyed counting.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'A frequency map replaces repeated scans with keyed counting. I clarify output order and key semantics before implementing the single-pass approach. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['maximum-subarray', 'valid-parentheses'],
  },
  {
    id: 'two-pointers',
    title: 'Two pointers',
    category: 'algorithms',
    moduleId: 'data-structures',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Two pointers funciona cuando una propiedad permite descartar candidatos sin perder soluciones, como un array ordenado o una comparación simétrica.',
    objectives: [
      'Explicar el contrato de Two pointers con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Two pointers funciona cuando una propiedad permite descartar candidatos sin perder soluciones, como un array ordenado o una comparación simétrica. El invariant explica por qué mover izquierda o derecha es correcto.',
      'No uses el patrón en datos sin el orden requerido solo porque logra un loop lineal.',
    ],
    concepts: ['Two pointers'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'while (left < right) {\n  const sum = values[left] + values[right];\n  if (sum === target) return [left, right];\n  if (sum < target) left++;\n  else right--;\n}',
        explanation:
          'Two pointers funciona cuando una propiedad permite descartar candidatos sin perder soluciones, como un array ordenado o una comparación simétrica. El invariant explica por qué mover izquierda o derecha es correcto. No uses el patrón en datos sin el orden requerido solo porque logra un loop lineal.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: No uses el patrón en datos sin el orden requerido solo porque logra un loop lineal.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Aplicarlo a un array no ordenado y descartar posibles pares correctos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Two pointers needs an invariant that justifies discarding candidates. Sorted input enables directional decisions; without that precondition the same algorithm is not valid.',
      'I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    ],
    interviewQuestion: 'How would you explain Two pointers and apply it in a production frontend?',
    shortAnswer: 'Two pointers needs an invariant that justifies discarding candidates.',
    seniorAnswer:
      'Two pointers needs an invariant that justifies discarding candidates. Sorted input enables directional decisions; without that precondition the same algorithm is not valid. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Two pointers sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Two pointers?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Two pointers needs an invariant that justifies discarding candidates.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Two pointers needs an invariant that justifies discarding candidates. Sorted input enables directional decisions; without that precondition the same algorithm is not valid. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['maximum-subarray', 'valid-parentheses'],
  },
  {
    id: 'sliding-window',
    title: 'Sliding window',
    category: 'algorithms',
    moduleId: 'data-structures',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Una sliding window mantiene un rango y actualiza su estado al agregar o quitar extremos.',
    objectives: [
      'Explicar el contrato de Sliding window con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una sliding window mantiene un rango y actualiza su estado al agregar o quitar extremos. Es útil cuando la validez se puede restaurar avanzando un extremo, como un substring sin repetidos.',
      'Incluye el coste de cada avance: aunque haya un while dentro del for, cada elemento puede entrar y salir una sola vez.',
    ],
    concepts: ['Sliding window'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'while (seen.has(text[right])) {\n  seen.delete(text[left]);\n  left++;\n}\nseen.add(text[right]);\nbest = Math.max(best, right - left + 1);',
        explanation:
          'Una sliding window mantiene un rango y actualiza su estado al agregar o quitar extremos. Es útil cuando la validez se puede restaurar avanzando un extremo, como un substring sin repetidos. Incluye el coste de cada avance: aunque haya un while dentro del for, cada elemento puede entrar y salir una sola vez.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Incluye el coste de cada avance: aunque haya un while dentro del for, cada elemento puede entrar y salir una sola vez.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Concluir O(n²) solo por ver loops anidados sin analizar amortización.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'A sliding window maintains an invariant over a moving range. Each element enters and leaves at most once, so nested-looking loops can still be linear overall.',
      'I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    ],
    interviewQuestion:
      'How would you explain Sliding window and apply it in a production frontend?',
    shortAnswer: 'A sliding window maintains an invariant over a moving range.',
    seniorAnswer:
      'A sliding window maintains an invariant over a moving range. Each element enters and leaves at most once, so nested-looking loops can still be linear overall. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Sliding window sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Sliding window?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'A sliding window maintains an invariant over a moving range.',
        ],
        answer: 3,
        explanation:
          'A sliding window maintains an invariant over a moving range. Each element enters and leaves at most once, so nested-looking loops can still be linear overall. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['maximum-subarray', 'valid-parentheses'],
  },
  {
    id: 'binary-search',
    title: 'Binary search',
    category: 'algorithms',
    moduleId: 'data-structures',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Binary search descarta la mitad del espacio de búsqueda manteniendo un invariant sobre dónde puede existir el target.',
    objectives: [
      'Explicar el contrato de Binary search con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Binary search descarta la mitad del espacio de búsqueda manteniendo un invariant sobre dónde puede existir el target. Necesita un orden o predicate monotónico; los límites inclusivos y exclusivos requieren fórmulas consistentes.',
      'Valida input vacío, target fuera del rango y casos con uno o dos elementos.',
    ],
    concepts: ['Binary search'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'while (left <= right) {\n  const mid = left + Math.floor((right - left) / 2);\n  if (a[mid] === target) return mid;\n  if (a[mid] < target) left = mid + 1;\n  else right = mid - 1;\n}',
        explanation:
          'Binary search descarta la mitad del espacio de búsqueda manteniendo un invariant sobre dónde puede existir el target. Necesita un orden o predicate monotónico; los límites inclusivos y exclusivos requieren fórmulas consistentes. Valida input vacío, target fuera del rango y casos con uno o dos elementos.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Valida input vacío, target fuera del rango y casos con uno o dos elementos.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Cambiar un límite a mid en vez de mid±1 y crear un loop que no progresa.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Binary search relies on sorted or monotonic structure. I state my interval convention and ensure every iteration strictly reduces the search space.',
      'I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    ],
    interviewQuestion: 'How would you explain Binary search and apply it in a production frontend?',
    shortAnswer: 'Binary search relies on sorted or monotonic structure.',
    seniorAnswer:
      'Binary search relies on sorted or monotonic structure. I state my interval convention and ensure every iteration strictly reduces the search space. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Binary search sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Binary search?',
        options: [
          'Binary search relies on sorted or monotonic structure.',
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 0,
        explanation:
          'Binary search relies on sorted or monotonic structure. I state my interval convention and ensure every iteration strictly reduces the search space. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['maximum-subarray', 'valid-parentheses'],
  },
  {
    id: 'stacks-and-balanced-brackets',
    title: 'Stacks and balanced brackets',
    category: 'algorithms',
    moduleId: 'data-structures',
    difficulty: 'Medium',
    minutes: 20,
    summary: 'Una stack modela último en entrar, primero en salir.',
    objectives: [
      'Explicar el contrato de Stacks and balanced brackets con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Una stack modela último en entrar, primero en salir. Al validar brackets, guarda aperturas y comprueba que cada cierre corresponde a la cima; un count total no detecta nesting incorrecto.',
      'El resultado es válido solo si no hubo mismatch y la stack terminó vacía.',
    ],
    concepts: ['Stacks', 'balanced brackets'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'const stack = [];\nfor (const char of text) {\n  if (opening.has(char)) stack.push(char);\n  else if (stack.pop() !== matching[char]) return false;\n}',
        explanation:
          'Una stack modela último en entrar, primero en salir. Al validar brackets, guarda aperturas y comprueba que cada cierre corresponde a la cima; un count total no detecta nesting incorrecto. El resultado es válido solo si no hubo mismatch y la stack terminó vacía.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: El resultado es válido solo si no hubo mismatch y la stack terminó vacía.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Validar solo cantidades iguales y aceptar un string como ([)].',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'A stack checks nesting order, not just counts. Every closing bracket must match the current top, and the final stack must be empty.',
      'I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    ],
    interviewQuestion:
      'How would you explain Stacks and balanced brackets and apply it in a production frontend?',
    shortAnswer: 'A stack checks nesting order, not just counts.',
    seniorAnswer:
      'A stack checks nesting order, not just counts. Every closing bracket must match the current top, and the final stack must be empty. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Stacks and balanced brackets sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Stacks and balanced brackets?',
        options: [
          'It automatically validates every external value at runtime.',
          'A stack checks nesting order, not just counts.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 1,
        explanation:
          'A stack checks nesting order, not just counts. Every closing bracket must match the current top, and the final stack must be empty. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['maximum-subarray', 'valid-parentheses'],
  },
  {
    id: 'maximum-subarray-and-kadane',
    title: 'Maximum subarray and Kadane',
    category: 'algorithms',
    moduleId: 'data-structures',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Kadane decide en cada posición si conviene extender la suma anterior o comenzar un nuevo rango.',
    objectives: [
      'Explicar el contrato de Maximum subarray and Kadane con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Kadane decide en cada posición si conviene extender la suma anterior o comenzar un nuevo rango. El mejor global debe inicializarse con un valor de entrada para soportar arrays con todos los números negativos.',
      'Define explícitamente qué hacer con input vacío antes de elegir una inicialización.',
    ],
    concepts: ['Maximum subarray', 'Kadane'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'let current = values[0],\n  best = values[0];\nfor (let i = 1; i < values.length; i++) {\n  current = Math.max(values[i], current + values[i]);\n  best = Math.max(best, current);\n}',
        explanation:
          'Kadane decide en cada posición si conviene extender la suma anterior o comenzar un nuevo rango. El mejor global debe inicializarse con un valor de entrada para soportar arrays con todos los números negativos. Define explícitamente qué hacer con input vacío antes de elegir una inicialización.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Define explícitamente qué hacer con input vacío antes de elegir una inicialización.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Inicializar best en cero y devolver un resultado incorrecto para todos negativos.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Kadane keeps the best sum ending at the current position and a global best. Input-based initialization handles all-negative arrays correctly.',
      'I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    ],
    interviewQuestion:
      'How would you explain Maximum subarray and Kadane and apply it in a production frontend?',
    shortAnswer: 'Kadane keeps the best sum ending at the current position and a global best.',
    seniorAnswer:
      'Kadane keeps the best sum ending at the current position and a global best. Input-based initialization handles all-negative arrays correctly. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Maximum subarray and Kadane sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Maximum subarray and Kadane?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'Kadane keeps the best sum ending at the current position and a global best.',
          'It always guarantees constant time and zero additional memory.',
        ],
        answer: 2,
        explanation:
          'Kadane keeps the best sum ending at the current position and a global best. Input-based initialization handles all-negative arrays correctly. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['maximum-subarray', 'valid-parentheses'],
  },
  {
    id: 'sorting-and-merging',
    title: 'Sorting and merging',
    category: 'algorithms',
    moduleId: 'data-structures',
    difficulty: 'Medium',
    minutes: 20,
    summary:
      'Ordenar permite técnicas posteriores como two pointers, pero cambia la complejidad y puede alterar el orden original.',
    objectives: [
      'Explicar el contrato de Sorting and merging con un ejemplo concreto.',
      'Identificar límites, errores frecuentes y decisiones de implementación.',
      'Responder en inglés y justificar una alternativa según constraints reales.',
    ],
    paragraphs: [
      'Ordenar permite técnicas posteriores como two pointers, pero cambia la complejidad y puede alterar el orden original. Para unir arrays ya ordenados, dos índices producen un resultado lineal y evitan volver a ordenar todo.',
      'Diferencia mutation permitida, estabilidad de sort y coste de construir el output.',
    ],
    concepts: ['Sorting', 'merging'],
    examples: [
      {
        title: 'Worked example',
        language: 'javascript',
        code: 'while (i < a.length && j < b.length)\n  result.push(a[i] <= b[j] ? a[i++] : b[j++]);\nreturn result.concat(a.slice(i), b.slice(j));',
        explanation:
          'Ordenar permite técnicas posteriores como two pointers, pero cambia la complejidad y puede alterar el orden original. Para unir arrays ya ordenados, dos índices producen un resultado lineal y evitan volver a ordenar todo. Diferencia mutation permitida, estabilidad de sort y coste de construir el output.',
      },
    ],
    useCases: [
      'Aplica este concepto al escenario descrito: Diferencia mutation permitida, estabilidad de sort y coste de construir el output.',
      'Practica una explicación de la decisión usando el ejemplo y un caso límite.',
    ],
    mistakes: [
      'Ordenar inputs que debían preservarse o ignorar los elementos restantes después del loop principal.',
      'Confundir una garantía de tipos o framework con una validación completa del sistema.',
    ],
    bestPractices: [
      'Sorted merging is linear with two indices. I account for output space and preserve input order or mutation constraints explicitly.',
      'I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    ],
    interviewQuestion:
      'How would you explain Sorting and merging and apply it in a production frontend?',
    shortAnswer: 'Sorted merging is linear with two indices.',
    seniorAnswer:
      'Sorted merging is linear with two indices. I account for output space and preserve input order or mutation constraints explicitly. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
    followUps: [
      'What changes when the input is empty or the operation fails?',
      'Which alternative would you choose, and under which constraints?',
      'How would you verify this behavior with a focused test?',
    ],
    exercise:
      'Reescribe el ejemplo de Sorting and merging sin autocompletado. Agrega un caso límite, explica el error frecuente indicado y responde en inglés por qué tu implementación preserva el contrato.',
    quiz: [
      {
        question: 'Which statement most accurately describes Sorting and merging?',
        options: [
          'It automatically validates every external value at runtime.',
          'It removes the need to reason about state ownership and failure behavior.',
          'It always guarantees constant time and zero additional memory.',
          'Sorted merging is linear with two indices.',
        ],
        answer: 3,
        explanation:
          'Sorted merging is linear with two indices. I account for output space and preserve input order or mutation constraints explicitly. I would state the invariant, demonstrate a small example and cover empty and boundary inputs. I would account for output memory and auxiliary structures in the complexity analysis.',
      },
    ],
    references: [
      {
        label: 'Official documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    challengeIds: ['maximum-subarray', 'valid-parentheses'],
  },
];
export const MODULES: readonly LearningModule[] = [
  {
    id: 'js-fundamentals',
    title: 'JavaScript fundamentals',
    description: 'Bindings, types, arrays and predictable transformations.',
    difficulty: 'Easy',
    prerequisites: [],
    lessonIds: [
      'var-let-and-const',
      'primitive-and-reference-types',
      'type-coercion-and-equality',
      'scope-and-lexical-scope',
      'hoisting-and-temporal-dead-zone',
      'truthy-falsy-and-nullish-values',
      'destructuring-and-default-values',
      'spread-rest-and-immutability',
      'optional-chaining',
      'map-set-and-identity',
      'array-map',
      'array-filter',
      'array-reduce',
      'array-find',
      'array-findindex',
      'array-some',
      'array-every',
      'array-includes',
      'array-sort',
      'array-slice',
      'array-splice',
      'array-flat',
      'array-flatmap',
      'array-from',
    ],
    challengeIds: [
      'find-duplicate-elements',
      'remove-duplicate-elements',
      'reverse-a-string',
      'reverse-an-array',
      'count-character-occurrences',
      'first-non-repeating-character',
      'find-the-second-largest-number',
      'valid-palindrome',
      'valid-anagram',
      'two-sum',
    ],
  },
  {
    id: 'data-structures',
    title: 'Data structures & algorithms',
    description: 'Use invariants and the right data structure instead of memorizing patterns.',
    difficulty: 'Medium',
    prerequisites: ['js-fundamentals'],
    lessonIds: [
      'big-o-and-complexity-analysis',
      'hash-maps-and-frequency-counting',
      'two-pointers',
      'sliding-window',
      'binary-search',
      'stacks-and-balanced-brackets',
      'maximum-subarray-and-kadane',
      'sorting-and-merging',
    ],
    challengeIds: [
      'maximum-subarray',
      'valid-parentheses',
      'binary-search',
      'longest-substring-without-repeating-characters',
      'merge-sorted-arrays',
      'move-zeroes',
      'missing-number',
      'intersection-of-two-arrays',
      'find-most-frequent-element',
      'balanced-brackets',
    ],
  },
  {
    id: 'advanced-js',
    title: 'Advanced JavaScript',
    description: 'Closures, scheduling, promises and resource lifetime.',
    difficulty: 'Medium',
    prerequisites: ['js-fundamentals'],
    lessonIds: [
      'array-mutation-vs-immutability',
      'closures',
      'execution-context-and-call-stack',
      'event-loop-microtasks-and-tasks',
      'promises-and-async-await',
      'promise-all',
      'promise-allsettled',
      'promise-race-and-promise-any',
      'this-call-apply-and-bind',
      'prototypal-inheritance',
      'currying-and-partial-application',
      'memoization',
      'debounce',
      'throttle',
      'shallow-copy-and-deep-copy',
      'garbage-collection-and-memory-leaks',
      'weakmap-and-weakset',
      'recursion',
      'error-handling-and-cancellation',
    ],
    challengeIds: [
      'find-duplicate-elements',
      'remove-duplicate-elements',
      'reverse-a-string',
      'reverse-an-array',
      'count-character-occurrences',
      'first-non-repeating-character',
      'find-the-second-largest-number',
      'valid-palindrome',
      'valid-anagram',
      'two-sum',
    ],
  },
  {
    id: 'advanced-ts',
    title: 'Advanced TypeScript',
    description: 'Express useful type relationships and validate runtime boundaries.',
    difficulty: 'Medium',
    prerequisites: ['js-fundamentals'],
    lessonIds: [
      'type-inference',
      'interfaces-vs-type-aliases',
      'union-and-intersection-types',
      'generics-and-generic-constraints',
      'keyof-and-typeof',
      'mapped-types',
      'conditional-types',
      'type-guards-and-narrowing',
      'discriminated-unions-and-never',
      'function-overloads',
      'unknown-any-never-and-void',
      'structural-typing',
      'template-literal-types',
      'reusable-typed-transformations',
      'partial-utility-type',
      'required-utility-type',
      'pick-utility-type',
      'omit-utility-type',
      'record-utility-type',
      'readonly-utility-type',
      'returntype-utility-type',
      'parameters-utility-type',
      'nonnullable-utility-type',
    ],
    challengeIds: [
      'typed-pluck',
      'safe-unknown-narrowing',
      'discriminated-result',
      'typed-group-by',
      'non-nullable-filter',
      'readonly-array-update',
      'typed-omit',
      'generic-property-lookup',
    ],
  },
  {
    id: 'angular-fundamentals',
    title: 'Angular fundamentals',
    description: 'Components, dependency injection and explicit UI contracts.',
    difficulty: 'Easy',
    prerequisites: ['advanced-ts'],
    lessonIds: [
      'angular-architecture',
      'standalone-components-and-ngmodules',
      'component-lifecycle',
      'dependency-injection-and-injector-hierarchy',
      'component-communication',
      'signal-inputs-outputs-and-model',
      'viewchild-contentchild-and-projection',
    ],
    challengeIds: [
      'build-a-registration-form',
      'password-confirmation-validator',
      'consume-and-display-api-data',
      'search-autocomplete',
      'dynamic-table-with-totals',
      'parallel-http-requests-with-forkjoin',
      'shopping-cart-with-signals',
      'shared-component-state',
      'http-authentication-interceptor',
      'pagination-and-sorting',
    ],
  },
  {
    id: 'advanced-angular',
    title: 'Advanced Angular',
    description: 'Signals, modern forms, routing, rendering and migration.',
    difficulty: 'Hard',
    prerequisites: ['angular-fundamentals'],
    lessonIds: [
      'change-detection-and-onpush',
      'zone-js-and-zoneless-angular',
      'signals',
      'computed',
      'effect',
      'linkedsignal',
      'signal-equality',
      'rxjs-interop-with-signals',
      'reactive-forms-and-template-driven-forms',
      'signal-forms-in-angular-22',
      'custom-and-asynchronous-validators',
      'dynamic-forms-and-controlvalueaccessor',
      'angular-router-guards-and-resolvers',
      'httpclient-and-http-interceptors',
      'lazy-loading-and-deferred-views',
      'dynamic-components',
      'custom-directives',
      'custom-pipes-pure-and-impure',
      'angular-material-and-angular-cdk',
      'virtual-scrolling',
      'ssr-and-hydration',
      'angular-performance-optimization',
      'angular-security',
      'angular-accessibility',
      'angular-testing-and-migration',
    ],
    challengeIds: [
      'build-a-registration-form',
      'password-confirmation-validator',
      'consume-and-display-api-data',
      'search-autocomplete',
      'dynamic-table-with-totals',
      'parallel-http-requests-with-forkjoin',
      'shopping-cart-with-signals',
      'shared-component-state',
      'http-authentication-interceptor',
      'pagination-and-sorting',
    ],
  },
  {
    id: 'rxjs-reactive',
    title: 'RxJS & reactive programming',
    description: 'Timing, concurrency and subscription contracts.',
    difficulty: 'Hard',
    prerequisites: ['advanced-js'],
    lessonIds: [
      'observable-vs-promise',
      'cold-and-hot-observables',
      'subject',
      'behaviorsubject',
      'replaysubject-and-asyncsubject',
      'map-filter-and-tap',
      'switchmap',
      'mergemap',
      'concatmap',
      'exhaustmap',
      'combinelatest',
      'forkjoin',
      'zip-and-withlatestfrom',
      'debouncetime-and-distinctuntilchanged',
      'sharereplay',
      'catcherror-and-retry',
      'finalize',
      'take-takeuntil-and-takeuntildestroyed',
      'subscription-management-and-marble-tests',
    ],
    challengeIds: ['predict-rxjs-output'],
  },
  {
    id: 'state-management',
    title: 'State management',
    description: 'One canonical owner, normalized data and deliberate persistence.',
    difficulty: 'Medium',
    prerequisites: ['advanced-angular', 'rxjs-reactive'],
    lessonIds: [
      'local-and-shared-state',
      'behaviorsubject-and-signal-stores',
      'ngrx-store-actions-reducers-and-selectors',
      'ngrx-signalstore',
      'normalized-state-and-immutable-updates',
      'state-persistence-and-stale-responses',
    ],
    challengeIds: [
      'build-a-registration-form',
      'password-confirmation-validator',
      'consume-and-display-api-data',
      'search-autocomplete',
      'dynamic-table-with-totals',
      'parallel-http-requests-with-forkjoin',
      'shopping-cart-with-signals',
      'shared-component-state',
      'http-authentication-interceptor',
      'pagination-and-sorting',
    ],
  },
  {
    id: 'html-accessibility',
    title: 'HTML, CSS & accessibility',
    description: 'Semantic, responsive and keyboard-friendly interfaces.',
    difficulty: 'Easy',
    prerequisites: [],
    lessonIds: [
      'semantic-html-and-the-dom',
      'event-bubbling-capturing-and-delegation',
      'css-specificity-and-cascade',
      'box-model-and-box-sizing',
      'flexbox',
      'css-grid',
      'positioning-and-stacking-contexts',
      'responsive-design-and-css-variables',
      'browser-rendering-reflow-and-repaint',
      'aria-keyboard-and-focus-management',
    ],
    challengeIds: [],
  },
  {
    id: 'frontend-architecture',
    title: 'Frontend architecture',
    description: 'Cohesion, boundaries and practical engineering trade-offs.',
    difficulty: 'Hard',
    prerequisites: ['advanced-angular'],
    lessonIds: [
      'solid-and-separation-of-concerns',
      'clean-architecture-and-dependency-inversion',
      'design-patterns-and-feature-architecture',
      'caching-and-error-boundaries',
      'system-design-requirements-and-trade-offs',
      'microfrontend-architecture',
    ],
    challengeIds: [],
  },
  {
    id: 'frontend-testing',
    title: 'Frontend testing',
    description: 'Behavior-focused tests with deterministic timing and realistic boundaries.',
    difficulty: 'Medium',
    prerequisites: ['angular-fundamentals'],
    lessonIds: [
      'unit-integration-and-end-to-end-testing',
      'vitest-jest-and-test-isolation',
      'mocking-and-spies',
      'angular-testbed-and-dependency-injection-in-tests',
      'http-testing',
      'testing-signals-and-observables',
      'async-testing-and-fake-timers',
      'coverage-testing-pyramid-and-tdd',
      'bdd-cypress-and-ci-cd',
    ],
    challengeIds: ['test-pure-function', 'test-angular-service', 'test-standalone-component'],
  },
  {
    id: 'performance-security',
    title: 'Performance & security',
    description: 'Measure user impact and make trust boundaries explicit.',
    difficulty: 'Hard',
    prerequisites: ['advanced-js'],
    lessonIds: [
      'core-web-vitals',
      'bundle-optimization-code-splitting-and-tree-shaking',
      'http-caching-and-image-optimization',
      'devtools-and-lighthouse',
      'xss-and-contextual-sanitization',
      'csrf-and-samesite-cookies',
      'cors',
      'jwt-cookies-and-secure-token-handling',
      'localstorage-sessionstorage-and-indexeddb',
      'content-security-policy-and-workers',
      'authentication-vs-authorization',
      'frontend-security-responsibilities',
    ],
    challengeIds: [],
  },
  {
    id: 'system-design',
    title: 'Frontend system design',
    description: 'Design real feature scenarios from requirements through failure handling.',
    difficulty: 'Hard',
    prerequisites: ['frontend-architecture'],
    lessonIds: [
      'design-enterprise-dashboard',
      'design-e-commerce-application',
      'design-shopping-cart-architecture',
      'design-user-management-system',
      'design-search-autocomplete-system',
      'design-large-data-table',
      'design-real-time-notification-system',
      'design-design-system',
      'design-file-upload-application',
      'design-authentication-system',
    ],
    challengeIds: [],
  },
  {
    id: 'behavioral-interviews',
    title: 'Behavioral interviews',
    description: 'Build evidence-backed STAR stories without inventing results.',
    difficulty: 'Medium',
    prerequisites: [],
    lessonIds: [
      'star-and-tell-me-about-yourself',
      'leadership-and-project-ownership',
      'conflict-resolution-and-technical-disagreements',
      'mentoring-and-code-reviews',
      'working-under-pressure',
      'handling-ambiguity',
      'technical-debt-and-legacy-systems',
      'difficult-stakeholders',
      'learning-new-technologies',
      'production-incidents',
      'angular-migration-story',
      'testing-pipelines-and-performance-stories',
    ],
    challengeIds: [],
  },
  {
    id: 'mock-interviews',
    title: 'Mock interviews & English',
    description: 'Practice visible reasoning, clear communication and structured reflection.',
    difficulty: 'Hard',
    prerequisites: ['data-structures', 'behavioral-interviews'],
    lessonIds: [
      'clarifying-a-live-coding-problem',
      'explaining-algorithms-in-english',
      'handling-mistakes-during-live-coding',
      'discussing-architecture-and-trade-offs',
      'client-technical-interview-preparation',
      'technical-behavioral-and-custom-mock-interviews',
    ],
    challengeIds: [],
  },
];
