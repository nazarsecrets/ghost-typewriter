import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeDrafts, parseBackup, restoreParagraphs, retainDraftTimestamp, type Draft } from '../src/drafts';
import { initialGhost } from '../src/ghostModel';

const draft: Draft = { id: 'one', title: 'Blank lines', content: 'First\n\ninside\n\nLast', paragraphs: ['First\n\ninside', 'Last'], activeParagraph: 1, updatedAt: '2026-12-13T10:00:00Z', ghost: initialGhost(false), notes: { Memory: 'A note' }, guideChecks: ['Memory'] };
const backup = (drafts: Draft[]) => JSON.stringify({ version: 1, exportedAt: '2026-12-13T11:00:00Z', drafts });
test('backup round trip preserves Shift+Enter blank lines, active paragraph and all drafts', () => {
  const all = [draft, { ...draft, id: 'two', title: 'Second' }];
  const restored = mergeDrafts([], parseBackup(backup(all)));
  assert.deepEqual(restored.drafts, all);
  assert.deepEqual(restoreParagraphs(restored.drafts[0]), { paragraphs: ['First\n\ninside', 'Last'], activeParagraph: 1 });
});
test('legacy fallback and bounds', () => {
  assert.deepEqual(restoreParagraphs({ ...draft, paragraphs: undefined, activeParagraph: undefined }), { paragraphs: ['First', 'inside', 'Last'], activeParagraph: 0 });
  assert.equal(restoreParagraphs({ ...draft, activeParagraph: 999 }).activeParagraph, 1);
});
test('merge keeps newer local and equal copies, imports newer backup and new ids', () => {
  const newer = { ...draft, id: 'two', updatedAt: '2026-12-13T12:00:00Z' };
  const local = [draft, { ...newer, updatedAt: '2026-12-13T09:00:00Z' }];
  const result = mergeDrafts(local, [draft, newer, { ...draft, id: 'three' }]);
  assert.equal(result.restored, 2); assert.equal(result.kept, 1);
  assert.equal(result.drafts.find(d => d.id === 'two')?.updatedAt, newer.updatedAt);
  assert.equal(mergeDrafts([newer], [draft, { ...newer, updatedAt: draft.updatedAt }]).kept, 1);
});
test('invalid envelopes and malformed nested draft state reject the entire import', () => {
  for (const value of [null, {}, { version: 2, drafts: [] }, { version: 1, exportedAt: 'bad', drafts: [] }]) assert.throws(() => parseBackup(JSON.stringify(value)));
  for (const invalid of [{ ...draft, updatedAt: 'bad' }, { ...draft, paragraphs: [4] }, { ...draft, activeParagraph: -1 }, { ...draft, ghost: {} }, { ...draft, topic: { origin: 'source-backed' } }, { ...draft, notes: { Memory: 3 } }]) {
    assert.throws(() => parseBackup(backup([draft, { ...invalid, id: 'bad' } as Draft])));
  }
  assert.throws(() => parseBackup(backup([draft, draft])));
});

test('preserving an unchanged active draft does not make it newer than a backup', () => {
  const preserved = retainDraftTimestamp({ ...draft, updatedAt: '2026-12-13T14:00:00Z' }, draft);
  assert.equal(preserved.updatedAt, draft.updatedAt);
  const incoming = { ...draft, content: 'New words', paragraphs: ['New words'], activeParagraph: 0, updatedAt: '2026-12-13T12:00:00Z' };
  assert.equal(mergeDrafts([preserved], [incoming]).restored, 1);
  assert.equal(retainDraftTimestamp({ ...draft, title: 'Edited', updatedAt: incoming.updatedAt }, draft).updatedAt, incoming.updatedAt);
});
