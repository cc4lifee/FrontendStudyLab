import { CodeBlock } from '../../shared/components/code-block/code-block';
import { Component, computed, inject, signal } from '@angular/core';
import { StudyState } from '../../core/services/study-state.service';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyNote } from '../../core/models/study.models';
import { downloadFile } from '../../core/utils/analytics';
import { markdownBlocks } from './markdown';
@Component({ selector: 'lab-notes', imports: [CodeBlock], templateUrl: './notes.html' })
export class Notes {
  readonly study = inject(StudyState);
  readonly catalogue = inject(Catalogue);
  readonly query = signal('');
  readonly id = signal('');
  readonly title = signal('');
  readonly body = signal('');
  readonly tags = signal('');
  readonly linked = signal('');
  readonly notice = signal('');
  readonly preview = signal(false);
  readonly filtered = computed(() =>
    this.study
      .progress()
      .notes.filter((n) =>
        (n.title + ' ' + n.body + ' ' + n.tags.join(' '))
          .toLowerCase()
          .includes(this.query().toLowerCase()),
      ),
  );
  readonly blocks = computed(() => markdownBlocks(this.body()));
  text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
  edit(n: StudyNote): void {
    this.id.set(n.id);
    this.title.set(n.title);
    this.body.set(n.body);
    this.tags.set(n.tags.join(', '));
    this.linked.set(n.linkedId ?? '');
    this.notice.set('');
  }
  clear(): void {
    this.id.set('');
    this.title.set('');
    this.body.set('');
    this.tags.set('');
    this.linked.set('');
    this.notice.set('');
  }
  save(): void {
    if (!this.title().trim() || !this.body().trim()) {
      this.notice.set('Add a title and some content.');
      return;
    }
    const id = this.id() || crypto.randomUUID();
    this.study.saveNote({
      id,
      title: this.title().trim(),
      body: this.body(),
      tags: this.tags()
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      linkedId: this.linked() || null,
      updatedAt: new Date().toISOString(),
    });
    this.id.set(id);
    this.notice.set('Note saved locally.');
  }
  remove(id: string): void {
    if (confirm('Delete this note?')) {
      this.study.deleteNote(id);
      if (this.id() === id) this.clear();
    }
  }
  export(): void {
    downloadFile(
      'study-notes.md',
      this.study
        .progress()
        .notes.map((n) => '# ' + n.title + '\n\n' + n.body + '\n\nTags: ' + n.tags.join(', '))
        .join('\n\n---\n\n'),
      'text/markdown',
    );
  }
}
