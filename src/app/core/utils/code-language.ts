const LANGUAGE_ALIASES: Readonly<Record<string, string>> = {
  js: 'javascript',
  jsx: 'javascript',
  ts: 'typescript',
  tsx: 'typescript',
  text: 'plaintext',
  txt: 'plaintext',
  plain: 'plaintext',
  sh: 'shell',
  bash: 'shell',
  zsh: 'shell',
  py: 'python',
  md: 'markdown',
  yml: 'yaml',
};
const LANGUAGES = new Set([
  'javascript',
  'typescript',
  'html',
  'css',
  'scss',
  'json',
  'jsonc',
  'markdown',
  'python',
  'shell',
  'sql',
  'xml',
  'yaml',
  'plaintext',
]);

export function normalizeCodeLanguage(value: string): string {
  const name = value.trim().toLowerCase().split(/\s+/)[0] ?? '';
  const language = LANGUAGE_ALIASES[name] ?? name;
  return LANGUAGES.has(language) ? language : 'plaintext';
}
