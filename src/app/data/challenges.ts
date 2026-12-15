import { CodingChallenge } from '../core/models/study.models';
export const CHALLENGES: readonly CodingChallenge[] = [
  {
    id: 'find-duplicate-elements',
    slug: 'find-duplicate-elements',
    title: 'Find Duplicate Elements',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return each duplicate once, in the order its first repeated occurrence is encountered. Values are finite integers.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Maintain seen and duplicates Sets. Check seen before adding the current value; Set insertion order gives the order of first repetition.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Maintain seen and duplicates Sets',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(input: number[]): number[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'find-duplicate-elements-0',
        label: 'Example 1',
        args: [[1, 2, 3, 2, 4, 3, 2]],
        expected: [2, 3],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'find-duplicate-elements-1',
        label: 'Example 2',
        args: [[]],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'find-duplicate-elements-2',
        label: 'Edge case 1',
        args: [[1, 1, 1]],
        expected: [1],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'find-duplicate-elements-3',
        label: 'Edge case 2',
        args: [[3, 2, 2, 3]],
        expected: [2, 3],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'find-duplicate-elements-4',
        label: 'Edge case 3',
        args: [[-2, 0, -2, 0]],
        expected: [-2, 0],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(input: number[]): number[] {\n  const duplicates: number[] = [];\n  for (let i = 0; i < input.length; i++) {\n    for (let j = 0; j < i; j++) {\n      if (input[i] === input[j]) {\n        if (!duplicates.includes(input[i]))\n          duplicates.push(input[i]);\n        break;\n      }\n    }\n  }\n  return duplicates;\n}\n',
      steps: [
        'For each index, scan earlier positions for the same value.',
        'Append it only if it is not already in the result.',
        'Nested scans take O(n²) time and preserve the order of first repeated occurrences.',
      ],
      time: 'O(n²)',
      space: 'O(n)',
      explanation:
        'For each index, scan earlier positions for the same value. Append it only if it is not already in the result. Nested scans take O(n²) time and preserve the order of first repeated occurrences.',
      alternatives: [
        'Nested loops are O(n²). filter with indexOf also performs repeated scans. A Map can track frequencies, but preserve the specified duplicate-encounter order.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} input\n * @returns {number[]}\n */\nfunction solve(input) {\n  /** @type {number[]} */\n  const duplicates = [];\n  for (let i = 0; i < input.length; i++) {\n    for (let j = 0; j < i; j++) {\n      if (input[i] === input[j]) {\n        if (!duplicates.includes(input[i]))\n          duplicates.push(input[i]);\n        break;\n      }\n    }\n  }\n  return duplicates;\n}\n',
      stepsEs: [
        'Crea un array para guardar los duplicados.',
        'Para cada índice i, busca una coincidencia en los índices anteriores j < i.',
        'Si hubo una coincidencia, agrega el valor solo si todavía no está en la salida.',
        'Los dos recorridos anidados cuestan O(n²). Se conserva el orden de la primera repetición.',
      ],
      explanationEs:
        'Crea un array para guardar los duplicados. Los dos recorridos anidados cuestan O(n²). Se conserva el orden de la primera repetición.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve(input: number[]): number[] {\n  const seen = new Set<number>();\n  const duplicates = new Set<number>();\n  for (const value of input) {\n    if (seen.has(value)) {\n      duplicates.add(value);\n    } else {\n      seen.add(value);\n    }\n  }\n  return [...duplicates];\n}\n',
      steps: [
        'The seen Set records visited values; the duplicates Set records repeated values once.',
        'Check seen before adding the current value.',
        'Set insertion order preserves the order of first repeated occurrences.',
        'Spread converts duplicates into the returned array.',
      ],
      time: 'Expected O(n)',
      space: 'O(n)',
      explanation:
        'The seen Set records visited values; the duplicates Set records repeated values once. Check seen before adding the current value. Set insertion order preserves the order of first repeated occurrences. Spread converts duplicates into the returned array.',
      alternatives: [
        'Nested loops are O(n²). filter with indexOf also performs repeated scans. A Map can track frequencies, but preserve the specified duplicate-encounter order.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} input\n * @returns {number[]}\n */\nfunction solve(input) {\n  const seen = new Set();\n  const duplicates = new Set();\n  for (const value of input) {\n    if (seen.has(value)) {\n      duplicates.add(value);\n    } else {\n      seen.add(value);\n    }\n  }\n  return [...duplicates];\n}\n',
      stepsEs: [
        'Crea seen para recordar valores visitados y duplicates para guardar los repetidos sin duplicarlos.',
        'Recorre input de izquierda a derecha; consulta seen antes de agregar el valor.',
        'Si ya estaba en seen, agrégalo a duplicates. Si es nuevo, agrégalo a seen.',
        'Convierte duplicates a un array con [...duplicates]. Set conserva el orden de inserción: el de la primera repetición.',
      ],
      explanationEs:
        'Dos Sets separan la memoria de visitas y el resultado: seen recuerda los valores procesados y duplicates guarda los que ya aparecieron antes. Sus consultas tienen costo esperado constante. El spread [...duplicates] devuelve un array en el orden de la primera repetición.',
      structures: [
        {
          name: 'Set<number> · seen',
          purpose: 'Remembers every value already visited.',
          purposeEs: 'Recuerda cada valor que ya se visitó.',
        },
        {
          name: 'Set<number> · duplicates',
          purpose: 'Stores each repeated value once, in first-repeat order.',
          purposeEs: 'Guarda cada repetido una vez, en el orden de su primera repetición.',
        },
      ],
      walkthroughInput: '[1, 2, 3, 2, 4, 3, 2]',
      walkthrough: [
        {
          value: '1',
          state: [
            {
              name: 'seen',
              value: '[1]',
            },
            {
              name: 'duplicates',
              value: '[]',
            },
          ],
          explanation: 'First visit: add to seen.',
          explanationEs: 'Primera visita: agrega el valor a seen.',
        },
        {
          value: '2',
          state: [
            {
              name: 'seen',
              value: '[1, 2]',
            },
            {
              name: 'duplicates',
              value: '[]',
            },
          ],
          explanation: 'First visit: add to seen.',
          explanationEs: 'Primera visita: agrega el valor a seen.',
        },
        {
          value: '3',
          state: [
            {
              name: 'seen',
              value: '[1, 2, 3]',
            },
            {
              name: 'duplicates',
              value: '[]',
            },
          ],
          explanation: 'First visit: add to seen.',
          explanationEs: 'Primera visita: agrega el valor a seen.',
        },
        {
          value: '2',
          state: [
            {
              name: 'seen',
              value: '[1, 2, 3]',
            },
            {
              name: 'duplicates',
              value: '[2]',
            },
          ],
          explanation: 'Already visited: add to duplicates. Set prevents repeated entries.',
          explanationEs:
            'Ya se visitó: agrégalo a duplicates. Set impide que se agregue más de una vez.',
        },
        {
          value: '4',
          state: [
            {
              name: 'seen',
              value: '[1, 2, 3, 4]',
            },
            {
              name: 'duplicates',
              value: '[2]',
            },
          ],
          explanation: 'First visit: add to seen.',
          explanationEs: 'Primera visita: agrega el valor a seen.',
        },
        {
          value: '3',
          state: [
            {
              name: 'seen',
              value: '[1, 2, 3, 4]',
            },
            {
              name: 'duplicates',
              value: '[2, 3]',
            },
          ],
          explanation: 'Already visited: add to duplicates. Set prevents repeated entries.',
          explanationEs:
            'Ya se visitó: agrégalo a duplicates. Set impide que se agregue más de una vez.',
        },
        {
          value: '2',
          state: [
            {
              name: 'seen',
              value: '[1, 2, 3, 4]',
            },
            {
              name: 'duplicates',
              value: '[2, 3]',
            },
          ],
          explanation: 'Already visited: add to duplicates. Set prevents repeated entries.',
          explanationEs:
            'Ya se visitó: agrégalo a duplicates. Set impide que se agregue más de una vez.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Maintain seen and duplicates Sets. Check seen before adding the current value; Set insertion order gives the order of first repetition.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    variants: [
      {
        title: 'Nested loops',
        code: 'function solve(values: number[]): number[] {\n  const result: number[] = [];\n  for (let i = 0; i < values.length; i++) {\n    let repeated = false;\n    for (let j = 0; j < i; j++)\n      if (values[j] === values[i]) repeated = true;\n    if (repeated && !result.includes(values[i]))\n      result.push(values[i]);\n  }\n  return result;\n}\n',
        time: 'O(n²)',
        space: 'O(n)',
        explanation:
          'Compare against earlier values; first repeated occurrences determine result order.',
        javascriptCode:
          '/**\n * @param {number[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  /** @type {number[]} */\n  const result = [];\n  for (let i = 0; i < values.length; i++) {\n    let repeated = false;\n    for (let j = 0; j < i; j++)\n      if (values[j] === values[i]) repeated = true;\n    if (repeated && !result.includes(values[i]))\n      result.push(values[i]);\n  }\n  return result;\n}\n',
        steps: [
          'Compare against earlier values; first repeated occurrences determine result order.',
        ],
        alternatives: [],
        structures: [
          {
            name: 'Array / local state',
            purpose: 'Uses the input and explicit local state to produce the result.',
            purposeEs:
              'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
          },
        ],
        explanationEs:
          'Crea un array para guardar los duplicados. Para cada índice i, busca una coincidencia en los índices anteriores j < i. Si hubo una coincidencia, agrega el valor solo si todavía no está en la salida. Los dos recorridos anidados cuestan O(n²). Se conserva el orden de la primera repetición.',
        stepsEs: [
          'Crea un array para guardar los duplicados. Para cada índice i, busca una coincidencia en los índices anteriores j < i. Si hubo una coincidencia, agrega el valor solo si todavía no está en la salida. Los dos recorridos anidados cuestan O(n²). Se conserva el orden de la primera repetición.',
        ],
      },
      {
        title: 'filter + indexOf',
        code: 'function solve(values: number[]): number[] {\n  return values\n    .filter((value, index) => values.indexOf(value) !== index)\n    .filter(\n      (value, index, repeated) =>\n        repeated.indexOf(value) === index,\n    );\n}\n',
        time: 'O(n²)',
        space: 'O(n)',
        explanation:
          'Each indexOf scans an array. Concise syntax does not make nested scans linear.',
        javascriptCode:
          '/**\n * @param {number[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  return values\n    .filter((value, index) => values.indexOf(value) !== index)\n    .filter(\n      (value, index, repeated) =>\n        repeated.indexOf(value) === index,\n    );\n}\n',
        steps: ['Each indexOf scans an array. Concise syntax does not make nested scans linear.'],
        alternatives: [],
        structures: [
          {
            name: 'Array / local state',
            purpose: 'Uses the input and explicit local state to produce the result.',
            purposeEs:
              'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
          },
        ],
        explanationEs:
          'filter identifica apariciones posteriores a indexOf; el segundo filter conserva solo la primera aparición de cada valor repetido. indexOf realiza búsquedas lineales, por lo que el enfoque es O(n²).',
        stepsEs: [
          'filter identifica apariciones posteriores a indexOf; el segundo filter conserva solo la primera aparición de cada valor repetido. indexOf realiza búsquedas lineales, por lo que el enfoque es O(n²).',
        ],
      },
      {
        title: 'Map',
        code: 'function solve(values: number[]): number[] {\n  const counts = new Map<number, number>(),\n    result: number[] = [];\n  for (const value of values) {\n    const count = (counts.get(value) ?? 0) + 1;\n    counts.set(value, count);\n    if (count === 2) result.push(value);\n  }\n  return result;\n}\n',
        time: 'Expected O(n)',
        space: 'O(n)',
        explanation:
          'Append at the second occurrence. The Map tracks counts, so later repeats do not duplicate output.',
        javascriptCode:
          '/**\n * @param {number[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  const counts = new Map(),\n    result = [];\n  for (const value of values) {\n    const count = (counts.get(value) ?? 0) + 1;\n    counts.set(value, count);\n    if (count === 2) result.push(value);\n  }\n  return result;\n}\n',
        steps: [
          'Append at the second occurrence. The Map tracks counts, so later repeats do not duplicate output.',
        ],
        alternatives: [],
        structures: [
          {
            name: 'Map<number, number> · counts',
            purpose: 'Associates keys with values for efficient lookup.',
            purposeEs: 'Asocia claves con valores para encontrarlos sin búsquedas lineales.',
          },
        ],
        explanationEs:
          'Map registra el contador de cada valor. Al llegar exactamente a dos apariciones agrega el valor a la salida; las siguientes apariciones no vuelven a agregarlo. Así conserva el orden de la primera repetición.',
        stepsEs: [
          'Map registra el contador de cada valor. Al llegar exactamente a dos apariciones agrega el valor a la salida; las siguientes apariciones no vuelven a agregarlo. Así conserva el orden de la primera repetición.',
        ],
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(input: number[]): number[]',
    starterJavascript:
      "/**\n * @param {number[]} input\n * @returns {number[]}\n */\nfunction solve(input) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'remove-duplicate-elements',
    slug: 'remove-duplicate-elements',
    title: 'Remove Duplicate Elements',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description: 'Return unique finite numbers preserving their first appearance.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. A Set keeps one entry per value and preserves insertion order. The filter/indexOf baseline can scan the input repeatedly.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'A Set keeps one entry per value and preserves insertion order',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(values: number[]): number[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'remove-duplicate-elements-0',
        label: 'Example 1',
        args: [[1, 2, 1, 3, 2]],
        expected: [1, 2, 3],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'remove-duplicate-elements-1',
        label: 'Example 2',
        args: [[]],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'remove-duplicate-elements-2',
        label: 'Edge case 1',
        args: [[0, 0]],
        expected: [0],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'remove-duplicate-elements-3',
        label: 'Edge case 2',
        args: [[-1, 2, -1]],
        expected: [-1, 2],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(values: number[]): number[] {\n  return values.filter(\n    (value, i) => values.indexOf(value) === i,\n  );\n}\n',
      steps: [
        'Keep only values whose index equals their first indexOf position.',
        'Each indexOf can scan the array again, giving quadratic time in the worst case.',
      ],
      time: 'O(n²)',
      space: 'O(n)',
      explanation:
        'Keep only values whose index equals their first indexOf position. Each indexOf can scan the array again, giving quadratic time in the worst case.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  return values.filter(\n    (value, i) => values.indexOf(value) === i,\n  );\n}\n',
      stepsEs: [
        'filter examina cada valor con su índice.',
        'indexOf devuelve la posición de la primera aparición.',
        'Conserva el valor solo si esa posición coincide con el índice actual.',
        'indexOf vuelve a recorrer el array, por eso este enfoque puede costar O(n²).',
      ],
      explanationEs:
        'filter examina cada valor con su índice. indexOf vuelve a recorrer el array, por eso este enfoque puede costar O(n²).',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    optimized: {
      code: 'function solve(values: number[]): number[] {\n  return [...new Set<number>(values)];\n}\n',
      steps: [
        'A Set keeps one entry per value and preserves insertion order.',
        'The filter/indexOf baseline can scan the input repeatedly.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n)',
      space: 'O(n)',
      explanation:
        'A Set keeps one entry per value and preserves insertion order. The filter/indexOf baseline can scan the input repeatedly. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  return [...new Set(values)];\n}\n',
      stepsEs: [
        'Construye un Set con los valores del array: una colección Set solo conserva una entrada por valor.',
        'El Set mantiene el orden de la primera aparición de cada valor.',
        'Convierte el Set a un array mediante el operador spread.',
      ],
      explanationEs:
        'Construye un Set con los valores del array: una colección Set solo conserva una entrada por valor. Convierte el Set a un array mediante el operador spread.',
      structures: [
        {
          name: 'Set',
          purpose: 'Removes repeated values while retaining insertion order.',
          purposeEs: 'Elimina valores repetidos y conserva el orden de inserción.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'A Set keeps one entry per value and preserves insertion order. The filter/indexOf baseline can scan the input repeatedly.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(values: number[]): number[]',
    starterJavascript:
      "/**\n * @param {number[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'reverse-a-string',
    slug: 'reverse-a-string',
    title: 'Reverse a String',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Reverse a string by Unicode code points. This exercise does not promise grapheme-cluster reversal.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Iterate by code points with Array.from. UTF-16 split can break surrogate pairs; grapheme clusters require Intl.Segmenter and a different contract.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Iterate by code points with Array',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(text: string): string {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'reverse-a-string-0',
        label: 'Example 1',
        args: ['hello'],
        expected: 'olleh',
        hidden: false,
        kind: 'value',
      },
      {
        id: 'reverse-a-string-1',
        label: 'Example 2',
        args: [''],
        expected: '',
        hidden: false,
        kind: 'value',
      },
      {
        id: 'reverse-a-string-2',
        label: 'Edge case 1',
        args: ['a😀b'],
        expected: 'b😀a',
        hidden: true,
        kind: 'value',
      },
      {
        id: 'reverse-a-string-3',
        label: 'Edge case 2',
        args: ['x'],
        expected: 'x',
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: "function solve(text: string): string {\n  const out: string[] = [];\n  for (const char of text) out.unshift(char);\n  return out.join('');\n}\n",
      steps: [
        'Visit Unicode code points and prepend each to an output array.',
        'Join the characters into a string.',
        'Repeated unshift operations can take quadratic time.',
      ],
      time: 'O(n²)',
      space: 'O(n)',
      explanation:
        'Visit Unicode code points and prepend each to an output array. Join the characters into a string. Repeated unshift operations can take quadratic time.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {string} text\n * @returns {string}\n */\nfunction solve(text) {\n  /** @type {string[]} */\n  const out = [];\n  for (const char of text) out.unshift(char);\n  return out.join('');\n}\n",
      stepsEs: [
        'Recorre los puntos de código con for...of.',
        'unshift agrega cada carácter al principio del array de salida.',
        'join convierte el resultado en un string.',
        'Mover los elementos existentes en cada unshift puede elevar el costo a O(n²).',
      ],
      explanationEs:
        'Recorre los puntos de código con for...of. Mover los elementos existentes en cada unshift puede elevar el costo a O(n²).',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: "function solve(text: string): string {\n  return Array.from(text).reverse().join('');\n}\n",
      steps: [
        'Iterate by code points with Array.from.',
        'UTF-16 split can break surrogate pairs; grapheme clusters require Intl.Segmenter and a different contract.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'Iterate by code points with Array.from. UTF-16 split can break surrogate pairs; grapheme clusters require Intl.Segmenter and a different contract. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {string} text\n * @returns {string}\n */\nfunction solve(text) {\n  return Array.from(text).reverse().join('');\n}\n",
      stepsEs: [
        'Array.from convierte el texto en un array de puntos de código Unicode.',
        'reverse invierte ese array; no modifica el string original.',
        'join une los caracteres para devolver un string. Los grupos de grafemas, como emojis compuestos, requieren Intl.Segmenter.',
      ],
      explanationEs:
        'Array.from convierte el texto en un array de puntos de código Unicode. join une los caracteres para devolver un string. Los grupos de grafemas, como emojis compuestos, requieren Intl.Segmenter.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'Array.from',
          purpose: 'Creates an array from an iterable or string code points.',
          purposeEs:
            'Crea un array a partir de un iterable o de los puntos de código de un string.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Iterate by code points with Array.from. UTF-16 split can break surrogate pairs; grapheme clusters require Intl.Segmenter and a different contract.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(text: string): string',
    starterJavascript:
      "/**\n * @param {string} text\n * @returns {string}\n */\nfunction solve(text) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'reverse-an-array',
    slug: 'reverse-an-array',
    title: 'Reverse an Array',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description: 'Return a reversed copy of the array without changing the input.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Copy once, then swap symmetric positions with two pointers. The unshift baseline shifts earlier items on each insertion.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Copy once, then swap symmetric positions with two pointers',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve<T>(values: T[]): T[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'reverse-an-array-0',
        label: 'Example 1',
        args: [[1, 2, 3]],
        expected: [3, 2, 1],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'reverse-an-array-1',
        label: 'Example 2',
        args: [[]],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'reverse-an-array-2',
        label: 'Edge case 1',
        args: [[7]],
        expected: [7],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'reverse-an-array-3',
        label: 'Edge case 2',
        args: [[1, 1, 2]],
        expected: [2, 1, 1],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve<T>(values: T[]): T[] {\n  const result: T[] = [];\n  for (const value of values) result.unshift(value);\n  return result;\n}\n',
      steps: [
        'Prepend each element to a fresh array.',
        'The input stays unchanged, but shifting existing elements repeatedly can take quadratic time.',
      ],
      time: 'O(n²)',
      space: 'O(n)',
      explanation:
        'Prepend each element to a fresh array. The input stays unchanged, but shifting existing elements repeatedly can take quadratic time.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {T[]} values\n * @returns {T[]}\n */\nfunction solve(values) {\n  /** @type {T[]} */\n  const result = [];\n  for (const value of values) result.unshift(value);\n  return result;\n}\n',
      stepsEs: [
        'Crea un array de salida vacío.',
        'Recorre los elementos originales y agrégalos al inicio con unshift.',
        'Devuelve el array nuevo sin modificar el original.',
        'Cada unshift desplaza elementos, por eso el enfoque puede costar O(n²).',
      ],
      explanationEs:
        'Crea un array de salida vacío. Cada unshift desplaza elementos, por eso el enfoque puede costar O(n²).',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T>(values: T[]): T[] {\n  const result: T[] = [...values];\n  for (let l = 0, r = result.length - 1; l < r; l++, r--)\n    [result[l], result[r]] = [result[r], result[l]];\n  return result;\n}\n',
      steps: [
        'Copy once, then swap symmetric positions with two pointers.',
        'The unshift baseline shifts earlier items on each insertion.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'Copy once, then swap symmetric positions with two pointers. The unshift baseline shifts earlier items on each insertion. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {T[]} values\n * @returns {T[]}\n */\nfunction solve(values) {\n  /** @type {T[]} */\n  const result = [...values];\n  for (let l = 0, r = result.length - 1; l < r; l++, r--)\n    [result[l], result[r]] = [result[r], result[l]];\n  return result;\n}\n',
      stepsEs: [
        'Copia el array con spread para conservar el input original.',
        'Coloca un índice en cada extremo e intercambia esos elementos.',
        'Acerca los índices hasta que se encuentren y devuelve la copia invertida.',
      ],
      explanationEs:
        'Copia el array con spread para conservar el input original. Acerca los índices hasta que se encuentren y devuelve la copia invertida.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Copy once, then swap symmetric positions with two pointers. The unshift baseline shifts earlier items on each insertion.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve<T>(values: T[]): T[]',
    starterJavascript:
      "/**\n * @template T\n * @param {T[]} values\n * @returns {T[]}\n */\nfunction solve(values) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'count-character-occurrences',
    slug: 'count-character-occurrences',
    title: 'Count Character Occurrences',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return an object containing the frequency of each Unicode code point, including spaces.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Visit each code point once and increment its frequency. Space grows with the number of distinct code points.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Visit each code point once and increment its frequency',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(text: string): Record<string, number> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'count-character-occurrences-0',
        label: 'Example 1',
        args: ['banana'],
        expected: {
          b: 1,
          a: 3,
          n: 2,
        },
        hidden: false,
        kind: 'value',
      },
      {
        id: 'count-character-occurrences-1',
        label: 'Example 2',
        args: [''],
        expected: {},
        hidden: false,
        kind: 'value',
      },
      {
        id: 'count-character-occurrences-2',
        label: 'Edge case 1',
        args: ['a a'],
        expected: {
          a: 2,
          ' ': 1,
        },
        hidden: true,
        kind: 'value',
      },
      {
        id: 'count-character-occurrences-3',
        label: 'Edge case 2',
        args: ['😀😀x'],
        expected: {
          '😀': 2,
          x: 1,
        },
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(text: string): Record<string, number> {\n  const counts: Record<string, number> = {};\n  for (const char of text)\n    counts[char] = (counts[char] ?? 0) + 1;\n  return counts;\n}\n',
      steps: [
        'Visit each code point once and increment its frequency.',
        'Space grows with the number of distinct code points.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n)',
      space: 'O(k) distinct characters',
      explanation:
        'Visit each code point once and increment its frequency. Space grows with the number of distinct code points. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {string} text\n * @returns {Record<string, number>}\n */\nfunction solve(text) {\n  /** @type {Record<string, number>} */\n  const counts = {};\n  for (const char of text)\n    counts[char] = (counts[char] ?? 0) + 1;\n  return counts;\n}\n',
      stepsEs: [
        'Crea un diccionario Record<string, number> para guardar frecuencias.',
        'Recorre el string con for...of, que procesa puntos de código Unicode.',
        'Lee el contador o usa cero con ??; incrementa y guarda el nuevo valor.',
      ],
      explanationEs:
        'Crea un diccionario Record<string, number> para guardar frecuencias. Lee el contador o usa cero con ??; incrementa y guarda el nuevo valor.',
      structures: [
        {
          name: 'Record / object properties',
          purpose: 'Stores values indexed by property names.',
          purposeEs: 'Guarda valores asociados a nombres de propiedades.',
        },
      ],
    },
    optimized: {
      code: 'function solve(text: string): Record<string, number> {\n  const counts: Record<string, number> = {};\n  for (const char of text)\n    counts[char] = (counts[char] ?? 0) + 1;\n  return counts;\n}\n',
      steps: [
        'Visit each code point once and increment its frequency.',
        'Space grows with the number of distinct code points.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(k) distinct characters',
      explanation:
        'Visit each code point once and increment its frequency. Space grows with the number of distinct code points. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {string} text\n * @returns {Record<string, number>}\n */\nfunction solve(text) {\n  /** @type {Record<string, number>} */\n  const counts = {};\n  for (const char of text)\n    counts[char] = (counts[char] ?? 0) + 1;\n  return counts;\n}\n',
      stepsEs: [
        'Crea un diccionario Record<string, number> para guardar frecuencias.',
        'Recorre el string con for...of, que procesa puntos de código Unicode.',
        'Lee el contador o usa cero con ??; incrementa y guarda el nuevo valor.',
      ],
      explanationEs:
        'Crea un diccionario Record<string, number> para guardar frecuencias. Lee el contador o usa cero con ??; incrementa y guarda el nuevo valor.',
      structures: [
        {
          name: 'Record / object properties',
          purpose: 'Stores values indexed by property names.',
          purposeEs: 'Guarda valores asociados a nombres de propiedades.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Visit each code point once and increment its frequency. Space grows with the number of distinct code points.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(text: string): Record<string, number>',
    starterJavascript:
      "/**\n * @param {string} text\n * @returns {Record<string, number>}\n */\nfunction solve(text) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'first-non-repeating-character',
    slug: 'first-non-repeating-character',
    title: 'First Non-Repeating Character',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description: 'Return the first code point occurring exactly once, or null if none exists.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Count first, then scan in original order. Returning the first Map key with count one is also valid because insertion order is preserved.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Count first, then scan in original order',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(text: string): string | null {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'first-non-repeating-character-0',
        label: 'Example 1',
        args: ['leetcode'],
        expected: 'l',
        hidden: false,
        kind: 'value',
      },
      {
        id: 'first-non-repeating-character-1',
        label: 'Example 2',
        args: ['aabb'],
        expected: null,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'first-non-repeating-character-2',
        label: 'Edge case 1',
        args: [''],
        expected: null,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'first-non-repeating-character-3',
        label: 'Edge case 2',
        args: ['a😀a'],
        expected: '😀',
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(text: string): string | null {\n  const chars = Array.from(text);\n  return (\n    chars.find(\n      (c) => chars.filter((x) => x === c).length === 1,\n    ) ?? null\n  );\n}\n',
      steps: [
        'Find the first character whose frequency is one, counting each candidate with filter.',
        'This preserves order but repeats full scans.',
      ],
      time: 'O(n²)',
      space: 'O(k) distinct characters',
      explanation:
        'Find the first character whose frequency is one, counting each candidate with filter. This preserves order but repeats full scans.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {string} text\n * @returns {string | null}\n */\nfunction solve(text) {\n  const chars = Array.from(text);\n  return (\n    chars.find(\n      (c) => chars.filter((x) => x === c).length === 1,\n    ) ?? null\n  );\n}\n',
      stepsEs: [
        'Convierte el texto a puntos de código con Array.from.',
        'find recorre los caracteres en orden.',
        'Para cada candidato, filter cuenta sus apariciones.',
        'Devuelve el primero con una sola aparición o null; los recorridos repetidos cuestan O(n²).',
      ],
      explanationEs:
        'Convierte el texto a puntos de código con Array.from. Devuelve el primero con una sola aparición o null; los recorridos repetidos cuestan O(n²).',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'Array.from',
          purpose: 'Creates an array from an iterable or string code points.',
          purposeEs:
            'Crea un array a partir de un iterable o de los puntos de código de un string.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    optimized: {
      code: 'function solve(text: string): string | null {\n  const counts = new Map<string, number>();\n  for (const char of text)\n    counts.set(char, (counts.get(char) ?? 0) + 1);\n  for (const char of text)\n    if (counts.get(char) === 1) return char;\n  return null;\n}\n',
      steps: [
        'Count first, then scan in original order.',
        'Returning the first Map key with count one is also valid because insertion order is preserved.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n)',
      space: 'O(k) distinct characters',
      explanation:
        'Count first, then scan in original order. Returning the first Map key with count one is also valid because insertion order is preserved. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {string} text\n * @returns {string | null}\n */\nfunction solve(text) {\n  const counts = new Map();\n  for (const char of text)\n    counts.set(char, (counts.get(char) ?? 0) + 1);\n  for (const char of text)\n    if (counts.get(char) === 1) return char;\n  return null;\n}\n',
      stepsEs: [
        'Cuenta todas las apariciones con Map<string, number>.',
        'Vuelve a recorrer el texto en su orden original.',
        'Devuelve el primer carácter cuyo contador sea uno; si ninguno cumple, devuelve null.',
      ],
      explanationEs:
        'Cuenta todas las apariciones con Map<string, number>. Devuelve el primer carácter cuyo contador sea uno; si ninguno cumple, devuelve null.',
      structures: [
        {
          name: 'Map<string, number> · counts',
          purpose: 'Counts characters before the ordered second pass.',
          purposeEs: 'Cuenta caracteres antes del segundo recorrido en orden.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Count first, then scan in original order. Returning the first Map key with count one is also valid because insertion order is preserved.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(text: string): string | null',
    starterJavascript:
      "/**\n * @param {string} text\n * @returns {string | null}\n */\nfunction solve(text) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'find-the-second-largest-number',
    slug: 'find-the-second-largest-number',
    title: 'Find the Second Largest Number',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return the second largest distinct finite number, or null if fewer than two distinct values exist.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Track the two distinct largest values in one pass. Equality with the maximum must not replace the second maximum.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Track the two distinct largest values in one pass',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(values: number[]): number | null {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'find-the-second-largest-number-0',
        label: 'Example 1',
        args: [[3, 1, 5, 5, 4]],
        expected: 4,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'find-the-second-largest-number-1',
        label: 'Example 2',
        args: [[2, 2]],
        expected: null,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'find-the-second-largest-number-2',
        label: 'Edge case 1',
        args: [[]],
        expected: null,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'find-the-second-largest-number-3',
        label: 'Edge case 2',
        args: [[-5, -2, -8]],
        expected: -5,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(values: number[]): number | null {\n  return [...new Set(values)].sort((a, b) => b - a)[1] ?? null;\n}\n',
      steps: [
        'Remove duplicates with a Set, sort the copy in descending numeric order, and return its second entry.',
        'Return null when fewer than two distinct values exist.',
      ],
      time: 'Approx. O(n log n)',
      space: 'O(n)',
      explanation:
        'Remove duplicates with a Set, sort the copy in descending numeric order, and return its second entry. Return null when fewer than two distinct values exist.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number | null}\n */\nfunction solve(values) {\n  return [...new Set(values)].sort((a, b) => b - a)[1] ?? null;\n}\n',
      stepsEs: [
        'Set elimina los números repetidos.',
        'sort ordena la copia de mayor a menor con un comparador numérico.',
        'Devuelve el elemento de índice uno o null si no existe.',
        'El ordenamiento cuesta aproximadamente O(n log n), según su implementación.',
      ],
      explanationEs:
        'Set elimina los números repetidos. El ordenamiento cuesta aproximadamente O(n log n), según su implementación.',
      structures: [
        {
          name: 'Set',
          purpose: 'Removes repeated values while retaining insertion order.',
          purposeEs: 'Elimina valores repetidos y conserva el orden de inserción.',
        },
        {
          name: 'sort',
          purpose: 'Array.sort orders a copy using the supplied comparator.',
          purposeEs: 'Array.sort ordena una copia usando el comparador indicado.',
        },
      ],
    },
    optimized: {
      code: 'function solve(values: number[]): number | null {\n  let first = -Infinity,\n    second = -Infinity;\n  for (const n of values) {\n    if (n > first) {\n      second = first;\n      first = n;\n    } else if (n < first && n > second) second = n;\n  }\n  return second === -Infinity ? null : second;\n}\n',
      steps: [
        'Track the two distinct largest values in one pass.',
        'Equality with the maximum must not replace the second maximum.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(1)',
      explanation:
        'Track the two distinct largest values in one pass. Equality with the maximum must not replace the second maximum. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number | null}\n */\nfunction solve(values) {\n  let first = -Infinity,\n    second = -Infinity;\n  for (const n of values) {\n    if (n > first) {\n      second = first;\n      first = n;\n    } else if (n < first && n > second) second = n;\n  }\n  return second === -Infinity ? null : second;\n}\n',
      stepsEs: [
        'Mantén first y second, los dos máximos distintos encontrados.',
        'Si el valor supera first, desplaza el anterior first a second.',
        'Si está entre ambos máximos, actualiza second; ignora duplicados del máximo.',
        'Devuelve null si no existe un segundo valor distinto.',
      ],
      explanationEs:
        'Mantén first y second, los dos máximos distintos encontrados. Devuelve null si no existe un segundo valor distinto.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Track the two distinct largest values in one pass. Equality with the maximum must not replace the second maximum.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(values: number[]): number | null',
    starterJavascript:
      "/**\n * @param {number[]} values\n * @returns {number | null}\n */\nfunction solve(values) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'valid-palindrome',
    slug: 'valid-palindrome',
    title: 'Valid Palindrome',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Ignore non-ASCII-alphanumeric characters and case; return whether the remaining text is a palindrome.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Move pointers inward while skipping excluded characters. Compare normalized characters without allocating a complete normalized copy.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Move pointers inward while skipping excluded characters',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(text: string): boolean {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'valid-palindrome-0',
        label: 'Example 1',
        args: ['A man, a plan, a canal: Panama'],
        expected: true,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'valid-palindrome-1',
        label: 'Example 2',
        args: ['race a car'],
        expected: false,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'valid-palindrome-2',
        label: 'Edge case 1',
        args: [''],
        expected: true,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'valid-palindrome-3',
        label: 'Edge case 2',
        args: ['.,!'],
        expected: true,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'valid-palindrome-4',
        label: 'Edge case 3',
        args: ['0P'],
        expected: false,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: "function solve(text: string): boolean {\n  const normalized = text\n    .toLowerCase()\n    .replace(/[^a-z0-9]/g, '');\n  return normalized === normalized.split('').reverse().join('');\n}\n",
      steps: [
        'Normalize ASCII alphanumeric characters, build a reversed copy, and compare the two strings.',
        'This uses additional memory proportional to the input.',
      ],
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'Normalize ASCII alphanumeric characters, build a reversed copy, and compare the two strings. This uses additional memory proportional to the input.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {string} text\n * @returns {boolean}\n */\nfunction solve(text) {\n  const normalized = text\n    .toLowerCase()\n    .replace(/[^a-z0-9]/g, '');\n  return normalized === normalized.split('').reverse().join('');\n}\n",
      stepsEs: [
        'Convierte el texto a minúsculas y quita caracteres fuera del rango ASCII alfanumérico.',
        'Crea una copia invertida con split, reverse y join.',
        'Compara ambas cadenas.',
        'Es fácil de leer, pero requiere memoria proporcional al tamaño del texto.',
      ],
      explanationEs:
        'Convierte el texto a minúsculas y quita caracteres fuera del rango ASCII alfanumérico. Es fácil de leer, pero requiere memoria proporcional al tamaño del texto.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve(text: string): boolean {\n  let l = 0,\n    r = text.length - 1;\n  const valid = (c: string): boolean => /[a-z0-9]/i.test(c);\n  while (l < r) {\n    while (l < r && !valid(text[l])) l++;\n    while (l < r && !valid(text[r])) r--;\n    if (text[l].toLowerCase() !== text[r].toLowerCase())\n      return false;\n    l++;\n    r--;\n  }\n  return true;\n}\n',
      steps: [
        'Move pointers inward while skipping excluded characters.',
        'Compare normalized characters without allocating a complete normalized copy.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(1)',
      explanation:
        'Move pointers inward while skipping excluded characters. Compare normalized characters without allocating a complete normalized copy. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {string} text\n * @returns {boolean}\n */\nfunction solve(text) {\n  let l = 0,\n    r = text.length - 1;\n  const valid =\n    /** @param {string} c\n     * @returns {boolean} */\n    (c) => /[a-z0-9]/i.test(c);\n  while (l < r) {\n    while (l < r && !valid(text[l])) l++;\n    while (l < r && !valid(text[r])) r--;\n    if (text[l].toLowerCase() !== text[r].toLowerCase())\n      return false;\n    l++;\n    r--;\n  }\n  return true;\n}\n',
      stepsEs: [
        'Coloca dos índices en los extremos del string.',
        'Salta caracteres que no sean letras o números ASCII.',
        'Compara los caracteres en minúsculas; una diferencia permite devolver false inmediatamente.',
        'Acerca los índices. Si terminan sin diferencias, devuelve true.',
      ],
      explanationEs:
        'Coloca dos índices en los extremos del string. Acerca los índices. Si terminan sin diferencias, devuelve true.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Move pointers inward while skipping excluded characters. Compare normalized characters without allocating a complete normalized copy.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(text: string): boolean',
    starterJavascript:
      "/**\n * @param {string} text\n * @returns {boolean}\n */\nfunction solve(text) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'valid-anagram',
    slug: 'valid-anagram',
    title: 'Valid Anagram',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return whether two case-sensitive strings have equal Unicode code-point frequencies.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Frequency counting avoids sorting and handles repeated code points. Every decrement must match an available occurrence.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Frequency counting avoids sorting and handles repeated code points',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(a: string, b: string): boolean {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'valid-anagram-0',
        label: 'Example 1',
        args: ['anagram', 'nagaram'],
        expected: true,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'valid-anagram-1',
        label: 'Example 2',
        args: ['rat', 'car'],
        expected: false,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'valid-anagram-2',
        label: 'Edge case 1',
        args: ['', ''],
        expected: true,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'valid-anagram-3',
        label: 'Edge case 2',
        args: ['😀a', 'a😀'],
        expected: true,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'valid-anagram-4',
        label: 'Edge case 3',
        args: ['Aa', 'aa'],
        expected: false,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: "function solve(a: string, b: string): boolean {\n  return (\n    Array.from(a).sort().join('') ===\n    Array.from(b).sort().join('')\n  );\n}\n",
      steps: [
        'Sort the Unicode code points of both strings and compare the resulting sequences.',
        'Character case is preserved, and sorting dominates the cost.',
      ],
      time: 'Approx. O(n log n + m log m)',
      space: 'O(k) distinct characters',
      explanation:
        'Sort the Unicode code points of both strings and compare the resulting sequences. Character case is preserved, and sorting dominates the cost.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {string} a\n * @param {string} b\n * @returns {boolean}\n */\nfunction solve(a, b) {\n  return (\n    Array.from(a).sort().join('') ===\n    Array.from(b).sort().join('')\n  );\n}\n",
      stepsEs: [
        'Array.from convierte cada string a puntos de código.',
        'Ordena ambos arrays y vuelve a unirlos.',
        'Los strings son anagramas si las dos representaciones ordenadas son idénticas.',
        'Se conserva la distinción de mayúsculas; el ordenamiento domina el costo.',
      ],
      explanationEs:
        'Array.from convierte cada string a puntos de código. Se conserva la distinción de mayúsculas; el ordenamiento domina el costo.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'Array.from',
          purpose: 'Creates an array from an iterable or string code points.',
          purposeEs:
            'Crea un array a partir de un iterable o de los puntos de código de un string.',
        },
        {
          name: 'sort',
          purpose: 'Array.sort orders a copy using the supplied comparator.',
          purposeEs: 'Array.sort ordena una copia usando el comparador indicado.',
        },
      ],
    },
    optimized: {
      code: 'function solve(a: string, b: string): boolean {\n  const counts = new Map<string, number>();\n  for (const c of a) counts.set(c, (counts.get(c) ?? 0) + 1);\n  for (const c of b) {\n    if (!counts.get(c)!) return false;\n    counts.set(c, counts.get(c)! - 1);\n  }\n  return [...counts.values()].every((n) => n === 0);\n}\n',
      steps: [
        'Frequency counting avoids sorting and handles repeated code points.',
        'Every decrement must match an available occurrence.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n + m)',
      space: 'O(k) distinct characters',
      explanation:
        'Frequency counting avoids sorting and handles repeated code points. Every decrement must match an available occurrence. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {string} a\n * @param {string} b\n * @returns {boolean}\n */\nfunction solve(a, b) {\n  const counts = new Map();\n  for (const c of a) counts.set(c, (counts.get(c) ?? 0) + 1);\n  for (const c of b) {\n    if (!counts.get(c)) return false;\n    counts.set(c, counts.get(c) - 1);\n  }\n  return [...counts.values()].every((n) => n === 0);\n}\n',
      stepsEs: [
        'Cuenta los puntos de código del primer string en un Map.',
        'Recorre el segundo string y resta su frecuencia; un carácter inexistente o agotado implica false.',
        'Comprueba que todos los contadores terminaron en cero. El contrato distingue mayúsculas y minúsculas.',
      ],
      explanationEs:
        'Cuenta los puntos de código del primer string en un Map. Comprueba que todos los contadores terminaron en cero. El contrato distingue mayúsculas y minúsculas.',
      structures: [
        {
          name: 'Map<string, number> · counts',
          purpose: 'Tracks remaining character frequencies between the two strings.',
          purposeEs: 'Registra las frecuencias de caracteres pendientes entre los dos strings.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Frequency counting avoids sorting and handles repeated code points. Every decrement must match an available occurrence.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(a, b) {\n}\n',
    signature: 'function solve(a: string, b: string): boolean',
    starterJavascript:
      "/**\n * @param {string} a\n * @param {string} b\n * @returns {boolean}\n */\nfunction solve(a, b) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'two-sum',
    slug: 'two-sum',
    title: 'Two Sum',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return indices of the first pair found while scanning left to right whose sum equals target; return [] if none exists. Do not reuse the same element.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Store only previously visited values. Check the complement before inserting the current value to prevent using one index twice.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Store only previously visited values',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(values: number[], target: number): number[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'two-sum-0',
        label: 'Example 1',
        args: [[2, 7, 11, 15], 9],
        expected: [0, 1],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'two-sum-1',
        label: 'Example 2',
        args: [[3, 3], 6],
        expected: [0, 1],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'two-sum-2',
        label: 'Edge case 1',
        args: [[], 4],
        expected: [],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'two-sum-3',
        label: 'Edge case 2',
        args: [[-3, 4, 3], 0],
        expected: [0, 2],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'two-sum-4',
        label: 'Edge case 3',
        args: [[1, 2], 9],
        expected: [],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(values: number[], target: number): number[] {\n  for (let j = 0; j < values.length; j++)\n    for (let i = 0; i < j; i++)\n      if (values[i] + values[j] === target) return [i, j];\n  return [];\n}\n',
      steps: [
        'Enumerate pairs of distinct indices in order of their second index.',
        'Return the first pair whose values sum to the target, or an empty array.',
      ],
      time: 'O(n²)',
      space: 'O(1)',
      explanation:
        'Enumerate pairs of distinct indices in order of their second index. Return the first pair whose values sum to the target, or an empty array.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @param {number} target\n * @returns {number[]}\n */\nfunction solve(values, target) {\n  for (let j = 0; j < values.length; j++)\n    for (let i = 0; i < j; i++)\n      if (values[i] + values[j] === target) return [i, j];\n  return [];\n}\n',
      stepsEs: [
        'Recorre cada segundo índice j y compara los índices anteriores i.',
        'Suma values[i] y values[j] y compara con target.',
        'Devuelve la primera pareja válida en ese orden; si no existe, devuelve [].',
        'Los bucles anidados hacen hasta n(n−1)/2 comparaciones.',
      ],
      explanationEs:
        'Recorre cada segundo índice j y compara los índices anteriores i. Los bucles anidados hacen hasta n(n−1)/2 comparaciones.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve(values: number[], target: number): number[] {\n  const seen = new Map<number, number>();\n  for (let i = 0; i < values.length; i++) {\n    const complement = target - values[i];\n    if (seen.has(complement)) return [seen.get(complement)!, i];\n    if (!seen.has(values[i])) seen.set(values[i], i);\n  }\n  return [];\n}\n',
      steps: [
        'Store only previously visited values.',
        'Check the complement before inserting the current value to prevent using one index twice.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n)',
      space: 'O(n)',
      explanation:
        'Store only previously visited values. Check the complement before inserting the current value to prevent using one index twice. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @param {number} target\n * @returns {number[]}\n */\nfunction solve(values, target) {\n  const seen = new Map();\n  for (let i = 0; i < values.length; i++) {\n    const complement = target - values[i];\n    if (seen.has(complement)) return [seen.get(complement), i];\n    if (!seen.has(values[i])) seen.set(values[i], i);\n  }\n  return [];\n}\n',
      stepsEs: [
        'Crea un Map<number, number> que relacione valores ya visitados con su primer índice.',
        'Para cada valor, calcula complement = target - values[i].',
        'Busca el complemento antes de guardar el valor actual: así no reutilizas el mismo índice.',
        'Si existe, devuelve los dos índices; si termina el recorrido sin pareja, devuelve [].',
      ],
      explanationEs:
        'Crea un Map<number, number> que relacione valores ya visitados con su primer índice. Si existe, devuelve los dos índices; si termina el recorrido sin pareja, devuelve [].',
      structures: [
        {
          name: 'Map<number, number> · seen',
          purpose: 'Maps visited values to their first indices for complement lookup.',
          purposeEs:
            'Relaciona valores anteriores con sus primeros índices para buscar el complemento.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Store only previously visited values. Check the complement before inserting the current value to prevent using one index twice.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(values, target) {\n}\n',
    signature: 'function solve(values: number[], target: number): number[]',
    starterJavascript:
      "/**\n * @param {number[]} values\n * @param {number} target\n * @returns {number[]}\n */\nfunction solve(values, target) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'group-objects-by-property',
    slug: 'group-objects-by-property',
    title: 'Group Objects by Property',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Group objects by a named property. Convert group keys to strings and preserve item order within each group.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Use a null-prototype dictionary so arbitrary group names do not collide with inherited properties.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Use a null-prototype dictionary so arbitrary group names do not collide with inherited properties',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve<T extends object, K extends keyof T>(\n  items: T[],\n  key: K,\n): Record<string, T[]> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'group-objects-by-property-0',
        label: 'Example 1',
        args: [
          [
            {
              role: 'dev',
              id: 1,
            },
            {
              role: 'qa',
              id: 2,
            },
            {
              role: 'dev',
              id: 3,
            },
          ],
          'role',
        ],
        expected: {
          dev: [
            {
              role: 'dev',
              id: 1,
            },
            {
              role: 'dev',
              id: 3,
            },
          ],
          qa: [
            {
              role: 'qa',
              id: 2,
            },
          ],
        },
        hidden: false,
        kind: 'value',
      },
      {
        id: 'group-objects-by-property-1',
        label: 'Example 2',
        args: [[], 'role'],
        expected: {},
        hidden: false,
        kind: 'value',
      },
      {
        id: 'group-objects-by-property-2',
        label: 'Edge case 1',
        args: [
          [
            {
              x: 0,
            },
            {
              x: 0,
            },
          ],
          'x',
        ],
        expected: {
          '0': [
            {
              x: 0,
            },
            {
              x: 0,
            },
          ],
        },
        hidden: true,
        kind: 'value',
      },
      {
        id: 'group-objects-by-property-3',
        label: 'Edge case 2',
        args: [
          [
            {
              role: '__proto__',
            },
          ],
          'role',
        ],
        expected: {
          ['__proto__']: [
            {
              role: '__proto__',
            },
          ],
        },
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve<T extends object, K extends keyof T>(\n  items: T[],\n  key: K,\n): Record<string, T[]> {\n  const groups: Record<string, T[]> = Object.create(null);\n  for (const item of items) {\n    const name = String(item[key]);\n    (groups[name] ??= []).push(item);\n  }\n  return groups;\n}\n',
      steps: [
        'Use a null-prototype dictionary so arbitrary group names do not collide with inherited properties.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Use a null-prototype dictionary so arbitrary group names do not collide with inherited properties. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {object} T\n * @template {keyof T} K\n * @param {T[]} items\n * @param {K} key\n * @returns {Record<string, T[]>}\n */\nfunction solve(items, key) {\n  /** @type {Record<string, T[]>} */\n  const groups = Object.create(null);\n  for (const item of items) {\n    const name = String(item[key]);\n    (groups[name] ??= []).push(item);\n  }\n  return groups;\n}\n',
      stepsEs: [
        'Crea un diccionario sin prototipo con Object.create(null): claves como __proto__ se tratan como datos.',
        'Obtén item[key] y conviértelo a string para formar la clave del grupo.',
        'Crea el array del grupo si no existe y agrega el objeto. Se conserva el orden dentro de cada grupo.',
      ],
      explanationEs:
        'Crea un diccionario sin prototipo con Object.create(null): claves como __proto__ se tratan como datos. Crea el array del grupo si no existe y agrega el objeto. Se conserva el orden dentro de cada grupo.',
      structures: [
        {
          name: 'Dictionary without a prototype',
          purpose: 'Treats special property names as data keys.',
          purposeEs: 'Trata nombres especiales como __proto__ como claves de datos.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T extends object, K extends keyof T>(\n  items: T[],\n  key: K,\n): Record<string, T[]> {\n  const groups: Record<string, T[]> = Object.create(null);\n  for (const item of items) {\n    const name = String(item[key]);\n    (groups[name] ??= []).push(item);\n  }\n  return groups;\n}\n',
      steps: [
        'Use a null-prototype dictionary so arbitrary group names do not collide with inherited properties.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Use a null-prototype dictionary so arbitrary group names do not collide with inherited properties. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {object} T\n * @template {keyof T} K\n * @param {T[]} items\n * @param {K} key\n * @returns {Record<string, T[]>}\n */\nfunction solve(items, key) {\n  /** @type {Record<string, T[]>} */\n  const groups = Object.create(null);\n  for (const item of items) {\n    const name = String(item[key]);\n    (groups[name] ??= []).push(item);\n  }\n  return groups;\n}\n',
      stepsEs: [
        'Crea un diccionario sin prototipo con Object.create(null): claves como __proto__ se tratan como datos.',
        'Obtén item[key] y conviértelo a string para formar la clave del grupo.',
        'Crea el array del grupo si no existe y agrega el objeto. Se conserva el orden dentro de cada grupo.',
      ],
      explanationEs:
        'Crea un diccionario sin prototipo con Object.create(null): claves como __proto__ se tratan como datos. Crea el array del grupo si no existe y agrega el objeto. Se conserva el orden dentro de cada grupo.',
      structures: [
        {
          name: 'Dictionary without a prototype',
          purpose: 'Treats special property names as data keys.',
          purposeEs: 'Trata nombres especiales como __proto__ como claves de datos.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Use a null-prototype dictionary so arbitrary group names do not collide with inherited properties.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(items, key) {\n}\n',
    signature:
      'function solve<T extends object, K extends keyof T>(items: T[], key: K): Record<string, T[]>',
    starterJavascript:
      "/**\n * @template {object} T\n * @template {keyof T} K\n * @param {T[]} items\n * @param {K} key\n * @returns {Record<string, T[]>}\n */\nfunction solve(items, key) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'flatten-nested-arrays',
    slug: 'flatten-nested-arrays',
    title: 'Flatten Nested Arrays',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Flatten nested arrays of primitive values to any depth; preserve left-to-right order. Inputs are acyclic.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. An explicit stack avoids recursion-depth limits. Push nested elements in reverse so popping preserves their original order.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'An explicit stack avoids recursion-depth limits',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "type NestedNumber = number | NestedNumber[];\nfunction solve(values: NestedNumber[]): number[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'flatten-nested-arrays-0',
        label: 'Example 1',
        args: [[1, [2, [3]], 4]],
        expected: [1, 2, 3, 4],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'flatten-nested-arrays-1',
        label: 'Example 2',
        args: [[]],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'flatten-nested-arrays-2',
        label: 'Edge case 1',
        args: [[[], [[]], 1]],
        expected: [1],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'flatten-nested-arrays-3',
        label: 'Edge case 2',
        args: [[0, [false, null]]],
        expected: [0, false, null],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'type NestedNumber = number | NestedNumber[];\nfunction solve(values: NestedNumber[]): number[] {\n  const items: unknown[] = values;\n  return items.flat(Infinity) as number[];\n}\n',
      steps: [
        'Delegate to flat(Infinity) to flatten every level.',
        'Widening the recursive input to unknown[] avoids expanding the library type indefinitely; the numeric input contract justifies the number[] assertion.',
      ],
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'Delegate to flat(Infinity) to flatten every level. Widening the recursive input to unknown[] avoids expanding the library type indefinitely; the numeric input contract justifies the number[] assertion.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {number | NestedNumberArray} NestedNumber\n */\n/**\n * @typedef {Array<NestedNumber>} NestedNumberArray\n */\n/**\n * @param {NestedNumber[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  /** @type {unknown[]} */\n  const items = values;\n  return (\n    /** @type {number[]} */\n    (items.flat(Infinity))\n  );\n}\n',
      stepsEs: [
        'La anotación NestedNumber describe números y arrays anidados de forma recursiva.',
        'flat(Infinity) delega el aplanado completo a la API del lenguaje.',
        'La vista unknown[] evita expandir indefinidamente el tipo recursivo de la librería; el contrato permite afirmar que la salida solo contiene números.',
      ],
      explanationEs:
        'La anotación NestedNumber describe números y arrays anidados de forma recursiva. La vista unknown[] evita expandir indefinidamente el tipo recursivo de la librería; el contrato permite afirmar que la salida solo contiene números.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'flat',
          purpose: 'Array.flat flattens nested array levels.',
          purposeEs: 'Array.flat aplana los niveles de arrays anidados.',
        },
      ],
    },
    optimized: {
      code: 'type NestedNumber = number | NestedNumber[];\nfunction solve(values: NestedNumber[]): number[] {\n  const items: unknown[] = values;\n  return items.flat(Infinity) as number[];\n}\n',
      steps: [
        'An explicit stack avoids recursion-depth limits.',
        'Push nested elements in reverse so popping preserves their original order.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'An explicit stack avoids recursion-depth limits. Push nested elements in reverse so popping preserves their original order. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {number | NestedNumberArray} NestedNumber\n */\n/**\n * @typedef {Array<NestedNumber>} NestedNumberArray\n */\n/**\n * @param {NestedNumber[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  /** @type {unknown[]} */\n  const items = values;\n  return (\n    /** @type {number[]} */\n    (items.flat(Infinity))\n  );\n}\n',
      stepsEs: [
        'Copia los elementos a una pila y revierte su orden para procesar primero el original inicial.',
        'Extrae un elemento; si es un array, agrega sus hijos en orden inverso a la pila.',
        'Si es un número, agrégalo al resultado.',
        'La pila permite recorrer todos los niveles sin llamadas recursivas y conserva el orden original.',
      ],
      explanationEs:
        'Copia los elementos a una pila y revierte su orden para procesar primero el original inicial. La pila permite recorrer todos los niveles sin llamadas recursivas y conserva el orden original.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'flat',
          purpose: 'Array.flat flattens nested array levels.',
          purposeEs: 'Array.flat aplana los niveles de arrays anidados.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'An explicit stack avoids recursion-depth limits. Push nested elements in reverse so popping preserves their original order.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(values: NestedNumber[]): number[]',
    starterJavascript:
      "/**\n * @typedef {number | NestedNumberArray} NestedNumber\n */\n/**\n * @typedef {Array<NestedNumber>} NestedNumberArray\n */\n/**\n * @param {NestedNumber[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'merge-arrays-of-objects-by-id',
    slug: 'merge-arrays-of-objects-by-id',
    title: 'Merge Arrays of Objects by ID',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Merge two arrays by id. Later properties override earlier ones; preserve first-encounter ID order and do not mutate either input.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Map provides keyed updates while preserving ID encounter order. Spread explicitly constructs merged records instead of mutating source objects.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Map provides keyed updates while preserving ID encounter order',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "interface IdentifiedObject {\n  id: string | number;\n  [key: string]: unknown;\n}\nfunction solve(\n  a: IdentifiedObject[],\n  b: IdentifiedObject[],\n): IdentifiedObject[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'merge-arrays-of-objects-by-id-0',
        label: 'Example 1',
        args: [
          [
            {
              id: 1,
              name: 'A',
            },
          ],
          [
            {
              id: 1,
              score: 4,
            },
            {
              id: 2,
              name: 'B',
            },
          ],
        ],
        expected: [
          {
            id: 1,
            name: 'A',
            score: 4,
          },
          {
            id: 2,
            name: 'B',
          },
        ],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'merge-arrays-of-objects-by-id-1',
        label: 'Example 2',
        args: [[], []],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'merge-arrays-of-objects-by-id-2',
        label: 'Edge case 1',
        args: [
          [
            {
              id: 0,
              v: 1,
            },
          ],
          [
            {
              id: 0,
              v: 2,
            },
          ],
        ],
        expected: [
          {
            id: 0,
            v: 2,
          },
        ],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'merge-arrays-of-objects-by-id-3',
        label: 'Edge case 2',
        args: [
          [
            {
              id: 1,
            },
          ],
          [
            {
              id: 2,
            },
          ],
        ],
        expected: [
          {
            id: 1,
          },
          {
            id: 2,
          },
        ],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'interface IdentifiedObject {\n  id: string | number;\n  [key: string]: unknown;\n}\nfunction solve(\n  a: IdentifiedObject[],\n  b: IdentifiedObject[],\n): IdentifiedObject[] {\n  const map = new Map<string | number, IdentifiedObject>();\n  for (const item of [...a, ...b])\n    map.set(item.id, { ...map.get(item.id), ...item });\n  return [...map.values()];\n}\n',
      steps: [
        'Map provides keyed updates while preserving ID encounter order.',
        'Spread explicitly constructs merged records instead of mutating source objects.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'Expected O(n + m)',
      space: 'O(k) distinct IDs',
      explanation:
        'Map provides keyed updates while preserving ID encounter order. Spread explicitly constructs merged records instead of mutating source objects. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ id: string | number; [key: string]: unknown }} IdentifiedObject\n */\n/**\n * @param {IdentifiedObject[]} a\n * @param {IdentifiedObject[]} b\n * @returns {IdentifiedObject[]}\n */\nfunction solve(a, b) {\n  const map = new Map();\n  for (const item of [...a, ...b])\n    map.set(item.id, { ...map.get(item.id), ...item });\n  return [...map.values()];\n}\n',
      stepsEs: [
        'Recorre primero a y después b usando un Map con el ID como clave.',
        'Para cada objeto combina la versión anterior y la nueva con spread: las propiedades nuevas ganan.',
        'Actualizar una clave del Map no cambia su posición de inserción.',
        'Devuelve los valores del Map; los objetos originales permanecen intactos.',
      ],
      explanationEs:
        'Recorre primero a y después b usando un Map con el ID como clave. Devuelve los valores del Map; los objetos originales permanecen intactos.',
      structures: [
        {
          name: 'Map<string | number, IdentifiedObject> · map',
          purpose: 'Associates keys with values for efficient lookup.',
          purposeEs: 'Asocia claves con valores para encontrarlos sin búsquedas lineales.',
        },
      ],
    },
    optimized: {
      code: 'interface IdentifiedObject {\n  id: string | number;\n  [key: string]: unknown;\n}\nfunction solve(\n  a: IdentifiedObject[],\n  b: IdentifiedObject[],\n): IdentifiedObject[] {\n  const map = new Map<string | number, IdentifiedObject>();\n  for (const item of [...a, ...b])\n    map.set(item.id, { ...map.get(item.id), ...item });\n  return [...map.values()];\n}\n',
      steps: [
        'Map provides keyed updates while preserving ID encounter order.',
        'Spread explicitly constructs merged records instead of mutating source objects.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n + m)',
      space: 'O(k) distinct IDs',
      explanation:
        'Map provides keyed updates while preserving ID encounter order. Spread explicitly constructs merged records instead of mutating source objects. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ id: string | number; [key: string]: unknown }} IdentifiedObject\n */\n/**\n * @param {IdentifiedObject[]} a\n * @param {IdentifiedObject[]} b\n * @returns {IdentifiedObject[]}\n */\nfunction solve(a, b) {\n  const map = new Map();\n  for (const item of [...a, ...b])\n    map.set(item.id, { ...map.get(item.id), ...item });\n  return [...map.values()];\n}\n',
      stepsEs: [
        'Recorre primero a y después b usando un Map con el ID como clave.',
        'Para cada objeto combina la versión anterior y la nueva con spread: las propiedades nuevas ganan.',
        'Actualizar una clave del Map no cambia su posición de inserción.',
        'Devuelve los valores del Map; los objetos originales permanecen intactos.',
      ],
      explanationEs:
        'Recorre primero a y después b usando un Map con el ID como clave. Devuelve los valores del Map; los objetos originales permanecen intactos.',
      structures: [
        {
          name: 'Map<string | number, IdentifiedObject> · map',
          purpose: 'Associates keys with values for efficient lookup.',
          purposeEs: 'Asocia claves con valores para encontrarlos sin búsquedas lineales.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Map provides keyed updates while preserving ID encounter order. Spread explicitly constructs merged records instead of mutating source objects.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(a, b) {\n}\n',
    signature: 'function solve(a: IdentifiedObject[], b: IdentifiedObject[]): IdentifiedObject[]',
    starterJavascript:
      "/**\n * @typedef {{ id: string | number; [key: string]: unknown }} IdentifiedObject\n */\n/**\n * @param {IdentifiedObject[]} a\n * @param {IdentifiedObject[]} b\n * @returns {IdentifiedObject[]}\n */\nfunction solve(a, b) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'remove-duplicate-objects-by-id',
    slug: 'remove-duplicate-objects-by-id',
    title: 'Remove Duplicate Objects by ID',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description: 'Keep the first object for each id and preserve encounter order.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Track IDs, not object identity. Two object references with the same ID represent a duplicate under this contract.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Track IDs, not object identity',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "interface IdentifiedObject {\n  id: string | number;\n  [key: string]: unknown;\n}\nfunction solve(items: IdentifiedObject[]): IdentifiedObject[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'remove-duplicate-objects-by-id-0',
        label: 'Example 1',
        args: [
          [
            {
              id: 1,
              v: 'a',
            },
            {
              id: 1,
              v: 'b',
            },
            {
              id: 2,
              v: 'c',
            },
          ],
        ],
        expected: [
          {
            id: 1,
            v: 'a',
          },
          {
            id: 2,
            v: 'c',
          },
        ],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'remove-duplicate-objects-by-id-1',
        label: 'Example 2',
        args: [[]],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'remove-duplicate-objects-by-id-2',
        label: 'Edge case 1',
        args: [
          [
            {
              id: 0,
            },
            {
              id: 0,
            },
          ],
        ],
        expected: [
          {
            id: 0,
          },
        ],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'remove-duplicate-objects-by-id-3',
        label: 'Edge case 2',
        args: [
          [
            {
              id: 2,
            },
            {
              id: 1,
            },
          ],
        ],
        expected: [
          {
            id: 2,
          },
          {
            id: 1,
          },
        ],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'interface IdentifiedObject {\n  id: string | number;\n  [key: string]: unknown;\n}\nfunction solve(items: IdentifiedObject[]): IdentifiedObject[] {\n  const seen = new Set<string | number>();\n  return items.filter((item) => {\n    if (seen.has(item.id)) return false;\n    seen.add(item.id);\n    return true;\n  });\n}\n',
      steps: [
        'Track IDs, not object identity.',
        'Two object references with the same ID represent a duplicate under this contract.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'Expected O(n)',
      space: 'O(n)',
      explanation:
        'Track IDs, not object identity. Two object references with the same ID represent a duplicate under this contract. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ id: string | number; [key: string]: unknown }} IdentifiedObject\n */\n/**\n * @param {IdentifiedObject[]} items\n * @returns {IdentifiedObject[]}\n */\nfunction solve(items) {\n  const seen = new Set();\n  return items.filter((item) => {\n    if (seen.has(item.id)) return false;\n    seen.add(item.id);\n    return true;\n  });\n}\n',
      stepsEs: [
        'Crea un Set con los IDs ya aceptados.',
        'filter consulta el ID de cada objeto; si ya existe, lo descarta.',
        'Si el ID es nuevo, lo registra y conserva el objeto.',
        'Se mantiene el primer objeto de cada ID y su orden original.',
      ],
      explanationEs:
        'Crea un Set con los IDs ya aceptados. Se mantiene el primer objeto de cada ID y su orden original.',
      structures: [
        {
          name: 'Set<string | number> · seen',
          purpose: 'Stores unique values and supports membership checks.',
          purposeEs: 'Guarda valores únicos y permite consultar si un valor ya existe.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    optimized: {
      code: 'interface IdentifiedObject {\n  id: string | number;\n  [key: string]: unknown;\n}\nfunction solve(items: IdentifiedObject[]): IdentifiedObject[] {\n  const seen = new Set<string | number>();\n  return items.filter((item) => {\n    if (seen.has(item.id)) return false;\n    seen.add(item.id);\n    return true;\n  });\n}\n',
      steps: [
        'Track IDs, not object identity.',
        'Two object references with the same ID represent a duplicate under this contract.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n)',
      space: 'O(n)',
      explanation:
        'Track IDs, not object identity. Two object references with the same ID represent a duplicate under this contract. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ id: string | number; [key: string]: unknown }} IdentifiedObject\n */\n/**\n * @param {IdentifiedObject[]} items\n * @returns {IdentifiedObject[]}\n */\nfunction solve(items) {\n  const seen = new Set();\n  return items.filter((item) => {\n    if (seen.has(item.id)) return false;\n    seen.add(item.id);\n    return true;\n  });\n}\n',
      stepsEs: [
        'Crea un Set con los IDs ya aceptados.',
        'filter consulta el ID de cada objeto; si ya existe, lo descarta.',
        'Si el ID es nuevo, lo registra y conserva el objeto.',
        'Se mantiene el primer objeto de cada ID y su orden original.',
      ],
      explanationEs:
        'Crea un Set con los IDs ya aceptados. Se mantiene el primer objeto de cada ID y su orden original.',
      structures: [
        {
          name: 'Set<string | number> · seen',
          purpose: 'Stores unique values and supports membership checks.',
          purposeEs: 'Guarda valores únicos y permite consultar si un valor ya existe.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Track IDs, not object identity. Two object references with the same ID represent a duplicate under this contract.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(items: IdentifiedObject[]): IdentifiedObject[]',
    starterJavascript:
      "/**\n * @typedef {{ id: string | number; [key: string]: unknown }} IdentifiedObject\n */\n/**\n * @param {IdentifiedObject[]} items\n * @returns {IdentifiedObject[]}\n */\nfunction solve(items) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'sort-and-filter-objects',
    slug: 'sort-and-filter-objects',
    title: 'Sort and Filter Objects',
    category: 'javascript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Keep objects with score >= minScore, then sort score descending with numeric id ascending as the tie-breaker.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Filter first to shrink the sort input. A deterministic tie-breaker makes output order reproducible.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Filter first to shrink the sort input',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "interface ScoredObject {\n  id: number;\n  score: number;\n  [key: string]: unknown;\n}\nfunction solve(\n  items: ScoredObject[],\n  minScore: number,\n): ScoredObject[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'sort-and-filter-objects-0',
        label: 'Example 1',
        args: [
          [
            {
              id: 3,
              score: 8,
            },
            {
              id: 1,
              score: 8,
            },
            {
              id: 2,
              score: 4,
            },
          ],
          5,
        ],
        expected: [
          {
            id: 1,
            score: 8,
          },
          {
            id: 3,
            score: 8,
          },
        ],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'sort-and-filter-objects-1',
        label: 'Example 2',
        args: [[], 0],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'sort-and-filter-objects-2',
        label: 'Edge case 1',
        args: [
          [
            {
              id: 1,
              score: 0,
            },
          ],
          0,
        ],
        expected: [
          {
            id: 1,
            score: 0,
          },
        ],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'sort-and-filter-objects-3',
        label: 'Edge case 2',
        args: [
          [
            {
              id: 1,
              score: 2,
            },
          ],
          3,
        ],
        expected: [],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'interface ScoredObject {\n  id: number;\n  score: number;\n  [key: string]: unknown;\n}\nfunction solve(\n  items: ScoredObject[],\n  minScore: number,\n): ScoredObject[] {\n  return items\n    .filter((item) => item.score >= minScore)\n    .sort((a, b) => b.score - a.score || a.id - b.id);\n}\n',
      steps: [
        'Filter first to shrink the sort input.',
        'A deterministic tie-breaker makes output order reproducible.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'Approx. O(n + k log k)',
      space: 'O(k) accepted objects',
      explanation:
        'Filter first to shrink the sort input. A deterministic tie-breaker makes output order reproducible. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ id: number; score: number; [key: string]: unknown }} ScoredObject\n */\n/**\n * @param {ScoredObject[]} items\n * @param {number} minScore\n * @returns {ScoredObject[]}\n */\nfunction solve(items, minScore) {\n  return items\n    .filter((item) => item.score >= minScore)\n    .sort((a, b) => b.score - a.score || a.id - b.id);\n}\n',
      stepsEs: [
        'filter crea un nuevo array con los objetos cuyo score alcanza minScore.',
        'Ordena esa copia por score descendente.',
        'Si dos scores empatan, usa id ascendente como segundo criterio.',
        'El array original no se reordena; sort modifica únicamente el resultado de filter.',
      ],
      explanationEs:
        'filter crea un nuevo array con los objetos cuyo score alcanza minScore. El array original no se reordena; sort modifica únicamente el resultado de filter.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
        {
          name: 'sort',
          purpose: 'Array.sort orders a copy using the supplied comparator.',
          purposeEs: 'Array.sort ordena una copia usando el comparador indicado.',
        },
      ],
    },
    optimized: {
      code: 'interface ScoredObject {\n  id: number;\n  score: number;\n  [key: string]: unknown;\n}\nfunction solve(\n  items: ScoredObject[],\n  minScore: number,\n): ScoredObject[] {\n  return items\n    .filter((item) => item.score >= minScore)\n    .sort((a, b) => b.score - a.score || a.id - b.id);\n}\n',
      steps: [
        'Filter first to shrink the sort input.',
        'A deterministic tie-breaker makes output order reproducible.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Approx. O(n + k log k)',
      space: 'O(k) accepted objects',
      explanation:
        'Filter first to shrink the sort input. A deterministic tie-breaker makes output order reproducible. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ id: number; score: number; [key: string]: unknown }} ScoredObject\n */\n/**\n * @param {ScoredObject[]} items\n * @param {number} minScore\n * @returns {ScoredObject[]}\n */\nfunction solve(items, minScore) {\n  return items\n    .filter((item) => item.score >= minScore)\n    .sort((a, b) => b.score - a.score || a.id - b.id);\n}\n',
      stepsEs: [
        'filter crea un nuevo array con los objetos cuyo score alcanza minScore.',
        'Ordena esa copia por score descendente.',
        'Si dos scores empatan, usa id ascendente como segundo criterio.',
        'El array original no se reordena; sort modifica únicamente el resultado de filter.',
      ],
      explanationEs:
        'filter crea un nuevo array con los objetos cuyo score alcanza minScore. El array original no se reordena; sort modifica únicamente el resultado de filter.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
        {
          name: 'sort',
          purpose: 'Array.sort orders a copy using the supplied comparator.',
          purposeEs: 'Array.sort ordena una copia usando el comparador indicado.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Filter first to shrink the sort input. A deterministic tie-breaker makes output order reproducible.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(items, minScore) {\n}\n',
    signature: 'function solve(items: ScoredObject[], minScore: number): ScoredObject[]',
    starterJavascript:
      "/**\n * @typedef {{ id: number; score: number; [key: string]: unknown }} ScoredObject\n */\n/**\n * @param {ScoredObject[]} items\n * @param {number} minScore\n * @returns {ScoredObject[]}\n */\nfunction solve(items, minScore) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-array-map',
    slug: 'implement-array-map',
    title: 'Implement Array.map',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Implement solve(array, callback) with map semantics for dense arrays. Invoke callback(value,index,array) and return a new array.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Allocate the result once and pass all three callback arguments. The runner supplies real callbacks; it does not compare source text.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Allocate the result once and pass all three callback arguments. The runner supplies real callbacks; it does not compare source text.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "function solve<T, U>(\n  array: T[],\n  callback: (value: T, index: number, array: T[]) => U,\n): U[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-array-map-0',
        label: 'Example 1',
        args: [[1, 2, 3], 'double'],
        expected: [2, 4, 6],
        hidden: false,
        kind: 'map',
      },
      {
        id: 'implement-array-map-1',
        label: 'Example 2',
        args: [[], 'double'],
        expected: [],
        hidden: false,
        kind: 'map',
      },
      {
        id: 'implement-array-map-2',
        label: 'Edge case 1',
        args: [[5, 5], 'index'],
        expected: [0, 1],
        hidden: true,
        kind: 'map',
      },
      {
        id: 'implement-array-map-3',
        label: 'Edge case 2',
        args: [[-1, 0], 'double'],
        expected: [-2, 0],
        hidden: true,
        kind: 'map',
      },
    ],
    basic: {
      code: 'function solve<T, U>(\n  array: T[],\n  callback: (value: T, index: number, array: T[]) => U,\n): U[] {\n  return array.map(callback);\n}\n',
      steps: [
        'Use native Array.map as a behavior reference, including callback arguments and sparse-array holes.',
        'Compare it with the manual implementation.',
      ],
      time: 'O(n × callback cost)',
      space: 'O(n) output',
      explanation:
        'Use native Array.map as a behavior reference, including callback arguments and sparse-array holes. Compare it with the manual implementation.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @template U\n * @param {T[]} array\n * @param {(value: T, index: number, array: T[]) => U} callback\n * @returns {U[]}\n */\nfunction solve(array, callback) {\n  return array.map(callback);\n}\n',
      stepsEs: [
        'Delega en Array.map para establecer una implementación de referencia.',
        'La API nativa entrega valor, índice y array al callback.',
        'Devuelve un array nuevo y conserva los huecos del original.',
        'Compara con la otra solución para aprender a implementar el recorrido manualmente.',
      ],
      explanationEs:
        'Delega en Array.map para establecer una implementación de referencia. Compara con la otra solución para aprender a implementar el recorrido manualmente.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'map',
          purpose: 'Array.map applies a callback and preserves the index mapping.',
          purposeEs: 'Array.map aplica un callback y conserva la correspondencia de índices.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T, U>(\n  array: T[],\n  callback: (value: T, index: number, array: T[]) => U,\n): U[] {\n  const result: U[] = new Array(array.length);\n  for (let i = 0; i < array.length; i++)\n    if (i in array) result[i] = callback(array[i], i, array);\n  return result;\n}\n',
      steps: [
        'Allocate the result once and pass all three callback arguments.',
        'The runner supplies real callbacks; it does not compare source text.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n × callback cost)',
      space: 'O(n) output',
      explanation:
        'Allocate the result once and pass all three callback arguments. The runner supplies real callbacks; it does not compare source text. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @template U\n * @param {T[]} array\n * @param {(value: T, index: number, array: T[]) => U} callback\n * @returns {U[]}\n */\nfunction solve(array, callback) {\n  /** @type {U[]} */\n  const result = new Array(array.length);\n  for (let i = 0; i < array.length; i++)\n    if (i in array) result[i] = callback(array[i], i, array);\n  return result;\n}\n',
      stepsEs: [
        'Reserva un array de salida con la misma longitud.',
        'Recorre los índices presentes; i in array distingue huecos de valores undefined.',
        'Invoca callback con valor, índice y array original.',
        'Guarda el resultado en el mismo índice; los huecos permanecen como huecos.',
      ],
      explanationEs:
        'Reserva un array de salida con la misma longitud. Guarda el resultado en el mismo índice; los huecos permanecen como huecos.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Allocate the result once and pass all three callback arguments. The runner supplies real callbacks; it does not compare source text.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(array, callback) {\n}\n',
    signature:
      'function solve<T, U>(array: T[], callback: (value: T, index: number, array: T[]) => U): U[]',
    starterJavascript:
      "/**\n * @template T\n * @template U\n * @param {T[]} array\n * @param {(value: T, index: number, array: T[]) => U} callback\n * @returns {U[]}\n */\nfunction solve(array, callback) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-array-filter',
    slug: 'implement-array-filter',
    title: 'Implement Array.filter',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Implement solve(array,predicate) for dense arrays; preserve the order of matching elements and pass value,index,array.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Append only matching values. Do not mutate the array or assume that each input produces an output.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Append only matching values. Do not mutate the array or assume that each input produces an output.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "function solve<T>(\n  array: T[],\n  predicate: (value: T, index: number, array: T[]) => boolean,\n): T[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-array-filter-0',
        label: 'Example 1',
        args: [[1, 2, 3, 4], 'even'],
        expected: [2, 4],
        hidden: false,
        kind: 'filter',
      },
      {
        id: 'implement-array-filter-1',
        label: 'Example 2',
        args: [[], 'even'],
        expected: [],
        hidden: false,
        kind: 'filter',
      },
      {
        id: 'implement-array-filter-2',
        label: 'Edge case 1',
        args: [[-2, 0, 3], 'positive'],
        expected: [3],
        hidden: true,
        kind: 'filter',
      },
      {
        id: 'implement-array-filter-3',
        label: 'Edge case 2',
        args: [[2, 2], 'even'],
        expected: [2, 2],
        hidden: true,
        kind: 'filter',
      },
    ],
    basic: {
      code: 'function solve<T>(\n  array: T[],\n  predicate: (value: T, index: number, array: T[]) => boolean,\n): T[] {\n  return array.filter(predicate);\n}\n',
      steps: [
        'Use native Array.filter as a behavior reference.',
        'It skips holes and returns a new array of accepted values in input order.',
      ],
      time: 'O(n × predicate cost)',
      space: 'O(n) output',
      explanation:
        'Use native Array.filter as a behavior reference. It skips holes and returns a new array of accepted values in input order.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {T[]} array\n * @param {(value: T, index: number, array: T[]) => boolean} predicate\n * @returns {T[]}\n */\nfunction solve(array, predicate) {\n  return array.filter(predicate);\n}\n',
      stepsEs: [
        'Delega en Array.filter como implementación de referencia.',
        'La API nativa invoca el predicado solo en índices presentes.',
        'Devuelve los valores aceptados en un array nuevo.',
        'La solución manual muestra cómo construir esa salida sin delegar en filter.',
      ],
      explanationEs:
        'Delega en Array.filter como implementación de referencia. La solución manual muestra cómo construir esa salida sin delegar en filter.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T>(\n  array: T[],\n  predicate: (value: T, index: number, array: T[]) => boolean,\n): T[] {\n  const result: T[] = [];\n  for (let i = 0; i < array.length; i++)\n    if (i in array && predicate(array[i], i, array))\n      result.push(array[i]);\n  return result;\n}\n',
      steps: [
        'Append only matching values.',
        'Do not mutate the array or assume that each input produces an output.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n × predicate cost)',
      space: 'O(n) output',
      explanation:
        'Append only matching values. Do not mutate the array or assume that each input produces an output. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {T[]} array\n * @param {(value: T, index: number, array: T[]) => boolean} predicate\n * @returns {T[]}\n */\nfunction solve(array, predicate) {\n  /** @type {T[]} */\n  const result = [];\n  for (let i = 0; i < array.length; i++)\n    if (i in array && predicate(array[i], i, array))\n      result.push(array[i]);\n  return result;\n}\n',
      stepsEs: [
        'Crea un array de salida vacío.',
        'Recorre solo los índices presentes del array.',
        'Invoca predicate con valor, índice y array original.',
        'Agrega los valores aceptados; el resultado no conserva huecos.',
      ],
      explanationEs:
        'Crea un array de salida vacío. Agrega los valores aceptados; el resultado no conserva huecos.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Append only matching values. Do not mutate the array or assume that each input produces an output.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(array, predicate) {\n}\n',
    signature:
      'function solve<T>(array: T[], predicate: (value: T, index: number, array: T[]) => boolean): T[]',
    starterJavascript:
      "/**\n * @template T\n * @param {T[]} array\n * @param {(value: T, index: number, array: T[]) => boolean} predicate\n * @returns {T[]}\n */\nfunction solve(array, predicate) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-array-reduce',
    slug: 'implement-array-reduce',
    title: 'Implement Array.reduce',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Implement solve(array,reducer,initialValue). Without an initial value, use the first element and throw for an empty array.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Distinguish an omitted initial argument from an explicitly passed value. Each callback receives accumulator, value, index and array.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Distinguish an omitted initial argument from an explicitly passed value. Each callback receives accumulator, value, index and array.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "type Reducer<T, U> = (\n  accumulator: U,\n  value: T,\n  index: number,\n  array: T[],\n) => U;\nfunction solve<T, U = T>(\n  array: T[],\n  reducer: Reducer<T, U>,\n  initialValue?: U,\n): U {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-array-reduce-0',
        label: 'Example 1',
        args: [[1, 2, 3], 'sum', 0],
        expected: 6,
        hidden: false,
        kind: 'reduce',
      },
      {
        id: 'implement-array-reduce-1',
        label: 'Example 2',
        args: [[], 'sum', 4],
        expected: 4,
        hidden: false,
        kind: 'reduce',
      },
      {
        id: 'implement-array-reduce-2',
        label: 'Edge case 1',
        args: [[2, 3], 'sum'],
        expected: 5,
        hidden: true,
        kind: 'reduce',
      },
      {
        id: 'implement-array-reduce-3',
        label: 'Edge case 2',
        args: [[], 'sum'],
        expected: null,
        hidden: true,
        kind: 'reduce',
        expectedError: 'Reduce of empty array with no initial value',
      },
    ],
    basic: {
      code: "type Reducer<T, U> = (\n  accumulator: U,\n  value: T,\n  index: number,\n  array: T[],\n) => U;\nfunction solve<T>(array: T[], reducer: Reducer<T, T>): T;\nfunction solve<T, U>(\n  array: T[],\n  reducer: Reducer<T, U>,\n  initialValue: U,\n): U;\nfunction solve<T, U = T>(\n  array: T[],\n  reducer: Reducer<T, U>,\n  initialValue?: U,\n): U {\n  let initialized = arguments.length >= 3;\n  let accumulator = initialValue as U;\n  array.forEach((value, index) => {\n    if (!initialized) {\n      accumulator = value as unknown as U;\n      initialized = true;\n    } else\n      accumulator = reducer(accumulator, value, index, array);\n  });\n  if (!initialized)\n    throw new TypeError(\n      'Reduce of empty array with no initial value',\n    );\n  return accumulator;\n}\n",
      steps: [
        'Use forEach and an explicit initialization flag to skip holes and distinguish an omitted initial value.',
        'Throw when no accumulator can be initialized.',
      ],
      time: 'O(n × reducer cost)',
      space: 'O(1) bookkeeping, plus accumulator',
      explanation:
        'Use forEach and an explicit initialization flag to skip holes and distinguish an omitted initial value. Throw when no accumulator can be initialized.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @template T\n * @template U\n * @typedef {( accumulator: U, value: T, index: number, array: T[]) => U} Reducer\n */\n/**\n * @template T\n * @template [U=T]\n * @param {T[]} array\n * @param {Reducer<T, U>} reducer\n * @param {U} [initialValue]\n * @returns {U}\n */\nfunction solve(array, reducer, initialValue) {\n  let initialized = arguments.length >= 3;\n  let accumulator = /** @type {U} */ (initialValue);\n  array.forEach((value, index) => {\n    if (!initialized) {\n      accumulator =\n        /** @type {U} */\n        (/** @type {unknown} */ (value));\n      initialized = true;\n    } else\n      accumulator = reducer(accumulator, value, index, array);\n  });\n  if (!initialized)\n    throw new TypeError(\n      'Reduce of empty array with no initial value',\n    );\n  return accumulator;\n}\n",
      stepsEs: [
        'La bandera initialized distingue un valor inicial explícito de su ausencia.',
        'forEach omite huecos; sin valor inicial, el primer elemento presente inicia el acumulador.',
        'Aplica reducer en los elementos siguientes.',
        'Si nunca se inicializó, lanza TypeError; de lo contrario devuelve el acumulador final.',
      ],
      explanationEs:
        'La bandera initialized distingue un valor inicial explícito de su ausencia. Si nunca se inicializó, lanza TypeError; de lo contrario devuelve el acumulador final.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'forEach',
          purpose: 'Array.forEach visits existing array indices.',
          purposeEs: 'Array.forEach visita los índices presentes del array.',
        },
      ],
    },
    optimized: {
      code: "type Reducer<T, U> = (\n  accumulator: U,\n  value: T,\n  index: number,\n  array: T[],\n) => U;\nfunction solve<T>(array: T[], reducer: Reducer<T, T>): T;\nfunction solve<T, U>(\n  array: T[],\n  reducer: Reducer<T, U>,\n  initialValue: U,\n): U;\nfunction solve<T, U = T>(\n  array: T[],\n  reducer: Reducer<T, U>,\n  initialValue?: U,\n): U {\n  let index = 0;\n  let accumulator = initialValue as U;\n  if (arguments.length < 3) {\n    while (index < array.length && !(index in array)) index++;\n    if (index === array.length)\n      throw new TypeError(\n        'Reduce of empty array with no initial value',\n      );\n    accumulator = array[index++] as unknown as U;\n  }\n  for (; index < array.length; index++) {\n    if (index in array)\n      accumulator = reducer(\n        accumulator,\n        array[index],\n        index,\n        array,\n      );\n  }\n  return accumulator;\n}\n",
      steps: [
        'Distinguish an omitted initial argument from an explicitly passed value.',
        'Each callback receives accumulator, value, index and array.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n × reducer cost)',
      space: 'O(1) bookkeeping, plus accumulator',
      explanation:
        'Distinguish an omitted initial argument from an explicitly passed value. Each callback receives accumulator, value, index and array. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @template T\n * @template U\n * @typedef {( accumulator: U, value: T, index: number, array: T[]) => U} Reducer\n */\n/**\n * @template T\n * @template [U=T]\n * @param {T[]} array\n * @param {Reducer<T, U>} reducer\n * @param {U} [initialValue]\n * @returns {U}\n */\nfunction solve(array, reducer, initialValue) {\n  let index = 0;\n  let accumulator = /** @type {U} */ (initialValue);\n  if (arguments.length < 3) {\n    while (index < array.length && !(index in array)) index++;\n    if (index === array.length)\n      throw new TypeError(\n        'Reduce of empty array with no initial value',\n      );\n    accumulator =\n      /** @type {U} */\n      (/** @type {unknown} */ (array[index++]));\n  }\n  for (; index < array.length; index++) {\n    if (index in array)\n      accumulator = reducer(\n        accumulator,\n        array[index],\n        index,\n        array,\n      );\n  }\n  return accumulator;\n}\n",
      stepsEs: [
        'Usa initialValue como acumulador si se recibió el tercer argumento, incluso si su valor es undefined.',
        'Sin valor inicial, busca el primer índice presente y úsalo como acumulador; si no existe, lanza TypeError.',
        'Recorre los índices restantes y aplica reducer al acumulador y al valor actual.',
        'Devuelve el acumulador final. Los overloads permiten que el tipo del acumulador difiera del elemento cuando hay valor inicial.',
      ],
      explanationEs:
        'Usa initialValue como acumulador si se recibió el tercer argumento, incluso si su valor es undefined. Devuelve el acumulador final. Los overloads permiten que el tipo del acumulador difiera del elemento cuando hay valor inicial.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Distinguish an omitted initial argument from an explicitly passed value. Each callback receives accumulator, value, index and array.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(array, reducer, initialValue) {\n}\n',
    signature: 'function solve<T, U = T>(array: T[], reducer: Reducer<T, U>, initialValue?: U): U',
    starterJavascript:
      "/**\n * @template T\n * @template U\n * @typedef {( accumulator: U, value: T, index: number, array: T[]) => U} Reducer\n */\n/**\n * @template T\n * @template [U=T]\n * @param {T[]} array\n * @param {Reducer<T, U>} reducer\n * @param {U} [initialValue]\n * @returns {U}\n */\nfunction solve(array, reducer, initialValue) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'deep-clone',
    slug: 'deep-clone',
    title: 'Deep Clone',
    category: 'javascript',
    difficulty: 'Hard',
    minutes: 40,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Clone JSON-compatible nested objects and arrays without retaining nested input references. Compare the JSON baseline with a recursive implementation.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. A WeakMap preserves already-cloned references and prevents recursion through cycles. JSON cloning only supports JSON values and loses native types.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'A WeakMap preserves already-cloned references and prevents recursion through cycles. JSON cloning only supports JSON values and loses native types.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "type JsonValue =\n  | string\n  | number\n  | boolean\n  | null\n  | JsonValue[]\n  | { [key: string]: JsonValue };\nfunction solve<T extends JsonValue>(value: T): T {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'deep-clone-0',
        label: 'Example 1',
        args: [
          {
            a: [
              1,
              {
                b: 2,
              },
            ],
          },
        ],
        expected: {
          value: {
            a: [
              1,
              {
                b: 2,
              },
            ],
          },
          independent: true,
        },
        hidden: false,
        kind: 'clone',
      },
      {
        id: 'deep-clone-1',
        label: 'Example 2',
        args: [[]],
        expected: {
          value: [],
          independent: true,
        },
        hidden: false,
        kind: 'clone',
      },
      {
        id: 'deep-clone-2',
        label: 'Edge case 1',
        args: [
          {
            x: null,
          },
        ],
        expected: {
          value: {
            x: null,
          },
          independent: true,
        },
        hidden: true,
        kind: 'clone',
      },
      {
        id: 'deep-clone-3',
        label: 'Edge case 2',
        args: [3],
        expected: {
          value: 3,
          independent: true,
        },
        hidden: true,
        kind: 'clone',
      },
    ],
    basic: {
      code: 'type JsonValue =\n  | string\n  | number\n  | boolean\n  | null\n  | JsonValue[]\n  | { [key: string]: JsonValue };\nfunction solve<T extends JsonValue>(value: T): T {\n  return JSON.parse(JSON.stringify(value));\n}\n',
      steps: [
        'Serialize and parse JSON-compatible data to obtain fresh containers.',
        'This baseline cannot preserve cycles, shared references, or special object types.',
      ],
      time: 'O(n) serializable data',
      space: 'O(n)',
      explanation:
        'Serialize and parse JSON-compatible data to obtain fresh containers. This baseline cannot preserve cycles, shared references, or special object types.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {string | number | boolean | null | JsonArray | JsonObject} JsonValue\n */\n/**\n * @typedef {Array<JsonValue>} JsonArray\n */\n/**\n * @typedef {{[key: string]: JsonValue}} JsonObject\n */\n/**\n * @template {JsonValue} T\n * @param {T} value\n * @returns {T}\n */\nfunction solve(value) {\n  return JSON.parse(JSON.stringify(value));\n}\n',
      stepsEs: [
        'JSON.stringify serializa el valor compatible con JSON.',
        'JSON.parse crea una estructura nueva a partir de ese texto.',
        'Este método no conserva ciclos, referencias compartidas ni tipos especiales como Date.',
        'Es una referencia sencilla para el contrato JSON; la solución recursiva permite controlar la copia.',
      ],
      explanationEs:
        'JSON.stringify serializa el valor compatible con JSON. Es una referencia sencilla para el contrato JSON; la solución recursiva permite controlar la copia.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'JSON.stringify',
          purpose: 'Serializes JSON-compatible data into a string.',
          purposeEs: 'Serializa datos compatibles con JSON en un string.',
        },
      ],
    },
    optimized: {
      code: "type JsonValue =\n  | string\n  | number\n  | boolean\n  | null\n  | JsonValue[]\n  | { [key: string]: JsonValue };\nfunction solve<T extends JsonValue>(value: T): T {\n  const seen = new WeakMap<object, JsonValue>();\n  function copy(input: JsonValue): JsonValue {\n    if (input === null || typeof input !== 'object')\n      return input;\n    const previous = seen.get(input);\n    if (previous !== undefined) return previous;\n    if (Array.isArray(input)) {\n      const result: JsonValue[] = [];\n      seen.set(input, result);\n      for (const item of input) result.push(copy(item));\n      return result;\n    }\n    const result: Record<string, JsonValue> = {};\n    seen.set(input, result);\n    for (const key of Object.keys(input)) {\n      Object.defineProperty(result, key, {\n        value: copy(input[key]),\n        enumerable: true,\n        writable: true,\n        configurable: true,\n      });\n    }\n    return result;\n  }\n  return copy(value) as T;\n}\n",
      steps: [
        'A WeakMap preserves already-cloned references and prevents recursion through cycles.',
        'JSON cloning only supports JSON values and loses native types.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n) visited values',
      space: 'O(n)',
      explanation:
        'A WeakMap preserves already-cloned references and prevents recursion through cycles. JSON cloning only supports JSON values and loses native types. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @typedef {string | number | boolean | null | JsonArray | JsonObject} JsonValue\n */\n/**\n * @typedef {Array<JsonValue>} JsonArray\n */\n/**\n * @typedef {{[key: string]: JsonValue}} JsonObject\n */\n/**\n * @template {JsonValue} T\n * @param {T} value\n * @returns {T}\n */\nfunction solve(value) {\n  const seen = new WeakMap();\n  /** @param {JsonValue} input\n   * @returns {JsonValue} */\n  function copy(input) {\n    if (input === null || typeof input !== 'object')\n      return input;\n    const previous = seen.get(input);\n    if (previous !== undefined) return previous;\n    if (Array.isArray(input)) {\n      /** @type {JsonValue[]} */\n      const result = [];\n      seen.set(input, result);\n      for (const item of input) result.push(copy(item));\n      return result;\n    }\n    /** @type {Record<string, JsonValue>} */\n    const result = {};\n    seen.set(input, result);\n    for (const key of Object.keys(input)) {\n      Object.defineProperty(result, key, {\n        value: copy(input[key]),\n        enumerable: true,\n        writable: true,\n        configurable: true,\n      });\n    }\n    return result;\n  }\n  return (\n    /** @type {T} */\n    (copy(value))\n  );\n}\n",
      stepsEs: [
        'Mantén un WeakMap que asocie cada objeto original con la copia que se está construyendo.',
        'Los valores primitivos se devuelven directamente; arrays y objetos necesitan contenedores nuevos.',
        'Registra el contenedor antes de copiar sus hijos: así puedes reutilizar referencias y resolver ciclos.',
        'Copia recursivamente cada propiedad. El contrato de este ejercicio es para valores compatibles con JSON.',
      ],
      explanationEs:
        'Mantén un WeakMap que asocie cada objeto original con la copia que se está construyendo. Copia recursivamente cada propiedad. El contrato de este ejercicio es para valores compatibles con JSON.',
      structures: [
        {
          name: 'WeakMap<object, JsonValue> · seen',
          purpose: 'Associates original objects with copies before visiting their children.',
          purposeEs: 'Asocia cada objeto original con su copia antes de visitar sus hijos.',
        },
        {
          name: 'Record / object properties',
          purpose: 'Stores values indexed by property names.',
          purposeEs: 'Guarda valores asociados a nombres de propiedades.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'A WeakMap preserves already-cloned references and prevents recursion through cycles. JSON cloning only supports JSON values and loses native types.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve<T extends JsonValue>(value: T): T',
    starterJavascript:
      "/**\n * @typedef {string | number | boolean | null | JsonArray | JsonObject} JsonValue\n */\n/**\n * @typedef {Array<JsonValue>} JsonArray\n */\n/**\n * @typedef {{[key: string]: JsonValue}} JsonObject\n */\n/**\n * @template {JsonValue} T\n * @param {T} value\n * @returns {T}\n */\nfunction solve(value) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'deep-equality',
    slug: 'deep-equality',
    title: 'Deep Equality',
    category: 'javascript',
    difficulty: 'Hard',
    minutes: 40,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Compare JSON-compatible values recursively. Object property order is irrelevant; array order is significant.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Compare primitive identity, then shape and corresponding values. JSON string equality is not reliable when object property order differs.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Compare primitive identity, then shape and corresponding values',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "type JsonValue =\n  | string\n  | number\n  | boolean\n  | null\n  | JsonValue[]\n  | { [key: string]: JsonValue };\nfunction solve(a: JsonValue, b: JsonValue): boolean {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'deep-equality-0',
        label: 'Example 1',
        args: [
          {
            a: 1,
            b: [2],
          },
          {
            b: [2],
            a: 1,
          },
        ],
        expected: true,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'deep-equality-1',
        label: 'Example 2',
        args: [
          [1, 2],
          [2, 1],
        ],
        expected: false,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'deep-equality-2',
        label: 'Edge case 1',
        args: [null, null],
        expected: true,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'deep-equality-3',
        label: 'Edge case 2',
        args: [
          {
            x: null,
          },
          {},
        ],
        expected: false,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'deep-equality-4',
        label: 'Edge case 3',
        args: [1, '1'],
        expected: false,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: "type JsonValue =\n  | string\n  | number\n  | boolean\n  | null\n  | JsonValue[]\n  | { [key: string]: JsonValue };\nfunction solve(a: JsonValue, b: JsonValue): boolean {\n  if (Object.is(a, b)) return true;\n  if (\n    a === null ||\n    b === null ||\n    typeof a !== 'object' ||\n    typeof b !== 'object'\n  )\n    return false;\n  if (Array.isArray(a) || Array.isArray(b)) {\n    return (\n      Array.isArray(a) &&\n      Array.isArray(b) &&\n      a.length === b.length &&\n      a.every((value, index) => solve(value, b[index]))\n    );\n  }\n  const keys = Object.keys(a);\n  return (\n    keys.length === Object.keys(b).length &&\n    keys.every(\n      (key) => Object.hasOwn(b, key) && solve(a[key], b[key]),\n    )\n  );\n}\n",
      steps: [
        'Compare primitive identity, then shape and corresponding values.',
        'JSON string equality is not reliable when object property order differs.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n) compared values',
      space: 'O(depth + keys)',
      explanation:
        'Compare primitive identity, then shape and corresponding values. JSON string equality is not reliable when object property order differs. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @typedef {string | number | boolean | null | JsonArray | JsonObject} JsonValue\n */\n/**\n * @typedef {Array<JsonValue>} JsonArray\n */\n/**\n * @typedef {{[key: string]: JsonValue}} JsonObject\n */\n/**\n * @param {JsonValue} a\n * @param {JsonValue} b\n * @returns {boolean}\n */\nfunction solve(a, b) {\n  if (Object.is(a, b)) return true;\n  if (\n    a === null ||\n    b === null ||\n    typeof a !== 'object' ||\n    typeof b !== 'object'\n  )\n    return false;\n  if (Array.isArray(a) || Array.isArray(b)) {\n    return (\n      Array.isArray(a) &&\n      Array.isArray(b) &&\n      a.length === b.length &&\n      a.every((value, index) => solve(value, b[index]))\n    );\n  }\n  const keys = Object.keys(a);\n  return (\n    keys.length === Object.keys(b).length &&\n    keys.every(\n      (key) => Object.hasOwn(b, key) && solve(a[key], b[key]),\n    )\n  );\n}\n",
      stepsEs: [
        'Comprueba Object.is para valores idénticos; después descarta tipos incompatibles y null.',
        'Para arrays compara longitud y cada elemento en su posición.',
        'Para objetos compara cantidad de claves y verifica que cada clave pertenezca al otro objeto.',
        'Compara los hijos recursivamente. El contrato usa estructuras JSON y no compara prototipos ni objetos especiales.',
      ],
      explanationEs:
        'Comprueba Object.is para valores idénticos; después descarta tipos incompatibles y null. Compara los hijos recursivamente. El contrato usa estructuras JSON y no compara prototipos ni objetos especiales.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: "type JsonValue =\n  | string\n  | number\n  | boolean\n  | null\n  | JsonValue[]\n  | { [key: string]: JsonValue };\nfunction solve(a: JsonValue, b: JsonValue): boolean {\n  if (Object.is(a, b)) return true;\n  if (\n    a === null ||\n    b === null ||\n    typeof a !== 'object' ||\n    typeof b !== 'object'\n  )\n    return false;\n  if (Array.isArray(a) || Array.isArray(b)) {\n    return (\n      Array.isArray(a) &&\n      Array.isArray(b) &&\n      a.length === b.length &&\n      a.every((value, index) => solve(value, b[index]))\n    );\n  }\n  const keys = Object.keys(a);\n  return (\n    keys.length === Object.keys(b).length &&\n    keys.every(\n      (key) => Object.hasOwn(b, key) && solve(a[key], b[key]),\n    )\n  );\n}\n",
      steps: [
        'Compare primitive identity, then shape and corresponding values.',
        'JSON string equality is not reliable when object property order differs.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n) compared values',
      space: 'O(depth + keys)',
      explanation:
        'Compare primitive identity, then shape and corresponding values. JSON string equality is not reliable when object property order differs. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @typedef {string | number | boolean | null | JsonArray | JsonObject} JsonValue\n */\n/**\n * @typedef {Array<JsonValue>} JsonArray\n */\n/**\n * @typedef {{[key: string]: JsonValue}} JsonObject\n */\n/**\n * @param {JsonValue} a\n * @param {JsonValue} b\n * @returns {boolean}\n */\nfunction solve(a, b) {\n  if (Object.is(a, b)) return true;\n  if (\n    a === null ||\n    b === null ||\n    typeof a !== 'object' ||\n    typeof b !== 'object'\n  )\n    return false;\n  if (Array.isArray(a) || Array.isArray(b)) {\n    return (\n      Array.isArray(a) &&\n      Array.isArray(b) &&\n      a.length === b.length &&\n      a.every((value, index) => solve(value, b[index]))\n    );\n  }\n  const keys = Object.keys(a);\n  return (\n    keys.length === Object.keys(b).length &&\n    keys.every(\n      (key) => Object.hasOwn(b, key) && solve(a[key], b[key]),\n    )\n  );\n}\n",
      stepsEs: [
        'Comprueba Object.is para valores idénticos; después descarta tipos incompatibles y null.',
        'Para arrays compara longitud y cada elemento en su posición.',
        'Para objetos compara cantidad de claves y verifica que cada clave pertenezca al otro objeto.',
        'Compara los hijos recursivamente. El contrato usa estructuras JSON y no compara prototipos ni objetos especiales.',
      ],
      explanationEs:
        'Comprueba Object.is para valores idénticos; después descarta tipos incompatibles y null. Compara los hijos recursivamente. El contrato usa estructuras JSON y no compara prototipos ni objetos especiales.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Compare primitive identity, then shape and corresponding values. JSON string equality is not reliable when object property order differs.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(a, b) {\n}\n',
    signature: 'function solve(a: JsonValue, b: JsonValue): boolean',
    starterJavascript:
      "/**\n * @typedef {string | number | boolean | null | JsonArray | JsonObject} JsonValue\n */\n/**\n * @typedef {Array<JsonValue>} JsonArray\n */\n/**\n * @typedef {{[key: string]: JsonValue}} JsonObject\n */\n/**\n * @param {JsonValue} a\n * @param {JsonValue} b\n * @returns {boolean}\n */\nfunction solve(a, b) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-debounce',
    slug: 'implement-debounce',
    title: 'Implement Debounce',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return a trailing-only debounced function preserving arguments and this. After wait milliseconds without another call, invoke the latest call.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Clear the previous timer and schedule the latest arguments. The runner advances a deterministic virtual clock and verifies actual callback invocations.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Clear the previous timer and schedule the latest arguments. The runner advances a deterministic virtual clock and verifies actual callback invocations.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "function solve<Args extends unknown[], Context>(\n  fn: (this: Context, ...args: Args) => void,\n  wait: number,\n): (this: Context, ...args: Args) => void {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-debounce-0',
        label: 'Example 1',
        args: [
          [
            [0, 'A'],
            [10, 'B'],
            [70, 'C'],
          ],
          30,
        ],
        expected: [
          {
            at: 40,
            value: 'B',
          },
          {
            at: 100,
            value: 'C',
          },
        ],
        hidden: false,
        kind: 'debounce',
      },
      {
        id: 'implement-debounce-1',
        label: 'Example 2',
        args: [[[0, 'A']], 10],
        expected: [
          {
            at: 10,
            value: 'A',
          },
        ],
        hidden: false,
        kind: 'debounce',
      },
      {
        id: 'implement-debounce-2',
        label: 'Edge case 1',
        args: [[], 20],
        expected: [],
        hidden: true,
        kind: 'debounce',
      },
      {
        id: 'implement-debounce-3',
        label: 'Edge case 2',
        args: [
          [
            [0, 1],
            [5, 2],
            [10, 3],
          ],
          10,
        ],
        expected: [
          {
            at: 20,
            value: 3,
          },
        ],
        hidden: true,
        kind: 'debounce',
      },
    ],
    basic: {
      code: 'function solve<Args extends unknown[], Context>(\n  fn: (this: Context, ...args: Args) => void,\n  wait: number,\n): (this: Context, ...args: Args) => void {\n  let timer: ReturnType<typeof setTimeout> | undefined;\n  return function (this: Context, ...args: Args): void {\n    clearTimeout(timer);\n    const context = this;\n    timer = setTimeout(() => fn.apply(context, args), wait);\n  };\n}\n',
      steps: [
        'Clear the previous timer and schedule the latest arguments.',
        'The runner advances a deterministic virtual clock and verifies actual callback invocations.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(1) scheduling per call',
      space: 'O(k) latest arguments',
      explanation:
        'Clear the previous timer and schedule the latest arguments. The runner advances a deterministic virtual clock and verifies actual callback invocations. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {unknown[]} Args\n * @template Context\n * @param {(this: Context, ...args: Args) => void} fn\n * @param {number} wait\n * @returns {(this: Context, ...args: Args) => void}\n */\nfunction solve(fn, wait) {\n  /** @type {ReturnType<typeof setTimeout> | undefined} */\n  let timer;\n  return (\n    /** @this {Context}\n     * @param {Args} args\n     * @returns {void} */\n    function (...args) {\n      clearTimeout(timer);\n      const context = this;\n      timer = setTimeout(() => fn.apply(context, args), wait);\n    }\n  );\n}\n',
      stepsEs: [
        'Conserva un único identificador de timer en el closure.',
        'Cada llamada cancela el timer anterior con clearTimeout.',
        'Captura los argumentos y el this de la llamada más reciente.',
        'Programa fn para después de wait: solo se ejecuta cuando hay un intervalo completo sin nuevas llamadas.',
      ],
      explanationEs:
        'Conserva un único identificador de timer en el closure. Programa fn para después de wait: solo se ejecuta cuando hay un intervalo completo sin nuevas llamadas.',
      structures: [
        {
          name: 'Timer + closure',
          purpose: 'Schedules later work while retaining state between calls.',
          purposeEs: 'Programa trabajo posterior y conserva estado entre llamadas.',
        },
      ],
    },
    optimized: {
      code: 'function solve<Args extends unknown[], Context>(\n  fn: (this: Context, ...args: Args) => void,\n  wait: number,\n): (this: Context, ...args: Args) => void {\n  let timer: ReturnType<typeof setTimeout> | undefined;\n  return function (this: Context, ...args: Args): void {\n    clearTimeout(timer);\n    const context = this;\n    timer = setTimeout(() => fn.apply(context, args), wait);\n  };\n}\n',
      steps: [
        'Clear the previous timer and schedule the latest arguments.',
        'The runner advances a deterministic virtual clock and verifies actual callback invocations.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(1) scheduling per call',
      space: 'O(k) latest arguments',
      explanation:
        'Clear the previous timer and schedule the latest arguments. The runner advances a deterministic virtual clock and verifies actual callback invocations. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {unknown[]} Args\n * @template Context\n * @param {(this: Context, ...args: Args) => void} fn\n * @param {number} wait\n * @returns {(this: Context, ...args: Args) => void}\n */\nfunction solve(fn, wait) {\n  /** @type {ReturnType<typeof setTimeout> | undefined} */\n  let timer;\n  return (\n    /** @this {Context}\n     * @param {Args} args\n     * @returns {void} */\n    function (...args) {\n      clearTimeout(timer);\n      const context = this;\n      timer = setTimeout(() => fn.apply(context, args), wait);\n    }\n  );\n}\n',
      stepsEs: [
        'Conserva un único identificador de timer en el closure.',
        'Cada llamada cancela el timer anterior con clearTimeout.',
        'Captura los argumentos y el this de la llamada más reciente.',
        'Programa fn para después de wait: solo se ejecuta cuando hay un intervalo completo sin nuevas llamadas.',
      ],
      explanationEs:
        'Conserva un único identificador de timer en el closure. Programa fn para después de wait: solo se ejecuta cuando hay un intervalo completo sin nuevas llamadas.',
      structures: [
        {
          name: 'Timer + closure',
          purpose: 'Schedules later work while retaining state between calls.',
          purposeEs: 'Programa trabajo posterior y conserva estado entre llamadas.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Clear the previous timer and schedule the latest arguments. The runner advances a deterministic virtual clock and verifies actual callback invocations.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(fn, wait) {\n}\n',
    signature:
      'function solve<Args extends unknown[], Context>(fn: (this: Context, ...args: Args) => void, wait: number): (this: Context, ...args: Args) => void',
    starterJavascript:
      "/**\n * @template {unknown[]} Args\n * @template Context\n * @param {(this: Context, ...args: Args) => void} fn\n * @param {number} wait\n * @returns {(this: Context, ...args: Args) => void}\n */\nfunction solve(fn, wait) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-throttle',
    slug: 'implement-throttle',
    title: 'Implement Throttle',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return a leading-only throttled function. Execute the first call immediately; ignore calls until wait milliseconds have elapsed.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Track the last execution time, not the last attempted call. This contract is leading-only; a trailing update would be a different behavior.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Track the last execution time, not the last attempted call. This contract is leading-only; a trailing update would be a different behavior.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "function solve<Args extends unknown[], Context>(\n  fn: (this: Context, ...args: Args) => void,\n  wait: number,\n): (this: Context, ...args: Args) => void {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-throttle-0',
        label: 'Example 1',
        args: [
          [
            [0, 'A'],
            [10, 'B'],
            [70, 'C'],
          ],
          30,
        ],
        expected: [
          {
            at: 0,
            value: 'A',
          },
          {
            at: 70,
            value: 'C',
          },
        ],
        hidden: false,
        kind: 'throttle',
      },
      {
        id: 'implement-throttle-1',
        label: 'Example 2',
        args: [
          [
            [0, 'A'],
            [30, 'B'],
          ],
          30,
        ],
        expected: [
          {
            at: 0,
            value: 'A',
          },
          {
            at: 30,
            value: 'B',
          },
        ],
        hidden: false,
        kind: 'throttle',
      },
      {
        id: 'implement-throttle-2',
        label: 'Edge case 1',
        args: [[], 20],
        expected: [],
        hidden: true,
        kind: 'throttle',
      },
      {
        id: 'implement-throttle-3',
        label: 'Edge case 2',
        args: [
          [
            [0, 1],
            [0, 2],
          ],
          10,
        ],
        expected: [
          {
            at: 0,
            value: 1,
          },
        ],
        hidden: true,
        kind: 'throttle',
      },
    ],
    basic: {
      code: 'function solve<Args extends unknown[], Context>(\n  fn: (this: Context, ...args: Args) => void,\n  wait: number,\n): (this: Context, ...args: Args) => void {\n  let last = -Infinity;\n  return function (this: Context, ...args: Args): void {\n    const now = Date.now();\n    if (now - last >= wait) {\n      last = now;\n      fn.apply(this, args);\n    }\n  };\n}\n',
      steps: [
        'Track the last execution time, not the last attempted call.',
        'This contract is leading-only; a trailing update would be a different behavior.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(1) per call, excluding callback',
      space: 'O(k) current arguments',
      explanation:
        'Track the last execution time, not the last attempted call. This contract is leading-only; a trailing update would be a different behavior. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {unknown[]} Args\n * @template Context\n * @param {(this: Context, ...args: Args) => void} fn\n * @param {number} wait\n * @returns {(this: Context, ...args: Args) => void}\n */\nfunction solve(fn, wait) {\n  let last = -Infinity;\n  return (\n    /** @this {Context}\n     * @param {Args} args\n     * @returns {void} */\n    function (...args) {\n      const now = Date.now();\n      if (now - last >= wait) {\n        last = now;\n        fn.apply(this, args);\n      }\n    }\n  );\n}\n',
      stepsEs: [
        'Conserva last, el instante de la última ejecución, en un closure.',
        'Lee Date.now en cada llamada.',
        'Ejecuta fn solo si transcurrió wait desde la ejecución anterior y actualiza last.',
        'Esta variante ejecuta en el borde inicial y no programa una ejecución final.',
      ],
      explanationEs:
        'Conserva last, el instante de la última ejecución, en un closure. Esta variante ejecuta en el borde inicial y no programa una ejecución final.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve<Args extends unknown[], Context>(\n  fn: (this: Context, ...args: Args) => void,\n  wait: number,\n): (this: Context, ...args: Args) => void {\n  let last = -Infinity;\n  return function (this: Context, ...args: Args): void {\n    const now = Date.now();\n    if (now - last >= wait) {\n      last = now;\n      fn.apply(this, args);\n    }\n  };\n}\n',
      steps: [
        'Track the last execution time, not the last attempted call.',
        'This contract is leading-only; a trailing update would be a different behavior.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(1) per call, excluding callback',
      space: 'O(k) current arguments',
      explanation:
        'Track the last execution time, not the last attempted call. This contract is leading-only; a trailing update would be a different behavior. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {unknown[]} Args\n * @template Context\n * @param {(this: Context, ...args: Args) => void} fn\n * @param {number} wait\n * @returns {(this: Context, ...args: Args) => void}\n */\nfunction solve(fn, wait) {\n  let last = -Infinity;\n  return (\n    /** @this {Context}\n     * @param {Args} args\n     * @returns {void} */\n    function (...args) {\n      const now = Date.now();\n      if (now - last >= wait) {\n        last = now;\n        fn.apply(this, args);\n      }\n    }\n  );\n}\n',
      stepsEs: [
        'Conserva last, el instante de la última ejecución, en un closure.',
        'Lee Date.now en cada llamada.',
        'Ejecuta fn solo si transcurrió wait desde la ejecución anterior y actualiza last.',
        'Esta variante ejecuta en el borde inicial y no programa una ejecución final.',
      ],
      explanationEs:
        'Conserva last, el instante de la última ejecución, en un closure. Esta variante ejecuta en el borde inicial y no programa una ejecución final.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Track the last execution time, not the last attempted call. This contract is leading-only; a trailing update would be a different behavior.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(fn, wait) {\n}\n',
    signature:
      'function solve<Args extends unknown[], Context>(fn: (this: Context, ...args: Args) => void, wait: number): (this: Context, ...args: Args) => void',
    starterJavascript:
      "/**\n * @template {unknown[]} Args\n * @template Context\n * @param {(this: Context, ...args: Args) => void} fn\n * @param {number} wait\n * @returns {(this: Context, ...args: Args) => void}\n */\nfunction solve(fn, wait) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-promise-all',
    slug: 'implement-promise-all',
    title: 'Implement Promise.all',
    category: 'javascript',
    difficulty: 'Hard',
    minutes: 40,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Implement a Promise.all-style function. Preserve input order, assimilate promises and values, and reject on the first rejection.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Store results by input index and decrement a completion counter. Rejection is fail-fast but does not cancel other producers.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Store results by input index and decrement a completion counter. Rejection is fail-fast but does not cancel other producers.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "function solve<T>(\n  inputs: (T | PromiseLike<T>)[],\n): Promise<Awaited<T>[]> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-promise-all-0',
        label: 'Example 1',
        args: [
          [
            {
              value: 1,
              delay: 20,
            },
            {
              value: 2,
              delay: 1,
            },
          ],
        ],
        expected: [1, 2],
        hidden: false,
        kind: 'promise-all',
      },
      {
        id: 'implement-promise-all-1',
        label: 'Example 2',
        args: [[]],
        expected: [],
        hidden: false,
        kind: 'promise-all',
      },
      {
        id: 'implement-promise-all-2',
        label: 'Edge case 1',
        args: [
          [
            {
              value: 0,
            },
            {
              value: false,
            },
          ],
        ],
        expected: [0, false],
        hidden: true,
        kind: 'promise-all',
      },
      {
        id: 'implement-promise-all-3',
        label: 'Edge case 2',
        args: [
          [
            {
              reject: 'nope',
              delay: 0,
            },
            {
              value: 2,
              delay: 2,
            },
          ],
        ],
        expected: null,
        hidden: true,
        kind: 'promise-all',
        expectedError: 'nope',
      },
    ],
    basic: {
      code: 'function solve<T>(\n  promises: (T | PromiseLike<T>)[],\n): Promise<Awaited<T>[]> {\n  return Promise.all(promises);\n}\n',
      steps: [
        'Store results by input index and decrement a completion counter.',
        'Rejection is fail-fast but does not cancel other producers.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n) bookkeeping; waits for inputs',
      space: 'O(n)',
      explanation:
        'Store results by input index and decrement a completion counter. Rejection is fail-fast but does not cancel other producers. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {(T | PromiseLike<T>)[]} promises\n * @returns {Promise<Awaited<T>[]>}\n */\nfunction solve(promises) {\n  return Promise.all(promises);\n}\n',
      stepsEs: [
        'Reserva resultados en el orden de entrada y cuenta cuántas promesas faltan.',
        'Promise.resolve normaliza valores y promesas.',
        'Cada resolución escribe en su índice original; el orden de finalización no cambia la salida.',
        'Resuelve cuando el contador llega a cero; rechaza ante el primer rechazo observado y resuelve [] para entrada vacía.',
      ],
      explanationEs:
        'Reserva resultados en el orden de entrada y cuenta cuántas promesas faltan. Resuelve cuando el contador llega a cero; rechaza ante el primer rechazo observado y resuelve [] para entrada vacía.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T>(\n  inputs: (T | PromiseLike<T>)[],\n): Promise<Awaited<T>[]> {\n  return new Promise<Awaited<T>[]>((resolve, reject) => {\n    const list = Array.from(inputs),\n      results: Awaited<T>[] = new Array(list.length);\n    let remaining = list.length;\n    if (!remaining) {\n      resolve([]);\n      return;\n    }\n    list.forEach((input, i) =>\n      Promise.resolve(input).then((value) => {\n        results[i] = value;\n        if (--remaining === 0) resolve(results);\n      }, reject),\n    );\n  });\n}\n',
      steps: [
        'Store results by input index and decrement a completion counter.',
        'Rejection is fail-fast but does not cancel other producers.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n) bookkeeping; waits for inputs',
      space: 'O(n)',
      explanation:
        'Store results by input index and decrement a completion counter. Rejection is fail-fast but does not cancel other producers. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {(T | PromiseLike<T>)[]} inputs\n * @returns {Promise<Awaited<T>[]>}\n */\nfunction solve(inputs) {\n  return new Promise((resolve, reject) => {\n    const list = Array.from(inputs),\n      results = new Array(list.length);\n    let remaining = list.length;\n    if (!remaining) {\n      resolve([]);\n      return;\n    }\n    list.forEach((input, i) =>\n      Promise.resolve(input).then((value) => {\n        results[i] = value;\n        if (--remaining === 0) resolve(results);\n      }, reject),\n    );\n  });\n}\n',
      stepsEs: [
        'Reserva resultados en el orden de entrada y cuenta cuántas promesas faltan.',
        'Promise.resolve normaliza valores y promesas.',
        'Cada resolución escribe en su índice original; el orden de finalización no cambia la salida.',
        'Resuelve cuando el contador llega a cero; rechaza ante el primer rechazo observado y resuelve [] para entrada vacía.',
      ],
      explanationEs:
        'Reserva resultados en el orden de entrada y cuenta cuántas promesas faltan. Resuelve cuando el contador llega a cero; rechaza ante el primer rechazo observado y resuelve [] para entrada vacía.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
        {
          name: 'Array.from',
          purpose: 'Creates an array from an iterable or string code points.',
          purposeEs:
            'Crea un array a partir de un iterable o de los puntos de código de un string.',
        },
        {
          name: 'forEach',
          purpose: 'Array.forEach visits existing array indices.',
          purposeEs: 'Array.forEach visita los índices presentes del array.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Store results by input index and decrement a completion counter. Rejection is fail-fast but does not cancel other producers.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(promises) {\n}\n',
    signature: 'function solve<T>(inputs: (T | PromiseLike<T>)[]): Promise<Awaited<T>[]>',
    starterJavascript:
      "/**\n * @template T\n * @param {(T | PromiseLike<T>)[]} inputs\n * @returns {Promise<Awaited<T>[]>}\n */\nfunction solve(inputs) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-memoization',
    slug: 'implement-memoization',
    title: 'Implement Memoization',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return a memoized wrapper for a pure function with JSON-serializable arguments. Cache falsy results as well.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Use cache.has rather than truthiness of cache.get. A production cache may need a size limit and a key strategy for non-JSON arguments.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Use cache.has rather than truthiness of cache.get. A production cache may need a size limit and a key strategy for non-JSON arguments.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "function solve<Args extends unknown[], Result, Context>(\n  fn: (this: Context, ...args: Args) => Result,\n): (this: Context, ...args: Args) => Result {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-memoization-0',
        label: 'Example 1',
        args: [[[2], [2], [3]], 'double'],
        expected: {
          values: [4, 4, 6],
          calls: 2,
        },
        hidden: false,
        kind: 'memoize',
      },
      {
        id: 'implement-memoization-1',
        label: 'Example 2',
        args: [[[0], [0]], 'double'],
        expected: {
          values: [0, 0],
          calls: 1,
        },
        hidden: false,
        kind: 'memoize',
      },
      {
        id: 'implement-memoization-2',
        label: 'Edge case 1',
        args: [[], 'double'],
        expected: {
          values: [],
          calls: 0,
        },
        hidden: true,
        kind: 'memoize',
      },
      {
        id: 'implement-memoization-3',
        label: 'Edge case 2',
        args: [[[1], [2], [1]], 'double'],
        expected: {
          values: [2, 4, 2],
          calls: 2,
        },
        hidden: true,
        kind: 'memoize',
      },
    ],
    basic: {
      code: 'function solve<Args extends unknown[], Result, Context>(\n  fn: (this: Context, ...args: Args) => Result,\n): (this: Context, ...args: Args) => Result {\n  const cache = new Map<string, Result>();\n  return function (this: Context, ...args: Args): Result {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key)!;\n    const value = fn.apply(this, args);\n    cache.set(key, value);\n    return value;\n  };\n}\n',
      steps: [
        'Use cache.has rather than truthiness of cache.get.',
        'A production cache may need a size limit and a key strategy for non-JSON arguments.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(k) argument serialization; function cost on misses',
      space: 'O(c) cached entries, including keys/results',
      explanation:
        'Use cache.has rather than truthiness of cache.get. A production cache may need a size limit and a key strategy for non-JSON arguments. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {unknown[]} Args\n * @template Result\n * @template Context\n * @param {(this: Context, ...args: Args) => Result} fn\n * @returns {(this: Context, ...args: Args) => Result}\n */\nfunction solve(fn) {\n  const cache = new Map();\n  return (\n    /** @this {Context}\n     * @param {Args} args\n     * @returns {Result} */\n    function (...args) {\n      const key = JSON.stringify(args);\n      if (cache.has(key)) return cache.get(key);\n      const value = fn.apply(this, args);\n      cache.set(key, value);\n      return value;\n    }\n  );\n}\n',
      stepsEs: [
        'Crea un Map que relacione una clave serializada de argumentos con el resultado.',
        'JSON.stringify crea la clave de cada llamada.',
        'Si la clave existe, devuelve el resultado guardado sin invocar fn.',
        'Si no existe, ejecuta fn con el mismo this y guarda el resultado. Este esquema requiere argumentos serializables y tiene límites de colisiones e invalidación.',
      ],
      explanationEs:
        'Crea un Map que relacione una clave serializada de argumentos con el resultado. Si no existe, ejecuta fn con el mismo this y guarda el resultado. Este esquema requiere argumentos serializables y tiene límites de colisiones e invalidación.',
      structures: [
        {
          name: 'Map<string, Result> · cache',
          purpose: 'Stores results indexed by serialized arguments.',
          purposeEs: 'Guarda resultados usando los argumentos serializados como clave.',
        },
        {
          name: 'JSON.stringify',
          purpose: 'Serializes JSON-compatible data into a string.',
          purposeEs: 'Serializa datos compatibles con JSON en un string.',
        },
      ],
    },
    optimized: {
      code: 'function solve<Args extends unknown[], Result, Context>(\n  fn: (this: Context, ...args: Args) => Result,\n): (this: Context, ...args: Args) => Result {\n  const cache = new Map<string, Result>();\n  return function (this: Context, ...args: Args): Result {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key)!;\n    const value = fn.apply(this, args);\n    cache.set(key, value);\n    return value;\n  };\n}\n',
      steps: [
        'Use cache.has rather than truthiness of cache.get.',
        'A production cache may need a size limit and a key strategy for non-JSON arguments.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(k) argument serialization; function cost on misses',
      space: 'O(c) cached entries, including keys/results',
      explanation:
        'Use cache.has rather than truthiness of cache.get. A production cache may need a size limit and a key strategy for non-JSON arguments. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {unknown[]} Args\n * @template Result\n * @template Context\n * @param {(this: Context, ...args: Args) => Result} fn\n * @returns {(this: Context, ...args: Args) => Result}\n */\nfunction solve(fn) {\n  const cache = new Map();\n  return (\n    /** @this {Context}\n     * @param {Args} args\n     * @returns {Result} */\n    function (...args) {\n      const key = JSON.stringify(args);\n      if (cache.has(key)) return cache.get(key);\n      const value = fn.apply(this, args);\n      cache.set(key, value);\n      return value;\n    }\n  );\n}\n',
      stepsEs: [
        'Crea un Map que relacione una clave serializada de argumentos con el resultado.',
        'JSON.stringify crea la clave de cada llamada.',
        'Si la clave existe, devuelve el resultado guardado sin invocar fn.',
        'Si no existe, ejecuta fn con el mismo this y guarda el resultado. Este esquema requiere argumentos serializables y tiene límites de colisiones e invalidación.',
      ],
      explanationEs:
        'Crea un Map que relacione una clave serializada de argumentos con el resultado. Si no existe, ejecuta fn con el mismo this y guarda el resultado. Este esquema requiere argumentos serializables y tiene límites de colisiones e invalidación.',
      structures: [
        {
          name: 'Map<string, Result> · cache',
          purpose: 'Stores results indexed by serialized arguments.',
          purposeEs: 'Guarda resultados usando los argumentos serializados como clave.',
        },
        {
          name: 'JSON.stringify',
          purpose: 'Serializes JSON-compatible data into a string.',
          purposeEs: 'Serializa datos compatibles con JSON en un string.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Use cache.has rather than truthiness of cache.get. A production cache may need a size limit and a key strategy for non-JSON arguments.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(fn) {\n}\n',
    signature:
      'function solve<Args extends unknown[], Result, Context>(fn: (this: Context, ...args: Args) => Result): (this: Context, ...args: Args) => Result',
    starterJavascript:
      "/**\n * @template {unknown[]} Args\n * @template Result\n * @template Context\n * @param {(this: Context, ...args: Args) => Result} fn\n * @returns {(this: Context, ...args: Args) => Result}\n */\nfunction solve(fn) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-curry',
    slug: 'implement-curry',
    title: 'Implement Curry',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Curry a pure function with fixed arity. Accept arguments in groups until at least fn.length arguments are available.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Accumulate arguments until the required arity is reached. Rest-parameter functions have length zero and require a different contract.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Accumulate arguments until the required arity is reached. Rest-parameter functions have length zero and require a different contract.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "type CurriedNumbers = (\n  ...args: number[]\n) => number | CurriedNumbers;\nfunction solve(\n  fn: (...args: number[]) => number,\n): CurriedNumbers {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-curry-0',
        label: 'Example 1',
        args: [[[1], [2], [3]]],
        expected: 6,
        hidden: false,
        kind: 'curry',
      },
      {
        id: 'implement-curry-1',
        label: 'Example 2',
        args: [[[1, 2], [3]]],
        expected: 6,
        hidden: false,
        kind: 'curry',
      },
      {
        id: 'implement-curry-2',
        label: 'Edge case 1',
        args: [[[1, 2, 3]]],
        expected: 6,
        hidden: true,
        kind: 'curry',
      },
      {
        id: 'implement-curry-3',
        label: 'Edge case 2',
        args: [[[0], [0, 0]]],
        expected: 0,
        hidden: true,
        kind: 'curry',
      },
    ],
    basic: {
      code: 'type CurriedNumbers = (\n  ...args: number[]\n) => number | CurriedNumbers;\nfunction solve(\n  fn: (...args: number[]) => number,\n): CurriedNumbers {\n  function collect(args: number[]): CurriedNumbers {\n    return (...next: number[]): number | CurriedNumbers => {\n      const all = [...args, ...next];\n      return all.length >= fn.length\n        ? fn(...all)\n        : collect(all);\n    };\n  }\n  return collect([]);\n}\n',
      steps: [
        'Accumulate arguments until the required arity is reached.',
        'Rest-parameter functions have length zero and require a different contract.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(k) accumulated arguments per call',
      space: 'O(k) captured arguments',
      explanation:
        'Accumulate arguments until the required arity is reached. Rest-parameter functions have length zero and require a different contract. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {( ...args: number[] ) => number | CurriedNumbers} CurriedNumbers\n */\n/**\n * @param {(...args: number[]) => number} fn\n * @returns {CurriedNumbers}\n */\nfunction solve(fn) {\n  /** @param {number[]} args\n   * @returns {CurriedNumbers} */\n  function collect(args) {\n    return (\n      /** @param {number[]} next\n       * @returns {number | CurriedNumbers} */\n      (...next) => {\n        const all = [...args, ...next];\n        return all.length >= fn.length\n          ? fn(...all)\n          : collect(all);\n      }\n    );\n  }\n  return collect([]);\n}\n',
      stepsEs: [
        'Un closure conserva los argumentos acumulados, sin modificar el array de llamadas anteriores.',
        'Cada nueva función combina los argumentos previos con los siguientes.',
        'Si la cantidad alcanza fn.length, ejecuta fn; de lo contrario devuelve otra función que espera más argumentos.',
        'Este contrato utiliza parámetros numéricos de aridad fija; parámetros rest y defaults necesitan una política de aridad explícita.',
      ],
      explanationEs:
        'Un closure conserva los argumentos acumulados, sin modificar el array de llamadas anteriores. Este contrato utiliza parámetros numéricos de aridad fija; parámetros rest y defaults necesitan una política de aridad explícita.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'type CurriedNumbers = (\n  ...args: number[]\n) => number | CurriedNumbers;\nfunction solve(\n  fn: (...args: number[]) => number,\n): CurriedNumbers {\n  function collect(args: number[]): CurriedNumbers {\n    return (...next: number[]): number | CurriedNumbers => {\n      const all = [...args, ...next];\n      return all.length >= fn.length\n        ? fn(...all)\n        : collect(all);\n    };\n  }\n  return collect([]);\n}\n',
      steps: [
        'Accumulate arguments until the required arity is reached.',
        'Rest-parameter functions have length zero and require a different contract.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(k) accumulated arguments per call',
      space: 'O(k) captured arguments',
      explanation:
        'Accumulate arguments until the required arity is reached. Rest-parameter functions have length zero and require a different contract. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {( ...args: number[] ) => number | CurriedNumbers} CurriedNumbers\n */\n/**\n * @param {(...args: number[]) => number} fn\n * @returns {CurriedNumbers}\n */\nfunction solve(fn) {\n  /** @param {number[]} args\n   * @returns {CurriedNumbers} */\n  function collect(args) {\n    return (\n      /** @param {number[]} next\n       * @returns {number | CurriedNumbers} */\n      (...next) => {\n        const all = [...args, ...next];\n        return all.length >= fn.length\n          ? fn(...all)\n          : collect(all);\n      }\n    );\n  }\n  return collect([]);\n}\n',
      stepsEs: [
        'Un closure conserva los argumentos acumulados, sin modificar el array de llamadas anteriores.',
        'Cada nueva función combina los argumentos previos con los siguientes.',
        'Si la cantidad alcanza fn.length, ejecuta fn; de lo contrario devuelve otra función que espera más argumentos.',
        'Este contrato utiliza parámetros numéricos de aridad fija; parámetros rest y defaults necesitan una política de aridad explícita.',
      ],
      explanationEs:
        'Un closure conserva los argumentos acumulados, sin modificar el array de llamadas anteriores. Este contrato utiliza parámetros numéricos de aridad fija; parámetros rest y defaults necesitan una política de aridad explícita.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Accumulate arguments until the required arity is reached. Rest-parameter functions have length zero and require a different contract.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(fn) {\n}\n',
    signature: 'function solve(fn: (...args: number[]) => number): CurriedNumbers',
    starterJavascript:
      "/**\n * @typedef {( ...args: number[] ) => number | CurriedNumbers} CurriedNumbers\n */\n/**\n * @param {(...args: number[]) => number} fn\n * @returns {CurriedNumbers}\n */\nfunction solve(fn) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'predict-event-loop-output',
    slug: 'predict-event-loop-output',
    title: 'Predict Event Loop Output',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return the log sequence produced by synchronous A/B logs, a resolved-Promise microtask and a zero-delay timer. Do not assume the timer runs immediately.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. The synchronous stack completes before microtasks drain. The timer is a later task; the basic prediction and the asynchronous reference agree.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'The synchronous stack completes before microtasks drain',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "async function solve(): Promise<string[]> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'predict-event-loop-output-0',
        label: 'Example 1',
        args: [],
        expected: ['A', 'B', 'micro', 'timer'],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'predict-event-loop-output-1',
        label: 'Example 2',
        args: [],
        expected: ['A', 'B', 'micro', 'timer'],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'predict-event-loop-output-2',
        label: 'Edge case 1',
        args: [],
        expected: ['A', 'B', 'micro', 'timer'],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: "async function solve(): Promise<string[]> {\n  return ['A', 'B', 'micro', 'timer'];\n}\n",
      steps: [
        'Return a fixed prediction for the displayed program: synchronous logs, then the Promise microtask, then the timer task.',
        'The other implementation runs that program.',
      ],
      time: 'O(1) fixed example',
      space: 'O(1) fixed logs',
      explanation:
        'Return a fixed prediction for the displayed program: synchronous logs, then the Promise microtask, then the timer task. The other implementation runs that program.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @returns {Promise<string[]>}\n */\nasync function solve() {\n  return ['A', 'B', 'micro', 'timer'];\n}\n",
      stepsEs: [
        'Devuelve la predicción fija A, B, micro, timer.',
        'A y B corresponden al código síncrono; la microtarea se procesa antes que el timer.',
        'La otra solución ejecuta el programa de ejemplo para observar esa misma secuencia.',
      ],
      explanationEs:
        'Devuelve la predicción fija A, B, micro, timer. La otra solución ejecuta el programa de ejemplo para observar esa misma secuencia.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
      ],
    },
    optimized: {
      code: "async function solve(): Promise<string[]> {\n  const logs: string[] = [];\n  logs.push('A');\n  setTimeout(() => logs.push('timer'), 0);\n  Promise.resolve().then(() => logs.push('micro'));\n  logs.push('B');\n  await new Promise<void>((resolve) => setTimeout(resolve, 1));\n  return logs;\n}\n",
      steps: [
        'The synchronous stack completes before microtasks drain.',
        'The timer is a later task; the basic prediction and the asynchronous reference agree.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(1) fixed example plus timer wait',
      space: 'O(1) fixed logs',
      explanation:
        'The synchronous stack completes before microtasks drain. The timer is a later task; the basic prediction and the asynchronous reference agree. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @returns {Promise<string[]>}\n */\nasync function solve() {\n  /** @type {string[]} */\n  const logs = [];\n  logs.push('A');\n  setTimeout(() => logs.push('timer'), 0);\n  Promise.resolve().then(() => logs.push('micro'));\n  logs.push('B');\n  await new Promise((resolve) => setTimeout(resolve, 1));\n  return logs;\n}\n",
      stepsEs: [
        'Guarda A de manera síncrona y registra un callback de setTimeout.',
        'Registra un callback de Promise.then en la cola de microtareas y guarda B todavía de forma síncrona.',
        'Al terminar el código síncrono se ejecuta la microtarea y después la tarea del timer.',
        'Espera a que termine el ejemplo y devuelve los logs: A, B, micro, timer. Se está trazando este programa específico.',
      ],
      explanationEs:
        'Guarda A de manera síncrona y registra un callback de setTimeout. Espera a que termine el ejemplo y devuelve los logs: A, B, micro, timer. Se está trazando este programa específico.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
        {
          name: 'Timer + closure',
          purpose: 'Schedules later work while retaining state between calls.',
          purposeEs: 'Programa trabajo posterior y conserva estado entre llamadas.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'The synchronous stack completes before microtasks drain. The timer is a later task; the basic prediction and the asynchronous reference agree.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve() {\n  // Predict and return the log sequence.\n}\n',
    signature: 'async function solve(): Promise<string[]>',
    starterJavascript:
      "/**\n * @returns {Promise<string[]>}\n */\nasync function solve() {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'retry-a-failed-api-request',
    slug: 'retry-a-failed-api-request',
    title: 'Retry a Failed API Request',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Call api() until it succeeds or maxAttempts is reached. Retry only rejected promises; propagate the last failure.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Await each attempt so retries are sequential. Real request retries need backoff, cancellation and an idempotency policy.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Await each attempt so retries are sequential. Real request retries need backoff, cancellation and an idempotency policy.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "async function solve<T>(\n  api: () => Promise<T>,\n  maxAttempts: number,\n): Promise<T> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'retry-a-failed-api-request-0',
        label: 'Example 1',
        args: [
          {
            failures: 2,
            value: 'ok',
          },
          3,
        ],
        expected: {
          value: 'ok',
          calls: 3,
        },
        hidden: false,
        kind: 'retry',
      },
      {
        id: 'retry-a-failed-api-request-1',
        label: 'Example 2',
        args: [
          {
            failures: 0,
            value: 0,
          },
          2,
        ],
        expected: {
          value: 0,
          calls: 1,
        },
        hidden: false,
        kind: 'retry',
      },
      {
        id: 'retry-a-failed-api-request-2',
        label: 'Edge case 1',
        args: [
          {
            failures: 5,
            value: 'ok',
          },
          2,
        ],
        expected: null,
        hidden: true,
        kind: 'retry',
        expectedError: 'request failed',
      },
      {
        id: 'retry-a-failed-api-request-3',
        label: 'Edge case 2',
        args: [
          {
            failures: 1,
            value: 'done',
          },
          2,
        ],
        expected: {
          value: 'done',
          calls: 2,
        },
        hidden: true,
        kind: 'retry',
      },
    ],
    basic: {
      code: 'async function solve<T>(\n  api: () => Promise<T>,\n  maxAttempts: number,\n): Promise<T> {\n  let error;\n  for (let i = 0; i < maxAttempts; i++) {\n    try {\n      return await api();\n    } catch (e) {\n      error = e;\n    }\n  }\n  throw error;\n}\n',
      steps: [
        'Await each attempt so retries are sequential.',
        'Real request retries need backoff, cancellation and an idempotency policy.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'Up to maxAttempts × API latency',
      space: 'O(1) bookkeeping',
      explanation:
        'Await each attempt so retries are sequential. Real request retries need backoff, cancellation and an idempotency policy. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {() => Promise<T>} api\n * @param {number} maxAttempts\n * @returns {Promise<T>}\n */\nasync function solve(api, maxAttempts) {\n  let error;\n  for (let i = 0; i < maxAttempts; i++) {\n    try {\n      return await api();\n    } catch (e) {\n      error = e;\n    }\n  }\n  throw error;\n}\n',
      stepsEs: [
        'Invoca api y espera su Promise en cada intento.',
        'Si resuelve, devuelve el valor inmediatamente.',
        'Si falla, conserva el error y continúa hasta maxAttempts.',
        'Al agotar los intentos, propaga el último error. En producción conviene agregar backoff, cancelación y una política de errores reintentables.',
      ],
      explanationEs:
        'Invoca api y espera su Promise en cada intento. Al agotar los intentos, propaga el último error. En producción conviene agregar backoff, cancelación y una política de errores reintentables.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
      ],
    },
    optimized: {
      code: 'async function solve<T>(\n  api: () => Promise<T>,\n  maxAttempts: number,\n): Promise<T> {\n  let error;\n  for (let i = 0; i < maxAttempts; i++) {\n    try {\n      return await api();\n    } catch (e) {\n      error = e;\n    }\n  }\n  throw error;\n}\n',
      steps: [
        'Await each attempt so retries are sequential.',
        'Real request retries need backoff, cancellation and an idempotency policy.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Up to maxAttempts × API latency',
      space: 'O(1) bookkeeping',
      explanation:
        'Await each attempt so retries are sequential. Real request retries need backoff, cancellation and an idempotency policy. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {() => Promise<T>} api\n * @param {number} maxAttempts\n * @returns {Promise<T>}\n */\nasync function solve(api, maxAttempts) {\n  let error;\n  for (let i = 0; i < maxAttempts; i++) {\n    try {\n      return await api();\n    } catch (e) {\n      error = e;\n    }\n  }\n  throw error;\n}\n',
      stepsEs: [
        'Invoca api y espera su Promise en cada intento.',
        'Si resuelve, devuelve el valor inmediatamente.',
        'Si falla, conserva el error y continúa hasta maxAttempts.',
        'Al agotar los intentos, propaga el último error. En producción conviene agregar backoff, cancelación y una política de errores reintentables.',
      ],
      explanationEs:
        'Invoca api y espera su Promise en cada intento. Al agotar los intentos, propaga el último error. En producción conviene agregar backoff, cancelación y una política de errores reintentables.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Await each attempt so retries are sequential. Real request retries need backoff, cancellation and an idempotency policy.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'async function solve(api, maxAttempts) {\n}\n',
    signature: 'async function solve<T>(api: () => Promise<T>, maxAttempts: number): Promise<T>',
    starterJavascript:
      "/**\n * @template T\n * @param {() => Promise<T>} api\n * @param {number} maxAttempts\n * @returns {Promise<T>}\n */\nasync function solve(api, maxAttempts) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-an-eventemitter',
    slug: 'implement-an-eventemitter',
    title: 'Implement an EventEmitter',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return an object with on(event,listener), off(event,listener) and emit(event,...args). on returns an unsubscribe function; dispatch uses a listener snapshot.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Use a Set per event and iterate a snapshot so mutation during dispatch has a defined policy. Unsubscription must remove the exact listener reference.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Use a Set per event and iterate a snapshot so mutation during dispatch has a defined policy. Unsubscription must remove the exact listener reference.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "type EventHandler = (...args: unknown[]) => void;\ninterface Emitter {\n  on(name: string, handler: EventHandler): () => void;\n  off(name: string, handler: EventHandler): void;\n  emit(name: string, ...args: unknown[]): void;\n}\nfunction solve(): Emitter {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-an-eventemitter-0',
        label: 'Example 1',
        args: [[1, 2]],
        expected: {
          values: [1, 2],
          afterUnsubscribe: false,
        },
        hidden: false,
        kind: 'emitter',
      },
      {
        id: 'implement-an-eventemitter-1',
        label: 'Example 2',
        args: [[]],
        expected: {
          values: [],
          afterUnsubscribe: false,
        },
        hidden: false,
        kind: 'emitter',
      },
      {
        id: 'implement-an-eventemitter-2',
        label: 'Edge case 1',
        args: [[0, 0, 3]],
        expected: {
          values: [0, 0, 3],
          afterUnsubscribe: false,
        },
        hidden: true,
        kind: 'emitter',
      },
      {
        id: 'implement-an-eventemitter-3',
        label: 'Edge case 2',
        args: [['a', 'b']],
        expected: {
          values: ['a', 'b'],
          afterUnsubscribe: false,
        },
        hidden: true,
        kind: 'emitter',
      },
    ],
    basic: {
      code: 'type EventHandler = (...args: unknown[]) => void;\ninterface Emitter {\n  on(name: string, handler: EventHandler): () => void;\n  off(name: string, handler: EventHandler): void;\n  emit(name: string, ...args: unknown[]): void;\n}\nfunction solve(): Emitter {\n  const events = new Map<string, Set<EventHandler>>();\n  return {\n    on(name: string, handler: EventHandler): () => void {\n      if (!events.has(name))\n        events.set(name, new Set<EventHandler>());\n      events.get(name)!.add(handler);\n      return () => {\n        events.get(name)?.delete(handler);\n      };\n    },\n    off(name: string, handler: EventHandler): void {\n      events.get(name)?.delete(handler);\n    },\n    emit(name: string, ...args: unknown[]): void {\n      for (const handler of [...(events.get(name) ?? [])])\n        handler(...args);\n    },\n  };\n}\n',
      steps: [
        'Use a Set per event and iterate a snapshot so mutation during dispatch has a defined policy.',
        'Unsubscription must remove the exact listener reference.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'Expected O(1) subscribe/remove; O(h) emit',
      space: 'O(h) registered handlers',
      explanation:
        'Use a Set per event and iterate a snapshot so mutation during dispatch has a defined policy. Unsubscription must remove the exact listener reference. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {(...args: unknown[]) => void} EventHandler\n */\n/**\n * @typedef {{ on(name: string, handler: EventHandler): () => void; off(name: string, handler: EventHandler): void; emit(name: string, ...args: unknown[]): void }} Emitter\n */\n/**\n * @returns {Emitter}\n */\nfunction solve() {\n  const events = new Map();\n  return {\n    /** @param {string} name\n     * @param {EventHandler} handler\n     * @returns {() => void} */\n    on(name, handler) {\n      if (!events.has(name)) events.set(name, new Set());\n      events.get(name).add(handler);\n      return () => {\n        events.get(name)?.delete(handler);\n      };\n    },\n    /** @param {string} name\n     * @param {EventHandler} handler\n     * @returns {void} */\n    off(name, handler) {\n      events.get(name)?.delete(handler);\n    },\n    /** @param {string} name\n     * @param {unknown[]} args\n     * @returns {void} */\n    emit(name, ...args) {\n      for (const handler of [...(events.get(name) ?? [])])\n        handler(...args);\n    },\n  };\n}\n',
      stepsEs: [
        'Un Map relaciona cada nombre de evento con un Set de handlers.',
        'on registra un handler y devuelve una función para retirarlo; off lo elimina explícitamente.',
        'emit usa una copia de los handlers antes de invocarlos.',
        'La copia evita que cambios en suscripciones durante la emisión alteren el recorrido actual.',
      ],
      explanationEs:
        'Un Map relaciona cada nombre de evento con un Set de handlers. La copia evita que cambios en suscripciones durante la emisión alteren el recorrido actual.',
      structures: [
        {
          name: 'Map<string, Set<EventHandler> · events',
          purpose: 'Maps event names to collections of subscribed handlers.',
          purposeEs: 'Relaciona nombres de eventos con sus handlers suscritos.',
        },
      ],
    },
    optimized: {
      code: 'type EventHandler = (...args: unknown[]) => void;\ninterface Emitter {\n  on(name: string, handler: EventHandler): () => void;\n  off(name: string, handler: EventHandler): void;\n  emit(name: string, ...args: unknown[]): void;\n}\nfunction solve(): Emitter {\n  const events = new Map<string, Set<EventHandler>>();\n  return {\n    on(name: string, handler: EventHandler): () => void {\n      if (!events.has(name))\n        events.set(name, new Set<EventHandler>());\n      events.get(name)!.add(handler);\n      return () => {\n        events.get(name)?.delete(handler);\n      };\n    },\n    off(name: string, handler: EventHandler): void {\n      events.get(name)?.delete(handler);\n    },\n    emit(name: string, ...args: unknown[]): void {\n      for (const handler of [...(events.get(name) ?? [])])\n        handler(...args);\n    },\n  };\n}\n',
      steps: [
        'Use a Set per event and iterate a snapshot so mutation during dispatch has a defined policy.',
        'Unsubscription must remove the exact listener reference.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(1) subscribe/remove; O(h) emit',
      space: 'O(h) registered handlers',
      explanation:
        'Use a Set per event and iterate a snapshot so mutation during dispatch has a defined policy. Unsubscription must remove the exact listener reference. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {(...args: unknown[]) => void} EventHandler\n */\n/**\n * @typedef {{ on(name: string, handler: EventHandler): () => void; off(name: string, handler: EventHandler): void; emit(name: string, ...args: unknown[]): void }} Emitter\n */\n/**\n * @returns {Emitter}\n */\nfunction solve() {\n  const events = new Map();\n  return {\n    /** @param {string} name\n     * @param {EventHandler} handler\n     * @returns {() => void} */\n    on(name, handler) {\n      if (!events.has(name)) events.set(name, new Set());\n      events.get(name).add(handler);\n      return () => {\n        events.get(name)?.delete(handler);\n      };\n    },\n    /** @param {string} name\n     * @param {EventHandler} handler\n     * @returns {void} */\n    off(name, handler) {\n      events.get(name)?.delete(handler);\n    },\n    /** @param {string} name\n     * @param {unknown[]} args\n     * @returns {void} */\n    emit(name, ...args) {\n      for (const handler of [...(events.get(name) ?? [])])\n        handler(...args);\n    },\n  };\n}\n',
      stepsEs: [
        'Un Map relaciona cada nombre de evento con un Set de handlers.',
        'on registra un handler y devuelve una función para retirarlo; off lo elimina explícitamente.',
        'emit usa una copia de los handlers antes de invocarlos.',
        'La copia evita que cambios en suscripciones durante la emisión alteren el recorrido actual.',
      ],
      explanationEs:
        'Un Map relaciona cada nombre de evento con un Set de handlers. La copia evita que cambios en suscripciones durante la emisión alteren el recorrido actual.',
      structures: [
        {
          name: 'Map<string, Set<EventHandler> · events',
          purpose: 'Maps event names to collections of subscribed handlers.',
          purposeEs: 'Relaciona nombres de eventos con sus handlers suscritos.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Use a Set per event and iterate a snapshot so mutation during dispatch has a defined policy. Unsubscription must remove the exact listener reference.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve() {\n}\n',
    signature: 'function solve(): Emitter',
    starterJavascript:
      "/**\n * @typedef {(...args: unknown[]) => void} EventHandler\n */\n/**\n * @typedef {{ on(name: string, handler: EventHandler): () => void; off(name: string, handler: EventHandler): void; emit(name: string, ...args: unknown[]): void }} Emitter\n */\n/**\n * @returns {Emitter}\n */\nfunction solve() {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'maximum-subarray',
    slug: 'maximum-subarray',
    title: 'Maximum Subarray',
    category: 'algorithms',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Return the maximum sum of a contiguous non-empty subarray. For an empty input return 0.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Kadane tracks the best sum ending at the current position and the global best. Initialize from the input to handle all-negative values.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Kadane tracks the best sum ending at the current position and the global best',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(values: number[]): number {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'maximum-subarray-0',
        label: 'Example 1',
        args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]],
        expected: 6,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'maximum-subarray-1',
        label: 'Example 2',
        args: [[-3, -1, -2]],
        expected: -1,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'maximum-subarray-2',
        label: 'Edge case 1',
        args: [[]],
        expected: 0,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'maximum-subarray-3',
        label: 'Edge case 2',
        args: [[5]],
        expected: 5,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(values: number[]): number {\n  if (!values.length) return 0;\n  let best = -Infinity;\n  for (let i = 0; i < values.length; i++) {\n    let total = 0;\n    for (let j = i; j < values.length; j++) {\n      total += values[j];\n      best = Math.max(best, total);\n    }\n  }\n  return best;\n}\n',
      steps: [
        'Enumerate starting positions and extend each range with a running sum.',
        'Track the greatest nonempty range sum, with zero defined for an empty input.',
      ],
      time: 'O(n²)',
      space: 'O(1)',
      explanation:
        'Enumerate starting positions and extend each range with a running sum. Track the greatest nonempty range sum, with zero defined for an empty input.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number}\n */\nfunction solve(values) {\n  if (!values.length) return 0;\n  let best = -Infinity;\n  for (let i = 0; i < values.length; i++) {\n    let total = 0;\n    for (let j = i; j < values.length; j++) {\n      total += values[j];\n      best = Math.max(best, total);\n    }\n  }\n  return best;\n}\n',
      stepsEs: [
        'Elige cada posible inicio de subarray.',
        'Extiende el final y acumula la suma sin recalcular desde cero.',
        'Conserva la mejor suma entre todos los subarrays no vacíos.',
        'El array vacío devuelve cero; el recorrido cuadrático sirve como referencia para Kadane.',
      ],
      explanationEs:
        'Elige cada posible inicio de subarray. El array vacío devuelve cero; el recorrido cuadrático sirve como referencia para Kadane.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve(values: number[]): number {\n  if (!values.length) return 0;\n  let current = values[0],\n    best = values[0];\n  for (let i = 1; i < values.length; i++) {\n    current = Math.max(values[i], current + values[i]);\n    best = Math.max(best, current);\n  }\n  return best;\n}\n',
      steps: [
        'Kadane tracks the best sum ending at the current position and the global best.',
        'Initialize from the input to handle all-negative values.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(1)',
      explanation:
        'Kadane tracks the best sum ending at the current position and the global best. Initialize from the input to handle all-negative values. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number}\n */\nfunction solve(values) {\n  if (!values.length) return 0;\n  let current = values[0],\n    best = values[0];\n  for (let i = 1; i < values.length; i++) {\n    current = Math.max(values[i], current + values[i]);\n    best = Math.max(best, current);\n  }\n  return best;\n}\n',
      stepsEs: [
        'Inicializa current y best con el primer número para manejar arrays con todos los valores negativos.',
        'Para cada número decide si conviene comenzar un subarray nuevo o extender el anterior.',
        'Actualiza best con la mejor suma encontrada.',
        'Devuelve best; este ejercicio define la salida del array vacío como cero.',
      ],
      explanationEs:
        'Inicializa current y best con el primer número para manejar arrays con todos los valores negativos. Devuelve best; este ejercicio define la salida del array vacío como cero.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Kadane tracks the best sum ending at the current position and the global best. Initialize from the input to handle all-negative values.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(values: number[]): number',
    starterJavascript:
      "/**\n * @param {number[]} values\n * @returns {number}\n */\nfunction solve(values) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'valid-parentheses',
    slug: 'valid-parentheses',
    title: 'Valid Parentheses',
    category: 'algorithms',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Validate a string containing only (), [] and {}. Every closing bracket must match the most recent opening bracket.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. A stack captures nesting, not just counts. Reject a mismatched close immediately and require an empty stack at the end.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'A stack captures nesting, not just counts',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(text: string): boolean {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'valid-parentheses-0',
        label: 'Example 1',
        args: ['()[]{}'],
        expected: true,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'valid-parentheses-1',
        label: 'Example 2',
        args: ['([)]'],
        expected: false,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'valid-parentheses-2',
        label: 'Edge case 1',
        args: [''],
        expected: true,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'valid-parentheses-3',
        label: 'Edge case 2',
        args: ['((('],
        expected: false,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'valid-parentheses-4',
        label: 'Edge case 3',
        args: ['{[]}'],
        expected: true,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: "function solve(text: string): boolean {\n  let previous;\n  do {\n    previous = text;\n    text = text.replace(/\\(\\)|\\[\\]|\\{\\}/g, '');\n  } while (previous !== text);\n  return text === '';\n}\n",
      steps: [
        'Repeatedly remove adjacent matching pairs until no change occurs.',
        'Accept only if the string becomes empty; multiple scans can be quadratic.',
      ],
      time: 'O(n²) repeated reductions',
      space: 'O(n)',
      explanation:
        'Repeatedly remove adjacent matching pairs until no change occurs. Accept only if the string becomes empty; multiple scans can be quadratic.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {string} text\n * @returns {boolean}\n */\nfunction solve(text) {\n  let previous;\n  do {\n    previous = text;\n    text = text.replace(/\\(\\)|\\[\\]|\\{\\}/g, '');\n  } while (previous !== text);\n  return text === '';\n}\n",
      stepsEs: [
        'Elimina todos los pares de delimitadores adyacentes válidos.',
        'Repite hasta que una pasada ya no cambie el texto.',
        'La secuencia es válida si el string queda vacío.',
        'La reducción repetida puede necesitar múltiples recorridos; la pila evita ese costo.',
      ],
      explanationEs:
        'Elimina todos los pares de delimitadores adyacentes válidos. La reducción repetida puede necesitar múltiples recorridos; la pila evita ese costo.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: "function solve(text: string): boolean {\n  const stack: string[] = [],\n    pairs: Record<string, string> = {\n      ')': '(',\n      ']': '[',\n      '}': '{',\n    };\n  for (const c of text) {\n    if ('([{'.includes(c)) stack.push(c);\n    else if (\n      !Object.hasOwn(pairs, c) ||\n      stack.pop() !== pairs[c]\n    )\n      return false;\n  }\n  return stack.length === 0;\n}\n",
      steps: [
        'A stack captures nesting, not just counts.',
        'Reject a mismatched close immediately and require an empty stack at the end.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n)',
      explanation:
        'A stack captures nesting, not just counts. Reject a mismatched close immediately and require an empty stack at the end. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {string} text\n * @returns {boolean}\n */\nfunction solve(text) {\n  const stack = [],\n    pairs = {\n      ')': '(',\n      ']': '[',\n      '}': '{',\n    };\n  for (const c of text) {\n    if ('([{'.includes(c)) stack.push(c);\n    else if (\n      !Object.hasOwn(pairs, c) ||\n      stack.pop() !== pairs[c]\n    )\n      return false;\n  }\n  return stack.length === 0;\n}\n",
      stepsEs: [
        'Mantén una pila de los delimitadores de apertura.',
        'Cada cierre debe coincidir con la apertura más reciente, obtenida con pop.',
        'Una diferencia o un carácter fuera del contrato invalida la secuencia.',
        'Al terminar, la pila debe estar vacía: una apertura pendiente también implica false.',
      ],
      explanationEs:
        'Mantén una pila de los delimitadores de apertura. Al terminar, la pila debe estar vacía: una apertura pendiente también implica false.',
      structures: [
        {
          name: 'Record / object properties',
          purpose: 'Stores values indexed by property names.',
          purposeEs: 'Guarda valores asociados a nombres de propiedades.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'A stack captures nesting, not just counts. Reject a mismatched close immediately and require an empty stack at the end.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(text: string): boolean',
    starterJavascript:
      "/**\n * @param {string} text\n * @returns {boolean}\n */\nfunction solve(text) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'binary-search',
    slug: 'binary-search',
    title: 'Binary Search',
    category: 'algorithms',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Find the first index equal to target in an ascending sorted array, or -1 when absent.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Keep an inclusive interval and shrink it each iteration. When a match is found, continue left to obtain the first index.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Keep an inclusive interval and shrink it each iteration',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(values: number[], target: number): number {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'binary-search-0',
        label: 'Example 1',
        args: [[1, 3, 5, 7], 5],
        expected: 2,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'binary-search-1',
        label: 'Example 2',
        args: [[], 1],
        expected: -1,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'binary-search-2',
        label: 'Edge case 1',
        args: [[2, 2, 2, 2], 2],
        expected: 0,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'binary-search-3',
        label: 'Edge case 2',
        args: [[1], 2],
        expected: -1,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'binary-search-4',
        label: 'Edge case 3',
        args: [[-5, 0, 2], -5],
        expected: 0,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(values: number[], target: number): number {\n  return values.indexOf(target);\n}\n',
      steps: [
        'Use indexOf as a linear reference.',
        'It returns the first matching index or -1; compare with logarithmic binary search on sorted input.',
      ],
      time: 'O(n)',
      space: 'O(1)',
      explanation:
        'Use indexOf as a linear reference. It returns the first matching index or -1; compare with logarithmic binary search on sorted input.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @param {number} target\n * @returns {number}\n */\nfunction solve(values, target) {\n  return values.indexOf(target);\n}\n',
      stepsEs: [
        'indexOf busca el target recorriendo el array.',
        'Devuelve el primer índice coincidente o -1.',
        'Esta referencia lineal permite comparar la mejora de búsqueda binaria en un array ordenado.',
      ],
      explanationEs:
        'indexOf busca el target recorriendo el array. Esta referencia lineal permite comparar la mejora de búsqueda binaria en un array ordenado.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve(values: number[], target: number): number {\n  let left = 0,\n    right = values.length - 1,\n    result = -1;\n  while (left <= right) {\n    const mid = left + Math.floor((right - left) / 2);\n    if (values[mid] >= target) {\n      if (values[mid] === target) result = mid;\n      right = mid - 1;\n    } else left = mid + 1;\n  }\n  return result;\n}\n',
      steps: [
        'Keep an inclusive interval and shrink it each iteration.',
        'When a match is found, continue left to obtain the first index.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(log n)',
      space: 'O(1)',
      explanation:
        'Keep an inclusive interval and shrink it each iteration. When a match is found, continue left to obtain the first index. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @param {number} target\n * @returns {number}\n */\nfunction solve(values, target) {\n  let left = 0,\n    right = values.length - 1,\n    result = -1;\n  while (left <= right) {\n    const mid = left + Math.floor((right - left) / 2);\n    if (values[mid] >= target) {\n      if (values[mid] === target) result = mid;\n      right = mid - 1;\n    } else left = mid + 1;\n  }\n  return result;\n}\n',
      stepsEs: [
        'Mantén el intervalo inclusivo [left, right] dentro del array ordenado.',
        'Calcula mid sin sumar directamente ambos extremos.',
        'Si values[mid] es mayor o igual al target, mueve right a la izquierda y conserva mid si hubo coincidencia.',
        'Esta variante sigue buscando a la izquierda para devolver la primera coincidencia; devuelve -1 si no existe.',
      ],
      explanationEs:
        'Mantén el intervalo inclusivo [left, right] dentro del array ordenado. Esta variante sigue buscando a la izquierda para devolver la primera coincidencia; devuelve -1 si no existe.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Keep an inclusive interval and shrink it each iteration. When a match is found, continue left to obtain the first index.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(values, target) {\n}\n',
    signature: 'function solve(values: number[], target: number): number',
    starterJavascript:
      "/**\n * @param {number[]} values\n * @param {number} target\n * @returns {number}\n */\nfunction solve(values, target) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'longest-substring-without-repeating-characters',
    slug: 'longest-substring-without-repeating-characters',
    title: 'Longest Substring Without Repeating Characters',
    category: 'algorithms',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Return the length of the longest contiguous substring with no repeated Unicode code points.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. A sliding window never moves its left boundary backward. Last-seen positions let you skip directly past a duplicate.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'A sliding window never moves its left boundary backward',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(text: string): number {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'longest-substring-without-repeating-characters-0',
        label: 'Example 1',
        args: ['abcabcbb'],
        expected: 3,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'longest-substring-without-repeating-characters-1',
        label: 'Example 2',
        args: ['bbbbb'],
        expected: 1,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'longest-substring-without-repeating-characters-2',
        label: 'Edge case 1',
        args: [''],
        expected: 0,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'longest-substring-without-repeating-characters-3',
        label: 'Edge case 2',
        args: ['pwwkew'],
        expected: 3,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'longest-substring-without-repeating-characters-4',
        label: 'Edge case 3',
        args: ['😀a😀b'],
        expected: 3,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(text: string): number {\n  const chars = Array.from(text);\n  let best = 0;\n  for (let i = 0; i < chars.length; i++) {\n    const seen = new Set<string>();\n    for (\n      let j = i;\n      j < chars.length && !seen.has(chars[j]);\n      j++\n    ) {\n      seen.add(chars[j]);\n      best = Math.max(best, j - i + 1);\n    }\n  }\n  return best;\n}\n',
      steps: [
        'For each start, grow a fresh Set until the first repeated character.',
        'Rebuilding windows can take quadratic time.',
      ],
      time: 'O(n²)',
      space: 'O(n)',
      explanation:
        'For each start, grow a fresh Set until the first repeated character. Rebuilding windows can take quadratic time.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {string} text\n * @returns {number}\n */\nfunction solve(text) {\n  const chars = Array.from(text);\n  let best = 0;\n  for (let i = 0; i < chars.length; i++) {\n    const seen = new Set();\n    for (\n      let j = i;\n      j < chars.length && !seen.has(chars[j]);\n      j++\n    ) {\n      seen.add(chars[j]);\n      best = Math.max(best, j - i + 1);\n    }\n  }\n  return best;\n}\n',
      stepsEs: [
        'Convierte el texto a puntos de código.',
        'Para cada inicio, crea un Set y extiende el final hasta hallar una repetición.',
        'Guarda la mejor longitud encontrada.',
        'Volver a construir ventanas desde cada inicio puede costar O(n²).',
      ],
      explanationEs:
        'Convierte el texto a puntos de código. Volver a construir ventanas desde cada inicio puede costar O(n²).',
      structures: [
        {
          name: 'Set<string> · seen',
          purpose: 'Stores unique values and supports membership checks.',
          purposeEs: 'Guarda valores únicos y permite consultar si un valor ya existe.',
        },
        {
          name: 'Array.from',
          purpose: 'Creates an array from an iterable or string code points.',
          purposeEs:
            'Crea un array a partir de un iterable o de los puntos de código de un string.',
        },
      ],
    },
    optimized: {
      code: 'function solve(text: string): number {\n  const chars = Array.from(text),\n    last = new Map<string, number>();\n  let left = 0,\n    best = 0;\n  for (let right = 0; right < chars.length; right++) {\n    const previous = last.get(chars[right]);\n    if (previous !== undefined)\n      left = Math.max(left, previous + 1);\n    last.set(chars[right], right);\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}\n',
      steps: [
        'A sliding window never moves its left boundary backward.',
        'Last-seen positions let you skip directly past a duplicate.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n)',
      space: 'O(k) distinct characters',
      explanation:
        'A sliding window never moves its left boundary backward. Last-seen positions let you skip directly past a duplicate. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {string} text\n * @returns {number}\n */\nfunction solve(text) {\n  const chars = Array.from(text),\n    last = new Map();\n  let left = 0,\n    best = 0;\n  for (let right = 0; right < chars.length; right++) {\n    const previous = last.get(chars[right]);\n    if (previous !== undefined)\n      left = Math.max(left, previous + 1);\n    last.set(chars[right], right);\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}\n',
      stepsEs: [
        'Array.from convierte el texto en puntos de código Unicode.',
        'Un Map guarda el último índice de cada carácter.',
        'Si el carácter ya apareció dentro de la ventana, mueve left después de esa posición; Math.max evita retroceder.',
        'Actualiza la mejor longitud de la ventana sin repeticiones.',
      ],
      explanationEs:
        'Array.from convierte el texto en puntos de código Unicode. Actualiza la mejor longitud de la ventana sin repeticiones.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'Array.from',
          purpose: 'Creates an array from an iterable or string code points.',
          purposeEs:
            'Crea un array a partir de un iterable o de los puntos de código de un string.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'A sliding window never moves its left boundary backward. Last-seen positions let you skip directly past a duplicate.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(text: string): number',
    starterJavascript:
      "/**\n * @param {string} text\n * @returns {number}\n */\nfunction solve(text) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'merge-sorted-arrays',
    slug: 'merge-sorted-arrays',
    title: 'Merge Sorted Arrays',
    category: 'algorithms',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Merge two ascending numeric arrays into a new ascending array. Preserve duplicates and do not mutate inputs.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Two indices merge sorted inputs without sorting again. Append the remaining suffix after one input is exhausted.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Two indices merge sorted inputs without sorting again',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(a: number[], b: number[]): number[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'merge-sorted-arrays-0',
        label: 'Example 1',
        args: [
          [1, 3],
          [2, 4],
        ],
        expected: [1, 2, 3, 4],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'merge-sorted-arrays-1',
        label: 'Example 2',
        args: [[], [1]],
        expected: [1],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'merge-sorted-arrays-2',
        label: 'Edge case 1',
        args: [[], []],
        expected: [],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'merge-sorted-arrays-3',
        label: 'Edge case 2',
        args: [
          [1, 1],
          [1, 2],
        ],
        expected: [1, 1, 1, 2],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'merge-sorted-arrays-4',
        label: 'Edge case 3',
        args: [[-3, 0], [-2]],
        expected: [-3, -2, 0],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(a: number[], b: number[]): number[] {\n  return [...a, ...b].sort((x, y) => x - y);\n}\n',
      steps: [
        'Concatenate the inputs and sort a new array numerically.',
        'This does not exploit the inputs being sorted already.',
      ],
      time: 'Approx. O((n + m) log(n + m))',
      space: 'O(n + m) output',
      explanation:
        'Concatenate the inputs and sort a new array numerically. This does not exploit the inputs being sorted already.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} a\n * @param {number[]} b\n * @returns {number[]}\n */\nfunction solve(a, b) {\n  return [...a, ...b].sort((x, y) => x - y);\n}\n',
      stepsEs: [
        'Concatena ambos arrays en una copia.',
        'sort utiliza un comparador numérico para ordenar la copia.',
        'Es simple, pero no aprovecha que ambas entradas ya están ordenadas.',
        'La solución con dos índices evita volver a ordenar.',
      ],
      explanationEs:
        'Concatena ambos arrays en una copia. La solución con dos índices evita volver a ordenar.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'sort',
          purpose: 'Array.sort orders a copy using the supplied comparator.',
          purposeEs: 'Array.sort ordena una copia usando el comparador indicado.',
        },
      ],
    },
    optimized: {
      code: 'function solve(a: number[], b: number[]): number[] {\n  const out: number[] = [];\n  let i = 0,\n    j = 0;\n  while (i < a.length && j < b.length)\n    out.push(a[i] <= b[j] ? a[i++] : b[j++]);\n  return out.concat(a.slice(i), b.slice(j));\n}\n',
      steps: [
        'Two indices merge sorted inputs without sorting again.',
        'Append the remaining suffix after one input is exhausted.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n + m)',
      space: 'O(n + m) output',
      explanation:
        'Two indices merge sorted inputs without sorting again. Append the remaining suffix after one input is exhausted. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} a\n * @param {number[]} b\n * @returns {number[]}\n */\nfunction solve(a, b) {\n  /** @type {number[]} */\n  const out = [];\n  let i = 0,\n    j = 0;\n  while (i < a.length && j < b.length)\n    out.push(a[i] <= b[j] ? a[i++] : b[j++]);\n  return out.concat(a.slice(i), b.slice(j));\n}\n',
      stepsEs: [
        'Usa un índice por cada array ordenado.',
        'Compara los valores actuales y agrega el menor al resultado.',
        'Avanza solo el índice del valor elegido.',
        'Cuando se termina un array, agrega el resto del otro sin volver a ordenar.',
      ],
      explanationEs:
        'Usa un índice por cada array ordenado. Cuando se termina un array, agrega el resto del otro sin volver a ordenar.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Two indices merge sorted inputs without sorting again. Append the remaining suffix after one input is exhausted.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(a, b) {\n}\n',
    signature: 'function solve(a: number[], b: number[]): number[]',
    starterJavascript:
      "/**\n * @param {number[]} a\n * @param {number[]} b\n * @returns {number[]}\n */\nfunction solve(a, b) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'move-zeroes',
    slug: 'move-zeroes',
    title: 'Move Zeroes',
    category: 'algorithms',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description: 'Return a copy with all zeroes moved to the end, preserving nonzero order.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Separate nonzero values without sorting; output padding preserves the original number of entries.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Separate nonzero values without sorting; output padding preserves the original number of entries',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(values: number[]): number[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'move-zeroes-0',
        label: 'Example 1',
        args: [[0, 1, 0, 3]],
        expected: [1, 3, 0, 0],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'move-zeroes-1',
        label: 'Example 2',
        args: [[]],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'move-zeroes-2',
        label: 'Edge case 1',
        args: [[0, 0]],
        expected: [0, 0],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'move-zeroes-3',
        label: 'Edge case 2',
        args: [[-1, 0, 2]],
        expected: [-1, 2, 0],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(values: number[]): number[] {\n  const out = values.filter((n) => n !== 0);\n  return out.concat(Array(values.length - out.length).fill(0));\n}\n',
      steps: [
        'Separate nonzero values without sorting; output padding preserves the original number of entries.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Separate nonzero values without sorting; output padding preserves the original number of entries. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  const out = values.filter((n) => n !== 0);\n  return out.concat(Array(values.length - out.length).fill(0));\n}\n',
      stepsEs: [
        'filter conserva todos los valores distintos de cero en su orden original.',
        'Calcula cuántos ceros faltan usando la diferencia de longitudes.',
        'Concatena esa cantidad de ceros al final.',
        'La función devuelve un nuevo array; no modifica el input.',
      ],
      explanationEs:
        'filter conserva todos los valores distintos de cero en su orden original. La función devuelve un nuevo array; no modifica el input.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    optimized: {
      code: 'function solve(values: number[]): number[] {\n  const out = values.filter((n) => n !== 0);\n  return out.concat(Array(values.length - out.length).fill(0));\n}\n',
      steps: [
        'Separate nonzero values without sorting; output padding preserves the original number of entries.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Separate nonzero values without sorting; output padding preserves the original number of entries. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  const out = values.filter((n) => n !== 0);\n  return out.concat(Array(values.length - out.length).fill(0));\n}\n',
      stepsEs: [
        'filter conserva todos los valores distintos de cero en su orden original.',
        'Calcula cuántos ceros faltan usando la diferencia de longitudes.',
        'Concatena esa cantidad de ceros al final.',
        'La función devuelve un nuevo array; no modifica el input.',
      ],
      explanationEs:
        'filter conserva todos los valores distintos de cero en su orden original. La función devuelve un nuevo array; no modifica el input.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Separate nonzero values without sorting; output padding preserves the original number of entries.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(values: number[]): number[]',
    starterJavascript:
      "/**\n * @param {number[]} values\n * @returns {number[]}\n */\nfunction solve(values) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'missing-number',
    slug: 'missing-number',
    title: 'Missing Number',
    category: 'algorithms',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'The input contains distinct integers from 0 through n with one missing. Return the missing value.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. XOR cancels each present index and value. This integer-sized implementation assumes values fit signed 32-bit bitwise operations.',
    constraints: ['Distinct nonnegative integers from 0 through n. n < 2^31.'],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'XOR cancels each present index and value',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(values: number[]): number {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'missing-number-0',
        label: 'Example 1',
        args: [[3, 0, 1]],
        expected: 2,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'missing-number-1',
        label: 'Example 2',
        args: [[]],
        expected: 0,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'missing-number-2',
        label: 'Edge case 1',
        args: [[0]],
        expected: 1,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'missing-number-3',
        label: 'Edge case 2',
        args: [[1]],
        expected: 0,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'missing-number-4',
        label: 'Edge case 3',
        args: [[0, 1, 2]],
        expected: 3,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(values: number[]): number {\n  let missing = values.length;\n  for (let i = 0; i < values.length; i++)\n    missing ^= i ^ values[i];\n  return missing;\n}\n',
      steps: [
        'XOR cancels each present index and value.',
        'This integer-sized implementation assumes values fit signed 32-bit bitwise operations.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n)',
      space: 'O(1)',
      explanation:
        'XOR cancels each present index and value. This integer-sized implementation assumes values fit signed 32-bit bitwise operations. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number}\n */\nfunction solve(values) {\n  let missing = values.length;\n  for (let i = 0; i < values.length; i++)\n    missing ^= i ^ values[i];\n  return missing;\n}\n',
      stepsEs: [
        'Inicializa missing con n, la longitud del array.',
        'Aplica XOR a cada índice y su valor.',
        'Cada número presente se cancela porque x XOR x es cero; queda el ausente.',
        'El contrato requiere valores distintos del rango 0..n y usa operaciones bit a bit de JavaScript.',
      ],
      explanationEs:
        'Inicializa missing con n, la longitud del array. El contrato requiere valores distintos del rango 0..n y usa operaciones bit a bit de JavaScript.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve(values: number[]): number {\n  let missing = values.length;\n  for (let i = 0; i < values.length; i++)\n    missing ^= i ^ values[i];\n  return missing;\n}\n',
      steps: [
        'XOR cancels each present index and value.',
        'This integer-sized implementation assumes values fit signed 32-bit bitwise operations.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(1)',
      explanation:
        'XOR cancels each present index and value. This integer-sized implementation assumes values fit signed 32-bit bitwise operations. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number}\n */\nfunction solve(values) {\n  let missing = values.length;\n  for (let i = 0; i < values.length; i++)\n    missing ^= i ^ values[i];\n  return missing;\n}\n',
      stepsEs: [
        'Inicializa missing con n, la longitud del array.',
        'Aplica XOR a cada índice y su valor.',
        'Cada número presente se cancela porque x XOR x es cero; queda el ausente.',
        'El contrato requiere valores distintos del rango 0..n y usa operaciones bit a bit de JavaScript.',
      ],
      explanationEs:
        'Inicializa missing con n, la longitud del array. El contrato requiere valores distintos del rango 0..n y usa operaciones bit a bit de JavaScript.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'XOR cancels each present index and value. This integer-sized implementation assumes values fit signed 32-bit bitwise operations.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(values: number[]): number',
    starterJavascript:
      "/**\n * @param {number[]} values\n * @returns {number}\n */\nfunction solve(values) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'intersection-of-two-arrays',
    slug: 'intersection-of-two-arrays',
    title: 'Intersection of Two Arrays',
    category: 'algorithms',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Return unique values present in both arrays, ordered by their first appearance in the first array.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Membership and output deduplication need distinct concerns; preserve input order while filtering.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Membership and output deduplication need distinct concerns; preserve input order while filtering',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(a: number[], b: number[]): number[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'intersection-of-two-arrays-0',
        label: 'Example 1',
        args: [
          [1, 2, 2, 3],
          [2, 3, 4],
        ],
        expected: [2, 3],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'intersection-of-two-arrays-1',
        label: 'Example 2',
        args: [[], [1]],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'intersection-of-two-arrays-2',
        label: 'Edge case 1',
        args: [
          [3, 2, 3],
          [2, 3],
        ],
        expected: [3, 2],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'intersection-of-two-arrays-3',
        label: 'Edge case 2',
        args: [[0], [0]],
        expected: [0],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(a: number[], b: number[]): number[] {\n  const allowed = new Set<number>(b),\n    seen = new Set<number>();\n  return a.filter((value) => {\n    if (!allowed.has(value) || seen.has(value)) return false;\n    seen.add(value);\n    return true;\n  });\n}\n',
      steps: [
        'Membership and output deduplication need distinct concerns; preserve input order while filtering.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'Expected O(n + m)',
      space: 'O(n + m)',
      explanation:
        'Membership and output deduplication need distinct concerns; preserve input order while filtering. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} a\n * @param {number[]} b\n * @returns {number[]}\n */\nfunction solve(a, b) {\n  const allowed = new Set(b),\n    seen = new Set();\n  return a.filter((value) => {\n    if (!allowed.has(value) || seen.has(value)) return false;\n    seen.add(value);\n    return true;\n  });\n}\n',
      stepsEs: [
        'Crea un Set con los valores permitidos de b y otro con los ya emitidos.',
        'Recorre a y acepta un valor si pertenece a b y todavía no se agregó.',
        'Registra cada valor aceptado para evitar duplicados.',
        'Devuelve la intersección en el orden de su primera aparición en a.',
      ],
      explanationEs:
        'Crea un Set con los valores permitidos de b y otro con los ya emitidos. Devuelve la intersección en el orden de su primera aparición en a.',
      structures: [
        {
          name: 'Set<number> · allowed',
          purpose: 'Stores unique values and supports membership checks.',
          purposeEs: 'Guarda valores únicos y permite consultar si un valor ya existe.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    optimized: {
      code: 'function solve(a: number[], b: number[]): number[] {\n  const allowed = new Set<number>(b),\n    seen = new Set<number>();\n  return a.filter((value) => {\n    if (!allowed.has(value) || seen.has(value)) return false;\n    seen.add(value);\n    return true;\n  });\n}\n',
      steps: [
        'Membership and output deduplication need distinct concerns; preserve input order while filtering.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n + m)',
      space: 'O(n + m)',
      explanation:
        'Membership and output deduplication need distinct concerns; preserve input order while filtering. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} a\n * @param {number[]} b\n * @returns {number[]}\n */\nfunction solve(a, b) {\n  const allowed = new Set(b),\n    seen = new Set();\n  return a.filter((value) => {\n    if (!allowed.has(value) || seen.has(value)) return false;\n    seen.add(value);\n    return true;\n  });\n}\n',
      stepsEs: [
        'Crea un Set con los valores permitidos de b y otro con los ya emitidos.',
        'Recorre a y acepta un valor si pertenece a b y todavía no se agregó.',
        'Registra cada valor aceptado para evitar duplicados.',
        'Devuelve la intersección en el orden de su primera aparición en a.',
      ],
      explanationEs:
        'Crea un Set con los valores permitidos de b y otro con los ya emitidos. Devuelve la intersección en el orden de su primera aparición en a.',
      structures: [
        {
          name: 'Set<number> · allowed',
          purpose: 'Stores unique values and supports membership checks.',
          purposeEs: 'Guarda valores únicos y permite consultar si un valor ya existe.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Membership and output deduplication need distinct concerns; preserve input order while filtering.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(a, b) {\n}\n',
    signature: 'function solve(a: number[], b: number[]): number[]',
    starterJavascript:
      "/**\n * @param {number[]} a\n * @param {number[]} b\n * @returns {number[]}\n */\nfunction solve(a, b) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'find-most-frequent-element',
    slug: 'find-most-frequent-element',
    title: 'Find Most Frequent Element',
    category: 'algorithms',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Return the most frequent number, breaking ties by first appearance. Return null for an empty array.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Count first, then select in original order using a strict greater-than comparison to preserve tie-breaking.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Count first, then select in original order using a strict greater-than comparison to preserve tie-breaking',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(values: number[]): number | null {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'find-most-frequent-element-0',
        label: 'Example 1',
        args: [[2, 1, 2, 3]],
        expected: 2,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'find-most-frequent-element-1',
        label: 'Example 2',
        args: [[]],
        expected: null,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'find-most-frequent-element-2',
        label: 'Edge case 1',
        args: [[3, 2, 2, 3]],
        expected: 3,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'find-most-frequent-element-3',
        label: 'Edge case 2',
        args: [[0, 0]],
        expected: 0,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve(values: number[]): number | null {\n  if (!values.length) return null;\n  const counts = new Map<number, number>();\n  for (const value of values)\n    counts.set(value, (counts.get(value) ?? 0) + 1);\n  let best = values[0];\n  for (const value of values)\n    if (counts.get(value)! > counts.get(best)!) best = value;\n  return best;\n}\n',
      steps: [
        'Count first, then select in original order using a strict greater-than comparison to preserve tie-breaking.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'Expected O(n)',
      space: 'O(k) distinct values',
      explanation:
        'Count first, then select in original order using a strict greater-than comparison to preserve tie-breaking. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number | null}\n */\nfunction solve(values) {\n  if (!values.length) return null;\n  const counts = new Map();\n  for (const value of values)\n    counts.set(value, (counts.get(value) ?? 0) + 1);\n  let best = values[0];\n  for (const value of values)\n    if (counts.get(value) > counts.get(best)) best = value;\n  return best;\n}\n',
      stepsEs: [
        'Cuenta las apariciones de cada número en un Map.',
        'Inicia best con el primer elemento si el array no está vacío.',
        'Actualiza best únicamente cuando encuentres una frecuencia estrictamente mayor.',
        'De esa forma los empates conservan la primera aparición; para input vacío devuelve null.',
      ],
      explanationEs:
        'Cuenta las apariciones de cada número en un Map. De esa forma los empates conservan la primera aparición; para input vacío devuelve null.',
      structures: [
        {
          name: 'Map<number, number> · counts',
          purpose: 'Associates keys with values for efficient lookup.',
          purposeEs: 'Asocia claves con valores para encontrarlos sin búsquedas lineales.',
        },
      ],
    },
    optimized: {
      code: 'function solve(values: number[]): number | null {\n  if (!values.length) return null;\n  const counts = new Map<number, number>();\n  for (const value of values)\n    counts.set(value, (counts.get(value) ?? 0) + 1);\n  let best = values[0];\n  for (const value of values)\n    if (counts.get(value)! > counts.get(best)!) best = value;\n  return best;\n}\n',
      steps: [
        'Count first, then select in original order using a strict greater-than comparison to preserve tie-breaking.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n)',
      space: 'O(k) distinct values',
      explanation:
        'Count first, then select in original order using a strict greater-than comparison to preserve tie-breaking. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @param {number[]} values\n * @returns {number | null}\n */\nfunction solve(values) {\n  if (!values.length) return null;\n  const counts = new Map();\n  for (const value of values)\n    counts.set(value, (counts.get(value) ?? 0) + 1);\n  let best = values[0];\n  for (const value of values)\n    if (counts.get(value) > counts.get(best)) best = value;\n  return best;\n}\n',
      stepsEs: [
        'Cuenta las apariciones de cada número en un Map.',
        'Inicia best con el primer elemento si el array no está vacío.',
        'Actualiza best únicamente cuando encuentres una frecuencia estrictamente mayor.',
        'De esa forma los empates conservan la primera aparición; para input vacío devuelve null.',
      ],
      explanationEs:
        'Cuenta las apariciones de cada número en un Map. De esa forma los empates conservan la primera aparición; para input vacío devuelve null.',
      structures: [
        {
          name: 'Map<number, number> · counts',
          purpose: 'Associates keys with values for efficient lookup.',
          purposeEs: 'Asocia claves con valores para encontrarlos sin búsquedas lineales.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Count first, then select in original order using a strict greater-than comparison to preserve tie-breaking.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(values: number[]): number | null',
    starterJavascript:
      "/**\n * @param {number[]} values\n * @returns {number | null}\n */\nfunction solve(values) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'balanced-brackets',
    slug: 'balanced-brackets',
    title: 'Balanced Brackets',
    category: 'algorithms',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Validate bracket nesting inside arbitrary text. Ignore characters other than (), [] and {}.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Use a stack but ignore non-bracket characters. This differs from the bracket-only core exercise.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Use a stack but ignore non-bracket characters',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(text: string): boolean {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'balanced-brackets-0',
        label: 'Example 1',
        args: ['a(b[c])'],
        expected: true,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'balanced-brackets-1',
        label: 'Example 2',
        args: ['a([)]b'],
        expected: false,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'balanced-brackets-2',
        label: 'Edge case 1',
        args: ['hello'],
        expected: true,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'balanced-brackets-3',
        label: 'Edge case 2',
        args: ['x{'],
        expected: false,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: "function solve(text: string): boolean {\n  const stack: string[] = [],\n    pairs: Record<string, string> = {\n      ')': '(',\n      ']': '[',\n      '}': '{',\n    };\n  for (const c of text) {\n    if ('([{'.includes(c)) stack.push(c);\n    else if (\n      Object.hasOwn(pairs, c) &&\n      stack.pop() !== pairs[c]\n    )\n      return false;\n  }\n  return stack.length === 0;\n}\n",
      steps: [
        'Use a stack but ignore non-bracket characters.',
        'This differs from the bracket-only core exercise.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n)',
      space: 'O(depth)',
      explanation:
        'Use a stack but ignore non-bracket characters. This differs from the bracket-only core exercise. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {string} text\n * @returns {boolean}\n */\nfunction solve(text) {\n  const stack = [],\n    pairs = {\n      ')': '(',\n      ']': '[',\n      '}': '{',\n    };\n  for (const c of text) {\n    if ('([{'.includes(c)) stack.push(c);\n    else if (\n      Object.hasOwn(pairs, c) &&\n      stack.pop() !== pairs[c]\n    )\n      return false;\n  }\n  return stack.length === 0;\n}\n",
      stepsEs: [
        'Agrega aperturas a una pila.',
        'Para cada cierre conocido, compara con la apertura más reciente.',
        'Ignora los caracteres de texto que no sean delimitadores.',
        'Devuelve true únicamente si todos los cierres coincidieron y no quedaron aperturas pendientes.',
      ],
      explanationEs:
        'Agrega aperturas a una pila. Devuelve true únicamente si todos los cierres coincidieron y no quedaron aperturas pendientes.',
      structures: [
        {
          name: 'Record / object properties',
          purpose: 'Stores values indexed by property names.',
          purposeEs: 'Guarda valores asociados a nombres de propiedades.',
        },
      ],
    },
    optimized: {
      code: "function solve(text: string): boolean {\n  const stack: string[] = [],\n    pairs: Record<string, string> = {\n      ')': '(',\n      ']': '[',\n      '}': '{',\n    };\n  for (const c of text) {\n    if ('([{'.includes(c)) stack.push(c);\n    else if (\n      Object.hasOwn(pairs, c) &&\n      stack.pop() !== pairs[c]\n    )\n      return false;\n  }\n  return stack.length === 0;\n}\n",
      steps: [
        'Use a stack but ignore non-bracket characters.',
        'This differs from the bracket-only core exercise.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(depth)',
      explanation:
        'Use a stack but ignore non-bracket characters. This differs from the bracket-only core exercise. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {string} text\n * @returns {boolean}\n */\nfunction solve(text) {\n  const stack = [],\n    pairs = {\n      ')': '(',\n      ']': '[',\n      '}': '{',\n    };\n  for (const c of text) {\n    if ('([{'.includes(c)) stack.push(c);\n    else if (\n      Object.hasOwn(pairs, c) &&\n      stack.pop() !== pairs[c]\n    )\n      return false;\n  }\n  return stack.length === 0;\n}\n",
      stepsEs: [
        'Agrega aperturas a una pila.',
        'Para cada cierre conocido, compara con la apertura más reciente.',
        'Ignora los caracteres de texto que no sean delimitadores.',
        'Devuelve true únicamente si todos los cierres coincidieron y no quedaron aperturas pendientes.',
      ],
      explanationEs:
        'Agrega aperturas a una pila. Devuelve true únicamente si todos los cierres coincidieron y no quedaron aperturas pendientes.',
      structures: [
        {
          name: 'Record / object properties',
          purpose: 'Stores values indexed by property names.',
          purposeEs: 'Guarda valores asociados a nombres de propiedades.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Use a stack but ignore non-bracket characters. This differs from the bracket-only core exercise.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(text: string): boolean',
    starterJavascript:
      "/**\n * @param {string} text\n * @returns {boolean}\n */\nfunction solve(text) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-promise-allsettled',
    slug: 'implement-promise-allsettled',
    title: 'Implement Promise.allSettled',
    category: 'javascript',
    difficulty: 'Hard',
    minutes: 40,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Wait for every input and return ordered fulfilled/rejected outcome objects. Inputs may fulfill or reject with JSON-compatible values.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Convert every rejection into a fulfilled outcome record before collecting ordered results.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Convert every rejection into a fulfilled outcome record before collecting ordered results.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "function solve<T>(\n  inputs: (T | PromiseLike<T>)[],\n): Promise<PromiseSettledResult<Awaited<T>>[]> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-promise-allsettled-0',
        label: 'Example 1',
        args: [
          [
            {
              value: 1,
            },
            {
              reject: 'bad',
            },
          ],
        ],
        expected: [
          {
            status: 'fulfilled',
            value: 1,
          },
          {
            status: 'rejected',
            reason: 'bad',
          },
        ],
        hidden: false,
        kind: 'promise-settled',
      },
      {
        id: 'implement-promise-allsettled-1',
        label: 'Example 2',
        args: [[]],
        expected: [],
        hidden: false,
        kind: 'promise-settled',
      },
      {
        id: 'implement-promise-allsettled-2',
        label: 'Edge case 1',
        args: [
          [
            {
              reject: 'a',
            },
            {
              reject: 'b',
            },
          ],
        ],
        expected: [
          {
            status: 'rejected',
            reason: 'a',
          },
          {
            status: 'rejected',
            reason: 'b',
          },
        ],
        hidden: true,
        kind: 'promise-settled',
      },
      {
        id: 'implement-promise-allsettled-3',
        label: 'Edge case 2',
        args: [
          [
            {
              value: 0,
            },
          ],
        ],
        expected: [
          {
            status: 'fulfilled',
            value: 0,
          },
        ],
        hidden: true,
        kind: 'promise-settled',
      },
    ],
    basic: {
      code: "function solve<T>(\n  inputs: (T | PromiseLike<T>)[],\n): Promise<PromiseSettledResult<Awaited<T>>[]> {\n  return Promise.all(\n    inputs.map((input) =>\n      Promise.resolve(input).then(\n        (value): PromiseFulfilledResult<Awaited<T>> => ({\n          status: 'fulfilled',\n          value,\n        }),\n        (reason: unknown): PromiseRejectedResult => ({\n          status: 'rejected',\n          reason,\n        }),\n      ),\n    ),\n  );\n}\n",
      steps: [
        'Convert every rejection into a fulfilled outcome record before collecting ordered results.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n) bookkeeping; waits for every input',
      space: 'O(n)',
      explanation:
        'Convert every rejection into a fulfilled outcome record before collecting ordered results. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @template T\n * @param {(T | PromiseLike<T>)[]} inputs\n * @returns {Promise<PromiseSettledResult<Awaited<T>>[]>}\n */\nfunction solve(inputs) {\n  return Promise.all(\n    inputs.map((input) =>\n      Promise.resolve(input).then(\n        /** @returns {PromiseFulfilledResult<Awaited<T>>} */\n        (value) => ({\n          status: 'fulfilled',\n          value,\n        }) /** @param {unknown} reason\n         * @returns {PromiseRejectedResult} */,\n        (reason) => ({\n          status: /** @type {'rejected'} */ ('rejected'),\n          reason,\n        }),\n      ),\n    ),\n  );\n}\n",
      stepsEs: [
        'Normaliza cada input con Promise.resolve.',
        'Transforma cada resolución en un objeto con status fulfilled y value.',
        'Transforma cada rechazo en un objeto con status rejected y reason.',
        'Promise.all reúne estos resultados ya capturados en el orden original, sin rechazar por el fallo de un input.',
      ],
      explanationEs:
        'Normaliza cada input con Promise.resolve. Promise.all reúne estos resultados ya capturados en el orden original, sin rechazar por el fallo de un input.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
        {
          name: 'map',
          purpose: 'Array.map applies a callback and preserves the index mapping.',
          purposeEs: 'Array.map aplica un callback y conserva la correspondencia de índices.',
        },
      ],
    },
    optimized: {
      code: "function solve<T>(\n  inputs: (T | PromiseLike<T>)[],\n): Promise<PromiseSettledResult<Awaited<T>>[]> {\n  return Promise.all(\n    inputs.map((input) =>\n      Promise.resolve(input).then(\n        (value): PromiseFulfilledResult<Awaited<T>> => ({\n          status: 'fulfilled',\n          value,\n        }),\n        (reason: unknown): PromiseRejectedResult => ({\n          status: 'rejected',\n          reason,\n        }),\n      ),\n    ),\n  );\n}\n",
      steps: [
        'Convert every rejection into a fulfilled outcome record before collecting ordered results.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n) bookkeeping; waits for every input',
      space: 'O(n)',
      explanation:
        'Convert every rejection into a fulfilled outcome record before collecting ordered results. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @template T\n * @param {(T | PromiseLike<T>)[]} inputs\n * @returns {Promise<PromiseSettledResult<Awaited<T>>[]>}\n */\nfunction solve(inputs) {\n  return Promise.all(\n    inputs.map((input) =>\n      Promise.resolve(input).then(\n        /** @returns {PromiseFulfilledResult<Awaited<T>>} */\n        (value) => ({\n          status: 'fulfilled',\n          value,\n        }) /** @param {unknown} reason\n         * @returns {PromiseRejectedResult} */,\n        (reason) => ({\n          status: /** @type {'rejected'} */ ('rejected'),\n          reason,\n        }),\n      ),\n    ),\n  );\n}\n",
      stepsEs: [
        'Normaliza cada input con Promise.resolve.',
        'Transforma cada resolución en un objeto con status fulfilled y value.',
        'Transforma cada rechazo en un objeto con status rejected y reason.',
        'Promise.all reúne estos resultados ya capturados en el orden original, sin rechazar por el fallo de un input.',
      ],
      explanationEs:
        'Normaliza cada input con Promise.resolve. Promise.all reúne estos resultados ya capturados en el orden original, sin rechazar por el fallo de un input.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
        {
          name: 'map',
          purpose: 'Array.map applies a callback and preserves the index mapping.',
          purposeEs: 'Array.map aplica un callback y conserva la correspondencia de índices.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Convert every rejection into a fulfilled outcome record before collecting ordered results.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(promises) {\n}\n',
    signature:
      'function solve<T>(inputs: (T | PromiseLike<T>)[]): Promise<PromiseSettledResult<Awaited<T>>[]>',
    starterJavascript:
      "/**\n * @template T\n * @param {(T | PromiseLike<T>)[]} inputs\n * @returns {Promise<PromiseSettledResult<Awaited<T>>[]>}\n */\nfunction solve(inputs) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-a-task-scheduler',
    slug: 'implement-a-task-scheduler',
    title: 'Implement a Task Scheduler',
    category: 'javascript',
    difficulty: 'Hard',
    minutes: 40,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Execute promise-returning task functions sequentially and return results in task order. Stop on rejection.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Do not start every task before awaiting. Invoke each function only after the previous task has settled.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Do not start every task before awaiting. Invoke each function only after the previous task has settled.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "async function solve<T>(\n  tasks: (() => Promise<T>)[],\n): Promise<T[]> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-a-task-scheduler-0',
        label: 'Example 1',
        args: [
          [
            {
              value: 1,
              delay: 2,
            },
            {
              value: 2,
              delay: 1,
            },
          ],
        ],
        expected: {
          values: [1, 2],
          peak: 1,
        },
        hidden: false,
        kind: 'scheduler',
      },
      {
        id: 'implement-a-task-scheduler-1',
        label: 'Example 2',
        args: [[]],
        expected: {
          values: [],
          peak: 0,
        },
        hidden: false,
        kind: 'scheduler',
      },
      {
        id: 'implement-a-task-scheduler-2',
        label: 'Edge case 1',
        args: [
          [
            {
              value: 0,
            },
          ],
        ],
        expected: {
          values: [0],
          peak: 1,
        },
        hidden: true,
        kind: 'scheduler',
      },
      {
        id: 'implement-a-task-scheduler-3',
        label: 'Edge case 2',
        args: [
          [
            {
              value: 1,
            },
            {
              value: 2,
            },
            {
              value: 3,
            },
          ],
        ],
        expected: {
          values: [1, 2, 3],
          peak: 1,
        },
        hidden: true,
        kind: 'scheduler',
      },
    ],
    basic: {
      code: 'async function solve<T>(\n  tasks: (() => Promise<T>)[],\n): Promise<T[]> {\n  const out: T[] = [];\n  for (const task of tasks) out.push(await task());\n  return out;\n}\n',
      steps: [
        'Do not start every task before awaiting.',
        'Invoke each function only after the previous task has settled.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n) bookkeeping + sum of task durations',
      space: 'O(n) output',
      explanation:
        'Do not start every task before awaiting. Invoke each function only after the previous task has settled. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {(() => Promise<T>)[]} tasks\n * @returns {Promise<T[]>}\n */\nasync function solve(tasks) {\n  /** @type {T[]} */\n  const out = [];\n  for (const task of tasks) out.push(await task());\n  return out;\n}\n',
      stepsEs: [
        'Recorre las tareas en su orden original.',
        'Ejecuta una tarea y espera su Promise antes de comenzar la siguiente.',
        'Agrega cada resultado al array de salida.',
        'La concurrencia máxima es uno; un rechazo detiene la secuencia y se propaga.',
      ],
      explanationEs:
        'Recorre las tareas en su orden original. La concurrencia máxima es uno; un rechazo detiene la secuencia y se propaga.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
      ],
    },
    optimized: {
      code: 'async function solve<T>(\n  tasks: (() => Promise<T>)[],\n): Promise<T[]> {\n  const out: T[] = [];\n  for (const task of tasks) out.push(await task());\n  return out;\n}\n',
      steps: [
        'Do not start every task before awaiting.',
        'Invoke each function only after the previous task has settled.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n) bookkeeping + sum of task durations',
      space: 'O(n) output',
      explanation:
        'Do not start every task before awaiting. Invoke each function only after the previous task has settled. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {(() => Promise<T>)[]} tasks\n * @returns {Promise<T[]>}\n */\nasync function solve(tasks) {\n  /** @type {T[]} */\n  const out = [];\n  for (const task of tasks) out.push(await task());\n  return out;\n}\n',
      stepsEs: [
        'Recorre las tareas en su orden original.',
        'Ejecuta una tarea y espera su Promise antes de comenzar la siguiente.',
        'Agrega cada resultado al array de salida.',
        'La concurrencia máxima es uno; un rechazo detiene la secuencia y se propaga.',
      ],
      explanationEs:
        'Recorre las tareas en su orden original. La concurrencia máxima es uno; un rechazo detiene la secuencia y se propaga.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Do not start every task before awaiting. Invoke each function only after the previous task has settled.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'async function solve(tasks) {\n}\n',
    signature: 'async function solve<T>(tasks: (() => Promise<T>)[]): Promise<T[]>',
    starterJavascript:
      "/**\n * @template T\n * @param {(() => Promise<T>)[]} tasks\n * @returns {Promise<T[]>}\n */\nasync function solve(tasks) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-a-simple-lru-cache',
    slug: 'implement-a-simple-lru-cache',
    title: 'Implement a Simple LRU Cache',
    category: 'javascript',
    difficulty: 'Hard',
    minutes: 40,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Return a cache with get(key) and put(key,value). get refreshes recency and returns null when absent; evict the least recently used key at capacity.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Map insertion order represents recency. Refresh a hit by deleting and reinserting, and evict the first key when capacity is exceeded.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Map insertion order represents recency. Refresh a hit by deleting and reinserting, and evict the first key when capacity is exceeded.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "interface LruCache {\n  get(key: string): number | null;\n  put(key: string, value: number): void;\n}\nfunction solve(capacity: number): LruCache {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-a-simple-lru-cache-0',
        label: 'Example 1',
        args: [
          2,
          [
            ['put', 'a', 1],
            ['put', 'b', 2],
            ['get', 'a'],
            ['put', 'c', 3],
            ['get', 'b'],
            ['get', 'c'],
          ],
        ],
        expected: [1, null, 3],
        hidden: false,
        kind: 'lru',
      },
      {
        id: 'implement-a-simple-lru-cache-1',
        label: 'Example 2',
        args: [
          0,
          [
            ['put', 'x', 1],
            ['get', 'x'],
          ],
        ],
        expected: [null],
        hidden: false,
        kind: 'lru',
      },
      {
        id: 'implement-a-simple-lru-cache-2',
        label: 'Edge case 1',
        args: [
          1,
          [
            ['put', 'a', 0],
            ['get', 'a'],
          ],
        ],
        expected: [0],
        hidden: true,
        kind: 'lru',
      },
      {
        id: 'implement-a-simple-lru-cache-3',
        label: 'Edge case 2',
        args: [
          1,
          [
            ['put', 'a', 1],
            ['put', 'a', 2],
            ['get', 'a'],
          ],
        ],
        expected: [2],
        hidden: true,
        kind: 'lru',
      },
    ],
    basic: {
      code: 'interface LruCache {\n  get(key: string): number | null;\n  put(key: string, value: number): void;\n}\nfunction solve(capacity: number): LruCache {\n  const entries = new Map<string, number>();\n  return {\n    get(key: string): number | null {\n      if (!entries.has(key)) return null;\n      const value = entries.get(key)!;\n      entries.delete(key);\n      entries.set(key, value);\n      return value;\n    },\n    put(key: string, value: number): void {\n      if (capacity <= 0) return;\n      entries.delete(key);\n      entries.set(key, value);\n      if (entries.size > capacity)\n        entries.delete(entries.keys().next().value!);\n    },\n  };\n}\n',
      steps: [
        'Map insertion order represents recency.',
        'Refresh a hit by deleting and reinserting, and evict the first key when capacity is exceeded.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'Expected O(1) get/put',
      space: 'O(capacity)',
      explanation:
        'Map insertion order represents recency. Refresh a hit by deleting and reinserting, and evict the first key when capacity is exceeded. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ get(key: string): number | null; put(key: string, value: number): void }} LruCache\n */\n/**\n * @param {number} capacity\n * @returns {LruCache}\n */\nfunction solve(capacity) {\n  const entries = new Map();\n  return {\n    /** @param {string} key\n     * @returns {number | null} */\n    get(key) {\n      if (!entries.has(key)) return null;\n      const value = entries.get(key);\n      entries.delete(key);\n      entries.set(key, value);\n      return value;\n    },\n    /** @param {string} key\n     * @param {number} value\n     * @returns {void} */\n    put(key, value) {\n      if (capacity <= 0) return;\n      entries.delete(key);\n      entries.set(key, value);\n      if (entries.size > capacity)\n        entries.delete(entries.keys().next().value);\n    },\n  };\n}\n',
      stepsEs: [
        'Un Map conserva el orden de uso de las claves.',
        'get devuelve null si no existe la clave; si existe, la elimina y la reinserta para marcarla como reciente.',
        'put actualiza o inserta la clave y evita guardar elementos con capacidad no positiva.',
        'Si se supera capacity, elimina la primera clave: es la menos recientemente usada.',
      ],
      explanationEs:
        'Un Map conserva el orden de uso de las claves. Si se supera capacity, elimina la primera clave: es la menos recientemente usada.',
      structures: [
        {
          name: 'Map<string, number> · entries',
          purpose: 'Uses insertion order to track least-recently used keys.',
          purposeEs: 'Usa el orden de inserción para identificar la clave menos reciente.',
        },
      ],
    },
    optimized: {
      code: 'interface LruCache {\n  get(key: string): number | null;\n  put(key: string, value: number): void;\n}\nfunction solve(capacity: number): LruCache {\n  const entries = new Map<string, number>();\n  return {\n    get(key: string): number | null {\n      if (!entries.has(key)) return null;\n      const value = entries.get(key)!;\n      entries.delete(key);\n      entries.set(key, value);\n      return value;\n    },\n    put(key: string, value: number): void {\n      if (capacity <= 0) return;\n      entries.delete(key);\n      entries.set(key, value);\n      if (entries.size > capacity)\n        entries.delete(entries.keys().next().value!);\n    },\n  };\n}\n',
      steps: [
        'Map insertion order represents recency.',
        'Refresh a hit by deleting and reinserting, and evict the first key when capacity is exceeded.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(1) get/put',
      space: 'O(capacity)',
      explanation:
        'Map insertion order represents recency. Refresh a hit by deleting and reinserting, and evict the first key when capacity is exceeded. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ get(key: string): number | null; put(key: string, value: number): void }} LruCache\n */\n/**\n * @param {number} capacity\n * @returns {LruCache}\n */\nfunction solve(capacity) {\n  const entries = new Map();\n  return {\n    /** @param {string} key\n     * @returns {number | null} */\n    get(key) {\n      if (!entries.has(key)) return null;\n      const value = entries.get(key);\n      entries.delete(key);\n      entries.set(key, value);\n      return value;\n    },\n    /** @param {string} key\n     * @param {number} value\n     * @returns {void} */\n    put(key, value) {\n      if (capacity <= 0) return;\n      entries.delete(key);\n      entries.set(key, value);\n      if (entries.size > capacity)\n        entries.delete(entries.keys().next().value);\n    },\n  };\n}\n',
      stepsEs: [
        'Un Map conserva el orden de uso de las claves.',
        'get devuelve null si no existe la clave; si existe, la elimina y la reinserta para marcarla como reciente.',
        'put actualiza o inserta la clave y evita guardar elementos con capacidad no positiva.',
        'Si se supera capacity, elimina la primera clave: es la menos recientemente usada.',
      ],
      explanationEs:
        'Un Map conserva el orden de uso de las claves. Si se supera capacity, elimina la primera clave: es la menos recientemente usada.',
      structures: [
        {
          name: 'Map<string, number> · entries',
          purpose: 'Uses insertion order to track least-recently used keys.',
          purposeEs: 'Usa el orden de inserción para identificar la clave menos reciente.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Map insertion order represents recency. Refresh a hit by deleting and reinserting, and evict the first key when capacity is exceeded.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(capacity) {\n}\n',
    signature: 'function solve(capacity: number): LruCache',
    starterJavascript:
      "/**\n * @typedef {{ get(key: string): number | null; put(key: string, value: number): void }} LruCache\n */\n/**\n * @param {number} capacity\n * @returns {LruCache}\n */\nfunction solve(capacity) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'async-request-concurrency-limit',
    slug: 'async-request-concurrency-limit',
    title: 'Async Request Concurrency Limit',
    category: 'javascript',
    difficulty: 'Hard',
    minutes: 40,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Run task functions with at most limit concurrent operations, preserving result order. limit is a positive integer.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. A bounded number of workers claim indices and await tasks. Store by claimed index, not completion order.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'A bounded number of workers claim indices and await tasks. Store by claimed index, not completion order.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "async function solve<T>(\n  tasks: (() => Promise<T>)[],\n  limit: number,\n): Promise<T[]> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'async-request-concurrency-limit-0',
        label: 'Example 1',
        args: [
          [
            {
              value: 1,
              delay: 5,
            },
            {
              value: 2,
              delay: 1,
            },
            {
              value: 3,
              delay: 1,
            },
          ],
          2,
        ],
        expected: {
          values: [1, 2, 3],
          peak: 2,
        },
        hidden: false,
        kind: 'concurrency',
      },
      {
        id: 'async-request-concurrency-limit-1',
        label: 'Example 2',
        args: [[], 3],
        expected: {
          values: [],
          peak: 0,
        },
        hidden: false,
        kind: 'concurrency',
      },
      {
        id: 'async-request-concurrency-limit-2',
        label: 'Edge case 1',
        args: [
          [
            {
              value: 1,
            },
            {
              value: 2,
            },
          ],
          1,
        ],
        expected: {
          values: [1, 2],
          peak: 1,
        },
        hidden: true,
        kind: 'concurrency',
      },
      {
        id: 'async-request-concurrency-limit-3',
        label: 'Edge case 2',
        args: [
          [
            {
              value: 4,
            },
          ],
          5,
        ],
        expected: {
          values: [4],
          peak: 1,
        },
        hidden: true,
        kind: 'concurrency',
      },
    ],
    basic: {
      code: 'async function solve<T>(\n  tasks: (() => Promise<T>)[],\n  limit: number,\n): Promise<T[]> {\n  const results: T[] = new Array(tasks.length);\n  let next = 0;\n  async function worker(): Promise<void> {\n    while (next < tasks.length) {\n      const index = next++;\n      results[index] = await tasks[index]();\n    }\n  }\n  await Promise.all(\n    Array.from(\n      { length: Math.min(limit, tasks.length) },\n      worker,\n    ),\n  );\n  return results;\n}\n',
      steps: [
        'A bounded number of workers claim indices and await tasks.',
        'Store by claimed index, not completion order.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n) bookkeeping; elapsed time depends on limit/durations',
      space: 'O(n) output + O(limit) workers',
      explanation:
        'A bounded number of workers claim indices and await tasks. Store by claimed index, not completion order. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {(() => Promise<T>)[]} tasks\n * @param {number} limit\n * @returns {Promise<T[]>}\n */\nasync function solve(tasks, limit) {\n  /** @type {T[]} */\n  const results = new Array(tasks.length);\n  let next = 0;\n  /** @returns {Promise<void>} */\n  async function worker() {\n    while (next < tasks.length) {\n      const index = next++;\n      results[index] = await tasks[index]();\n    }\n  }\n  await Promise.all(\n    Array.from(\n      { length: Math.min(limit, tasks.length) },\n      worker,\n    ),\n  );\n  return results;\n}\n',
      stepsEs: [
        'Crea hasta limit workers asíncronos, nunca más que el número de tareas.',
        'Cada worker toma un índice único de next antes de esperar la tarea.',
        'Guarda cada resultado en el índice de entrada; los tiempos de finalización no cambian el orden.',
        'Espera a todos los workers con Promise.all. El contrato requiere un limit entero positivo.',
      ],
      explanationEs:
        'Crea hasta limit workers asíncronos, nunca más que el número de tareas. Espera a todos los workers con Promise.all. El contrato requiere un limit entero positivo.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
        {
          name: 'Array.from',
          purpose: 'Creates an array from an iterable or string code points.',
          purposeEs:
            'Crea un array a partir de un iterable o de los puntos de código de un string.',
        },
      ],
    },
    optimized: {
      code: 'async function solve<T>(\n  tasks: (() => Promise<T>)[],\n  limit: number,\n): Promise<T[]> {\n  const results: T[] = new Array(tasks.length);\n  let next = 0;\n  async function worker(): Promise<void> {\n    while (next < tasks.length) {\n      const index = next++;\n      results[index] = await tasks[index]();\n    }\n  }\n  await Promise.all(\n    Array.from(\n      { length: Math.min(limit, tasks.length) },\n      worker,\n    ),\n  );\n  return results;\n}\n',
      steps: [
        'A bounded number of workers claim indices and await tasks.',
        'Store by claimed index, not completion order.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n) bookkeeping; elapsed time depends on limit/durations',
      space: 'O(n) output + O(limit) workers',
      explanation:
        'A bounded number of workers claim indices and await tasks. Store by claimed index, not completion order. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {(() => Promise<T>)[]} tasks\n * @param {number} limit\n * @returns {Promise<T[]>}\n */\nasync function solve(tasks, limit) {\n  /** @type {T[]} */\n  const results = new Array(tasks.length);\n  let next = 0;\n  /** @returns {Promise<void>} */\n  async function worker() {\n    while (next < tasks.length) {\n      const index = next++;\n      results[index] = await tasks[index]();\n    }\n  }\n  await Promise.all(\n    Array.from(\n      { length: Math.min(limit, tasks.length) },\n      worker,\n    ),\n  );\n  return results;\n}\n',
      stepsEs: [
        'Crea hasta limit workers asíncronos, nunca más que el número de tareas.',
        'Cada worker toma un índice único de next antes de esperar la tarea.',
        'Guarda cada resultado en el índice de entrada; los tiempos de finalización no cambian el orden.',
        'Espera a todos los workers con Promise.all. El contrato requiere un limit entero positivo.',
      ],
      explanationEs:
        'Crea hasta limit workers asíncronos, nunca más que el número de tareas. Espera a todos los workers con Promise.all. El contrato requiere un limit entero positivo.',
      structures: [
        {
          name: 'Promise',
          purpose: 'Represents asynchronous results and propagates rejection.',
          purposeEs: 'Representa resultados asíncronos y permite propagar rechazos.',
        },
        {
          name: 'Array.from',
          purpose: 'Creates an array from an iterable or string code points.',
          purposeEs:
            'Crea un array a partir de un iterable o de los puntos de código de un string.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'A bounded number of workers claim indices and await tasks. Store by claimed index, not completion order.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'async function solve(tasks, limit) {\n}\n',
    signature: 'async function solve<T>(tasks: (() => Promise<T>)[], limit: number): Promise<T[]>',
    starterJavascript:
      "/**\n * @template T\n * @param {(() => Promise<T>)[]} tasks\n * @param {number} limit\n * @returns {Promise<T[]>}\n */\nasync function solve(tasks, limit) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'transform-a-flat-array-into-a-tree',
    slug: 'transform-a-flat-array-into-a-tree',
    title: 'Transform a Flat Array into a Tree',
    category: 'javascript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Build a forest from unique id/parentId records. null parents and missing parents become roots; preserve input order and add children arrays. Inputs contain no cycles.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Create every node first, then attach it in a second pass. This supports parents that appear after their children.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Create every node first, then attach it in a second pass',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "interface FlatNode {\n  id: number;\n  parentId: number | null;\n  [key: string]: unknown;\n}\ninterface TreeNode extends FlatNode {\n  children: TreeNode[];\n}\nfunction solve(items: FlatNode[]): TreeNode[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'transform-a-flat-array-into-a-tree-0',
        label: 'Example 1',
        args: [
          [
            {
              id: 1,
              parentId: null,
            },
            {
              id: 2,
              parentId: 1,
            },
          ],
        ],
        expected: [
          {
            id: 1,
            parentId: null,
            children: [
              {
                id: 2,
                parentId: 1,
                children: [],
              },
            ],
          },
        ],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'transform-a-flat-array-into-a-tree-1',
        label: 'Example 2',
        args: [[]],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'transform-a-flat-array-into-a-tree-2',
        label: 'Edge case 1',
        args: [
          [
            {
              id: 0,
              parentId: null,
            },
            {
              id: 1,
              parentId: 0,
            },
          ],
        ],
        expected: [
          {
            id: 0,
            parentId: null,
            children: [
              {
                id: 1,
                parentId: 0,
                children: [],
              },
            ],
          },
        ],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'transform-a-flat-array-into-a-tree-3',
        label: 'Edge case 2',
        args: [
          [
            {
              id: 2,
              parentId: 99,
            },
          ],
        ],
        expected: [
          {
            id: 2,
            parentId: 99,
            children: [],
          },
        ],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'interface FlatNode {\n  id: number;\n  parentId: number | null;\n  [key: string]: unknown;\n}\ninterface TreeNode extends FlatNode {\n  children: TreeNode[];\n}\nfunction solve(items: FlatNode[]): TreeNode[] {\n  const nodes = new Map<number, TreeNode>(\n    items.map((item) => [item.id, { ...item, children: [] }]),\n  );\n  const roots: TreeNode[] = [];\n  for (const item of items) {\n    const node = nodes.get(item.id)!;\n    const parent =\n      item.parentId === null\n        ? undefined\n        : nodes.get(item.parentId);\n    if (parent) parent.children.push(node);\n    else roots.push(node);\n  }\n  return roots;\n}\n',
      steps: [
        'Create every node first, then attach it in a second pass.',
        'This supports parents that appear after their children.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'Expected O(n)',
      space: 'O(n)',
      explanation:
        'Create every node first, then attach it in a second pass. This supports parents that appear after their children. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ id: number; parentId: number | null; [key: string]: unknown }} FlatNode\n */\n/**\n * @typedef {FlatNode & { children: TreeNode[] }} TreeNode\n */\n/**\n * @param {FlatNode[]} items\n * @returns {TreeNode[]}\n */\nfunction solve(items) {\n  const nodes = new Map(\n    items.map((item) => [item.id, { ...item, children: [] }]),\n  );\n  /** @type {TreeNode[]} */\n  const roots = [];\n  for (const item of items) {\n    const node = nodes.get(item.id);\n    const parent =\n      item.parentId === null\n        ? undefined\n        : nodes.get(item.parentId);\n    if (parent) parent.children.push(node);\n    else roots.push(node);\n  }\n  return roots;\n}\n',
      stepsEs: [
        'Crea un nodo nuevo por ID y un array children para cada nodo.',
        'En un segundo recorrido, busca el padre por parentId.',
        'Si existe, agrega el nodo a sus children; si no existe o parentId es null, úsalo como raíz.',
        'Los dos recorridos permiten que el padre aparezca después del hijo. El contrato excluye ciclos y exige IDs únicos.',
      ],
      explanationEs:
        'Crea un nodo nuevo por ID y un array children para cada nodo. Los dos recorridos permiten que el padre aparezca después del hijo. El contrato excluye ciclos y exige IDs únicos.',
      structures: [
        {
          name: 'Map<number, TreeNode> · nodes',
          purpose: 'Finds parent/child nodes by ID without rescanning the input.',
          purposeEs: 'Localiza nodos por ID sin volver a recorrer toda la entrada.',
        },
        {
          name: 'map',
          purpose: 'Array.map applies a callback and preserves the index mapping.',
          purposeEs: 'Array.map aplica un callback y conserva la correspondencia de índices.',
        },
      ],
    },
    optimized: {
      code: 'interface FlatNode {\n  id: number;\n  parentId: number | null;\n  [key: string]: unknown;\n}\ninterface TreeNode extends FlatNode {\n  children: TreeNode[];\n}\nfunction solve(items: FlatNode[]): TreeNode[] {\n  const nodes = new Map<number, TreeNode>(\n    items.map((item) => [item.id, { ...item, children: [] }]),\n  );\n  const roots: TreeNode[] = [];\n  for (const item of items) {\n    const node = nodes.get(item.id)!;\n    const parent =\n      item.parentId === null\n        ? undefined\n        : nodes.get(item.parentId);\n    if (parent) parent.children.push(node);\n    else roots.push(node);\n  }\n  return roots;\n}\n',
      steps: [
        'Create every node first, then attach it in a second pass.',
        'This supports parents that appear after their children.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'Expected O(n)',
      space: 'O(n)',
      explanation:
        'Create every node first, then attach it in a second pass. This supports parents that appear after their children. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ id: number; parentId: number | null; [key: string]: unknown }} FlatNode\n */\n/**\n * @typedef {FlatNode & { children: TreeNode[] }} TreeNode\n */\n/**\n * @param {FlatNode[]} items\n * @returns {TreeNode[]}\n */\nfunction solve(items) {\n  const nodes = new Map(\n    items.map((item) => [item.id, { ...item, children: [] }]),\n  );\n  /** @type {TreeNode[]} */\n  const roots = [];\n  for (const item of items) {\n    const node = nodes.get(item.id);\n    const parent =\n      item.parentId === null\n        ? undefined\n        : nodes.get(item.parentId);\n    if (parent) parent.children.push(node);\n    else roots.push(node);\n  }\n  return roots;\n}\n',
      stepsEs: [
        'Crea un nodo nuevo por ID y un array children para cada nodo.',
        'En un segundo recorrido, busca el padre por parentId.',
        'Si existe, agrega el nodo a sus children; si no existe o parentId es null, úsalo como raíz.',
        'Los dos recorridos permiten que el padre aparezca después del hijo. El contrato excluye ciclos y exige IDs únicos.',
      ],
      explanationEs:
        'Crea un nodo nuevo por ID y un array children para cada nodo. Los dos recorridos permiten que el padre aparezca después del hijo. El contrato excluye ciclos y exige IDs únicos.',
      structures: [
        {
          name: 'Map<number, TreeNode> · nodes',
          purpose: 'Finds parent/child nodes by ID without rescanning the input.',
          purposeEs: 'Localiza nodos por ID sin volver a recorrer toda la entrada.',
        },
        {
          name: 'map',
          purpose: 'Array.map applies a callback and preserves the index mapping.',
          purposeEs: 'Array.map aplica un callback y conserva la correspondencia de índices.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Create every node first, then attach it in a second pass. This supports parents that appear after their children.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve(input) {\n  // Write your solution here.\n}\n',
    signature: 'function solve(items: FlatNode[]): TreeNode[]',
    starterJavascript:
      "/**\n * @typedef {{ id: number; parentId: number | null; [key: string]: unknown }} FlatNode\n */\n/**\n * @typedef {FlatNode & { children: TreeNode[] }} TreeNode\n */\n/**\n * @param {FlatNode[]} items\n * @returns {TreeNode[]}\n */\nfunction solve(items) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'implement-an-observable',
    slug: 'implement-an-observable',
    title: 'Implement an Observable',
    category: 'javascript',
    difficulty: 'Hard',
    minutes: 40,
    mode: 'function',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Return an Observable class whose constructor accepts a producer and whose subscribe accepts next/error/complete callbacks and returns an unsubscribe handle.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Protect observers after termination and run the producer teardown exactly once. Synchronous completion can happen before the teardown is returned.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty or minimal input.',
      'Repeated values, ordering ties and boundary values.',
      'Unexpected rejection or cancellation when the exercise is asynchronous.',
    ],
    hints: [
      'Protect observers after termination and run the producer teardown exactly once. Synchronous completion can happen before the teardown is returned.',
      'Preserve arguments, ordering and cleanup behavior.',
      'Test the boundary at exactly the configured delay or concurrency limit.',
    ],
    starter:
      "interface Observer<T> {\n  next?(value: T): void;\n  error?(error: unknown): void;\n  complete?(): void;\n}\ntype Producer<T> = (\n  observer: Required<Observer<T>>,\n) => void | (() => void);\ninterface Subscription {\n  unsubscribe(): void;\n}\ninterface StudyObservable<T> {\n  subscribe(observer: Observer<T>): Subscription;\n}\ntype ObservableConstructor = new <T>(\n  producer: Producer<T>,\n) => StudyObservable<T>;\nfunction solve(): ObservableConstructor {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'implement-an-observable-0',
        label: 'Example 1',
        args: [[1, 2], true],
        expected: {
          values: [1, 2],
          completed: true,
          cleaned: true,
        },
        hidden: false,
        kind: 'observable',
      },
      {
        id: 'implement-an-observable-1',
        label: 'Example 2',
        args: [[], true],
        expected: {
          values: [],
          completed: true,
          cleaned: true,
        },
        hidden: false,
        kind: 'observable',
      },
      {
        id: 'implement-an-observable-2',
        label: 'Edge case 1',
        args: [[0], false],
        expected: {
          values: [0],
          completed: false,
          cleaned: true,
        },
        hidden: true,
        kind: 'observable',
      },
      {
        id: 'implement-an-observable-3',
        label: 'Edge case 2',
        args: [['a'], true],
        expected: {
          values: ['a'],
          completed: true,
          cleaned: true,
        },
        hidden: true,
        kind: 'observable',
      },
    ],
    basic: {
      code: "interface Observer<T> {\n  next?(value: T): void;\n  error?(error: unknown): void;\n  complete?(): void;\n}\ntype Producer<T> = (\n  observer: Required<Observer<T>>,\n) => void | (() => void);\ninterface Subscription {\n  unsubscribe(): void;\n}\ninterface StudyObservable<T> {\n  subscribe(observer: Observer<T>): Subscription;\n}\ntype ObservableConstructor = new <T>(\n  producer: Producer<T>,\n) => StudyObservable<T>;\nfunction solve(): ObservableConstructor {\n  return class LocalObservable<\n    T,\n  > implements StudyObservable<T> {\n    constructor(private readonly producer: Producer<T>) {}\n    subscribe(observer: Observer<T>): Subscription {\n      let closed = false;\n      let cleanup: () => void = () => {};\n      const safe: Required<Observer<T>> = {\n        next: (value: T): void => {\n          if (!closed) observer.next?.(value);\n        },\n        error: (error: unknown): void => {\n          if (!closed) {\n            closed = true;\n            observer.error?.(error);\n            cleanup();\n          }\n        },\n        complete: (): void => {\n          if (!closed) {\n            closed = true;\n            observer.complete?.();\n            cleanup();\n          }\n        },\n      };\n      const teardown = this.producer(safe);\n      cleanup =\n        typeof teardown === 'function' ? teardown : () => {};\n      if (closed) cleanup();\n      return {\n        unsubscribe(): void {\n          if (!closed) {\n            closed = true;\n            cleanup();\n          }\n        },\n      };\n    }\n  };\n}\n",
      steps: [
        'Protect observers after termination and run the producer teardown exactly once.',
        'Synchronous completion can happen before the teardown is returned.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(1) subscription bookkeeping; producer cost varies',
      space: 'Producer-dependent',
      explanation:
        'Protect observers after termination and run the producer teardown exactly once. Synchronous completion can happen before the teardown is returned. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @template T\n * @typedef {{ next?(value: T): void; error?(error: unknown): void; complete?(): void }} Observer\n */\n/**\n * @template T\n * @typedef {( observer: Required<Observer<T>>) => void | (() => void)} Producer\n */\n/**\n * @typedef {{ unsubscribe(): void }} Subscription\n */\n/**\n * @template T\n * @typedef {{ subscribe(observer: Observer<T>): Subscription }} StudyObservable\n */\n/**\n * @typedef {new <T>( producer: Producer<T>) => StudyObservable<T>} ObservableConstructor\n */\n/**\n * @returns {ObservableConstructor}\n */\nfunction solve() {\n  return (\n    /** @template T */\n    class LocalObservable {\n      producer;\n      /** @param {Producer<T>} producer */\n      constructor(producer) {\n        this.producer = producer;\n      }\n      /** @param {Observer<T>} observer\n       * @returns {Subscription} */\n      subscribe(observer) {\n        let closed = false;\n        /** @type {() => void} */\n        let cleanup = () => {};\n        /** @type {Required<Observer<T>>} */\n        const safe = {\n          /** @param {T} value\n           * @returns {void} */\n          next: (value) => {\n            if (!closed) observer.next?.(value);\n          },\n          /** @param {unknown} error\n           * @returns {void} */\n          error: (error) => {\n            if (!closed) {\n              closed = true;\n              observer.error?.(error);\n              cleanup();\n            }\n          },\n          /** @returns {void} */\n          complete: () => {\n            if (!closed) {\n              closed = true;\n              observer.complete?.();\n              cleanup();\n            }\n          },\n        };\n        const teardown = this.producer(safe);\n        cleanup =\n          typeof teardown === 'function' ? teardown : () => {};\n        if (closed) cleanup();\n        return {\n          /** @returns {void} */\n          unsubscribe() {\n            if (!closed) {\n              closed = true;\n              cleanup();\n            }\n          },\n        };\n      }\n    }\n  );\n}\n",
      stepsEs: [
        'La clase recibe una función producer que inicia el trabajo al suscribirse.',
        'subscribe crea un observer seguro y una bandera closed.',
        'next solo entrega valores mientras la suscripción está abierta; error y complete la cierran.',
        'unsubscribe ejecuta el cleanup una sola vez. Si el producer completa síncronamente, el cleanup se ejecuta después de recibirlo.',
      ],
      explanationEs:
        'La clase recibe una función producer que inicia el trabajo al suscribirse. unsubscribe ejecuta el cleanup una sola vez. Si el producer completa síncronamente, el cleanup se ejecuta después de recibirlo.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: "interface Observer<T> {\n  next?(value: T): void;\n  error?(error: unknown): void;\n  complete?(): void;\n}\ntype Producer<T> = (\n  observer: Required<Observer<T>>,\n) => void | (() => void);\ninterface Subscription {\n  unsubscribe(): void;\n}\ninterface StudyObservable<T> {\n  subscribe(observer: Observer<T>): Subscription;\n}\ntype ObservableConstructor = new <T>(\n  producer: Producer<T>,\n) => StudyObservable<T>;\nfunction solve(): ObservableConstructor {\n  return class LocalObservable<\n    T,\n  > implements StudyObservable<T> {\n    constructor(private readonly producer: Producer<T>) {}\n    subscribe(observer: Observer<T>): Subscription {\n      let closed = false;\n      let cleanup: () => void = () => {};\n      const safe: Required<Observer<T>> = {\n        next: (value: T): void => {\n          if (!closed) observer.next?.(value);\n        },\n        error: (error: unknown): void => {\n          if (!closed) {\n            closed = true;\n            observer.error?.(error);\n            cleanup();\n          }\n        },\n        complete: (): void => {\n          if (!closed) {\n            closed = true;\n            observer.complete?.();\n            cleanup();\n          }\n        },\n      };\n      const teardown = this.producer(safe);\n      cleanup =\n        typeof teardown === 'function' ? teardown : () => {};\n      if (closed) cleanup();\n      return {\n        unsubscribe(): void {\n          if (!closed) {\n            closed = true;\n            cleanup();\n          }\n        },\n      };\n    }\n  };\n}\n",
      steps: [
        'Protect observers after termination and run the producer teardown exactly once.',
        'Synchronous completion can happen before the teardown is returned.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(1) subscription bookkeeping; producer cost varies',
      space: 'Producer-dependent',
      explanation:
        'Protect observers after termination and run the producer teardown exactly once. Synchronous completion can happen before the teardown is returned. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @template T\n * @typedef {{ next?(value: T): void; error?(error: unknown): void; complete?(): void }} Observer\n */\n/**\n * @template T\n * @typedef {( observer: Required<Observer<T>>) => void | (() => void)} Producer\n */\n/**\n * @typedef {{ unsubscribe(): void }} Subscription\n */\n/**\n * @template T\n * @typedef {{ subscribe(observer: Observer<T>): Subscription }} StudyObservable\n */\n/**\n * @typedef {new <T>( producer: Producer<T>) => StudyObservable<T>} ObservableConstructor\n */\n/**\n * @returns {ObservableConstructor}\n */\nfunction solve() {\n  return (\n    /** @template T */\n    class LocalObservable {\n      producer;\n      /** @param {Producer<T>} producer */\n      constructor(producer) {\n        this.producer = producer;\n      }\n      /** @param {Observer<T>} observer\n       * @returns {Subscription} */\n      subscribe(observer) {\n        let closed = false;\n        /** @type {() => void} */\n        let cleanup = () => {};\n        /** @type {Required<Observer<T>>} */\n        const safe = {\n          /** @param {T} value\n           * @returns {void} */\n          next: (value) => {\n            if (!closed) observer.next?.(value);\n          },\n          /** @param {unknown} error\n           * @returns {void} */\n          error: (error) => {\n            if (!closed) {\n              closed = true;\n              observer.error?.(error);\n              cleanup();\n            }\n          },\n          /** @returns {void} */\n          complete: () => {\n            if (!closed) {\n              closed = true;\n              observer.complete?.();\n              cleanup();\n            }\n          },\n        };\n        const teardown = this.producer(safe);\n        cleanup =\n          typeof teardown === 'function' ? teardown : () => {};\n        if (closed) cleanup();\n        return {\n          /** @returns {void} */\n          unsubscribe() {\n            if (!closed) {\n              closed = true;\n              cleanup();\n            }\n          },\n        };\n      }\n    }\n  );\n}\n",
      stepsEs: [
        'La clase recibe una función producer que inicia el trabajo al suscribirse.',
        'subscribe crea un observer seguro y una bandera closed.',
        'next solo entrega valores mientras la suscripción está abierta; error y complete la cierran.',
        'unsubscribe ejecuta el cleanup una sola vez. Si el producer completa síncronamente, el cleanup se ejecuta después de recibirlo.',
      ],
      explanationEs:
        'La clase recibe una función producer que inicia el trabajo al suscribirse. unsubscribe ejecuta el cleanup una sola vez. Si el producer completa síncronamente, el cleanup se ejecuta después de recibirlo.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Protect observers after termination and run the producer teardown exactly once. Synchronous completion can happen before the teardown is returned.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'javascript',
    legacyStarter: 'function solve() {\n  // Return your Observable class.\n}\n',
    signature: 'function solve(): ObservableConstructor',
    starterJavascript:
      "/**\n * @template T\n * @typedef {{ next?(value: T): void; error?(error: unknown): void; complete?(): void }} Observer\n */\n/**\n * @template T\n * @typedef {( observer: Required<Observer<T>>) => void | (() => void)} Producer\n */\n/**\n * @typedef {{ unsubscribe(): void }} Subscription\n */\n/**\n * @template T\n * @typedef {{ subscribe(observer: Observer<T>): Subscription }} StudyObservable\n */\n/**\n * @typedef {new <T>( producer: Producer<T>) => StudyObservable<T>} ObservableConstructor\n */\n/**\n * @returns {ObservableConstructor}\n */\nfunction solve() {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'build-a-registration-form',
    slug: 'build-a-registration-form',
    title: 'Build a Registration Form',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Build accessible name/email/password fields, validation feedback and an explicit submit action. Do not send credentials to an invented backend.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Build the registration state and validators.\n',
    tests: [],
    basic: {
      code: "// app.ts\nimport { Component, signal } from '@angular/core';\nimport {\n  form,\n  required,\n  email,\n  FormField,\n} from '@angular/forms/signals';\n@Component({\n  selector: 'app-root',\n  imports: [FormField],\n  templateUrl: './app.html',\n})\nexport class App {\n  readonly values = signal({\n    name: '',\n    email: '',\n    password: '',\n  });\n  readonly fields = form(this.values, (p) => {\n    required(p.name);\n    required(p.email);\n    email(p.email);\n    required(p.password);\n  });\n  readonly saved = signal(false);\n  save() {\n    if (this.fields().valid()) this.saved.set(true);\n  }\n}\n\n// app.html\n<form>\n  <label>Name<input [formField]=\"fields.name\" /></label\n  ><label\n    >Email<input\n      type=\"email\"\n      [formField]=\"fields.email\" /></label\n  ><label\n    >Password<input\n      type=\"password\"\n      [formField]=\"fields.password\" /></label\n  ><button\n    type=\"button\"\n    (click)=\"save()\"\n    [disabled]=\"!fields().valid()\"\n  >\n    Register\n  </button>\n  @if (saved()) {\n    <p role=\"status\">Registration validated locally.</p>\n  }\n</form>\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'app.ts':
          "import { Component, signal } from '@angular/core';\nimport {\n  form,\n  required,\n  email,\n  FormField,\n} from '@angular/forms/signals';\n@Component({\n  selector: 'app-root',\n  imports: [FormField],\n  templateUrl: './app.html',\n})\nexport class App {\n  readonly values = signal({\n    name: '',\n    email: '',\n    password: '',\n  });\n  readonly fields = form(this.values, (p) => {\n    required(p.name);\n    required(p.email);\n    email(p.email);\n    required(p.password);\n  });\n  readonly saved = signal(false);\n  save() {\n    if (this.fields().valid()) this.saved.set(true);\n  }\n}\n",
        'app.html':
          '<form>\n  <label>Name<input [formField]="fields.name" /></label\n  ><label\n    >Email<input\n      type="email"\n      [formField]="fields.email" /></label\n  ><label\n    >Password<input\n      type="password"\n      [formField]="fields.password" /></label\n  ><button\n    type="button"\n    (click)="save()"\n    [disabled]="!fields().valid()"\n  >\n    Register\n  </button>\n  @if (saved()) {\n    <p role="status">Registration validated locally.</p>\n  }\n</form>\n',
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Each input has a visible label and correct input type.',
        'Invalid email and empty required fields prevent submit.',
        'Submission has an explicit button handler and visible feedback.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// app.ts\nimport { Component, signal } from '@angular/core';\nimport {\n  form,\n  required,\n  email,\n  FormField,\n} from '@angular/forms/signals';\n@Component({\n  selector: 'app-root',\n  imports: [FormField],\n  templateUrl: './app.html',\n})\nexport class App {\n  readonly values = signal({\n    name: '',\n    email: '',\n    password: '',\n  });\n  readonly fields = form(this.values, (p) => {\n    required(p.name);\n    required(p.email);\n    email(p.email);\n    required(p.password);\n  });\n  readonly saved = signal(false);\n  save() {\n    if (this.fields().valid()) this.saved.set(true);\n  }\n}\n\n// app.html\n<form>\n  <label>Name<input [formField]=\"fields.name\" /></label\n  ><label\n    >Email<input\n      type=\"email\"\n      [formField]=\"fields.email\" /></label\n  ><label\n    >Password<input\n      type=\"password\"\n      [formField]=\"fields.password\" /></label\n  ><button\n    type=\"button\"\n    (click)=\"save()\"\n    [disabled]=\"!fields().valid()\"\n  >\n    Register\n  </button>\n  @if (saved()) {\n    <p role=\"status\">Registration validated locally.</p>\n  }\n</form>\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'app.ts':
          "import { Component, signal } from '@angular/core';\nimport {\n  form,\n  required,\n  email,\n  FormField,\n} from '@angular/forms/signals';\n@Component({\n  selector: 'app-root',\n  imports: [FormField],\n  templateUrl: './app.html',\n})\nexport class App {\n  readonly values = signal({\n    name: '',\n    email: '',\n    password: '',\n  });\n  readonly fields = form(this.values, (p) => {\n    required(p.name);\n    required(p.email);\n    email(p.email);\n    required(p.password);\n  });\n  readonly saved = signal(false);\n  save() {\n    if (this.fields().valid()) this.saved.set(true);\n  }\n}\n",
        'app.html':
          '<form>\n  <label>Name<input [formField]="fields.name" /></label\n  ><label\n    >Email<input\n      type="email"\n      [formField]="fields.email" /></label\n  ><label\n    >Password<input\n      type="password"\n      [formField]="fields.password" /></label\n  ><button\n    type="button"\n    (click)="save()"\n    [disabled]="!fields().valid()"\n  >\n    Register\n  </button>\n  @if (saved()) {\n    <p role="status">Registration validated locally.</p>\n  }\n</form>\n',
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Each input has a visible label and correct input type.',
        'Invalid email and empty required fields prevent submit.',
        'Submission has an explicit button handler and visible feedback.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'app.ts': '// Build the registration state and validators.\n',
      'app.html': '<!-- Add labeled controls and submit feedback. -->',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'Each input has a visible label and correct input type.',
      'Invalid email and empty required fields prevent submit.',
      'Submission has an explicit button handler and visible feedback.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Build accessible name/email/password fields, validation feedback and an explicit submit action. Do not send credentials to an invented backend. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'password-confirmation-validator',
    slug: 'password-confirmation-validator',
    title: 'Password Confirmation Validator',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Validate that password and confirmation match and display a cross-field error without mutating either field.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Implement a pure matching-password validator.\n',
    tests: [],
    basic: {
      code: "// validator.ts\nimport {\n  AbstractControl,\n  ValidationErrors,\n} from '@angular/forms';\nexport function passwordMatch(\n  control: AbstractControl,\n): ValidationErrors | null {\n  return control.get('password')?.value ===\n    control.get('confirm')?.value\n    ? null\n    : { passwordMismatch: true };\n}\n\n// app.ts\nimport { Component } from '@angular/core';\nimport {\n  FormControl,\n  FormGroup,\n  ReactiveFormsModule,\n  Validators,\n} from '@angular/forms';\nimport { passwordMatch } from './validator';\n@Component({\n  selector: 'app-root',\n  imports: [ReactiveFormsModule],\n  template: `<form [formGroup]=\"group\" (ngSubmit)=\"submit()\">\n    <label\n      >Password<input\n        type=\"password\"\n        formControlName=\"password\" /></label\n    ><label\n      >Confirm<input type=\"password\" formControlName=\"confirm\"\n    /></label>\n    @if (\n      group.hasError('passwordMismatch') &&\n      group.controls.confirm.touched\n    ) {\n      <p role=\"alert\">Passwords do not match.</p>\n    }\n    <button [disabled]=\"group.invalid\">Validate</button>\n    @if (saved) {\n      <p role=\"status\">Validated locally.</p>\n    }\n  </form>`,\n})\nexport class App {\n  readonly group = new FormGroup(\n    {\n      password: new FormControl('', {\n        nonNullable: true,\n        validators: [\n          Validators.required,\n          Validators.minLength(8),\n        ],\n      }),\n      confirm: new FormControl('', {\n        nonNullable: true,\n        validators: Validators.required,\n      }),\n    },\n    { validators: passwordMatch },\n  );\n  saved = false;\n  submit(): void {\n    this.saved = this.group.valid;\n  }\n}\n\n// validator.spec.ts\nimport { describe, it, expect } from 'vitest';\nimport { FormControl, FormGroup } from '@angular/forms';\nimport { passwordMatch } from './validator';\ndescribe('passwordMatch', () => {\n  it('validates at group level and recovers after changes', () => {\n    const group = new FormGroup(\n      {\n        password: new FormControl('abcdefgh'),\n        confirm: new FormControl('different'),\n      },\n      { validators: passwordMatch },\n    );\n    expect(group.hasError('passwordMismatch')).toBe(true);\n    group.controls.confirm.setValue('abcdefgh');\n    expect(group.errors).toBeNull();\n  });\n});\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'validator.ts':
          "import {\n  AbstractControl,\n  ValidationErrors,\n} from '@angular/forms';\nexport function passwordMatch(\n  control: AbstractControl,\n): ValidationErrors | null {\n  return control.get('password')?.value ===\n    control.get('confirm')?.value\n    ? null\n    : { passwordMismatch: true };\n}\n",
        'app.ts':
          'import { Component } from \'@angular/core\';\nimport {\n  FormControl,\n  FormGroup,\n  ReactiveFormsModule,\n  Validators,\n} from \'@angular/forms\';\nimport { passwordMatch } from \'./validator\';\n@Component({\n  selector: \'app-root\',\n  imports: [ReactiveFormsModule],\n  template: `<form [formGroup]="group" (ngSubmit)="submit()">\n    <label\n      >Password<input\n        type="password"\n        formControlName="password" /></label\n    ><label\n      >Confirm<input type="password" formControlName="confirm"\n    /></label>\n    @if (\n      group.hasError(\'passwordMismatch\') &&\n      group.controls.confirm.touched\n    ) {\n      <p role="alert">Passwords do not match.</p>\n    }\n    <button [disabled]="group.invalid">Validate</button>\n    @if (saved) {\n      <p role="status">Validated locally.</p>\n    }\n  </form>`,\n})\nexport class App {\n  readonly group = new FormGroup(\n    {\n      password: new FormControl(\'\', {\n        nonNullable: true,\n        validators: [\n          Validators.required,\n          Validators.minLength(8),\n        ],\n      }),\n      confirm: new FormControl(\'\', {\n        nonNullable: true,\n        validators: Validators.required,\n      }),\n    },\n    { validators: passwordMatch },\n  );\n  saved = false;\n  submit(): void {\n    this.saved = this.group.valid;\n  }\n}\n',
        'validator.spec.ts':
          "import { describe, it, expect } from 'vitest';\nimport { FormControl, FormGroup } from '@angular/forms';\nimport { passwordMatch } from './validator';\ndescribe('passwordMatch', () => {\n  it('validates at group level and recovers after changes', () => {\n    const group = new FormGroup(\n      {\n        password: new FormControl('abcdefgh'),\n        confirm: new FormControl('different'),\n      },\n      { validators: passwordMatch },\n    );\n    expect(group.hasError('passwordMismatch')).toBe(true);\n    group.controls.confirm.setValue('abcdefgh');\n    expect(group.errors).toBeNull();\n  });\n});\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Equal values are accepted, differing values return a named error.',
        'The validator does not modify controls or launch side effects.',
        'The form presents the error accessibly and updates when either input changes.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// validator.ts\nimport {\n  AbstractControl,\n  ValidationErrors,\n} from '@angular/forms';\nexport function passwordMatch(\n  control: AbstractControl,\n): ValidationErrors | null {\n  return control.get('password')?.value ===\n    control.get('confirm')?.value\n    ? null\n    : { passwordMismatch: true };\n}\n\n// app.ts\nimport { Component } from '@angular/core';\nimport {\n  FormControl,\n  FormGroup,\n  ReactiveFormsModule,\n  Validators,\n} from '@angular/forms';\nimport { passwordMatch } from './validator';\n@Component({\n  selector: 'app-root',\n  imports: [ReactiveFormsModule],\n  template: `<form [formGroup]=\"group\" (ngSubmit)=\"submit()\">\n    <label\n      >Password<input\n        type=\"password\"\n        formControlName=\"password\" /></label\n    ><label\n      >Confirm<input type=\"password\" formControlName=\"confirm\"\n    /></label>\n    @if (\n      group.hasError('passwordMismatch') &&\n      group.controls.confirm.touched\n    ) {\n      <p role=\"alert\">Passwords do not match.</p>\n    }\n    <button [disabled]=\"group.invalid\">Validate</button>\n    @if (saved) {\n      <p role=\"status\">Validated locally.</p>\n    }\n  </form>`,\n})\nexport class App {\n  readonly group = new FormGroup(\n    {\n      password: new FormControl('', {\n        nonNullable: true,\n        validators: [\n          Validators.required,\n          Validators.minLength(8),\n        ],\n      }),\n      confirm: new FormControl('', {\n        nonNullable: true,\n        validators: Validators.required,\n      }),\n    },\n    { validators: passwordMatch },\n  );\n  saved = false;\n  submit(): void {\n    this.saved = this.group.valid;\n  }\n}\n\n// validator.spec.ts\nimport { describe, it, expect } from 'vitest';\nimport { FormControl, FormGroup } from '@angular/forms';\nimport { passwordMatch } from './validator';\ndescribe('passwordMatch', () => {\n  it('validates at group level and recovers after changes', () => {\n    const group = new FormGroup(\n      {\n        password: new FormControl('abcdefgh'),\n        confirm: new FormControl('different'),\n      },\n      { validators: passwordMatch },\n    );\n    expect(group.hasError('passwordMismatch')).toBe(true);\n    group.controls.confirm.setValue('abcdefgh');\n    expect(group.errors).toBeNull();\n  });\n});\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'validator.ts':
          "import {\n  AbstractControl,\n  ValidationErrors,\n} from '@angular/forms';\nexport function passwordMatch(\n  control: AbstractControl,\n): ValidationErrors | null {\n  return control.get('password')?.value ===\n    control.get('confirm')?.value\n    ? null\n    : { passwordMismatch: true };\n}\n",
        'app.ts':
          'import { Component } from \'@angular/core\';\nimport {\n  FormControl,\n  FormGroup,\n  ReactiveFormsModule,\n  Validators,\n} from \'@angular/forms\';\nimport { passwordMatch } from \'./validator\';\n@Component({\n  selector: \'app-root\',\n  imports: [ReactiveFormsModule],\n  template: `<form [formGroup]="group" (ngSubmit)="submit()">\n    <label\n      >Password<input\n        type="password"\n        formControlName="password" /></label\n    ><label\n      >Confirm<input type="password" formControlName="confirm"\n    /></label>\n    @if (\n      group.hasError(\'passwordMismatch\') &&\n      group.controls.confirm.touched\n    ) {\n      <p role="alert">Passwords do not match.</p>\n    }\n    <button [disabled]="group.invalid">Validate</button>\n    @if (saved) {\n      <p role="status">Validated locally.</p>\n    }\n  </form>`,\n})\nexport class App {\n  readonly group = new FormGroup(\n    {\n      password: new FormControl(\'\', {\n        nonNullable: true,\n        validators: [\n          Validators.required,\n          Validators.minLength(8),\n        ],\n      }),\n      confirm: new FormControl(\'\', {\n        nonNullable: true,\n        validators: Validators.required,\n      }),\n    },\n    { validators: passwordMatch },\n  );\n  saved = false;\n  submit(): void {\n    this.saved = this.group.valid;\n  }\n}\n',
        'validator.spec.ts':
          "import { describe, it, expect } from 'vitest';\nimport { FormControl, FormGroup } from '@angular/forms';\nimport { passwordMatch } from './validator';\ndescribe('passwordMatch', () => {\n  it('validates at group level and recovers after changes', () => {\n    const group = new FormGroup(\n      {\n        password: new FormControl('abcdefgh'),\n        confirm: new FormControl('different'),\n      },\n      { validators: passwordMatch },\n    );\n    expect(group.hasError('passwordMismatch')).toBe(true);\n    group.controls.confirm.setValue('abcdefgh');\n    expect(group.errors).toBeNull();\n  });\n});\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Equal values are accepted, differing values return a named error.',
        'The validator does not modify controls or launch side effects.',
        'The form presents the error accessibly and updates when either input changes.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'validator.ts': '// Implement a pure matching-password validator.\n',
      'app.ts': '// Implement this file using the challenge contract.\n',
      'validator.spec.ts': '// Implement this file using the challenge contract.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'Equal values are accepted, differing values return a named error.',
      'The validator does not modify controls or launch side effects.',
      'The form presents the error accessibly and updates when either input changes.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Validate that password and confirmation match and display a cross-field error without mutating either field. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'consume-and-display-api-data',
    slug: 'consume-and-display-api-data',
    title: 'Consume and Display API Data',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description: 'Fetch a typed list and represent loading, failure, empty and success distinctly.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Add typed request state.\n',
    tests: [],
    basic: {
      code: "// app.ts\nimport { Component, signal, inject } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { firstValueFrom } from 'rxjs';\ntype Item = { id: number; name: string };\n@Component({\n  selector: 'app-root',\n  template:\n    '@if(loading()){<p>Loading…</p>}@else if(error()){<p role=\"alert\">{{error()}}</p>}@else{@for(item of items();track item.id){<p>{{item.name}}</p>}@empty{<p>No items</p>}}',\n})\nexport class App {\n  private http = inject(HttpClient);\n  readonly items = signal<Item[]>([]);\n  readonly loading = signal(false);\n  readonly error = signal('');\n  constructor() {\n    void this.load();\n  }\n  async load() {\n    this.loading.set(true);\n    this.error.set('');\n    try {\n      this.items.set(\n        await firstValueFrom(\n          this.http.get<Item[]>('/api/items'),\n        ),\n      );\n    } catch {\n      this.error.set('Could not load items.');\n    } finally {\n      this.loading.set(false);\n    }\n  }\n}\n\n// app.config.ts\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig = { providers: [provideHttpClient()] };\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'app.ts':
          "import { Component, signal, inject } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { firstValueFrom } from 'rxjs';\ntype Item = { id: number; name: string };\n@Component({\n  selector: 'app-root',\n  template:\n    '@if(loading()){<p>Loading…</p>}@else if(error()){<p role=\"alert\">{{error()}}</p>}@else{@for(item of items();track item.id){<p>{{item.name}}</p>}@empty{<p>No items</p>}}',\n})\nexport class App {\n  private http = inject(HttpClient);\n  readonly items = signal<Item[]>([]);\n  readonly loading = signal(false);\n  readonly error = signal('');\n  constructor() {\n    void this.load();\n  }\n  async load() {\n    this.loading.set(true);\n    this.error.set('');\n    try {\n      this.items.set(\n        await firstValueFrom(\n          this.http.get<Item[]>('/api/items'),\n        ),\n      );\n    } catch {\n      this.error.set('Could not load items.');\n    } finally {\n      this.loading.set(false);\n    }\n  }\n}\n",
        'app.config.ts':
          "import { provideHttpClient } from '@angular/common/http';\nexport const appConfig = { providers: [provideHttpClient()] };\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'The request has a typed response and injectable HTTP boundary.',
        'Loading, error and empty states have different UI.',
        'Busy state clears after success and failure; request is exercised with HTTP testing.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// app.ts\nimport { Component, signal, inject } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { firstValueFrom } from 'rxjs';\ntype Item = { id: number; name: string };\n@Component({\n  selector: 'app-root',\n  template:\n    '@if(loading()){<p>Loading…</p>}@else if(error()){<p role=\"alert\">{{error()}}</p>}@else{@for(item of items();track item.id){<p>{{item.name}}</p>}@empty{<p>No items</p>}}',\n})\nexport class App {\n  private http = inject(HttpClient);\n  readonly items = signal<Item[]>([]);\n  readonly loading = signal(false);\n  readonly error = signal('');\n  constructor() {\n    void this.load();\n  }\n  async load() {\n    this.loading.set(true);\n    this.error.set('');\n    try {\n      this.items.set(\n        await firstValueFrom(\n          this.http.get<Item[]>('/api/items'),\n        ),\n      );\n    } catch {\n      this.error.set('Could not load items.');\n    } finally {\n      this.loading.set(false);\n    }\n  }\n}\n\n// app.config.ts\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig = { providers: [provideHttpClient()] };\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'app.ts':
          "import { Component, signal, inject } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { firstValueFrom } from 'rxjs';\ntype Item = { id: number; name: string };\n@Component({\n  selector: 'app-root',\n  template:\n    '@if(loading()){<p>Loading…</p>}@else if(error()){<p role=\"alert\">{{error()}}</p>}@else{@for(item of items();track item.id){<p>{{item.name}}</p>}@empty{<p>No items</p>}}',\n})\nexport class App {\n  private http = inject(HttpClient);\n  readonly items = signal<Item[]>([]);\n  readonly loading = signal(false);\n  readonly error = signal('');\n  constructor() {\n    void this.load();\n  }\n  async load() {\n    this.loading.set(true);\n    this.error.set('');\n    try {\n      this.items.set(\n        await firstValueFrom(\n          this.http.get<Item[]>('/api/items'),\n        ),\n      );\n    } catch {\n      this.error.set('Could not load items.');\n    } finally {\n      this.loading.set(false);\n    }\n  }\n}\n",
        'app.config.ts':
          "import { provideHttpClient } from '@angular/common/http';\nexport const appConfig = { providers: [provideHttpClient()] };\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'The request has a typed response and injectable HTTP boundary.',
        'Loading, error and empty states have different UI.',
        'Busy state clears after success and failure; request is exercised with HTTP testing.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'app.ts': '// Add typed request state.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'The request has a typed response and injectable HTTP boundary.',
      'Loading, error and empty states have different UI.',
      'Busy state clears after success and failure; request is exercised with HTTP testing.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Fetch a typed list and represent loading, failure, empty and success distinctly. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'search-autocomplete',
    slug: 'search-autocomplete',
    title: 'Search Autocomplete',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Build a debounced search where only the latest query may update the list, with keyboard-friendly result selection.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Compose the query stream.\n',
    tests: [],
    basic: {
      code: "// search.ts\nimport { Component, inject, signal } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport {\n  toObservable,\n  toSignal,\n} from '@angular/core/rxjs-interop';\nimport {\n  catchError,\n  debounceTime,\n  distinctUntilChanged,\n  map,\n  of,\n  startWith,\n  switchMap,\n} from 'rxjs';\ninterface Suggestion {\n  id: string;\n  name: string;\n}\ntype State = {\n  kind: 'idle' | 'loading' | 'ready' | 'error';\n  items: Suggestion[];\n};\n@Component({\n  selector: 'app-root',\n  template: `<label\n      >Search<input [value]=\"query()\" (input)=\"change($event)\"\n    /></label>\n    <p role=\"status\">\n      {{ state().kind }} · {{ state().items.length }} results\n    </p>\n    @if (state().kind === 'error') {\n      <p role=\"alert\">\n        Search failed. Change the query to retry.\n      </p>\n    }\n    <ul>\n      @for (item of state().items; track item.id) {\n        <li>\n          <button (click)=\"selected.set(item.name)\">\n            {{ item.name }}\n          </button>\n        </li>\n      }\n    </ul>\n    <p>Selected: {{ selected() }}</p>`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly query = signal('');\n  readonly selected = signal('');\n  readonly state = toSignal(\n    toObservable(this.query).pipe(\n      debounceTime(250),\n      distinctUntilChanged(),\n      switchMap((query) =>\n        query.trim()\n          ? this.http\n              .get<Suggestion[]>('/api/suggestions', {\n                params: { q: query },\n              })\n              .pipe(\n                map(\n                  (items) =>\n                    ({ kind: 'ready', items }) as State,\n                ),\n                catchError(() =>\n                  of<State>({ kind: 'error', items: [] }),\n                ),\n                startWith<State>({\n                  kind: 'loading',\n                  items: [],\n                }),\n              )\n          : of<State>({ kind: 'idle', items: [] }),\n      ),\n    ),\n    { initialValue: { kind: 'idle', items: [] } as State },\n  );\n  change(event: Event): void {\n    this.query.set((event.target as HTMLInputElement).value);\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './search';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'search.ts':
          "import { Component, inject, signal } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport {\n  toObservable,\n  toSignal,\n} from '@angular/core/rxjs-interop';\nimport {\n  catchError,\n  debounceTime,\n  distinctUntilChanged,\n  map,\n  of,\n  startWith,\n  switchMap,\n} from 'rxjs';\ninterface Suggestion {\n  id: string;\n  name: string;\n}\ntype State = {\n  kind: 'idle' | 'loading' | 'ready' | 'error';\n  items: Suggestion[];\n};\n@Component({\n  selector: 'app-root',\n  template: `<label\n      >Search<input [value]=\"query()\" (input)=\"change($event)\"\n    /></label>\n    <p role=\"status\">\n      {{ state().kind }} · {{ state().items.length }} results\n    </p>\n    @if (state().kind === 'error') {\n      <p role=\"alert\">\n        Search failed. Change the query to retry.\n      </p>\n    }\n    <ul>\n      @for (item of state().items; track item.id) {\n        <li>\n          <button (click)=\"selected.set(item.name)\">\n            {{ item.name }}\n          </button>\n        </li>\n      }\n    </ul>\n    <p>Selected: {{ selected() }}</p>`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly query = signal('');\n  readonly selected = signal('');\n  readonly state = toSignal(\n    toObservable(this.query).pipe(\n      debounceTime(250),\n      distinctUntilChanged(),\n      switchMap((query) =>\n        query.trim()\n          ? this.http\n              .get<Suggestion[]>('/api/suggestions', {\n                params: { q: query },\n              })\n              .pipe(\n                map(\n                  (items) =>\n                    ({ kind: 'ready', items }) as State,\n                ),\n                catchError(() =>\n                  of<State>({ kind: 'error', items: [] }),\n                ),\n                startWith<State>({\n                  kind: 'loading',\n                  items: [],\n                }),\n              )\n          : of<State>({ kind: 'idle', items: [] }),\n      ),\n    ),\n    { initialValue: { kind: 'idle', items: [] } as State },\n  );\n  change(event: Event): void {\n    this.query.set((event.target as HTMLInputElement).value);\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './search';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Typing quickly does not apply a stale query result.',
        'The query is debounced and consecutive duplicates are ignored.',
        'Selection works by keyboard and the production error state is explicit.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// search.ts\nimport { Component, inject, signal } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport {\n  toObservable,\n  toSignal,\n} from '@angular/core/rxjs-interop';\nimport {\n  catchError,\n  debounceTime,\n  distinctUntilChanged,\n  map,\n  of,\n  startWith,\n  switchMap,\n} from 'rxjs';\ninterface Suggestion {\n  id: string;\n  name: string;\n}\ntype State = {\n  kind: 'idle' | 'loading' | 'ready' | 'error';\n  items: Suggestion[];\n};\n@Component({\n  selector: 'app-root',\n  template: `<label\n      >Search<input [value]=\"query()\" (input)=\"change($event)\"\n    /></label>\n    <p role=\"status\">\n      {{ state().kind }} · {{ state().items.length }} results\n    </p>\n    @if (state().kind === 'error') {\n      <p role=\"alert\">\n        Search failed. Change the query to retry.\n      </p>\n    }\n    <ul>\n      @for (item of state().items; track item.id) {\n        <li>\n          <button (click)=\"selected.set(item.name)\">\n            {{ item.name }}\n          </button>\n        </li>\n      }\n    </ul>\n    <p>Selected: {{ selected() }}</p>`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly query = signal('');\n  readonly selected = signal('');\n  readonly state = toSignal(\n    toObservable(this.query).pipe(\n      debounceTime(250),\n      distinctUntilChanged(),\n      switchMap((query) =>\n        query.trim()\n          ? this.http\n              .get<Suggestion[]>('/api/suggestions', {\n                params: { q: query },\n              })\n              .pipe(\n                map(\n                  (items) =>\n                    ({ kind: 'ready', items }) as State,\n                ),\n                catchError(() =>\n                  of<State>({ kind: 'error', items: [] }),\n                ),\n                startWith<State>({\n                  kind: 'loading',\n                  items: [],\n                }),\n              )\n          : of<State>({ kind: 'idle', items: [] }),\n      ),\n    ),\n    { initialValue: { kind: 'idle', items: [] } as State },\n  );\n  change(event: Event): void {\n    this.query.set((event.target as HTMLInputElement).value);\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './search';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'search.ts':
          "import { Component, inject, signal } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport {\n  toObservable,\n  toSignal,\n} from '@angular/core/rxjs-interop';\nimport {\n  catchError,\n  debounceTime,\n  distinctUntilChanged,\n  map,\n  of,\n  startWith,\n  switchMap,\n} from 'rxjs';\ninterface Suggestion {\n  id: string;\n  name: string;\n}\ntype State = {\n  kind: 'idle' | 'loading' | 'ready' | 'error';\n  items: Suggestion[];\n};\n@Component({\n  selector: 'app-root',\n  template: `<label\n      >Search<input [value]=\"query()\" (input)=\"change($event)\"\n    /></label>\n    <p role=\"status\">\n      {{ state().kind }} · {{ state().items.length }} results\n    </p>\n    @if (state().kind === 'error') {\n      <p role=\"alert\">\n        Search failed. Change the query to retry.\n      </p>\n    }\n    <ul>\n      @for (item of state().items; track item.id) {\n        <li>\n          <button (click)=\"selected.set(item.name)\">\n            {{ item.name }}\n          </button>\n        </li>\n      }\n    </ul>\n    <p>Selected: {{ selected() }}</p>`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly query = signal('');\n  readonly selected = signal('');\n  readonly state = toSignal(\n    toObservable(this.query).pipe(\n      debounceTime(250),\n      distinctUntilChanged(),\n      switchMap((query) =>\n        query.trim()\n          ? this.http\n              .get<Suggestion[]>('/api/suggestions', {\n                params: { q: query },\n              })\n              .pipe(\n                map(\n                  (items) =>\n                    ({ kind: 'ready', items }) as State,\n                ),\n                catchError(() =>\n                  of<State>({ kind: 'error', items: [] }),\n                ),\n                startWith<State>({\n                  kind: 'loading',\n                  items: [],\n                }),\n              )\n          : of<State>({ kind: 'idle', items: [] }),\n      ),\n    ),\n    { initialValue: { kind: 'idle', items: [] } as State },\n  );\n  change(event: Event): void {\n    this.query.set((event.target as HTMLInputElement).value);\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './search';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Typing quickly does not apply a stale query result.',
        'The query is debounced and consecutive duplicates are ignored.',
        'Selection works by keyboard and the production error state is explicit.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'search.ts': '// Compose the query stream.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'Typing quickly does not apply a stale query result.',
      'The query is debounced and consecutive duplicates are ignored.',
      'Selection works by keyboard and the production error state is explicit.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Build a debounced search where only the latest query may update the list, with keyboard-friendly result selection. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'dynamic-table-with-totals',
    slug: 'dynamic-table-with-totals',
    title: 'Dynamic Table with Totals',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Create editable quantity/price rows with stable IDs and computed totals; support add and remove without stale totals.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Define rows and derived total.\n',
    tests: [],
    basic: {
      code: '// cart.ts\nimport { Component, computed, signal } from \'@angular/core\';\ninterface Row {\n  id: string;\n  price: number;\n  quantity: number;\n}\n@Component({\n  selector: \'app-root\',\n  templateUrl: \'./table.html\',\n})\nexport class App {\n  readonly rows = signal<Row[]>([]);\n  readonly total = computed(() =>\n    this.rows().reduce(\n      (sum, row) => sum + row.price * row.quantity,\n      0,\n    ),\n  );\n  add(): void {\n    this.rows.update((rows) => [\n      ...rows,\n      { id: crypto.randomUUID(), price: 10, quantity: 1 },\n    ]);\n  }\n  update(id: string, event: Event): void {\n    const quantity = Number(\n      (event.target as HTMLInputElement).value,\n    );\n    if (!Number.isInteger(quantity) || quantity < 0) return;\n    this.rows.update((rows) =>\n      rows.map((row) =>\n        row.id === id ? { ...row, quantity } : row,\n      ),\n    );\n  }\n  remove(id: string): void {\n    this.rows.update((rows) =>\n      rows.filter((row) => row.id !== id),\n    );\n  }\n}\n\n// table.html\n<button (click)="add()">Add $10 item</button>\n<table>\n  <caption>\n    Line items\n  </caption>\n  <thead>\n    <tr>\n      <th>Price</th>\n      <th>Quantity</th>\n      <th>Subtotal</th>\n      <th>Action</th>\n    </tr>\n  </thead>\n  <tbody>\n    @for (row of rows(); track row.id) {\n      <tr>\n        <td>{{ row.price }}</td>\n        <td>\n          <input\n            type="number"\n            min="0"\n            [value]="row.quantity"\n            (change)="update(row.id, $event)"\n            [attr.aria-label]="\'Quantity for \' + row.id"\n          />\n        </td>\n        <td>{{ row.price * row.quantity }}</td>\n        <td>\n          <button (click)="remove(row.id)">Remove</button>\n        </td>\n      </tr>\n    } @empty {\n      <tr>\n        <td colspan="4">No items.</td>\n      </tr>\n    }\n  </tbody>\n  <tfoot>\n    <tr>\n      <td colspan="4">Total: {{ total() }}</td>\n    </tr>\n  </tfoot>\n</table>\n\n// app.config.ts\nimport { ApplicationConfig } from \'@angular/core\';\nimport { provideHttpClient } from \'@angular/common/http\';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from \'@angular/platform-browser\';\nimport { App } from \'./cart\';\nimport { appConfig } from \'./app.config\';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      files: {
        'cart.ts':
          "import { Component, computed, signal } from '@angular/core';\ninterface Row {\n  id: string;\n  price: number;\n  quantity: number;\n}\n@Component({\n  selector: 'app-root',\n  templateUrl: './table.html',\n})\nexport class App {\n  readonly rows = signal<Row[]>([]);\n  readonly total = computed(() =>\n    this.rows().reduce(\n      (sum, row) => sum + row.price * row.quantity,\n      0,\n    ),\n  );\n  add(): void {\n    this.rows.update((rows) => [\n      ...rows,\n      { id: crypto.randomUUID(), price: 10, quantity: 1 },\n    ]);\n  }\n  update(id: string, event: Event): void {\n    const quantity = Number(\n      (event.target as HTMLInputElement).value,\n    );\n    if (!Number.isInteger(quantity) || quantity < 0) return;\n    this.rows.update((rows) =>\n      rows.map((row) =>\n        row.id === id ? { ...row, quantity } : row,\n      ),\n    );\n  }\n  remove(id: string): void {\n    this.rows.update((rows) =>\n      rows.filter((row) => row.id !== id),\n    );\n  }\n}\n",
        'table.html':
          '<button (click)="add()">Add $10 item</button>\n<table>\n  <caption>\n    Line items\n  </caption>\n  <thead>\n    <tr>\n      <th>Price</th>\n      <th>Quantity</th>\n      <th>Subtotal</th>\n      <th>Action</th>\n    </tr>\n  </thead>\n  <tbody>\n    @for (row of rows(); track row.id) {\n      <tr>\n        <td>{{ row.price }}</td>\n        <td>\n          <input\n            type="number"\n            min="0"\n            [value]="row.quantity"\n            (change)="update(row.id, $event)"\n            [attr.aria-label]="\'Quantity for \' + row.id"\n          />\n        </td>\n        <td>{{ row.price * row.quantity }}</td>\n        <td>\n          <button (click)="remove(row.id)">Remove</button>\n        </td>\n      </tr>\n    } @empty {\n      <tr>\n        <td colspan="4">No items.</td>\n      </tr>\n    }\n  </tbody>\n  <tfoot>\n    <tr>\n      <td colspan="4">Total: {{ total() }}</td>\n    </tr>\n  </tfoot>\n</table>\n',
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './cart';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Totals are derived, not copied by effects.',
        'Rows have stable IDs and immutable quantity updates.',
        'Empty table, zero quantity, removal and input validation are covered.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: '// cart.ts\nimport { Component, computed, signal } from \'@angular/core\';\ninterface Row {\n  id: string;\n  price: number;\n  quantity: number;\n}\n@Component({\n  selector: \'app-root\',\n  templateUrl: \'./table.html\',\n})\nexport class App {\n  readonly rows = signal<Row[]>([]);\n  readonly total = computed(() =>\n    this.rows().reduce(\n      (sum, row) => sum + row.price * row.quantity,\n      0,\n    ),\n  );\n  add(): void {\n    this.rows.update((rows) => [\n      ...rows,\n      { id: crypto.randomUUID(), price: 10, quantity: 1 },\n    ]);\n  }\n  update(id: string, event: Event): void {\n    const quantity = Number(\n      (event.target as HTMLInputElement).value,\n    );\n    if (!Number.isInteger(quantity) || quantity < 0) return;\n    this.rows.update((rows) =>\n      rows.map((row) =>\n        row.id === id ? { ...row, quantity } : row,\n      ),\n    );\n  }\n  remove(id: string): void {\n    this.rows.update((rows) =>\n      rows.filter((row) => row.id !== id),\n    );\n  }\n}\n\n// table.html\n<button (click)="add()">Add $10 item</button>\n<table>\n  <caption>\n    Line items\n  </caption>\n  <thead>\n    <tr>\n      <th>Price</th>\n      <th>Quantity</th>\n      <th>Subtotal</th>\n      <th>Action</th>\n    </tr>\n  </thead>\n  <tbody>\n    @for (row of rows(); track row.id) {\n      <tr>\n        <td>{{ row.price }}</td>\n        <td>\n          <input\n            type="number"\n            min="0"\n            [value]="row.quantity"\n            (change)="update(row.id, $event)"\n            [attr.aria-label]="\'Quantity for \' + row.id"\n          />\n        </td>\n        <td>{{ row.price * row.quantity }}</td>\n        <td>\n          <button (click)="remove(row.id)">Remove</button>\n        </td>\n      </tr>\n    } @empty {\n      <tr>\n        <td colspan="4">No items.</td>\n      </tr>\n    }\n  </tbody>\n  <tfoot>\n    <tr>\n      <td colspan="4">Total: {{ total() }}</td>\n    </tr>\n  </tfoot>\n</table>\n\n// app.config.ts\nimport { ApplicationConfig } from \'@angular/core\';\nimport { provideHttpClient } from \'@angular/common/http\';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from \'@angular/platform-browser\';\nimport { App } from \'./cart\';\nimport { appConfig } from \'./app.config\';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      files: {
        'cart.ts':
          "import { Component, computed, signal } from '@angular/core';\ninterface Row {\n  id: string;\n  price: number;\n  quantity: number;\n}\n@Component({\n  selector: 'app-root',\n  templateUrl: './table.html',\n})\nexport class App {\n  readonly rows = signal<Row[]>([]);\n  readonly total = computed(() =>\n    this.rows().reduce(\n      (sum, row) => sum + row.price * row.quantity,\n      0,\n    ),\n  );\n  add(): void {\n    this.rows.update((rows) => [\n      ...rows,\n      { id: crypto.randomUUID(), price: 10, quantity: 1 },\n    ]);\n  }\n  update(id: string, event: Event): void {\n    const quantity = Number(\n      (event.target as HTMLInputElement).value,\n    );\n    if (!Number.isInteger(quantity) || quantity < 0) return;\n    this.rows.update((rows) =>\n      rows.map((row) =>\n        row.id === id ? { ...row, quantity } : row,\n      ),\n    );\n  }\n  remove(id: string): void {\n    this.rows.update((rows) =>\n      rows.filter((row) => row.id !== id),\n    );\n  }\n}\n",
        'table.html':
          '<button (click)="add()">Add $10 item</button>\n<table>\n  <caption>\n    Line items\n  </caption>\n  <thead>\n    <tr>\n      <th>Price</th>\n      <th>Quantity</th>\n      <th>Subtotal</th>\n      <th>Action</th>\n    </tr>\n  </thead>\n  <tbody>\n    @for (row of rows(); track row.id) {\n      <tr>\n        <td>{{ row.price }}</td>\n        <td>\n          <input\n            type="number"\n            min="0"\n            [value]="row.quantity"\n            (change)="update(row.id, $event)"\n            [attr.aria-label]="\'Quantity for \' + row.id"\n          />\n        </td>\n        <td>{{ row.price * row.quantity }}</td>\n        <td>\n          <button (click)="remove(row.id)">Remove</button>\n        </td>\n      </tr>\n    } @empty {\n      <tr>\n        <td colspan="4">No items.</td>\n      </tr>\n    }\n  </tbody>\n  <tfoot>\n    <tr>\n      <td colspan="4">Total: {{ total() }}</td>\n    </tr>\n  </tfoot>\n</table>\n',
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './cart';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Totals are derived, not copied by effects.',
        'Rows have stable IDs and immutable quantity updates.',
        'Empty table, zero quantity, removal and input validation are covered.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'cart.ts': '// Define rows and derived total.\n',
      'table.html': '<!-- Implement the template. -->\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'Totals are derived, not copied by effects.',
      'Rows have stable IDs and immutable quantity updates.',
      'Empty table, zero quantity, removal and input validation are covered.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Create editable quantity/price rows with stable IDs and computed totals; support add and remove without stale totals. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'parallel-http-requests-with-forkjoin',
    slug: 'parallel-http-requests-with-forkjoin',
    title: 'Parallel HTTP Requests with forkJoin',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Load independent finite HTTP resources together and demonstrate error handling and cleanup.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Combine finite request Observables.\n',
    tests: [],
    basic: {
      code: "// load.ts\nimport { Component, inject, signal } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { takeUntilDestroyed } from '@angular/core/rxjs-interop';\nimport { forkJoin, finalize } from 'rxjs';\ninterface Profile {\n  id: string;\n  name: string;\n}\n@Component({\n  selector: 'app-root',\n  template: `@if (loading()) {\n      <p role=\"status\">Loading required resources…</p>\n    } @else if (error()) {\n      <p role=\"alert\">{{ error() }}</p>\n    } @else {\n      <p>{{ profile()?.name }}</p>\n      <p>Permissions: {{ permissions().join(', ') }}</p>\n    }`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly loading = signal(true);\n  readonly error = signal('');\n  readonly profile = signal<Profile | null>(null);\n  readonly permissions = signal<string[]>([]);\n  constructor() {\n    forkJoin({\n      profile: this.http.get<Profile>('/api/profile'),\n      permissions: this.http.get<string[]>('/api/permissions'),\n    })\n      .pipe(\n        takeUntilDestroyed(),\n        finalize(() => this.loading.set(false)),\n      )\n      .subscribe({\n        next: ({ profile, permissions }) => {\n          this.profile.set(profile);\n          this.permissions.set(permissions);\n        },\n        error: () =>\n          this.error.set('Could not load required resources.'),\n      });\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './load';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'load.ts':
          "import { Component, inject, signal } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { takeUntilDestroyed } from '@angular/core/rxjs-interop';\nimport { forkJoin, finalize } from 'rxjs';\ninterface Profile {\n  id: string;\n  name: string;\n}\n@Component({\n  selector: 'app-root',\n  template: `@if (loading()) {\n      <p role=\"status\">Loading required resources…</p>\n    } @else if (error()) {\n      <p role=\"alert\">{{ error() }}</p>\n    } @else {\n      <p>{{ profile()?.name }}</p>\n      <p>Permissions: {{ permissions().join(', ') }}</p>\n    }`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly loading = signal(true);\n  readonly error = signal('');\n  readonly profile = signal<Profile | null>(null);\n  readonly permissions = signal<string[]>([]);\n  constructor() {\n    forkJoin({\n      profile: this.http.get<Profile>('/api/profile'),\n      permissions: this.http.get<string[]>('/api/permissions'),\n    })\n      .pipe(\n        takeUntilDestroyed(),\n        finalize(() => this.loading.set(false)),\n      )\n      .subscribe({\n        next: ({ profile, permissions }) => {\n          this.profile.set(profile);\n          this.permissions.set(permissions);\n        },\n        error: () =>\n          this.error.set('Could not load required resources.'),\n      });\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './load';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Requests run concurrently and the result is keyed or ordered intentionally.',
        'No non-completing Subject is passed to forkJoin.',
        'An error clears loading and does not show fake success.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// load.ts\nimport { Component, inject, signal } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { takeUntilDestroyed } from '@angular/core/rxjs-interop';\nimport { forkJoin, finalize } from 'rxjs';\ninterface Profile {\n  id: string;\n  name: string;\n}\n@Component({\n  selector: 'app-root',\n  template: `@if (loading()) {\n      <p role=\"status\">Loading required resources…</p>\n    } @else if (error()) {\n      <p role=\"alert\">{{ error() }}</p>\n    } @else {\n      <p>{{ profile()?.name }}</p>\n      <p>Permissions: {{ permissions().join(', ') }}</p>\n    }`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly loading = signal(true);\n  readonly error = signal('');\n  readonly profile = signal<Profile | null>(null);\n  readonly permissions = signal<string[]>([]);\n  constructor() {\n    forkJoin({\n      profile: this.http.get<Profile>('/api/profile'),\n      permissions: this.http.get<string[]>('/api/permissions'),\n    })\n      .pipe(\n        takeUntilDestroyed(),\n        finalize(() => this.loading.set(false)),\n      )\n      .subscribe({\n        next: ({ profile, permissions }) => {\n          this.profile.set(profile);\n          this.permissions.set(permissions);\n        },\n        error: () =>\n          this.error.set('Could not load required resources.'),\n      });\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './load';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'load.ts':
          "import { Component, inject, signal } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { takeUntilDestroyed } from '@angular/core/rxjs-interop';\nimport { forkJoin, finalize } from 'rxjs';\ninterface Profile {\n  id: string;\n  name: string;\n}\n@Component({\n  selector: 'app-root',\n  template: `@if (loading()) {\n      <p role=\"status\">Loading required resources…</p>\n    } @else if (error()) {\n      <p role=\"alert\">{{ error() }}</p>\n    } @else {\n      <p>{{ profile()?.name }}</p>\n      <p>Permissions: {{ permissions().join(', ') }}</p>\n    }`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly loading = signal(true);\n  readonly error = signal('');\n  readonly profile = signal<Profile | null>(null);\n  readonly permissions = signal<string[]>([]);\n  constructor() {\n    forkJoin({\n      profile: this.http.get<Profile>('/api/profile'),\n      permissions: this.http.get<string[]>('/api/permissions'),\n    })\n      .pipe(\n        takeUntilDestroyed(),\n        finalize(() => this.loading.set(false)),\n      )\n      .subscribe({\n        next: ({ profile, permissions }) => {\n          this.profile.set(profile);\n          this.permissions.set(permissions);\n        },\n        error: () =>\n          this.error.set('Could not load required resources.'),\n      });\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './load';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Requests run concurrently and the result is keyed or ordered intentionally.',
        'No non-completing Subject is passed to forkJoin.',
        'An error clears loading and does not show fake success.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'load.ts': '// Combine finite request Observables.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'Requests run concurrently and the result is keyed or ordered intentionally.',
      'No non-completing Subject is passed to forkJoin.',
      'An error clears loading and does not show fake success.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Load independent finite HTTP resources together and demonstrate error handling and cleanup. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'predict-rxjs-output',
    slug: 'predict-rxjs-output',
    title: 'Predict RxJS Output',
    category: 'rxjs',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Predict higher-order operator output when source values arrive faster than inner Observables complete. Use the RxJS playground to compare actual operators.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: 'Write your predicted emissions and explain cancellation.\n',
    tests: [],
    basic: {
      code: '// prediction.md\nswitchMap keeps the newest inner subscription.\nmergeMap permits concurrent inner subscriptions.\nconcatMap queues inner subscriptions sequentially.\nexhaustMap ignores source triggers while an inner is active.\nCompare exact timestamps in the virtual-time playground; do not assume all operators preserve input order.\n',
      files: {
        'prediction.md':
          'switchMap keeps the newest inner subscription.\nmergeMap permits concurrent inner subscriptions.\nconcatMap queues inner subscriptions sequentially.\nexhaustMap ignores source triggers while an inner is active.\nCompare exact timestamps in the virtual-time playground; do not assume all operators preserve input order.\n',
      },
      steps: [
        'The prediction explains cancellation, queuing or dropped triggers.',
        'The answer distinguishes inner completion from a source emission.',
        'The prediction is compared with actual RxJS TestScheduler output.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: '// prediction.md\nswitchMap keeps the newest inner subscription.\nmergeMap permits concurrent inner subscriptions.\nconcatMap queues inner subscriptions sequentially.\nexhaustMap ignores source triggers while an inner is active.\nCompare exact timestamps in the virtual-time playground; do not assume all operators preserve input order.\n',
      files: {
        'prediction.md':
          'switchMap keeps the newest inner subscription.\nmergeMap permits concurrent inner subscriptions.\nconcatMap queues inner subscriptions sequentially.\nexhaustMap ignores source triggers while an inner is active.\nCompare exact timestamps in the virtual-time playground; do not assume all operators preserve input order.\n',
      },
      steps: [
        'The prediction explains cancellation, queuing or dropped triggers.',
        'The answer distinguishes inner completion from a source emission.',
        'The prediction is compared with actual RxJS TestScheduler output.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'prediction.md': 'Write your predicted emissions and explain cancellation.\n',
    },
    rubric: [
      'The prediction explains cancellation, queuing or dropped triggers.',
      'The answer distinguishes inner completion from a source emission.',
      'The prediction is compared with actual RxJS TestScheduler output.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Predict higher-order operator output when source values arrive faster than inner Observables complete. Use the RxJS playground to compare actual operators. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'shopping-cart-with-signals',
    slug: 'shopping-cart-with-signals',
    title: 'Shopping Cart with Signals',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Create one canonical cart with immutable mutations, a computed total and an explicit item-removal action.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Implement cart state.\n',
    tests: [],
    basic: {
      code: "// cart.ts\nimport { Injectable, computed, signal } from '@angular/core';\nexport interface CartItem {\n  id: string;\n  price: number;\n  quantity: number;\n}\n@Injectable({ providedIn: 'root' })\nexport class CartState {\n  private readonly value = signal<CartItem[]>([]);\n  readonly items = this.value.asReadonly();\n  readonly total = computed(() =>\n    this.items().reduce(\n      (sum, item) => sum + item.price * item.quantity,\n      0,\n    ),\n  );\n  add(item: CartItem): void {\n    this.value.update((items) => {\n      const existing = items.find((i) => i.id === item.id);\n      return existing\n        ? items.map((i) =>\n            i.id === item.id\n              ? { ...i, quantity: i.quantity + item.quantity }\n              : i,\n          )\n        : [...items, { ...item }];\n    });\n  }\n  remove(id: string): void {\n    this.value.update((items) =>\n      items.filter((item) => item.id !== id),\n    );\n  }\n}\n\n// app.ts\nimport { Component, inject } from '@angular/core';\nimport { CartState } from './cart';\n@Component({\n  selector: 'app-root',\n  template: `<button\n      (click)=\"cart.add({ id: 'book', price: 20, quantity: 1 })\"\n    >\n      Add book\n    </button>\n    @for (item of cart.items(); track item.id) {\n      <p>\n        {{ item.id }} × {{ item.quantity }}\n        <button (click)=\"cart.remove(item.id)\">Remove</button>\n      </p>\n    }\n    <p>Total: {{ cart.total() }}</p>`,\n})\nexport class App {\n  readonly cart = inject(CartState);\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'cart.ts':
          "import { Injectable, computed, signal } from '@angular/core';\nexport interface CartItem {\n  id: string;\n  price: number;\n  quantity: number;\n}\n@Injectable({ providedIn: 'root' })\nexport class CartState {\n  private readonly value = signal<CartItem[]>([]);\n  readonly items = this.value.asReadonly();\n  readonly total = computed(() =>\n    this.items().reduce(\n      (sum, item) => sum + item.price * item.quantity,\n      0,\n    ),\n  );\n  add(item: CartItem): void {\n    this.value.update((items) => {\n      const existing = items.find((i) => i.id === item.id);\n      return existing\n        ? items.map((i) =>\n            i.id === item.id\n              ? { ...i, quantity: i.quantity + item.quantity }\n              : i,\n          )\n        : [...items, { ...item }];\n    });\n  }\n  remove(id: string): void {\n    this.value.update((items) =>\n      items.filter((item) => item.id !== id),\n    );\n  }\n}\n",
        'app.ts':
          "import { Component, inject } from '@angular/core';\nimport { CartState } from './cart';\n@Component({\n  selector: 'app-root',\n  template: `<button\n      (click)=\"cart.add({ id: 'book', price: 20, quantity: 1 })\"\n    >\n      Add book\n    </button>\n    @for (item of cart.items(); track item.id) {\n      <p>\n        {{ item.id }} × {{ item.quantity }}\n        <button (click)=\"cart.remove(item.id)\">Remove</button>\n      </p>\n    }\n    <p>Total: {{ cart.total() }}</p>`,\n})\nexport class App {\n  readonly cart = inject(CartState);\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'The writable collection has one owner and consumers read readonly state.',
        'Totals change after additions, quantity updates and removal.',
        'Server-side price and inventory authority are identified as separate responsibilities.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// cart.ts\nimport { Injectable, computed, signal } from '@angular/core';\nexport interface CartItem {\n  id: string;\n  price: number;\n  quantity: number;\n}\n@Injectable({ providedIn: 'root' })\nexport class CartState {\n  private readonly value = signal<CartItem[]>([]);\n  readonly items = this.value.asReadonly();\n  readonly total = computed(() =>\n    this.items().reduce(\n      (sum, item) => sum + item.price * item.quantity,\n      0,\n    ),\n  );\n  add(item: CartItem): void {\n    this.value.update((items) => {\n      const existing = items.find((i) => i.id === item.id);\n      return existing\n        ? items.map((i) =>\n            i.id === item.id\n              ? { ...i, quantity: i.quantity + item.quantity }\n              : i,\n          )\n        : [...items, { ...item }];\n    });\n  }\n  remove(id: string): void {\n    this.value.update((items) =>\n      items.filter((item) => item.id !== id),\n    );\n  }\n}\n\n// app.ts\nimport { Component, inject } from '@angular/core';\nimport { CartState } from './cart';\n@Component({\n  selector: 'app-root',\n  template: `<button\n      (click)=\"cart.add({ id: 'book', price: 20, quantity: 1 })\"\n    >\n      Add book\n    </button>\n    @for (item of cart.items(); track item.id) {\n      <p>\n        {{ item.id }} × {{ item.quantity }}\n        <button (click)=\"cart.remove(item.id)\">Remove</button>\n      </p>\n    }\n    <p>Total: {{ cart.total() }}</p>`,\n})\nexport class App {\n  readonly cart = inject(CartState);\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'cart.ts':
          "import { Injectable, computed, signal } from '@angular/core';\nexport interface CartItem {\n  id: string;\n  price: number;\n  quantity: number;\n}\n@Injectable({ providedIn: 'root' })\nexport class CartState {\n  private readonly value = signal<CartItem[]>([]);\n  readonly items = this.value.asReadonly();\n  readonly total = computed(() =>\n    this.items().reduce(\n      (sum, item) => sum + item.price * item.quantity,\n      0,\n    ),\n  );\n  add(item: CartItem): void {\n    this.value.update((items) => {\n      const existing = items.find((i) => i.id === item.id);\n      return existing\n        ? items.map((i) =>\n            i.id === item.id\n              ? { ...i, quantity: i.quantity + item.quantity }\n              : i,\n          )\n        : [...items, { ...item }];\n    });\n  }\n  remove(id: string): void {\n    this.value.update((items) =>\n      items.filter((item) => item.id !== id),\n    );\n  }\n}\n",
        'app.ts':
          "import { Component, inject } from '@angular/core';\nimport { CartState } from './cart';\n@Component({\n  selector: 'app-root',\n  template: `<button\n      (click)=\"cart.add({ id: 'book', price: 20, quantity: 1 })\"\n    >\n      Add book\n    </button>\n    @for (item of cart.items(); track item.id) {\n      <p>\n        {{ item.id }} × {{ item.quantity }}\n        <button (click)=\"cart.remove(item.id)\">Remove</button>\n      </p>\n    }\n    <p>Total: {{ cart.total() }}</p>`,\n})\nexport class App {\n  readonly cart = inject(CartState);\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'The writable collection has one owner and consumers read readonly state.',
        'Totals change after additions, quantity updates and removal.',
        'Server-side price and inventory authority are identified as separate responsibilities.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'cart.ts': '// Implement cart state.\n',
      'app.ts': '// Implement this file using the challenge contract.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'The writable collection has one owner and consumers read readonly state.',
      'Totals change after additions, quantity updates and removal.',
      'Server-side price and inventory authority are identified as separate responsibilities.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Create one canonical cart with immutable mutations, a computed total and an explicit item-removal action. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'shared-component-state',
    slug: 'shared-component-state',
    title: 'Shared Component State',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Share state between unrelated child components through a scoped service without duplicate editable collections.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Define a scoped state service.\n',
    tests: [],
    basic: {
      code: "// state.ts\nimport {\n  Component,\n  Injectable,\n  inject,\n  signal,\n} from '@angular/core';\n@Injectable()\nexport class SelectionState {\n  private readonly value = signal<string | null>(null);\n  readonly selected = this.value.asReadonly();\n  select(id: string | null): void {\n    this.value.set(id);\n  }\n}\n@Component({\n  selector: 'item-list',\n  template: `<button (click)=\"state.select('A')\">\n      Select A</button\n    ><button (click)=\"state.select('B')\">Select B</button>`,\n})\nexport class ItemList {\n  readonly state = inject(SelectionState);\n}\n@Component({\n  selector: 'item-details',\n  template: `<p>Selected: {{ state.selected() ?? 'None' }}</p>\n    <button (click)=\"state.select(null)\">Clear</button>`,\n})\nexport class ItemDetails {\n  readonly state = inject(SelectionState);\n}\n@Component({\n  selector: 'app-root',\n  providers: [SelectionState],\n  imports: [ItemList, ItemDetails],\n  template: '<item-list/><item-details/>',\n})\nexport class App {}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './state';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'state.ts':
          "import {\n  Component,\n  Injectable,\n  inject,\n  signal,\n} from '@angular/core';\n@Injectable()\nexport class SelectionState {\n  private readonly value = signal<string | null>(null);\n  readonly selected = this.value.asReadonly();\n  select(id: string | null): void {\n    this.value.set(id);\n  }\n}\n@Component({\n  selector: 'item-list',\n  template: `<button (click)=\"state.select('A')\">\n      Select A</button\n    ><button (click)=\"state.select('B')\">Select B</button>`,\n})\nexport class ItemList {\n  readonly state = inject(SelectionState);\n}\n@Component({\n  selector: 'item-details',\n  template: `<p>Selected: {{ state.selected() ?? 'None' }}</p>\n    <button (click)=\"state.select(null)\">Clear</button>`,\n})\nexport class ItemDetails {\n  readonly state = inject(SelectionState);\n}\n@Component({\n  selector: 'app-root',\n  providers: [SelectionState],\n  imports: [ItemList, ItemDetails],\n  template: '<item-list/><item-details/>',\n})\nexport class App {}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './state';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'State lifetime is scoped to the owner feature.',
        'Children use readonly selectors and explicit service intents.',
        'Navigating away destroys feature-local state unless persistence is intentional.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// state.ts\nimport {\n  Component,\n  Injectable,\n  inject,\n  signal,\n} from '@angular/core';\n@Injectable()\nexport class SelectionState {\n  private readonly value = signal<string | null>(null);\n  readonly selected = this.value.asReadonly();\n  select(id: string | null): void {\n    this.value.set(id);\n  }\n}\n@Component({\n  selector: 'item-list',\n  template: `<button (click)=\"state.select('A')\">\n      Select A</button\n    ><button (click)=\"state.select('B')\">Select B</button>`,\n})\nexport class ItemList {\n  readonly state = inject(SelectionState);\n}\n@Component({\n  selector: 'item-details',\n  template: `<p>Selected: {{ state.selected() ?? 'None' }}</p>\n    <button (click)=\"state.select(null)\">Clear</button>`,\n})\nexport class ItemDetails {\n  readonly state = inject(SelectionState);\n}\n@Component({\n  selector: 'app-root',\n  providers: [SelectionState],\n  imports: [ItemList, ItemDetails],\n  template: '<item-list/><item-details/>',\n})\nexport class App {}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './state';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'state.ts':
          "import {\n  Component,\n  Injectable,\n  inject,\n  signal,\n} from '@angular/core';\n@Injectable()\nexport class SelectionState {\n  private readonly value = signal<string | null>(null);\n  readonly selected = this.value.asReadonly();\n  select(id: string | null): void {\n    this.value.set(id);\n  }\n}\n@Component({\n  selector: 'item-list',\n  template: `<button (click)=\"state.select('A')\">\n      Select A</button\n    ><button (click)=\"state.select('B')\">Select B</button>`,\n})\nexport class ItemList {\n  readonly state = inject(SelectionState);\n}\n@Component({\n  selector: 'item-details',\n  template: `<p>Selected: {{ state.selected() ?? 'None' }}</p>\n    <button (click)=\"state.select(null)\">Clear</button>`,\n})\nexport class ItemDetails {\n  readonly state = inject(SelectionState);\n}\n@Component({\n  selector: 'app-root',\n  providers: [SelectionState],\n  imports: [ItemList, ItemDetails],\n  template: '<item-list/><item-details/>',\n})\nexport class App {}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './state';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'State lifetime is scoped to the owner feature.',
        'Children use readonly selectors and explicit service intents.',
        'Navigating away destroys feature-local state unless persistence is intentional.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'state.ts': '// Define a scoped state service.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'State lifetime is scoped to the owner feature.',
      'Children use readonly selectors and explicit service intents.',
      'Navigating away destroys feature-local state unless persistence is intentional.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Share state between unrelated child components through a scoped service without duplicate editable collections. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'http-authentication-interceptor',
    slug: 'http-authentication-interceptor',
    title: 'HTTP Authentication Interceptor',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Add a token only to the intended API origin and preserve immutable requests. Explain refresh concurrency and server authorization boundaries.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Implement a functional interceptor.\n',
    tests: [],
    basic: {
      code: "// auth.interceptor.ts\nimport { Injectable, inject, signal } from '@angular/core';\nimport { HttpInterceptorFn } from '@angular/common/http';\n@Injectable({ providedIn: 'root' })\nexport class AuthState {\n  readonly token = signal<string | null>(null);\n}\nexport const authInterceptor: HttpInterceptorFn = (\n  request,\n  next,\n) => {\n  const token = inject(AuthState).token();\n  const url = new URL(request.url, location.origin);\n  const allowed =\n    url.origin === location.origin &&\n    url.pathname.startsWith('/api/');\n  return next(\n    allowed && token\n      ? request.clone({\n          setHeaders: { Authorization: 'Bearer ' + token },\n        })\n      : request,\n  );\n};\n\n// app.ts\nimport { Component, inject } from '@angular/core';\nimport { AuthState } from './auth.interceptor';\n@Component({\n  selector: 'app-root',\n  template:\n    '<p>The interceptor attaches an in-memory token only to same-origin /api/ requests.</p>',\n})\nexport class App {\n  readonly auth = inject(AuthState);\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport {\n  provideHttpClient,\n  withInterceptors,\n} from '@angular/common/http';\nimport { authInterceptor } from './auth.interceptor';\nexport const appConfig: ApplicationConfig = {\n  providers: [\n    provideHttpClient(withInterceptors([authInterceptor])),\n  ],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'auth.interceptor.ts':
          "import { Injectable, inject, signal } from '@angular/core';\nimport { HttpInterceptorFn } from '@angular/common/http';\n@Injectable({ providedIn: 'root' })\nexport class AuthState {\n  readonly token = signal<string | null>(null);\n}\nexport const authInterceptor: HttpInterceptorFn = (\n  request,\n  next,\n) => {\n  const token = inject(AuthState).token();\n  const url = new URL(request.url, location.origin);\n  const allowed =\n    url.origin === location.origin &&\n    url.pathname.startsWith('/api/');\n  return next(\n    allowed && token\n      ? request.clone({\n          setHeaders: { Authorization: 'Bearer ' + token },\n        })\n      : request,\n  );\n};\n",
        'app.ts':
          "import { Component, inject } from '@angular/core';\nimport { AuthState } from './auth.interceptor';\n@Component({\n  selector: 'app-root',\n  template:\n    '<p>The interceptor attaches an in-memory token only to same-origin /api/ requests.</p>',\n})\nexport class App {\n  readonly auth = inject(AuthState);\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport {\n  provideHttpClient,\n  withInterceptors,\n} from '@angular/common/http';\nimport { authInterceptor } from './auth.interceptor';\nexport const appConfig: ApplicationConfig = {\n  providers: [\n    provideHttpClient(withInterceptors([authInterceptor])),\n  ],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'The token is not sent to arbitrary origins or unrelated resources.',
        'Request cloning preserves HttpClient immutability.',
        '401, logout, refresh races and server authorization are discussed and tested.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// auth.interceptor.ts\nimport { Injectable, inject, signal } from '@angular/core';\nimport { HttpInterceptorFn } from '@angular/common/http';\n@Injectable({ providedIn: 'root' })\nexport class AuthState {\n  readonly token = signal<string | null>(null);\n}\nexport const authInterceptor: HttpInterceptorFn = (\n  request,\n  next,\n) => {\n  const token = inject(AuthState).token();\n  const url = new URL(request.url, location.origin);\n  const allowed =\n    url.origin === location.origin &&\n    url.pathname.startsWith('/api/');\n  return next(\n    allowed && token\n      ? request.clone({\n          setHeaders: { Authorization: 'Bearer ' + token },\n        })\n      : request,\n  );\n};\n\n// app.ts\nimport { Component, inject } from '@angular/core';\nimport { AuthState } from './auth.interceptor';\n@Component({\n  selector: 'app-root',\n  template:\n    '<p>The interceptor attaches an in-memory token only to same-origin /api/ requests.</p>',\n})\nexport class App {\n  readonly auth = inject(AuthState);\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport {\n  provideHttpClient,\n  withInterceptors,\n} from '@angular/common/http';\nimport { authInterceptor } from './auth.interceptor';\nexport const appConfig: ApplicationConfig = {\n  providers: [\n    provideHttpClient(withInterceptors([authInterceptor])),\n  ],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'auth.interceptor.ts':
          "import { Injectable, inject, signal } from '@angular/core';\nimport { HttpInterceptorFn } from '@angular/common/http';\n@Injectable({ providedIn: 'root' })\nexport class AuthState {\n  readonly token = signal<string | null>(null);\n}\nexport const authInterceptor: HttpInterceptorFn = (\n  request,\n  next,\n) => {\n  const token = inject(AuthState).token();\n  const url = new URL(request.url, location.origin);\n  const allowed =\n    url.origin === location.origin &&\n    url.pathname.startsWith('/api/');\n  return next(\n    allowed && token\n      ? request.clone({\n          setHeaders: { Authorization: 'Bearer ' + token },\n        })\n      : request,\n  );\n};\n",
        'app.ts':
          "import { Component, inject } from '@angular/core';\nimport { AuthState } from './auth.interceptor';\n@Component({\n  selector: 'app-root',\n  template:\n    '<p>The interceptor attaches an in-memory token only to same-origin /api/ requests.</p>',\n})\nexport class App {\n  readonly auth = inject(AuthState);\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport {\n  provideHttpClient,\n  withInterceptors,\n} from '@angular/common/http';\nimport { authInterceptor } from './auth.interceptor';\nexport const appConfig: ApplicationConfig = {\n  providers: [\n    provideHttpClient(withInterceptors([authInterceptor])),\n  ],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'The token is not sent to arbitrary origins or unrelated resources.',
        'Request cloning preserves HttpClient immutability.',
        '401, logout, refresh races and server authorization are discussed and tested.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'auth.interceptor.ts': '// Implement a functional interceptor.\n',
      'app.ts': '// Implement this file using the challenge contract.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'The token is not sent to arbitrary origins or unrelated resources.',
      'Request cloning preserves HttpClient immutability.',
      '401, logout, refresh races and server authorization are discussed and tested.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Add a token only to the intended API origin and preserve immutable requests. Explain refresh concurrency and server authorization boundaries. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'pagination-and-sorting',
    slug: 'pagination-and-sorting',
    title: 'Pagination and Sorting',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Create deterministic query state for pagination and sorting, preserving one query source and clear server/client responsibilities.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Define page and sort state.\n',
    tests: [],
    basic: {
      code: "// query.ts\nimport {\n  Component,\n  computed,\n  inject,\n  signal,\n} from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport {\n  toObservable,\n  toSignal,\n} from '@angular/core/rxjs-interop';\nimport {\n  catchError,\n  map,\n  of,\n  startWith,\n  switchMap,\n} from 'rxjs';\ninterface Item {\n  id: string;\n  name: string;\n}\ninterface Result {\n  items: Item[];\n  error: string;\n  loading: boolean;\n}\n@Component({\n  selector: 'app-root',\n  template: `<label\n      >Sort<select [value]=\"sort()\" (change)=\"setSort($event)\">\n        <option value=\"name:asc\">Name ascending</option>\n        <option value=\"name:desc\">Name descending</option>\n      </select></label\n    ><button\n      (click)=\"page.set(page() - 1)\"\n      [disabled]=\"page() === 0\"\n    >\n      Previous</button\n    ><button\n      (click)=\"page.set(page() + 1)\"\n      [disabled]=\"\n        result().loading || result().items.length < pageSize()\n      \"\n    >\n      Next\n    </button>\n    <p>Page {{ page() + 1 }}</p>\n    @if (result().error) {\n      <p role=\"alert\">{{ result().error }}</p>\n    }\n    @if (result().loading) {\n      <p role=\"status\">Loading…</p>\n    }\n    @for (item of result().items; track item.id) {\n      <p>{{ item.name }}</p>\n    }`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly page = signal(0);\n  readonly pageSize = signal(20);\n  readonly sort = signal('name:asc');\n  readonly query = computed(() => ({\n    page: this.page(),\n    pageSize: this.pageSize(),\n    sort: this.sort(),\n  }));\n  readonly result = toSignal(\n    toObservable(this.query).pipe(\n      switchMap((query) =>\n        this.http\n          .get<Item[]>('/api/items', { params: query })\n          .pipe(\n            map((items) => ({\n              items,\n              error: '',\n              loading: false,\n            })),\n            catchError(() =>\n              of<Result>({\n                items: [],\n                error:\n                  'Load failed. Change page or sort to retry.',\n                loading: false,\n              }),\n            ),\n            startWith<Result>({\n              items: [],\n              error: '',\n              loading: true,\n            }),\n          ),\n      ),\n    ),\n    { initialValue: { items: [], error: '', loading: false } },\n  );\n  setSort(event: Event): void {\n    this.sort.set((event.target as HTMLSelectElement).value);\n    this.page.set(0);\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './query';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'query.ts':
          "import {\n  Component,\n  computed,\n  inject,\n  signal,\n} from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport {\n  toObservable,\n  toSignal,\n} from '@angular/core/rxjs-interop';\nimport {\n  catchError,\n  map,\n  of,\n  startWith,\n  switchMap,\n} from 'rxjs';\ninterface Item {\n  id: string;\n  name: string;\n}\ninterface Result {\n  items: Item[];\n  error: string;\n  loading: boolean;\n}\n@Component({\n  selector: 'app-root',\n  template: `<label\n      >Sort<select [value]=\"sort()\" (change)=\"setSort($event)\">\n        <option value=\"name:asc\">Name ascending</option>\n        <option value=\"name:desc\">Name descending</option>\n      </select></label\n    ><button\n      (click)=\"page.set(page() - 1)\"\n      [disabled]=\"page() === 0\"\n    >\n      Previous</button\n    ><button\n      (click)=\"page.set(page() + 1)\"\n      [disabled]=\"\n        result().loading || result().items.length < pageSize()\n      \"\n    >\n      Next\n    </button>\n    <p>Page {{ page() + 1 }}</p>\n    @if (result().error) {\n      <p role=\"alert\">{{ result().error }}</p>\n    }\n    @if (result().loading) {\n      <p role=\"status\">Loading…</p>\n    }\n    @for (item of result().items; track item.id) {\n      <p>{{ item.name }}</p>\n    }`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly page = signal(0);\n  readonly pageSize = signal(20);\n  readonly sort = signal('name:asc');\n  readonly query = computed(() => ({\n    page: this.page(),\n    pageSize: this.pageSize(),\n    sort: this.sort(),\n  }));\n  readonly result = toSignal(\n    toObservable(this.query).pipe(\n      switchMap((query) =>\n        this.http\n          .get<Item[]>('/api/items', { params: query })\n          .pipe(\n            map((items) => ({\n              items,\n              error: '',\n              loading: false,\n            })),\n            catchError(() =>\n              of<Result>({\n                items: [],\n                error:\n                  'Load failed. Change page or sort to retry.',\n                loading: false,\n              }),\n            ),\n            startWith<Result>({\n              items: [],\n              error: '',\n              loading: true,\n            }),\n          ),\n      ),\n    ),\n    { initialValue: { items: [], error: '', loading: false } },\n  );\n  setSort(event: Event): void {\n    this.sort.set((event.target as HTMLSelectElement).value);\n    this.page.set(0);\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './query';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Changing sort resets the page intentionally.',
        'Concurrent queries cannot overwrite newer results.',
        'Boundary pages, empty results, stable tie-breakers and error state are covered.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// query.ts\nimport {\n  Component,\n  computed,\n  inject,\n  signal,\n} from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport {\n  toObservable,\n  toSignal,\n} from '@angular/core/rxjs-interop';\nimport {\n  catchError,\n  map,\n  of,\n  startWith,\n  switchMap,\n} from 'rxjs';\ninterface Item {\n  id: string;\n  name: string;\n}\ninterface Result {\n  items: Item[];\n  error: string;\n  loading: boolean;\n}\n@Component({\n  selector: 'app-root',\n  template: `<label\n      >Sort<select [value]=\"sort()\" (change)=\"setSort($event)\">\n        <option value=\"name:asc\">Name ascending</option>\n        <option value=\"name:desc\">Name descending</option>\n      </select></label\n    ><button\n      (click)=\"page.set(page() - 1)\"\n      [disabled]=\"page() === 0\"\n    >\n      Previous</button\n    ><button\n      (click)=\"page.set(page() + 1)\"\n      [disabled]=\"\n        result().loading || result().items.length < pageSize()\n      \"\n    >\n      Next\n    </button>\n    <p>Page {{ page() + 1 }}</p>\n    @if (result().error) {\n      <p role=\"alert\">{{ result().error }}</p>\n    }\n    @if (result().loading) {\n      <p role=\"status\">Loading…</p>\n    }\n    @for (item of result().items; track item.id) {\n      <p>{{ item.name }}</p>\n    }`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly page = signal(0);\n  readonly pageSize = signal(20);\n  readonly sort = signal('name:asc');\n  readonly query = computed(() => ({\n    page: this.page(),\n    pageSize: this.pageSize(),\n    sort: this.sort(),\n  }));\n  readonly result = toSignal(\n    toObservable(this.query).pipe(\n      switchMap((query) =>\n        this.http\n          .get<Item[]>('/api/items', { params: query })\n          .pipe(\n            map((items) => ({\n              items,\n              error: '',\n              loading: false,\n            })),\n            catchError(() =>\n              of<Result>({\n                items: [],\n                error:\n                  'Load failed. Change page or sort to retry.',\n                loading: false,\n              }),\n            ),\n            startWith<Result>({\n              items: [],\n              error: '',\n              loading: true,\n            }),\n          ),\n      ),\n    ),\n    { initialValue: { items: [], error: '', loading: false } },\n  );\n  setSort(event: Event): void {\n    this.sort.set((event.target as HTMLSelectElement).value);\n    this.page.set(0);\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './query';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'query.ts':
          "import {\n  Component,\n  computed,\n  inject,\n  signal,\n} from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport {\n  toObservable,\n  toSignal,\n} from '@angular/core/rxjs-interop';\nimport {\n  catchError,\n  map,\n  of,\n  startWith,\n  switchMap,\n} from 'rxjs';\ninterface Item {\n  id: string;\n  name: string;\n}\ninterface Result {\n  items: Item[];\n  error: string;\n  loading: boolean;\n}\n@Component({\n  selector: 'app-root',\n  template: `<label\n      >Sort<select [value]=\"sort()\" (change)=\"setSort($event)\">\n        <option value=\"name:asc\">Name ascending</option>\n        <option value=\"name:desc\">Name descending</option>\n      </select></label\n    ><button\n      (click)=\"page.set(page() - 1)\"\n      [disabled]=\"page() === 0\"\n    >\n      Previous</button\n    ><button\n      (click)=\"page.set(page() + 1)\"\n      [disabled]=\"\n        result().loading || result().items.length < pageSize()\n      \"\n    >\n      Next\n    </button>\n    <p>Page {{ page() + 1 }}</p>\n    @if (result().error) {\n      <p role=\"alert\">{{ result().error }}</p>\n    }\n    @if (result().loading) {\n      <p role=\"status\">Loading…</p>\n    }\n    @for (item of result().items; track item.id) {\n      <p>{{ item.name }}</p>\n    }`,\n})\nexport class App {\n  private readonly http = inject(HttpClient);\n  readonly page = signal(0);\n  readonly pageSize = signal(20);\n  readonly sort = signal('name:asc');\n  readonly query = computed(() => ({\n    page: this.page(),\n    pageSize: this.pageSize(),\n    sort: this.sort(),\n  }));\n  readonly result = toSignal(\n    toObservable(this.query).pipe(\n      switchMap((query) =>\n        this.http\n          .get<Item[]>('/api/items', { params: query })\n          .pipe(\n            map((items) => ({\n              items,\n              error: '',\n              loading: false,\n            })),\n            catchError(() =>\n              of<Result>({\n                items: [],\n                error:\n                  'Load failed. Change page or sort to retry.',\n                loading: false,\n              }),\n            ),\n            startWith<Result>({\n              items: [],\n              error: '',\n              loading: true,\n            }),\n          ),\n      ),\n    ),\n    { initialValue: { items: [], error: '', loading: false } },\n  );\n  setSort(event: Event): void {\n    this.sort.set((event.target as HTMLSelectElement).value);\n    this.page.set(0);\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './query';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Changing sort resets the page intentionally.',
        'Concurrent queries cannot overwrite newer results.',
        'Boundary pages, empty results, stable tie-breakers and error state are covered.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'query.ts': '// Define page and sort state.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'Changing sort resets the page intentionally.',
      'Concurrent queries cannot overwrite newer results.',
      'Boundary pages, empty results, stable tie-breakers and error state are covered.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Create deterministic query state for pagination and sorting, preserving one query source and clear server/client responsibilities. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'loading-error-and-empty-states',
    slug: 'loading-error-and-empty-states',
    title: 'Loading, Error and Empty States',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Model resource states with a discriminated union and render mutually exclusive, accessible UI states.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Define explicit states and rendering.\n',
    tests: [],
    basic: {
      code: "// state.ts\nimport {\n  Component,\n  DestroyRef,\n  computed,\n  inject,\n  signal,\n} from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { takeUntilDestroyed } from '@angular/core/rxjs-interop';\ninterface Item {\n  id: string;\n  name: string;\n}\ntype LoadState =\n  | { kind: 'idle' }\n  | { kind: 'loading' }\n  | { kind: 'error'; message: string }\n  | { kind: 'ready'; data: Item[] };\n@Component({ selector: 'app-root', templateUrl: './view.html' })\nexport class App {\n  private readonly http = inject(HttpClient);\n  private readonly destroy = inject(DestroyRef);\n  readonly state = signal<LoadState>({ kind: 'idle' });\n  readonly readyItems = computed(() => {\n    const state = this.state();\n    return state.kind === 'ready' ? state.data : [];\n  });\n  load(): void {\n    if (this.state().kind === 'loading') return;\n    this.state.set({ kind: 'loading' });\n    this.http\n      .get<Item[]>('/api/items')\n      .pipe(takeUntilDestroyed(this.destroy))\n      .subscribe({\n        next: (data) => this.state.set({ kind: 'ready', data }),\n        error: () =>\n          this.state.set({\n            kind: 'error',\n            message: 'Could not load data.',\n          }),\n      });\n  }\n}\n\n// view.html\n@switch (state().kind) {\n  @case ('idle') {\n    <button type=\"button\" (click)=\"load()\">Load</button>\n  }\n  @case ('loading') {\n    <p role=\"status\">Loading…</p>\n  }\n  @case ('error') {\n    <p role=\"alert\">Could not load data.</p>\n    <button type=\"button\" (click)=\"load()\">Retry</button>\n  }\n  @case ('ready') {\n    @for (item of readyItems(); track item.id) {\n      <p>{{ item.name }}</p>\n    } @empty {\n      <p>No results for this query.</p>\n    }\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './state';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'state.ts':
          "import {\n  Component,\n  DestroyRef,\n  computed,\n  inject,\n  signal,\n} from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { takeUntilDestroyed } from '@angular/core/rxjs-interop';\ninterface Item {\n  id: string;\n  name: string;\n}\ntype LoadState =\n  | { kind: 'idle' }\n  | { kind: 'loading' }\n  | { kind: 'error'; message: string }\n  | { kind: 'ready'; data: Item[] };\n@Component({ selector: 'app-root', templateUrl: './view.html' })\nexport class App {\n  private readonly http = inject(HttpClient);\n  private readonly destroy = inject(DestroyRef);\n  readonly state = signal<LoadState>({ kind: 'idle' });\n  readonly readyItems = computed(() => {\n    const state = this.state();\n    return state.kind === 'ready' ? state.data : [];\n  });\n  load(): void {\n    if (this.state().kind === 'loading') return;\n    this.state.set({ kind: 'loading' });\n    this.http\n      .get<Item[]>('/api/items')\n      .pipe(takeUntilDestroyed(this.destroy))\n      .subscribe({\n        next: (data) => this.state.set({ kind: 'ready', data }),\n        error: () =>\n          this.state.set({\n            kind: 'error',\n            message: 'Could not load data.',\n          }),\n      });\n  }\n}\n",
        'view.html':
          '@switch (state().kind) {\n  @case (\'idle\') {\n    <button type="button" (click)="load()">Load</button>\n  }\n  @case (\'loading\') {\n    <p role="status">Loading…</p>\n  }\n  @case (\'error\') {\n    <p role="alert">Could not load data.</p>\n    <button type="button" (click)="load()">Retry</button>\n  }\n  @case (\'ready\') {\n    @for (item of readyItems(); track item.id) {\n      <p>{{ item.name }}</p>\n    } @empty {\n      <p>No results for this query.</p>\n    }\n  }\n}\n',
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './state';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'An unrequested resource is not presented as a successful empty result.',
        'Failure does not leave the page blocked and offers a real retry.',
        'Status announcements do not disrupt focus or repeat unnecessarily.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// state.ts\nimport {\n  Component,\n  DestroyRef,\n  computed,\n  inject,\n  signal,\n} from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { takeUntilDestroyed } from '@angular/core/rxjs-interop';\ninterface Item {\n  id: string;\n  name: string;\n}\ntype LoadState =\n  | { kind: 'idle' }\n  | { kind: 'loading' }\n  | { kind: 'error'; message: string }\n  | { kind: 'ready'; data: Item[] };\n@Component({ selector: 'app-root', templateUrl: './view.html' })\nexport class App {\n  private readonly http = inject(HttpClient);\n  private readonly destroy = inject(DestroyRef);\n  readonly state = signal<LoadState>({ kind: 'idle' });\n  readonly readyItems = computed(() => {\n    const state = this.state();\n    return state.kind === 'ready' ? state.data : [];\n  });\n  load(): void {\n    if (this.state().kind === 'loading') return;\n    this.state.set({ kind: 'loading' });\n    this.http\n      .get<Item[]>('/api/items')\n      .pipe(takeUntilDestroyed(this.destroy))\n      .subscribe({\n        next: (data) => this.state.set({ kind: 'ready', data }),\n        error: () =>\n          this.state.set({\n            kind: 'error',\n            message: 'Could not load data.',\n          }),\n      });\n  }\n}\n\n// view.html\n@switch (state().kind) {\n  @case ('idle') {\n    <button type=\"button\" (click)=\"load()\">Load</button>\n  }\n  @case ('loading') {\n    <p role=\"status\">Loading…</p>\n  }\n  @case ('error') {\n    <p role=\"alert\">Could not load data.</p>\n    <button type=\"button\" (click)=\"load()\">Retry</button>\n  }\n  @case ('ready') {\n    @for (item of readyItems(); track item.id) {\n      <p>{{ item.name }}</p>\n    } @empty {\n      <p>No results for this query.</p>\n    }\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './state';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'state.ts':
          "import {\n  Component,\n  DestroyRef,\n  computed,\n  inject,\n  signal,\n} from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { takeUntilDestroyed } from '@angular/core/rxjs-interop';\ninterface Item {\n  id: string;\n  name: string;\n}\ntype LoadState =\n  | { kind: 'idle' }\n  | { kind: 'loading' }\n  | { kind: 'error'; message: string }\n  | { kind: 'ready'; data: Item[] };\n@Component({ selector: 'app-root', templateUrl: './view.html' })\nexport class App {\n  private readonly http = inject(HttpClient);\n  private readonly destroy = inject(DestroyRef);\n  readonly state = signal<LoadState>({ kind: 'idle' });\n  readonly readyItems = computed(() => {\n    const state = this.state();\n    return state.kind === 'ready' ? state.data : [];\n  });\n  load(): void {\n    if (this.state().kind === 'loading') return;\n    this.state.set({ kind: 'loading' });\n    this.http\n      .get<Item[]>('/api/items')\n      .pipe(takeUntilDestroyed(this.destroy))\n      .subscribe({\n        next: (data) => this.state.set({ kind: 'ready', data }),\n        error: () =>\n          this.state.set({\n            kind: 'error',\n            message: 'Could not load data.',\n          }),\n      });\n  }\n}\n",
        'view.html':
          '@switch (state().kind) {\n  @case (\'idle\') {\n    <button type="button" (click)="load()">Load</button>\n  }\n  @case (\'loading\') {\n    <p role="status">Loading…</p>\n  }\n  @case (\'error\') {\n    <p role="alert">Could not load data.</p>\n    <button type="button" (click)="load()">Retry</button>\n  }\n  @case (\'ready\') {\n    @for (item of readyItems(); track item.id) {\n      <p>{{ item.name }}</p>\n    } @empty {\n      <p>No results for this query.</p>\n    }\n  }\n}\n',
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './state';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'An unrequested resource is not presented as a successful empty result.',
        'Failure does not leave the page blocked and offers a real retry.',
        'Status announcements do not disrupt focus or repeat unnecessarily.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'state.ts': '// Define explicit states and rendering.\n',
      'view.html': '<!-- Implement the template. -->\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'An unrequested resource is not presented as a successful empty result.',
      'Failure does not leave the page blocked and offers a real retry.',
      'Status announcements do not disrupt focus or repeat unnecessarily.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Model resource states with a discriminated union and render mutually exclusive, accessible UI states. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'implement-a-custom-pipe',
    slug: 'implement-a-custom-pipe',
    title: 'Implement a Custom Pipe',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Create a pure formatting pipe with explicit null handling and tests that distinguish formatting from data fetching.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Create a pure initials pipe.\n',
    tests: [],
    basic: {
      code: "// initials.pipe.ts\nimport { Pipe, PipeTransform } from '@angular/core';\n@Pipe({ name: 'initials', pure: true })\nexport class InitialsPipe implements PipeTransform {\n  transform(value: string | null | undefined): string {\n    return (value ?? '')\n      .trim()\n      .split(/\\s+/)\n      .filter(Boolean)\n      .map((part) => Array.from(part)[0])\n      .join('')\n      .toUpperCase();\n  }\n}\n\n// app.ts\nimport { Component } from '@angular/core';\nimport { InitialsPipe } from './initials.pipe';\n@Component({\n  selector: 'app-root',\n  imports: [InitialsPipe],\n  template: `<p>{{ 'Ada Lovelace' | initials }}</p>\n    <p>{{ null | initials }}</p>`,\n})\nexport class App {}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'initials.pipe.ts':
          "import { Pipe, PipeTransform } from '@angular/core';\n@Pipe({ name: 'initials', pure: true })\nexport class InitialsPipe implements PipeTransform {\n  transform(value: string | null | undefined): string {\n    return (value ?? '')\n      .trim()\n      .split(/\\s+/)\n      .filter(Boolean)\n      .map((part) => Array.from(part)[0])\n      .join('')\n      .toUpperCase();\n  }\n}\n",
        'app.ts':
          "import { Component } from '@angular/core';\nimport { InitialsPipe } from './initials.pipe';\n@Component({\n  selector: 'app-root',\n  imports: [InitialsPipe],\n  template: `<p>{{ 'Ada Lovelace' | initials }}</p>\n    <p>{{ null | initials }}</p>`,\n})\nexport class App {}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Empty and nullable values produce a defined result.',
        'The pipe is pure and has no network or state side effects.',
        'Whitespace and Unicode code points are considered.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// initials.pipe.ts\nimport { Pipe, PipeTransform } from '@angular/core';\n@Pipe({ name: 'initials', pure: true })\nexport class InitialsPipe implements PipeTransform {\n  transform(value: string | null | undefined): string {\n    return (value ?? '')\n      .trim()\n      .split(/\\s+/)\n      .filter(Boolean)\n      .map((part) => Array.from(part)[0])\n      .join('')\n      .toUpperCase();\n  }\n}\n\n// app.ts\nimport { Component } from '@angular/core';\nimport { InitialsPipe } from './initials.pipe';\n@Component({\n  selector: 'app-root',\n  imports: [InitialsPipe],\n  template: `<p>{{ 'Ada Lovelace' | initials }}</p>\n    <p>{{ null | initials }}</p>`,\n})\nexport class App {}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'initials.pipe.ts':
          "import { Pipe, PipeTransform } from '@angular/core';\n@Pipe({ name: 'initials', pure: true })\nexport class InitialsPipe implements PipeTransform {\n  transform(value: string | null | undefined): string {\n    return (value ?? '')\n      .trim()\n      .split(/\\s+/)\n      .filter(Boolean)\n      .map((part) => Array.from(part)[0])\n      .join('')\n      .toUpperCase();\n  }\n}\n",
        'app.ts':
          "import { Component } from '@angular/core';\nimport { InitialsPipe } from './initials.pipe';\n@Component({\n  selector: 'app-root',\n  imports: [InitialsPipe],\n  template: `<p>{{ 'Ada Lovelace' | initials }}</p>\n    <p>{{ null | initials }}</p>`,\n})\nexport class App {}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Empty and nullable values produce a defined result.',
        'The pipe is pure and has no network or state side effects.',
        'Whitespace and Unicode code points are considered.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'initials.pipe.ts': '// Create a pure initials pipe.\n',
      'app.ts': '// Implement this file using the challenge contract.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'Empty and nullable values produce a defined result.',
      'The pipe is pure and has no network or state side effects.',
      'Whitespace and Unicode code points are considered.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Create a pure formatting pipe with explicit null handling and tests that distinguish formatting from data fetching. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'build-a-reusable-modal',
    slug: 'build-a-reusable-modal',
    title: 'Build a Reusable Modal',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Build a dialog with accessible name, focus trap, Escape handling and focus restoration. Prefer CDK/Material primitives to an ad hoc overlay.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Define the dialog contract and lifecycle.\n',
    tests: [],
    basic: {
      code: "// modal.ts\nimport { Component, inject } from '@angular/core';\nimport {\n  MatDialog,\n  MatDialogModule,\n  MatDialogRef,\n  MAT_DIALOG_DATA,\n} from '@angular/material/dialog';\n@Component({\n  selector: 'lab-modal',\n  imports: [MatDialogModule],\n  template: `<h2 mat-dialog-title>{{ title }}</h2>\n    <mat-dialog-content\n      >Confirm that you reviewed the\n      details.</mat-dialog-content\n    ><mat-dialog-actions\n      ><button (click)=\"ref.close(false)\">Cancel</button\n      ><button (click)=\"ref.close(true)\">\n        Confirm\n      </button></mat-dialog-actions\n    >`,\n})\nexport class Modal {\n  readonly title = inject<string>(MAT_DIALOG_DATA);\n  readonly ref = inject(MatDialogRef<Modal, boolean>);\n}\n@Component({\n  selector: 'app-root',\n  template: `<button (click)=\"open()\">Open details</button>\n    <p>{{ message }}</p>`,\n})\nexport class App {\n  private readonly dialog = inject(MatDialog);\n  message = '';\n  open(): void {\n    this.dialog\n      .open(Modal, {\n        data: 'Review details',\n        restoreFocus: true,\n        autoFocus: 'first-tabbable',\n      })\n      .afterClosed()\n      .subscribe((confirmed) => {\n        this.message = confirmed ? 'Confirmed' : 'Cancelled';\n      });\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './modal';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'modal.ts':
          "import { Component, inject } from '@angular/core';\nimport {\n  MatDialog,\n  MatDialogModule,\n  MatDialogRef,\n  MAT_DIALOG_DATA,\n} from '@angular/material/dialog';\n@Component({\n  selector: 'lab-modal',\n  imports: [MatDialogModule],\n  template: `<h2 mat-dialog-title>{{ title }}</h2>\n    <mat-dialog-content\n      >Confirm that you reviewed the\n      details.</mat-dialog-content\n    ><mat-dialog-actions\n      ><button (click)=\"ref.close(false)\">Cancel</button\n      ><button (click)=\"ref.close(true)\">\n        Confirm\n      </button></mat-dialog-actions\n    >`,\n})\nexport class Modal {\n  readonly title = inject<string>(MAT_DIALOG_DATA);\n  readonly ref = inject(MatDialogRef<Modal, boolean>);\n}\n@Component({\n  selector: 'app-root',\n  template: `<button (click)=\"open()\">Open details</button>\n    <p>{{ message }}</p>`,\n})\nexport class App {\n  private readonly dialog = inject(MatDialog);\n  message = '';\n  open(): void {\n    this.dialog\n      .open(Modal, {\n        data: 'Review details',\n        restoreFocus: true,\n        autoFocus: 'first-tabbable',\n      })\n      .afterClosed()\n      .subscribe((confirmed) => {\n        this.message = confirmed ? 'Confirmed' : 'Cancelled';\n      });\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './modal';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Focus enters the dialog and stays inside while open.',
        'Escape and close actions dismiss it and restore focus.',
        'Backdrop and scroll behavior are explicit, and background content is not keyboard-accessible.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// modal.ts\nimport { Component, inject } from '@angular/core';\nimport {\n  MatDialog,\n  MatDialogModule,\n  MatDialogRef,\n  MAT_DIALOG_DATA,\n} from '@angular/material/dialog';\n@Component({\n  selector: 'lab-modal',\n  imports: [MatDialogModule],\n  template: `<h2 mat-dialog-title>{{ title }}</h2>\n    <mat-dialog-content\n      >Confirm that you reviewed the\n      details.</mat-dialog-content\n    ><mat-dialog-actions\n      ><button (click)=\"ref.close(false)\">Cancel</button\n      ><button (click)=\"ref.close(true)\">\n        Confirm\n      </button></mat-dialog-actions\n    >`,\n})\nexport class Modal {\n  readonly title = inject<string>(MAT_DIALOG_DATA);\n  readonly ref = inject(MatDialogRef<Modal, boolean>);\n}\n@Component({\n  selector: 'app-root',\n  template: `<button (click)=\"open()\">Open details</button>\n    <p>{{ message }}</p>`,\n})\nexport class App {\n  private readonly dialog = inject(MatDialog);\n  message = '';\n  open(): void {\n    this.dialog\n      .open(Modal, {\n        data: 'Review details',\n        restoreFocus: true,\n        autoFocus: 'first-tabbable',\n      })\n      .afterClosed()\n      .subscribe((confirmed) => {\n        this.message = confirmed ? 'Confirmed' : 'Cancelled';\n      });\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './modal';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'modal.ts':
          "import { Component, inject } from '@angular/core';\nimport {\n  MatDialog,\n  MatDialogModule,\n  MatDialogRef,\n  MAT_DIALOG_DATA,\n} from '@angular/material/dialog';\n@Component({\n  selector: 'lab-modal',\n  imports: [MatDialogModule],\n  template: `<h2 mat-dialog-title>{{ title }}</h2>\n    <mat-dialog-content\n      >Confirm that you reviewed the\n      details.</mat-dialog-content\n    ><mat-dialog-actions\n      ><button (click)=\"ref.close(false)\">Cancel</button\n      ><button (click)=\"ref.close(true)\">\n        Confirm\n      </button></mat-dialog-actions\n    >`,\n})\nexport class Modal {\n  readonly title = inject<string>(MAT_DIALOG_DATA);\n  readonly ref = inject(MatDialogRef<Modal, boolean>);\n}\n@Component({\n  selector: 'app-root',\n  template: `<button (click)=\"open()\">Open details</button>\n    <p>{{ message }}</p>`,\n})\nexport class App {\n  private readonly dialog = inject(MatDialog);\n  message = '';\n  open(): void {\n    this.dialog\n      .open(Modal, {\n        data: 'Review details',\n        restoreFocus: true,\n        autoFocus: 'first-tabbable',\n      })\n      .afterClosed()\n      .subscribe((confirmed) => {\n        this.message = confirmed ? 'Confirmed' : 'Cancelled';\n      });\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './modal';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Focus enters the dialog and stays inside while open.',
        'Escape and close actions dismiss it and restore focus.',
        'Backdrop and scroll behavior are explicit, and background content is not keyboard-accessible.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'modal.ts': '// Define the dialog contract and lifecycle.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'Focus enters the dialog and stays inside while open.',
      'Escape and close actions dismiss it and restore focus.',
      'Backdrop and scroll behavior are explicit, and background content is not keyboard-accessible.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Build a dialog with accessible name, focus trap, Escape handling and focus restoration. Prefer CDK/Material primitives to an ad hoc overlay. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'build-a-tabs-component',
    slug: 'build-a-tabs-component',
    title: 'Build a Tabs Component',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Create accessible tabs with one active panel, keyboard navigation and correct tab/panel relationships.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '// Define active tab and keyboard navigation.\n',
    tests: [],
    basic: {
      code: "// tabs.ts\nimport { Component, signal } from '@angular/core';\n@Component({\n  selector: 'app-root',\n  template: `<div role=\"tablist\" aria-label=\"Study topics\">\n      @for (tab of tabs; track tab.id; let i = $index) {\n        <button\n          role=\"tab\"\n          [id]=\"'tab-' + tab.id\"\n          [attr.aria-selected]=\"active() === i\"\n          [attr.aria-controls]=\"'panel-' + tab.id\"\n          [tabIndex]=\"active() === i ? 0 : -1\"\n          (click)=\"active.set(i)\"\n          (keydown)=\"key($event, i)\"\n        >\n          {{ tab.label }}\n        </button>\n      }\n    </div>\n    @for (tab of tabs; track tab.id; let i = $index) {\n      <section\n        role=\"tabpanel\"\n        [id]=\"'panel-' + tab.id\"\n        [attr.aria-labelledby]=\"'tab-' + tab.id\"\n        [hidden]=\"active() !== i\"\n        tabindex=\"0\"\n      >\n        <p>{{ tab.content }}</p>\n      </section>\n    }`,\n})\nexport class App {\n  readonly active = signal(0);\n  readonly tabs = [\n    {\n      id: 'js',\n      label: 'JavaScript',\n      content: 'Explain lexical scope.',\n    },\n    {\n      id: 'angular',\n      label: 'Angular',\n      content: 'Explain computed state.',\n    },\n    {\n      id: 'rxjs',\n      label: 'RxJS',\n      content: 'Explain cancellation.',\n    },\n  ];\n  key(event: KeyboardEvent, index: number): void {\n    let next = index;\n    if (event.key === 'ArrowRight')\n      next = (index + 1) % this.tabs.length;\n    else if (event.key === 'ArrowLeft')\n      next = (index + this.tabs.length - 1) % this.tabs.length;\n    else if (event.key === 'Home') next = 0;\n    else if (event.key === 'End') next = this.tabs.length - 1;\n    else return;\n    event.preventDefault();\n    this.active.set(next);\n    (event.currentTarget as HTMLElement).parentElement\n      ?.querySelectorAll<HTMLButtonElement>('[role=tab]')\n      [next]?.focus();\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './tabs';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'tabs.ts':
          "import { Component, signal } from '@angular/core';\n@Component({\n  selector: 'app-root',\n  template: `<div role=\"tablist\" aria-label=\"Study topics\">\n      @for (tab of tabs; track tab.id; let i = $index) {\n        <button\n          role=\"tab\"\n          [id]=\"'tab-' + tab.id\"\n          [attr.aria-selected]=\"active() === i\"\n          [attr.aria-controls]=\"'panel-' + tab.id\"\n          [tabIndex]=\"active() === i ? 0 : -1\"\n          (click)=\"active.set(i)\"\n          (keydown)=\"key($event, i)\"\n        >\n          {{ tab.label }}\n        </button>\n      }\n    </div>\n    @for (tab of tabs; track tab.id; let i = $index) {\n      <section\n        role=\"tabpanel\"\n        [id]=\"'panel-' + tab.id\"\n        [attr.aria-labelledby]=\"'tab-' + tab.id\"\n        [hidden]=\"active() !== i\"\n        tabindex=\"0\"\n      >\n        <p>{{ tab.content }}</p>\n      </section>\n    }`,\n})\nexport class App {\n  readonly active = signal(0);\n  readonly tabs = [\n    {\n      id: 'js',\n      label: 'JavaScript',\n      content: 'Explain lexical scope.',\n    },\n    {\n      id: 'angular',\n      label: 'Angular',\n      content: 'Explain computed state.',\n    },\n    {\n      id: 'rxjs',\n      label: 'RxJS',\n      content: 'Explain cancellation.',\n    },\n  ];\n  key(event: KeyboardEvent, index: number): void {\n    let next = index;\n    if (event.key === 'ArrowRight')\n      next = (index + 1) % this.tabs.length;\n    else if (event.key === 'ArrowLeft')\n      next = (index + this.tabs.length - 1) % this.tabs.length;\n    else if (event.key === 'Home') next = 0;\n    else if (event.key === 'End') next = this.tabs.length - 1;\n    else return;\n    event.preventDefault();\n    this.active.set(next);\n    (event.currentTarget as HTMLElement).parentElement\n      ?.querySelectorAll<HTMLButtonElement>('[role=tab]')\n      [next]?.focus();\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './tabs';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Tabs have tablist/tab/tabpanel roles and accessible relationships.',
        'Arrow keys, Home/End and focus behavior follow the chosen tabs pattern.',
        'Only the active panel is exposed and stable IDs survive reordering.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// tabs.ts\nimport { Component, signal } from '@angular/core';\n@Component({\n  selector: 'app-root',\n  template: `<div role=\"tablist\" aria-label=\"Study topics\">\n      @for (tab of tabs; track tab.id; let i = $index) {\n        <button\n          role=\"tab\"\n          [id]=\"'tab-' + tab.id\"\n          [attr.aria-selected]=\"active() === i\"\n          [attr.aria-controls]=\"'panel-' + tab.id\"\n          [tabIndex]=\"active() === i ? 0 : -1\"\n          (click)=\"active.set(i)\"\n          (keydown)=\"key($event, i)\"\n        >\n          {{ tab.label }}\n        </button>\n      }\n    </div>\n    @for (tab of tabs; track tab.id; let i = $index) {\n      <section\n        role=\"tabpanel\"\n        [id]=\"'panel-' + tab.id\"\n        [attr.aria-labelledby]=\"'tab-' + tab.id\"\n        [hidden]=\"active() !== i\"\n        tabindex=\"0\"\n      >\n        <p>{{ tab.content }}</p>\n      </section>\n    }`,\n})\nexport class App {\n  readonly active = signal(0);\n  readonly tabs = [\n    {\n      id: 'js',\n      label: 'JavaScript',\n      content: 'Explain lexical scope.',\n    },\n    {\n      id: 'angular',\n      label: 'Angular',\n      content: 'Explain computed state.',\n    },\n    {\n      id: 'rxjs',\n      label: 'RxJS',\n      content: 'Explain cancellation.',\n    },\n  ];\n  key(event: KeyboardEvent, index: number): void {\n    let next = index;\n    if (event.key === 'ArrowRight')\n      next = (index + 1) % this.tabs.length;\n    else if (event.key === 'ArrowLeft')\n      next = (index + this.tabs.length - 1) % this.tabs.length;\n    else if (event.key === 'Home') next = 0;\n    else if (event.key === 'End') next = this.tabs.length - 1;\n    else return;\n    event.preventDefault();\n    this.active.set(next);\n    (event.currentTarget as HTMLElement).parentElement\n      ?.querySelectorAll<HTMLButtonElement>('[role=tab]')\n      [next]?.focus();\n  }\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './tabs';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'tabs.ts':
          "import { Component, signal } from '@angular/core';\n@Component({\n  selector: 'app-root',\n  template: `<div role=\"tablist\" aria-label=\"Study topics\">\n      @for (tab of tabs; track tab.id; let i = $index) {\n        <button\n          role=\"tab\"\n          [id]=\"'tab-' + tab.id\"\n          [attr.aria-selected]=\"active() === i\"\n          [attr.aria-controls]=\"'panel-' + tab.id\"\n          [tabIndex]=\"active() === i ? 0 : -1\"\n          (click)=\"active.set(i)\"\n          (keydown)=\"key($event, i)\"\n        >\n          {{ tab.label }}\n        </button>\n      }\n    </div>\n    @for (tab of tabs; track tab.id; let i = $index) {\n      <section\n        role=\"tabpanel\"\n        [id]=\"'panel-' + tab.id\"\n        [attr.aria-labelledby]=\"'tab-' + tab.id\"\n        [hidden]=\"active() !== i\"\n        tabindex=\"0\"\n      >\n        <p>{{ tab.content }}</p>\n      </section>\n    }`,\n})\nexport class App {\n  readonly active = signal(0);\n  readonly tabs = [\n    {\n      id: 'js',\n      label: 'JavaScript',\n      content: 'Explain lexical scope.',\n    },\n    {\n      id: 'angular',\n      label: 'Angular',\n      content: 'Explain computed state.',\n    },\n    {\n      id: 'rxjs',\n      label: 'RxJS',\n      content: 'Explain cancellation.',\n    },\n  ];\n  key(event: KeyboardEvent, index: number): void {\n    let next = index;\n    if (event.key === 'ArrowRight')\n      next = (index + 1) % this.tabs.length;\n    else if (event.key === 'ArrowLeft')\n      next = (index + this.tabs.length - 1) % this.tabs.length;\n    else if (event.key === 'Home') next = 0;\n    else if (event.key === 'End') next = this.tabs.length - 1;\n    else return;\n    event.preventDefault();\n    this.active.set(next);\n    (event.currentTarget as HTMLElement).parentElement\n      ?.querySelectorAll<HTMLButtonElement>('[role=tab]')\n      [next]?.focus();\n  }\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './tabs';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'Tabs have tablist/tab/tabpanel roles and accessible relationships.',
        'Arrow keys, Home/End and focus behavior follow the chosen tabs pattern.',
        'Only the active panel is exposed and stable IDs survive reordering.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'tabs.ts': '// Define active tab and keyboard navigation.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'Tabs have tablist/tab/tabpanel roles and accessible relationships.',
      'Arrow keys, Home/End and focus behavior follow the chosen tabs pattern.',
      'Only the active panel is exposed and stable IDs survive reordering.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Create accessible tabs with one active panel, keyboard navigation and correct tab/panel relationships. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'build-an-accessible-dropdown',
    slug: 'build-an-accessible-dropdown',
    title: 'Build an Accessible Dropdown',
    category: 'angular',
    difficulty: 'Medium',
    minutes: 30,
    mode: 'guided',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Build a selection control with a label, expanded state, keyboard navigation and a controlled selected value. Prefer a native select when its UX meets requirements.',
    descriptionEs:
      'Ejercicio guiado de Angular. Edita los archivos, valida en un entorno Angular real y utiliza la lista de aceptación para una autoevaluación honesta.',
    constraints: [
      'This local runner does not compile Angular templates or dependency injection.',
      'Use the external Angular playground or your own Angular 22 project to verify the implementation.',
      'Guided files include a complete reference component or service. Supply a real Angular workspace and API mocks where required.',
    ],
    edgeCases: [
      'Empty, loading and error states.',
      'Keyboard interaction and teardown.',
      'Repeated actions and stale asynchronous results.',
    ],
    hints: [
      'Separate data ownership from presentation.',
      'Define state transitions and accessible UI behavior before adding styling.',
      'Use the acceptance checklist and validate the complete files in Angular.',
    ],
    starter: '<!-- Implement the accessible control. -->',
    tests: [],
    basic: {
      code: "// dropdown.html\n<label\n  >Role<select [value]=\"selected()\" (change)=\"change($event)\">\n    <option value=\"\">Choose a role</option>\n    @for (option of options(); track option.id) {\n      <option [value]=\"option.id\">{{ option.label }}</option>\n    }\n  </select></label\n>\n\n// dropdown.ts\nimport { Component, input, model } from '@angular/core';\n@Component({\n  selector: 'role-picker',\n  templateUrl: './dropdown.html',\n})\nexport class RolePicker {\n  readonly options =\n    input.required<readonly { id: string; label: string }[]>();\n  readonly selected = model('');\n  change(event: Event): void {\n    this.selected.set(\n      (event.target as HTMLSelectElement).value,\n    );\n  }\n}\n\n// app.ts\nimport { Component, signal } from '@angular/core';\nimport { RolePicker } from './dropdown';\n@Component({\n  selector: 'app-root',\n  imports: [RolePicker],\n  template: `<role-picker\n      [options]=\"roles\"\n      [(selected)]=\"role\"\n    />\n    <p>Selected: {{ role() || 'None' }}</p>`,\n})\nexport class App {\n  readonly role = signal('');\n  readonly roles = [\n    { id: 'reader', label: 'Reader' },\n    { id: 'editor', label: 'Editor' },\n  ];\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'dropdown.html':
          '<label\n  >Role<select [value]="selected()" (change)="change($event)">\n    <option value="">Choose a role</option>\n    @for (option of options(); track option.id) {\n      <option [value]="option.id">{{ option.label }}</option>\n    }\n  </select></label\n>\n',
        'dropdown.ts':
          "import { Component, input, model } from '@angular/core';\n@Component({\n  selector: 'role-picker',\n  templateUrl: './dropdown.html',\n})\nexport class RolePicker {\n  readonly options =\n    input.required<readonly { id: string; label: string }[]>();\n  readonly selected = model('');\n  change(event: Event): void {\n    this.selected.set(\n      (event.target as HTMLSelectElement).value,\n    );\n  }\n}\n",
        'app.ts':
          "import { Component, signal } from '@angular/core';\nimport { RolePicker } from './dropdown';\n@Component({\n  selector: 'app-root',\n  imports: [RolePicker],\n  template: `<role-picker\n      [options]=\"roles\"\n      [(selected)]=\"role\"\n    />\n    <p>Selected: {{ role() || 'None' }}</p>`,\n})\nexport class App {\n  readonly role = signal('');\n  readonly roles = [\n    { id: 'reader', label: 'Reader' },\n    { id: 'editor', label: 'Editor' },\n  ];\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'The selected value has one canonical owner.',
        'Labels, keyboard behavior and focus are verified.',
        'Empty, disabled and dynamically changed options are handled without stale selection.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    optimized: {
      code: "// dropdown.html\n<label\n  >Role<select [value]=\"selected()\" (change)=\"change($event)\">\n    <option value=\"\">Choose a role</option>\n    @for (option of options(); track option.id) {\n      <option [value]=\"option.id\">{{ option.label }}</option>\n    }\n  </select></label\n>\n\n// dropdown.ts\nimport { Component, input, model } from '@angular/core';\n@Component({\n  selector: 'role-picker',\n  templateUrl: './dropdown.html',\n})\nexport class RolePicker {\n  readonly options =\n    input.required<readonly { id: string; label: string }[]>();\n  readonly selected = model('');\n  change(event: Event): void {\n    this.selected.set(\n      (event.target as HTMLSelectElement).value,\n    );\n  }\n}\n\n// app.ts\nimport { Component, signal } from '@angular/core';\nimport { RolePicker } from './dropdown';\n@Component({\n  selector: 'app-root',\n  imports: [RolePicker],\n  template: `<role-picker\n      [options]=\"roles\"\n      [(selected)]=\"role\"\n    />\n    <p>Selected: {{ role() || 'None' }}</p>`,\n})\nexport class App {\n  readonly role = signal('');\n  readonly roles = [\n    { id: 'reader', label: 'Reader' },\n    { id: 'editor', label: 'Editor' },\n  ];\n}\n\n// app.config.ts\nimport { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n\n// main.ts\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n\n// workspace.md\nUse an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n",
      files: {
        'dropdown.html':
          '<label\n  >Role<select [value]="selected()" (change)="change($event)">\n    <option value="">Choose a role</option>\n    @for (option of options(); track option.id) {\n      <option [value]="option.id">{{ option.label }}</option>\n    }\n  </select></label\n>\n',
        'dropdown.ts':
          "import { Component, input, model } from '@angular/core';\n@Component({\n  selector: 'role-picker',\n  templateUrl: './dropdown.html',\n})\nexport class RolePicker {\n  readonly options =\n    input.required<readonly { id: string; label: string }[]>();\n  readonly selected = model('');\n  change(event: Event): void {\n    this.selected.set(\n      (event.target as HTMLSelectElement).value,\n    );\n  }\n}\n",
        'app.ts':
          "import { Component, signal } from '@angular/core';\nimport { RolePicker } from './dropdown';\n@Component({\n  selector: 'app-root',\n  imports: [RolePicker],\n  template: `<role-picker\n      [options]=\"roles\"\n      [(selected)]=\"role\"\n    />\n    <p>Selected: {{ role() || 'None' }}</p>`,\n})\nexport class App {\n  readonly role = signal('');\n  readonly roles = [\n    { id: 'reader', label: 'Reader' },\n    { id: 'editor', label: 'Editor' },\n  ];\n}\n",
        'app.config.ts':
          "import { ApplicationConfig } from '@angular/core';\nimport { provideHttpClient } from '@angular/common/http';\nexport const appConfig: ApplicationConfig = {\n  providers: [provideHttpClient()],\n};\n",
        'main.ts':
          "import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\nimport { appConfig } from './app.config';\nbootstrapApplication(App, appConfig).catch(console.error);\n",
        'workspace.md':
          'Use an Angular 22 standalone workspace. Put these files together under src/app, adapt the main.ts import path, and use <app-root></app-root> in index.html. Install matching @angular/material and @angular/cdk for the modal. API exercises require the documented /api endpoints or HttpClientTesting mocks; this lab does not provide a backend. Run the Angular workspace build and its tests there; this local guided editor does not compile components.\n',
      },
      steps: [
        'The selected value has one canonical owner.',
        'Labels, keyboard behavior and focus are verified.',
        'Empty, disabled and dynamically changed options are handled without stale selection.',
      ],
      time: 'Depends on the UI/data workload',
      space: 'Depends on retained component state',
      explanation:
        'Open the files in a compatible Angular environment and verify each acceptance criterion. Local checkboxes are self-assessment, not automated Angular compilation.',
      alternatives: [
        'Compare local component state with a feature-scoped service when multiple consumers need the same data.',
      ],
    },
    files: {
      'dropdown.html': '<!-- Implement the accessible control. -->',
      'dropdown.ts': '// Implement this file using the challenge contract.\n',
      'app.ts': '// Implement this file using the challenge contract.\n',
      'app.config.ts': '// Implement this file using the challenge contract.\n',
      'main.ts': '// Implement this file using the challenge contract.\n',
      'workspace.md': '# Implement the workspace notes.\n',
    },
    rubric: [
      'The selected value has one canonical owner.',
      'Labels, keyboard behavior and focus are verified.',
      'Empty, disabled and dynamically changed options are handled without stale selection.',
    ],
    followUps: [
      'How would you test this behavior?',
      'What changes if the state is shared across routes?',
      'Which failures require server-side enforcement?',
    ],
    englishExplanation:
      'Build a selection control with a label, expanded state, keyboard navigation and a controlled selected value. Prefer a native select when its UX meets requirements. I would validate the actual component in an Angular environment and distinguish automated results from manual acceptance checks.',
    mistakes: [
      'Claiming a component compiled without an Angular compiler.',
      'Skipping teardown, errors or keyboard behavior.',
    ],
    references: [
      {
        label: 'Angular official documentation',
        url: 'https://angular.dev/overview',
        kind: 'official',
      },
    ],
  },
  {
    id: 'typed-pluck',
    slug: 'typed-pluck',
    title: 'Typed Pluck',
    category: 'typescript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Implement a generic pluck preserving the relationship between an object key and its value type.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. K extends keyof T and T[K] preserve the selected property type instead of weakening the result to any.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'K extends keyof T and T[K] preserve the selected property type instead of weakening the result to any',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve<T, K extends keyof T>(\n  items: readonly T[],\n  key: K,\n): T[K][] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'typed-pluck-0',
        label: 'Example 1',
        args: [
          [
            {
              id: 1,
              name: 'A',
            },
            {
              id: 2,
              name: 'B',
            },
          ],
          'name',
        ],
        expected: ['A', 'B'],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'typed-pluck-1',
        label: 'Example 2',
        args: [[], 'id'],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'typed-pluck-2',
        label: 'Edge case 1',
        args: [
          [
            {
              id: 0,
            },
          ],
          'id',
        ],
        expected: [0],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'typed-pluck-3',
        label: 'Edge case 2',
        args: [
          [
            {
              active: false,
            },
          ],
          'active',
        ],
        expected: [false],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve<T, K extends keyof T>(\n  items: readonly T[],\n  key: K,\n): T[K][] {\n  return items.map((item) => item[key]);\n}\n',
      steps: [
        'K extends keyof T and T[K] preserve the selected property type instead of weakening the result to any.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'K extends keyof T and T[K] preserve the selected property type instead of weakening the result to any. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @template {keyof T} K\n * @param {readonly T[]} items\n * @param {K} key\n * @returns {T[K][]}\n */\nfunction solve(items, key) {\n  return items.map((item) => item[key]);\n}\n',
      stepsEs: [
        'El tipo K extends keyof T limita key a propiedades válidas del objeto.',
        'map obtiene item[key] de cada elemento.',
        'El retorno T[K][] conserva el tipo real de la propiedad elegida.',
      ],
      explanationEs:
        'El tipo K extends keyof T limita key a propiedades válidas del objeto. El retorno T[K][] conserva el tipo real de la propiedad elegida.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'map',
          purpose: 'Array.map applies a callback and preserves the index mapping.',
          purposeEs: 'Array.map aplica un callback y conserva la correspondencia de índices.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T, K extends keyof T>(\n  items: readonly T[],\n  key: K,\n): T[K][] {\n  return items.map((item) => item[key]);\n}\n',
      steps: [
        'K extends keyof T and T[K] preserve the selected property type instead of weakening the result to any.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'K extends keyof T and T[K] preserve the selected property type instead of weakening the result to any. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @template {keyof T} K\n * @param {readonly T[]} items\n * @param {K} key\n * @returns {T[K][]}\n */\nfunction solve(items, key) {\n  return items.map((item) => item[key]);\n}\n',
      stepsEs: [
        'El tipo K extends keyof T limita key a propiedades válidas del objeto.',
        'map obtiene item[key] de cada elemento.',
        'El retorno T[K][] conserva el tipo real de la propiedad elegida.',
      ],
      explanationEs:
        'El tipo K extends keyof T limita key a propiedades válidas del objeto. El retorno T[K][] conserva el tipo real de la propiedad elegida.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'map',
          purpose: 'Array.map applies a callback and preserves the index mapping.',
          purposeEs: 'Array.map aplica un callback y conserva la correspondencia de índices.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'K extends keyof T and T[K] preserve the selected property type instead of weakening the result to any.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'typescript',
    legacyStarter:
      'function solve<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {\n  return [];\n}\n',
    signature: 'function solve<T,K extends keyof T>(items:readonly T[],key:K):T[K][]',
    starterJavascript:
      "/**\n * @template T\n * @template {keyof T} K\n * @param {readonly T[]} items\n * @param {K} key\n * @returns {T[K][]}\n */\nfunction solve(items, key) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'safe-unknown-narrowing',
    slug: 'safe-unknown-narrowing',
    title: 'Safe Unknown Narrowing',
    category: 'typescript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description: 'Accept unknown and return its trimmed string value, or null for non-strings.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Narrow unknown with typeof before calling string methods. Runtime behavior is checked separately from type diagnostics.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Narrow unknown with typeof before calling string methods',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve(value: unknown): string | null {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'safe-unknown-narrowing-0',
        label: 'Example 1',
        args: ['  hello '],
        expected: 'hello',
        hidden: false,
        kind: 'value',
      },
      {
        id: 'safe-unknown-narrowing-1',
        label: 'Example 2',
        args: [3],
        expected: null,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'safe-unknown-narrowing-2',
        label: 'Edge case 1',
        args: [null],
        expected: null,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'safe-unknown-narrowing-3',
        label: 'Edge case 2',
        args: [''],
        expected: '',
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: "function solve(value: unknown): string | null {\n  return typeof value === 'string' ? value.trim() : null;\n}\n",
      steps: [
        'Narrow unknown with typeof before calling string methods.',
        'Runtime behavior is checked separately from type diagnostics.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n) string trim',
      space: 'O(n) returned string',
      explanation:
        'Narrow unknown with typeof before calling string methods. Runtime behavior is checked separately from type diagnostics. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {unknown} value\n * @returns {string | null}\n */\nfunction solve(value) {\n  return typeof value === 'string' ? value.trim() : null;\n}\n",
      stepsEs: [
        'unknown obliga a comprobar el tipo antes de utilizar métodos de string.',
        'typeof value === string reduce el tipo a string.',
        'Aplica trim cuando corresponde y devuelve null para los demás tipos.',
      ],
      explanationEs:
        'unknown obliga a comprobar el tipo antes de utilizar métodos de string. Aplica trim cuando corresponde y devuelve null para los demás tipos.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: "function solve(value: unknown): string | null {\n  return typeof value === 'string' ? value.trim() : null;\n}\n",
      steps: [
        'Narrow unknown with typeof before calling string methods.',
        'Runtime behavior is checked separately from type diagnostics.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n) string trim',
      space: 'O(n) returned string',
      explanation:
        'Narrow unknown with typeof before calling string methods. Runtime behavior is checked separately from type diagnostics. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        "/**\n * @param {unknown} value\n * @returns {string | null}\n */\nfunction solve(value) {\n  return typeof value === 'string' ? value.trim() : null;\n}\n",
      stepsEs: [
        'unknown obliga a comprobar el tipo antes de utilizar métodos de string.',
        'typeof value === string reduce el tipo a string.',
        'Aplica trim cuando corresponde y devuelve null para los demás tipos.',
      ],
      explanationEs:
        'unknown obliga a comprobar el tipo antes de utilizar métodos de string. Aplica trim cuando corresponde y devuelve null para los demás tipos.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Narrow unknown with typeof before calling string methods. Runtime behavior is checked separately from type diagnostics.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'typescript',
    legacyStarter: 'function solve(value: unknown): string | null {\n  return null;\n}\n',
    signature: 'function solve(value:unknown):string|null',
    starterJavascript:
      "/**\n * @param {unknown} value\n * @returns {string | null}\n */\nfunction solve(value) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'discriminated-result',
    slug: 'discriminated-result',
    title: 'Discriminated Result',
    category: 'typescript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return data for an ok result, or its error message for a failure; narrow with the discriminant.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. The ok literal narrows the union so each branch accesses only its supported property.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'The ok literal narrows the union so each branch accesses only its supported property',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "type Result =\n  { ok: true; data: number } | { ok: false; error: string };\nfunction solve(result: Result): number | string {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'discriminated-result-0',
        label: 'Example 1',
        args: [
          {
            ok: true,
            data: 42,
          },
        ],
        expected: 42,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'discriminated-result-1',
        label: 'Example 2',
        args: [
          {
            ok: false,
            error: 'failed',
          },
        ],
        expected: 'failed',
        hidden: false,
        kind: 'value',
      },
      {
        id: 'discriminated-result-2',
        label: 'Edge case 1',
        args: [
          {
            ok: true,
            data: 0,
          },
        ],
        expected: 0,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'discriminated-result-3',
        label: 'Edge case 2',
        args: [
          {
            ok: false,
            error: '',
          },
        ],
        expected: '',
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'type Result =\n  | {\n      ok: true;\n      data: number;\n    }\n  | {\n      ok: false;\n      error: string;\n    };\nfunction solve(result: Result): number | string {\n  return result.ok ? result.data : result.error;\n}\n',
      steps: [
        'The ok literal narrows the union so each branch accesses only its supported property.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(1)',
      space: 'O(1)',
      explanation:
        'The ok literal narrows the union so each branch accesses only its supported property. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ ok: true; data: number; } | { ok: false; error: string; }} Result\n */\n/**\n * @param {Result} result\n * @returns {number | string}\n */\nfunction solve(result) {\n  return result.ok === true ? result.data : result.error;\n}\n',
      stepsEs: [
        'La propiedad ok distingue las dos variantes del tipo Result.',
        'En la rama ok === true, TypeScript permite acceder a data.',
        'En la otra rama permite acceder a error; el retorno es number o string.',
      ],
      explanationEs:
        'La propiedad ok distingue las dos variantes del tipo Result. En la otra rama permite acceder a error; el retorno es number o string.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'type Result =\n  | {\n      ok: true;\n      data: number;\n    }\n  | {\n      ok: false;\n      error: string;\n    };\nfunction solve(result: Result): number | string {\n  return result.ok ? result.data : result.error;\n}\n',
      steps: [
        'The ok literal narrows the union so each branch accesses only its supported property.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(1)',
      space: 'O(1)',
      explanation:
        'The ok literal narrows the union so each branch accesses only its supported property. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @typedef {{ ok: true; data: number; } | { ok: false; error: string; }} Result\n */\n/**\n * @param {Result} result\n * @returns {number | string}\n */\nfunction solve(result) {\n  return result.ok === true ? result.data : result.error;\n}\n',
      stepsEs: [
        'La propiedad ok distingue las dos variantes del tipo Result.',
        'En la rama ok === true, TypeScript permite acceder a data.',
        'En la otra rama permite acceder a error; el retorno es number o string.',
      ],
      explanationEs:
        'La propiedad ok distingue las dos variantes del tipo Result. En la otra rama permite acceder a error; el retorno es number o string.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'The ok literal narrows the union so each branch accesses only its supported property.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'typescript',
    legacyStarter:
      "type Result = { ok: true; data: number } | { ok: false; error: string };\nfunction solve(result: Result): number | string {\n  return '';\n}\n",
    signature: 'function solve(result:Result):number|string',
    starterJavascript:
      "/**\n * @typedef {{ ok: true; data: number } | { ok: false; error: string }} Result\n */\n/**\n * @param {Result} result\n * @returns {number | string}\n */\nfunction solve(result) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'typed-group-by',
    slug: 'typed-group-by',
    title: 'Typed Group By',
    category: 'typescript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description: 'Group records by a key whose values are strings. Keep item order within groups.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Constrain key values to strings and preserve T inside each grouped array. Runtime validation is still required for external data.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Constrain key values to strings and preserve T inside each grouped array',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve<T extends Record<K, string>, K extends keyof T>(\n  items: T[],\n  key: K,\n): Record<string, T[]> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'typed-group-by-0',
        label: 'Example 1',
        args: [
          [
            {
              role: 'dev',
            },
            {
              role: 'qa',
            },
            {
              role: 'dev',
            },
          ],
          'role',
        ],
        expected: {
          dev: [
            {
              role: 'dev',
            },
            {
              role: 'dev',
            },
          ],
          qa: [
            {
              role: 'qa',
            },
          ],
        },
        hidden: false,
        kind: 'value',
      },
      {
        id: 'typed-group-by-1',
        label: 'Example 2',
        args: [[], 'role'],
        expected: {},
        hidden: false,
        kind: 'value',
      },
      {
        id: 'typed-group-by-2',
        label: 'Edge case 1',
        args: [
          [
            {
              type: 'a',
            },
          ],
          'type',
        ],
        expected: {
          a: [
            {
              type: 'a',
            },
          ],
        },
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve<T extends Record<K, string>, K extends keyof T>(\n  items: T[],\n  key: K,\n): Record<string, T[]> {\n  const out: Record<string, T[]> = {};\n  for (const item of items) (out[item[key]] ??= []).push(item);\n  return out;\n}\n',
      steps: [
        'Constrain key values to strings and preserve T inside each grouped array.',
        'Runtime validation is still required for external data.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Constrain key values to strings and preserve T inside each grouped array. Runtime validation is still required for external data. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {Record<K, string>} T\n * @template {keyof T} K\n * @param {T[]} items\n * @param {K} key\n * @returns {Record<string, T[]>}\n */\nfunction solve(items, key) {\n  /** @type {Record<string, T[]>} */\n  const out = {};\n  for (const item of items) (out[item[key]] ??= []).push(item);\n  return out;\n}\n',
      stepsEs: [
        'Los constraints aseguran que la propiedad elegida exista y contenga un string.',
        'Crea un diccionario de arrays de T.',
        'Agrega cada item al grupo indicado por item[key]. El tipo de los objetos se conserva.',
      ],
      explanationEs:
        'Los constraints aseguran que la propiedad elegida exista y contenga un string. Agrega cada item al grupo indicado por item[key]. El tipo de los objetos se conserva.',
      structures: [
        {
          name: 'Record / object properties',
          purpose: 'Stores values indexed by property names.',
          purposeEs: 'Guarda valores asociados a nombres de propiedades.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T extends Record<K, string>, K extends keyof T>(\n  items: T[],\n  key: K,\n): Record<string, T[]> {\n  const out: Record<string, T[]> = {};\n  for (const item of items) (out[item[key]] ??= []).push(item);\n  return out;\n}\n',
      steps: [
        'Constrain key values to strings and preserve T inside each grouped array.',
        'Runtime validation is still required for external data.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Constrain key values to strings and preserve T inside each grouped array. Runtime validation is still required for external data. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {Record<K, string>} T\n * @template {keyof T} K\n * @param {T[]} items\n * @param {K} key\n * @returns {Record<string, T[]>}\n */\nfunction solve(items, key) {\n  /** @type {Record<string, T[]>} */\n  const out = {};\n  for (const item of items) (out[item[key]] ??= []).push(item);\n  return out;\n}\n',
      stepsEs: [
        'Los constraints aseguran que la propiedad elegida exista y contenga un string.',
        'Crea un diccionario de arrays de T.',
        'Agrega cada item al grupo indicado por item[key]. El tipo de los objetos se conserva.',
      ],
      explanationEs:
        'Los constraints aseguran que la propiedad elegida exista y contenga un string. Agrega cada item al grupo indicado por item[key]. El tipo de los objetos se conserva.',
      structures: [
        {
          name: 'Record / object properties',
          purpose: 'Stores values indexed by property names.',
          purposeEs: 'Guarda valores asociados a nombres de propiedades.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Constrain key values to strings and preserve T inside each grouped array. Runtime validation is still required for external data.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'typescript',
    legacyStarter:
      'function solve<T extends Record<K, string>, K extends keyof T>(items: T[], key: K): Record<string, T[]> {\n  return {};\n}\n',
    signature:
      'function solve<T extends Record<K,string>,K extends keyof T>(items:T[],key:K):Record<string,T[]>',
    starterJavascript:
      "/**\n * @template {Record<K, string>} T\n * @template {keyof T} K\n * @param {T[]} items\n * @param {K} key\n * @returns {Record<string, T[]>}\n */\nfunction solve(items, key) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'non-nullable-filter',
    slug: 'non-nullable-filter',
    title: 'Non-nullable Filter',
    category: 'typescript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return only non-nullish elements with a type predicate that preserves the element type.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Check null and undefined explicitly. Truthiness would incorrectly remove valid false, zero and empty-string values.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Check null and undefined explicitly',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve<T>(values: (T | null | undefined)[]): T[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'non-nullable-filter-0',
        label: 'Example 1',
        args: [[1, null, 2]],
        expected: [1, 2],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'non-nullable-filter-1',
        label: 'Example 2',
        args: [[false, 0, null]],
        expected: [false, 0],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'non-nullable-filter-2',
        label: 'Edge case 1',
        args: [[]],
        expected: [],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'non-nullable-filter-3',
        label: 'Edge case 2',
        args: [[null, null]],
        expected: [],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve<T>(values: (T | null | undefined)[]): T[] {\n  return values.filter(\n    (value): value is T =>\n      value !== null && value !== undefined,\n  );\n}\n',
      steps: [
        'Check null and undefined explicitly.',
        'Truthiness would incorrectly remove valid false, zero and empty-string values.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Check null and undefined explicitly. Truthiness would incorrectly remove valid false, zero and empty-string values. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {(T | null | undefined)[]} values\n * @returns {T[]}\n */\nfunction solve(values) {\n  return values.filter(\n    /** @returns {value is T} */\n    (value) => value !== null && value !== undefined,\n  );\n}\n',
      stepsEs: [
        'filter comprueba explícitamente null y undefined.',
        'El predicado value is T comunica el narrowing a TypeScript.',
        'Se conserva cero, false y strings vacíos: no se usa una comprobación de truthiness.',
      ],
      explanationEs:
        'filter comprueba explícitamente null y undefined. Se conserva cero, false y strings vacíos: no se usa una comprobación de truthiness.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T>(values: (T | null | undefined)[]): T[] {\n  return values.filter(\n    (value): value is T =>\n      value !== null && value !== undefined,\n  );\n}\n',
      steps: [
        'Check null and undefined explicitly.',
        'Truthiness would incorrectly remove valid false, zero and empty-string values.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Check null and undefined explicitly. Truthiness would incorrectly remove valid false, zero and empty-string values. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {(T | null | undefined)[]} values\n * @returns {T[]}\n */\nfunction solve(values) {\n  return values.filter(\n    /** @returns {value is T} */\n    (value) => value !== null && value !== undefined,\n  );\n}\n',
      stepsEs: [
        'filter comprueba explícitamente null y undefined.',
        'El predicado value is T comunica el narrowing a TypeScript.',
        'Se conserva cero, false y strings vacíos: no se usa una comprobación de truthiness.',
      ],
      explanationEs:
        'filter comprueba explícitamente null y undefined. Se conserva cero, false y strings vacíos: no se usa una comprobación de truthiness.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'filter',
          purpose: 'Array.filter retains values accepted by a predicate.',
          purposeEs: 'Array.filter conserva los valores aceptados por un predicado.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Check null and undefined explicitly. Truthiness would incorrectly remove valid false, zero and empty-string values.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'typescript',
    legacyStarter: 'function solve<T>(values: (T | null | undefined)[]): T[] {\n  return [];\n}\n',
    signature: 'function solve<T>(values:(T|null|undefined)[]):T[]',
    starterJavascript:
      "/**\n * @template T\n * @param {(T | null | undefined)[]} values\n * @returns {T[]}\n */\nfunction solve(values) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'readonly-array-update',
    slug: 'readonly-array-update',
    title: 'Readonly Array Update',
    category: 'typescript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description: 'Return a new array with one replaced value without mutating a readonly input.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. Readonly protects the compile-time input contract; map creates a new result and preserves unmodified values.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'Readonly protects the compile-time input contract; map creates a new result and preserves unmodified values',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve<T>(\n  values: readonly T[],\n  index: number,\n  value: T,\n): T[] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'readonly-array-update-0',
        label: 'Example 1',
        args: [[1, 2, 3], 1, 9],
        expected: [1, 9, 3],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'readonly-array-update-1',
        label: 'Example 2',
        args: [[], 0, 1],
        expected: [],
        hidden: false,
        kind: 'value',
      },
      {
        id: 'readonly-array-update-2',
        label: 'Edge case 1',
        args: [[0], 0, 7],
        expected: [7],
        hidden: true,
        kind: 'value',
      },
      {
        id: 'readonly-array-update-3',
        label: 'Edge case 2',
        args: [[1], 4, 8],
        expected: [1],
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve<T>(\n  values: readonly T[],\n  index: number,\n  value: T,\n): T[] {\n  return values.map((item, i) => (i === index ? value : item));\n}\n',
      steps: [
        'Readonly protects the compile-time input contract; map creates a new result and preserves unmodified values.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Readonly protects the compile-time input contract; map creates a new result and preserves unmodified values. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {readonly T[]} values\n * @param {number} index\n * @param {T} value\n * @returns {T[]}\n */\nfunction solve(values, index, value) {\n  return values.map((item, i) => (i === index ? value : item));\n}\n',
      stepsEs: [
        'readonly T[] impide modificar el array desde esta función.',
        'map compara el índice de cada elemento con index.',
        'Sustituye solo el elemento elegido y devuelve un array mutable nuevo; si index no existe, conserva los valores.',
      ],
      explanationEs:
        'readonly T[] impide modificar el array desde esta función. Sustituye solo el elemento elegido y devuelve un array mutable nuevo; si index no existe, conserva los valores.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'map',
          purpose: 'Array.map applies a callback and preserves the index mapping.',
          purposeEs: 'Array.map aplica un callback y conserva la correspondencia de índices.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T>(\n  values: readonly T[],\n  index: number,\n  value: T,\n): T[] {\n  return values.map((item, i) => (i === index ? value : item));\n}\n',
      steps: [
        'Readonly protects the compile-time input contract; map creates a new result and preserves unmodified values.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(n)',
      space: 'O(n) output',
      explanation:
        'Readonly protects the compile-time input contract; map creates a new result and preserves unmodified values. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @param {readonly T[]} values\n * @param {number} index\n * @param {T} value\n * @returns {T[]}\n */\nfunction solve(values, index, value) {\n  return values.map((item, i) => (i === index ? value : item));\n}\n',
      stepsEs: [
        'readonly T[] impide modificar el array desde esta función.',
        'map compara el índice de cada elemento con index.',
        'Sustituye solo el elemento elegido y devuelve un array mutable nuevo; si index no existe, conserva los valores.',
      ],
      explanationEs:
        'readonly T[] impide modificar el array desde esta función. Sustituye solo el elemento elegido y devuelve un array mutable nuevo; si index no existe, conserva los valores.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
        {
          name: 'map',
          purpose: 'Array.map applies a callback and preserves the index mapping.',
          purposeEs: 'Array.map aplica un callback y conserva la correspondencia de índices.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'Readonly protects the compile-time input contract; map creates a new result and preserves unmodified values.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'typescript',
    legacyStarter:
      'function solve<T>(values: readonly T[], index: number, value: T): T[] {\n  return [...values];\n}\n',
    signature: 'function solve<T>(values:readonly T[],index:number,value:T):T[]',
    starterJavascript:
      "/**\n * @template T\n * @param {readonly T[]} values\n * @param {number} index\n * @param {T} value\n * @returns {T[]}\n */\nfunction solve(values, index, value) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'typed-omit',
    slug: 'typed-omit',
    title: 'Typed Omit',
    category: 'typescript',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Construct a new object without a selected key. Omit changes the static result type; the function must also remove the property at runtime.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. A utility type alone does not strip data. Destructure the selected property and explicitly return the remaining object.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'A utility type alone does not strip data',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve<T extends object, K extends keyof T>(\n  value: T,\n  key: K,\n): Omit<T, K> {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'typed-omit-0',
        label: 'Example 1',
        args: [
          {
            id: 1,
            secret: 'x',
          },
          'secret',
        ],
        expected: {
          id: 1,
        },
        hidden: false,
        kind: 'value',
      },
      {
        id: 'typed-omit-1',
        label: 'Example 2',
        args: [
          {
            a: 0,
          },
          'a',
        ],
        expected: {},
        hidden: false,
        kind: 'value',
      },
      {
        id: 'typed-omit-2',
        label: 'Edge case 1',
        args: [
          {
            name: 'A',
            active: false,
          },
          'name',
        ],
        expected: {
          active: false,
        },
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve<T extends object, K extends keyof T>(\n  value: T,\n  key: K,\n): Omit<T, K> {\n  const { [key]: removed, ...rest } = value;\n  return rest;\n}\n',
      steps: [
        'A utility type alone does not strip data.',
        'Destructure the selected property and explicitly return the remaining object.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(k) properties',
      space: 'O(k) returned properties',
      explanation:
        'A utility type alone does not strip data. Destructure the selected property and explicitly return the remaining object. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {object} T\n * @template {keyof T} K\n * @param {T} value\n * @param {K} key\n * @returns {Omit<T, K>}\n */\nfunction solve(value, key) {\n  const source = /** @type {Record<PropertyKey, unknown>} */ (\n    value\n  );\n  const { [key]: removed, ...rest } = source;\n  return /** @type {Omit<T, K>} */ (\n    /** @type {unknown} */ (rest)\n  );\n}\n',
      stepsEs: [
        'K extends keyof T limita la clave que se puede quitar.',
        'El destructuring con una clave computada separa esa propiedad.',
        'El operador rest crea un objeto nuevo con las otras propiedades; Omit<T, K> describe su tipo.',
      ],
      explanationEs:
        'K extends keyof T limita la clave que se puede quitar. El operador rest crea un objeto nuevo con las otras propiedades; Omit<T, K> describe su tipo.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T extends object, K extends keyof T>(\n  value: T,\n  key: K,\n): Omit<T, K> {\n  const { [key]: removed, ...rest } = value;\n  return rest;\n}\n',
      steps: [
        'A utility type alone does not strip data.',
        'Destructure the selected property and explicitly return the remaining object.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(k) properties',
      space: 'O(k) returned properties',
      explanation:
        'A utility type alone does not strip data. Destructure the selected property and explicitly return the remaining object. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template {object} T\n * @template {keyof T} K\n * @param {T} value\n * @param {K} key\n * @returns {Omit<T, K>}\n */\nfunction solve(value, key) {\n  const source = /** @type {Record<PropertyKey, unknown>} */ (\n    value\n  );\n  const { [key]: removed, ...rest } = source;\n  return /** @type {Omit<T, K>} */ (\n    /** @type {unknown} */ (rest)\n  );\n}\n',
      stepsEs: [
        'K extends keyof T limita la clave que se puede quitar.',
        'El destructuring con una clave computada separa esa propiedad.',
        'El operador rest crea un objeto nuevo con las otras propiedades; Omit<T, K> describe su tipo.',
      ],
      explanationEs:
        'K extends keyof T limita la clave que se puede quitar. El operador rest crea un objeto nuevo con las otras propiedades; Omit<T, K> describe su tipo.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'A utility type alone does not strip data. Destructure the selected property and explicitly return the remaining object.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'typescript',
    legacyStarter:
      "function solve<T extends object, K extends keyof T>(value: T, key: K): Omit<T, K> {\n  throw new Error('Not implemented');\n}\n",
    signature: 'function solve<T extends object,K extends keyof T>(value:T,key:K):Omit<T,K>',
    starterJavascript:
      '/**\n * @template {object} T\n * @template {keyof T} K\n * @param {T} value\n * @param {K} key\n * @returns {Omit<T, K>}\n */\nfunction solve(value, key) {\n  const source = /** @type {Record<PropertyKey, unknown>} */ (\n    value\n  );\n  const { [key]: removed, ...rest } = source;\n  return /** @type {Omit<T, K>} */ (\n    /** @type {unknown} */ (rest)\n  );\n}\n',
  },
  {
    id: 'generic-property-lookup',
    slug: 'generic-property-lookup',
    title: 'Generic Property Lookup',
    category: 'typescript',
    difficulty: 'Easy',
    minutes: 15,
    mode: 'function',
    language: 'typescript',
    origin: 'common-interview',
    description:
      'Return the value for a valid object key while preserving its indexed-access return type.',
    descriptionEs:
      'Implementa la función indicada, explica tu razonamiento en inglés y verifica ejemplos y casos límite. keyof constrains the key and indexed access T[K] preserves the exact property type. Unvalidated runtime keys still need a boundary check.',
    constraints: [
      'Inputs satisfy the documented shape. Preserve the input unless the problem explicitly allows mutation.',
      'The solve function must be defined at top level. Return the result rather than printing it.',
    ],
    edgeCases: [
      'Empty input.',
      'One element or repeated values.',
      'Boundary values and output order.',
    ],
    hints: [
      'keyof constrains the key and indexed access T[K] preserves the exact property type',
      'Write down an invariant before changing the data structure.',
      'Check whether a repeated scan can be replaced by a keyed lookup.',
    ],
    starter:
      "function solve<T, K extends keyof T>(object: T, key: K): T[K] {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
    tests: [
      {
        id: 'generic-property-lookup-0',
        label: 'Example 1',
        args: [
          {
            id: 3,
          },
          'id',
        ],
        expected: 3,
        hidden: false,
        kind: 'value',
      },
      {
        id: 'generic-property-lookup-1',
        label: 'Example 2',
        args: [
          {
            name: 'A',
          },
          'name',
        ],
        expected: 'A',
        hidden: false,
        kind: 'value',
      },
      {
        id: 'generic-property-lookup-2',
        label: 'Edge case 1',
        args: [
          {
            active: false,
          },
          'active',
        ],
        expected: false,
        hidden: true,
        kind: 'value',
      },
      {
        id: 'generic-property-lookup-3',
        label: 'Edge case 2',
        args: [
          {
            count: 0,
          },
          'count',
        ],
        expected: 0,
        hidden: true,
        kind: 'value',
      },
    ],
    basic: {
      code: 'function solve<T, K extends keyof T>(object: T, key: K): T[K] {\n  return object[key];\n}\n',
      steps: [
        'keyof constrains the key and indexed access T[K] preserves the exact property type.',
        'Unvalidated runtime keys still need a boundary check.',
        'The direct baseline is useful for comparison; do not assume native APIs are slower.',
      ],
      time: 'O(1) property access',
      space: 'O(1)',
      explanation:
        'keyof constrains the key and indexed access T[K] preserves the exact property type. Unvalidated runtime keys still need a boundary check. The direct baseline is useful for comparison; do not assume native APIs are slower.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @template {keyof T} K\n * @param {T} object\n * @param {K} key\n * @returns {T[K]}\n */\nfunction solve(object, key) {\n  return object[key];\n}\n',
      stepsEs: [
        'K extends keyof T verifica que la clave sea válida.',
        'Accede a object[key] sin convertir el valor a un tipo genérico artificial.',
        'El retorno T[K] relaciona el tipo devuelto con la clave elegida.',
      ],
      explanationEs:
        'K extends keyof T verifica que la clave sea válida. El retorno T[K] relaciona el tipo devuelto con la clave elegida.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    optimized: {
      code: 'function solve<T, K extends keyof T>(object: T, key: K): T[K] {\n  return object[key];\n}\n',
      steps: [
        'keyof constrains the key and indexed access T[K] preserves the exact property type.',
        'Unvalidated runtime keys still need a boundary check.',
        'This implementation preserves the specified order and input contract.',
      ],
      time: 'O(1) property access',
      space: 'O(1)',
      explanation:
        'keyof constrains the key and indexed access T[K] preserves the exact property type. Unvalidated runtime keys still need a boundary check. This implementation preserves the specified order and input contract.',
      alternatives: [
        'Compare the direct implementation and its allocation strategy with the alternative shown here.',
      ],
      javascriptCode:
        '/**\n * @template T\n * @template {keyof T} K\n * @param {T} object\n * @param {K} key\n * @returns {T[K]}\n */\nfunction solve(object, key) {\n  return object[key];\n}\n',
      stepsEs: [
        'K extends keyof T verifica que la clave sea válida.',
        'Accede a object[key] sin convertir el valor a un tipo genérico artificial.',
        'El retorno T[K] relaciona el tipo devuelto con la clave elegida.',
      ],
      explanationEs:
        'K extends keyof T verifica que la clave sea válida. El retorno T[K] relaciona el tipo devuelto con la clave elegida.',
      structures: [
        {
          name: 'Local values',
          purpose: 'Uses the input and explicit local state to produce the result.',
          purposeEs:
            'Usa la entrada y variables locales para construir el resultado; sigue los pasos descritos abajo.',
        },
      ],
    },
    followUps: [
      'What is the time and space complexity?',
      'Which input assumptions does your solution depend on?',
      'How would the contract change for a larger or streaming input?',
    ],
    englishExplanation:
      'keyof constrains the key and indexed access T[K] preserves the exact property type. Unvalidated runtime keys still need a boundary check.',
    mistakes: [
      'Ignoring the documented output order or mutation contract.',
      'Missing an empty-input or boundary case.',
      'Reporting complexity without counting auxiliary structures.',
    ],
    references: [
      {
        label: 'MDN JavaScript reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        kind: 'official',
      },
    ],
    legacyLanguage: 'typescript',
    legacyStarter:
      "function solve<T, K extends keyof T>(object: T, key: K): T[K] {\n  throw new Error('Not implemented');\n}\n",
    signature: 'function solve<T,K extends keyof T>(object:T,key:K):T[K]',
    starterJavascript:
      "/**\n * @template T\n * @template {keyof T} K\n * @param {T} object\n * @param {K} key\n * @returns {T[K]}\n */\nfunction solve(object, key) {\n  // Write your solution here.\n  throw new Error('Not implemented');\n}\n",
  },
  {
    id: 'test-pure-function',
    slug: 'test-pure-function',
    title: 'Test a Pure Function',
    category: 'testing',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'guided',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Write Vitest cases for empty input, negative values and input immutability. Test observable behavior, rather than copying the reduce implementation.',
    descriptionEs:
      'Escribe y ejecuta estas pruebas en un workspace Angular 22 con Vitest. Este modo guiado guarda una autoevaluación, sin afirmar que compiló o ejecutó los archivos.',
    constraints: [
      'Use the Angular 22 unit-test builder with Vitest.',
      'Create behavior-based assertions, and ensure a meaningful broken implementation fails.',
    ],
    edgeCases: [
      'Empty or initial state',
      'Multiple state transitions',
      'Input immutability and observable outputs',
    ],
    hints: [
      'Choose the public behavior to verify.',
      'Arrange inputs, trigger the user action and assert the result.',
      'Change the implementation deliberately to ensure your assertions catch a regression.',
    ],
    starter: '// Write the behavior-based tests.\n',
    tests: [],
    basic: {
      code: "// sum.ts\nexport function sum(values: readonly number[]): number {\n  return values.reduce((total, value) => total + value, 0);\n}\n\n// sum.spec.ts\nimport { describe, it, expect } from 'vitest';\nimport { sum } from './sum';\ndescribe('sum', () => {\n  it('handles empty and negative inputs without mutation', () => {\n    expect(sum([])).toBe(0);\n    const values = Object.freeze([-2, 5, -1]);\n    expect(sum(values)).toBe(2);\n    expect(values).toEqual([-2, 5, -1]);\n  });\n});\n",
      files: {
        'sum.ts':
          'export function sum(values: readonly number[]): number {\n  return values.reduce((total, value) => total + value, 0);\n}\n',
        'sum.spec.ts':
          "import { describe, it, expect } from 'vitest';\nimport { sum } from './sum';\ndescribe('sum', () => {\n  it('handles empty and negative inputs without mutation', () => {\n    expect(sum([])).toBe(0);\n    const values = Object.freeze([-2, 5, -1]);\n    expect(sum(values)).toBe(2);\n    expect(values).toEqual([-2, 5, -1]);\n  });\n});\n",
      },
      steps: [
        'Arrange the public input and dependencies.',
        'Trigger the operation or user action.',
        'Assert the visible result and failure-sensitive boundary behavior.',
      ],
      time: 'Depends on the behavior under test',
      space: 'Small deterministic test fixtures',
      explanation:
        'Write Vitest cases for empty input, negative values and input immutability. Test observable behavior, rather than copying the reduce implementation.',
      alternatives: [
        'Use an integration test when the risk spans several components or HTTP boundaries.',
      ],
    },
    optimized: {
      code: "// sum.ts\nexport function sum(values: readonly number[]): number {\n  return values.reduce((total, value) => total + value, 0);\n}\n\n// sum.spec.ts\nimport { describe, it, expect } from 'vitest';\nimport { sum } from './sum';\ndescribe('sum', () => {\n  it('handles empty and negative inputs without mutation', () => {\n    expect(sum([])).toBe(0);\n    const values = Object.freeze([-2, 5, -1]);\n    expect(sum(values)).toBe(2);\n    expect(values).toEqual([-2, 5, -1]);\n  });\n});\n",
      files: {
        'sum.ts':
          'export function sum(values: readonly number[]): number {\n  return values.reduce((total, value) => total + value, 0);\n}\n',
        'sum.spec.ts':
          "import { describe, it, expect } from 'vitest';\nimport { sum } from './sum';\ndescribe('sum', () => {\n  it('handles empty and negative inputs without mutation', () => {\n    expect(sum([])).toBe(0);\n    const values = Object.freeze([-2, 5, -1]);\n    expect(sum(values)).toBe(2);\n    expect(values).toEqual([-2, 5, -1]);\n  });\n});\n",
      },
      steps: [
        'Arrange the public input and dependencies.',
        'Trigger the operation or user action.',
        'Assert the visible result and failure-sensitive boundary behavior.',
      ],
      time: 'Depends on the behavior under test',
      space: 'Small deterministic test fixtures',
      explanation:
        'Write Vitest cases for empty input, negative values and input immutability. Test observable behavior, rather than copying the reduce implementation.',
      alternatives: [
        'Use an integration test when the risk spans several components or HTTP boundaries.',
      ],
    },
    files: {
      'sum.ts':
        'export function sum(values:readonly number[]):number{return values.reduce((total,value)=>total+value,0);}\n',
      'sum.spec.ts': '// Write the regression test described in the challenge.\n',
    },
    rubric: [
      'Tests run in a real Angular 22 / Vitest workspace.',
      'A normal case and a boundary case have meaningful assertions.',
      'The test observes public behavior instead of private internals.',
      'A deliberate defect makes the test fail.',
    ],
    followUps: [
      'Which dependency boundaries should be mocked?',
      'How would you keep this test reliable during refactoring?',
    ],
    englishExplanation:
      'Write Vitest cases for empty input, negative values and input immutability. Test observable behavior, rather than copying the reduce implementation.',
    mistakes: [
      'Asserting only component creation',
      'Mocking the behavior being tested',
      'Using snapshots instead of checking important behavior',
    ],
    references: [
      {
        label: 'Angular testing',
        url: 'https://angular.dev/guide/testing',
        kind: 'official',
      },
      {
        label: 'Vitest guide',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'test-angular-service',
    slug: 'test-angular-service',
    title: 'Test an Angular Service',
    category: 'testing',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'guided',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Use TestBed to verify immutable service state and computed totals after multiple mutations. Explain when a direct class instance is enough and when dependency injection matters.',
    descriptionEs:
      'Escribe y ejecuta estas pruebas en un workspace Angular 22 con Vitest. Este modo guiado guarda una autoevaluación, sin afirmar que compiló o ejecutó los archivos.',
    constraints: [
      'Use the Angular 22 unit-test builder with Vitest.',
      'Create behavior-based assertions, and ensure a meaningful broken implementation fails.',
    ],
    edgeCases: [
      'Empty or initial state',
      'Multiple state transitions',
      'Input immutability and observable outputs',
    ],
    hints: [
      'Choose the public behavior to verify.',
      'Arrange inputs, trigger the user action and assert the result.',
      'Change the implementation deliberately to ensure your assertions catch a regression.',
    ],
    starter: '// Write the behavior-based tests.\n',
    tests: [],
    basic: {
      code: "// cart.ts\nimport { Injectable, computed, signal } from '@angular/core';\n@Injectable({ providedIn: 'root' })\nexport class CartState {\n  private readonly rows = signal<\n    { id: string; price: number }[]\n  >([]);\n  readonly items = this.rows.asReadonly();\n  readonly total = computed(() =>\n    this.items().reduce((n, i) => n + i.price, 0),\n  );\n  add(item: { id: string; price: number }): void {\n    this.rows.update((items) => [...items, item]);\n  }\n  remove(id: string): void {\n    this.rows.update((items) =>\n      items.filter((i) => i.id !== id),\n    );\n  }\n}\n\n// cart.spec.ts\nimport { TestBed } from '@angular/core/testing';\nimport { describe, it, expect } from 'vitest';\nimport { CartState } from './cart';\ndescribe('CartState', () => {\n  it('derives totals after adding and removing without mutating earlier snapshots', () => {\n    const cart = TestBed.inject(CartState);\n    const before = cart.items();\n    cart.add({ id: 'a', price: 20 });\n    cart.add({ id: 'b', price: 5 });\n    expect(before).toEqual([]);\n    expect(cart.total()).toBe(25);\n    cart.remove('a');\n    expect(cart.total()).toBe(5);\n  });\n});\n",
      files: {
        'cart.ts':
          "import { Injectable, computed, signal } from '@angular/core';\n@Injectable({ providedIn: 'root' })\nexport class CartState {\n  private readonly rows = signal<\n    { id: string; price: number }[]\n  >([]);\n  readonly items = this.rows.asReadonly();\n  readonly total = computed(() =>\n    this.items().reduce((n, i) => n + i.price, 0),\n  );\n  add(item: { id: string; price: number }): void {\n    this.rows.update((items) => [...items, item]);\n  }\n  remove(id: string): void {\n    this.rows.update((items) =>\n      items.filter((i) => i.id !== id),\n    );\n  }\n}\n",
        'cart.spec.ts':
          "import { TestBed } from '@angular/core/testing';\nimport { describe, it, expect } from 'vitest';\nimport { CartState } from './cart';\ndescribe('CartState', () => {\n  it('derives totals after adding and removing without mutating earlier snapshots', () => {\n    const cart = TestBed.inject(CartState);\n    const before = cart.items();\n    cart.add({ id: 'a', price: 20 });\n    cart.add({ id: 'b', price: 5 });\n    expect(before).toEqual([]);\n    expect(cart.total()).toBe(25);\n    cart.remove('a');\n    expect(cart.total()).toBe(5);\n  });\n});\n",
      },
      steps: [
        'Arrange the public input and dependencies.',
        'Trigger the operation or user action.',
        'Assert the visible result and failure-sensitive boundary behavior.',
      ],
      time: 'Depends on the behavior under test',
      space: 'Small deterministic test fixtures',
      explanation:
        'Use TestBed to verify immutable service state and computed totals after multiple mutations. Explain when a direct class instance is enough and when dependency injection matters.',
      alternatives: [
        'Use an integration test when the risk spans several components or HTTP boundaries.',
      ],
    },
    optimized: {
      code: "// cart.ts\nimport { Injectable, computed, signal } from '@angular/core';\n@Injectable({ providedIn: 'root' })\nexport class CartState {\n  private readonly rows = signal<\n    { id: string; price: number }[]\n  >([]);\n  readonly items = this.rows.asReadonly();\n  readonly total = computed(() =>\n    this.items().reduce((n, i) => n + i.price, 0),\n  );\n  add(item: { id: string; price: number }): void {\n    this.rows.update((items) => [...items, item]);\n  }\n  remove(id: string): void {\n    this.rows.update((items) =>\n      items.filter((i) => i.id !== id),\n    );\n  }\n}\n\n// cart.spec.ts\nimport { TestBed } from '@angular/core/testing';\nimport { describe, it, expect } from 'vitest';\nimport { CartState } from './cart';\ndescribe('CartState', () => {\n  it('derives totals after adding and removing without mutating earlier snapshots', () => {\n    const cart = TestBed.inject(CartState);\n    const before = cart.items();\n    cart.add({ id: 'a', price: 20 });\n    cart.add({ id: 'b', price: 5 });\n    expect(before).toEqual([]);\n    expect(cart.total()).toBe(25);\n    cart.remove('a');\n    expect(cart.total()).toBe(5);\n  });\n});\n",
      files: {
        'cart.ts':
          "import { Injectable, computed, signal } from '@angular/core';\n@Injectable({ providedIn: 'root' })\nexport class CartState {\n  private readonly rows = signal<\n    { id: string; price: number }[]\n  >([]);\n  readonly items = this.rows.asReadonly();\n  readonly total = computed(() =>\n    this.items().reduce((n, i) => n + i.price, 0),\n  );\n  add(item: { id: string; price: number }): void {\n    this.rows.update((items) => [...items, item]);\n  }\n  remove(id: string): void {\n    this.rows.update((items) =>\n      items.filter((i) => i.id !== id),\n    );\n  }\n}\n",
        'cart.spec.ts':
          "import { TestBed } from '@angular/core/testing';\nimport { describe, it, expect } from 'vitest';\nimport { CartState } from './cart';\ndescribe('CartState', () => {\n  it('derives totals after adding and removing without mutating earlier snapshots', () => {\n    const cart = TestBed.inject(CartState);\n    const before = cart.items();\n    cart.add({ id: 'a', price: 20 });\n    cart.add({ id: 'b', price: 5 });\n    expect(before).toEqual([]);\n    expect(cart.total()).toBe(25);\n    cart.remove('a');\n    expect(cart.total()).toBe(5);\n  });\n});\n",
      },
      steps: [
        'Arrange the public input and dependencies.',
        'Trigger the operation or user action.',
        'Assert the visible result and failure-sensitive boundary behavior.',
      ],
      time: 'Depends on the behavior under test',
      space: 'Small deterministic test fixtures',
      explanation:
        'Use TestBed to verify immutable service state and computed totals after multiple mutations. Explain when a direct class instance is enough and when dependency injection matters.',
      alternatives: [
        'Use an integration test when the risk spans several components or HTTP boundaries.',
      ],
    },
    files: {
      'cart.ts':
        "import { Injectable,computed,signal } from '@angular/core';\n@Injectable({providedIn:'root'})\nexport class CartState{private readonly rows=signal<{id:string;price:number}[]>([]);readonly items=this.rows.asReadonly();readonly total=computed(()=>this.items().reduce((n,i)=>n+i.price,0));add(item:{id:string;price:number}):void{this.rows.update(items=>[...items,item]);}remove(id:string):void{this.rows.update(items=>items.filter(i=>i.id!==id));}}\n",
      'cart.spec.ts': '// Write the regression test described in the challenge.\n',
    },
    rubric: [
      'Tests run in a real Angular 22 / Vitest workspace.',
      'A normal case and a boundary case have meaningful assertions.',
      'The test observes public behavior instead of private internals.',
      'A deliberate defect makes the test fail.',
    ],
    followUps: [
      'Which dependency boundaries should be mocked?',
      'How would you keep this test reliable during refactoring?',
    ],
    englishExplanation:
      'Use TestBed to verify immutable service state and computed totals after multiple mutations. Explain when a direct class instance is enough and when dependency injection matters.',
    mistakes: [
      'Asserting only component creation',
      'Mocking the behavior being tested',
      'Using snapshots instead of checking important behavior',
    ],
    references: [
      {
        label: 'Angular testing',
        url: 'https://angular.dev/guide/testing',
        kind: 'official',
      },
      {
        label: 'Vitest guide',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
  {
    id: 'test-standalone-component',
    slug: 'test-standalone-component',
    title: 'Test a Standalone Component',
    category: 'testing',
    difficulty: 'Medium',
    minutes: 25,
    mode: 'guided',
    language: 'typescript',
    origin: 'complementary',
    description:
      'Write a user-facing component test that sets a signal input, clicks the rendered button and verifies both DOM state and the output event. Avoid testing private implementation details.',
    descriptionEs:
      'Escribe y ejecuta estas pruebas en un workspace Angular 22 con Vitest. Este modo guiado guarda una autoevaluación, sin afirmar que compiló o ejecutó los archivos.',
    constraints: [
      'Use the Angular 22 unit-test builder with Vitest.',
      'Create behavior-based assertions, and ensure a meaningful broken implementation fails.',
    ],
    edgeCases: [
      'Empty or initial state',
      'Multiple state transitions',
      'Input immutability and observable outputs',
    ],
    hints: [
      'Choose the public behavior to verify.',
      'Arrange inputs, trigger the user action and assert the result.',
      'Change the implementation deliberately to ensure your assertions catch a regression.',
    ],
    starter: '// Write the behavior-based tests.\n',
    tests: [],
    basic: {
      code: "// counter.ts\nimport {\n  Component,\n  input,\n  output,\n  signal,\n} from '@angular/core';\n@Component({\n  selector: 'lab-counter',\n  template:\n    '<button (click)=\"increment()\">Increment</button><p aria-live=\"polite\">{{count()}}</p>',\n})\nexport class Counter {\n  readonly step = input(1);\n  readonly changed = output<number>();\n  readonly count = signal(0);\n  increment(): void {\n    this.count.update((n) => n + this.step());\n    this.changed.emit(this.count());\n  }\n}\n\n// counter.spec.ts\nimport { TestBed } from '@angular/core/testing';\nimport { describe, it, expect, vi } from 'vitest';\nimport { Counter } from './counter';\ndescribe('Counter', () => {\n  it('renders input-driven increments and emits the resulting value', () => {\n    TestBed.configureTestingModule({ imports: [Counter] });\n    const fixture = TestBed.createComponent(Counter);\n    fixture.componentRef.setInput('step', 3);\n    const changed = vi.fn();\n    fixture.componentInstance.changed.subscribe(changed);\n    fixture.detectChanges();\n    (fixture.nativeElement as HTMLElement)\n      .querySelector('button')!\n      .click();\n    fixture.detectChanges();\n    expect(\n      (fixture.nativeElement as HTMLElement).querySelector('p')!\n        .textContent,\n    ).toContain('3');\n    expect(changed).toHaveBeenCalledWith(3);\n  });\n});\n",
      files: {
        'counter.ts':
          "import {\n  Component,\n  input,\n  output,\n  signal,\n} from '@angular/core';\n@Component({\n  selector: 'lab-counter',\n  template:\n    '<button (click)=\"increment()\">Increment</button><p aria-live=\"polite\">{{count()}}</p>',\n})\nexport class Counter {\n  readonly step = input(1);\n  readonly changed = output<number>();\n  readonly count = signal(0);\n  increment(): void {\n    this.count.update((n) => n + this.step());\n    this.changed.emit(this.count());\n  }\n}\n",
        'counter.spec.ts':
          "import { TestBed } from '@angular/core/testing';\nimport { describe, it, expect, vi } from 'vitest';\nimport { Counter } from './counter';\ndescribe('Counter', () => {\n  it('renders input-driven increments and emits the resulting value', () => {\n    TestBed.configureTestingModule({ imports: [Counter] });\n    const fixture = TestBed.createComponent(Counter);\n    fixture.componentRef.setInput('step', 3);\n    const changed = vi.fn();\n    fixture.componentInstance.changed.subscribe(changed);\n    fixture.detectChanges();\n    (fixture.nativeElement as HTMLElement)\n      .querySelector('button')!\n      .click();\n    fixture.detectChanges();\n    expect(\n      (fixture.nativeElement as HTMLElement).querySelector('p')!\n        .textContent,\n    ).toContain('3');\n    expect(changed).toHaveBeenCalledWith(3);\n  });\n});\n",
      },
      steps: [
        'Arrange the public input and dependencies.',
        'Trigger the operation or user action.',
        'Assert the visible result and failure-sensitive boundary behavior.',
      ],
      time: 'Depends on the behavior under test',
      space: 'Small deterministic test fixtures',
      explanation:
        'Write a user-facing component test that sets a signal input, clicks the rendered button and verifies both DOM state and the output event. Avoid testing private implementation details.',
      alternatives: [
        'Use an integration test when the risk spans several components or HTTP boundaries.',
      ],
    },
    optimized: {
      code: "// counter.ts\nimport {\n  Component,\n  input,\n  output,\n  signal,\n} from '@angular/core';\n@Component({\n  selector: 'lab-counter',\n  template:\n    '<button (click)=\"increment()\">Increment</button><p aria-live=\"polite\">{{count()}}</p>',\n})\nexport class Counter {\n  readonly step = input(1);\n  readonly changed = output<number>();\n  readonly count = signal(0);\n  increment(): void {\n    this.count.update((n) => n + this.step());\n    this.changed.emit(this.count());\n  }\n}\n\n// counter.spec.ts\nimport { TestBed } from '@angular/core/testing';\nimport { describe, it, expect, vi } from 'vitest';\nimport { Counter } from './counter';\ndescribe('Counter', () => {\n  it('renders input-driven increments and emits the resulting value', () => {\n    TestBed.configureTestingModule({ imports: [Counter] });\n    const fixture = TestBed.createComponent(Counter);\n    fixture.componentRef.setInput('step', 3);\n    const changed = vi.fn();\n    fixture.componentInstance.changed.subscribe(changed);\n    fixture.detectChanges();\n    (fixture.nativeElement as HTMLElement)\n      .querySelector('button')!\n      .click();\n    fixture.detectChanges();\n    expect(\n      (fixture.nativeElement as HTMLElement).querySelector('p')!\n        .textContent,\n    ).toContain('3');\n    expect(changed).toHaveBeenCalledWith(3);\n  });\n});\n",
      files: {
        'counter.ts':
          "import {\n  Component,\n  input,\n  output,\n  signal,\n} from '@angular/core';\n@Component({\n  selector: 'lab-counter',\n  template:\n    '<button (click)=\"increment()\">Increment</button><p aria-live=\"polite\">{{count()}}</p>',\n})\nexport class Counter {\n  readonly step = input(1);\n  readonly changed = output<number>();\n  readonly count = signal(0);\n  increment(): void {\n    this.count.update((n) => n + this.step());\n    this.changed.emit(this.count());\n  }\n}\n",
        'counter.spec.ts':
          "import { TestBed } from '@angular/core/testing';\nimport { describe, it, expect, vi } from 'vitest';\nimport { Counter } from './counter';\ndescribe('Counter', () => {\n  it('renders input-driven increments and emits the resulting value', () => {\n    TestBed.configureTestingModule({ imports: [Counter] });\n    const fixture = TestBed.createComponent(Counter);\n    fixture.componentRef.setInput('step', 3);\n    const changed = vi.fn();\n    fixture.componentInstance.changed.subscribe(changed);\n    fixture.detectChanges();\n    (fixture.nativeElement as HTMLElement)\n      .querySelector('button')!\n      .click();\n    fixture.detectChanges();\n    expect(\n      (fixture.nativeElement as HTMLElement).querySelector('p')!\n        .textContent,\n    ).toContain('3');\n    expect(changed).toHaveBeenCalledWith(3);\n  });\n});\n",
      },
      steps: [
        'Arrange the public input and dependencies.',
        'Trigger the operation or user action.',
        'Assert the visible result and failure-sensitive boundary behavior.',
      ],
      time: 'Depends on the behavior under test',
      space: 'Small deterministic test fixtures',
      explanation:
        'Write a user-facing component test that sets a signal input, clicks the rendered button and verifies both DOM state and the output event. Avoid testing private implementation details.',
      alternatives: [
        'Use an integration test when the risk spans several components or HTTP boundaries.',
      ],
    },
    files: {
      'counter.ts':
        "import { Component,input,output,signal } from '@angular/core';\n@Component({selector:'lab-counter',template:'<button (click)=\"increment()\">Increment</button><p aria-live=\"polite\">{{count()}}</p>'})\nexport class Counter{readonly step=input(1);readonly changed=output<number>();readonly count=signal(0);increment():void{this.count.update(n=>n+this.step());this.changed.emit(this.count());}}\n",
      'counter.spec.ts': '// Write the regression test described in the challenge.\n',
    },
    rubric: [
      'Tests run in a real Angular 22 / Vitest workspace.',
      'A normal case and a boundary case have meaningful assertions.',
      'The test observes public behavior instead of private internals.',
      'A deliberate defect makes the test fail.',
    ],
    followUps: [
      'Which dependency boundaries should be mocked?',
      'How would you keep this test reliable during refactoring?',
    ],
    englishExplanation:
      'Write a user-facing component test that sets a signal input, clicks the rendered button and verifies both DOM state and the output event. Avoid testing private implementation details.',
    mistakes: [
      'Asserting only component creation',
      'Mocking the behavior being tested',
      'Using snapshots instead of checking important behavior',
    ],
    references: [
      {
        label: 'Angular testing',
        url: 'https://angular.dev/guide/testing',
        kind: 'official',
      },
      {
        label: 'Vitest guide',
        url: 'https://vitest.dev/guide/',
        kind: 'official',
      },
    ],
  },
];
