import { Component, input } from '@angular/core';
const PATHS: Readonly<Record<string, string>> = {
  code: 'm8 5-7 7 7 7m8-14 7 7-7 7m-3-16-4 18',
  home: 'm3 10 9-7 9 7v10H3zm6 10v-7h6v7',
  book: 'M3 4h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6v15h-6a3 3 0 0 0-3 2 3 3 0 0 0-3-2H3zM12 7v14',
  map: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',
  terminal: 'm4 7 5 5-5 5m8 0h8M3 3h18v18H3z',
  layers: 'm12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5',
  chart: 'M4 3v18h17M8 15v-5m5 5V6m5 9v-3',
  question: 'M9 8a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  cards: 'm5 4 13-1 3 15-13 3zM3 8l-1 12 12 1',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-3a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v3',
  mic: 'M9 4a3 3 0 0 1 6 0v8a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8',
  note: 'M5 3h10l4 4v14H5zm10 0v5h4M8 12h8m-8 4h6',
  bookmark: 'M6 3h12v18l-6-4-6 4z',
  settings: 'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8M8 3h8l1 3 3 1 1 8-3 2-1 4H7l-1-4-3-2 1-8 3-1z',
  shield: 'm12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6zm-5 10 3 3 7-7',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  left: 'M20 12H4m6-6-6 6 6 6',
  chevron: 'm9 5 7 7-7 7',
  check: 'm5 12 4 4L19 6',
  play: 'm7 4 14 8-14 8z',
  pause: 'M8 4v16m8-16v16',
  reset: 'M3 10a9 9 0 1 1 1 8M3 3v7h7',
  panel: 'M3 3h18v18H3zm5 0v18',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7z',
  calendar: 'M4 5h16v16H4zm3-3v6m10-6v6M4 11h16',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M5 19 19 5',
  external: 'M13 3h8v8m0-8-12 12M11 3H3v18h18v-8',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  plus: 'M12 4v16M4 12h16',
  trophy: 'M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4m-5 3v6m-4 0h8',
};
@Component({
  selector: 'lab-icon',
  template:
    '<svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="paths[name()] || paths[\'code\']"/></svg>',
  styles: [
    ':host { display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }',
  ],
})
export class Icon {
  readonly name = input('code');
  readonly size = input(18);
  protected readonly paths = PATHS;
}
