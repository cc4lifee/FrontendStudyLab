import { Component, DestroyRef, computed, effect, inject, input, signal } from '@angular/core';
import { MonacoLoader } from '../code-editor/code-editor';
import type * as Monaco from 'monaco-editor';
import { normalizeCodeLanguage } from '../../../core/utils/code-language';
interface Segment {
  text: string;
  kind: string;
}
interface CodeLine {
  number: number;
  segments: Segment[];
}
function linesFor(code: string, tokens?: ReturnType<typeof Monaco.editor.tokenize>): CodeLine[] {
  return code
    .trimEnd()
    .split('\n')
    .map((line, index) => ({
      number: index + 1,
      segments: tokens?.[index]?.length
        ? tokens[index]!.map((token, i) => ({
            text: line.slice(token.offset, tokens[index]![i + 1]?.offset ?? line.length),
            kind: token.type.split('.')[0] || 'plain',
          }))
        : [{ text: line, kind: 'plain' }],
    }));
}
@Component({
  selector: 'lab-code-block',
  templateUrl: './code-block.html',
  styleUrl: './code-block.scss',
})
export class CodeBlock {
  readonly code = input.required<string>();
  readonly language = input('typescript');
  readonly label = input('Code example');
  readonly activeLine = input<number | null>(null);
  readonly syntaxLanguage = computed(() => normalizeCodeLanguage(this.language()));
  private readonly source = computed(() => this.code().replace(/\r\n?/g, '\n'));
  private readonly highlighted = signal<{
    code: string;
    language: string;
    lines: CodeLine[];
  } | null>(null);
  readonly lines = computed(() => {
    const highlighted = this.highlighted();
    return highlighted?.code === this.source() && highlighted.language === this.syntaxLanguage()
      ? highlighted.lines
      : linesFor(this.source());
  });
  readonly notice = signal('');
  private readonly loader = inject(MonacoLoader);
  private generation = 0;
  private destroyed = false;
  constructor() {
    effect(() => {
      const code = this.source();
      const language = this.syntaxLanguage();
      this.notice.set('');
      if (language === 'plaintext') {
        this.generation++;
        this.highlighted.set(null);
      } else {
        void this.highlight(code, language);
      }
    });
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.generation++;
    });
  }
  private async highlight(code: string, language: string): Promise<void> {
    const generation = ++this.generation;
    try {
      const sdk = await this.loader.load();
      await sdk.editor.colorize(code, language, { tabSize: 2 });
      if (!this.destroyed && generation === this.generation)
        this.highlighted.set({
          code,
          language,
          lines: linesFor(code, sdk.editor.tokenize(code, language)),
        });
    } catch {
      /* Plain text stays readable if editor assets are unavailable. */
    }
  }
  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.code());
      this.notice.set('Copied');
    } catch {
      this.notice.set('Select the code to copy');
    }
  }
}
