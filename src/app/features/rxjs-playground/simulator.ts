import {
  OperatorFunction,
  Observable,
  concatMap,
  exhaustMap,
  finalize,
  mergeMap,
  switchMap,
  timer,
  map,
} from 'rxjs';
import { TestScheduler } from 'rxjs/testing';
export type Operator = 'switchMap' | 'mergeMap' | 'concatMap' | 'exhaustMap';
export interface MarbleEvent {
  at: number;
  lane: 'source' | 'inner' | 'output';
  kind: 'next' | 'start' | 'cancel' | 'complete' | 'error';
  value: string;
  description: string;
}
export function simulate(
  operator: Operator,
  values: string[],
  gap: number,
  duration: number,
  errorValue: string,
): MarbleEvent[] {
  const events: MarbleEvent[] = [];
  const scheduler = new TestScheduler(() => undefined);
  scheduler.maxFrames = 20_000;
  const log = (
    lane: MarbleEvent['lane'],
    kind: MarbleEvent['kind'],
    value: string,
    description: string,
  ): void => {
    events.push({ at: scheduler.now(), lane, kind, value, description });
  };
  const source = new Observable<string>((subscriber) => {
    const subscriptions = values.map((value, i) =>
      scheduler.schedule(() => {
        log('source', 'next', value, 'Source emits ' + value);
        subscriber.next(value);
      }, i * gap),
    );
    subscriptions.push(
      scheduler.schedule(
        () => {
          log('source', 'complete', '|', 'Source completes; active inner work may continue.');
          subscriber.complete();
        },
        Math.max(0, values.length - 1) * gap + 1,
      ),
    );
    return () => subscriptions.forEach((s) => s.unsubscribe());
  });
  const inner = (value: string): Observable<string> =>
    new Observable<string>((subscriber) => {
      let ended = false;
      log('inner', 'start', value, 'Subscribe to inner ' + value);
      const subscription = timer(duration, scheduler)
        .pipe(
          map(() => value),
          finalize(() => {
            if (!ended)
              log(
                'inner',
                'cancel',
                value,
                'Unsubscribe from inner ' + value + ' before it emits.',
              );
          }),
        )
        .subscribe({
          next: (v) => {
            if (v === errorValue) {
              ended = true;
              log('inner', 'error', v, 'Inner ' + v + ' errors.');
              subscriber.error(new Error('Inner ' + v + ' failed'));
            } else {
              log('inner', 'next', v, 'Inner ' + v + ' emits.');
              subscriber.next(v);
            }
          },
          complete: () => {
            ended = true;
            log('inner', 'complete', value, 'Inner ' + value + ' completes.');
            subscriber.complete();
          },
        });
      return () => subscription.unsubscribe();
    });
  const selected: OperatorFunction<string, string> =
    operator === 'switchMap'
      ? switchMap<string, Observable<string>>(inner)
      : operator === 'mergeMap'
        ? mergeMap<string, Observable<string>>(inner)
        : operator === 'concatMap'
          ? concatMap<string, Observable<string>>(inner)
          : exhaustMap<string, Observable<string>>(inner);
  source
    .pipe(selected)
    .subscribe({
      next: (value) => log('output', 'next', value, 'Result emits ' + value),
      error: () =>
        log('output', 'error', '#', 'The result errors and unsubscribes remaining work.'),
      complete: () => log('output', 'complete', '|', 'The result completes.'),
    });
  scheduler.flush();
  return events;
}
