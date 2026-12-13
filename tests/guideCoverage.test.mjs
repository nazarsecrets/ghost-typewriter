import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

test('coverage rejects v1 and topics without provocations, and accepts current v2', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ghost-guide-'));
  try {
    for (const sub of ['tools', 'src', 'public']) mkdirSync(join(dir, sub));
    for (const file of ['tools/check-guide-coverage.mjs', 'src/topics.ts', 'src/writingGuideCopy.json']) copyFileSync(new URL(`../${file}`, import.meta.url), join(dir, file));
    const current = JSON.parse(readFileSync(new URL('../public/topics.json', import.meta.url), 'utf8'));
    for (const [manifest, expected] of [[{ version: 1, topics: [{ title: 'Old' }] }, 1], [{ version: 2, topics: [{ title: 'Missing provocation' }] }, 1], [current, 0]]) {
      writeFileSync(join(dir, 'public/topics.json'), JSON.stringify(manifest));
      const result = spawnSync(process.execPath, [join(dir, 'tools/check-guide-coverage.mjs')], { encoding: 'utf8' });
      assert.equal(result.status, expected, result.stderr);
      if (expected) assert.match(result.stderr, /version 2|no provocations/);
      else assert.match(result.stdout, /cover [1-9]\d* provocations/);
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
