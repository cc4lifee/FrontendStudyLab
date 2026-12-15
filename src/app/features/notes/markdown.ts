export interface MarkdownBlock {
  kind: 'heading' | 'paragraph' | 'code';
  text: string;
}
export function markdownBlocks(text: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  let code = false;
  let buffer: string[] = [];
  for (const line of text.split('\n')) {
    if (line.startsWith('```')) {
      if (code) blocks.push({ kind: 'code', text: buffer.join('\n') });
      buffer = [];
      code = !code;
    } else if (code) buffer.push(line);
    else if (line.trim())
      blocks.push({
        kind: line.startsWith('#') ? 'heading' : 'paragraph',
        text: line.startsWith('#') ? line.replace(/^#+\s*/, '') : line,
      });
  }
  if (code && buffer.length) blocks.push({ kind: 'code', text: buffer.join('\n') });
  return blocks;
}
