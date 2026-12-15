import { describe, it, expect } from 'vitest';
import { trace } from './traces';
describe('algorithm traces', () => {
  it('uses separate seen and duplicate state', () => {
    const frames = trace('duplicates', '[1,2,3,2,3,2]', 0);
    expect(frames.at(-1)?.result).toEqual([2, 3]);
    expect(frames[0]?.variables['duplicates']).toEqual([]);
  });
  it('does not reuse the same Two Sum index', () => {
    expect(trace('two-sum', '[3,3]', 6).at(-1)?.result).toEqual([0, 1]);
    expect(trace('two-sum', '[3]', 6).at(-1)?.result).toEqual([]);
  });
  it('handles all-negative Kadane and shrinking windows', () => {
    expect(trace('maximum', '[-5,-2,-8]', 0).at(-1)?.result).toBe(-2);
    expect(trace('sliding', 'abba', 0).at(-1)?.result).toBe(2);
  });
  it('debounces pending events and validates sorted searches', () => {
    expect(trace('debounce', '[[0,"A"],[100,"B"],[400,"C"]]', 250).at(-1)?.result).toEqual([
      { at: 350, value: 'B' },
      { at: 650, value: 'C' },
    ]);
    expect(() => trace('binary', '[3,1]', 1)).toThrow('ascending');
  });
});
