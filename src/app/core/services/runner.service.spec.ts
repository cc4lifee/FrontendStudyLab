import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RunnerService } from './runner.service';
class WorkerStub {
  static created: WorkerStub[] = [];
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;
  terminated = false;
  constructor() {
    WorkerStub.created.push(this);
  }
  postMessage(): void {}
  terminate(): void {
    this.terminated = true;
  }
}
describe('Disposable study runner lifecycle', () => {
  beforeEach(() => {
    WorkerStub.created = [];
    vi.stubGlobal('Worker', WorkerStub);
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
  it('terminates timed-out work and resolves with a timeout outcome', async () => {
    const runner = new RunnerService();
    const result = runner.run('function solve(){while(true){}}', 'javascript', []);
    await vi.advanceTimersByTimeAsync(3001);
    expect((await result).status).toBe('timeout');
    expect(WorkerStub.created[0]?.terminated).toBe(true);
  });
  it('cancels a pending run without reporting a successful execution', async () => {
    const runner = new RunnerService();
    const result = runner.run('function solve(){}', 'javascript', []);
    runner.cancel();
    expect((await result).status).toBe('cancelled');
    expect(WorkerStub.created[0]?.terminated).toBe(true);
  });
  it('keeps TypeScript diagnostics separate and does not start execution on type failure', async () => {
    const runner = new RunnerService();
    const result = runner.run('const x:number="bad";', 'typescript', []);
    WorkerStub.created[0]!.onmessage?.(
      new MessageEvent('message', {
        data: {
          code: '',
          syntax: false,
          diagnostics: [{ code: 2322, message: 'TS2322: incompatible type' }],
        },
      }),
    );
    expect((await result).status).toBe('type-error');
    expect(WorkerStub.created).toHaveLength(1);
  });
});
