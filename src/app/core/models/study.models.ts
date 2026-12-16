export type Category =
  | 'javascript'
  | 'typescript'
  | 'angular'
  | 'rxjs'
  | 'html-css'
  | 'testing'
  | 'architecture'
  | 'security'
  | 'performance'
  | 'behavioral'
  | 'algorithms';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type LearningStatus =
  'Not started' | 'In progress' | 'Needs review' | 'Completed' | 'Mastered';
export interface LearningReference {
  label: string;
  url: string;
  kind: 'official' | 'community';
}
export interface CodeExample {
  title: string;
  language: string;
  code: string;
  explanation: string;
}
export interface QuizQuestion {
  question: string;
  options: readonly string[];
  answer: number;
  explanation: string;
}
export interface Lesson {
  id: string;
  title: string;
  category: Category;
  moduleId: string;
  difficulty: Difficulty;
  minutes: number;
  summary: string;
  objectives: readonly string[];
  paragraphs: readonly string[];
  concepts: readonly string[];
  examples: readonly CodeExample[];
  useCases: readonly string[];
  mistakes: readonly string[];
  bestPractices: readonly string[];
  interviewQuestion: string;
  shortAnswer: string;
  seniorAnswer: string;
  followUps: readonly string[];
  exercise: string;
  quiz: readonly QuizQuestion[];
  references: readonly LearningReference[];
  challengeIds: readonly string[];
}
export interface LearningModule {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  prerequisites: readonly string[];
  lessonIds: readonly string[];
  challengeIds: readonly string[];
}
export type TestKind =
  | 'value'
  | 'map'
  | 'filter'
  | 'reduce'
  | 'debounce'
  | 'throttle'
  | 'promise-all'
  | 'memoize'
  | 'curry'
  | 'retry'
  | 'emitter'
  | 'clone'
  | 'output'
  | 'promise-settled'
  | 'scheduler'
  | 'lru'
  | 'concurrency'
  | 'observable';
export interface ChallengeTestCase {
  id: string;
  label: string;
  args: unknown[];
  expected: unknown;
  hidden: boolean;
  kind: TestKind;
  expectedError?: string;
}
export interface SolutionStructure {
  name: string;
  purpose: string;
  purposeEs: string;
}
export interface SolutionWalkthrough {
  value: string;
  state: readonly { name: string; value: string }[];
  explanation: string;
  explanationEs: string;
}
export interface ChallengeSolution {
  code: string;
  javascriptCode?: string;
  explanationEs?: string;
  stepsEs?: readonly string[];
  structures?: readonly SolutionStructure[];
  walkthroughInput?: string;
  walkthrough?: readonly SolutionWalkthrough[];
  steps: readonly string[];
  time: string;
  space: string;
  explanation: string;
  alternatives: readonly string[];
  files?: Readonly<Record<string, string>>;
}
export interface CodingChallenge {
  id: string;
  slug: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  minutes: number;
  mode: 'function' | 'guided';
  language: 'javascript' | 'typescript';
  origin: 'common-interview' | 'complementary';
  description: string;
  descriptionEs: string;
  constraints: readonly string[];
  edgeCases: readonly string[];
  hints: readonly string[];
  starter: string;
  starterJavascript?: string;
  signature?: string;
  legacyStarter?: string;
  legacyLanguage?: 'javascript' | 'typescript';
  tests: readonly ChallengeTestCase[];
  basic: ChallengeSolution;
  optimized: ChallengeSolution;
  followUps: readonly string[];
  englishExplanation: string;
  mistakes: readonly string[];
  references: readonly LearningReference[];
  variants?: readonly (ChallengeSolution & { title: string })[];
  files?: Readonly<Record<string, string>>;
  legacyFiles?: Readonly<Record<string, string>>;
  rubric?: readonly string[];
}
export interface TestResult {
  id: string;
  label: string;
  passed: boolean;
  expected: unknown;
  actual: unknown;
  error?: string;
  durationMs: number;
  hidden: boolean;
}
export interface ExecutionResult {
  status:
    | 'completed'
    | 'syntax-error'
    | 'runtime-error'
    | 'type-error'
    | 'timeout'
    | 'cancelled'
    | 'manual-review';
  results: TestResult[];
  logs: string[];
  durationMs: number;
  error?: string;
  diagnostics: string[];
}
export interface ChallengeAttempt {
  id: string;
  challengeId: string;
  code: string;
  language: 'javascript' | 'typescript';
  at: string;
  durationMs: number;
  passed: number;
  total: number;
  submitted: boolean;
  verified: boolean;
  result: ExecutionResult;
  guidedChecklist?: string[];
  files?: Record<string, string>;
  interviewId?: string;
}
export interface InterviewQuestion {
  id: string;
  category: Category;
  difficulty: Difficulty;
  priority: 'High' | 'Normal';
  question: string;
  translation: string;
  shortAnswer: string;
  seniorAnswer: string;
  explanation: string;
  code: string;
  codeLanguage?: string;
  followUps: readonly string[];
  mistakes: readonly string[];
  references: readonly LearningReference[];
}
export interface Flashcard {
  id: string;
  questionId: string;
  front: string;
  back: string;
  category: Category;
}
export interface ReviewSchedule {
  cardId: string;
  due: string;
  intervalDays: number;
  ease: number;
  repetitions: number;
  history: { at: string; rating: 'Again' | 'Hard' | 'Good' | 'Easy' }[];
}
export interface StudySession {
  id: string;
  at: string;
  durationSeconds: number;
  category: string;
}
export interface StudyNote {
  id: string;
  title: string;
  body: string;
  tags: string[];
  linkedId: string | null;
  updatedAt: string;
}
export interface Bookmark {
  id: string;
  kind: 'lesson' | 'challenge' | 'question';
  at: string;
}
export interface BehavioralStory {
  id: string;
  title: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  reflection: string;
  updatedAt: string;
}
export interface MockInterview {
  id: string;
  name: string;
  minutes: number;
  difficulty: Difficulty;
  categories: Category[];
  questions: number;
  challenges: number;
  englishOnly: boolean;
  autocomplete: boolean;
  hideHints: boolean;
}
export interface MockInterviewResult {
  id: string;
  config: MockInterview;
  at: string;
  durationSeconds: number;
  answers: Record<string, string>;
  ratings: Record<string, number>;
  challengeIds: string[];
  skipped: string[];
  completed: boolean;
  questionIds?: string[];
  position?: number;
}
export interface LessonProgress {
  status: LearningStatus;
  updatedAt: string;
  note: string;
  quizScore?: number;
}
export type QuestionStatus = 'Unseen' | 'Practiced' | 'Needs review' | 'Confident';
export interface QuestionProgress {
  status: QuestionStatus;
  updatedAt: string;
  answer: string;
}
export interface UserProgress {
  version: 1;
  questionProgress: Record<string, QuestionProgress>;
  lessons: Record<string, LessonProgress>;
  drafts: Record<string, string>;
  attempts: ChallengeAttempt[];
  reviews: Record<string, ReviewSchedule>;
  sessions: StudySession[];
  notes: StudyNote[];
  bookmarks: Bookmark[];
  stories: BehavioralStory[];
  interviews: MockInterviewResult[];
  guidedCompleted: string[];
}
export interface UserSettings {
  name: string;
  theme: 'dark' | 'light';
  collapsed: boolean;
  autocomplete: boolean;
  fontSize: number;
  interviewDate: string;
  dailyMinutes: number;
  spanish: boolean;
}
export const EMPTY_PROGRESS = (): UserProgress => ({
  version: 1,
  questionProgress: {},
  lessons: {},
  drafts: {},
  attempts: [],
  reviews: {},
  sessions: [],
  notes: [],
  bookmarks: [],
  stories: [],
  interviews: [],
  guidedCompleted: [],
});
export const DEFAULT_SETTINGS: UserSettings = {
  name: '',
  theme: 'dark',
  collapsed: false,
  autocomplete: false,
  fontSize: 15,
  interviewDate: '',
  dailyMinutes: 30,
  spanish: true,
};
