import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../../core/models/study.models';
import { Catalogue } from '../../core/services/catalogue.service';
import { StudyState } from '../../core/services/study-state.service';
import { Icon } from '../../shared/components/icon/icon';
@Component({
  selector: 'lab-library',
  imports: [RouterLink, Icon],
  template:
    '<div class="page"><div class="page-head"><div><div class="eyebrow">Knowledge library</div><h1>{{heading()}}</h1><p>Understand the fundamentals, then explain the trade-offs like a senior engineer.</p></div><span class="badge">{{lessons().length}} lessons</span></div><div class="toolbar"><input aria-label="Search lessons" placeholder="Search topics…" [value]="query()" (input)="query.set($any($event.target).value)"/></div><div class="grid-3">@for(lesson of lessons();track lesson.id){<a class="card stack" [routerLink]="\'/lessons/\'+lesson.id"><div class="between"><lab-icon name="book"/><span class="badge">{{lesson.difficulty}}</span></div><h2>{{lesson.title}}</h2><p class="muted" style="font-size:.8rem">{{lesson.summary}}</p><div class="between"><small class="muted">{{lesson.minutes}} min · {{study.lesson(lesson.id).status}}</small><lab-icon name="arrow" [size]="15"/></div></a>}@empty{<section class="card empty"><lab-icon name="book" [size]="28"/><h3>Learning starts with a question.</h3><p>Use the roadmap to choose the next concept to practice.</p><a class="btn" routerLink="/roadmap">Open roadmap</a></section>}</div></div>',
})
export class Library {
  readonly category = input<Category>('javascript');
  readonly heading = input('JavaScript');
  readonly query = signal('');
  readonly catalogue = inject(Catalogue);
  readonly study = inject(StudyState);
  readonly lessons = computed(() =>
    this.catalogue.lessons.filter(
      (item) =>
        item.category === this.category() &&
        item.title.toLowerCase().includes(this.query().toLowerCase()),
    ),
  );
}
