export interface NavigationItem {
  label: string;
  path: string;
  icon: string;
}
export const NAV_GROUPS: readonly { title: string; items: readonly NavigationItem[] }[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: 'home' },
      { label: 'Learning roadmap', path: '/roadmap', icon: 'map' },
    ],
  },
  {
    title: 'Knowledge',
    items: [
      { label: 'JavaScript', path: '/javascript', icon: 'code' },
      { label: 'TypeScript', path: '/typescript', icon: 'code' },
      { label: 'Angular', path: '/angular', icon: 'layers' },
      { label: 'RxJS', path: '/rxjs', icon: 'bolt' },
      { label: 'HTML & CSS', path: '/html-css', icon: 'code' },
      { label: 'Testing', path: '/testing', icon: 'shield' },
      { label: 'System design', path: '/system-design', icon: 'layers' },
    ],
  },
  {
    title: 'Practice',
    items: [
      { label: 'Coding challenges', path: '/challenges', icon: 'terminal' },
      { label: 'Algorithm visualizers', path: '/visualizers', icon: 'layers' },
      { label: 'Big O playground', path: '/big-o', icon: 'chart' },
      { label: 'RxJS playground', path: '/rxjs-playground', icon: 'bolt' },
      { label: 'Interview questions', path: '/questions', icon: 'question' },
      { label: 'Flashcards', path: '/flashcards', icon: 'cards' },
    ],
  },
  {
    title: 'Interview prep',
    items: [
      { label: 'Mock interviews', path: '/mock-interviews', icon: 'mic' },
      { label: 'Behavioral interviews', path: '/behavioral', icon: 'person' },
      { label: 'English coach', path: '/english-coach', icon: 'mic' },
      { label: 'Study planner', path: '/planner', icon: 'calendar' },
    ],
  },
  {
    title: 'Workspace',
    items: [
      { label: 'Study notes', path: '/notes', icon: 'note' },
      { label: 'Bookmarks', path: '/bookmarks', icon: 'bookmark' },
      { label: 'Progress analytics', path: '/analytics', icon: 'chart' },
      { label: 'Settings', path: '/settings', icon: 'settings' },
    ],
  },
];
