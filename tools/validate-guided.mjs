import { readFileSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
import { performCompilation } from '@angular/compiler-cli';
const require = createRequire(import.meta.url);
const exports = {};
// This evaluates this repository's static content module, never submitted user code.
vm.runInNewContext(
  ts.transpileModule(readFileSync('src/app/data/challenges.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText,
  { exports, require },
);
const root = resolve('.angular/guided-validation');
rmSync(root, { recursive: true, force: true });
mkdirSync(root, { recursive: true });
let failures = 0;
let checked = 0;
for (const challenge of exports.CHALLENGES.filter((c) => c.mode === 'guided')) {
  const files = challenge.optimized.files;
  const directory = resolve(root, challenge.id);
  mkdirSync(directory, { recursive: true });
  for (const [name, code] of Object.entries(files)) writeFileSync(resolve(directory, name), code);
  const rootNames = Object.keys(files)
    .filter((name) => name.endsWith('.ts'))
    .map((name) => resolve(directory, name));
  if (!rootNames.length) continue;
  const compilation = performCompilation({
    rootNames,
    options: {
      noEmit: true,
      strict: true,
      strictTemplates: true,
      skipLibCheck: true,
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      experimentalDecorators: true,
    },
  });
  const errors = compilation.diagnostics.filter((d) => d.category === ts.DiagnosticCategory.Error);
  checked++;
  if (errors.length) {
    failures++;
    console.log(challenge.title);
    for (const error of errors)
      console.log(ts.flattenDiagnosticMessageText(error.messageText, '\n'));
  }
}
console.log(
  `Guided reference compilation: ${checked - failures}/${checked} passed. This checks reference files, not user submissions or API connectivity.`,
);
process.exitCode = failures ? 1 : 0;
