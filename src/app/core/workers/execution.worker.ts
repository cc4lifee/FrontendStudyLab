/// <reference lib="webworker" />
import type { ChallengeTestCase, ExecutionResult, TestResult } from '../models/study.models';
interface Request {
  code: string;
  tests: ChallengeTestCase[];
}
type Solve = (...args: unknown[]) => unknown;
const nativeTimeout = globalThis.setTimeout.bind(globalThis);
function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
function safe(value: unknown): unknown {
  const seen = new WeakSet<object>();
  const text = JSON.stringify(value, (_key, item: unknown) => {
    if (typeof item === 'bigint') return item.toString();
    if (typeof item === 'function') return '[Function]';
    if (item instanceof Error) return { name: item.name, message: item.message };
    if (item instanceof Map || item instanceof Set) return Array.from(item.entries());
    if (item && typeof item === 'object') {
      if (seen.has(item)) return '[Circular]';
      seen.add(item);
    }
    return item;
  });
  if (text === undefined) return undefined;
  return text.length > 20_000
    ? text.slice(0, 20_000) + '… [output truncated]'
    : (JSON.parse(text) as unknown);
}
function equal(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const left = a as Record<string, unknown>,
    right = b as Record<string, unknown>;
  const keys = Object.keys(left);
  return (
    keys.length === Object.keys(right).length &&
    keys.every((key) => Object.hasOwn(right, key) && equal(left[key], right[key]))
  );
}
class Clock {
  now = 0;
  private next = 0;
  private tasks = new Map<number, { at: number; callback: () => void }>();
  set = (callback: () => void, delay = 0): number => {
    const id = ++this.next;
    this.tasks.set(id, { at: this.now + Math.max(0, Number(delay)), callback });
    return id;
  };
  clear = (id: number): void => {
    this.tasks.delete(id);
  };
  tick(to: number): void {
    let iterations = 0;
    while (true) {
      const entries = [...this.tasks]
        .filter(([, task]) => task.at <= to)
        .sort((a, b) => a[1].at - b[1].at || a[0] - b[0]);
      const entry = entries[0];
      if (!entry) break;
      if (++iterations > 1000) throw new Error('Timer callback limit exceeded.');
      this.tasks.delete(entry[0]);
      this.now = entry[1].at;
      entry[1].callback();
    }
    this.now = to;
  }
}
function factory(code: string, consoleProxy: Console, clock?: Clock): Solve {
  const FakeDate = clock
    ? class extends Date {
        constructor(value?: string | number) {
          super(value ?? clock.now);
        }
        static override now(): number {
          return clock.now;
        }
      }
    : Date;
  // User study code is evaluated only inside this disposable worker, never in the application thread.
  const compile = new Function(
    'console',
    'setTimeout',
    'clearTimeout',
    'Date',
    'exports',
    'module',
    '"use strict";\n' +
      code +
      '\nreturn typeof solve === "function" ? solve : (exports.solve || module.exports.solve);',
  );
  const exports: Record<string, unknown> = {};
  const result: unknown = compile(
    consoleProxy,
    clock?.set ?? nativeTimeout,
    clock?.clear ?? globalThis.clearTimeout.bind(globalThis),
    FakeDate,
    exports,
    { exports },
  );
  if (typeof result !== 'function') throw new Error('Define a top-level solve function.');
  return result as Solve;
}
function object(value: unknown): Record<string, unknown> {
  return value as Record<string, unknown>;
}
function callback(value: unknown): Solve {
  if (typeof value !== 'function')
    throw new Error('Expected your solve function to return a function.');
  return value as Solve;
}
async function evaluate(
  solve: Solve,
  test: ChallengeTestCase,
  clock: Clock | undefined,
): Promise<unknown> {
  const args = structuredClone(test.args);
  switch (test.kind) {
    case 'map':
      return solve(
        args[0],
        args[1] === 'index' ? (_v: unknown, i: number) => i : (v: unknown) => Number(v) * 2,
      );
    case 'filter':
      return solve(
        args[0],
        args[1] === 'positive'
          ? (v: unknown) => Number(v) > 0
          : (v: unknown) => Number(v) % 2 === 0,
      );
    case 'reduce': {
      const reducer = (a: unknown, b: unknown) => Number(a) + Number(b);
      return args.length < 3 ? solve(args[0], reducer) : solve(args[0], reducer, args[2]);
    }
    case 'debounce':
    case 'throttle': {
      if (!clock) throw new Error('Missing virtual clock.');
      const output: { at: number; value: unknown }[] = [];
      const fn = callback(
        solve((value: unknown) => output.push({ at: clock.now, value }), args[1]),
      );
      const events = args[0] as [number, unknown][];
      for (const [at, value] of events) {
        clock.tick(at);
        fn(value);
      }
      clock.tick((events.at(-1)?.[0] ?? 0) + Number(args[1]) + 1);
      return output;
    }
    case 'promise-all':
    case 'promise-settled': {
      const promises = (args[0] as unknown[]).map(
        (input) =>
          new Promise((resolve, reject) => {
            const descriptor = object(input);
            nativeTimeout(
              () =>
                Object.hasOwn(descriptor, 'reject')
                  ? reject(descriptor['reject'])
                  : resolve(descriptor['value']),
              Number(descriptor['delay'] ?? 0),
            );
          }),
      );
      return await solve(promises);
    }
    case 'memoize': {
      let calls = 0;
      const fn = callback(
        solve((...values: unknown[]) => {
          calls++;
          return Number(values[0]) * 2;
        }),
      );
      const values = (args[0] as unknown[][]).map((values) => fn(...values));
      return { values, calls };
    }
    case 'curry': {
      let fn: unknown = solve((a: number, b: number, c: number) => a + b + c);
      for (const group of args[0] as unknown[][]) fn = callback(fn)(...group);
      return fn;
    }
    case 'retry': {
      const configuration = object(args[0]);
      let calls = 0;
      const api = async (): Promise<unknown> => {
        calls++;
        if (calls <= Number(configuration['failures'])) throw new Error('request failed');
        return configuration['value'];
      };
      const value = await solve(api, args[1]);
      return { value, calls };
    }
    case 'emitter': {
      const emitter = solve() as {
        on: (name: string, listener: Solve) => unknown;
        off: (name: string, listener: Solve) => void;
        emit: (name: string, ...values: unknown[]) => void;
      };
      const values: unknown[] = [];
      const listener = (value: unknown) => {
        values.push(value);
      };
      const unsubscribe = emitter.on('data', listener);
      for (const value of args[0] as unknown[]) emitter.emit('data', value);
      const before = values.length;
      if (typeof unsubscribe === 'function') unsubscribe();
      else emitter.off('data', listener);
      emitter.emit('data', 'after-unsubscribe');
      return { values, afterUnsubscribe: values.length !== before };
    }
    case 'clone': {
      const input = args[0];
      const result = solve(input);
      const independent = (a: unknown, b: unknown): boolean => {
        if (!a || typeof a !== 'object') return true;
        if (a === b || !b || typeof b !== 'object') return false;
        return Object.keys(a).every((key) => independent(object(a)[key], object(b)[key]));
      };
      return { value: result, independent: independent(input, result) };
    }
    case 'scheduler':
    case 'concurrency': {
      let active = 0,
        peak = 0;
      const tasks = (args[0] as unknown[]).map((input) => async () => {
        const descriptor = object(input);
        active++;
        peak = Math.max(peak, active);
        try {
          return await new Promise((resolve, reject) =>
            nativeTimeout(
              () =>
                Object.hasOwn(descriptor, 'reject')
                  ? reject(descriptor['reject'])
                  : resolve(descriptor['value']),
              Number(descriptor['delay'] ?? 1),
            ),
          );
        } finally {
          active--;
        }
      });
      const values = await solve(tasks, ...args.slice(1));
      return { values, peak };
    }
    case 'lru': {
      const cache = solve(args[0]) as {
        get: (key: unknown) => unknown;
        put: (key: unknown, value: unknown) => void;
      };
      const values: unknown[] = [];
      for (const [action, key, value] of args[1] as unknown[][]) {
        if (action === 'get') values.push(cache.get(key));
        else cache.put(key, value);
      }
      return values;
    }
    case 'observable': {
      let cleaned = false,
        completed = false;
      const values: unknown[] = [];
      interface Observer {
        next: (value: unknown) => void;
        complete: () => void;
      }
      const Constructor = solve() as new (producer: (observer: Observer) => () => void) => {
        subscribe: (observer: Observer) => { unsubscribe: () => void };
      };
      const observable = new Constructor((observer) => {
        for (const value of args[0] as unknown[]) observer.next(value);
        if (args[1]) observer.complete();
        return () => {
          cleaned = true;
        };
      });
      const subscription = observable.subscribe({
        next: (value) => values.push(value),
        complete: () => {
          completed = true;
        },
      });
      subscription.unsubscribe();
      return { values, completed, cleaned };
    }
    default:
      return await solve(...args);
  }
}
addEventListener('message', async (event: MessageEvent<Request>) => {
  const { code, tests } = event.data;
  const started = performance.now();
  const logs: string[] = [];
  const results: TestResult[] = [];
  const capture = (...values: unknown[]): void => {
    if (logs.length < 64)
      logs.push(
        values
          .map((value) => (typeof value === 'string' ? value : JSON.stringify(safe(value))))
          .join(' ')
          .slice(0, 2000),
      );
  };
  const proxy = {
    log: capture,
    info: capture,
    warn: capture,
    error: capture,
    debug: capture,
  } as unknown as Console;
  try {
    if (code.length > 100_000 || tests.length > 100)
      throw new Error('Study runner input limit exceeded.');
    for (const test of tests) {
      const began = performance.now();
      let actual: unknown;
      let error: string | undefined;
      try {
        const clock =
          test.kind === 'debounce' || test.kind === 'throttle' ? new Clock() : undefined;
        actual = await evaluate(factory(code, proxy, clock), test, clock);
      } catch (caught) {
        error = errorText(caught);
        if (caught instanceof SyntaxError) throw caught;
      }
      const passed =
        test.expectedError !== undefined
          ? error?.includes(test.expectedError) === true
          : error === undefined && equal(actual, test.expected);
      results.push({
        id: test.id,
        label: test.label,
        passed,
        expected: test.expectedError ?? safe(test.expected),
        actual: error ?? safe(actual),
        ...(error ? { error } : {}),
        durationMs: performance.now() - began,
        hidden: test.hidden,
      });
    }
    const hasRuntimeError = results.some((result) => result.error && !result.passed);
    postMessage({
      status: hasRuntimeError ? 'runtime-error' : 'completed',
      results,
      logs,
      durationMs: performance.now() - started,
      diagnostics: [],
    } satisfies ExecutionResult);
  } catch (error) {
    postMessage({
      status: error instanceof SyntaxError ? 'syntax-error' : 'runtime-error',
      results,
      logs,
      durationMs: performance.now() - started,
      error: errorText(error),
      diagnostics: [],
    } satisfies ExecutionResult);
  }
});
