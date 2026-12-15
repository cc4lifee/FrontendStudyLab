import { CodeBlock } from '../../shared/components/code-block/code-block';
import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyState } from '../../core/services/study-state.service';
import { Icon } from '../../shared/components/icon/icon';
@Component({
  selector: 'lab-questions',
  imports: [Icon, CodeBlock],
  templateUrl: './questions.html',
})
export class QuestionBank {
  readonly catalogue = inject(Catalogue);
  readonly study = inject(StudyState);
  readonly search = input('');
  readonly categoryFilter = input('', { alias: 'category' });
  readonly count = input('20');
  readonly query = linkedSignal(() => this.search());
  readonly category = linkedSignal(() => this.categoryFilter() || 'all');
  readonly difficulty = signal('all');
  readonly priority = signal('all');
  readonly onlySaved = signal(false);
  readonly status = signal('all');
  readonly expanded = signal('');
  readonly limit = linkedSignal(() => Math.max(1, Math.min(196, Number(this.count()) || 20)));
  readonly categories = [...new Set(this.catalogue.questions.map((item) => item.category))];
  readonly filtered = computed(() => {
    const state = this.study.progress();
    return this.catalogue.questions
      .filter(
        (item) =>
          (this.category() === 'all' || item.category === this.category()) &&
          (this.difficulty() === 'all' || item.difficulty === this.difficulty()) &&
          (this.priority() === 'all' || item.priority === this.priority()) &&
          (!this.onlySaved() || state.bookmarks.some((bookmark) => bookmark.id === item.id)) &&
          (this.status() === 'all' ||
            (state.questionProgress[item.id]?.status ?? 'Unseen') === this.status()) &&
          (item.question + ' ' + item.explanation)
            .toLowerCase()
            .includes(this.query().toLowerCase()),
      )
      .map((item) => ({
        ...item,
        status: state.questionProgress[item.id]?.status ?? 'Unseen',
        bookmarked: state.bookmarks.some((bookmark) => bookmark.id === item.id),
      }));
  });
  readonly visible = computed(() => this.filtered().slice(0, this.limit()));
  text(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
  toggle(id: string): void {
    this.expanded.update((value) => (value === id ? '' : id));
  }
}
