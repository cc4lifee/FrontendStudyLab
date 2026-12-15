import { Injectable, computed, inject, signal } from '@angular/core';
import {
  Bookmark,
  ChallengeAttempt,
  EMPTY_PROGRESS,
  LearningStatus,
  LessonProgress,
  MockInterviewResult,
  QuestionStatus,
  ReviewSchedule,
  StudyNote,
  BehavioralStory,
  StudySession,
  UserProgress,
} from '../models/study.models';
import { STUDY_REPOSITORY, parseProgress } from '../storage/study.repository';
import { activityDays, currentStreak, completedChallengeIds } from '../utils/analytics';

@Injectable({ providedIn: 'root' })
export class StudyState {
  private readonly repository = inject(STUDY_REPOSITORY);
  private readonly writable = signal<UserProgress>(EMPTY_PROGRESS());
  private readonly pending = signal(false);
  private readonly error = signal('');
  private queue = Promise.resolve();
  readonly progress = this.writable.asReadonly();
  readonly saving = this.pending.asReadonly();
  readonly storageError = this.error.asReadonly();
  readonly completedChallenges = computed(() => completedChallengeIds(this.progress().attempts));
  readonly completedLessons = computed(() =>
    Object.entries(this.progress().lessons)
      .filter(([, value]) => value.status === 'Completed' || value.status === 'Mastered')
      .map(([id]) => id),
  );
  readonly masteredLessons = computed(
    () =>
      Object.values(this.progress().lessons).filter((value) => value.status === 'Mastered').length,
  );
  readonly totalSeconds = computed(() =>
    this.progress().sessions.reduce((total, item) => total + item.durationSeconds, 0),
  );
  readonly activity = computed(() => activityDays(this.progress()));
  readonly streak = computed(() => currentStreak(this.activity(), new Date()));
  readonly recentAttempts = computed(() => [...this.progress().attempts].reverse().slice(0, 5));

  async initialize(): Promise<void> {
    try {
      this.writable.set(await this.repository.load());
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Progress could not be restored.');
    }
  }
  private commit(update: (current: UserProgress) => UserProgress): void {
    this.writable.update(update);
    const snapshot = structuredClone(this.progress());
    this.pending.set(true);
    this.queue = this.queue
      .catch(() => undefined)
      .then(() => this.repository.save(snapshot))
      .then(() => {
        this.error.set('');
      })
      .catch((error) => {
        this.error.set(error instanceof Error ? error.message : 'Progress could not be saved.');
      })
      .finally(() => {
        if (JSON.stringify(this.progress()) === JSON.stringify(snapshot)) this.pending.set(false);
      });
  }
  async flush(): Promise<void> {
    await this.queue;
  }
  retrySave(): void {
    this.commit((current) => ({ ...current }));
  }
  lesson(id: string): LessonProgress {
    return this.progress().lessons[id] ?? { status: 'Not started', updatedAt: '', note: '' };
  }
  setLessonStatus(id: string, status: LearningStatus, quizScore?: number): void {
    this.commit((current) => ({
      ...current,
      lessons: {
        ...current.lessons,
        [id]: {
          ...this.lesson(id),
          status,
          updatedAt: new Date().toISOString(),
          ...(quizScore === undefined ? {} : { quizScore }),
        },
      },
    }));
  }
  setLessonNote(id: string, note: string): void {
    this.commit((current) => ({
      ...current,
      lessons: {
        ...current.lessons,
        [id]: { ...this.lesson(id), note, updatedAt: new Date().toISOString() },
      },
    }));
  }
  setQuestionStatus(id: string, status: QuestionStatus): void {
    this.commit((current) => ({
      ...current,
      questionProgress: {
        ...current.questionProgress,
        [id]: {
          status,
          updatedAt: new Date().toISOString(),
          answer: current.questionProgress[id]?.answer ?? '',
        },
      },
    }));
  }
  bookmark(id: string, kind: Bookmark['kind']): void {
    this.commit((current) => ({
      ...current,
      bookmarks: current.bookmarks.some((item) => item.id === id && item.kind === kind)
        ? current.bookmarks.filter((item) => item.id !== id || item.kind !== kind)
        : [...current.bookmarks, { id, kind, at: new Date().toISOString() }],
    }));
  }
  isBookmarked(id: string): boolean {
    return this.progress().bookmarks.some((item) => item.id === id);
  }
  saveDraft(id: string, code: string): void {
    this.commit((current) => ({
      ...current,
      drafts: { ...current.drafts, [id]: code.slice(0, 100_000) },
    }));
  }
  addAttempt(attempt: ChallengeAttempt): void {
    this.commit((current) => ({
      ...current,
      attempts: [...current.attempts, attempt].slice(-2000),
    }));
  }
  markGuided(id: string): void {
    this.commit((current) => ({
      ...current,
      guidedCompleted: [...new Set([...current.guidedCompleted, id])],
    }));
  }
  saveSession(session: StudySession): void {
    this.commit((current) => ({
      ...current,
      sessions: [...current.sessions.filter((item) => item.id !== session.id), session],
    }));
  }
  saveReview(review: ReviewSchedule): void {
    this.commit((current) => ({
      ...current,
      reviews: { ...current.reviews, [review.cardId]: review },
    }));
  }
  saveNote(note: StudyNote): void {
    this.commit((current) => ({
      ...current,
      notes: [note, ...current.notes.filter((item) => item.id !== note.id)],
    }));
  }
  deleteNote(id: string): void {
    this.commit((current) => ({
      ...current,
      notes: current.notes.filter((item) => item.id !== id),
    }));
  }
  saveStory(story: BehavioralStory): void {
    this.commit((current) => ({
      ...current,
      stories: [story, ...current.stories.filter((item) => item.id !== story.id)],
    }));
  }
  deleteStory(id: string): void {
    this.commit((current) => ({
      ...current,
      stories: current.stories.filter((item) => item.id !== id),
    }));
  }
  saveInterview(result: MockInterviewResult): void {
    this.commit((current) => ({
      ...current,
      interviews: [result, ...current.interviews.filter((item) => item.id !== result.id)],
    }));
  }
  async importProgress(value: unknown): Promise<void> {
    const progress = parseProgress(value);
    await this.queue;
    await this.repository.save(progress);
    this.writable.set(progress);
    this.error.set('');
  }
  async reset(): Promise<void> {
    await this.queue;
    const empty = EMPTY_PROGRESS();
    await this.repository.save(empty);
    this.writable.set(empty);
    this.error.set('');
  }
}
