import {
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CdkDrag, CdkDragMove } from '@angular/cdk/drag-drop';
import { Subject, debounceTime, groupBy, mergeMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyState } from '../../core/services/study-state.service';
import { SettingsService } from '../../core/services/settings.service';
import { RunnerService } from '../../core/services/runner.service';
import {
  ChallengeAttempt,
  ChallengeTestCase,
  ExecutionResult,
} from '../../core/models/study.models';
import { CodeEditor } from '../../shared/components/code-editor/code-editor';
import { CodeBlock } from '../../shared/components/code-block/code-block';
import {
  ChallengeLanguage,
  challengeDraft,
  legacyDraftLanguage,
  preferredChallengeLanguage,
  solutionCode,
  starterCode,
} from '../../core/utils/challenge-code';
import { Icon } from '../../shared/components/icon/icon';

type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

function formatExampleValue(value: JsonValue, indent = ''): string {
  const childIndent = indent + '  ';

  if (Array.isArray(value)) {
    const items = value.map((item) => formatExampleValue(item, childIndent));
    if (items.some((item) => item.includes('\n'))) {
      return `[\n${childIndent}${items.join(`,\n${childIndent}`)}\n${indent}]`;
    }
    return `[${items.join(', ')}]`;
  }

  if (value !== null && typeof value === 'object') {
    const properties = Object.entries(value).map(
      ([key, item]) => `${JSON.stringify(key)}: ${formatExampleValue(item, childIndent)}`,
    );
    return properties.length
      ? `{\n${childIndent}${properties.join(`,\n${childIndent}`)}\n${indent}}`
      : '{}';
  }

  return JSON.stringify(value);
}

@Component({
  selector: 'lab-playground',
  imports: [RouterLink, CodeEditor, CodeBlock, Icon, CdkDrag],
  templateUrl: './playground.html',
  styleUrl: './playground.scss',
})
export class Playground {
  readonly id = input.required<string>();
  readonly catalogue = inject(Catalogue);
  readonly study = inject(StudyState);
  readonly preferences = inject(SettingsService);
  private readonly runner = inject(RunnerService);
  private destroyed = false;
  private readonly pendingDrafts = new Map<string, string>();
  private readonly changes = new Subject<{ key: string; value: string }>();
  readonly challenge = computed(() => this.catalogue.challenge(this.id()));
  readonly fileNames = computed(() => Object.keys(this.challenge()?.files ?? {}));
  readonly file = linkedSignal({
    source: this.id,
    computation: () => this.fileNames()[0] ?? 'solution',
  });
  readonly legacyLanguage = linkedSignal({
    source: this.id,
    computation: () =>
      untracked(() => {
        const challenge = this.challenge();
        const drafts = this.study.progress().drafts;
        return challenge
          ? legacyDraftLanguage(
              challenge,
              drafts[this.id() + ':language'],
              drafts[this.id() + ':legacy-language'],
            )
          : 'typescript';
      }),
  });
  readonly language = linkedSignal({
    source: this.id,
    computation: () =>
      untracked(() => {
        const challenge = this.challenge();
        return challenge
          ? preferredChallengeLanguage(challenge, this.study.progress().drafts)
          : 'typescript';
      }),
  });
  readonly key = computed(() =>
    this.challenge()?.mode === 'guided'
      ? this.id() + '::' + this.file()
      : this.id() + '::' + this.language(),
  );
  readonly code = linkedSignal({
    source: this.key,
    computation: (key) =>
      untracked(() => {
        const challenge = this.challenge();
        if (!challenge) return '';
        return challenge.mode === 'guided'
          ? (this.study.progress().drafts[key] ?? challenge.files?.[this.file()] ?? '')
          : challengeDraft(
              challenge,
              this.language(),
              this.study.progress().drafts,
              this.legacyLanguage(),
            );
      }),
  });
  readonly editorLanguage = computed(() =>
    this.challenge()?.mode === 'guided'
      ? this.file().endsWith('.html')
        ? 'html'
        : this.file().endsWith('.md')
          ? 'markdown'
          : 'typescript'
      : this.language(),
  );
  readonly editor = viewChild(CodeEditor);
  readonly busy = signal(false);
  readonly draftsPending = signal(false);
  readonly result = signal<ExecutionResult | null>(null);
  readonly tab = signal<'tests' | 'console' | 'history'>('tests');
  readonly hintLevel = signal(0);
  readonly revealed = signal(false);
  readonly solutionTab = signal<'optimized' | 'basic'>('optimized');
  readonly confirmReveal = signal(false);
  readonly custom = signal('');
  readonly notice = signal('');
  readonly full = signal(false);
  readonly split = signal(42);
  readonly guidedChecks = signal<ReadonlySet<number>>(new Set());
  readonly visibleTests = computed(
    () => this.challenge()?.tests.filter((test) => !test.hidden) ?? [],
  );
  readonly hasDistinctSolutions = computed(() => {
    const challenge = this.challenge();
    if (!challenge) return false;

    const { basic, optimized } = challenge;
    const basicFiles = Object.entries(basic.files ?? {});
    const optimizedFiles = optimized.files ?? {};
    const optimizedFileCount = Object.keys(optimizedFiles).length;
    if (basicFiles.length || optimizedFileCount) {
      return (
        basicFiles.length !== optimizedFileCount ||
        basicFiles.some(([name, code]) => optimizedFiles[name] !== code)
      );
    }

    const language = this.language();
    return solutionCode(basic, language) !== solutionCode(optimized, language);
  });
  readonly solution = computed(() => {
    const challenge = this.challenge();
    return this.hasDistinctSolutions() && this.solutionTab() === 'basic'
      ? challenge?.basic
      : challenge?.optimized;
  });
  readonly solutionCode = computed(() => {
    const selected = this.solution();
    return selected ? solutionCode(selected, this.language()) : '';
  });
  readonly solutionFiles = computed(() =>
    Object.entries(this.solution()?.files ?? {}).map(([name, code]) => ({
      name,
      code,
      language: name.endsWith('.html') ? 'html' : name.endsWith('.md') ? 'markdown' : 'typescript',
    })),
  );
  readonly solutionSteps = computed(() =>
    this.preferences.settings().spanish
      ? (this.solution()?.stepsEs ?? this.solution()?.steps)
      : this.solution()?.steps,
  );
  readonly variants = computed(
    () =>
      this.challenge()?.variants?.map((variant) => ({
        ...variant,
        displayCode: solutionCode(variant, this.language()),
      })) ?? [],
  );
  readonly testAdapterNote = computed(() => {
    const kind = this.challenge()?.tests[0]?.kind;
    const spanish = this.preferences.settings().spanish;
    if (['map', 'filter', 'reduce', 'memoize', 'curry'].includes(kind ?? ''))
      return spanish
        ? 'Los descriptores JSON de las pruebas configuran callbacks y llamadas. El ejecutor proporciona las funciones reales que requiere esta firma.'
        : 'JSON test descriptors configure callbacks and calls. The runner supplies the real functions required by this signature.';
    if (['promise-all', 'promise-settled'].includes(kind ?? ''))
      return spanish
        ? 'Cada descriptor JSON representa una promesa, su valor, demora o rechazo. Las pruebas pasan promesas reales a solve.'
        : 'Each JSON descriptor specifies a promise value, delay or rejection. Tests pass real promises to solve.';
    if (['scheduler', 'concurrency', 'retry'].includes(kind ?? ''))
      return spanish
        ? 'Los descriptores JSON configuran tareas o respuestas de API. Las pruebas proporcionan funciones asíncronas reales a solve.'
        : 'JSON descriptors configure tasks or API responses. Tests supply real asynchronous functions to solve.';
    if (['debounce', 'throttle'].includes(kind ?? ''))
      return spanish
        ? 'Las pruebas proporcionan un callback real y aplican las llamadas descritas con un reloj determinista.'
        : 'Tests supply a real callback and apply the described calls with a deterministic clock.';
    return '';
  });
  readonly attempts = computed(() =>
    [...this.study.progress().attempts].filter((item) => item.challengeId === this.id()).reverse(),
  );
  readonly passed = computed(
    () => this.result()?.results.filter((item) => item.passed).length ?? 0,
  );
  readonly extras = computed(
    () => this.challenge()?.tests.filter((test) => test.hidden).length ?? 0,
  );
  constructor() {
    this.changes
      .pipe(
        groupBy((change) => change.key),
        mergeMap((group) => group.pipe(debounceTime(400))),
        takeUntilDestroyed(),
      )
      .subscribe((change) => {
        this.study.saveDraft(change.key, change.value);
        this.pendingDrafts.delete(change.key);
        this.draftsPending.set(this.pendingDrafts.size > 0);
      });
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      for (const [key, code] of this.pendingDrafts) this.study.saveDraft(key, code);
      this.runner.cancel();
    });
  }
  text(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
  changeCode(code: string): void {
    this.code.set(code);
    this.pendingDrafts.set(this.key(), code);
    this.draftsPending.set(true);
    this.changes.next({ key: this.key(), value: code });
  }
  selectFile(event: Event): void {
    this.study.saveDraft(this.key(), this.code());
    this.file.set(this.text(event));
  }
  setLanguage(event: Event): void {
    const value = this.text(event);
    if (value === 'javascript' || value === 'typescript') this.useLanguage(value);
  }
  useLanguage(value: ChallengeLanguage): void {
    if (value === this.language()) return;
    this.study.saveDraft(this.key(), this.code());
    if (
      this.study.progress().drafts[this.id()] !== undefined &&
      !this.study.progress().drafts[this.id() + ':legacy-language']
    )
      this.study.saveDraft(this.id() + ':legacy-language', this.legacyLanguage());
    this.language.set(value);
    this.study.saveDraft(this.id() + ':language', value);
  }
  json(value: unknown): string {
    return JSON.stringify(value, null, 2) ?? 'undefined';
  }
  exampleJson(value: unknown): string {
    const json = JSON.stringify(value);
    return json === undefined ? 'undefined' : formatExampleValue(JSON.parse(json) as JsonValue);
  }
  pretty(value: unknown): string {
    return value === undefined
      ? 'undefined'
      : typeof value === 'string'
        ? value
        : JSON.stringify(value, null, 2);
  }
  async run(submitted = false): Promise<void> {
    const challenge = this.challenge();
    if (!challenge || challenge.mode !== 'function' || this.busy()) return;
    let custom: ChallengeTestCase[] = [];
    try {
      if (this.custom().trim()) {
        const value: unknown = JSON.parse(this.custom());
        if (!Array.isArray(value) || value.length > 20)
          throw new Error('Use an array with at most 20 custom cases.');
        custom = value.map((item: unknown, i) => {
          const row = item as Record<string, unknown>;
          if (!row || !Array.isArray(row['args']) || !Object.hasOwn(row, 'expected'))
            throw new Error('Each custom case needs args and expected.');
          return {
            id: 'custom-' + i,
            label: 'Custom case ' + (i + 1),
            args: row['args'],
            expected: row['expected'],
            hidden: false,
            kind: challenge.tests[0]?.kind ?? 'value',
          };
        });
      }
    } catch (error) {
      this.notice.set(error instanceof Error ? error.message : 'Invalid custom cases.');
      return;
    }
    const tests = challenge.tests.filter((test) => submitted || !test.hidden);
    this.busy.set(true);
    this.notice.set('');
    this.tab.set('tests');
    this.study.saveDraft(this.key(), this.code());
    const code = this.code();
    const language = this.language();
    try {
      const result = await this.runner.run(code, language, [...tests, ...custom]);
      if (this.destroyed) return;
      this.result.set(result);
      const builtIn = result.results.filter((item) => tests.some((test) => test.id === item.id));
      this.study.addAttempt({
        id: crypto.randomUUID(),
        challengeId: challenge.id,
        code,
        language,
        at: new Date().toISOString(),
        durationMs: result.durationMs,
        passed: builtIn.filter((item) => item.passed).length,
        total: tests.length,
        submitted,
        verified: result.status === 'completed',
        result,
      });
      if (
        submitted &&
        result.status === 'completed' &&
        builtIn.length === challenge.tests.length &&
        builtIn.every((item) => item.passed)
      )
        this.notice.set('Verified submission. Your progress is updated.');
    } finally {
      this.busy.set(false);
    }
  }
  cancel(): void {
    this.runner.cancel();
  }
  reset(): void {
    if (confirm('Reset this file to its starter code?')) {
      const challenge = this.challenge();
      if (challenge)
        this.changeCode(
          challenge.mode === 'guided'
            ? (challenge.files?.[this.file()] ?? '')
            : starterCode(challenge, this.language()),
        );
      this.result.set(null);
    }
  }
  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.code());
      this.notice.set('Code copied.');
    } catch {
      this.notice.set('Clipboard is unavailable. Select and copy the code in the editor.');
    }
  }
  resize(event: CdkDragMove): void {
    const bounds = document.querySelector('.playground-panels')?.getBoundingClientRect();
    if (bounds)
      this.split.set(
        Math.max(25, Math.min(65, ((event.pointerPosition.x - bounds.left) / bounds.width) * 100)),
      );
  }
  resizeKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      this.split.update((value) =>
        Math.max(25, Math.min(65, value + (event.key === 'ArrowRight' ? 3 : -3))),
      );
    }
  }
  check(index: number, event: Event): void {
    const next = new Set(this.guidedChecks());
    (event.target as HTMLInputElement).checked ? next.add(index) : next.delete(index);
    this.guidedChecks.set(next);
  }
  saveGuided(): void {
    const challenge = this.challenge();
    if (!challenge || this.guidedChecks().size !== challenge.rubric?.length) return;
    this.study.saveDraft(this.key(), this.code());
    this.study.markGuided(challenge.id);
    const files = Object.fromEntries(
      this.fileNames().map((name) => [
        name,
        name === this.file()
          ? this.code()
          : (this.study.progress().drafts[challenge.id + '::' + name] ??
            challenge.files?.[name] ??
            ''),
      ]),
    );
    const result: ExecutionResult = {
      status: 'manual-review',
      results: [],
      logs: [],
      durationMs: 0,
      diagnostics: [],
    };
    this.study.addAttempt({
      id: crypto.randomUUID(),
      challengeId: challenge.id,
      code: this.code(),
      language: 'typescript',
      at: new Date().toISOString(),
      durationMs: 0,
      passed: 0,
      total: 0,
      submitted: true,
      verified: false,
      result,
      files,
      guidedChecklist: [...(challenge.rubric ?? [])],
    });
    this.notice.set(
      'Guided self-assessment saved. No Angular compilation or automated test result is claimed.',
    );
  }
  restore(attempt: ChallengeAttempt): void {
    if (attempt.files) {
      for (const [name, code] of Object.entries(attempt.files))
        this.study.saveDraft(this.id() + '::' + name, code);
      this.changeCode(attempt.files[this.file()] ?? attempt.code);
    } else {
      this.useLanguage(attempt.language);
      this.changeCode(attempt.code);
    }
    this.notice.set('Attempt restored as a new editable draft.');
  }
}
