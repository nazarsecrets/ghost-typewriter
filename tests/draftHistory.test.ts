import { test } from 'node:test';
import assert from 'node:assert/strict';
import { draftWithHistory, recordHandoff, draftState } from '../src/draftHistory';
import { parseBackup, type Draft } from '../src/drafts';
import { summarize, weekOf } from '../tools/ledger.mjs';
const now = '2026-12-13T12:00:10Z';
const createdAt = '2026-12-13T12:00:00Z';
const base: Draft = { id: 'one', title: 'Title', content: '', updatedAt: createdAt };

test('first prose and later-session continuation require real writing, not a reopen', () => {
  const started = draftWithHistory({ ...base, content: 'First word' }, base, { createdAt }, now, 'session-a');
  assert.equal(started.firstWordAt, now); assert.equal(started.ghostReadings, 0);
  const reopened = draftWithHistory(started, started, undefined, now, 'session-b');
  assert.equal(reopened.continuedAt, undefined);
  const continued = draftWithHistory({ ...started, content: 'Changed words' }, started, undefined, now, 'session-b');
  assert.equal(continued.continuedAt, now);
  assert.equal(continued.firstWordAt, now);
  const legacy = draftWithHistory({ ...base, content: 'Earlier' }, { ...base, content: 'Earlier' }, undefined, now, 'session-b');
  assert.equal(legacy.createdAt, undefined); assert.equal(legacy.firstWordAt, undefined);
});
test('handoffs and counts round trip in backup, with factual per-draft copy', () => {
  const history = recordHandoff({ createdAt, ghostReadings: 2 }, 'linkedin', now);
  const draft = { ...base, ...history };
  assert.match(draftState(draft), /Copied for LinkedIn/);
  assert.doesNotMatch(draftState(draft), /published/i);
  assert.deepEqual(parseBackup(JSON.stringify({ version: 1, exportedAt: now, drafts: [draft] })), [draft]);
  assert.throws(() => parseBackup(JSON.stringify({ version: 1, exportedAt: now, drafts: [{ ...draft, ghostReadings: -1 }] })));
});
test('weekly ledger deduplicates handoffs, separates unknown history and excludes reopen-only continuation', () => {
  const draft = { ...base, createdAt, firstWordAt: now, lastWritingSession: 'a', ...recordHandoff(recordHandoff({}, 'medium', now), 'file', now) };
  const summary = summarize([draft, { ...base, id: 'legacy' }]);
  assert.equal(weekOf('2026-12-13T12:00:00Z'), '2026-12-07');
  assert.deepEqual(summary.weeks, [{ week: '2026-12-07', pieces: 1, topic: 0, blank: 1, unknown: 0 }]);
  assert.equal(summary.entries.unknown, 1); assert.equal(summary.continued, 0); assert.equal(summary.eligible, 1);
  assert.equal(summary.medianFirstWordSeconds, 10);
});
