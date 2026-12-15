import { Component, computed, inject, linkedSignal, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DESIGN_SCENARIOS } from '../../data/system-design';
import { StudyState } from '../../core/services/study-state.service';
@Component({
  selector: 'lab-system-design',
  imports: [RouterLink],
  templateUrl: './system-design.html',
})
export class SystemDesign {
  readonly scenarios = DESIGN_SCENARIOS;
  readonly selected = signal('dashboard');
  readonly scenario = computed(() => this.scenarios.find((s) => s.id === this.selected())!);
  readonly study = inject(StudyState);
  readonly notes = linkedSignal({
    source: this.selected,
    computation: (id) => untracked(() => this.study.progress().drafts['design:' + id] ?? ''),
  });
  readonly saved = signal(false);
  readonly sections = computed(() => {
    const s = this.scenario();
    return [
      ['Functional requirements', s.requirements],
      ['Non-functional requirements', s.nonFunctional],
      ['API design', s.api],
      ['State management', s.state],
      ['Caching', s.cache],
      ['Error handling', s.errors],
      ['Security', s.security],
      ['Accessibility', s.accessibility],
      ['Performance', s.performance],
      ['Testing strategy', s.testing],
      ['Trade-offs', s.tradeoffs],
    ];
  });
  text(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }
  save(): void {
    this.study.saveDraft('design:' + this.selected(), this.notes());
    this.saved.set(true);
  }
}
