export interface Frame {
  description: string;
  line: number;
  array: (number | string)[];
  i: number;
  j: number;
  variables: Record<string, unknown>;
  entries: [string, unknown][];
  result: unknown;
}
export const ALGORITHMS = [
  ['duplicates', 'Find duplicates'],
  ['two-sum', 'Two Sum'],
  ['reverse', 'Reverse array'],
  ['binary', 'Binary search'],
  ['frequency', 'Frequency map'],
  ['sliding', 'Sliding window'],
  ['two-pointers', 'Two pointers'],
  ['stack', 'Stack / brackets'],
  ['maximum', 'Maximum subarray'],
  ['debounce', 'Debounce'],
  ['throttle', 'Throttle'],
  ['event-loop', 'JavaScript event loop'],
  ['rxjs', 'RxJS higher-order operators'],
] as const;
export const DEFAULT_INPUTS: Readonly<Record<string, string>> = {
  duplicates: '[1,2,3,2,4,3,2]',
  'two-sum': '[2,7,11,15]',
  reverse: '[1,2,3,4,5]',
  binary: '[1,3,5,7,9]',
  frequency: 'banana',
  sliding: 'abcabcbb',
  'two-pointers': '[1,2,4,6,9]',
  stack: '([{}])',
  maximum: '[-2,1,-3,4,-1,2,1,-5,4]',
  debounce: '[[0,"A"],[100,"B"],[400,"C"]]',
  throttle: '[[0,"A"],[100,"B"],[400,"C"]]',
};
export const TRACE_CODE: Readonly<Record<string, string>> = {
  duplicates:
    'const seen = new Set();\nconst duplicates = new Set();\nfor (const value of values) {\n  if (seen.has(value)) duplicates.add(value);\n  else seen.add(value);\n}\nreturn [...duplicates];',
  'two-sum':
    'const seen = new Map();\nfor (let i = 0; i < values.length; i++) {\n  const complement = target - values[i];\n  if (seen.has(complement)) return [seen.get(complement), i];\n  seen.set(values[i], i);\n}\nreturn [];',
  reverse:
    'const result = [...values];\nlet left = 0, right = result.length - 1;\nwhile (left < right) {\n  [result[left], result[right]] = [result[right], result[left]];\n  left++; right--;\n}\nreturn result;',
  binary:
    'let left = 0, right = values.length - 1;\nwhile (left <= right) {\n  const mid = left + Math.floor((right - left) / 2);\n  if (values[mid] === target) return mid;\n  if (values[mid] < target) left = mid + 1;\n  else right = mid - 1;\n}\nreturn -1;',
  frequency:
    'const frequencies = new Map();\nfor (const char of text) {\n  frequencies.set(char, (frequencies.get(char) ?? 0) + 1);\n}\nreturn frequencies;',
  sliding:
    'const seen = new Set();\nlet left = 0, best = 0;\nfor (let right = 0; right < text.length; right++) {\n  while (seen.has(text[right])) seen.delete(text[left++]);\n  seen.add(text[right]);\n  best = Math.max(best, right - left + 1);\n}\nreturn best;',
  'two-pointers':
    'let left = 0, right = values.length - 1;\nwhile (left < right) {\n  const sum = values[left] + values[right];\n  if (sum === target) return [left, right];\n  if (sum < target) left++;\n  else right--;\n}\nreturn [];',
  stack:
    'const stack = [];\nfor (const char of text) {\n  if ("([{".includes(char)) stack.push(char);\n  else if (stack.pop() !== matching[char]) return false;\n}\nreturn stack.length === 0;',
  maximum:
    'let current = values[0], best = values[0];\nfor (let i = 1; i < values.length; i++) {\n  current = Math.max(values[i], current + values[i]);\n  best = Math.max(best, current);\n}\nreturn best;',
  debounce:
    'let timer;\nreturn (...args) => {\n  clearTimeout(timer);\n  timer = setTimeout(() => callback(...args), wait);\n};',
  throttle:
    'let last = -Infinity;\nreturn (...args) => {\n  if (Date.now() - last >= wait) {\n    last = Date.now();\n    callback(...args);\n  }\n};',
  'event-loop':
    'console.log("A");\nsetTimeout(() => console.log("D"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("B");',
};
export function trace(mode: string, input: string, target: number): Frame[] {
  const frames: Frame[] = [];
  const push = (
    description: string,
    line: number,
    array: (number | string)[],
    i = -1,
    j = -1,
    variables: Record<string, unknown> = {},
    entries: [string, unknown][] = [],
    result: unknown = null,
  ): void => {
    frames.push({
      description,
      line,
      array: [...array],
      i,
      j,
      variables: { ...variables },
      entries: entries.map(([k, v]) => [k, v]),
      result: structuredClone(result),
    });
  };
  if (mode === 'event-loop') {
    push(
      'Synchronous code starts. The call stack logs A.',
      1,
      ['A'],
      -1,
      -1,
      { callStack: ['script'], microtasks: [], tasks: [] },
      [],
      ['A'],
    );
    push(
      'The timer callback is registered as a future task; delay 0 does not run it immediately.',
      2,
      ['A'],
      -1,
      -1,
      { callStack: ['script'], microtasks: [], tasks: ['log D'] },
      [],
      ['A'],
    );
    push(
      'The fulfilled Promise queues its then callback as a microtask.',
      3,
      ['A'],
      -1,
      -1,
      { callStack: ['script'], microtasks: ['log C'], tasks: ['log D'] },
      [],
      ['A'],
    );
    push(
      'The current script logs B before either queued callback runs.',
      4,
      ['A', 'B'],
      -1,
      -1,
      { callStack: ['script'], microtasks: ['log C'], tasks: ['log D'] },
      [],
      ['A', 'B'],
    );
    push(
      'The stack is empty. Drain the microtask queue and log C.',
      3,
      ['A', 'B', 'C'],
      -1,
      -1,
      { callStack: ['then callback'], microtasks: [], tasks: ['log D'] },
      [],
      ['A', 'B', 'C'],
    );
    push(
      'The microtask queue is empty. The timer task logs D.',
      2,
      ['A', 'B', 'C', 'D'],
      -1,
      -1,
      { callStack: ['timer callback'], microtasks: [], tasks: [] },
      [],
      ['A', 'B', 'C', 'D'],
    );
    return frames;
  }
  if (mode === 'debounce' || mode === 'throttle') {
    const events = JSON.parse(input) as [number, unknown][];
    if (
      !Array.isArray(events) ||
      events.length > 100 ||
      !events.every(
        (e, i) =>
          Array.isArray(e) &&
          typeof e[0] === 'number' &&
          e[0] >= 0 &&
          (i === 0 || e[0] >= events[i - 1]![0]),
      )
    )
      throw new Error('Use ordered [time,value] pairs.');
    const labels = events.map((e) => e[0] + 'ms: ' + String(e[1]));
    const output: { at: number; value: unknown }[] = [];
    let due: number | null = null;
    let pending: unknown;
    let last: number | null = null;
    events.forEach(([at, value], i) => {
      if (mode === 'debounce') {
        if (due !== null && due <= at) {
          output.push({ at: due, value: pending });
          push(
            'Quiet period completed: invoke the pending callback.',
            4,
            labels,
            i,
            -1,
            { time: due, pending: null },
            [],
            output,
          );
        }
        due = at + target;
        pending = value;
        push(
          'Cancel the previous timer and schedule the latest value.',
          3,
          labels,
          i,
          -1,
          { time: at, scheduledFor: due, pending },
          [],
          output,
        );
      } else {
        const allowed = last === null || at - last >= target;
        if (allowed) {
          last = at;
          output.push({ at, value });
        }
        push(
          allowed
            ? 'Leading callback executes now.'
            : 'The callback is ignored inside the throttle window.',
          allowed ? 5 : 3,
          labels,
          i,
          -1,
          { time: at, lastExecuted: last, nextAllowed: (last ?? 0) + target },
          [],
          output,
        );
      }
    });
    if (mode === 'debounce' && due !== null) {
      output.push({ at: due, value: pending });
      push(
        'The final quiet period completes and invokes the latest value.',
        4,
        labels,
        -1,
        -1,
        { time: due, pending: null },
        [],
        output,
      );
    }
    if (!frames.length) push('No input events produce no callbacks.', 1, [], -1, -1, {}, [], []);
    return frames;
  }
  if (['frequency', 'sliding', 'stack'].includes(mode)) {
    const chars = Array.from(input);
    if (chars.length > 200) throw new Error('Use at most 200 code points.');
    if (mode === 'frequency') {
      const counts = new Map<string, number>();
      chars.forEach((c, i) => {
        counts.set(c, (counts.get(c) ?? 0) + 1);
        push(
          'Increment the count for ' + c + '.',
          3,
          chars,
          i,
          -1,
          { char: c, count: counts.get(c) },
          [...counts],
          Object.fromEntries(counts),
        );
      });
      if (!frames.length) push('Empty input has no frequencies.', 1, [], -1, -1, {}, [], {});
      return frames;
    }
    if (mode === 'sliding') {
      const seen = new Set<string>();
      let left = 0,
        best = 0;
      chars.forEach((c, right) => {
        while (seen.has(c)) {
          const removed = chars[left]!;
          seen.delete(removed);
          left++;
          push(
            'Remove ' + removed + ' until the window no longer repeats ' + c + '.',
            4,
            chars,
            right,
            left,
            { left, right, best },
            [...seen].map((x) => [x, true]),
            best,
          );
        }
        seen.add(c);
        best = Math.max(best, right - left + 1);
        push(
          'Add ' + c + ' and update the best valid window.',
          6,
          chars,
          right,
          left,
          { left, right, windowLength: right - left + 1, best },
          [...seen].map((x) => [x, true]),
          best,
        );
      });
      if (!frames.length)
        push('The empty substring has length 0.', 1, [], -1, -1, { best: 0 }, [], 0);
      return frames;
    }
    const stack: string[] = [];
    const matching: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
    let valid = true;
    for (let i = 0; i < chars.length; i++) {
      const c = chars[i]!;
      if ('([{'.includes(c)) {
        stack.push(c);
        push(
          'Push an opening bracket onto the stack.',
          3,
          chars,
          i,
          -1,
          { stack: [...stack] },
          [],
          null,
        );
      } else {
        valid = Object.hasOwn(matching, c) && stack.pop() === matching[c];
        push(
          valid
            ? 'The closing bracket matches the top.'
            : 'Mismatch: this nesting cannot be valid.',
          4,
          chars,
          i,
          -1,
          { stack: [...stack] },
          [],
          valid,
        );
        if (!valid) break;
      }
    }
    push(
      'Valid only when no mismatch occurred and the stack is empty.',
      6,
      chars,
      -1,
      -1,
      { stack: [...stack] },
      [],
      valid && stack.length === 0,
    );
    return frames;
  }
  const values = JSON.parse(input) as number[];
  if (!Array.isArray(values) || values.length > 200 || !values.every(Number.isFinite))
    throw new Error('Use an array of at most 200 finite numbers.');
  if (
    (mode === 'binary' || mode === 'two-pointers') &&
    values.some((v, i) => i > 0 && v < values[i - 1]!)
  )
    throw new Error('This algorithm requires ascending sorted input.');
  if (mode === 'duplicates') {
    const seen = new Set<number>(),
      duplicates = new Set<number>();
    values.forEach((value, i) => {
      const repeated = seen.has(value);
      if (repeated) duplicates.add(value);
      else seen.add(value);
      push(
        repeated
          ? 'Already seen: add ' + value + ' to duplicates.'
          : 'First visit: remember ' + value + '.',
        repeated ? 4 : 5,
        values,
        i,
        -1,
        { seen: [...seen], duplicates: [...duplicates] },
        [...seen].map((v) => [String(v), true]),
        [...duplicates],
      );
    });
    if (!frames.length) push('No values, no duplicates.', 1, [], -1, -1, {}, [], []);
    return frames;
  }
  if (mode === 'two-sum') {
    const seen = new Map<number, number>();
    let found = false;
    for (let i = 0; i < values.length; i++) {
      const value = values[i]!;
      const complement = target - value;
      const previous = seen.get(complement);
      if (previous !== undefined) {
        push(
          'The complement exists at a previous index; return the pair.',
          4,
          values,
          i,
          previous,
          { target, complement },
          [...seen].map(([k, v]) => [String(k), v]),
          [previous, i],
        );
        found = true;
        break;
      }
      seen.set(value, i);
      push(
        'Remember the current value only after checking its complement.',
        5,
        values,
        i,
        -1,
        { target, complement },
        [...seen].map(([k, v]) => [String(k), v]),
        [],
      );
    }
    if (!found)
      push(
        'No pair satisfies the target.',
        7,
        values,
        -1,
        -1,
        { target },
        [...seen].map(([k, v]) => [String(k), v]),
        [],
      );
    return frames;
  }
  if (mode === 'reverse') {
    const result = [...values];
    let left = 0,
      right = result.length - 1;
    push('Initialize symmetric pointers on a copy.', 2, result, left, right, {}, [], result);
    while (left < right) {
      [result[left], result[right]] = [result[right]!, result[left]!];
      push(
        'Swap symmetric positions and move inward.',
        4,
        result,
        left,
        right,
        { left, right },
        [],
        result,
      );
      left++;
      right--;
    }
    return frames;
  }
  if (mode === 'binary') {
    let left = 0,
      right = values.length - 1;
    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);
      push(
        'Compare the middle and preserve the search interval.',
        3,
        values,
        mid,
        -1,
        { left, right, mid, target },
        [],
        null,
      );
      if (values[mid] === target) {
        push(
          'The target is at the middle index.',
          4,
          values,
          mid,
          -1,
          { left, right, mid },
          [],
          mid,
        );
        return frames;
      }
      if (values[mid]! < target) left = mid + 1;
      else right = mid - 1;
    }
    push(
      'The interval is empty; the target is absent.',
      8,
      values,
      -1,
      -1,
      { left, right },
      [],
      -1,
    );
    return frames;
  }
  if (mode === 'maximum') {
    if (!values.length) {
      push('This lab defines the empty-input result as 0.', 1, [], -1, -1, {}, [], 0);
      return frames;
    }
    let current = values[0]!,
      best = current;
    push(
      'Initialize from the first value to handle all-negative input.',
      1,
      values,
      0,
      -1,
      { current, best },
      [],
      best,
    );
    for (let i = 1; i < values.length; i++) {
      current = Math.max(values[i]!, current + values[i]!);
      best = Math.max(best, current);
      push(
        'Choose a new range or extend the previous best ending here.',
        4,
        values,
        i,
        -1,
        { current, best },
        [],
        best,
      );
    }
    return frames;
  }
  let left = 0,
    right = values.length - 1;
  while (left < right) {
    const sum = values[left]! + values[right]!;
    push(
      'Compare the sum and discard the side justified by sorted order.',
      3,
      values,
      left,
      right,
      { sum, target },
      [],
      null,
    );
    if (sum === target) {
      push(
        'The pointers identify a valid pair.',
        4,
        values,
        left,
        right,
        { sum, target },
        [],
        [left, right],
      );
      return frames;
    }
    if (sum < target) left++;
    else right--;
  }
  push('No pair found.', 8, values, -1, -1, { target }, [], []);
  return frames;
}
