import { normalizeCodeLanguage } from '../../core/utils/code-language';

export interface MarkdownBlock {
  kind: 'heading' | 'paragraph' | 'code';
  text: string;
  language?: string;
}
export function markdownBlocks(text: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  let code = false;
  let language = 'plaintext';
  let buffer: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (line.startsWith('```')) {
      if (code) blocks.push({ kind: 'code', text: buffer.join('\n'), language });
      else language = normalizeCodeLanguage(line.slice(3));
      buffer = [];
      code = !code;
    } else if (code) buffer.push(line);
    else if (line.trim())
      blocks.push({
        kind: line.startsWith('#') ? 'heading' : 'paragraph',
        text: line.startsWith('#') ? line.replace(/^#+\s*/, '') : line,
      });
  }
  if (code && buffer.length) blocks.push({ kind: 'code', text: buffer.join('\n'), language });
  return blocks;
}
