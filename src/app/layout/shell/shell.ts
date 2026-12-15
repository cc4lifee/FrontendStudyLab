import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CdkTrapFocus } from '@angular/cdk/a11y';
import { fromEvent, filter, map, startWith } from 'rxjs';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { SettingsService } from '../../core/services/settings.service';
import { StudyState } from '../../core/services/study-state.service';
import { FocusService } from '../../core/services/focus.service';
import { Icon } from '../../shared/components/icon/icon';
import { NAV_GROUPS } from '../navigation';
import { SearchDialog } from './search-dialog';
@Component({
  selector: 'lab-shell',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    Icon,
    MatDialogModule,
    MatTooltipModule,
    CdkTrapFocus,
  ],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {
  readonly settings = inject(SettingsService);
  readonly study = inject(StudyState);
  readonly focus = inject(FocusService);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly navigation = toSignal(
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)),
  );
  readonly smallScreen = toSignal(
    fromEvent(window, 'resize').pipe(
      startWith(null),
      map(() => matchMedia('(max-width:800px)').matches),
    ),
    { initialValue: matchMedia('(max-width:800px)').matches },
  );
  readonly groups = NAV_GROUPS;
  readonly mobile = signal(false);
  readonly title = computed(() => {
    this.navigation();
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;
    return route.title ?? 'Dashboard';
  });
  readonly initials = computed(
    () => this.settings.settings().name.trim().slice(0, 2).toUpperCase() || 'FL',
  );
  constructor() {
    fromEvent<KeyboardEvent>(window, 'keydown')
      .pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event.key === 'Escape' && this.mobile()) {
          event.preventDefault();
          this.closeNavigation();
        }
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
          event.preventDefault();
          this.search();
        }
      });
  }
  closeNavigation(): void {
    this.mobile.set(false);
    document.querySelector<HTMLButtonElement>('.mobile-menu')?.focus();
  }
  search(): void {
    this.dialog.open(SearchDialog, {
      autoFocus: 'input',
      maxWidth: '92vw',
      panelClass: 'command-dialog',
    });
  }
  collapse(): void {
    this.settings.update({ collapsed: !this.settings.settings().collapsed });
  }
}
