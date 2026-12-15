import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { EChartsOption } from 'echarts';
import { Chart } from '../../shared/components/chart/chart';
import { StudyState } from '../../core/services/study-state.service';
import { Catalogue } from '../../core/services/catalogue.service';
import { formatTime, percent } from '../../core/utils/analytics';
@Component({
  selector: 'lab-analytics',
  imports: [RouterLink, Chart],
  templateUrl: './analytics.html',
})
export class Analytics {
  readonly study = inject(StudyState);
  readonly catalogue = inject(Catalogue);
  readonly formatTime = formatTime;
  readonly attempts = computed(() =>
    this.study
      .progress()
      .attempts.filter((a) => a.submitted && a.result.status !== 'manual-review'),
  );
  readonly successful = computed(
    () => this.attempts().filter((a) => a.verified && a.total > 0 && a.passed === a.total).length,
  );
  readonly successRate = computed(() => percent(this.successful(), this.attempts().length));
  readonly categories = [...new Set(this.catalogue.lessons.map((l) => l.category))];
  readonly rows = computed(() =>
    this.categories.map((category) => {
      const lessons = this.catalogue.lessons.filter((l) => l.category === category);
      const completed = lessons.filter((l) => this.study.completedLessons().includes(l.id)).length;
      const attempts = this.attempts().filter(
        (a) => this.catalogue.challenge(a.challengeId)?.category === category,
      );
      return {
        category,
        completed,
        total: lessons.length,
        progress: percent(completed, lessons.length),
        attempts: attempts.length,
        passed: attempts.filter((a) => a.verified && a.total > 0 && a.passed === a.total).length,
      };
    }),
  );
  readonly progressChart = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis' },
    grid: { left: 120, right: 24, bottom: 30, top: 24 },
    xAxis: { type: 'value', max: 100, axisLabel: { formatter: '{value}%' } },
    yAxis: {
      type: 'category',
      data: this.rows().map((r) => r.category),
      axisLabel: { color: '#a1a1aa' },
    },
    series: [
      {
        name: 'Completed lessons',
        type: 'bar',
        data: this.rows().map((r) => r.progress),
        itemStyle: { color: '#818cf8', borderRadius: [0, 4, 4, 0] },
      },
    ],
  }));
  readonly activityChart = computed<EChartsOption>(() => {
    const counts = new Map<string, number>();
    this.study.progress().sessions.forEach((s) => {
      const day = s.at.slice(0, 10);
      counts.set(day, (counts.get(day) ?? 0) + s.durationSeconds / 60);
    });
    const days = [...counts.keys()].sort();
    return {
      tooltip: { trigger: 'axis' },
      grid: { left: 50, right: 24, bottom: 40, top: 30 },
      xAxis: { type: 'category', data: days },
      yAxis: { type: 'value', name: 'Actual minutes' },
      series: [
        {
          type: 'bar',
          data: days.map((d) => Math.round(counts.get(d)! * 10) / 10),
          itemStyle: { color: '#22c55e' },
        },
      ],
    };
  });
  readonly weak = computed(() => {
    const ids = new Set(
      this.study
        .progress()
        .attempts.filter((a) => a.submitted && (!a.verified || a.passed < a.total))
        .map((a) => a.challengeId),
    );
    return this.catalogue.challenges
      .filter((c) => ids.has(c.id) && !this.study.completedChallenges().includes(c.id))
      .slice(0, 8);
  });
  readonly difficulty = computed(() =>
    ['Easy', 'Medium', 'Hard'].map((d) => {
      const all = this.catalogue.challenges.filter(
        (c) => c.difficulty === d && c.mode === 'function',
      );
      return {
        name: d,
        completed: all.filter((c) => this.study.completedChallenges().includes(c.id)).length,
        total: all.length,
      };
    }),
  );
}
