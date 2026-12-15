import { CodeBlock } from '../../shared/components/code-block/code-block';
import { Component, computed, DestroyRef, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { interval, Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Operator, simulate } from './simulator';
@Component({
  selector: 'lab-rxjs-playground',
  imports: [RouterLink, CodeBlock],
  templateUrl: './rxjs-playground.html',
  styleUrl: './rxjs-playground.scss',
})
export class RxjsPlayground {
  readonly embedded = input(false);
  readonly operator = signal<Operator>('switchMap');
  readonly values = signal('A,B,C');
  readonly gap = signal(250);
  readonly duration = signal(600);
  readonly errorValue = signal('');
  readonly step = signal(0);
  readonly playing = signal(false);
  readonly prediction = signal('');
  readonly revealed = signal(false);
  readonly operators: Operator[] = ['switchMap', 'mergeMap', 'concatMap', 'exhaustMap'];
  readonly lanes = ['source', 'inner', 'output'] as const;
  readonly labels: Record<Operator, string> = {
    switchMap: 'Cancel stale work; latest inner wins.',
    mergeMap: 'Subscribe concurrently; outputs follow completion order.',
    concatMap: 'Queue values; run one inner at a time.',
    exhaustMap: 'Ignore source values while an inner is active.',
  };
  readonly trace = computed(() =>
    simulate(
      this.operator(),
      this.values()
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
        .slice(0, 8),
      this.gap(),
      this.duration(),
      this.errorValue(),
    ),
  );
  readonly visible = computed(() => this.trace().slice(0, this.step() + 1));
  readonly event = computed(() => this.trace()[this.step()]);
  readonly totalTime = computed(() => Math.max(1, ...this.trace().map((e) => e.at)));
  readonly output = computed(() =>
    this.trace()
      .filter((e) => e.lane === 'output' && e.kind === 'next')
      .map((e) => e.value)
      .join(','),
  );
  readonly code = computed(
    () =>
      `source$
  .pipe(
    ${this.operator()}((value) =>
      timer(${this.duration()}).pipe(
        map(() => value),
      ),
    ),
  )
  .subscribe(console.log);`,
  );
  private timer: Subscription | undefined;
  private readonly destroy = inject(DestroyRef);
  constructor() {
    effect(() => {
      this.trace();
      this.pause();
      this.step.set(0);
      this.revealed.set(false);
    });
    this.destroy.onDestroy(() => this.pause());
  }
  text(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
  select(event: Event): void {
    this.operator.set(this.text(event) as Operator);
  }
  number(event: Event, min: number, max: number): number {
    return Math.max(min, Math.min(max, Number(this.text(event)) || min));
  }
  play(): void {
    if (this.playing()) return;
    if (this.step() >= this.trace().length - 1) this.step.set(0);
    this.playing.set(true);
    this.timer = interval(550)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        if (this.step() >= this.trace().length - 1) this.pause();
        else this.step.update((v) => v + 1);
      });
  }
  pause(): void {
    this.timer?.unsubscribe();
    this.playing.set(false);
  }
  move(delta: number): void {
    this.pause();
    this.step.update((v) => Math.max(0, Math.min(this.trace().length - 1, v + delta)));
  }
  reset(): void {
    this.pause();
    this.step.set(0);
  }
}
