import { describe, it, expect } from 'vitest';
import { schedule } from './scheduler';
describe('spaced repetition', () => {
  it('schedules honest retry and increasing successful intervals', () => {
    const now = new Date('2026-12-14T12:00:00Z');
    const again = schedule('a', undefined, 'Again', now);
    expect(new Date(again.due).getTime() - now.getTime()).toBe(600000);
    const good = schedule('a', undefined, 'Good', now);
    expect(good.intervalDays).toBe(1);
    expect(schedule('a', good, 'Good', now).intervalDays).toBe(3);
    expect(schedule('a', good, 'Hard', now).ease).toBeLessThan(good.ease);
  });
});
