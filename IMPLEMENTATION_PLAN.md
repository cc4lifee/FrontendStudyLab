# Frontend Interview Lab — Implementation plan

This is a local-first interview preparation application for a developer moving toward Senior Frontend roles. The implementation uses the existing Angular 22 application. Progress starts empty; every metric is derived from recorded activity.

| Phase                    | State    | Deliverables                                                                                                                                                                      |
| ------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Foundation            | Complete | Strict models, design tokens, responsive shell, lazy routing, dark/light themes, IndexedDB repository, settings, focus timer.                                                     |
| 2. Learning content      | Complete | Complete lesson catalogue, roadmap, 150+ original questions, real dashboard, official references and inventory.                                                                   |
| 3. Coding playground     | Complete | 45 required challenges plus optional and TypeScript exercises, Monaco, JavaScript execution worker, TypeScript diagnostics, asynchronous tests, drafts, submissions and attempts. |
| 4. Interactive learning  | Complete | Algorithm traces, Big O plots, RxJS marble simulator, quizzes, spaced repetition flashcards.                                                                                      |
| 5. Interview preparation | Complete | Mock interview sessions and reports, STAR stories, English coach, planner, notes, bookmarks, analytics, JSON import/export.                                                       |
| 6. Quality assurance     | Complete | Critical unit tests, production build, typecheck, keyboard/responsive browser verification and documentation.                                                                     |

## Constraints and decisions

- Angular core 22.3.3 and Angular CLI/build 22.3.1 already exist. Node 22.22.3 is required by these packages.
- Validate dependencies in a Linux staging directory; keep the Windows node_modules installation untouched.
- No backend, accounts, fake metrics, fabricated employer attribution, or simulated AI grading.
- Arbitrary study code runs only in a disposable dedicated Web Worker with a hard timeout. This is local practice isolation, not a security sandbox for third-party code.
- Angular component exercises use a documented multi-file guided mode and an external Angular playground link. They are never reported as compiled or automatically tested locally.
- Progress is stored in IndexedDB; preferences are stored in LocalStorage. Repository and application state interfaces allow a future backend adapter.
- Each completed phase receives an appropriate compile/test check. Record command results below.

## Validation log

Phase 1: Angular development build passed; 6 Vitest tests passed across 3 suites. Validation used Angular 22.3.3, CLI/build 22.3.1 and Node 22.22.3 in the Linux staging directory. IndexedDB reload, invalid imports, real analytics and routing are covered.

Phase 2: development build passed; 9 Vitest tests passed. Catalogue integrity checks cover 196 lessons, 196 questions, 15 populated modules and every required challenge. Reference URLs supplied by the user are retained; Angular documentation was reachable, while several other documentation domains were blocked by the environment proxy (HTTP 403), so no live verification is claimed for those links.

Phase 3: development build passed; 12 unit tests passed. Playwright browser download was blocked by the proxy; browser validation was later completed in Phase 6 with an npm-provided Chromium binary.

Phase 4: development build passed; 22 Vitest tests passed. A real Chromium browser is now available through a separate npm-provided validation tool, without adding it to application dependencies.

Phase 5: development build passed; 25 Vitest tests passed. All navigation routes now load concrete feature implementations. Nested import validation and serialized persistence are covered.

Phase 6: final production build passed (303.77 kB initial bundle, estimated transfer 78.61 kB); TypeScript app typecheck passed; 25 Vitest tests across 9 suites passed; 11 Playwright tests passed in Chromium. All 107 basic/optimized/alternative reference function solutions passed their actual Worker cases. Angular compiler validation passed for the 18 guided exercises containing TypeScript, including their reference test files; the remaining guided exercise is a Markdown prediction task. Reference compilation does not claim that user submissions are compiled or that the guided test suites/API calls were executed. `git diff --check` passed. Application sources were formatted with Prettier.

## Verified browser behavior

- All feature routes load meaningful screens without uncaught page errors; fresh dashboard metrics start at zero.
- Monaco executes JavaScript and TypeScript, restores drafts and attempts, and saves edits when navigating away before the debounce completes.
- Syntax errors, runtime errors, incorrect outputs, type errors and infinite-loop timeouts are distinguished; the page stays responsive after timeout.
- Guided Angular review remains separate from verified function results; lesson status and notes survive reload.
- Flashcard ratings, note editing and mock interview answers/reports persist. Markdown HTML is displayed as text.
- Keyboard search, theme changes, mobile drawer focus/escape and layouts at 390px pass. Desktop, mobile and light/collapsed screenshots are saved in `artifacts/`.

## Deliberate limits

- Guided Angular submissions require a compatible external workspace; their checklist is self-assessment.
- No backend, cross-device sync or AI grading is implemented. Progress and user-written content are local to the browser/origin.
- Worker isolation is intended for the user's own study code, not secure execution of untrusted third-party code.
- External reference availability and installed speech voices remain dependent on the network/browser; these limits are described in the README.

All six phases are complete. No implementation tasks remain pending in this delivery.

Post-capture layout correction: mobile dashboard hero text now wraps inside the card. Production build passed again in the Linux validation copy, and the focused keyboard/theme/mobile test passed with additional checks for sidebar collapse and hero bounds. Updated screenshots were inspected.

## Follow-up: typed challenges and educational solution viewer

- Complete: 52 TypeScript-first function contracts, typed basic/optimized/alternative references and executable JSDoc JavaScript versions.
- Complete: formatted source blocks, syntax highlighting, line numbers, wrapping and copy; individual guided reference files without aggregate duplication.
- Complete: specific Spanish explanation/steps, structure/API descriptions and complexity; the duplicate-elements example traces `seen` and `duplicates` through seven values.
- Complete: per-language drafts and compatibility with legacy JavaScript drafts; unchanged old starters update without replacing user-written implementations.
- Passed: 159 standalone TypeScript starter/reference/alternative programs with strict diagnostics; app typecheck; production build; 29 unit tests.
- Passed: all 13 browser checks, including source rendering, wrapping, JSDoc/TypeScript switching and legacy draft migration. The 3 affected checks passed again after the JSDoc correction; all 214 JavaScript/TypeScript reference implementations passed their real Worker cases.
- Passed: JSDoc checking for 159 JavaScript starters/references/alternatives with checkJs, and reference Angular compilation for 18 guided exercises.
- Complete: desktop/mobile solution screenshots saved and reviewed.

- Passed: an additional browser regression verifies that mock-interview code resumes with its saved TypeScript language (14 distinct browser checks passed in total). The final production build and app typecheck passed after that compatibility adjustment.
