import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { StudyState } from './study-state.service';
import { EMPTY_PROGRESS, UserProgress } from '../models/study.models';
import { STUDY_REPOSITORY } from '../storage/study.repository';
describe('canonical progress state', () => {
  it('serializes writes and imports after earlier snapshots', async () => {
    let saved = EMPTY_PROGRESS();
    const writes: string[] = [];
    TestBed.configureTestingModule({
      providers: [
        {
          provide: STUDY_REPOSITORY,
          useValue: {
            load: async () => saved,
            save: async (p: UserProgress) => {
              await Promise.resolve();
              saved = structuredClone(p);
              writes.push(p.drafts['a'] ?? 'import');
            },
          },
        },
      ],
    });
    const state = TestBed.inject(StudyState);
    await state.initialize();
    state.saveDraft('a', 'first');
    state.saveDraft('a', 'second');
    const incoming = EMPTY_PROGRESS();
    incoming.drafts['b'] = 'restored';
    await state.importProgress(incoming);
    await state.flush();
    expect(writes).toEqual(['first', 'second', 'import']);
    expect(saved.drafts).toEqual({ b: 'restored' });
    expect(state.progress().drafts).toEqual({ b: 'restored' });
  });
  it('persists manual assessment separately from verified completion', async () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: STUDY_REPOSITORY,
          useValue: { load: async () => EMPTY_PROGRESS(), save: async () => undefined },
        },
      ],
    });
    const state = TestBed.inject(StudyState);
    state.markGuided('angular-form');
    state.saveReview({
      cardId: 'x',
      due: new Date().toISOString(),
      intervalDays: 1,
      ease: 2.5,
      repetitions: 1,
      history: [],
    });
    await state.flush();
    expect(state.progress().guidedCompleted).toEqual(['angular-form']);
    expect(state.completedChallenges()).toEqual([]);
    expect(state.progress().reviews['x']?.repetitions).toBe(1);
  });
});
