import { CodeBlock } from '../../shared/components/code-block/code-block';
import {
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
  untracked,
} from '@angular/core';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyState } from '../../core/services/study-state.service';
import { RunnerService } from '../../core/services/runner.service';
import { SettingsService } from '../../core/services/settings.service';
import { CodeEditor } from '../../shared/components/code-editor/code-editor';
import { isChallengeLanguage, isStarterDraft } from '../../core/utils/challenge-code';
import { ExecutionResult } from '../../core/models/study.models';
@Component({
  selector: 'lab-interview-code',
  imports: [CodeEditor, CodeBlock],
  templateUrl: './interview-code.html',
})
export class InterviewCode {
  readonly id = input.required<string>();
  readonly interviewId = input.required<string>();
  readonly autocomplete = input(false);
  readonly hideHints = input(true);
  readonly englishOnly = input(true);
  readonly catalogue = inject(Catalogue);
  readonly study = inject(StudyState);
  readonly settings = inject(SettingsService);
  readonly runner = inject(RunnerService);
  readonly challenge = computed(() => this.catalogue.challenge(this.id())!);
  readonly key = computed(() => this.interviewId() + ':' + this.id());
  readonly language = linkedSignal({
    source: this.key,
    computation: (key) =>
      untracked(() => {
        const draft = this.study.progress().drafts[key];
        const savedLanguage = this.study.progress().drafts[key + ':language'];
        if (isChallengeLanguage(savedLanguage)) return savedLanguage;
        return draft !== undefined && !isStarterDraft(this.challenge(), draft)
          ? (this.challenge().legacyLanguage ?? this.challenge().language)
          : this.challenge().language;
      }),
  });
  readonly code = linkedSignal({
    source: this.key,
    computation: (key) =>
      untracked(() => {
        const draft = this.study.progress().drafts[key];
        return draft !== undefined && !isStarterDraft(this.challenge(), draft)
          ? draft
          : this.challenge().starter;
      }),
  });
  readonly busy = signal(false);
  readonly result = signal<ExecutionResult | null>(null);
  readonly hint = signal(false);
  private destroyed = false;
  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.runner.cancel();
    });
  }
  edit(value: string): void {
    this.code.set(value);
    this.study.saveDraft(this.key() + ':language', this.language());
    this.study.saveDraft(this.key(), value);
  }
  async run(): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    const challenge = this.challenge();
    const code = this.code();
    const id = this.interviewId();
    this.study.saveDraft(this.key() + ':language', this.language());
    this.study.saveDraft(this.key(), code);
    try {
      const result = await this.runner.run(code, this.language(), [...challenge.tests]);
      if (this.destroyed) return;
      this.result.set(result);
      this.study.addAttempt({
        id: crypto.randomUUID(),
        challengeId: challenge.id,
        interviewId: id,
        code,
        language: this.language(),
        at: new Date().toISOString(),
        durationMs: result.durationMs,
        passed: result.results.filter((r) => r.passed).length,
        total: challenge.tests.length,
        submitted: true,
        verified: result.status === 'completed',
        result,
      });
    } finally {
      this.busy.set(false);
    }
  }
  pretty(value: unknown): string {
    return JSON.stringify(value, null, 2) ?? 'undefined';
  }
}
