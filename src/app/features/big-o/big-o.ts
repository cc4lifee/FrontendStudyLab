import { CodeBlock } from '../../shared/components/code-block/code-block';
import { Component, computed, signal } from '@angular/core';
import type { EChartsOption } from 'echarts';
import { Chart } from '../../shared/components/chart/chart';
export const GROWTH = [
  ['O(1)', (n: number) => 1],
  ['O(log n)', (n: number) => Math.log2(n) + 1],
  ['O(n)', (n: number) => n],
  ['O(n log n)', (n: number) => n * (Math.log2(n) + 1)],
  ['O(n²)', (n: number) => n * n],
  ['O(2ⁿ)', (n: number) => 2 ** n],
] as const;
@Component({ selector: 'lab-big-o', imports: [Chart, CodeBlock], templateUrl: './big-o.html' })
export class BigO {
  readonly patterns = `O(1):
  return values[0];

O(log n):
  binarySearch(sortedValues, target);

O(n):
  for (const value of values) {
    visit(value);
  }

O(n log n):
  comparisonMergeSort(values);

O(n²):
  for each a:
    for each b:
      compare(a, b);

O(2ⁿ):
  enumerate every subset of n items;`;
  readonly quizCode = `function sumPairs(values: number[]): number {
  let total = 0;

  for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
      total += values[i] + values[j];
    }
  }

  return total;
}`;
  readonly size = signal(32);
  readonly logarithmic = signal(true);
  readonly answer = signal('');
  readonly spaceAnswer = signal('');
  readonly checked = signal(false);
  readonly options = GROWTH.map(([name]) => name);
  readonly values = computed(() => GROWTH.map(([name, fn]) => ({ name, value: fn(this.size()) })));
  readonly chart = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis' },
    legend: { textStyle: { color: '#a1a1aa' } },
    grid: { left: 80, right: 24, top: 60, bottom: 40 },
    xAxis: { type: 'value', name: 'n', min: 1, max: this.size() },
    yAxis: {
      type: this.logarithmic() ? 'log' : 'value',
      name: 'Theoretical units',
      axisLabel: {
        formatter: (v: number) => (v >= 1e6 ? v.toExponential(0) : String(Math.round(v))),
      },
    },
    series: GROWTH.map(([name, fn]) => ({
      name,
      type: 'line',
      showSymbol: false,
      data: Array.from({ length: Math.min(this.size(), 128) }, (_, i) => {
        const n = Math.max(
          1,
          Math.round(1 + (i * (this.size() - 1)) / (Math.min(this.size(), 128) - 1 || 1)),
        );
        return [n, fn(n)];
      }),
    })),
  }));
  text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
}
