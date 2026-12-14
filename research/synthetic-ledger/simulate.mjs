#!/usr/bin/env node
// SYNTHETIC research only. Generates seeded, made-up writing histories for five
// assumed writer personas, runs them through the real backup parser and ledger,
// and estimates how often a two-week ledger reaches the same verdict as the
// persona's long-run truth. Nothing here is evidence about real writers.
//
//   node --import tsx research/synthetic-ledger/simulate.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseBackup } from '../../src/drafts.ts';
import { summarize, report } from '../../tools/ledger.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const START = Date.parse('2026-12-14T00:00:00Z'); // a Monday, so weeks align with the ledger
const DAY = 86400000;
const RUNS = 2000;

// Assumed behaviour, not measured. Latency medians are seconds from opening a
// draft to its first word; sigma is the lognormal spread.
export const PERSONAS = [
  { id: 'seasoned-steady', label: 'Seasoned · steady', sessionDay: .6, newDraft: .35, topic: .5, latency: { topic: 25, blank: 45 }, sigma: .8, noWord: .05, finish: .6, sessionsToFinish: 3, repeatHandoff: .3, query: .4, legacy: 0 },
  { id: 'seasoned-blank', label: 'Seasoned · blank page', sessionDay: .5, newDraft: .4, topic: .15, latency: { topic: 30, blank: 20 }, sigma: .7, noWord: .05, finish: .55, sessionsToFinish: 2.5, repeatHandoff: .2, query: .1, legacy: 0 },
  { id: 'novice-topic', label: 'Novice · topic-led', sessionDay: .4, newDraft: .5, topic: .85, latency: { topic: 50, blank: 150 }, sigma: 1, noWord: .2, finish: .3, sessionsToFinish: 4, repeatHandoff: .1, query: .8, legacy: 0 },
  { id: 'novice-sporadic', label: 'Novice · sporadic', sessionDay: .2, newDraft: .6, topic: .6, latency: { topic: 70, blank: 140 }, sigma: 1.1, noWord: .3, finish: .2, sessionsToFinish: 3, repeatHandoff: 0, query: .3, legacy: 0 },
  { id: 'returning-legacy', label: 'Returning · legacy drafts', sessionDay: .55, newDraft: .25, topic: .5, latency: { topic: 30, blank: 50 }, sigma: .8, noWord: .05, finish: .5, sessionsToFinish: 3, repeatHandoff: .2, query: .3, legacy: 4 },
];

function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const iso = ms => new Date(ms).toISOString();
const TOPIC = { id: 'synthetic-topic', title: 'Synthetic prompt', tag: 'Process', origin: 'curated', category: 'Evergreen', teaser: 'Synthetic' };

/** One persona's history over `days`. Returns backup drafts plus ground-truth
 * events the ledger never sees (starts abandoned before the first word). */
export function simulate(p, days, seed, alternate = false) {
  const r = rng(seed);
  const drafts = [], open = [];
  let stalls = 0, n = 0;
  const words = () => 'Synthetic words.';
  for (let i = 0; i < p.legacy; i++) { // drafts saved before P1-3 history existed
    const d = { id: `legacy-${i}`, title: 'Earlier draft', content: words(), updatedAt: iso(START - (i + 3) * DAY) };
    drafts.push(d); open.push({ d, sessions: 2, target: Math.max(1, Math.round(p.sessionsToFinish)), finishes: r() < p.finish, legacy: true });
  }
  for (let day = 0; day < days; day++) {
    if (r() >= p.sessionDay) continue;
    const t = START + day * DAY + (8 + r() * 14) * 3600000;
    const session = `s-${day}`;
    const live = open.filter(o => !o.done);
    if (!live.length || r() < p.newDraft) {
      const coin = r() < p.topic ? 'topic' : 'blank';
      const entry = alternate ? (day % 2 ? 'blank' : 'topic') : coin;
      if (r() < p.noWord) { stalls++; continue; } // empty drafts are never saved
      const latency = p.latency[entry] * Math.exp(p.sigma * normal(r));
      const d = { id: `d-${n++}`, title: '', content: words(), updatedAt: iso(t + latency * 1000), createdAt: iso(t), firstWordAt: iso(t + latency * 1000), lastWritingSession: session, ghostReadings: 0, ...(entry === 'topic' ? { topic: TOPIC } : {}) };
      drafts.push(d); open.push({ d, sessions: 1, target: Math.max(1, Math.round(-Math.log(1 - r()) * p.sessionsToFinish)), finishes: r() < p.finish, entry, latency, day });
      continue;
    }
    const o = live[live.length - 1]; // pick up the most recent open draft
    o.sessions++;
    const d = o.d;
    if (d.lastWritingSession !== session) { if (!o.legacy || d.lastWritingSession) d.continuedAt ??= iso(t); d.lastWritingSession = session; }
    d.updatedAt = iso(t);
    if (r() < p.query) d.ghostReadings = (d.ghostReadings ?? 0) + 1;
    if (o.finishes && o.sessions >= o.target) {
      const via = r() < .5 ? 'medium' : r() < .5 ? 'linkedin' : 'file';
      d.handoffs = [{ at: iso(t + 600000), via }];
      if (r() < p.repeatHandoff) d.handoffs.push({ at: iso(t + 900000), via: 'clipboard' });
      d.publishedVia = [...new Set(d.handoffs.map(h => h.via))];
      d.exportedAt = d.handoffs.at(-1).at;
      o.done = true;
    }
  }
  return { drafts, stalls, open };
}

const median = xs => { if (!xs.length) return null; const s = [...xs].sort((a, b) => a - b), m = Math.floor(s.length / 2); return (s[m] + s[Math.floor((s.length - 1) / 2)]) / 2; };

/** The protocol's three health rules (docs/proving-the-core.md §1), applied to
 * a two-week ledger, with latency split by week as the rule requires. */
export function verdict(drafts) {
  const s = summarize(drafts);
  const week2 = iso(START + 7 * DAY).slice(0, 10);
  const lat = (from, to) => median(drafts.filter(d => d.createdAt && d.firstWordAt && Date.parse(d.createdAt) >= from && Date.parse(d.createdAt) < to).map(d => (Date.parse(d.firstWordAt) - Date.parse(d.createdAt)) / 1000));
  const w1 = lat(START, START + 7 * DAY), w2 = lat(START + 7 * DAY, START + 14 * DAY);
  return {
    handoff: s.weeks.some(w => w.week === week2 && w.pieces > 0),
    handoffEither: s.weeks.some(w => w.pieces > 0),
    startingMedianOnly: s.medianFirstWordSeconds === null ? null : s.medianFirstWordSeconds < 60,
    comingDecided: s.eligible >= 5 ? s.continued / s.eligible >= .5 : null,
    ...(() => { // continuation counted only for drafts with 3+ days left to be continued
      const asOf = Math.max(...drafts.map(d => Date.parse(d.updatedAt)));
      const mature = drafts.filter(d => d.firstWordAt && d.lastWritingSession && Date.parse(d.firstWordAt) <= asOf - 3 * DAY);
      return { comingMature: mature.length ? mature.filter(d => d.continuedAt).length / mature.length >= .5 : null, matureEligible: mature.length };
    })(),
    coming: s.eligible ? s.continued / s.eligible >= .5 : null,
    starting: s.medianFirstWordSeconds === null ? null : s.medianFirstWordSeconds < 60 && (w1 === null || w2 === null || w2 <= w1),
    eligible: s.eligible, samples: s.firstWordSamples, w1, w2,
  };
}

/** Long-run truth: 200 weeks of the same behaviour, read the same way. */
function truth(p) {
  const weeks = 200, { drafts } = simulate(p, weeks * 7, 99991);
  const handed = new Set(drafts.flatMap(d => (d.handoffs ?? []).map(h => Math.floor((Date.parse(h.at) - START) / (7 * DAY)))));
  const started = drafts.filter(d => d.firstWordAt && d.createdAt);
  const lat = started.map(d => (Date.parse(d.firstWordAt) - Date.parse(d.createdAt)) / 1000);
  const by = e => median(started.filter(d => (e === 'topic') === Boolean(d.topic)).map(d => (Date.parse(d.firstWordAt) - Date.parse(d.createdAt)) / 1000));
  const eligible = drafts.filter(d => d.firstWordAt && d.lastWritingSession);
  return { handoffWeekRate: handed.size / weeks, handoff: handed.size / weeks >= .5, continuedRate: eligible.filter(d => d.continuedAt).length / eligible.length, coming: eligible.filter(d => d.continuedAt).length / eligible.length >= .5, medianLatency: median(lat), starting: median(lat) < 60, topicFaster: by('topic') < by('blank'), topicMedian: by('topic'), blankMedian: by('blank') };
}

export function study() {
  const results = [];
  const sec = d => (Date.parse(d.firstWordAt) - Date.parse(d.createdAt)) / 1000;
  for (const [index, p] of PERSONAS.entries()) {
    const t = truth(p);
    const c = { handoff: 0, handoffEither: 0, coming: 0, comingDecided: 0, comingDecidedRight: 0, comingMatureKnown: 0, comingMatureRight: 0, starting: 0, startingMedianOnly: 0, startingMedianRight: 0, startingKnown: 0, eligible: [], samples: [], w1w2Both: 0, comparable: 0, right: 0, altComparable: 0, altRight: 0, stalls: 0, starts: 0 };
    for (let run = 0; run < RUNS; run++) {
      const { drafts, stalls } = simulate(p, 14, 1000 * (index + 1) + run);
      const v = verdict(drafts);
      c.handoff += v.handoff; c.handoffEither += v.handoffEither;
      if (v.coming) c.coming++;
      if (v.coming !== null && v.coming === t.coming) c.comingRight = (c.comingRight ?? 0) + 1;
      if (v.comingMature !== null) { c.comingMatureKnown++; if (v.comingMature === t.coming) c.comingMatureRight++; }
      if (v.comingDecided !== null) { c.comingDecided++; if (v.comingDecided === t.coming) c.comingDecidedRight++; }
      if (v.starting) c.starting++;
      if (v.startingMedianOnly !== null) { c.startingKnown++; if (v.startingMedianOnly) c.startingMedianOnly++; if (v.startingMedianOnly === t.starting) c.startingMedianRight++; }
      if (v.w1 !== null && v.w2 !== null) c.w1w2Both++;
      c.eligible.push(v.eligible); c.samples.push(v.samples);
      const split = ds => [ds.filter(d => d.topic && d.firstWordAt), ds.filter(d => !d.topic && d.createdAt && d.firstWordAt)];
      const [tp, bl] = split(drafts);
      if (tp.length >= 3 && bl.length >= 3) { c.comparable++; if ((median(tp.map(sec)) < median(bl.map(sec))) === t.topicFaster) c.right++; }
      const [atp, abl] = split(simulate(p, 14, 1000 * (index + 1) + run, true).drafts);
      if (atp.length >= 3 && abl.length >= 3) { c.altComparable++; if ((median(atp.map(sec)) < median(abl.map(sec))) === t.topicFaster) c.altRight++; }
      c.stalls += stalls; c.starts += stalls + drafts.filter(d => d.createdAt).length;
    }
    const pct = (x, of = RUNS) => of ? Math.round(x / of * 100) : null;
    results.push({ persona: p.label, id: p.id, assumptions: p,
      truth: { handoffWeekRate: +t.handoffWeekRate.toFixed(2), continuedRate: +t.continuedRate.toFixed(2), medianLatency: Math.round(t.medianLatency), topicMedian: Math.round(t.topicMedian), blankMedian: Math.round(t.blankMedian), comingHealthy: t.coming, startingHealthy: t.starting },
      passRate: { handoffWeek2: pct(c.handoff), handoffEitherWeek: pct(c.handoffEither), comingBack: pct(c.coming), gettingStartedAsWritten: pct(c.starting), gettingStartedMedianOnly: pct(c.startingMedianOnly) },
      reliability: { comingBackDecidedRuns: pct(c.comingDecided), comingBackRightWhenDecided: pct(c.comingDecidedRight, c.comingDecided), comingBackAsWrittenRight: pct(c.comingRight ?? 0), comingBackMatureRight: pct(c.comingMatureRight, c.comingMatureKnown), comingBackMatureKnownRuns: pct(c.comingMatureKnown), startingMedianRightWhenKnown: pct(c.startingMedianRight, c.startingKnown), runsWithBothWeeksTimed: pct(c.w1w2Both) },
      medianEligible: median(c.eligible), medianTimedStarts: median(c.samples),
      topicVsBlank: { naturalComparableRuns: pct(c.comparable), naturalRightDirection: pct(c.right, c.comparable), alternatingComparableRuns: pct(c.altComparable), alternatingRightDirection: pct(c.altRight, c.altComparable) },
      invisibleStallsPercent: pct(c.stalls, c.starts) });
  }
  return results;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  mkdirSync(join(here, 'backups'), { recursive: true });
  // One sample backup per persona, through the real parser and ledger report.
  for (const [index, p] of PERSONAS.entries()) {
    const { drafts } = simulate(p, 14, 7 + index);
    const backup = { version: 1, exportedAt: iso(START + 14 * DAY), synthetic: true, drafts };
    const file = join(here, 'backups', `${p.id}.json`);
    writeFileSync(file, JSON.stringify(backup, null, 2) + '\n');
    console.log(`\n=== ${p.label} (synthetic sample) ===\n` + report(summarize(parseBackup(JSON.stringify(backup)))));
  }
  const results = study();
  writeFileSync(join(here, 'results.json'), JSON.stringify({ synthetic: true, runs: RUNS, seedNote: 'Deterministic: rerun reproduces these numbers.', results }, null, 2) + '\n');
  console.log('\n=== Monte Carlo (synthetic, %d two-week runs per persona) ===', RUNS);
  for (const { assumptions, ...r } of results) console.log(JSON.stringify(r));
}
