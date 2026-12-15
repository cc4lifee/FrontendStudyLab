import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyState } from '../../core/services/study-state.service';
import { percent } from '../../core/utils/analytics';
import { Icon } from '../../shared/components/icon/icon';
@Component({ selector: 'lab-roadmap', imports: [RouterLink, Icon], templateUrl: './roadmap.html' })
export class Roadmap {
  readonly catalogue = inject(Catalogue);
  readonly study = inject(StudyState);
  readonly expanded = signal('');
  readonly modules = computed(() => {
    const progress = this.study.progress();
    return this.catalogue.modules.map((module, index) => {
      const lessons = this.catalogue.lessons.filter((item) => module.lessonIds.includes(item.id));
      const done = lessons.filter((item) =>
        ['Completed', 'Mastered'].includes(progress.lessons[item.id]?.status ?? ''),
      ).length;
      const mastered =
        lessons.length > 0 &&
        lessons.every((item) => progress.lessons[item.id]?.status === 'Mastered');
      const review = lessons.some((item) => progress.lessons[item.id]?.status === 'Needs review');
      const started = lessons.some(
        (item) => progress.lessons[item.id] && progress.lessons[item.id]?.status !== 'Not started',
      );
      return {
        ...module,
        index,
        lessons: lessons.map((lesson) => ({
          ...lesson,
          status: progress.lessons[lesson.id]?.status ?? 'Not started',
        })),
        done,
        percent: percent(done, lessons.length),
        minutes: lessons.reduce((sum, item) => sum + item.minutes, 0),
        status: mastered
          ? 'Mastered'
          : review
            ? 'Needs review'
            : done === lessons.length && done > 0
              ? 'Completed'
              : started
                ? 'In progress'
                : 'Not started',
      };
    });
  });
  toggle(id: string): void {
    this.expanded.update((value) => (value === id ? '' : id));
  }
}
