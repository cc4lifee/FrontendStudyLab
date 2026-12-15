import { describe, it, expect } from 'vitest';
import { EMPTY_PROGRESS, ChallengeAttempt } from '../models/study.models';
import { activityDays, currentStreak, completedChallengeIds, percent } from './analytics';
describe('Real progress analytics', () => {
  it('starts with zero activity and no fabricated streak', () => {
    expect(activityDays(EMPTY_PROGRESS())).toEqual({});
    expect(currentStreak({}, new Date())).toBe(0);
    expect(percent(0, 0)).toBe(0);
  });
  it('allows a streak ending yesterday and breaks at missing days', () => {
    expect(currentStreak({ '2026-12-13': 1, '2026-12-12': 3 }, new Date(2026, 11, 14))).toBe(2);
    expect(currentStreak({ '2026-12-14': 1, '2026-12-12': 3 }, new Date(2026, 11, 14))).toBe(1);
  });
  it('counts a challenge once and only after a verified successful submission', () => {
    const attempt = {
      id: 'a',
      challengeId: 'two-sum',
      code: '',
      language: 'javascript',
      at: '2026-12-14',
      durationMs: 1,
      passed: 2,
      total: 2,
      submitted: true,
      verified: true,
      result: { status: 'completed', results: [], logs: [], durationMs: 1, diagnostics: [] },
    } satisfies ChallengeAttempt;
    expect(
      completedChallengeIds([
        attempt,
        { ...attempt, id: 'b' },
        { ...attempt, challengeId: 'failed', passed: 1 },
        { ...attempt, challengeId: 'run-only', submitted: false },
      ]),
    ).toEqual(['two-sum']);
  });
});
