import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { IndexedDbStudyRepository, STUDY_REPOSITORY } from './core/storage/study.repository';
import { StudyState } from './core/services/study-state.service';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
    { provide: STUDY_REPOSITORY, useFactory: () => new IndexedDbStudyRepository() },
    provideAppInitializer(() => inject(StudyState).initialize()),
  ],
};
