import { Component, computed, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval, map } from 'rxjs';
import { ReviewSchedule } from '../../core/models/study.models';
import { RouterLink } from '@angular/router';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyState } from '../../core/services/study-state.service';
import { Icon } from '../../shared/components/icon/icon';
import { Rating, schedule } from './scheduler';
@Component({
  selector: 'lab-flashcards',
  imports: [RouterLink, Icon],
  templateUrl: './flashcards.html',
  styleUrl: './flashcards.scss',
})
export class Flashcards {
  readonly limit = input('20');
  readonly catalogue = inject(Catalogue);
  readonly study = inject(StudyState);
  readonly now = toSignal(interval(30_000).pipe(map(() => Date.now())), {
    initialValue: Date.now(),
  });
  readonly lastReview = signal<ReviewSchedule | null>(null);
  readonly category = signal('all');
  readonly flipped = signal(false);
  readonly done = signal(0);
  readonly categories = [...new Set(this.catalogue.flashcards.map((item) => item.category))];
  readonly goal = computed(() => Math.max(5, Math.min(50, Number(this.limit()) || 20)));
  readonly queue = computed(() =>
    this.catalogue.flashcards.filter(
      (card) =>
        (this.category() === 'all' || card.category === this.category()) &&
        (!this.study.progress().reviews[card.id] ||
          new Date(this.study.progress().reviews[card.id]!.due).getTime() <= this.now()),
    ),
  );
  readonly card = computed(() => (this.done() < this.goal() ? this.queue()[0] : undefined));
  readonly reviewed = computed(() => Object.keys(this.study.progress().reviews).length);
  readonly due = computed(
    () =>
      this.catalogue.flashcards.filter(
        (card) =>
          this.study.progress().reviews[card.id] &&
          new Date(this.study.progress().reviews[card.id]!.due).getTime() <= this.now(),
      ).length,
  );
  readonly history = computed(() =>
    Object.values(this.study.progress().reviews)
      .flatMap((review) =>
        review.history.map((item) => ({
          ...item,
          card:
            this.catalogue.flashcards.find((c) => c.id === review.cardId)?.front ?? review.cardId,
          due: review.due,
        })),
      )
      .sort((a, b) => b.at.localeCompare(a.at))
      .slice(0, 20),
  );
  readonly next = computed(
    () =>
      Object.values(this.study.progress().reviews)
        .map((item) => item.due)
        .sort()[0],
  );
  text(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }
  rate(rating: Rating): void {
    const card = this.card();
    if (!card) return;
    const review = schedule(card.id, this.study.progress().reviews[card.id], rating);
    this.lastReview.set(review);
    this.study.saveReview(review);
    this.done.update((value) => value + 1);
    this.flipped.set(false);
  }
}
