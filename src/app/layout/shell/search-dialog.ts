import { Component, computed, inject, signal } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Catalogue } from '../../core/services/catalogue.service';
import { Icon } from '../../shared/components/icon/icon';
import { NAV_GROUPS } from '../navigation';
@Component({
  selector: 'lab-search-dialog',
  imports: [Icon],
  template:
    '<section class="command"><div class="flex"><lab-icon name="search"/><input aria-label="Search lessons, exercises and pages" placeholder="Search lessons, exercises, anything…" autofocus [value]="query()" (input)="search($event)" (keydown)="key($event)"/><kbd>ESC</kbd></div><div class="command-results">@for(item of results(); track item.path; let i=$index){<button [class.selected]="i===index()" (click)="go(item.path)"><lab-icon [name]="item.icon"/><span>{{item.label}}</span><small>{{item.kind}}</small></button>}@empty{<div class="empty">No results. Try a topic or an exercise name.</div>}</div><footer>↑ ↓ to navigate <span>↵ to open</span></footer></section>',
  styles: [
    '.command{background:var(--surface);color:var(--text);padding:1.1rem;width:min(38rem,85vw)} input{border:0;background:transparent}.command-results{max-height:24rem;overflow:auto;margin:.8rem -.5rem}.command-results button{width:100%;display:flex;gap:.8rem;align-items:center;border:0;color:var(--text);background:transparent;padding:.9rem;border-radius:.5rem;text-align:left}.command-results button.selected,.command-results button:hover{background:var(--elevated)}.command-results span{flex:1} small,footer{color:var(--subtle);font-size:.7rem}footer{display:flex;justify-content:space-between;border-top:1px solid var(--border);padding-top:.8rem}',
  ],
})
export class SearchDialog {
  private readonly catalogue = inject(Catalogue);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialogRef<SearchDialog>);
  readonly query = signal('');
  readonly index = signal(0);
  readonly results = computed(() => {
    const query = this.query().toLowerCase();
    return [
      ...NAV_GROUPS.flatMap((group) => group.items).map((item) => ({ ...item, kind: 'Page' })),
      ...this.catalogue.lessons.map((item) => ({
        label: item.title,
        path: '/lessons/' + item.id,
        icon: 'book',
        kind: 'Lesson',
      })),
      ...this.catalogue.challenges.map((item) => ({
        label: item.title,
        path: '/challenges/' + item.id,
        icon: 'terminal',
        kind: item.difficulty,
      })),
    ]
      .filter((item) => item.label.toLowerCase().includes(query))
      .slice(0, 12);
  });
  search(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.index.set(0);
  }
  key(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.index.update((i) => Math.min(i + 1, this.results().length - 1));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.index.update((i) => Math.max(0, i - 1));
    }
    if (event.key === 'Enter') {
      const item = this.results()[this.index()];
      if (item) this.go(item.path);
    }
  }
  go(path: string): void {
    this.dialog.close();
    void this.router.navigateByUrl(path);
  }
}
