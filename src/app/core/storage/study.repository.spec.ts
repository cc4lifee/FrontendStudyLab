import 'fake-indexeddb/auto';
import { describe, it, expect } from 'vitest';
import { EMPTY_PROGRESS } from '../models/study.models';
import { IndexedDbStudyRepository, parseProgress } from './study.repository';
describe('Study repository', () => {
  it('restores a persisted snapshot through a new repository instance', async () => {
    const name = 'lab-' + crypto.randomUUID();
    const original = new IndexedDbStudyRepository(name);
    const data = EMPTY_PROGRESS();
    data.drafts['two-sum'] = 'function solve() { return []; }';
    data.lessons['closures'] = {
      status: 'Completed',
      updatedAt: new Date().toISOString(),
      note: 'Lexical scope',
    };
    await original.save(data);
    const restored = await new IndexedDbStudyRepository(name).load();
    expect(restored.drafts['two-sum']).toBe(data.drafts['two-sum']);
    expect(restored.lessons['closures']?.note).toBe('Lexical scope');
  });
  it('rejects malformed nested scheduling and interview data', () => {
    expect(() =>
      parseProgress({ ...EMPTY_PROGRESS(), reviews: { x: { due: 'tomorrow' } } }),
    ).toThrow('review');
    expect(() => parseProgress({ ...EMPTY_PROGRESS(), interviews: [{ id: 'x' }] })).toThrow(
      'record',
    );
    expect(() =>
      parseProgress({
        ...EMPTY_PROGRESS(),
        bookmarks: [{ id: 'x', kind: 'script', at: new Date().toISOString() }],
      }),
    ).toThrow('bookmark');
  });
  it('rejects invalid or incompatible imports', () => {
    expect(() => parseProgress({ version: 2 })).toThrow('Unsupported');
    expect(() => parseProgress({ ...EMPTY_PROGRESS(), drafts: { x: 3 } })).toThrow('draft');
    expect(() =>
      parseProgress({
        ...EMPTY_PROGRESS(),
        sessions: [{ id: 'x', at: 'now', durationSeconds: -4 }],
      }),
    ).toThrow('session');
  });
});
