import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { interval, Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyState } from '../../core/services/study-state.service';
import {
  Category,
  Difficulty,
  MockInterview,
  MockInterviewResult,
} from '../../core/models/study.models';
import { formatTime } from '../../core/utils/analytics';
import { PRESETS, shuffled } from './presets';
import { InterviewCode } from './interview-code';
@Component({
  selector: 'lab-mock-interviews',
  imports: [RouterLink, InterviewCode],
  templateUrl: './mock-interviews.html',
  styleUrl: './mock-interviews.scss',
})
export class MockInterviews {
  readonly catalogue = inject(Catalogue);
  readonly study = inject(StudyState);
  readonly presets = PRESETS;
  readonly durations = [15, 30, 45, 60, 120];
  readonly categories = [...new Set(this.catalogue.questions.map((q) => q.category))];
  readonly preset = signal(0);
  readonly config = signal<Omit<MockInterview, 'id'>>({
    ...PRESETS[0]!,
    categories: [...PRESETS[0]!.categories],
  });
  readonly session = signal<MockInterviewResult | null>(null);
  readonly index = signal(0);
  readonly elapsed = signal(0);
  readonly running = signal(false);
  readonly notice = signal('');
  readonly formatTime = formatTime;
  readonly eligibleQuestions = computed(() =>
    this.catalogue.questions.filter(
      (q) =>
        this.config().categories.includes(q.category) && q.difficulty === this.config().difficulty,
    ),
  );
  readonly eligibleChallenges = computed(() =>
    this.catalogue.challenges.filter(
      (c) =>
        c.mode === 'function' &&
        this.config().categories.includes(c.category) &&
        c.difficulty === this.config().difficulty,
    ),
  );
  readonly items = computed(() => {
    const session = this.session();
    return session
      ? [
          ...(session.questionIds ?? []).map((id) => ({ kind: 'question' as const, id })),
          ...session.challengeIds.map((id) => ({ kind: 'challenge' as const, id })),
        ]
      : [];
  });
  readonly item = computed(() => this.items()[this.index()]);
  readonly question = computed(() =>
    this.catalogue.questions.find((q) => q.id === this.item()?.id),
  );
  readonly answer = computed(() => this.session()?.answers[this.item()?.id ?? ''] ?? '');
  readonly rating = computed(() => this.session()?.ratings[this.item()?.id ?? ''] ?? 0);
  readonly remaining = computed(() =>
    Math.max(0, (this.session()?.config.minutes ?? 0) * 60 - this.elapsed()),
  );
  readonly attempts = computed(() =>
    this.study.progress().attempts.filter((a) => a.interviewId === this.session()?.id),
  );
  readonly reportQuestions = computed(() =>
    this.catalogue.questions.filter((q) => (this.session()?.questionIds ?? []).includes(q.id)),
  );
  readonly answered = computed(
    () => Object.values(this.session()?.answers ?? {}).filter((v) => v.trim()).length,
  );
  readonly passed = computed(() => this.attempts().reduce((n, a) => n + a.passed, 0));
  readonly testCount = computed(() => this.attempts().reduce((n, a) => n + a.total, 0));
  readonly ratings = computed(() => Object.values(this.session()?.ratings ?? {}));
  readonly average = computed(() =>
    this.ratings().length ? this.ratings().reduce((n, r) => n + r, 0) / this.ratings().length : 0,
  );
  readonly reinforce = computed(() => {
    const s = this.session();
    if (!s) return [];
    const weak = (s.questionIds ?? [])
      .filter((id) => !s.answers[id]?.trim() || (s.ratings[id] ?? 0) < 3)
      .map((id) => this.catalogue.questions.find((q) => q.id === id)?.category)
      .filter((c): c is Category => !!c);
    this.attempts()
      .filter((a) => !a.verified || a.passed < a.total)
      .forEach((a) => {
        const category = this.catalogue.challenge(a.challengeId)?.category;
        if (category) weak.push(category);
      });
    return [...new Set(weak)];
  });
  private timer: Subscription | undefined;
  private started = 0;
  private offset = 0;
  private readonly destroy = inject(DestroyRef);
  constructor() {
    this.destroy.onDestroy(() => this.pause());
  }
  text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
  choose(e: Event): void {
    const i = Number(this.text(e));
    this.preset.set(i);
    this.config.set({ ...PRESETS[i]!, categories: [...PRESETS[i]!.categories] });
  }
  patch(value: Partial<Omit<MockInterview, 'id'>>): void {
    this.config.update((c) => ({ ...c, ...value }));
  }
  number(e: Event, field: 'minutes' | 'questions' | 'challenges'): void {
    const value = Number(this.text(e));
    this.patch({
      [field]: Math.max(
        field === 'minutes' ? 15 : 0,
        Math.min(field === 'minutes' ? 120 : field === 'questions' ? 20 : 5, value || 0),
      ),
    });
  }
  difficulty(e: Event): void {
    this.patch({ difficulty: this.text(e) as Difficulty });
  }
  category(category: Category): void {
    const current = this.config().categories;
    this.patch({
      categories: current.includes(category)
        ? current.filter((c) => c !== category)
        : [...current, category],
    });
  }
  start(): void {
    const config = this.config();
    const questions = shuffled(this.eligibleQuestions()).slice(0, config.questions);
    const challenges = shuffled(this.eligibleChallenges()).slice(0, config.challenges);
    if (!questions.length && !challenges.length) {
      this.notice.set('No items match these filters. Choose another difficulty or add a category.');
      return;
    }
    const id = crypto.randomUUID();
    const session: MockInterviewResult = {
      id,
      config: { ...config, id, questions: questions.length, challenges: challenges.length },
      at: new Date().toISOString(),
      durationSeconds: 0,
      answers: {},
      ratings: {},
      questionIds: questions.map((q) => q.id),
      challengeIds: challenges.map((c) => c.id),
      skipped: [],
      completed: false,
      position: 0,
    };
    this.session.set(session);
    this.index.set(0);
    this.elapsed.set(0);
    this.study.saveInterview(session);
    this.resumeTimer();
  }
  private save(): void {
    const s = this.session();
    if (!s) return;
    const next = { ...s, durationSeconds: this.elapsed(), position: this.index() };
    this.session.set(next);
    this.study.saveInterview(next);
  }
  resumeTimer(): void {
    if (this.running() || this.session()?.completed) return;
    this.started = Date.now();
    this.offset = this.elapsed();
    this.running.set(true);
    this.timer = interval(1000)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        this.elapsed.set(
          Math.min(
            this.session()!.config.minutes * 60,
            this.offset + Math.floor((Date.now() - this.started) / 1000),
          ),
        );
        if (this.remaining() === 0) this.finish();
        else if (this.elapsed() % 10 === 0) this.save();
      });
  }
  pause(): void {
    if (this.running()) {
      this.elapsed.set(
        Math.min(
          this.session()!.config.minutes * 60,
          this.offset + Math.floor((Date.now() - this.started) / 1000),
        ),
      );
      this.timer?.unsubscribe();
      this.running.set(false);
      this.save();
    }
  }
  write(e: Event): void {
    const item = this.item();
    if (!item) return;
    this.session.update((s) =>
      s ? { ...s, answers: { ...s.answers, [item.id]: this.text(e) } } : s,
    );
    this.save();
  }
  rate(e: Event): void {
    const item = this.item();
    const rating = Number(this.text(e));
    if (!item || rating < 1 || rating > 5) return;
    this.session.update((s) => (s ? { ...s, ratings: { ...s.ratings, [item.id]: rating } } : s));
    this.save();
  }
  move(delta: number): void {
    this.index.update((i) => Math.max(0, Math.min(this.items().length - 1, i + delta)));
    this.save();
  }
  skip(): void {
    const id = this.item()?.id;
    if (id)
      this.session.update((s) => (s ? { ...s, skipped: [...new Set([...s.skipped, id])] } : s));
    this.move(1);
  }
  finish(): void {
    this.pause();
    this.session.update((s) =>
      s ? { ...s, completed: true, durationSeconds: this.elapsed() } : s,
    );
    this.save();
  }
  open(s: MockInterviewResult): void {
    this.pause();
    this.session.set(structuredClone(s));
    this.index.set(s.position ?? 0);
    this.elapsed.set(s.durationSeconds);
    this.running.set(false);
  }
  setup(): void {
    this.pause();
    this.session.set(null);
  }
}
