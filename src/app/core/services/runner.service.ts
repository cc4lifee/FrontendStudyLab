import { Injectable } from '@angular/core';
import { ChallengeTestCase, ExecutionResult } from '../models/study.models';
interface Compilation {
  code: string;
  diagnostics: { code: number; message: string }[];
  syntax: boolean;
}
const cancelled = (): ExecutionResult => ({
  status: 'cancelled',
  results: [],
  logs: [],
  durationMs: 0,
  error: 'Execution cancelled.',
  diagnostics: [],
});
@Injectable({ providedIn: 'root' })
export class RunnerService {
  private worker: Worker | undefined;
  private compiler: Worker | undefined;
  private finish: ((result: ExecutionResult) => void) | undefined;
  private compileFinish: ((result: Compilation) => void) | undefined;
  private timeout: ReturnType<typeof setTimeout> | undefined;
  private compilerTimeout: ReturnType<typeof setTimeout> | undefined;
  private generation = 0;
  async run(
    code: string,
    language: 'javascript' | 'typescript',
    tests: readonly ChallengeTestCase[],
  ): Promise<ExecutionResult> {
    this.cancel();
    const generation = this.generation;
    if (language === 'typescript') {
      const compilation = await this.compile(code);
      if (generation !== this.generation) return cancelled();
      if (compilation.diagnostics.length)
        return {
          status: compilation.syntax ? 'syntax-error' : 'type-error',
          results: [],
          logs: [],
          durationMs: 0,
          diagnostics: compilation.diagnostics.map((item) => item.message),
        };
      code = compilation.code;
    }
    return new Promise((resolve) => {
      this.finish = resolve;
      this.worker = new Worker(new URL('../workers/execution.worker', import.meta.url), {
        type: 'module',
      });
      const end = (result: ExecutionResult): void => {
        if (this.timeout) clearTimeout(this.timeout);
        this.worker?.terminate();
        this.worker = undefined;
        this.finish = undefined;
        resolve(result);
      };
      this.worker.onmessage = (event: MessageEvent<ExecutionResult>) => end(event.data);
      this.worker.onerror = (event) =>
        end({
          status: 'runtime-error',
          results: [],
          logs: [],
          durationMs: 0,
          error: event.message,
          diagnostics: [],
        });
      this.timeout = setTimeout(
        () =>
          end({
            status: 'timeout',
            results: [],
            logs: [],
            durationMs: 3000,
            error:
              'Execution stopped after 3 seconds. Check for an infinite loop or unresolved Promise.',
            diagnostics: [],
          }),
        3000,
      );
      this.worker.postMessage({ code, tests: tests.slice(0, 100) });
    });
  }
  cancel(): void {
    this.generation++;
    if (this.timeout) clearTimeout(this.timeout);
    this.worker?.terminate();
    this.worker = undefined;
    this.finish?.(cancelled());
    this.finish = undefined;
    if (this.compileFinish) {
      if (this.compilerTimeout) clearTimeout(this.compilerTimeout);
      this.compiler?.terminate();
      this.compiler = undefined;
      this.compileFinish({ code: '', syntax: false, diagnostics: [] });
      this.compileFinish = undefined;
    }
  }
  private compile(code: string): Promise<Compilation> {
    this.compiler ??= new Worker(new URL('../workers/compiler.worker', import.meta.url), {
      type: 'module',
    });
    return new Promise((resolve) => {
      this.compileFinish = resolve;
      const end = (result: Compilation): void => {
        if (this.compilerTimeout) clearTimeout(this.compilerTimeout);
        this.compileFinish = undefined;
        resolve(result);
      };
      this.compilerTimeout = setTimeout(() => {
        this.compiler?.terminate();
        this.compiler = undefined;
        end({
          code: '',
          syntax: false,
          diagnostics: [{ code: 0, message: 'TypeScript checking exceeded 12 seconds.' }],
        });
      }, 12000);
      this.compiler!.onmessage = (event: MessageEvent<Compilation>) => end(event.data);
      this.compiler!.onerror = (event) => {
        this.compiler?.terminate();
        this.compiler = undefined;
        end({ code: '', syntax: false, diagnostics: [{ code: 0, message: event.message }] });
      };
      this.compiler!.postMessage({
        code,
        base: new URL('lab-assets/typescript/', document.baseURI).href,
      });
    });
  }
}
