import { CodingChallenge, ChallengeSolution } from '../models/study.models';
export type ChallengeLanguage = 'javascript' | 'typescript';
export function isChallengeLanguage(value: unknown): value is ChallengeLanguage {
  return value === 'javascript' || value === 'typescript';
}
export function isStarterDraft(challenge: CodingChallenge, draft: string): boolean {
  const normalize = (text: string) => text.replace(/\r\n/g, '\n').trim();
  return [challenge.legacyStarter, challenge.starter, challenge.starterJavascript].some(
    (starter) => starter !== undefined && normalize(starter) === normalize(draft),
  );
}
export function legacyDraftLanguage(
  challenge: CodingChallenge,
  saved?: string,
  recorded?: string,
): ChallengeLanguage {
  return isChallengeLanguage(recorded)
    ? recorded
    : isChallengeLanguage(saved)
      ? saved
      : (challenge.legacyLanguage ?? challenge.language);
}
export function preferredChallengeLanguage(
  challenge: CodingChallenge,
  drafts: Readonly<Record<string, string>>,
): ChallengeLanguage {
  const saved = drafts[challenge.id + ':language'];
  if (isChallengeLanguage(saved)) return saved;
  const legacy = drafts[challenge.id];
  return legacy !== undefined && !isStarterDraft(challenge, legacy)
    ? legacyDraftLanguage(challenge, saved, drafts[challenge.id + ':legacy-language'])
    : challenge.language;
}
export function starterCode(challenge: CodingChallenge, language: ChallengeLanguage): string {
  return language === 'javascript'
    ? (challenge.starterJavascript ?? challenge.starter)
    : challenge.starter;
}
export function guidedDraft(
  challenge: CodingChallenge,
  file: string,
  drafts: Readonly<Record<string, string>>,
): string {
  const starter = challenge.files?.[file] ?? '';
  const saved = drafts[challenge.id + '::' + file];
  if (saved === undefined) return starter;

  const legacy = challenge.legacyFiles?.[file];
  const normalize = (text: string): string => text.replace(/\r\n?/g, '\n').trim();
  return legacy !== undefined && normalize(saved) === normalize(legacy) ? starter : saved;
}

export function challengeDraft(
  challenge: CodingChallenge,
  language: ChallengeLanguage,
  drafts: Readonly<Record<string, string>>,
  legacyLanguage: ChallengeLanguage,
): string {
  const current = drafts[challenge.id + '::' + language];
  if (current !== undefined) return current;
  const legacy = drafts[challenge.id];
  if (legacy !== undefined && !isStarterDraft(challenge, legacy) && language === legacyLanguage)
    return legacy;
  return starterCode(challenge, language);
}
export function solutionCode(solution: ChallengeSolution, language: ChallengeLanguage): string {
  return language === 'javascript' ? (solution.javascriptCode ?? solution.code) : solution.code;
}
