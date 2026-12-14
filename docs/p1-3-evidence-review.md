# P1-3 evidence review — 2026-12-14

**Completed: synthetic validation and protocol review. Pending: real-use outcomes.**
The author confirmed there are no two-week real-writing backups to assess.
No real baseline, elapsed study days, publication or improvement is inferred.

## Verification

`node --import tsx research/synthetic-ledger/review.mjs` reproduces every stored
result from five assumed personas × 2,000 two-week simulations. Each of the five
sample backups passes `parseBackup` and the actual `npm run ledger -- <file>`
command. Full outputs are in
[`review-ledger-output.txt`](../research/synthetic-ledger/review-ledger-output.txt);
machine-readable checks and sensitivity results are in
[`review-results.json`](../research/synthetic-ledger/review-results.json).
The nine P1 tests pass, including weekly/entry splits and continuation cohorts.

## What the sample backups say

These rows describe individual **invented** histories, not typical writers or
product outcomes. Handoffs can repeat across weeks; their weekly counts must not
be summed as a count of unique completed pieces.

| Synthetic sample | Saved drafts | Timed starts | Median first word | Continued / eligible | Mature continued / eligible |
| --- | ---: | ---: | ---: | ---: | ---: |
| Seasoned · steady | 4 | 4 | 33.3 s | 4 / 4 | 4 / 4 |
| Seasoned · blank page | 4 | 4 | 19.6 s | 1 / 4 | 1 / 3 |
| Novice · topic-led | 5 | 5 | 22.8 s | 2 / 5 | 1 / 4 |
| Novice · sporadic | 1 | 1 | 89.1 s | 1 / 1 | 1 / 1 |
| Returning · legacy drafts | 5 | 1 | 79.6 s | 1 / 1 | 1 / 1 |

## Test the six-to-eight-week suggestion

Additional sensitivity runs use the same assumptions and seeds, 2,000 runs per
persona per horizon. This measures the chance of observing at least **three timed
starts per entry route**, not statistical confidence or a treatment effect.

| Assumed persona | Two weeks | Six weeks | Eight weeks |
| --- | ---: | ---: | ---: |
| Seasoned · steady | 4% | 76% | 91% |
| Seasoned · blank page | 0% | 13% | 24% |
| Novice · topic-led | 0% | 9% | 17% |
| Novice · sporadic | 0% | 8% | 19% |
| Returning · legacy drafts | 0% | 26% | 50% |

Six to eight weeks is therefore a review checkpoint, not a guaranteed sufficient
window. The steady, mixed-entry persona reaches 91% at eight weeks; the other
assumed personas reach only 17–50%. Three starts per route is an exploratory
minimum, not proof that topics improve writing. An alternating schedule changes
the writer's behavior and still does not create a randomized causal study.

## Decisions for the real run

- Count handoffs across the whole observed two-week window, retaining the weekly
  breakdown. Do not require a handoff specifically in week 2.
- Use the overall first-word median and show its denominator. Treat week-to-week
  change as descriptive; compare medians only with at least three starts each.
- Show continuation for drafts whose first word was at least three days before
  the latest recorded activity. This gives recent starts time to return, but
  does not eliminate small-sample uncertainty.
- Report topic and blank separately. Defer their comparison until each has at
  least three observed timed starts; keep any result provisional regardless.
- Keep failed-start instrumentation as a separate author decision. The assumed
  5–30% invisible-start figures are simulation inputs, not observed loss rates.
- Make no theme keep/cut decisions or claims of product improvement from these
  simulations. The comfort sessions still require a real author.

These interpretation changes are incorporated into `proving-the-core.md`.

## What is still required to close the real P1-3 item

1. A dated baseline backup and the actual start/end timestamps of the run.
2. Day-7 and day-14 backups from real writing, with ledger outputs retained.
3. An assessment of observed handoffs, entry times, continuation and missing data.
   Mark sparse comparisons **inconclusive**, rather than a product success/failure.

The ledger currently summarizes all retained history and uses Monday-start UTC
weeks. A fourteen-day run can overlap three calendar weeks. Use the baseline to
exclude earlier handoffs and starts, and inspect event timestamps at the two
boundary weeks; do not treat a lifetime median as the run's median. No real-run
log has been filled with synthetic output.
