import { describe, it, expect } from 'vitest';
import { simulate, Operator } from './simulator';
describe('real higher-order operators', () => {
  it.each([
    ['switchMap', ['C']],
    ['mergeMap', ['A', 'B', 'C']],
    ['concatMap', ['A', 'B', 'C']],
    ['exhaustMap', ['A']],
  ] as [Operator, string[]][])('%s produces its actual output', (operator, output) => {
    expect(
      simulate(operator, ['A', 'B', 'C'], 100, 300, '')
        .filter((e) => e.lane === 'output' && e.kind === 'next')
        .map((e) => e.value),
    ).toEqual(output);
  });
  it('records cancellation and propagates errors', () => {
    expect(
      simulate('switchMap', ['A', 'B'], 100, 300, '').some(
        (e) => e.kind === 'cancel' && e.value === 'A',
      ),
    ).toBe(true);
    expect(
      simulate('mergeMap', ['A', 'B', 'C'], 100, 300, 'B')
        .filter((e) => e.lane === 'output')
        .map((e) => e.kind),
    ).toEqual(['next', 'error']);
  });
});
