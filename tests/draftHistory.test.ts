import { test } from 'node:test';
import assert from 'node:assert/strict';
import { draftWithHistory, recordHandoff, draftState } from '../src/draftHistory';
import { parseBackup, type Draft } from '../src/drafts';
import { summarize, weekOf, report } from '../tools/ledger.mjs';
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
test('ledger splits first-word time by week and entry, and counts continuation only once a draft has had time', () => {
  const at = (day: number, sec = 0) => new Date(Date.parse('2026-12-14T09:00:00Z') + day * 86400000 + sec * 1000).toISOString();
  const topic = { id: 't', title: 'T', tag: 'Process', origin: 'curated', category: 'Evergreen', teaser: '' } as const;
  const make = (id: string, day: number, sec: number, extra: Partial<Draft> = {}): Draft => ({ ...base, id, content: 'Words', createdAt: at(day), firstWordAt: at(day, sec), updatedAt: at(day, sec), lastWritingSession: id, ...extra });
  const drafts = [make('a', 0, 20, { topic, continuedAt: at(2) }), make('b', 1, 40), make('c', 8, 60, { topic }), make('d', 13, 90, { updatedAt: at(13, 90) })];
  const s = summarize(drafts);
  assert.deepEqual(s.firstWordByWeek, [{ week: '2026-12-14', samples: 2, medianSeconds: 30 }, { week: '2026-12-21', samples: 2, medianSeconds: 75 }]);
  assert.deepEqual(s.firstWordByEntry, { topic: { samples: 2, medianSeconds: 40 }, blank: { samples: 2, medianSeconds: 65 } });
  assert.equal(s.eligible, 4); assert.equal(s.matureEligible, 3); assert.equal(s.matureContinued, 1);
  assert.match(report(s), /too few to compare \(3 each needed\)/);
  assert.match(report(s), /2026-12-21: 75\.0 seconds \(2 samples\)/);
});

test('local departures and confirmed publications survive validated backup', () => {
  const d = { ...base, createdAt, leftBeforeWordAt: now, publicationAskedAt: now, publications: [{ via: 'medium' as const, at: now, url: 'https://medium.com/example' }] };
  const restored = parseBackup(JSON.stringify({ version: 1, exportedAt: now, drafts: [d] }));
  assert.deepEqual(restored, [d]);
  const stats = summarize(restored);
  assert.equal(stats.failedStarts, 1); assert.equal(stats.observedStarts, 1); assert.equal(stats.confirmedPublications, 1);
  assert.match(draftState(d), /Published on Medium/);
  assert.throws(() => parseBackup(JSON.stringify({ version: 1, exportedAt: now, drafts: [{ ...d, publications: [{ via: 'medium', at: now, url: 'javascript:alert(1)' }] }] })));
});
