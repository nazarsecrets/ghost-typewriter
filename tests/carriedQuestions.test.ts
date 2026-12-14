import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initialGhost, keepQuestion } from '../src/ghostModel';
import { parseBackup } from '../src/drafts';
import { publishingContent } from '../src/publishing';
test('keeping a question appends Park, preserves prose, is idempotent and validates provenance', () => {
  const at = '2026-12-14T12:00:00Z';
  const state = { ...initialGhost(false), park: 'My next thought' };
  const kept = keepQuestion(state, 'Which evidence is missing?', at);
  assert.equal(kept.park, 'My next thought\n\nWhich evidence is missing?');
  assert.equal(keepQuestion(kept, 'Which evidence is missing?'), kept);
  assert.deepEqual(kept.keptQuestions, [{ from: 'ghost', question: 'Which evidence is missing?', keptAt: at }]);
  const draft = { id: 'a', title: 'Title', content: 'Untouched prose', updatedAt: at, ghost: kept };
  const raw = (d: unknown) => JSON.stringify({ version: 1, exportedAt: at, drafts: [d] });
  assert.deepEqual(parseBackup(raw(draft)), [draft]);
  assert.equal(publishingContent(draft.title, [draft.content], 'medium'), '# Title\n\nUntouched prose');
  assert.throws(() => parseBackup(raw({ ...draft, ghost: { ...kept, keptQuestions: [{ from: 'author', question: 'No', keptAt: at }] } }))); 
});
