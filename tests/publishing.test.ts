import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publishingContent, linkedInCount } from '../src/publishing';

test('publishing excludes private notes and LinkedIn removes Markdown while keeping line breaks', () => {
  const paragraphs = ['**An argument**\nwith a soft line', '# A heading\n\n*another thought*'];
  assert.equal(publishingContent('Title', paragraphs, 'medium'), '# Title\n\n**An argument**\nwith a soft line\n\n# A heading\n\n*another thought*');
  assert.equal(publishingContent('Title', paragraphs, 'linkedin'), 'Title\n\nAn argument\nwith a soft line\n\nA heading\n\nanother thought');
});
test('character count includes line breaks and Unicode code points, reports overflow without truncation', () => {
  assert.equal(linkedInCount('😀\nA'), '3 of 3,000 characters');
  assert.equal(linkedInCount('a'.repeat(3001)), '3,001 of 3,000 characters · 1 over the limit');
  assert.equal(publishingContent('Title', ['a'.repeat(4000)], 'linkedin').length, 4007);
});
