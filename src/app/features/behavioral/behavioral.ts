import { Component, inject, signal } from '@angular/core';
import { StudyState } from '../../core/services/study-state.service';
import { BehavioralStory } from '../../core/models/study.models';
import { BEHAVIORAL_QUESTIONS, STAR_TEMPLATES } from '../../data/interview-coach';
@Component({ selector: 'lab-behavioral', templateUrl: './behavioral.html' })
export class Behavioral {
  readonly study = inject(StudyState);
  readonly questions = BEHAVIORAL_QUESTIONS;
  readonly templates = STAR_TEMPLATES;
  readonly id = signal('');
  readonly title = signal('');
  readonly situation = signal('');
  readonly task = signal('');
  readonly action = signal('');
  readonly result = signal('');
  readonly reflection = signal('');
  readonly template = signal(0);
  readonly notice = signal('');
  text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
  clear(): void {
    this.id.set('');
    this.title.set('');
    this.situation.set('');
    this.task.set('');
    this.action.set('');
    this.result.set('');
    this.reflection.set('');
    this.notice.set('');
  }
  edit(s: BehavioralStory): void {
    this.id.set(s.id);
    this.title.set(s.title);
    this.situation.set(s.situation);
    this.task.set(s.task);
    this.action.set(s.action);
    this.result.set(s.result);
    this.reflection.set(s.reflection);
  }
  save(): void {
    if (
      !this.title().trim() ||
      ![this.situation(), this.task(), this.action(), this.result()].every((v) => v.trim())
    ) {
      this.notice.set('Complete a title and all four STAR fields with your real experience.');
      return;
    }
    const id = this.id() || crypto.randomUUID();
    this.study.saveStory({
      id,
      title: this.title(),
      situation: this.situation(),
      task: this.task(),
      action: this.action(),
      result: this.result(),
      reflection: this.reflection(),
      updatedAt: new Date().toISOString(),
    });
    this.id.set(id);
    this.notice.set('Story saved locally.');
  }
  remove(id: string): void {
    if (confirm('Delete this story?')) {
      this.study.deleteStory(id);
      if (this.id() === id) this.clear();
    }
  }
}
