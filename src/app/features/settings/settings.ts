import { Component, inject, signal } from '@angular/core';
import { SettingsService } from '../../core/services/settings.service';
import { StudyState } from '../../core/services/study-state.service';
import { downloadFile } from '../../core/utils/analytics';
import { FocusService } from '../../core/services/focus.service';
import { Icon } from '../../shared/components/icon/icon';
@Component({ selector: 'lab-settings', imports: [Icon], templateUrl: './settings.html' })
export class Settings {
  readonly preferences = inject(SettingsService);
  readonly study = inject(StudyState);
  readonly focus = inject(FocusService);
  readonly message = signal('');
  readonly confirmReset = signal(false);
  text(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
  checked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }
  export(): void {
    downloadFile(
      'frontend-interview-lab-progress.json',
      JSON.stringify(this.study.progress(), null, 2),
    );
    this.message.set('Your progress has been exported.');
  }
  async import(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    try {
      if (file.size > 10_000_000) throw new Error('Use a progress file smaller than 10 MB.');
      if (this.focus.running()) this.focus.stop();
      await this.study.importProgress(JSON.parse(await file.text()) as unknown);
      this.message.set('Progress restored successfully.');
    } catch (error) {
      this.message.set(error instanceof Error ? error.message : 'Could not import progress.');
    }
    input.value = '';
  }
  async reset(): Promise<void> {
    try {
      if (this.focus.running()) this.focus.stop();
      await this.study.reset();
      this.confirmReset.set(false);
      this.message.set('Progress reset. Your preferences are unchanged.');
    } catch {
      this.message.set('Could not reset progress.');
    }
  }
}
