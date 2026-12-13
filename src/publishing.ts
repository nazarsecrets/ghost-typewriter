// Publishing handoffs contain manuscript prose only; private guide notes stay
// in file exports. Plain text removes common Markdown formatting, not prose.
export function plainText(text: string): string {
  return text.replace(/\r\n?/g, '\n')
    .replace(/^[ \t]*```[^\n]*\n?/gm, '')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
    .replace(/^[ \t]{0,3}#{1,6}[ \t]+/gm, '')
    .replace(/^[ \t]*>[ \t]?/gm, '')
    .replace(/^[ \t]*[-*+][ \t]+/gm, '• ')
    .replace(/(\*\*|__)([\s\S]*?)\1/g, '$2')
    .replace(/([*_])([^\n]*?)\1/g, '$2')
    .replace(/~~([^\n]*?)~~/g, '$1').replace(/`([^`\n]+)`/g, '$1');
}
export function publishingContent(title: string, paragraphs: string[], format: 'medium' | 'linkedin') {
  const heading = title.trim() || 'Untitled manuscript';
  const body = paragraphs.join('\n\n');
  return format === 'medium' ? `# ${heading}\n\n${body}`.trimEnd() : plainText(`${heading}\n\n${body}`).trimEnd();
}
export function linkedInCount(text: string) {
  const count = Array.from(text).length;
  return `${count.toLocaleString('en-US')} of 3,000 characters${count > 3000 ? ` · ${(count - 3000).toLocaleString('en-US')} over the limit` : ''}`;
}
