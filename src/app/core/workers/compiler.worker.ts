/// <reference lib="webworker" />
import * as ts from 'typescript';
interface Request {
  code: string;
  base: string;
}
const libraries = new Map<string, string>();
let loaded: Promise<void> | undefined;
async function loadLibraries(base: string): Promise<void> {
  const pending = new Set<string>();
  async function load(name: string): Promise<void> {
    name = name.toLowerCase();
    if (pending.has(name)) return;
    pending.add(name);
    const response = await fetch(new URL(name, base));
    if (!response.ok) throw new Error('TypeScript library could not load: ' + name);
    const text = await response.text();
    libraries.set('/' + name, text);
    const references = ts.preProcessFile(text).libReferenceDirectives;
    await Promise.all(references.map((reference) => load('lib.' + reference.fileName + '.d.ts')));
  }
  await load('lib.es2022.full.d.ts');
}
addEventListener('message', async (event: MessageEvent<Request>) => {
  const { code, base } = event.data;
  try {
    loaded ??= loadLibraries(base);
    await loaded;
    const sources = new Map(libraries);
    sources.set('/solution.ts', code + '\nexport {};');
    const options: ts.CompilerOptions = {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      strict: true,
      noEmit: true,
      skipLibCheck: true,
    };
    const host: ts.CompilerHost = {
      getSourceFile: (name, version) => {
        const text = sources.get(name);
        return text === undefined ? undefined : ts.createSourceFile(name, text, version, true);
      },
      getDefaultLibFileName: () => '/lib.es2022.full.d.ts',
      writeFile: () => undefined,
      getCurrentDirectory: () => '/',
      getCanonicalFileName: (name) => name,
      useCaseSensitiveFileNames: () => true,
      getNewLine: () => '\n',
      fileExists: (name) => sources.has(name),
      readFile: (name) => sources.get(name),
      directoryExists: () => true,
      getDirectories: () => [],
    };
    const program = ts.createProgram(['/solution.ts'], options, host);
    const diagnostics = ts
      .getPreEmitDiagnostics(program)
      .filter((item) => item.file?.fileName === '/solution.ts' || !item.file)
      .map((item) => {
        const position =
          item.file && item.start !== undefined
            ? item.file.getLineAndCharacterOfPosition(item.start)
            : undefined;
        return {
          code: item.code,
          message:
            'TS' +
            item.code +
            (position
              ? ' · line ' + (position.line + 1) + ', column ' + (position.character + 1)
              : '') +
            ': ' +
            ts.flattenDiagnosticMessageText(item.messageText, ' '),
        };
      });
    const output = ts.transpileModule(code, {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
      reportDiagnostics: true,
    });
    postMessage({
      code: output.outputText,
      diagnostics,
      syntax: diagnostics.some((item) => item.code < 2000),
    });
  } catch (error) {
    loaded = undefined;
    postMessage({
      code: '',
      diagnostics: [{ code: 0, message: error instanceof Error ? error.message : String(error) }],
      syntax: false,
    });
  }
});
