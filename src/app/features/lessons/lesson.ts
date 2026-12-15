import { CodeBlock } from '../../shared/components/code-block/code-block';
import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyState } from '../../core/services/study-state.service';
import { SettingsService } from '../../core/services/settings.service';
import { LearningStatus } from '../../core/models/study.models';
import { Icon } from '../../shared/components/icon/icon';
@Component({
  selector: 'lab-lesson',
  imports: [RouterLink, Icon, CodeBlock],
  templateUrl: './lesson.html',
  styleUrl: './lesson.scss',
})
export class LessonPage {
  readonly id = input.required<string>();
  readonly catalogue = inject(Catalogue);
  readonly study = inject(StudyState);
  readonly settings = inject(SettingsService);
  readonly lesson = computed(() => this.catalogue.lesson(this.id()));
  readonly progress = computed(
    () =>
      this.study.progress().lessons[this.id()] ?? {
        status: 'Not started',
        updatedAt: '',
        note: '',
      },
  );
  readonly bookmarked = computed(() =>
    this.study.progress().bookmarks.some((item) => item.id === this.id() && item.kind === 'lesson'),
  );
  readonly note = linkedSignal(() => this.progress().note);
  readonly answer = linkedSignal({ source: this.id, computation: () => -1 });
  readonly checked = signal(false);
  readonly showSenior = signal(false);
  readonly notice = signal('');
  readonly statuses: readonly LearningStatus[] = [
    'Not started',
    'In progress',
    'Needs review',
    'Completed',
    'Mastered',
  ];
  text(event: Event): string {
    return (event.target as HTMLTextAreaElement).value;
  }
  status(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as LearningStatus;
    if (this.statuses.includes(value)) this.study.setLessonStatus(this.id(), value);
  }
  complete(): void {
    this.study.setLessonStatus(this.id(), 'Completed');
    this.notice.set('Lesson completed. Your roadmap is updated.');
  }
  saveNote(): void {
    this.study.setLessonNote(this.id(), this.note());
    this.notice.set('Personal note saved.');
  }
  quiz(): void {
    const question = this.lesson()?.quiz[0];
    if (!question || this.answer() < 0) return;
    this.checked.set(true);
    this.study.setLessonStatus(
      this.id(),
      this.progress().status === 'Not started'
        ? 'In progress'
        : (this.progress().status as LearningStatus),
      this.answer() === question.answer ? 100 : 0,
    );
  }
}
