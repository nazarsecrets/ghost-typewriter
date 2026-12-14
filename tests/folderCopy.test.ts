import test from 'node:test';
import assert from 'node:assert/strict';
import { draftFileName, draftMarkdown } from '../src/folderCopy';

test('folder copies get a readable, stable file name per draft', () => {
  assert.equal(draftFileName({ id: 'draft-1a2b3c4d5e', title: 'The prototype became the specification!' }), 'the-prototype-became-the-specification--draft1a2.md');
  assert.equal(draftFileName({ id: 'x', title: '' }), 'untitled-manuscript--x.md');
  assert.equal(draftFileName({ id: '???', title: '***' }), 'untitled--draft.md');
  // A rename keeps the same ID suffix, which is how the old file is replaced.
  assert.equal(draftFileName({ id: 'abc', title: 'One' }).split('--')[1], draftFileName({ id: 'abc', title: 'Two' }).split('--')[1]);
});
test('folder copies match Download Markdown: title, manuscript, guide notes', () => {
  assert.equal(draftMarkdown({ title: 'T', content: 'One.\n\nTwo.' }), '# T\n\nOne.\n\nTwo.\n');
  assert.equal(draftMarkdown({ title: '', content: 'Body', notes: { Memory: 'A time', Tension: ' ' } }), '# Untitled manuscript\n\nBody\n\n## Guide notes\n\n### Memory\n\nA time\n');
});
