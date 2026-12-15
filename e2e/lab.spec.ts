import { test, expect, Page } from '@playwright/test';
import { CHALLENGES } from '../src/app/data/challenges';
import { LESSONS } from '../src/app/data/lessons';
import * as ts from 'typescript';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
async function editor(page: Page, code: string) {
  await page.waitForFunction(() => !!(window as any).monaco?.editor.getModels().length);
  await page.evaluate((value) => {
    const sdk = (window as any).monaco;
    const models = sdk.editor.getModels().filter((m: any) => !m.isDisposed());
    models.at(-1).setValue(value);
  }, code);
}
async function run(page: Page, code: string) {
  await editor(page, code);
  await page.getByTestId('submit-solution').click();
  await expect(page.getByTestId('run-code')).toBeEnabled({ timeout: 20_000 });
}
test('all navigation routes render and fresh metrics start at zero', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/dashboard');
  await expect(page.locator('.stats .metric').first()).toHaveText('0%');
  for (const route of [
    'roadmap',
    'javascript',
    'typescript',
    'angular',
    'rxjs',
    'html-css',
    'testing',
    'challenges',
    'system-design',
    'visualizers',
    'big-o',
    'rxjs-playground',
    'questions',
    'flashcards',
    'mock-interviews',
    'behavioral',
    'english-coach',
    'planner',
    'notes',
    'bookmarks',
    'analytics',
    'settings',
  ]) {
    await page.goto('/' + route);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('main')).not.toBeEmpty();
  }
  expect(errors).toEqual([]);
});
test('real execution, persistence, syntax/runtime/timeout and incorrect answers', async ({
  page,
}) => {
  const c = CHALLENGES[0]!;
  await page.goto('/challenges/' + c.id);
  await run(page, c.optimized.code);
  await expect(page.locator('.result-summary')).toContainText('5 / 5 tests passed');
  await page.reload();
  await page.waitForFunction(() => !!(window as any).monaco?.editor.getModels().length);
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getValue()),
  ).toBe(c.optimized.code);
  await page.getByRole('button', { name: /Attempts/ }).click();
  await expect(page.locator('.attempt')).toHaveCount(1);
  await run(page, 'function solve(values: number[]): number[] { return []; }');
  await expect(page.locator('.result-summary')).not.toContainText('5 / 5');
  await run(page, 'function solve( {');
  await expect(page.locator('.results-panel')).toContainText('syntax-error');
  await run(page, 'function solve() { throw new Error("deliberate failure"); }');
  await expect(page.locator('.results-panel')).toContainText('runtime-error');
  await run(page, 'function solve() { while(true){} }');
  await expect(page.locator('.results-panel')).toContainText('timeout');
  await page.getByRole('button', { name: /Switch to light|theme|light mode/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
test('autosave survives leaving the editor before debounce completes', async ({ page }) => {
  const c = CHALLENGES[0]!;
  await page.goto('/challenges/' + c.id);
  const code = 'function solve(values) { return values; } // autosave';
  await editor(page, code);
  await page.getByRole('link', { name: 'Dashboard', exact: true }).click();
  await expect(page.locator('main h1')).toBeVisible();
  await page.goto('/challenges/' + c.id);
  await page.waitForFunction(() => !!(window as any).monaco?.editor.getModels().length);
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getValue()),
  ).toBe(code);
});
test('TypeScript diagnostics are independent of runtime tests', async ({ page }) => {
  const c =
    CHALLENGES.find((c) => c.id === 'generic-pluck') ??
    CHALLENGES.find((c) => c.category === 'typescript')!;
  await page.goto('/challenges/' + c.id);
  await run(page, 'function solve(values: string[]): number { return values; }');
  await expect(page.locator('.results-panel')).toContainText('type-error');
  await run(page, c.optimized.code);
  await expect(page.locator('.result-summary')).toContainText(
    c.tests.length + ' / ' + c.tests.length + ' tests passed',
  );
});
test('guided files save self-assessment without claiming compilation', async ({ page }) => {
  const c = CHALLENGES.find((c) => c.mode === 'guided')!;
  await page.goto('/challenges/' + c.id);
  await expect(page.getByTestId('run-code')).toBeDisabled();
  for (const check of await page.locator('.problem-body input[type=checkbox]').all())
    await check.check();
  await page.getByRole('button', { name: /Save guided|Save self|Save assessment/ }).click();
  await expect(page.locator('.run-notice')).toContainText('No Angular compilation');
  await page.reload();
  await page.getByRole('button', { name: /Attempts/ }).click();
  await expect(page.locator('.attempt')).toContainText('Guided self-assessment');
});
test('lesson state, quiz and notes persist', async ({ page }) => {
  const lesson = LESSONS[0]!;
  await page.goto('/lessons/' + lesson.id);
  await page.getByRole('button', { name: /Mark.*complete|Complete/ }).click();
  await page.getByLabel(/Personal lesson notes/i).fill('Explain lexical scope in my own words.');
  await page.getByRole('button', { name: /Save note/ }).click();
  await expect(page.locator('select').first()).toHaveValue('Completed');
  await page.reload();
  await expect(page.getByLabel(/Personal lesson notes/i)).toHaveValue(
    'Explain lexical scope in my own words.',
  );
  await expect(page.locator('select').first()).toHaveValue('Completed');
});
test('flashcard ratings persist and move a card out of the due queue', async ({ page }) => {
  await page.goto('/flashcards?limit=5');
  const first = await page.locator('.flash-card h2').innerText();
  await page.locator('.flash-card').click();
  await page.getByRole('button', { name: /Good/ }).click();
  await expect(page.locator('.flash-card h2')).not.toHaveText(first);
  await page.reload();
  await expect(page.locator('.flash-card h2')).not.toHaveText(first);
});
test('notes preview escapes HTML, search and edits persist', async ({ page }) => {
  await page.goto('/notes');
  await page.getByLabel('Title', { exact: true }).fill('A real practice note');
  await page.getByLabel('Tags (comma separated)').fill('angular, review');
  await page
    .getByLabel('Markdown', { exact: true })
    .fill('## Lesson\n<script>window.__unsafe=true</script>\n```ts\nconst value = 1;\n```');
  await page.getByRole('button', { name: 'Save note', exact: true }).click();
  await page.getByRole('button', { name: 'Preview', exact: true }).click();
  expect(await page.evaluate(() => (window as any).__unsafe)).toBeUndefined();
  await page.reload();
  await page.getByRole('button', { name: 'A real practice note', exact: true }).click();
  await expect(page.getByLabel('Markdown', { exact: true })).toHaveValue(/<script>/);
});
test('mock interview saves answers and produces an honest report', async ({ page }) => {
  await page.goto('/mock-interviews');
  await page.getByLabel('Interview preset').selectOption('6');
  await page.getByLabel('Difficulty', { exact: true }).selectOption('Medium');
  await page.getByRole('button', { name: 'Start interview', exact: true }).click();
  await page
    .getByLabel('Your answer', { exact: true })
    .fill(
      'My real example: I clarified the scope, evaluated options, and documented the decision.',
    );
  await page.getByLabel('Self-rating (1–5)').selectOption('3');
  await page.getByRole('button', { name: 'Finish and report' }).click();
  await expect(page.locator('main')).toContainText('1 /');
  await expect(page.locator('main')).toContainText('Theory scores are self-reported');
  await page.reload();
  await page.getByRole('button', { name: 'View report' }).first().click();
  await expect(page.locator('main')).toContainText('My real example:');
});
test('keyboard search, theme and mobile layouts', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByRole('button', { name: 'Search the lab' })).toBeVisible();
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('dialog').getByRole('textbox').fill('Two Sum');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/challenges\/two-sum/);
  await page.getByRole('button', { name: 'Toggle sidebar', exact: true }).first().click();
  await expect
    .poll(() => page.locator('.sidebar').evaluate((e) => e.getBoundingClientRect().width))
    .toBeLessThan(80);
  await page.getByRole('button', { name: 'Toggle sidebar', exact: true }).first().click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await expect(page.locator('.sidebar')).toHaveClass(/mobile-open/);
  await page.keyboard.press('Escape');
  await expect(page.locator('.sidebar')).not.toHaveClass(/mobile-open/);
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
  for (const route of [
    'dashboard',
    'challenges/two-sum',
    'visualizers',
    'questions',
    'mock-interviews',
    'notes',
    'settings',
  ]) {
    await page.goto('/' + route);
    await expect(page.locator('h1')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
    ).toBe(true);
  }
  await page.goto('/dashboard');
  await expect(page.locator('h1')).toBeVisible();
  expect(
    await page.locator('.hero-content').evaluate((e) => {
      const hero = e.closest('.hero').getBoundingClientRect();
      return e.getBoundingClientRect().right <= hero.right;
    }),
  ).toBe(true);
  await page.screenshot({ path: 'artifacts/mobile-dashboard.png', fullPage: true });
});
test('every reference function solution passes its real worker cases', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('/dashboard');
  const directory = resolve('dist/FrontendStudyLab/browser');
  const name = readdirSync(directory).find(
    (name) =>
      name.startsWith('worker-') &&
      name.endsWith('.js') &&
      readFileSync(resolve(directory, name), 'utf8').includes('Study runner input limit exceeded'),
  )!;
  expect(name).toBeTruthy();
  const rows = CHALLENGES.filter((c) => c.mode === 'function').flatMap((c) =>
    [
      ...(['basic', 'optimized'] as const).map((kind) => ({ label: kind, solution: c[kind] })),
      ...(c.variants ?? []).map((solution) => ({ label: solution.title, solution })),
    ].flatMap(({ label, solution }) => [
      {
        id: c.id + ':' + label + ':typescript',
        code: ts.transpileModule(solution.code, {
          compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
        }).outputText,
        tests: c.tests,
      },
      { id: c.id + ':' + label + ':javascript', code: solution.javascriptCode!, tests: c.tests },
    ]),
  );
  const results = await page.evaluate(
    async ({ name, json }) => {
      const rows = JSON.parse(json);
      const output: { id: string; status: string; failed: unknown[] }[] = [];
      for (const row of rows) {
        const result: any = await new Promise((resolve) => {
          const worker = new Worker('/' + name, { type: 'module' });
          const timeout = setTimeout(() => {
            worker.terminate();
            resolve({ status: 'timeout', results: [] });
          }, 3000);
          worker.onmessage = (e) => {
            clearTimeout(timeout);
            worker.terminate();
            resolve(e.data);
          };
          worker.onerror = (e) => {
            clearTimeout(timeout);
            worker.terminate();
            resolve({ status: 'worker-error', results: [], error: e.message });
          };
          worker.postMessage(row);
        });
        output.push({
          id: row.id,
          status: result.status,
          failed: result.results.filter((r: any) => !r.passed),
        });
      }
      return JSON.stringify(output);
    },
    { name, json: JSON.stringify(rows) },
  );
  expect(
    JSON.parse(results).filter(
      (r: { status: string; failed: unknown[] }) => r.status !== 'completed' || r.failed.length,
    ),
  ).toEqual([]);
});

test('typed starters, teaching solutions and wrapping work in both languages', async ({ page }) => {
  const c = CHALLENGES[0]!;
  await page.goto('/challenges/' + c.id);
  await expect(page.getByLabel('Editor language')).toHaveValue('typescript');
  await page.waitForFunction(() => !!(window as any).monaco?.editor.getModels().length);
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getValue()),
  ).toContain('function solve(input: number[]): number[]');
  await page.getByRole('button', { name: 'Reveal solution', exact: true }).click();
  await page.getByRole('button', { name: 'Reveal now', exact: true }).click();
  const reference = page.getByTestId('solution-code');
  await expect(reference).toContainText('function solve');
  expect((await reference.locator('.source').allTextContents()).join('\n')).toBe(
    c.optimized.code.trimEnd(),
  );
  await expect(reference).toContainText('new Set<number>()');
  await expect(reference.locator('.code-line')).toHaveCount(
    c.optimized.code.trimEnd().split('\n').length,
  );
  await expect(reference.locator('[data-token="keyword"]').first()).toBeVisible();
  await expect(page.locator('.solution-structure')).toContainText(['seen', 'duplicates']);
  await expect(page.locator('.solution-trace-step')).toHaveCount(7);
  await expect(page.locator('.solution-trace-step').last()).toContainText('[2, 3]');
  expect(
    await reference
      .locator('.source')
      .first()
      .evaluate((e) => getComputedStyle(e).whiteSpace),
  ).toBe('pre-wrap');
  await page.getByLabel('Editor language').selectOption('javascript');
  await expect(reference).toContainText('@param {number[]} input');
  await expect(reference).not.toContainText('input: number[]');
  await run(page, c.optimized.javascriptCode!);
  await expect(page.locator('.result-summary')).toContainText('5 / 5 tests passed');
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await reference.evaluate((e) => e.scrollWidth <= e.clientWidth + 1)).toBe(true);
  await page.screenshot({ path: 'artifacts/typed-solution-mobile.png', fullPage: true });
});
test('legacy JavaScript work is preserved when switching to typed starters', async ({ page }) => {
  const c = CHALLENGES[0]!;
  const legacy = 'function solve(input) { return [...new Set(input)]; }';
  await page.goto('/dashboard');
  await expect(page.locator('main h1')).toBeVisible();
  await page.evaluate(
    async ({ id, code }) => {
      await new Promise<void>((resolve, reject) => {
        const request = indexedDB.open('frontend-interview-lab', 1);
        request.onsuccess = () => {
          const database = request.result;
          const transaction = database.transaction('documents', 'readwrite');
          const store = transaction.objectStore('documents');
          const load = store.get('progress');
          load.onsuccess = () => {
            const progress = load.result ?? {
              version: 1,
              questionProgress: {},
              lessons: {},
              drafts: {},
              attempts: [],
              reviews: {},
              sessions: [],
              notes: [],
              bookmarks: [],
              stories: [],
              interviews: [],
              guidedCompleted: [],
            };
            progress.drafts[id] = code;
            store.put(progress, 'progress');
          };
          transaction.oncomplete = () => {
            database.close();
            resolve();
          };
          transaction.onerror = () => reject(transaction.error);
        };
        request.onerror = () => reject(request.error);
      });
    },
    { id: c.id, code: legacy },
  );
  await page.goto('/challenges/' + c.id);
  await expect(page.getByLabel('Editor language')).toHaveValue('javascript');
  await page.waitForFunction(() => !!(window as any).monaco?.editor.getModels().length);
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getValue()),
  ).toBe(legacy);
  await page.getByLabel('Editor language').selectOption('typescript');
  await expect(page.locator('.autosave')).toContainText('Auto-saved locally');
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getValue()),
  ).toBe(c.starter);
  await page.reload();
  await expect(page.getByLabel('Editor language')).toHaveValue('typescript');
  await page.waitForFunction(() => !!(window as any).monaco?.editor.getModels().length);
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getValue()),
  ).toBe(c.starter);
  await page.getByLabel('Editor language').selectOption('javascript');
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getValue()),
  ).toBe(legacy);
});

test('mock coding resumes with its saved TypeScript language', async ({ page }) => {
  await page.goto('/mock-interviews');
  await page.getByLabel('Theory questions').fill('0');
  await page.getByLabel('Theory questions').blur();
  await page.getByLabel('Code challenges').fill('1');
  await page.getByLabel('Code challenges').blur();
  await page.getByRole('button', { name: 'Start interview', exact: true }).click();
  await page.waitForFunction(() => !!(window as any).monaco?.editor.getModels().length);
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getLanguageId()),
  ).toBe('typescript');
  const code = 'function solve(input: number[]): number[] { return []; }';
  await editor(page, code);
  await page.getByRole('button', { name: 'Back to setup' }).click();
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  await page.waitForFunction(() => !!(window as any).monaco?.editor.getModels().length);
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getLanguageId()),
  ).toBe('typescript');
  expect(
    await page.evaluate(() => (window as any).monaco.editor.getModels().at(-1).getValue()),
  ).toBe(code);
});
