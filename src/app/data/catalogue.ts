import { Flashcard } from '../core/models/study.models';
import { QUESTIONS } from './questions';
export { LESSONS, MODULES } from './lessons';
export { CHALLENGES } from './challenges';
export { QUESTIONS } from './questions';
export const FLASHCARDS: readonly Flashcard[] = QUESTIONS.map((question) => ({
  id: 'card-' + question.id,
  questionId: question.id,
  front: question.question,
  back: question.seniorAnswer,
  category: question.category,
}));
