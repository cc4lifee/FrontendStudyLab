import { ChallengeAttempt, UserProgress } from '../models/study.models';
export const dayKey = (date: Date): string =>
  date.getFullYear() +
  '-' +
  String(date.getMonth() + 1).padStart(2, '0') +
  '-' +
  String(date.getDate()).padStart(2, '0');
export function completedChallengeIds(attempts: readonly ChallengeAttempt[]): string[] {
  return [
    ...new Set(
      attempts
        .filter(
          (item) =>
            item.submitted &&
            item.verified &&
            item.total > 0 &&
            item.passed === item.total &&
            item.result.status === 'completed',
        )
        .map((item) => item.challengeId),
    ),
  ];
}
export function activityDays(progress: UserProgress): Record<string, number> {
  const days: Record<string, number> = {};
  const add = (at: string): void => {
    const date = new Date(at);
    if (!Number.isNaN(date.getTime())) {
      const key = dayKey(date);
      days[key] = (days[key] ?? 0) + 1;
    }
  };
  Object.values(progress.questionProgress ?? {})
    .filter((item) => item.status !== 'Unseen')
    .forEach((item) => add(item.updatedAt));
  progress.sessions
    .filter((session) => session.durationSeconds > 0)
    .forEach((session) => add(session.at));
  progress.attempts.forEach((attempt) => add(attempt.at));
  Object.values(progress.lessons)
    .filter((item) => item.status !== 'Not started')
    .forEach((item) => add(item.updatedAt));
  Object.values(progress.reviews).forEach((review) =>
    review.history.forEach((item) => add(item.at)),
  );
  return days;
}
export function currentStreak(activity: Readonly<Record<string, number>>, now: Date): number {
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!activity[dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (activity[dayKey(cursor)]) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
export function percent(done: number, total: number): number {
  return total > 0 ? Math.round((done * 100) / total) : 0;
}
export function formatTime(seconds: number): string {
  const minutes = Math.floor(Math.max(0, seconds) / 60);
  return (
    String(minutes).padStart(2, '0') +
    ':' +
    String(Math.floor(Math.max(0, seconds)) % 60).padStart(2, '0')
  );
}
export function downloadFile(name: string, content: string, type = 'application/json'): void {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
