#!/usr/bin/env node
// Local only: reads a downloaded backup; never sends text or identifiers.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseBackup } from '../src/drafts.ts';

export function weekOf(iso) {
  const date = new Date(iso);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
  return date.toISOString().slice(0, 10);
}
export function summarize(drafts) {
  const weeks = new Map();
  const entries = { topic: 0, blank: 0, unknown: 0 };
  const latencies = [];
  let continued = 0, eligible = 0, knownReadings = 0, readings = 0;
  for (const d of drafts) {
    const entry = d.createdAt ? (d.topic ? 'topic' : 'blank') : 'unknown';
    entries[entry]++;
    if (d.createdAt && d.firstWordAt) {
      const seconds = (Date.parse(d.firstWordAt) - Date.parse(d.createdAt)) / 1000;
      if (seconds >= 0) latencies.push(seconds);
    }
    if (d.firstWordAt && d.lastWritingSession) { eligible++; if (d.continuedAt) continued++; }
    if (d.ghostReadings !== undefined) { knownReadings++; readings += d.ghostReadings; }
    const events = d.handoffs?.length ? d.handoffs.map(h => h.at) : d.exportedAt ? [d.exportedAt] : [];
    for (const date of new Set(events.map(weekOf))) {
      if (!weeks.has(date)) weeks.set(date, { ids: new Set(), topic: 0, blank: 0, unknown: 0 });
      const week = weeks.get(date);
      if (!week.ids.has(d.id)) { week.ids.add(d.id); week[entry]++; }
    }
  }
  const sorted = [...latencies].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return { drafts: drafts.length, entries, weeks: [...weeks].sort(([a], [b]) => a.localeCompare(b)).map(([week, row]) => ({ week, pieces: row.ids.size, topic: row.topic, blank: row.blank, unknown: row.unknown })), firstWordSamples: latencies.length,
    medianFirstWordSeconds: sorted.length ? (sorted[middle] + sorted[Math.floor((sorted.length - 1) / 2)]) / 2 : null,
    continued, eligible, continuedPercent: eligible ? continued / eligible * 100 : null, readings, knownReadings };
}
export function report(result) {
  const rows = ['Private draft ledger (this backup only; weeks start Monday, UTC)', '', 'Distinct manuscripts copied or downloaded per week:'];
  if (!result.weeks.length) rows.push('No recorded handoffs.');
  for (const row of result.weeks) rows.push(`${row.week}: ${row.pieces} (topic ${row.topic}, blank ${row.blank}, unknown ${row.unknown})`);
  rows.push('', `Draft entry: topic ${result.entries.topic}, blank ${result.entries.blank}, unknown ${result.entries.unknown}`,
    `Median entry to first word: ${result.medianFirstWordSeconds === null ? 'unknown' : `${result.medianFirstWordSeconds.toFixed(1)} seconds`} (${result.firstWordSamples} known samples)`,
    `Continued in a later writing session: ${result.continued} of ${result.eligible}${result.continuedPercent === null ? '' : ` (${result.continuedPercent.toFixed(1)}%)`}`,
    `Successful Ghost readings: ${result.readings} across ${result.knownReadings} drafts with recorded counts`, '',
    'Handoffs are not confirmed publications. Repeat handoffs count once per draft per week.',
    'Earlier drafts have unknown creation/first-word/session history. No dates are inferred.',
    'A later writing session means a new app load followed by a prose edit, not just reopening a draft.',
    'Deleted drafts and activity outside this backup are unavailable. Today visits and topic rotations are not recorded.');
  return rows.join('\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (!process.argv[2]) throw new Error('Usage: npm run ledger -- path/to/ghostwriter-drafts-YYYY-MM-DD.json');
    console.log(report(summarize(parseBackup(readFileSync(process.argv[2], 'utf8')))));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
