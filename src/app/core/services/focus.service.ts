import { DOCUMENT, DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { fromEvent, interval } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StudyState } from './study-state.service';
import { formatTime } from '../utils/analytics';

@Injectable({ providedIn: 'root' })
export class FocusService {
  private readonly study = inject(StudyState);
  private readonly document = inject(DOCUMENT);
  private readonly active = signal(false);
  private readonly seconds = signal(0);
  private started = 0;
  private sessionId = '';
  private at = '';
  readonly running = this.active.asReadonly();
  readonly elapsed = this.seconds.asReadonly();
  readonly display = computed(() => formatTime(this.elapsed()));
  readonly totalSeconds = computed(() => {
    const persisted =
      this.study.progress().sessions.find((item) => item.id === this.sessionId)?.durationSeconds ??
      0;
    return (
      this.study.totalSeconds() + (this.running() ? Math.max(0, this.elapsed() - persisted) : 0)
    );
  });
  constructor() {
    interval(1000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        if (!this.running()) return;
        this.seconds.set(Math.floor((Date.now() - this.started) / 1000));
        if (this.elapsed() % 10 === 0) this.checkpoint();
      });
    fromEvent(this.document, 'visibilitychange')
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        if (this.document.hidden && this.running()) this.stop();
      });
    inject(DestroyRef).onDestroy(() => {
      if (this.running()) this.stop();
    });
  }
  toggle(): void {
    this.running() ? this.stop() : this.start();
  }
  start(): void {
    if (this.running()) return;
    this.sessionId = crypto.randomUUID();
    this.started = Date.now();
    this.at = new Date().toISOString();
    this.seconds.set(0);
    this.active.set(true);
  }
  stop(): void {
    this.seconds.set(Math.floor((Date.now() - this.started) / 1000));
    this.checkpoint();
    this.active.set(false);
  }
  private checkpoint(): void {
    if (this.sessionId && this.elapsed() > 0)
      this.study.saveSession({
        id: this.sessionId,
        at: this.at,
        durationSeconds: this.elapsed(),
        category: 'focused-study',
      });
  }
}
