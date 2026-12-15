import {
  Component,
  DestroyRef,
  ElementRef,
  Injectable,
  afterNextRender,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import type * as Monaco from 'monaco-editor';
type SDK = typeof Monaco;
interface Loader {
  config: (configuration: unknown) => void;
  (modules: string[], success: () => void, error: (error: unknown) => void): void;
}
declare global {
  interface Window {
    monaco?: SDK;
    require?: Loader;
    MonacoEnvironment?: { baseUrl: string };
  }
}
@Injectable({ providedIn: 'root' })
export class MonacoLoader {
  private pending: Promise<SDK> | undefined;
  load(): Promise<SDK> {
    return (this.pending ??= new Promise((resolve, reject) => {
      const base = new URL('monaco/', document.baseURI).href;
      window.MonacoEnvironment = { baseUrl: base };
      const ready = (): void => {
        if (!window.require) {
          reject(new Error('Monaco loader is unavailable.'));
          return;
        }
        window.require.config({ paths: { vs: base + 'vs' } });
        window.require(
          ['vs/editor/editor.main'],
          () =>
            window.monaco
              ? resolve(window.monaco)
              : reject(new Error('Editor did not initialize.')),
          reject,
        );
      };
      if (window.monaco) {
        resolve(window.monaco);
        return;
      }
      if (window.require) {
        ready();
        return;
      }
      const script = document.createElement('script');
      script.src = base + 'vs/loader.js';
      script.onload = ready;
      script.onerror = () =>
        reject(
          new Error(
            'Editor assets could not load. Refresh the page or use the plain-text fallback.',
          ),
        );
      document.head.appendChild(script);
    }));
  }
}
@Component({
  selector: 'lab-code-editor',
  templateUrl: './code-editor.html',
  styleUrl: './code-editor.scss',
})
export class CodeEditor {
  readonly code = model('');
  readonly language = input<'javascript' | 'typescript' | 'html' | 'markdown'>('javascript');
  readonly fontSize = input(15);
  readonly autocomplete = input(false);
  readonly theme = input<'dark' | 'light'>('dark');
  readonly runRequested = output<void>();
  readonly host = viewChild.required<ElementRef<HTMLDivElement>>('host');
  readonly loading = signal(true);
  readonly error = signal('');
  private readonly loader = inject(MonacoLoader);
  private editor: Monaco.editor.IStandaloneCodeEditor | undefined;
  private sdk: SDK | undefined;
  private observer: ResizeObserver | undefined;
  private destroyed = false;
  constructor() {
    effect(() => {
      const code = this.code();
      if (this.editor && this.editor.getValue() !== code) this.editor.setValue(code);
    });
    effect(() => {
      const language = this.language();
      const font = this.fontSize();
      const autocomplete = this.autocomplete();
      const theme = this.theme();
      if (this.editor) {
        const model = this.editor.getModel();
        if (model) this.sdk?.editor.setModelLanguage(model, language);
        this.sdk?.editor.setTheme(theme === 'dark' ? 'vs-dark' : 'vs');
        this.editor.updateOptions({
          fontSize: font,
          quickSuggestions: autocomplete,
          suggestOnTriggerCharacters: autocomplete,
          wordBasedSuggestions: autocomplete ? 'currentDocument' : 'off',
        });
      }
    });
    afterNextRender(() => {
      void this.initialize();
    });
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.observer?.disconnect();
      const model = this.editor?.getModel();
      this.editor?.dispose();
      model?.dispose();
    });
  }
  private async initialize(): Promise<void> {
    try {
      this.sdk = await this.loader.load();
      if (this.destroyed) return;
      this.editor = this.sdk.editor.create(this.host().nativeElement, {
        value: this.code(),
        language: this.language(),
        theme: this.theme() === 'dark' ? 'vs-dark' : 'vs',
        fontSize: this.fontSize(),
        fontFamily: 'Cascadia Code, Consolas, monospace',
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: false,
        tabSize: 2,
        wordWrap: 'on',
        wrappingIndent: 'same',
        padding: { top: 18, bottom: 18 },
        quickSuggestions: this.autocomplete(),
        suggestOnTriggerCharacters: this.autocomplete(),
        wordBasedSuggestions: this.autocomplete() ? 'currentDocument' : 'off',
        fixedOverflowWidgets: true,
      });
      this.editor.onDidChangeModelContent(() => this.code.set(this.editor!.getValue()));
      this.editor.addCommand(this.sdk.KeyMod.CtrlCmd | this.sdk.KeyCode.Enter, () =>
        this.runRequested.emit(),
      );
      this.observer = new ResizeObserver(() => this.editor?.layout());
      this.observer.observe(this.host().nativeElement);
      this.loading.set(false);
    } catch (error) {
      this.loading.set(false);
      this.error.set(error instanceof Error ? error.message : 'Editor failed to load.');
    }
  }
  format(): void {
    void this.editor?.getAction('editor.action.formatDocument')?.run();
  }
  text(event: Event): string {
    return (event.target as HTMLTextAreaElement).value;
  }
}
