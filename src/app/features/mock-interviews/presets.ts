import { MockInterview } from '../../core/models/study.models';
export const PRESETS: readonly Omit<MockInterview, 'id'>[] = [
  {
    name: 'JavaScript Interview',
    minutes: 30,
    difficulty: 'Medium',
    categories: ['javascript', 'algorithms'],
    questions: 4,
    challenges: 1,
    englishOnly: true,
    autocomplete: false,
    hideHints: true,
  },
  {
    name: 'Angular Interview',
    minutes: 45,
    difficulty: 'Medium',
    categories: ['angular', 'typescript'],
    questions: 6,
    challenges: 1,
    englishOnly: true,
    autocomplete: false,
    hideHints: true,
  },
  {
    name: 'Senior Frontend Interview',
    minutes: 60,
    difficulty: 'Hard',
    categories: ['angular', 'javascript', 'architecture', 'security', 'performance'],
    questions: 8,
    challenges: 2,
    englishOnly: true,
    autocomplete: false,
    hideHints: true,
  },
  {
    name: 'RxJS Interview',
    minutes: 30,
    difficulty: 'Medium',
    categories: ['rxjs', 'javascript'],
    questions: 5,
    challenges: 1,
    englishOnly: true,
    autocomplete: false,
    hideHints: true,
  },
  {
    name: 'Tech Mahindra Preparation',
    minutes: 60,
    difficulty: 'Medium',
    categories: ['angular', 'javascript', 'typescript', 'behavioral'],
    questions: 8,
    challenges: 2,
    englishOnly: true,
    autocomplete: false,
    hideHints: true,
  },
  {
    name: 'Client Technical Interview',
    minutes: 45,
    difficulty: 'Medium',
    categories: ['architecture', 'angular', 'javascript', 'testing'],
    questions: 6,
    challenges: 1,
    englishOnly: true,
    autocomplete: false,
    hideHints: true,
  },
  {
    name: 'Behavioral Interview',
    minutes: 30,
    difficulty: 'Medium',
    categories: ['behavioral'],
    questions: 8,
    challenges: 0,
    englishOnly: true,
    autocomplete: false,
    hideHints: true,
  },
  {
    name: 'Custom Interview',
    minutes: 30,
    difficulty: 'Medium',
    categories: ['javascript'],
    questions: 4,
    challenges: 1,
    englishOnly: true,
    autocomplete: false,
    hideHints: true,
  },
];
export function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}
