import { Routes } from '@angular/router';
const library = () => import('./features/library/library').then((m) => m.Library);
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/shell/shell').then((m) => m.Shell),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'settings',
        title: 'Settings',
        loadComponent: () => import('./features/settings/settings').then((m) => m.Settings),
      },
      {
        path: 'javascript',
        title: 'JavaScript',
        data: { category: 'javascript', heading: 'JavaScript' },
        loadComponent: library,
      },
      {
        path: 'typescript',
        title: 'TypeScript',
        data: { category: 'typescript', heading: 'TypeScript' },
        loadComponent: library,
      },
      {
        path: 'angular',
        title: 'Angular',
        data: { category: 'angular', heading: 'Angular' },
        loadComponent: library,
      },
      {
        path: 'rxjs',
        title: 'RxJS',
        data: { category: 'rxjs', heading: 'RxJS' },
        loadComponent: library,
      },
      {
        path: 'html-css',
        title: 'HTML & CSS',
        data: { category: 'html-css', heading: 'HTML, CSS & accessibility' },
        loadComponent: library,
      },
      {
        path: 'testing',
        title: 'Testing',
        data: { category: 'testing', heading: 'Frontend testing' },
        loadComponent: library,
      },
      {
        path: 'roadmap',
        title: 'Learning roadmap',
        loadComponent: () => import('./features/roadmap/roadmap').then((m) => m.Roadmap),
      },
      {
        path: 'questions',
        title: 'Interview questions',
        loadComponent: () => import('./features/questions/questions').then((m) => m.QuestionBank),
      },
      {
        path: 'challenges',
        title: 'Coding challenges',
        loadComponent: () => import('./features/challenges/challenges').then((m) => m.Challenges),
      },
      {
        path: 'visualizers',
        title: 'visualizers',
        loadComponent: () =>
          import('./features/visualizers/visualizers').then((m) => m.Visualizers),
      },
      {
        path: 'rxjs-playground',
        title: 'RxJS playground',
        loadComponent: () =>
          import('./features/rxjs-playground/rxjs-playground').then((m) => m.RxjsPlayground),
      },
      {
        path: 'big-o',
        title: 'Big O playground',
        loadComponent: () => import('./features/big-o/big-o').then((m) => m.BigO),
      },
      {
        path: 'flashcards',
        title: 'Flashcards',
        loadComponent: () => import('./features/flashcards/flashcards').then((m) => m.Flashcards),
      },
      {
        path: 'system-design',
        title: 'System Design',
        loadComponent: () =>
          import('./features/system-design/system-design').then((m) => m.SystemDesign),
      },
      {
        path: 'mock-interviews',
        title: 'Mock Interviews',
        loadComponent: () =>
          import('./features/mock-interviews/mock-interviews').then((m) => m.MockInterviews),
      },
      {
        path: 'behavioral',
        title: 'Behavioral',
        loadComponent: () => import('./features/behavioral/behavioral').then((m) => m.Behavioral),
      },
      {
        path: 'english-coach',
        title: 'English Coach',
        loadComponent: () =>
          import('./features/english-coach/english-coach').then((m) => m.EnglishCoach),
      },
      {
        path: 'planner',
        title: 'Planner',
        loadComponent: () => import('./features/planner/planner').then((m) => m.Planner),
      },
      {
        path: 'notes',
        title: 'Notes',
        loadComponent: () => import('./features/notes/notes').then((m) => m.Notes),
      },
      {
        path: 'bookmarks',
        title: 'Bookmarks',
        loadComponent: () => import('./features/bookmarks/bookmarks').then((m) => m.Bookmarks),
      },
      {
        path: 'analytics',
        title: 'Analytics',
        loadComponent: () => import('./features/analytics/analytics').then((m) => m.Analytics),
      },
      {
        path: 'lessons/:id',
        title: 'Lesson',
        loadComponent: () => import('./features/lessons/lesson').then((m) => m.LessonPage),
      },
      {
        path: 'challenges/:id',
        title: 'Challenge playground',
        loadComponent: () => import('./features/playground/playground').then((m) => m.Playground),
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
