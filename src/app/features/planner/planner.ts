import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsService } from '../../core/services/settings.service';
import { StudyState } from '../../core/services/study-state.service';
import { Catalogue } from '../../core/services/catalogue.service';
import { FocusService } from '../../core/services/focus.service';
export function studyDays(date: string, now = new Date()): number | null {
  if (!date) return null;
  return Math.max(
    0,
    Math.ceil((new Date(date + 'T23:59:59Z').getTime() - now.getTime()) / 86400000),
  );
}
@Component({ selector: 'lab-planner', imports: [RouterLink], templateUrl: './planner.html' })
export class Planner {
  readonly settings = inject(SettingsService);
  readonly study = inject(StudyState);
  readonly catalogue = inject(Catalogue);
  readonly focus = inject(FocusService);
  readonly minutes = signal(30);
  readonly durations = [10, 15, 30, 60, 90];
  readonly days = computed(() => studyDays(this.settings.settings().interviewDate));
  readonly priorities = computed(() =>
    this.catalogue.challenges
      .filter((c) => c.mode === 'function' && !this.study.completedChallenges().includes(c.id))
      .map((c) => {
        const attempts = this.study
          .progress()
          .attempts.filter((a) => a.challengeId === c.id && a.submitted);
        const failed = attempts.filter((a) => !a.verified || a.passed < a.total).length;
        return {
          ...c,
          weight: failed * 10 + (c.difficulty === 'Easy' ? 3 : c.difficulty === 'Medium' ? 2 : 1),
          reason: failed ? 'Unresolved submitted failures' : 'Not completed',
        };
      })
      .sort((a, b) => b.weight - a.weight || a.minutes - b.minutes),
  );
  readonly nextChallenge = computed(
    () => this.priorities().find((c) => c.minutes <= this.minutes()) ?? this.priorities()[0],
  );
  readonly nextLesson = computed(
    () =>
      this.catalogue.lessons.find((l) => this.study.lesson(l.id).status === 'Needs review') ??
      this.catalogue.lessons.find((l) => !this.study.completedLessons().includes(l.id)),
  );
  readonly calendar = computed(() => {
    const length = Math.min(28, Math.max(7, this.days() ?? 14));
    const options = this.priorities();
    return Array.from({ length }, (_, i) => {
      const date = new Date();
      date.setUTCDate(date.getUTCDate() + i);
      return {
        date: date.toISOString().slice(0, 10),
        challenge: options.length ? options[i % options.length] : undefined,
        minutes: this.settings.settings().dailyMinutes,
        focus:
          i % 3 === 0
            ? 'Coding + five flashcards'
            : i % 3 === 1
              ? 'Lesson + three questions'
              : 'English explanation + code review',
      };
    });
  });
  text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
  date(e: Event): void {
    this.settings.update({ interviewDate: this.text(e) });
  }
  availability(e: Event): void {
    this.settings.update({ dailyMinutes: Number(this.text(e)) });
  }
  start(): void {
    if (!this.focus.running()) this.focus.start();
  }
}
