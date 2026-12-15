import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudyState } from '../../core/services/study-state.service';
import { Catalogue } from '../../core/services/catalogue.service';
@Component({ selector: 'lab-bookmarks', imports: [RouterLink], templateUrl: './bookmarks.html' })
export class Bookmarks {
  readonly study = inject(StudyState);
  readonly catalogue = inject(Catalogue);
  readonly kind = signal('all');
  readonly query = signal('');
  readonly items = computed(() =>
    this.study
      .progress()
      .bookmarks.map((b) => {
        const title =
          b.kind === 'lesson'
            ? this.catalogue.lesson(b.id)?.title
            : b.kind === 'challenge'
              ? this.catalogue.challenge(b.id)?.title
              : this.catalogue.questions.find((q) => q.id === b.id)?.question;
        return {
          ...b,
          title: title ?? b.id,
          path:
            b.kind === 'lesson'
              ? '/lessons/' + b.id
              : b.kind === 'challenge'
                ? '/challenges/' + b.id
                : '/questions',
          params: b.kind === 'question' ? { search: title ?? b.id } : {},
        };
      })
      .filter(
        (b) =>
          (this.kind() === 'all' || b.kind === this.kind()) &&
          b.title.toLowerCase().includes(this.query().toLowerCase()),
      ),
  );
  text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
}
