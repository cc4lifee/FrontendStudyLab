import { describe, it, expect } from 'vitest';
import { CHALLENGES } from '../../data/challenges';
import {
  challengeDraft,
  isStarterDraft,
  preferredChallengeLanguage,
  solutionCode,
} from './challenge-code';
const challenge = CHALLENGES[0]!;
describe('language-specific challenge drafts', () => {
  it('defaults new and untouched legacy exercises to typed starters', () => {
    expect(preferredChallengeLanguage(challenge, {})).toBe('typescript');
    expect(isStarterDraft(challenge, challenge.legacyStarter!.replaceAll('\n', '\r\n'))).toBe(true);
    expect(
      preferredChallengeLanguage(challenge, { [challenge.id]: challenge.legacyStarter! }),
    ).toBe('typescript');
    expect(challengeDraft(challenge, 'typescript', {}, 'javascript')).toContain('input: number[]');
  });
  it('keeps existing JavaScript work separate from a new TypeScript draft', () => {
    const legacy = 'function solve(input) { return input; }';
    const drafts = {
      [challenge.id]: legacy,
      [challenge.id + ':language']: 'typescript',
      [challenge.id + ':legacy-language']: 'javascript',
    };
    expect(challengeDraft(challenge, 'javascript', drafts, 'javascript')).toBe(legacy);
    expect(challengeDraft(challenge, 'typescript', drafts, 'javascript')).toBe(challenge.starter);
  });
  it('restores each saved language without changing the other', () => {
    const drafts = {
      [challenge.id + '::javascript']: '// JS work',
      [challenge.id + '::typescript']: '// TS work',
    };
    expect(challengeDraft(challenge, 'javascript', drafts, 'javascript')).toBe('// JS work');
    expect(challengeDraft(challenge, 'typescript', drafts, 'javascript')).toBe('// TS work');
    expect(solutionCode(challenge.optimized, 'javascript')).not.toContain('input: number[]');
    expect(solutionCode(challenge.optimized, 'typescript')).toContain('input: number[]');
  });
});
