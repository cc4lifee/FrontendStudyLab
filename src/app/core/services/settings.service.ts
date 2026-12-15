import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { DEFAULT_SETTINGS, UserSettings } from '../models/study.models';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly document = inject(DOCUMENT);
  private readonly writable = signal<UserSettings>(this.read());
  readonly settings = this.writable.asReadonly();
  constructor() {
    effect(() => {
      const settings = this.settings();
      this.document.documentElement.dataset['theme'] = settings.theme;
      this.document.documentElement.style.colorScheme = settings.theme;
      try {
        localStorage.setItem('fil-settings', JSON.stringify(settings));
      } catch {
        /* Preferences remain usable in memory. */
      }
    });
  }
  update(update: Partial<UserSettings>): void {
    this.writable.update((current) => ({
      ...current,
      ...update,
      fontSize: Math.min(24, Math.max(12, update.fontSize ?? current.fontSize)),
      dailyMinutes: Math.min(240, Math.max(10, update.dailyMinutes ?? current.dailyMinutes)),
    }));
  }
  toggleTheme(): void {
    this.update({ theme: this.settings().theme === 'dark' ? 'light' : 'dark' });
  }
  private read(): UserSettings {
    try {
      const value: unknown = JSON.parse(localStorage.getItem('fil-settings') ?? 'null');
      if (!value || typeof value !== 'object') return { ...DEFAULT_SETTINGS };
      const data = value as Record<string, unknown>;
      return {
        name: typeof data['name'] === 'string' ? data['name'] : '',
        theme: data['theme'] === 'light' ? 'light' : 'dark',
        collapsed: data['collapsed'] === true,
        autocomplete: data['autocomplete'] === true,
        fontSize:
          typeof data['fontSize'] === 'number' ? Math.min(24, Math.max(12, data['fontSize'])) : 15,
        interviewDate: typeof data['interviewDate'] === 'string' ? data['interviewDate'] : '',
        dailyMinutes:
          typeof data['dailyMinutes'] === 'number'
            ? Math.min(240, Math.max(10, data['dailyMinutes']))
            : 30,
        spanish: data['spanish'] !== false,
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }
}
