import { ReviewSchedule } from '../../core/models/study.models';
export type Rating = 'Again' | 'Hard' | 'Good' | 'Easy';
export function schedule(
  cardId: string,
  current: ReviewSchedule | undefined,
  rating: Rating,
  now = new Date(),
): ReviewSchedule {
  let interval = current?.intervalDays ?? 0;
  let ease = current?.ease ?? 2.3;
  let repetitions = current?.repetitions ?? 0;
  if (rating === 'Again') {
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
    repetitions = 0;
  } else {
    if (rating === 'Hard') {
      interval = Math.max(1, Math.ceil(interval * 1.2));
      ease = Math.max(1.3, ease - 0.15);
    }
    if (rating === 'Good')
      interval =
        repetitions === 0 ? 1 : repetitions === 1 ? 3 : Math.max(1, Math.ceil(interval * ease));
    if (rating === 'Easy') {
      interval = Math.max(4, Math.ceil(Math.max(1, interval) * (ease + 0.2)));
      ease = Math.min(3, ease + 0.15);
    }
    repetitions++;
  }
  return {
    cardId,
    due: new Date(
      now.getTime() + (rating === 'Again' ? 10 * 60000 : interval * 86400000),
    ).toISOString(),
    intervalDays: interval,
    ease,
    repetitions,
    history: [...(current?.history ?? []), { at: now.toISOString(), rating }],
  };
}
