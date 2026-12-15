import {
  Component,
  DestroyRef,
  computed,
  inject,
  linkedSignal,
  signal,
  untracked,
} from '@angular/core';
import { ENGLISH_PHRASES } from '../../data/interview-coach';
import { StudyState } from '../../core/services/study-state.service';
@Component({ selector: 'lab-english-coach', templateUrl: './english-coach.html' })
export class EnglishCoach {
  readonly phrases = ENGLISH_PHRASES;
  readonly selected = signal(0);
  readonly phrase = computed(() => this.phrases[this.selected()]!);
  readonly study = inject(StudyState);
  readonly available = typeof window !== 'undefined' && 'speechSynthesis' in window;
  readonly notice = signal('');
  readonly translation = signal(true);
  readonly response = linkedSignal({
    source: this.selected,
    computation: (id) => untracked(() => this.study.progress().drafts['english:' + id] ?? ''),
  });
  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.available) speechSynthesis.cancel();
    });
  }
  text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
  speak(text: string): void {
    if (!this.available) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    utterance.onerror = () =>
      this.notice.set('Speech could not play. Check the browser’s installed voices.');
    speechSynthesis.speak(utterance);
  }
  save(): void {
    this.study.saveDraft('english:' + this.selected(), this.response());
    this.notice.set(
      'Written response saved. Review it using the checklist; no AI evaluation is performed.',
    );
  }
}
