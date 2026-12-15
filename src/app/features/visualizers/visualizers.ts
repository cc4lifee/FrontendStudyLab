import { CodeBlock } from '../../shared/components/code-block/code-block';
import { Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ALGORITHMS, DEFAULT_INPUTS, TRACE_CODE, trace } from './traces';
import { RxjsPlayground } from '../rxjs-playground/rxjs-playground';
@Component({
  selector: 'lab-visualizers',
  imports: [RxjsPlayground, CodeBlock],
  templateUrl: './visualizers.html',
  styleUrl: './visualizers.scss',
})
export class Visualizers {
  readonly algorithms = ALGORITHMS;
  readonly mode = signal('duplicates');
  readonly raw = signal(DEFAULT_INPUTS['duplicates']!);
  readonly target = signal(9);
  readonly speed = signal(700);
  readonly step = signal(0);
  readonly playing = signal(false);
  readonly computation = computed(() => {
    try {
      return { frames: trace(this.mode(), this.raw(), this.target()), error: '' };
    } catch (e) {
      return { frames: [], error: e instanceof Error ? e.message : 'Invalid input.' };
    }
  });
  readonly frames = computed(() => this.computation().frames);
  readonly frame = computed(() => this.frames()[this.step()]);
  readonly code = computed(() => TRACE_CODE[this.mode()] ?? '');
  readonly variables = computed(() => Object.entries(this.frame()?.variables ?? {}));
  readonly needsTarget = computed(() =>
    ['two-sum', 'two-pointers', 'binary', 'debounce', 'throttle'].includes(this.mode()),
  );
  readonly timing = computed(() => ['debounce', 'throttle'].includes(this.mode()));
  private timer: Subscription | undefined;
  private readonly destroy = inject(DestroyRef);
  constructor() {
    effect(() => {
      this.computation();
      this.pause();
      this.step.set(0);
    });
    this.destroy.onDestroy(() => this.pause());
  }
  text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
  select(e: Event): void {
    const mode = this.text(e);
    this.mode.set(mode);
    this.raw.set(DEFAULT_INPUTS[mode] ?? '');
    this.target.set(['debounce', 'throttle'].includes(mode) ? 250 : 9);
  }
  json(value: unknown): string {
    return JSON.stringify(value);
  }
  changeTarget(e: Event): void {
    const n = Number(this.text(e));
    if (Number.isFinite(n)) this.target.set(this.timing() ? Math.max(0, n) : n);
  }
  play(): void {
    if (this.playing() || !this.frames().length) return;
    if (this.step() >= this.frames().length - 1) this.step.set(0);
    this.playing.set(true);
    this.timer = interval(this.speed())
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        if (this.step() >= this.frames().length - 1) this.pause();
        else this.step.update((v) => v + 1);
      });
  }
  pause(): void {
    this.timer?.unsubscribe();
    this.playing.set(false);
  }
  move(delta: number): void {
    this.pause();
    this.step.update((v) => Math.max(0, Math.min(this.frames().length - 1, v + delta)));
  }
  reset(): void {
    this.pause();
    this.step.set(0);
  }
  speedChange(e: Event): void {
    this.speed.set(Number(this.text(e)));
    if (this.playing()) {
      this.pause();
      this.play();
    }
  }
}
