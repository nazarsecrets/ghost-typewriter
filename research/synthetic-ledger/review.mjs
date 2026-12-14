#!/usr/bin/env node
// Synthetic sensitivity checks, not a user study or outcome measurement.
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PERSONAS, simulate, study } from './simulate.mjs';
import { parseBackup } from '../../src/drafts.ts';
import { summarize } from '../../tools/ledger.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const stored = JSON.parse(readFileSync(join(here, 'results.json'), 'utf8'));
if (JSON.stringify(study()) !== JSON.stringify(stored.results)) throw new Error('Stored synthetic results do not reproduce.');
const output = { synthetic: true, reviewedAt: '2026-12-14', exactReproduction: true, runsPerPersonaPerHorizon: 2000, sampleBackups: [], horizonCoverage: [] };
const reports = ['SYNTHETIC BACKUPS ONLY — no real-use outcomes or publications established.'];
for (const [index, persona] of PERSONAS.entries()) {
  const file = `research/synthetic-ledger/backups/${persona.id}.json`;
  const backup = JSON.parse(readFileSync(join(root, file), 'utf8'));
  if (backup.synthetic !== true) throw new Error('Expected an explicitly synthetic backup.');
  const summary = summarize(parseBackup(JSON.stringify(backup)));
  const cli = spawnSync('npm', ['run', 'ledger', '--', file], { cwd: root, encoding: 'utf8' });
  if (cli.status !== 0) throw new Error(cli.stderr || 'Ledger CLI failed.');
  reports.push(`\n=== ${persona.label} (synthetic) ===\n${cli.stdout}`);
  output.sampleBackups.push({ persona: persona.label, file, ...summary });
  for (const days of [14, 42, 56]) {
    let sufficient = 0;
    for (let run = 0; run < 2000; run++) {
      const drafts = simulate(persona, days, 1000 * (index + 1) + run).drafts;
      const topic = drafts.filter(d => d.createdAt && d.firstWordAt && d.topic).length;
      const blank = drafts.filter(d => d.createdAt && d.firstWordAt && !d.topic).length;
      if (topic >= 3 && blank >= 3) sufficient++;
    }
    output.horizonCoverage.push({ persona: persona.label, days, runsWithThreeTimedStartsPerEntryPercent: Math.round(sufficient / 2000 * 100) });
  }
}
writeFileSync(join(here, 'review-results.json'), JSON.stringify(output, null, 2) + '\n');
writeFileSync(join(here, 'review-ledger-output.txt'), reports.join('\n') + '\n');
console.log('Exact reproduction confirmed; all five synthetic backups passed the parser and npm run ledger.');
console.log(JSON.stringify(output.horizonCoverage, null, 2));
