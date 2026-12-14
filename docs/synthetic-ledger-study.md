# Synthetic ledger study (P1-3 rehearsal)

_Run 2026-12-14. **Synthetic data only.** Every writer below is invented, and every
behaviour number is an assumption, not a measurement. This study tests the
ledger and the two-week protocol in `docs/proving-the-core.md`, not Carriage.
It says nothing about whether real writers start faster, return or publish more.
The real two-week run (P1-3 author item, T4) is still needed._

Reproduce: `node --import tsx research/synthetic-ledger/simulate.mjs` (seeded and
deterministic). Outputs: `research/synthetic-ledger/results.json`, one sample
backup per persona in `research/synthetic-ledger/backups/` (each passes the real
`parseBackup`; try `npm run ledger -- research/synthetic-ledger/backups/seasoned-steady.json`),
and the full console run in `research/synthetic-ledger/run-output.txt`.

## Question

The protocol judges the core on one writer's two-week ledger. Is two weeks of
one writer enough for its three rules (hand-offs, coming back, getting started)
and for P1-3's topic-versus-blank question to reach the right verdict?

## Method

Five assumed personas, covering novice and seasoned writers (the audience
decision of 2026-11-24). Each is simulated session by session: whether they
write that day, whether they start a new draft or pick up the last one, topic or
blank entry, seconds to the first word (lognormal), whether a draft is ever
finished and handed off, repeat hand-offs, Query readings, and starts abandoned
before any word. The drafts are written in the real backup format and read by
the real `summarize` in `tools/ledger.mjs`.

For each persona, 2,000 two-week runs are compared with that persona's
**long-run truth** (the same behaviour simulated for 200 weeks).

| Persona (assumed) | Writes on | New draft per session | Topic entry | First word, topic / blank | Finishes | Abandons before first word |
| --- | --- | --- | --- | --- | --- | --- |
| Seasoned · steady | 60% of days | 35% | 50% | 25 s / 45 s | 60% | 5% |
| Seasoned · blank page | 50% | 40% | 15% | 30 s / 20 s | 55% | 5% |
| Novice · topic-led | 40% | 50% | 85% | 50 s / 150 s | 30% | 20% |
| Novice · sporadic | 20% | 60% | 60% | 70 s / 140 s | 20% | 30% |
| Returning · legacy drafts | 55% | 25% | 50% | 30 s / 50 s | 50% | 5%, plus 4 drafts from before history was recorded |

## Results

How often a two-week ledger passes each rule, against the long-run truth:

| Persona | Long run: weeks with a hand-off / continued / median first word | Hand-off in week 2 | Hand-off in either week | Coming back ≥50% | Started <60 s **and** week 2 ≤ week 1 (as written) | Started <60 s (median only) |
| --- | --- | --- | --- | --- | --- | --- |
| Seasoned · steady | 41% / 75% / 33 s | 42% | 64% | 84% | 50% | 84% |
| Seasoned · blank page | 40% / 68% / 21 s | 35% | 55% | 76% | 59% | 98% |
| Novice · topic-led | 9% / 52% / 56 s | 12% | 20% | 64% | 31% | 47% |
| Novice · sporadic | 4% / 48% / 80 s | 3% | 5% | 37% | 22% | 26% |
| Returning · legacy | 29% / 84% / 39 s | 29% | 65% | 73% | 47% | 62% |

Sample sizes in a typical two-week run: 1–4 drafts eligible for "coming back",
and 1–4 timed starts.

### Findings

1. **The "no worse in week 2" clause is close to a coin toss.** Each week holds one
   to three timed starts, so the week-2 median lands above week 1 about half the
   time by chance alone. A healthy, steady seasoned writer passes the rule as
   written in 50% of runs, but passes the median alone in 84%.
2. **Week-2-only hand-offs fail healthy writers.** The steady seasoned writer hands
   off in 41% of weeks, so week 2 alone fails them in 58% of runs. Looking at
   either week passes them in 64%.
3. **"Coming back" is biased low by drafts begun near the end.** A draft started on
   day 13 has not had a chance to be continued. Counting only drafts begun three or
   more days before the latest activity raises agreement with the long run for
   the regular writers: 84→89%, 76→83%, 64→74%, 73→93%. It does not help the
   sporadic novice (52→41%): too few drafts.
4. **Topic versus blank can't be answered in two weeks.** Runs with three or more
   timed starts on each side: 0–4%. Even alternating deliberately (topic on odd
   days, blank on even) reaches only 0–5%. The question needs a longer window
   (roughly six to eight weeks for a steady writer) or a different design.
5. **The ledger is blind to failed starts.** A draft is saved only once it has a
   title, words or notes, so starts abandoned before the first word leave no
   trace: 5% of starts for the seasoned personas, 20–30% for the novices. For a
   novice, the most important "getting started" failure is invisible.
6. **The ledger itself works.** All five synthetic backups pass the real parser.
   Repeat hand-offs count once per draft per week, and legacy drafts land in
   "unknown" without invented dates.

## Changes made (2026-12-14)

The ledger (`tools/ledger.mjs`) now also prints the following. The original
lines are unchanged, and `tests/draftHistory.test.ts` covers the new ones:

- time to first word **by the week a draft was begun**, with sample counts
  (finding 1);
- **topic versus blank** side by side, marked "too few to compare" below three
  timed starts each (finding 4);
- continuation **for drafts begun 3+ days before the latest activity**
  (finding 3).

## Proposed protocol amendments (author to decide)

Not applied: these change the author's own targets in `docs/proving-the-core.md` §1.

- **Hand-offs:** at least one hand-off across the two weeks, instead of in week 2.
- **Getting started:** median under 60 seconds. Use the week-to-week comparison
  only when each week has three or more timed starts.
- **Coming back:** judge on the "begun 3+ days before" line.
- **Topic versus blank:** drop it from the two-week verdict. Answer it after six
  to eight weeks of writing, or with an alternating schedule.
- **Failed starts (product change):** count, on this device only, how often a
  draft is opened and left before any word. Today this is the biggest blind spot
  for novice writers. It records something new, so the author decides before it
  is built.

## Limits

These personas are guesses shaped to cover the audience, not fitted to anyone.
The study can show that a rule is too noisy for two weeks; it cannot show what a
real writer's numbers are, or whether Carriage changes them. A one-writer
verdict stays provisional (protocol §4).


## Review completed — 2026-12-14

[The evidence review](./p1-3-evidence-review.md) exactly reproduced the stored
results and ran the ledger against all five sample backups. Additional six- and
eight-week simulations qualify the earlier horizon suggestion: only 17–50% of
runs for four of the five assumed personas reach three starts per route after
eight weeks (91% for the steady mixed-entry persona). Calendar duration alone
is insufficient. The next real-run protocol now uses handoffs across both weeks,
shows cohort/sample counts, makes weekly comparisons conditional, and treats
sparse results as inconclusive. Failed-start instrumentation remains a separate
decision. The author has no real two-week backups; real outcomes remain pending.
