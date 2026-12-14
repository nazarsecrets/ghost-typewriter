# Proving the core, not the theme (T4)

_Set up 2026-12-14; inventory updated the same day for the desk (T5). Runs in the background for two weeks of real writing. Owner: the author._

Carriage stands or falls on its core: you start writing quickly, keep coming back,
and hand finished pieces off to publish. The typewriter theme is there to serve
that core. This protocol checks each theme element against evidence and cuts any
element the evidence doesn't support. It combines two tasks that already exist:
**P1-3** (the private draft ledger) and **P1-4** (long-session comfort).

## 1. What counts as the core

These come from `npm run ledger -- <backup.json>` at the end of each week:

| Signal | Ledger line | Provisional interpretation after two real weeks |
| --- | --- | --- |
| Pieces handed off | Distinct manuscripts copied or downloaded per week | At least one across the observed two-week window; retain the weekly breakdown |
| Coming back | Continuation cohort with first words 3+ days before latest activity | Report numerator and denominator; ≥50% is a working target, not reliable evidence with a small cohort |
| Getting started | Median entry to first word | Working target under 60 seconds; show sample count. Week-to-week comparison is descriptive and needs at least three starts in each week |
| Topic versus blank | Entry-to-first-word split | Exploratory only once each route has at least three timed starts; otherwise inconclusive |

These are provisional targets for a personal tool, not benchmarks or claims of
improvement. The [synthetic review](./p1-3-evidence-review.md) completed on
2026-12-14 replaces the week-2-only handoff rule and the mandatory no-worse-in-
week-2 clause. It validates the measurement procedure, not Carriage's outcomes.
Six to eight weeks is a checkpoint for the topic/blank split, not a guarantee of
enough observations. Three samples per route does not establish a causal effect.

The author confirmed no real two-week backups are available as of 2026-12-14;
the real run has not been completed. If the observed core appears weak, examine
the actual drafts and missing data before attributing it to a feature or theme.
A sparse sample is inconclusive, not automatically a product failure.

The ledger summarizes all retained history, in Monday-start UTC weeks. Record
the run's actual start/end timestamps beside its baseline. Exclude baseline
activity and inspect event dates in partial boundary weeks; a fourteen-day run
can span three calendar weeks. Lifetime medians are not automatically study-
window medians. Keep raw backups so the observed-window assessment is auditable.

## 2. Theme inventory and keep-or-cut rule

Every theme element that ships today, what kind of evidence decides it, and the
rule. "Named" means the author's comfort log calls it distracting, tiring or
wrong (questions in `docs/comfort-log.md`).

| Element | Where | Default | Evidence | Keep-or-cut rule |
| --- | --- | --- | --- | --- |
| The writing line (caret held at 50%, 34% on phones; ratchet feed on wraps) | `focusParagraph` | On | Comfort Q4 (high, right or low) | **Core, not theme.** Never cut; retune the current anchor if it's called high or low twice. |
| Paragraph quieting (1 / 0.82 / 0.68) | `quietParagraph` | On | Comfort Q1, Q5 | Named twice: raise the floor to 0.82. |
| Line guide notch following the typing point (`typingPoint`) | `src/motion.ts`, `.platen-guide` | On | Comfort Q1, Q5 | Named once: stop it moving per key (it jumps on pause). Named twice: remove the guide. |
| Carriage-return cue: guide slides to the margin, margin stop glows (`carriageReturn`) | `src/motion.ts` | On; eases during flow | Comfort Q2 | Named once: drop the glow. Named twice: guide jumps instead of sliding. |
| The desk: platen, paper scale, knobs and the cover below the platen | `src/styles.css` (`.desk-*`) | On while a paragraph has focus | Comfort Q4, Q5 | Named once: drop the knobs and soften the roller. Named twice: keep only the scale line at the writing line. |
| Ratchet feed on wrapped lines (stepped scroll + tick) | `focusParagraph`, `playRatchet` | On (tick only with Sound) | Comfort Q1, Q3 | Named twice: feed glides instead of stepping. |
| Header resting while typing | `.is-typing` | On | Comfort Q5 | Named once: keep the header at full strength. |
| Copy holder (topic and angles beside the sheet; slug line on narrow screens) | `ghostwriter.tsx` | On for topic drafts | Comfort Q5; whether angles get marked | Named once on phones: hide the slug line until tapped. |
| Key and Return sounds | `public/typewriter-*.wav` | **Off** (opt-in) | Comfort Q3; the sound session | Turned off mid-session twice: keep it opt-in and say so; never make it default. |
| Guide overstrike (stepped strike-through) | `guideOverstrike` | On mark | Comfort Q5 | Named once: replace with a plain check. |
| Reflect paper grain | `--paper-grain` | **Removed 2026-12-14 (T5c)**: Reflect is the desk's white sheet | — | Resolved; the token and asset remain for another paper stock. |
| Query's margin-query mark | `src/Ghost.tsx` | On | Q5, and whether Query gets used (ledger: "Successful Ghost readings") | Kept by default; revisit only if it's mistaken for Help. |
| Names: Carriage and Query | Display text | On | None needed | Decided (T1). Not under test. |
| Muted plume cursor files | `src/PlumeCursor.tsx`, `tools/quill-geometry.py` | Not rendered | None: they ship nothing | **Cut candidate.** They contradict the metaphor system; author to confirm deleting them. |
| Enchanted Diary | Plan only | Not built | Comes after this protocol | Held. Resumes only as a paper stock, and only if the core passes. |

Two rules hold for every element:

- **Absence beats proof.** An element that nobody names in two weeks stays, but it
  isn't promoted, made louder or given new variants because of that.
- **Reduced motion is never the fix.** Cutting an element for everyone is better
  than telling writers to change a system setting.

## 3. Two-week protocol

| When | What | Time |
| --- | --- | --- |
| Day 1 | Download a backup (**Drafts → Back up all drafts**) as a baseline. Run the ledger once. | 5 min |
| Days 1–14 | Write as you normally would. Nothing to log for ordinary sessions. | — |
| Three of those days | A comfort session: 25 minutes or more of real writing. One with sound on, one in the evening. Answer the five questions straight after. | 25 min + 2 min |
| Day 7 | Back up, run the ledger, paste the summary into the log's ledger section. | 5 min |
| Day 14 | Back up, run the ledger, paste the summary. Apply the keep-or-cut rules above. | 15 min |

After day 14, record the observed-window assessment and each supported decision
in `TRACKER.md` (kept, halved, cut or inconclusive, and why). Close P1-3 only
after real ledger evidence has been assessed. P1-4 and T4 also require the real
comfort sessions; synthetic results close neither item. Extend collection when
the evidence cannot support a decision.

## 4. Limits of this evidence

- It is one writer. The audience is novice and seasoned writers in general, so
  treat a cut as safe and a keep as provisional until someone else has used it.
- The ledger counts handoffs, not publications, and only what's in one browser's
  backup. Deleted drafts and Today visits aren't recorded.
- Comfort answers are self-report taken right after writing; an element can tire
  you without you noticing. If something feels off but nobody can name it, try a
  week with that element halved.

### Newly observed departures (2026-12-14)

The ledger now reports unique new drafts left before any body word, alongside
observed starts. The first such departure stays recorded if writing resumes.
Empty new drafts are retained in backups. This begins prospectively: earlier
missing starts cannot be reconstructed. It is not a count of repeated attempts;
page/process crashes may lose an exit. Record a fresh dated baseline when using
this addition. Confirmed publication counts are author statements, separately
reported from copy/download handoffs; they are not verified by a platform API.
