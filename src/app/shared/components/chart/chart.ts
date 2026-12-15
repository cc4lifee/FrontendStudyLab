import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import type { ECharts, EChartsOption } from 'echarts';
@Component({
  selector: 'lab-chart',
  template:
    '<div #host class="chart" role="img" [attr.aria-label]="label()"></div>@if(loading()){<div class="skeleton"></div>}@if(error()){<p role="status" class="callout">{{error()}}</p>}',
  styles: [
    ':host{display:block;position:relative}.chart{width:100%;height:22rem}.skeleton{position:absolute;inset:1rem;background:var(--elevated)}',
  ],
})
export class Chart {
  readonly option = input.required<EChartsOption>();
  readonly label = input('Data visualization');
  readonly loading = signal(true);
  readonly error = signal('');
  private readonly host = viewChild.required<ElementRef<HTMLDivElement>>('host');
  private chart: ECharts | undefined;
  private observer: ResizeObserver | undefined;
  private destroyed = false;
  constructor() {
    effect(() => {
      const option = this.option();
      this.chart?.setOption(option, { notMerge: true });
    });
    afterNextRender(() => {
      void this.initialize();
    });
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.observer?.disconnect();
      this.chart?.dispose();
    });
  }
  private async initialize(): Promise<void> {
    try {
      const sdk = await import('./echarts');
      if (this.destroyed) return;
      this.chart = sdk.init(this.host().nativeElement, undefined, { renderer: 'svg' });
      this.chart.setOption(this.option());
      this.observer = new ResizeObserver(() => this.chart?.resize());
      this.observer.observe(this.host().nativeElement);
      this.loading.set(false);
    } catch {
      this.loading.set(false);
      this.error.set('Chart could not load. The numerical data remains available on this page.');
    }
  }
}
