import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyState } from '../../core/services/study-state.service';
import { Icon } from '../../shared/components/icon/icon';
@Component({
  selector: 'lab-challenges',
  imports: [RouterLink, Icon],
  templateUrl: './challenges.html',
})
export class Challenges {
  readonly catalogue = inject(Catalogue);
  readonly study = inject(StudyState);
  readonly query = signal('');
  readonly difficulty = signal('all');
  readonly category = signal('all');
  readonly status = signal('all');
  readonly onlySaved = signal(false);
  readonly categories = [...new Set(this.catalogue.challenges.map((item) => item.category))];
  readonly challenges = computed(() =>
    this.catalogue.challenges
      .map((item) => ({
        ...item,
        complete: this.study.completedChallenges().includes(item.id),
        guidedComplete: this.study.progress().guidedCompleted.includes(item.id),
        saved: this.study.progress().bookmarks.some((bookmark) => bookmark.id === item.id),
        attempts: this.study
          .progress()
          .attempts.filter((attempt) => attempt.challengeId === item.id).length,
      }))
      .filter(
        (item) =>
          (this.difficulty() === 'all' || item.difficulty === this.difficulty()) &&
          (this.category() === 'all' || item.category === this.category()) &&
          (this.status() === 'all' ||
            (this.status() === 'complete'
              ? item.complete || item.guidedComplete
              : !item.complete && !item.guidedComplete)) &&
          (!this.onlySaved() || item.saved) &&
          (item.title + ' ' + item.description).toLowerCase().includes(this.query().toLowerCase()),
      ),
  );
  text(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
}
