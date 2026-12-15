import { CodeBlock } from '../../shared/components/code-block/code-block';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudyState } from '../../core/services/study-state.service';
import { SettingsService } from '../../core/services/settings.service';
import { Catalogue } from '../../core/services/catalogue.service';
import { FocusService } from '../../core/services/focus.service';
import { Icon } from '../../shared/components/icon/icon';
import { dayKey, percent } from '../../core/utils/analytics';
@Component({
  selector: 'lab-dashboard',
  imports: [RouterLink, Icon, CodeBlock],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly journeyCode = `const journey = new SeniorFrontend();

// Small steps. Real progress.
await journey.learn();
await journey.practice();
await journey.reflect();

journey.showUpWithConfidence();`;
  readonly study = inject(StudyState);
  readonly settings = inject(SettingsService);
  readonly catalogue = inject(Catalogue);
  readonly focus = inject(FocusService);
  readonly executableCount = this.catalogue.challenges.filter((c) => c.mode === 'function').length;
  readonly guidedCount = computed(
    () =>
      this.catalogue.challenges.filter(
        (c) => c.mode === 'guided' && this.study.progress().guidedCompleted.includes(c.id),
      ).length,
  );
  readonly progress = computed(() =>
    percent(this.study.completedLessons().length, this.catalogue.lessons.length),
  );
  readonly pending = computed(() =>
    Math.max(
      0,
      this.catalogue.challenges.length -
        this.study.completedChallenges().length -
        this.study.progress().guidedCompleted.length,
    ),
  );
  readonly greeting = computed(() =>
    this.settings.settings().name
      ? 'Welcome back, ' + this.settings.settings().name
      : 'Your next chapter starts here.',
  );
  readonly daysUntil = computed(() => {
    const date = this.settings.settings().interviewDate;
    if (!date) return null;
    return Math.max(
      0,
      Math.ceil((new Date(date + 'T23:59:59Z').getTime() - Date.now()) / 86400000),
    );
  });
  readonly dayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
  readonly activity = computed(() =>
    Array.from({ length: 91 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - 90 + i);
      const key = dayKey(date);
      return { key, count: this.study.activity()[key] ?? 0 };
    }),
  );
  readonly nextLesson = computed(
    () =>
      this.catalogue.lessons.find((item) => !this.study.completedLessons().includes(item.id)) ??
      this.catalogue.lessons[0],
  );
  readonly daily = computed(() => {
    const list = this.catalogue.challenges.filter((item) => item.mode === 'function');
    return list.length ? list[Math.floor(Date.now() / 86400000) % list.length] : undefined;
  });
  readonly technology = computed(() =>
    ['javascript', 'typescript', 'angular', 'rxjs', 'html-css', 'testing'].map((category) => {
      const list = this.catalogue.lessons.filter((item) => item.category === category);
      return {
        category,
        total: list.length,
        done: list.filter((item) => this.study.completedLessons().includes(item.id)).length,
      };
    }),
  );
  readonly review = computed(() =>
    this.catalogue.lessons
      .filter((item) => this.study.lesson(item.id).status === 'Needs review')
      .slice(0, 3),
  );
  readonly difficulty = computed(() =>
    ['Easy', 'Medium', 'Hard'].map((difficulty) => ({
      difficulty,
      count: this.catalogue.challenges.filter((item) => item.difficulty === difficulty).length,
    })),
  );
  percent = percent;
}
