# Project Tracker — SVR Ghostwriter

Single source of truth for **what's done, what's in progress, and what's next**.
Every agent and every session must keep this current (see the rule in `CLAUDE.md`).

- **Product requirements:** [PRD.md](./PRD.md)
- **Direction & build state:** [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)
- **Current POC scope:** [POC.md](./POC.md)
- **Ideas backlog:** [log.md](./log.md)

**Legend:** ✅ done · 🔄 in progress · ⏸ on hold · ⬜ pending · 🎯 the one next action

**Classification:** every new progress item is labeled **[UX]**, **[Dev]**, or
**[UX+Dev]**. Read-only inspection does not require a separate tracker entry.

**Commit message:** every ✅ Completed entry (from 2026-11-17 on) opens with a
copy-ready commit message in a fenced `text` block, directly under its
date/label line and before the outcome (format in `CLAUDE.md` / `AGENTS.md`).

_Last updated: 2026-12-14_

**Priority order (from [the 2026-12-13 critique](./docs/critique-2026-12-13.md), re-ranked 2026-12-14):**
P0 integrity → P1 the ends of the loop (curiosity in, published piece out,
evidence it works) → P2 health that unblocks later work → P3 deferred. The theme
track (T1–T5, one desk) is now built except the slip and Reflect; what remains of
it is evidence (T4), not more theme. Each P item cites its critique section,
which has the step-by-step plan and the done-when check.

**Where things stand (2026-12-14):** P0 shipped. P1-2 and P1-3 built; P1-1 desk
logic built. Listen, publication confirmation, kept Query questions and prospective local failed-start tracking are built. Theme: Carriage + Query names, margin-query mark, the writing line,
sustained-flow quieting and the desk (platen, ratchet feed, carriage-return cue,
copy holder, labelled frame) are built locally and uncommitted. Author evidence
(P1-3 ledger and P1-4/T4 comfort) remains pending. The first author-approved
P1-1 frame/verdict review is complete (2026-12-14).

---

## 🎯 Next action (do this next)

**[UX] Author: try the desk, then start the two-week evidence run.** Write one real session on the desk (desktop with Sound on, and on a phone) and note anything that feels off; then commit the desk (T5) and begin the T4 protocol, which now judges the desk rather than the old canvas. Also assess the 18 real Query readings using `GHOST_VALIDATION.md`; Keep this question and the remaining approved P1 development controls are now built.

---

## 🔄 In progress





_Nothing in progress. The approved P1 development additions are complete locally; real-use and live Query quality evidence remains pending._




---

## ⏸ On hold

- ⏸ **[UX+Dev] (started 2026-11-17, held 2026-12-13 by priority audit)** Enchanted Diary Phase 1: opt-in appearance selector and static diary styling around the mounted editor, per `ENCHANTED_DIARY_PLAN.md`. No runtime code exists yet. Resume after P1-2, P1-4 and P2-1 (its exit gate needs stable editor node identity). Phase 2 follows Phase 1 as before.

---

## ⬜ Pending

### P1 — ends of the loop

- ⬜ **[UX] P1-3 (author; awaiting real evidence)** Collect and assess two weeks of real writing using a dated baseline, day-7/day-14 backups and the revised `docs/proving-the-core.md` protocol. The author confirmed no two-week backups are available (2026-12-14). Synthetic validation and protocol review are complete in `docs/p1-3-evidence-review.md`; they establish no real-use improvement. Topic/blank comparisons remain inconclusive until each has enough observed starts, regardless of weeks elapsed.

- ⬜ **[UX] P1-1 weekly maintenance (author)** First review completed 2026-12-14: 12 frames and three verdicts explicitly accepted and applied. On the next weekly review, run `npm run topics:review`, inspect remaining reuse (currently 5/4/4 topics on three questions), and record ~3 source-grounded verdicts as warranted. `data/frame-candidates.md` retains the accepted packet and evidence; frames remain author-owned.
- ⬜ **[UX] P1-4 (author; was on hold since 2026-11-11)** Long-session comfort on the desk (T5 replaced the open white canvas on 2026-12-14, so earlier impressions no longer count): three ≥25-minute real writing sessions (one with sound, one in the evening), five questions logged per session in `docs/comfort-log.md`; cut or halve any motion named distracting twice, otherwise close. Run before any theme work. Critique §5 P1-4.
- ⬜ **[UX+Dev] P1-5 real Query quality (author evidence needed)** Assess 18 readings (5 lenses + Editor's slip × 3 real drafts) using `GHOST_VALIDATION.md` and `docs/query-reading-sample.csv`; 0/18 assessed. Tighten `GHOST_SYSTEM` only for observed failures when fewer than 14/18 pass. Keep this question and provenance are implemented; live quality is unclaimed. Critique §5 P1-5.

### P1 — from the 2026-12-13 competitive research ([page](./docs/research-award-writing-tools-2026-12-13.html))


### P2 — from the 2026-12-13 competitive research


### Theme strategy — one scene: a writer's desk with an editor on call (2026-12-14)

Root cause: the theme was defined by props (typewriter, plume, diary), not one scene. T1, T2, T3 and T5 are built; T4 (evidence) runs in the background and now judges the desk. Guardrail for every step: never rename storage keys (`svr-ghostwriter-session`, `svr-ghostwriter-drafts`, other `svr-ghostwriter-*`); a rename changes display text only. Use `impeccable`/`unslop` on this app, not `hallmark` (new sites only).

- ⬜ **[UX] T2 follow-up (author)** Review the proposed Enchanted Diary recast as a paper stock of the same machine (note at the top of `ENCHANTED_DIARY_PLAN.md`) before Diary Phase 1 resumes. Optionally run `/impeccable document` to generate a full `DESIGN.md` that links `docs/metaphor-system.md`.
- ⬜ **[UX+Dev] V1 Voice input (author decision first)** OS dictation already works in every theme because the sheet is plain text fields (macOS: press Fn twice or the Dictation key; Windows: Win+H; iOS and Android: the keyboard's microphone). A built-in **Dictate** key would use the browser's Web Speech API: Chrome sends audio to Google's servers, Safari to Apple's, Firefox has no support. Decide whether to add it, opt-in with that disclosure, inserting through the same paragraph model so any theme gets it.
- ⬜ **[UX] T4 (author, two weeks)** Run the protocol in `docs/proving-the-core.md`: baseline backup and ledger on day 1, three comfort sessions logged in `docs/comfort-log.md`, ledger on days 7 and 14, then apply the keep-or-cut rules and record one decision per theme element. Close together with P1-3 and P1-4.
- ⬜ **[UX+Dev] T4 decision (author)** Delete the muted plume cursor (`src/PlumeCursor.tsx`, its CSS in `src/styles.css`, `tools/quill-geometry.py`)? It renders nothing and contradicts the metaphor system.
- ⬜ **[UX+Dev] Make the novelty visible** Show each source-backed question's origin on Today ("From NN/g, 2 days ago"), add "Query reads when you ask. It never writes." (tagline: "You type. Query asks.") to Query's first-run screen, and lead the README with World, Me and Query before the typewriter. Pairs with P1-1.

### P2 — health that unblocks later work

- ⬜ **[Dev] P2-1** Extract `useSession()` and `useDrafts()` from `ghostwriter.tsx`; give paragraphs in-memory stable IDs (serialization unchanged); commit an 8-check Playwright smoke suite under `tests/e2e/` and run it in `pages.yml`. Prerequisite for passage notes and Enchanted Diary. Critique §5 P2-1.
- ⬜ **[Dev] P2-2** Protect the reading endpoint: Turnstile (invisible, token only on lens invocation) or an optional author passphrase checked against a Worker secret; also covers the open rate-limit question (the six-per-minute binding did not emit 429 in bounded probes; do not claim a hard cap, see `GHOST_VALIDATION.md`). Critique §5 P2-2.
- ⬜ **[UX] P2-3** PRD reconciliation: one shipped flow in §7, §8 status and §17 acceptance criteria rewritten against today's build (criteria 9–11 and 19 describe removed features), FR-4.6 Plume moved to an appendix, clarification banners folded in. Critique §5 P2-3.
- ⬜ **[UX+Dev]** Refresh cadence: an all-seen state ("You've read this whole edition") and resetting the seen list per category, because the source-backed desk stops changing after about 8 refreshes. Edition footnote and Evergreen copy still await the author's pick.
- ⬜ **[UX+Dev]** Distinguish revisions from new drafts (FR-6.2); pairs naturally with P1-3's draft fields.

### P3 — deferred (with return conditions)

- ⬜ **[UX+Dev]** Enchanted Diary Phase 2 (see On hold for Phase 1): diary materials and cancellable, accessible prompt/review ink presentation with Anime.js; no manuscript absorption, new AI service, storage migration or replacement editor.
- ⬜ **[UX+Dev]** Passage-anchored notes ([design](./docs/passage-notes-design.md)): after P2-1 stable IDs; P1-5's Keep this question covers most of the value first.
- ⬜ **[UX+Dev]** Ghost companion ([proposal](./docs/ghost-companion-design.md)): pulls against principle 8; revisit after the P1-3 ledger shows where writers stall. Author must still decide the four rule amendments and the look (§7).
- ⬜ **[UX+Dev]** Draft memory Phase 2: comfort check on ~10 real drafts, then open-at-paragraph and whether on-device embeddings earn their download.
- ⬜ **[UX+Dev]** Accept-insight and margin-comment motion, only once those interactions exist (log.md idea 6).
- ⬜ **[Dev]** Optionally evaluate local Hugging Face embeddings for pipeline relevance/clustering; the deterministic pipeline stays the required fallback.
- ⬜ **[UX+Dev]** Pencil icon beside row-click editing in Drafts: decide if useful; match the delete icon's line weight.
- ⬜ **[UX+Dev]** Optional immersion after core writing behavior is settled: soft caret, paper texture, View Transitions (PRD FR-8).

---

## ✅ Completed

- ✅ **2026-12-14 [UX+Dev] Research idea 4: one earlier passage near the topic**
  ```text
  Show one earlier passage of the writer's own near a chosen topic

  With a topic chosen, the Guides sheet shows at most one passage from
  another draft that is close to it, matched on this device against the
  topic's title and prompt (not the template-shaped angles) and needing
  four shared words; otherwise nothing. It names the draft, date,
  paragraph and shared words, and Not now hides it for this draft.
  ```
  Chromium with seeded drafts on the live lead topic: no drafts and a two-word coincidence show nothing; a related essay shows "An older essay · Nov 3, 2026 · ¶2 · shares making, interaction, easier, consequences, harder"; Not now hides it. New `tests/draftMemory.test.ts` case covers the four-word rule, the single result and the exclusion. 32/32 node tests pass.

- ✅ **2026-12-14 [Dev] Research idea 5: keep a copy in a folder**
  ```text
  Keep an optional Markdown copy of each draft in a chosen folder

  Where the File System Access API exists, Drafts offers Keep a copy in
  a folder: one Markdown file per draft (same content as Download
  Markdown), rewritten about 1.5 s after each save, so the writer's own
  cloud app can sync it. A renamed draft replaces its own file; deleting
  a draft leaves its file. The folder handle lives in IndexedDB; after a
  browser restart Reconnect asks again. Saving never waits for it.
  ```
  Chromium, with the picker stood in by the origin-private file system (same handle API): connecting wrote the existing draft; an edit and rename produced one file `a-renamed-piece--3f817897.md` and removed the old one; the connection survived a reload; Stop disconnected and kept the files. `tests/folderCopy.test.ts` covers names and Markdown. Only offered in supporting browsers; manual backup stays the fallback.

- ✅ **2026-12-14 [Dev] Research idea 6: installable and offline**
  ```text
  Make Carriage installable and usable offline

  Add a web app manifest with PNG, maskable and Apple touch icons drawn
  from the favicon mark, and a service worker registered only in
  production builds. At install it caches the shell, the sounds and
  every built file listed in precache.json (emitted by a small Vite
  plugin), so views never opened online still load; navigation stays
  network first. topics.json and Query's reading are never cached. Wrap
  Query in a boundary so a chunk that cannot load leaves Query out
  instead of blanking the desk.
  ```
  `vite preview` at the Pages base `/Typewriter/`: worker active and controlling; offline reload opens the app with the Evergreen fallback, a new draft saves, the desk renders, Query opens (no `topics.json` in cache). Two faults found and fixed on the way: a lazily loaded Query chunk blanked the app offline (now precached, and a failed load is contained), and cache lookups missed module requests under `Vary: Origin` (now `ignoreVary`). Hardware-keyboard typing at iPad Air portrait/landscape and an 800×1280 Android tablet size keeps the line 8px above the platen (emulated). `npm run build` passes; browser regression tests pass.

- ✅ **2026-12-14 [UX+Dev] Remaining approved P1 development**
  ```text
  Complete private publishing and read-through controls

  Retain empty starts and record departures in the local draft ledger.
  Add local-voice Listen, publication confirmation and kept Query notes.
  Preserve metadata in backups and prepare the real-reading rubric.
  ```
  Empty blank starts survive recovery; unique pre-word departures and author-confirmed publications are reported by the ledger. Listen uses local voices only, highlights paragraphs, pauses with Space and cancels on exit. Publication is asked once per draft, with later manual recording and optional links in Read through and the drawer. Kept questions append Park, retain Query provenance and stay out of manuscript exports. Build, 11 P1, 6 draft and 12 Query tests pass; disposable browser checks cover controls, persistence, unchanged prose, local-only voice hiding and 320px overflow. Existing synthetic backup still runs through the ledger; this is compatibility evidence only. Mock speech does not establish audible voice quality. Real 18-reading sampling and author evidence remain pending. Local changes, uncommitted.

- ✅ **2026-12-14 [UX] P1-1 first author-approved editorial review**
  ```text
  Expand authored frames and apply three editorial verdicts

  Add twelve author-approved provocations and their sixty guide lines.
  Drop an event promotion and job listing; retheme the P2P interface story.
  Retain the accepted candidate packet and source-grounded decision notes.
  ```
  `npm run topics:review` ran before and after; the author explicitly accepted all 12 frames and all three verdicts in this session. Rebuild produces 36 topics with 3 applied, 0 stale and 0 invalid verdicts. Build/guide check passes (72 sets), pipeline typecheck and all nine P1 tests pass; dropped IDs are absent and the retheme is verified. `data/frame-candidates.md` records source evidence and remaining 5/4/4 reuse; weekly maintenance remains pending, without claiming future reviews occurred. Existing author desk-trial next action confirmed. Local changes, uncommitted.

- ✅ **2026-12-14 [UX+Dev] T5d Re-record the README clip on the desk**
  ```text
  Re-record the writing-line clip on the desk, with a Preview step

  Replace the README comparison, which still showed the 30% line on the
  white canvas: a plain editor beside Carriage on the desk, the same
  words typed into both, then Esc to preview the whole sheet and Esc
  again back to the same line on the platen. Also shorten the paper
  below the last line while previewing, so scrolling to the end of a
  draft no longer shows a screen of blank sheet with the text hidden
  under the toolbar.
  ```
  `docs/media/writing-line.webm` (15.7 s, 800×450) and poster `writing-line.png` (1600×900) re-recorded in Chromium; frames at 1, 4, 6.5, 8.5, 10.5 and 12.5 s checked: typed line on the platen, Preview showing the title and full sheet, return to the same line. Preview trailing paper is now 24vh: at the end of a seven-paragraph draft the last paragraphs are in view (previously all blank), a click alone puts a paragraph on the platen (464 vs 470), and Esc back still lands 8px above the platen at 1440px and 390px. README alt text and link updated. `npm run build` passes, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass.

- ✅ **2026-12-14 [UX] P1-3 synthetic review and protocol**
  ```text
  Verify synthetic ledger findings and refine the real-use protocol

  Reproduce stored simulations and run all five sample backup ledgers.
  Check six- and eight-week sample coverage and document its limits.
  Use both-week handoffs and sample-aware interpretation in the protocol.
  Keep the real-use outcome item open until actual backups exist.
  ```
  `research/synthetic-ledger/review.mjs` exactly reproduces five personas × 2,000 original runs; every sample passes the real parser and ledger CLI. Extra horizon checks show only 17–50% of eight-week runs for four personas reach three starts per entry route (91% for the steady mixed-entry persona), so six-to-eight weeks is a checkpoint, not sufficiency. All 9 P1 tests pass. Results, CLI outputs and decisions are linked from `docs/p1-3-evidence-review.md`; protocol amendments applied, failed-start tracking still requires a separate decision. The author has no real two-week backups, so P1-3 real outcomes and comfort validation remain pending. Next action confirmed: author desk trial and dated real baseline.

- ✅ **2026-12-14 [Dev]**
  ```text
  Align live typing with the desk writing line

  Align new and resumed paragraphs after the sheet layout changes.
  Correct native caret scrolling after paste without waiting for a pause.
  Retain short ratchet feeds and keep large-paste corrections silent.
  ```
  Reproduced continuous typing at y=870 with a centre target of y=450; the corrected case stays at y=450 during typing. Build and 12 Ghost/motion checks pass. `tests/browser/writing-line.js` passes 16 scenarios: continuous typing, paragraph return, paste plus typing and Preview return at 1440px/390px with normal/reduced motion; settled caret positions are within 2px of the desktop/compact anchors before the 600ms pause. Screenshots: `output/playwright/writing-line-{1440,390}-{no-preference,reduce}.png`. Existing author desk trial remains the next action; no comfort claim is inferred.

- ✅ **2026-12-14 [UX+Dev] P1-3 synthetic rehearsal and ledger splits**
  ```text
  Rehearse the P1-3 ledger on synthetic writers and split its signals

  Add a seeded simulation of five assumed writer personas (novice and
  seasoned) that writes real-format backups and runs them through the
  real parser and ledger, and compares 2,000 two-week runs per persona
  with each persona's long-run truth. Clearly labelled synthetic. The
  ledger now also reports first-word time by week begun, topic versus
  blank with a too-few-to-compare guard, and continuation for drafts
  begun three or more days before the latest activity.
  ```
  Synthetic only, not evidence about writers: two weeks is too few for the week-2-only hand-off rule (a healthy steady writer fails it in 58% of runs) and the week-to-week start clause (50% pass vs 84% on the median alone); counting continuation only for drafts with 3+ days left raises agreement 84→89%, 76→83%, 64→74% and 73→93% for the regular writers; topic versus blank is comparable in 0–5% of runs even with deliberate alternation; 5–30% of starts are invisible to the ledger. All five synthetic backups pass `parseBackup`. `node --import tsx --test tests/*.test.ts tests/*.test.mjs` 27/27, `npm run ghost:check` 12/12, `npm run build` passes. Real P1-3 run, protocol amendments and a failed-start counter remain pending.

- ✅ **2026-12-14 [UX+Dev] T5 Keep the edited paragraph above the platen**
  ```text
  Keep a paragraph being edited above the platen, not behind it

  Editing inside an earlier paragraph put the caret's line on the
  platen, so the rest of that paragraph sat hidden behind the roller and
  desk cover. Rest the paragraph's last line on the writing line instead,
  so the whole paragraph stays in view; a paragraph too tall for the
  space above the platen keeps the caret line just under the toolbar.
  Typing at the end of a paragraph is unchanged.
  ```
  Chromium at 1288×1000 and 390×844: clicking into paragraph 2 of a six-paragraph draft and typing leaves it whole above the platen (desk 427–536 vs platen 542); typing that wraps a new line feeds one line and keeps it there (391–536); a 17-line paragraph keeps the caret line visible below the toolbar on both sizes; typing at the end of the last paragraph still sits 6px above the platen. On a phone a five-line paragraph keeps the caret line and tucks only its last line under the roller (little room above the platen). `npm run build` passes, `npm run ghost:check` 12/12, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass.

- ✅ **2026-12-14 [UX+Dev] T5c Reflect on the desk**
  ```text
  Put Reflect on the desk's white sheet with typed angles

  Reflect now uses the same desk and white sheet as Write: the toolbar
  rests on the desk, and the prompt, angles and notes sit on one sheet.
  Angles read as on the copy holder, "[ ] Memory" ticked to "[x]", with
  the real checkbox kept for keyboards and assistive tech and a focus
  ring on the bracket. Folded labels are typed the same way instead of
  pills. The overstrike now draws through the words only, line by line,
  instead of across the whole box. The paper grain is removed so the
  desk has one stock; its token and asset are kept. Read through is
  unchanged.
  ```
  Chromium at 1440px and 390px: no browser bullets or native boxes; clicking an angle and Space on the focused angle both tick it ([ ]→[x], checked state 01000→11000, focus label "Mark Memory as explored"); the strike stops at the last word on wrapped lines; folded labels show "[x] ~~Tension~~"; sheet padding 64px desktop, 18px phone. `npm run build` passes, `npm run ghost:check` 12/12, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass. CLAUDE.md, PRD, metaphor-system and the theme inventory record the grain decision.

- ✅ **2026-12-14 [UX+Dev] T5b Query's slip beside the paragraph**
  ```text
  Open Query's slip beside the paragraph it read

  Anchor the editor's slip to the paragraph holding its quoted strength,
  preferring the paragraph the writer asked from. On desks 1240px or
  wider the slip rides level with that paragraph in the right margin,
  joined by a dotted leader, and follows it as the page scrolls; below
  that it keeps its sheet and scrolls the paragraph into view. The
  paragraph takes a faint signal tint and the caption names it (¶n).
  Forced colours use a dotted outline; print drops both. No motion added.
  ```
  Chromium with a fixture slip quoting paragraph 3: at 1440, 1288 and 1024px and 390px the tint lands on Paragraph 3 and the caption reads "· ¶3"; on wide screens the leader runs from the tinted edge to the slip (1024→1116px at 1440) and stays level after a 200px scroll; at 1024px and on a phone the paragraph is scrolled into the short sheet above the slip; Roll up clears tint and leader. `npm run build` passes, `npm run ghost:check` 12/12, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass. Not yet tried against a live Worker reading.

- ✅ **2026-12-14 [UX+Dev] T5 Drop the blank lead-in in Preview**
  ```text
  Collapse the blank paper above the title while previewing

  The lead-in above the title exists only so a short draft's first line
  can reach the platen. In Preview it left a wide empty band between
  the toolbar and the title. Apply it only while writing, and scroll
  by the change in padding so the text being read holds still.
  ```
  Chromium at 1288×727 and 1288×1100: in Preview the title sits 36–55px below the sheet's top edge instead of 90–276px; reading the third paragraph, its position is unchanged on entering Preview (or moves up at most 34px when the page is already near the top); Esc returns every paragraph to its exact writing position. `npm run build` passes, `npm run ghost:check` 12/12, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass.

- ✅ **2026-12-14 [UX+Dev] T5 Even spacing around Preview**
  ```text
  Keep one Preview label and show previewing as a pressed state

  The toggle flipped between Preview and Keep writing, so it carried a
  fixed width that left a gap before it. It now always reads Preview,
  is underlined and aria-pressed while the paper is off the platen, and
  takes only the width of its label. Only the word is underlined, not
  the Esc key cap.
  ```
  Chromium at 1440px: 24px between Export and Preview and between Preview and Read through, in both states; width stays 73px, so nothing shifts under a click; at 1288px every toolbar item and the sheet (284–1004px) measure identical in writing and preview. Pressing it again returns focus to the paragraph. `npm run build` passes, `npm run ghost:check` 12/12, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass.

- ✅ **2026-12-14 [UX+Dev] T5 Paper reaches the pinned toolbar**
  ```text
  Let the sheet run up to the pinned toolbar without a fade

  Remove the desk's top fade and turn the space that lets a new draft
  begin near the writing line into blank paper at the top of the sheet,
  so the paper always meets the pinned toolbar instead of leaving a
  strip of desk and a washed-out title above the text.
  ```
  Chromium at 1440px and 390px: on a new draft the sheet's top edge sits exactly at the toolbar's bottom (124px and 129px) with the first line still on the platen; editing the first paragraph of a long draft keeps the title at full ink up to the toolbar; at the last paragraph the sheet runs under the toolbar. `npm run build` passes, `npm run ghost:check` 12/12, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass. Older paragraphs still quiet (0.82 / 0.68); only the fade is gone.

- ✅ **2026-12-14 [UX+Dev] T5 Pin the document toolbar on the desk**
  ```text
  Keep the document toolbar pinned and readable while writing

  The save state, word count, Export and Preview row scrolled with the
  page and sat under the desk's top fade, so it vanished whenever a
  paragraph had focus. Pin it under the header at full strength, start
  the fade at its measured bottom edge, give the header the desk colour
  so no text shows behind it, and fit the row into two short lines on
  phones.
  ```
  Chromium at 1440px and 390px while writing: toolbar pinned (desktop 64–124px; phone 108–173px under the copy slug line), "All changes saved" at full opacity and topmost at its position; 4 paragraphs remain visible above the platen on desktop. `npm run build` passes, `npm run ghost:check` 12/12, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass. The header itself still rests while typing; only the toolbar is held at full strength.

- ✅ **2026-12-14 [UX+Dev] T5 Centred writing line and Preview (Esc)**
  ```text
  Centre the writing line and add a Preview mode on Esc

  Hold the line being typed at the middle of the screen (34% on phones,
  clear of the keyboard) so three or four paragraphs stay visible above
  the platen, and start a new sheet at the writing line so the paper
  lengthens upward as it is typed. Esc, or the toolbar's Preview
  button, takes the paper off the platen to read the whole sheet at
  full ink with free scrolling; Esc again, Keep writing, or a click on
  the text returns to the same paragraph and caret. The toggle keeps a
  fixed width so the toolbar never shifts under a click.
  ```
  Chromium checks at 1440px and 390px: a new draft opens with the sheet starting at the platen; after five paragraphs 4–5 are visible above it (2 on a phone); Esc previews with focus off the paper and the label reading Keep writing; Esc again restores caret 77/77 with the line 8px above the scale on both sizes (the phone needed the return feed deferred one frame and longer trailing paper, both fixed). `npm run build` passes, `npm run ghost:check` 12/12, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass (publishing first caught the toggle shifting Export mid-click, now fixed). Judgement on distraction is in the session notes: centring is the common choice in focus editors and the desk covers the lower half, so the cost is low; phones stay higher for the keyboard. Long-session comfort is still T4's to judge (comfort Q4 asks high, right or low).

- ✅ **2026-12-14 [UX+Dev] T5 The desk**
  ```text
  Turn the writing view into a desk with a platen at the writing line

  Replace the open white canvas with a centred sheet fed up from a
  platen (paper scale, line guide, roller) that sits just under the
  writing line, covered below while a paragraph has focus. Wrapped
  lines feed the sheet one ratchet notch at once instead of waiting
  for a pause; a new paragraph slides the line guide back to the
  margin and lights the margin stop. Split the carriage recording so
  its lever plays at once and its stop lands with the slide, and reuse
  its ratchet as the line-feed tick. The header rests while typing.
  Topic angles move into a copy holder (a typed slug line below
  1240px); Query's frame gets a label and count, and the duplicate
  Writing guides list is dropped. Removes the per-key line jolt and
  the 8px sheet shift.
  ```
  Built from the approved proposal canvas (author's feed-distance edit kept). Chromium checks: at 1440, 1024 and 390px the active line's bottom stays 8–9px above the scale after typing; at a human pace it never dips under, and at burst speed it dips for one feed (under 0.2s) and settles; reduced motion keeps it above with no animation. `npm run build` passes, `npm run ghost:check` 12/12, `tests/browser/p1-publishing.js` and `p1-recovery.js` pass. Desk layers are aria-hidden and pointer-transparent, hidden in forced colours and print. Not verified: sound timing by ear (the split points come from the recording's envelope: lever 0–0.26s, stop at 1.02s), iOS Safari with the on-screen keyboard, and long-session comfort (T4). Not built: Query's slip beside the paragraph (T5b) and Reflect on the desk (T5c). PRD §11, `CLAUDE.md`, `docs/metaphor-system.md` and the T4 inventory updated.

- ✅ **2026-12-14 [UX+Dev]**
  ```text
  Wrap long manuscript titles without clipping

  Use an auto-growing title textarea that follows edits and width changes.
  Keep Enter navigation and exclude title selections from Query passages.
  ```
  Build passes; Chromium verified full title visibility at 1440, 1024, 390 and 320px, unbroken text wrapping, shrink after deletion, Enter-to-manuscript focus and exact reload persistence. Existing P1-5 next action retained. Screenshot: `output/playwright/title-wrap-mobile.png`. Local changes only.

- ✅ **2026-12-14 [UX] T4 setup**
  ```text
  Add the prove-the-core protocol and comfort log

  Inventory every shipped theme element with its default, the evidence
  that decides it and a keep-or-cut rule, define the core signals from
  the private ledger, and set a two-week protocol that runs the P1-3
  ledger and P1-4 comfort sessions together. Adds docs/comfort-log.md.
  ```
  `docs/proving-the-core.md` lists 12 elements (the writing line is classed as core and never cut; the muted plume files are a cut candidate) and ties each comfort question to a rule. Core targets are the author's own for a personal tool, not benchmarks. Documentation only; no code changed. The protocol itself (two weeks of writing) is author-owned and pending.

- ✅ **2026-12-14 [UX+Dev] T3**
  ```text
  Own the writing line and quiet feedback during sustained writing

  Name the signature behaviour "the writing line" in the PRD, README and
  code comments, defining how it differs from typewriter scrolling: the
  caret line holds at 30%, it settles on a pause, and older paragraphs
  quiet. Add src/flow.ts so key and Return motion stay full for 45s of
  continuous writing, ease to half by 90s, and reset after a 10s pause
  (PRD FR-4.5). Add a 10-second README comparison clip.
  ```
  `src/flow.ts` is pure timing logic used by `paperImpulse` and `carriageReturn` in `src/motion.ts`; Anime.js only, durations unchanged (under 600ms), reduced motion still produces no movement, and sound is untouched because it is the writer's opt-in choice. Two new tests in `tests/flow.test.ts` (added to `npm run ghost:check`, now 12/12) cover the full-ease-floor curve, the absence of abrupt steps, and reset after a pause. `npm run build` passes. The clip (`docs/media/writing-line.webm`, poster `writing-line.png`) was recorded in Chromium: a plain textarea and Carriage type the same text side by side, with the plain line sinking to the bottom and Carriage's holding at the 30% mark. No visible UI label was added, keeping the page chrome-free. Not done: the `impeccable-motion-reviewer` pass and a long real-session check of the eased motion (covered by P1-4). Installed Playwright's bundled ffmpeg into its cache to record video. Next action unchanged.

- ✅ **2026-12-14 [UX+Dev] T2**
  ```text
  Replace Query's plume with a margin-query mark

  The quill-like plume clashed with the typewriter and suggested
  writing. Query's trigger now shows a margin query: typed lines, a
  dotted leader and a circled question in the margin, pointing at the
  text without entering it. Reading on tints only the ring. Adds
  docs/metaphor-system.md (one scene, one prop per actor) and points
  CLAUDE.md, GHOST_INVOCATION.md and the Enchanted Diary plan at it.
  ```
  Six candidates drawn and rendered at 26px; pencil (reads as editing), plain circled question (reads as Help) and diagonal leader (reads as a magnifier) rejected; author chose the margin query. Static SVG, `currentColor`, no motion added. `npm run build` passes, `npm run ghost:check` 10/10; Chromium screenshots at 1440px and 390px confirmed legibility, the reading-on ring tint, the outline-only reading-off state and a forced-colors border, with no page errors. The Diary recast is a proposal awaiting author review (T2 follow-up); `DESIGN.md` not generated, `docs/metaphor-system.md` holds the system instead. Next action unchanged.

- ✅ **2026-12-14 [UX+Dev] T1**
  ```text
  Rename the product to Carriage and the editor to Query

  "Ghostwriter" and "Ghost" said the opposite of the editor's rule that
  it never writes the author's prose. Carriage names the typewriter
  part that carries the page past the still writing line; a query is
  an editor's margin question to the author. Display text only: the
  wordmark, page title, Query panel copy and labels, backup filename
  and message, browser checks, README, PRD and agent guides change.
  Storage keys, identifiers, CSS classes, the Worker and the repo keep
  ghost/ghostwriter so saved drafts and the hosted reader are untouched.
  ```
  Author chose option C (rename both) and the pair Carriage + Query from a theme-derived shortlist checked for app-name clashes (Platen and Foolscap rejected as taken). `npm run build` passes; `npm run ghost:check` 10/10; the P1 publishing and recovery browser checks pass against the new labels; built assets show "SVR Carriage", "Let Query read this draft" and no visible "Ghost:" label. Not changed: the Worker's system prompt and server error copy (still say Ghost; the client shows its own Query copy), the static plume icon (T2), and the 5-second naming test, which was not run. Next action unchanged.

- ✅ **2026-12-14 [UX]**
  ```text
  Add the theme strategy to the tracker

  Replace the single theme-decision item with four ordered steps that
  answer the research's "working against you" points: name decision,
  one-scene metaphor system with a new Ghost mark, owning "the writing
  line", and proving the core through the ledger and comfort sessions.
  Each step names the skills to use and a done-when check.
  ```
  Strategy only; no runtime code changed. Records the storage-key guardrail for any rename. Next action unchanged.

- ✅ **2026-12-13 [UX+Dev] P1-2**
  ```text
  Add a no-AI read-through view and publishing handoffs

  Reach Read through from Write and its Export menu. Group Medium and
  LinkedIn copies with Markdown and text downloads. Preserve private
  notes outside platform copies and recover earlier review text.
  Rename pre-writing UI and current documentation to Guides.
  ```
  Build and 8/8 P1 unit checks pass; repeatable browser checks verify every handoff, plain-text paragraph breaks and overflow copy, private-note exclusion, legacy review recovery, active-paragraph return, no reading/publishing AI request, and 320px/1440px layouts. Screenshots: `output/playwright/p1-read-through-{mobile,desktop}.png`. Implemented locally, uncommitted and not deployed.

- ✅ **2026-12-13 [UX+Dev] P1-3 implementation**
  ```text
  Record private draft outcomes and report them from backups

  Retain creation, first-word, handoff and successful-reading history.
  Describe each draft in words and validate history on backup restore.
  Add a local ledger command with weekly distinct handoffs and known
  entry-time and later-session writing measures.
  ```
  `npm run ledger -- /tmp/typewriter-p1-backup.json` reports the disposable browser fixture correctly. Browser checks verify successful versus failed clipboard/Ghost events, metadata after restore, real continuation after reload, no continuation on reopen alone, and export despite storage failure. All 24 unit checks pass; unknown legacy history stays unknown. Two weeks of real-use evidence remain pending above; no actual external publication is inferred.

- ✅ **2026-12-13 [UX+Dev] P1-1 desk implementation**
  ```text
  Ground desk variety and Trending in source evidence

  Select distinct questions within and across categories. Build Why now
  from source names, item counts and edition-relative publication age.
  Require distinct publisher hosts or measured community engagement for
  Trending and retain truthful category shortfalls.
  ```
  Regenerated 37 topics: 24 Latest, 1 Trending and 12 Under the Radar; 37/37 Why now lines name source feeds and item counts. Build covers 37 provocations, pipeline typecheck passes, fixtures reject same-publisher corroboration and feed-rank-only Trending, and the browser displays unique questions with an honest 5-of-6 shortfall. Author frames/verdicts remain pending; no verdict was fabricated. P1 unit checks are wired into Pages; targeted browser checks are documented under `tests/browser/`.

- ✅ **2026-12-13 [UX]**
  ```text
  Add theme and novelty analysis to the competitive research

  The research page now assesses the typewriter theme against award
  winners (for: behaviour over decoration, typographic restraint;
  against: typewriter scrolling is common, the name contradicts Ghost's
  rule, competing metaphors, keyboard dependence) and places each
  feature on a common-to-novel spectrum. The source-backed question
  desk, Ghost's no-prose contract and the whole loop are the novel
  parts.
  ```
  Added Theme and Your novelty sections with sources (Hanx Writer coverage, typewriter-scrolling forum posts, marked as secondhand). Two new pending items: the author's name/metaphor decision and making the novelty visible. Next action unchanged. No runtime code changed.

- ✅ **2026-12-13 [UX]**
  ```text
  Add competitive research on award-winning writing tools

  docs/research-award-writing-tools-2026-12-13.html reviews 14 awards
  across 13 writing, journaling and focus products (Apple Design
  Awards, App Store Awards, Google Play Best of, Webby, Core77) and
  maps them to Ghostwriter: a capability scorecard, shared patterns,
  seven ideas to borrow with plans and done-when checks, and patterns
  to avoid. Adds six research-derived items to the tracker.
  ```
  Desk research from web sources listed on the page; vendor-only claims (iA Writer awards) and unconfirmed details (Ulysses' current Medium support) are marked. Ideas 1–3 feed P1-2/P1-5, ideas 4–6 are new pending items, idea 7 informs the deferred companion. Next action unchanged. No runtime code changed.

- ✅ **2026-12-13 [Dev] P0-1**
  ```text
  Sync production and reject invalid guide coverage manifests

  Merge current main into enchanted-diary and reject non-v2 manifests
  and populated manifests without provocations. Ship draft memory,
  recoverable guides, and draft recovery through the main branch.
  ```
  [PR #1](https://github.com/nazarsecrets/ghost-typewriter/pull/1) and [timestamp follow-up #2](https://github.com/nazarsecrets/ghost-typewriter/pull/2) merged. [Pages run 49168146156](https://github.com/nazarsecrets/ghost-typewriter/actions/runs/49168146156) succeeded for `a31611f`. Build reports 36 provocations; local and live Today show Current source desk. Live Ghost menu exposes draft memory. Production browser round trip reproduced both draft records by ID in a clean profile, preserved Shift+Enter and saved paragraph focus, retained newer copies on repeat restore, and rejected invalid files. Local `main` is current; future theme branches start there. Next action: P1-2.

- ✅ **2026-12-13 [Dev]**
  ```text
  Retain edit dates when preserving unchanged drafts

  Keep unchanged draft timestamps during autosave and backup preparation
  so an open local copy cannot incorrectly beat a newer backup.
  ```
  `drafts:check` 6/6 and build pass; browser restored a newer backup over an unchanged active draft, updated the editor, and confirmed autosave retained both imported text and edit date.

- ✅ **2026-12-13 [Dev] P0-2**
  ```text
  Preserve draft paragraphs and add validated backup recovery

  Retain exact paragraph arrays and active positions with legacy fallback.
  Add full JSON backup and validated restore by ID and newer timestamp.
  Keep editor focus after opening drafts and document unbounded storage.
  Run draft and guide-guard regression checks in Pages builds.
  ```
  Exact Shift+Enter blank lines and saved paragraph focus survive reopen; a downloaded two-draft backup reproduced every record in a clean browser profile. Repeated merge kept local copies, invalid JSON changed no drafts, and 320px drawer had no overflow. Build passes (36 provocations); `drafts:check` 6/6 and `ghost:check` 10/10 pass (including the timestamp follow-up below). Screenshot: `output/playwright/p0-draft-recovery-mobile.png`.

- ✅ **2026-12-13 [UX]**
  ```text
  Add a visual one-page version of the 2026-12-13 critique

  docs/critique-2026-12-13.html shows the writing loop's strong and weak
  stages, five key numbers, a scorecard, prioritized fix cards with
  done-when checks, and the recommended order. Same findings as the
  Markdown critique; no new claims.
  ```
  Published privately as an artifact for quick reading; content mirrors `docs/critique-2026-12-13.md`. Documentation only; next action unchanged (P0-1).

- ✅ **2026-12-13 [UX]**
  ```text
  Add intent-versus-implementation critique and reprioritize tracker

  Audit the shipped app, pipeline, Ghost worker and docs against the
  product intent (curiosity, momentum, invited help, published output).
  Record findings with step-by-step plans in docs/critique-2026-12-13.md
  and reorder the tracker into P0-P3, moving Enchanted Diary to on hold
  and the long-session comfort check back into active priority.
  ```
  Critique written from code and data, not docs alone: build passes, `ghost:check` 10/10, pipeline typecheck passes; found the branch's v1 manifest (guide check passes on "0 provocations"), unreachable Medium/text export, Shift+Enter paragraph split on draft reopen, templated Why now, and no outcome measures. Tracker reordered by priority; next action is P0-1. No runtime code changed.

- ✅ **2026-11-24 [UX+Dev]**
  ```text
  Add on-device draft memory to Ghost

  Ghost's menu can now find passages in the writer's other saved drafts
  that relate to the current draft or selection. Matching is lexical
  BM25 over paragraphs, runs entirely in the browser, sends nothing, and
  shows the shared words for each match. Records the author decision to
  build for novice and seasoned writers in the PRD.
  ```
  `src/draftMemory.ts` and a "Your own words" entry in Ghost's menu return up to three passages, one per draft, with title, date, paragraph and shared words. Available with reading off or AI unconfigured. `npm run build` passes; `npm run ghost:check` passes 10 tests, 4 of them new for draft memory. In headless Chromium, the related March paragraph surfaced and the unrelated draft stayed out, with no page errors and no overflow at 1440px or 390px (where the existing bottom sheet is used).

- ✅ **2026-11-19 [UX]**
  ```text
  Propose an opt-in Clippy-style Ghost companion

  Add docs/ghost-companion-design.md: Clippy lessons mapped to rules,
  Quiet/Companion/Mentor levels, boundary-only reactions, author-set
  Mentor habits, a Ghost-led opt-in tour of the existing onboarding,
  GSAP gesture plan, and the rule amendments awaiting author decision.
  ```
  Proposal only; Ghost stays in the right margin, Quiet remains the default, and no code changed. Author decisions and Phase 1 prototype added to Pending.

- ✅ **2026-11-17 [UX]**
  ```text
  Specify passage-anchored Ghost margin notes
  ```
  Added `docs/passage-notes-design.md` with intentional attachment, per-draft anchors, edit/split/merge and detached-note rules, wide margin and narrow sheet/toolbar layouts, accessibility, and prototype acceptance criteria. Linked from PRD; checked against current textarea selection, paragraph editing, and slip contract. Design only: no runtime change or validation claim. Stable IDs, undo mapping, highlight geometry, and author review remain implementation gates. Concurrent Enchanted Diary item and next action preserved.

- ✅ **2026-11-17 [UX+Dev]**
  ```text
  Move the Reflect lens and add optional guide overstrikes

  Keep the lens in the toolbar, recede reference guides without reflow,
  and persist reversible guide marks with each draft. Retain Anime.js
  and immediate reduced-motion states; keep GSAP limited to Ghost.
  ```
  Moved the lens out of the text column, added keyboard-accessible per-draft guide marks with stepped overstrikes, and fade guides to 0.68 after writing begins with hover/focus recovery and full opacity in forced colors/print. Ink-colored reference text preserves readability while dimmed. No progress meters or unsolicited onboarding. Updated PRD and README. Build and diff checks pass; Chromium verified reload persistence, reversible and keyboard marks, unchanged prose, stable manuscript position during fade, focus recovery, reduced motion/forced colors, and no overflow at 320px. Screenshots: `output/playwright/reflect-guide-marks-{mobile,desktop}.png`. Enchanted Diary remains next. Changes are local and uncommitted.

- ✅ **2026-11-17 [UX]**
  ```text
  Update the getting-started guide for the Reflect writing flow
  ```
  Updated README onboarding for optional angles, the first-paragraph cue, folded labels, shared manuscript, local saves/export, and deliberate Ghost reading; replaced obsolete Anthropic setup instructions. Checked labels and consent behavior against current source. Documentation only; no runtime tests needed. Overstrike and motion proposals remain pending; Enchanted Diary remains next.

- ✅ **2026-11-17 [Dev]**
  ```text
  Reconcile stale Ghost hosting tracker status
  ```
  Removed the superseded hosting pause record and duplicate pending hosting/Pages entries; live API and hosted UI validation and publication are recorded below. Remote rate-limit enforcement remains pending; Enchanted Diary remains next.

- ✅ **2026-11-17 [Dev]**
  ```text
  Require a copy-ready commit message on every completed tracker item

  Claude (CLAUDE.md) and Codex (AGENTS.md) now open each Completed entry
  with a fenced commit message, before the outcome, so the author can
  copy it first. Agents write the message but do not commit unless asked.
  ```
  Added the commit-message rule and format to both agent guides and the tracker header; the Reflect guides entry below follows it. Earlier entries are unchanged.

- ✅ **2026-11-17 [UX+Dev]** — Published Ghost at https://nazarsecrets.github.io/ghost-typewriter/ using Workers AI at `ghostwriter-reading.svr-ghostwriter.workers.dev/read`. Wrangler OAuth verified; endpoint TLS propagation resolved; disposable direct API and hosted browser readings returned structured slips with the original manuscript unchanged. CORS blocked-origin 403 and allowed preflight 204 pass; six contract tests, local build, and Pages workflow run `44171027143` build/deploy pass for `89492ec`. Preserved current remote topic manifest during merge. Reconciled hosting docs. Rate-limit observation is inconclusive and tracked separately. Enchanted Diary remains unimplemented.

- ✅ **2026-11-17 [UX+Dev]**
  ```text
  Fold Reflect guides to labels and cue the first paragraph

  Use the topic's Memory guide as the empty first paragraph's placeholder,
  add an "Angles, not steps" note above the guides, and fold the guides to
  label chips when Reflect opens on a draft that already has words. Each
  chip reveals one guide with the existing pathwayEnter motion. Folding is
  decided on entry only, so typing never reflows the page.
  ```
  Built three onboarding-reference changes in Reflect: the empty first paragraph uses the topic's Memory guide as its placeholder; an "Angles, not steps — use any, in any order." note sits above the guides; when Reflect opens on a draft that already has words, the guides fold to five label chips that each reveal one guide (existing `pathwayEnter` Anime.js motion, reduced-motion gated), with a Show all / Fold toggle. Folding is decided on entry only so typing never reflows the page. GSAP stays Ghost-only. `npm run build` passes; headless Chromium checked placeholder, note, no mid-typing fold, fold on return, chip reveal and aria-expanded, unfold, and no overflow at 320px, with no page errors.

- ✅ **2026-11-17 [Dev]** — Followed Cloudflare’s official agent setup instructions: installed all 22 Cloudflare skills globally under `~/.agents/skills/`, registered the enabled `cloudflare` MCP server at `https://mcp.cloudflare.com/mcp` in Codex user configuration, and completed OAuth (CLI reported successful login). Installer warnings concerned unsupported PromptScript global installs; Codex skills installed successfully. Optional beta `cf` CLI skipped because this project already has Wrangler configuration. Restart Codex to load the MCP server. This does not deploy Ghost or establish Wrangler authentication.

- ✅ **2026-11-11 [UX+Dev]** — Implemented Ghost's setup, static plume, six frames, four optional habits, per-draft reading defaults/persistence, five passage-aware lenses, frame checks, structured editorial slips, stale-result marking, cancellation/retry/offline states, and isolated GSAP. New critique leaves the manuscript editable and never requests rewritten prose; legacy saved Review text stays readable. Build and five contract/proxy tests pass. Browser checks covered consent, selection restoration, per-draft recovery, all lenses, invalid-response recovery, 320–1920px placement, fixed scroll position, reduced motion, immediate writing after close, and axe for setup/menu/slip; production anchors work without AI. `GHOST_VALIDATION.md` records evidence and remaining limits. An initial proxy template is present but undeployed; the complete feature remains In progress until the free hosted route and live-provider checks are resolved. PRD FR-5, the invocation document and agent guidance are reconciled.

- ✅ **2026-11-11 [UX+Dev]** — Today's source desk heading now reads "Synced 3h ago • Next sync in 5h", replacing "Updated <date>", in the format the author chose. `syncStatus()` in `src/topicSource.ts` counts down to the next scheduled check on the workflow's 8-hour cron (00/08/16 UTC), never to new ideas. It shows "Next sync due now" for up to 90 minutes after a missed slot, then "Next sync is running late", and after 24 hours "Last synced Oct 12 • New syncs haven't arrived". The line re-renders each minute, and Evergreen desks show no sync line. `SYNC_INTERVAL_HOURS` must match `.github/workflows/topics.yml`. Validation: `npm run build` passes, and a script checked each state's wording at sample times. No browser check was run. The current local manifest (2026-10-12) shows the stale wording until the Pages deploy and the scheduled refresh are live.

- ✅ **2026-11-11 [UX]** — Author confirmed distinct layouts: keep the prompt/guided view centered and the focused manuscript on its OneNote-style, left-aligned open canvas. Current CSS already implements this direction; no runtime changes or new browser validation were needed. This layout decision does not close the held long-session comfort assessment. Optional Enchanted Diary Phase 1 remains next.

- ✅ **2026-11-11 [UX+Dev]** — Removed the manuscript title's visible focus border to match the paragraph editor's native-caret treatment; forced-colors mode retains its Highlight outline. `npm run build` passes; browser QA not run. The optional Enchanted Diary Phase 1 remains next.

- ✅ **2026-11-09 [UX+Dev]** — Closed the 2026-10-18 sound/grain item after verifying its existing implementation: carriage audio follows paragraph creation, Shift+Enter and title navigation stay silent, strikes play when enabled, and muting persists after reload. Static grain loads on Typewriter Reflect and is removed in forced colors and print; Write remains smooth white per the superseding 2026-11-04 canvas decision. Production build passes; browser checks confirmed these behaviors and no console errors, plus paragraph creation under reduced motion without a new carriage transform. No runtime changes were needed. Enchanted Diary remains unimplemented; excluding Typewriter sound and its control remains a requirement of that pending theme, not a validated theme feature. Author's newer canvas comfort follow-up remains next.

- ✅ **2026-11-04 [UX+Dev]** — Replaced the Write sheet and desk with a OneNote-style open white canvas from the author's reference, superseding the two sheet entries below. No edges, shadow, or grain on Write; text starts at the upper left in line with the header; the column stays capped at 672px with open space to the right. Title now comes first, with date and time beneath it, and the "Your manuscript" label is gone. The date shows the last save because drafts store no creation date. Free positioning, sideways growth, and ruled lines were not built, since they would require replacing the paragraph editor. The machine-illustration pending item is dropped as moot. Validation: `npm run build` passes; browser checks from 1920px to 320px, and with reduced motion at 1280px, covered typing, paragraph creation, reload recovery, no horizontal overflow including during Return, caret at 0.296–0.297 of viewport height, and no console errors. axe not re-run.

- ✅ **2026-11-04 [UX+Dev]** — Author asked for more breathing room at the sides of the sheet. Inner side margins grew from 44px to 96px on desktop and 16px to 28px on phones; the sheet widened from 760px to 864px so the desktop text column stays 672px and line length is preserved. Phone lines are slightly shorter. Validation below in the same session: measured at 1440, 1280, 1024, 800, 390, and 320px with no horizontal overflow.

- ✅ **2026-11-04 [UX+Dev]** — Restyled the Write sheet from the author's typewriter reference: crisp warm white (`#FFFEFA`) with square corners, a hard edge and contact shadow, on a warm desk (`#E8E1D2`) scoped to Typewriter's Write view. Grain alpha dropped from .09 to .03 because it had dimmed the sheet to the desk's brightness; this also lightens Reflect. Graphite and rule are adjusted in scope (graphite 5.35:1 on desk, 6.90:1 on sheet). Column width, Return shadow behavior, and motion code are unchanged. Validation: `npm run build` passes; browser checks at 1280px and 390px, with and without reduced motion (1280px), covered typing, paragraph creation, no horizontal overflow, and no console errors; the caret settled at the same position as the old layout (0.296 of viewport height at 1280px). axe was not re-run. The machine illustration in the reference was not built; that decision is under Pending.

- ✅ **2026-10-18 [UX+Dev]** — Preserved partial source-backed desks in `src/topicSource.ts`; Today now discloses total and per-category shortfalls without mixing in Evergreen or filling missing slots from other categories. Updated PRD status. Validation: production build/guide coverage, pipeline typecheck, and diff checks pass; Playwright verified 2/1/0, 0/0/1, and 2/2/2 desks, stale labeling, Refresh preferring unseen source IDs while retaining a partial desk, empty/invalid/network-failure Evergreen fallback, 390px overflow, topic → guided writing → reload recovery, and Enter creating a second paragraph. No page exceptions; the deliberately aborted manifest produced the expected network error. Session/draft persistence code is unchanged. The author sound-and-motion session remains next; diary implementation remains pending.

- ✅ **2026-10-17 [UX+Dev]** — Read `enchanted_diary_spec.md`, canonical guidance, and current editor/storage integration; recorded a two-phase optional-theme plan in `ENCHANTED_DIARY_PLAN.md` with preservation gates and explicit resolution of the spec's Enter-to-submit/new-AI scope conflicts. Planning only; no runtime changes or theme validation performed. The author sound-and-motion session remains next.

- ✅ **2026-10-12 [UX+Dev]** — Built the editorial quality-review loop for live provocations. **Record:** every `topics:build` now writes `data/editorial-review.json` (never shipped to the client) with the keywords that put each source under its frame, and flags three weak cases: no theme matched, theme supported only by the description, and two themes tied. `npm run topics:review` prints the flagged topics, the keywords behind them, and questions carried by more than two topics. **Verdicts:** `data/editorial-verdicts.json` lets the author drop a topic or file it under a named theme; verdicts cannot change dates, sources, or category reasons, and stale or unknown-theme verdicts are reported instead of applied. **Rules tuned from a live snapshot of 43 topics:** keywords now match whole words (substring matching had read "ai" inside other words and filed pieces such as "Password Reset UX" and "SaaS Search UX" under the AI frame), a headline hit outweighs a description hit, job-posting headlines are dropped, and the Interfaces theme gained six keywords; 8 of 43 topics changed frame. **Evidence:** drop, retheme, unknown-theme, and stale verdicts each verified against a real build, then the verdict file reset to empty; pipeline typecheck and `npm run build` pass. The run refreshed `public/topics.json` (42 topics, 18 flagged). New frames were not written; that is the author item now under Pending. The author sound-and-motion session remains next.

- ✅ **2026-10-06 [UX+Dev]** — Completed the Today → Write manuscript pass. **Keyboard:** Backspace at a paragraph's start merges it into the previous one and Delete at its end merges the next one in, with the caret placed at the join either way; arrow keys at a paragraph edge cross into the neighbour; modified keys, selections and IME composition stay native; Enter in the title moves to the first paragraph. **Focus:** skip link to main, the heading takes focus at the top of the page on Today/Reflect/Review, the native caret remains the paragraph focus indicator (a trial 2px signal gutter rule was removed after the author saw it read as an outsized second cursor beside the caret; forced colors keep a Highlight outline). **Readability:** past paragraphs rest at 0.82 and distant ones at 0.68 instead of 0.72/0.42. Fixed a WCAG 2.5.3 failure on Today: source links' accessible name now starts with their visible source name. **Browser evidence (Playwright, 1280px and 390px, motion and reduced motion, 98/98 checks):** 68 characters per line at 22px/1.65 in a 672px column on desktop, 39 at 19px in 338px on a phone, 14px paragraph gap, no horizontal overflow on Write or Reflect; all boundary keys verified in both Write and Reflect; zero sheet, shell or line movement while typing, returning and erasing under reduced motion; axe clean on Today, Reflect and Write; no console errors. Production build passes.

- ✅ **2026-10-06 [UX+Dev]** — Added a Copy Markdown action under the writing view's Export menu and in Review, sharing the Markdown download serializer. The clipboard text preserves the H1 title, paragraph breaks, and H2/H3 reflection-note hierarchy, with success/failure feedback. Browser checks matched copied and downloaded content, verified Escape/focus behavior and no console errors; production build passes. The author sound-and-motion session remains next.

- ✅ **2026-10-06 [UX+Dev]** — Added a right-edge delete icon to each Recent drafts row, visible on hover/focus and always visible on touch. The separate Open button preserves row editing; deletion requires confirmation. Deleting the active draft rotates to a blank session and stays deleted after reload. Browser checks covered hover, focus, cancel, active/inactive deletion, persistence, icon placement, and no console errors; production build passes. The author sound-and-motion session remains next.

- ✅ **2026-10-06 [UX+Dev]** — Removed the Today subtitle's desktop-only left indent so it aligns with the heading; browser measurements showed matching left edges at 1280px and 390px, and the production build passes. The author sound-and-motion session remains next.

- ✅ **2026-10-06 [UX+Dev]** — Kept the existing Anime.js library and tuned its key response to a short active-line step with a small impact; erase reverses and rapid typing softens the pulse. Return now moves the sheet 8px with a brief shadow change beside the recorded carriage cue. Browser checks showed both motions settling to rest, paragraph creation and typing intact under reduced motion, and `npm run build` passing. The author's long-session verdict remains open.

- ✅ **2026-10-06 [UX+Dev]** — Replaced the synthetic buffers with eight short strikes adapted from the author-linked Pixabay old-typewriter recording and a separate scrolling cue on Enter. The opt-in toggle and saved preference remain. The full recordings are excluded from the app; source and adaptation details are recorded in `public/sounds/README.md`. Build passes; browser checks confirmed strike and carriage playback, mute, preference after reload, and no alerts or console errors. Authenticity and long-session comfort await the author's session.

- ✅ **2026-10-06 [UX+Dev]** — Built the author-requested opt-in typewriter sound: four subtly varied, locally generated buffers each for letter, punctuation, space, erase, and Return with a brief bell; a fixed-header Sound on/off button starts muted and stores the preference separately from drafts. Browser checks confirmed silence by default and after muting, all five sound classes when enabled, persistence across reload, sound in Write and Guided Reflect, no sound for arrows or shortcuts, and a visible control without phone overflow at 320px. Build and console checks pass. Authenticity and long-session comfort remain author judgments.

- ✅ **2026-10-06 [UX+Dev]** — Reduced the oversized space between manuscript paragraphs: line height 2.15 → 1.65, grid gap 28 → 14px, and textarea minimum height 52 → 40px. Browser check with three short paragraphs measured 54px between paragraph tops, with Return behavior intact and no console errors; production build passes. The author comfort check remains the next action.

- ✅ **2026-09-29 [UX+Dev]** — Typewriter quick wins by phase, then §10. **Phase 2
  (§5 input-specific response):** a keystroke's mechanical work now depends on what
  the key does — letter +0.55px, punctuation +0.61px (a sharper strike), space
  +0.36px (a soft tick), Backspace/Delete **-0.50px** (a reverse, back up the
  line). Arrows, modifiers and shortcuts produce nothing, per §5's warning that
  restraint protects the writing experience. **Phase 3 (§6 Return as the hero
  interaction):** Return now moves the machine rather than the line — the sheet
  travels 2.4px and returns while its shadow deepens, over 260-300ms, on top of
  the existing line advance. **§10 Paper and surface:** the page could not respond
  until it was an object, so the manuscript is now a sheet on a desk — the shell
  takes `--paper`, the sheet `--sheet`, with a soft resting shadow that deepens
  only on the carriage return via an animated `--sheet-lift` custom property.
  The page is never animated continuously. Measured: all five input classes
  distinct, carriage travel -1.71px with shadow lift peaking at 0.83, paper
  returning to identity and lift 0 at rest, and **zero movement of any kind under
  reduced motion**. Sheet is 760px wide with a 672px measure on desktop and 370px
  with a 338px measure on a phone, no horizontal overflow. Regression clean: axe
  reports no violations across all four surfaces in both motion modes, the 30%
  anchor and opacity ladder are unchanged, and no console errors. Moved the strike
  from the parent to `ParagraphEditor`, which knows both its own element and the
  key, removing a ref-map lookup. **Deliberately not done:** the paper grain §10
  offers, which contradicts the standing no-paper-texture instruction, and sound
  (§8), which needs a Web Audio build and a remembered mute preference. Synchronized
  the PRD, POC, implementation plan, CLAUDE.md, interaction report, and Idea 10 with the
  shipped response; the Plume is documented as fully unwired.


- ✅ **2026-09-29 [UX+Dev]** — Manuscript keyboard and accessibility pass across
  Today → guided writing → focused writing, run with axe-core plus keyboard-only
  traversal, since axe cannot test operability. axe found one issue (no level-one
  heading in Write, because the manuscript title is an `<input>`); **the keyboard
  pass found four more, all in the drafts drawer**, which was an `<aside>` with no
  dialog semantics: focus never entered it, Tab escaped to the toolbar behind it,
  **Escape did not close it**, and focus was not restored on close. It is now a
  `role="dialog" aria-modal="true"` element with an accessible name, focus moved
  to its first control on open, Tab cycling inside it only, Escape closing it, and
  focus returned to the Drafts trigger (which now carries `aria-haspopup` and
  `aria-expanded`). Added a visually hidden `h1` mirroring the manuscript title,
  and `role="group" aria-label="Manuscript"` so the paragraph textareas are not a
  bare list of unlabelled fields. **Removed three `role="status"` live regions**
  from the routine save indicator: they announced "Saving… / All changes saved" on
  every pause, which is the opposite of PRD FR-4.4's "autosave is silent unless it
  fails" — the indicator stays visible and the failure path keeps `role="alert"`.
  Verified clean: axe reports no violations in all four surfaces under both full
  and reduced motion, and a keyboard-only run reaches Today → a topic → guided
  writing → focused writing, types two paragraphs, opens and dismisses the drafts
  dialog, and restores focus, with no console errors. Deliberately not added: a
  skip link — the header carries four controls and choosing a topic focuses the
  manuscript directly, so there is no block to bypass. The manuscript textareas
  keep no focus outline by design; the caret is their focus indicator.


- ✅ **2026-09-29 [UX+Dev]** — Muted the quill and started the typewriter. The
  author's instrument is a typewriter, so the plume no longer fits the theme;
  note this overrides `typewriting-feel.md` §11, which would have kept the plume
  as a second layer for the writer's *state*. `PlumeCursor` is unwired from the
  app with the component, its inkwell and its CSS retained, so the decision is
  reversible; bundle 291.9 -> 277.7 kB. Added `paperImpulse` as a named motion
  behaviour: Phase 1 of the document, stage 3 only — the active line answers a
  keystroke with a sub-pixel impulse, deliberately below the 0.5-1px the document
  suggests because writing-time motion has already been rejected once for comfort.
  It is local to the line, never the application, replaces rather than queues, and
  scales down with typing speed. Measured: deliberate keystrokes move the surface
  0 -> 0.60px and back over 54 frames; sustained typing peaks at 0.46px; the
  surface returns to identity with no backlog after typing stops; reduced motion
  produces zero movement. **Input is untouched** — keydown to commit is a median
  of 0.3ms, p95 0.6ms, max 1.3ms, with all 117 characters of a two-paragraph test
  present. Fixed a wiring bug found in verification: the impulse looked up only
  the Write ref map, so it never fired in Reflect. PRD FR-4.6 marked muted with
  the reason; CLAUDE.md records the typewriter theme and that the text model is
  always authoritative.


- ✅ **2026-09-29 [UX]** — Editorial pass over the 60 authored guide sets, driven by
  a phrasing audit rather than spot-checks. Found and fixed four faults: **11
  System guides were ungrammatical** ("How did how teams recognize coordination
  and record decisions shape what happened?" — the subject is the *way* a thing is
  done, now "How did the way …"); **59 of 60 People guides ended in the same
  clause** ("… experience that decision?"), several straining grammar and
  presupposing a decision the other four guides had not established — rewritten
  across five constructions sized to each subject, with 8 two-party subjects
  rewritten by hand to keep both parties in fewer words; **People guides ran long**
  (median 91 chars, max 113) — now median 81, max 88; and **Memory and Outcome
  openings were 52% and 62% identical** across the desk — now 25% and 31%, so a
  returning author stops meeting the same sentence shape every session. Thirteen
  lines over 88 chars were shortened, since longer lines wrap to a third row in the
  phone guide list. Verified: guides render for source-backed and Evergreen
  prompts on desktop and phone with no horizontal overflow, and the phone guide
  list measured **248px both before and after** the rewrite on the same prompt —
  the copy changes did not affect height (the 224.8px in the earlier entry was
  measured on a different prompt, so it was never a like-for-like comparison).

- ✅ **2026-09-29 [Dev]** — Made the guide-coverage promise real. There was **no
  coverage check in the repo** — an earlier claim that the build enforced it was
  wrong. Added `tools/check-guide-coverage.mjs` and wired it into `npm run build`
  (`npm run guides:check`): it fails the build when a manifest provocation or
  Evergreen prompt has no authored copy, when a set is not exactly five guides,
  when any line exceeds 88 characters, or when the "how did how" stacking
  reappears. Verified it exits 1 on a seeded fault and passes on the real data:
  60 sets covering 33 provocations and 24 Evergreen prompts.


- ✅ **2026-09-29 [UX+Dev]** — Guided-editor validation produced a concrete comfort failure: the author found the quill distracting/tiring and selected native caret during writing, quill only for transitions. Removed typing, line-wrap, and idle reactions; preserved entering/leaving and reflection handoffs, with input interrupting them. A 159-second automated walkthrough preserved 305 words, four paragraphs, an earlier edit, and reload state. Tightened the evaluated AI-judgment guides, removing the assumption that the recommendation was wrong; mobile guide height reduced 247.5 → 224.8px. Revised behavior verified: zero visible quill frames while typing/idle, transitions work, reduced motion hides the quill, native caret and persistence retained. Build/diff checks pass. Full evidence and limits: `docs/guided-editor-validation.md`. Revised long-session comfort remains an author follow-up, not a claimed pass.

- ✅ **2026-09-29 [UX+Dev]** — Verified the existing quill satisfies the typing-as-reward prototype; no additional visual or audio effect added. Browser samples measured deliberate-key feedback at 1.97px / 1.97° versus sustained 60ms typing at 0.8px / 0.7°, zero idle frames during continuous typing, one idle adjustment after stopping, all 81 characters preserved, and native-caret fallback under reduced motion. Updated POC §4 and log idea 10; long-session comfort remains a real-use question. Removed one stray closing CSS brace found by verification; production build now passes without warnings. Evidence: `output/playwright/typing-feedback-verification.json`.

- ✅ **2026-09-28 [UX+Dev]** — Replaced identical generic bullets with 60 distinct authored five-guide sets matched to the exact main provocation or Evergreen ID (36 pipeline prompts + 24 Evergreen topics). Guides derive from the selected topic on render, including restored drafts, without AI calls. Coverage validation includes every current manifest topic; build and diff checks pass. Browser QA verified different guides for two prompts within the same theme, reload persistence, and no mobile overflow. Updated guide requirements in PRD, POC, and implementation plan; existing writing-motion work and next action preserved.

- ✅ **2026-09-28 [UX+Dev]** — Judged the plume and inkwell by writing with them,
  and changed both on the evidence. **Size:** wrote a real multi-paragraph passage
  at 68 / 58 / 50px and compared. 68px was wrong — the feather's full mid-section
  crosses the line above and sat on top of a word. The bound is typographic: with
  a 2.15 line on 22px serif, the previous line's x-height is ~57px above the
  current baseline, so any feather above ~58px crosses the words rather than the
  gap. Settled at **60px** (the floor of the author's 60-80px range), where only
  the narrow tip grazes the descenders, and gave opacity back from 0.72 to
  **0.82** since there is less to see through. **Inkwell:** measured placement at
  five viewport shapes and found two faults — the well overlapped the text column
  by 6px at every width (it was clipping the first character of the manuscript
  placeholder), and at `56vh` it sat above the writing line on short viewports, so
  the plume travelled down into it. Re-anchored to the bottom-left margin
  (`bottom: 14vh`, `left: max(12px, calc(50% - 476px))`): now a consistent 34px
  gap from the column at 1000-1920px wide, always on screen, and at or below the
  writing line on every shape tested. Regression clean at the settled values: nib
  exact (60px desktop, 46px phone), all five transitions, 30% anchor, opacity
  ladder, reduced motion, selection hiding, no overflow, no console errors. Build
  passes; PRD FR-4.6 records the legibility bound so the size is not re-raised
  without re-deciding the line height.

- ✅ **2026-09-28 [UX+Dev]** — Plume as a real writing instrument, against the
  author's quill-and-inkwell reference. No flow, autosave, pathway or critique
  behaviour changed. **Drawing:** redrawn on a taller 34x56 proportion at 68px
  desktop / 46px phone, taking the reference's character — soft rounded tip
  instead of a point, fullness high on the feather, a pronounced shaft curve, and
  dense fine barbs. The vane outlines and barbs are now *generated* geometry
  (`tools/quill-geometry.py`) rather than hand-written path data: smoothed width
  profiles, raked barbs set clear of the shaft, and a deterministic jitter so the
  edge is not a perfect arc. Regrouped to the three animation groups the spec
  asks for — feather body / shaft / nib — with no barb animated individually.
  The inkwell was redrawn as a squat bottle with shoulders, a neck collar and
  heavy ink, replacing the rounded tub. **New behaviour:** line wraps now read as
  a larger move than a keystroke (a ~300ms travel down and back, then a landing);
  entering a writing session lifts the plume out of the inkwell in the left
  margin and travels it to the caret; leaving stows it back. **Fixed a real
  regression found in verification:** returning from Review came out of the
  inkwell instead of being handed back, because `active` treated Review as
  outside the session. A writing session now spans Reflect, Write and Review —
  only Today is outside it. **Legibility trade:** at 68px the feather crosses the
  line above, which no line height can fully clear, so the quill sits at 0.72
  opacity and the manuscript line height went 1.95 -> 2.15; text now reads
  through it. Verified in Chrome: enter session hidden->lifting->resting with the
  inkwell fading to 0.85 and back; one `wrapping` event on a wrapping sentence;
  reflection->write hidden->arriving->resting; leave session stowing->hidden;
  Review departing at 59ms -> responding -> returning to the exact caret position
  it left (y 269.1075 both sides). Nib anchoring exact at both sizes (68px dx=0
  dy=0 desktop, 46px on phone). Regression clean: 30% anchor, opacity ladder,
  reduced motion (no plume, native caret), selection/blur/IME hiding, mobile
  tap-to-write, no overflow, no console errors. Build passes; PRD FR-4.6 and
  CLAUDE.md updated.

- ✅ **2026-09-28 [UX+Dev]** — Rebuilt the Plume as a richer, physical quill. No
  product flow, state, or storage behaviour changed; `PlumeCursor`'s props are
  untouched, so `ghostwriter.tsx` needed no edit beyond the taller line's resize
  floor. **Drawing:** a custom 38px quill in four groups (nib / shaft / wide vane /
  narrow vane) — asymmetric vanes meeting along a curved shaft, bare calamus,
  raked barbs set clear of the shaft, and a slim cut nib a shade darker than the
  feather. Iterated three times against zoomed renders; the first two read as a
  leaf on a stick. **Anchoring:** position is now expressed from the nib tip, not
  the SVG box — measured landing is dx=0, dy=0 against the baseline immediately
  after the last glyph — and every transform pivots on the nib, in both the
  wrapper and the SVG groups. **Physics:** velocity-aware reaction (measured 2.18°
  for deliberate keys vs 0.69° for continuous typing, which flows horizontally
  instead of restarting), animations cancelled and replaced rather than queued,
  and real feather lag (nib peaks at 160ms, shaft ~200ms, vanes ~210-230ms).
  Added the microscopic ink contact under the nib, the single idle adjustment
  after ~3.8s, the depart/return handoff around Review, and the reflection
  transition where the nib draws a curved stroke from the question to the first
  baseline (verified drawing 1 -> 0). Manuscript line height 1.75 -> 1.95 with
  more paragraph air so the feather never collides. Raised the visibility guard by
  the feather's height so the quill never overlaps the fixed header. **Also closed
  the branch the last entry could not reach:** drove the Review path by
  intercepting the request locally (no external call) — departing at 55ms, flight
  fading out, responding, then returning to the exact caret position it left
  (y 269.1075 both sides). Regression clean: 30% anchor holds, opacity ladder
  unchanged, reduced motion still renders no Plume and restores the native caret,
  selection/blur/IME hiding intact, mobile tap-to-write works, no overflow, no
  console errors. Build passes. PRD FR-4.6 rewritten to specify the drawing,
  anchoring, writing physics, states and contract.

- ✅ **2026-09-28 [UX+Dev]** — Completed the Plume job: browser verification and
  docs alignment. Verified in Chrome at 1280x900, 1280x620 and iPhone-sized, full
  and reduced motion. The Plume tracks the measured caret (moves exactly with the
  text through a 150px scroll: 216 -> 66 as the caret goes 226 -> 76); the state
  machine settles resting -> one `thinking` breath at 1.4s -> resting and never
  loops; it hides on selection, blur, and IME, restoring `caret-color` each time;
  under `prefers-reduced-motion` it does not render at all and the native caret
  returns; editing, selection and text integrity are untouched throughout; no
  console errors anywhere; no horizontal overflow on mobile. Confirmed that the
  coarse-pointer rule at `ghostwriter.tsx:325` is deliberate, not a focus bug —
  opening a document on touch does not summon the keyboard, and tap-to-write then
  focuses, shows the Plume and persists text. Save states and timestamps are in
  place. Documented the Plume as PRD FR-4.6 and in the implementation plan and
  CLAUDE.md conventions (motion now reads "six named behaviors plus the Plume
  cursor states; no state may loop"), and synced the stale writing-rule numbers
  across PRD and POC to the settled 30% anchor and 1 / 0.72 / 0.42 ladder, marking
  POC's anchor / quiet-floor / settle-timing questions answered. Build passes.
  Not verified: the departing/responding states during Review, which need a build
  with a key configured — carried as the next action.

- ✅ **2026-09-28 [UX]** — Raised the writing position: the live line sat at 42% of
  the viewport and read as too low, especially at the start of a draft where only
  ~30px of scroll exists and layout, not the anchor, sets the height. Moved
  `WRITING_ANCHOR` to 0.30 (0.33 first, then 0.30 by the author's eye) and cut the
  space above the first line (`.manuscript`
  padding-top `clamp(64px, 12vh, 140px)` -> `clamp(40px, 7vh, 96px)`, `.paragraphs`
  margin-top 56 -> 40px) so the opening line starts where the anchor would hold it;
  trailing space raised to 72vh to stay above the 67vh the new anchor needs. The
  line now sits at 290px of a 900px viewport (32%) identically on the first
  keystroke and deep into a draft — it never moves. Re-verified: no drift during
  typing, ladder unchanged, no console errors, no mobile overflow, reload persists.
  Build passes.

- ✅ **2026-09-28 [UX+Dev]** — Browser QA of the writing-space pass (Playwright on
  Chrome, 1280x900 and iPhone-sized). Found and fixed four defects the build could
  not catch: three later `.reflection-stage textarea` override rules still boxed the
  new paragraph surface (one with `min-height: 45vh`, which also drove a React
  "Maximum update depth exceeded" loop against the auto-resize); the global
  `:focus-visible` outline drew a literal box around the live paragraph (now
  suppressed for `.manuscript-paragraph` only — the caret is the focus indicator);
  the caret followed a paragraph split one frame late and dropped keystrokes, fixed
  by moving focus and auto-resize to `useLayoutEffect`; and `.manuscript`'s 50vh
  trailing space was less than the 60vh the 40% anchor needs, so the last lines of a
  short draft could not reach the writing position (now 64vh). Also aligned the dead
  `.writing-line` gutter style to 40vh. Measured: the caret holds at 380px of an
  900px viewport (40% = 360) while a paragraph grows 77 -> 193px, identical across
  nine samples under reduced motion; scroll is bit-identical during typing and only
  moves on the 600ms settle; the opacity ladder reads 0.42 / 0.42 / 0.72 / 1 and a
  revisited paragraph returns to full ink. No console errors, no horizontal overflow
  on mobile, reload persistence intact. Production build passes.

- ✅ **2026-09-28 [UX+Dev]** — Writing-space pass, on the author's direction. Removed
  the bordered "prompt box" from Reflect (a leftover holding pen that read as a chat
  composer) and gave Reflect the same borderless paragraph surface as Write, so there
  is now one writing surface in the app. Made the fixed writing position hold the
  *caret line* rather than the paragraph top, anchored at 40% with settle-on-pause
  (600ms) instead of immediate refocus, and honoured the anchor under reduced motion
  as an instant jump — the position is the rule, only the travel is motion. Deepened
  the focus falloff to 1 / 0.72 / 0.42 (active / previous / older) as the author's
  tuning choice, superseding the 0.82 candidate in POC.md §2; the values now live as
  exposed constants in `src/motion.ts` and are mirrored by `is-past` / `is-distant`
  resting styles so reduced motion keeps the same hierarchy. Fixed a latent bug where
  `quietParagraph`'s inline opacity left a revisited earlier paragraph permanently
  dim. Production build passes; browser QA is the next action.

- ✅ **2026-09-28 [UX+Dev]** — Replaced the sequential Memory/Tension/Outcome/System/People flow with five plain reference bullets beneath the main prompt. One borderless manuscript is shared with focused writing; removed per-question answers and progression. Preserved earlier notes for recovery. Updated product docs. Build and diff checks pass; browser QA confirms five bullets, shared manuscript content, reload persistence, and no mobile overflow.

- ✅ **2026-09-28 [UX+Dev]** — Reworked guided writing per the author's preference:
  compact prompts, substantially larger response surface, free question navigation,
  manuscript bypass, and explicit note transfer. Simplified manuscript controls;
  added stable-ID draft autosave independent of AI review, note preservation,
  export access, storage-error recovery, and title-excluded word count. Preserved
  the existing word-spacing fix and corrected selected-text Enter behavior.
  Production build and diff checks pass; browser QA verified desktop/mobile,
  reload persistence, note transfer, two-draft switching, Markdown export contents,
  simulated storage failure, HTTP 200, no horizontal mobile overflow, and no console
  errors. PRD, POC, and implementation direction updated; anchor tuning remains pending.

- ✅ **2026-09-28 [UX+Dev]** — Fixed Reflect prompt rendering: words were jammed
  together because the `Words` component put the inter-word space inside the
  `display:inline-block` `[data-word]` spans (trailing whitespace is trimmed in
  an inline-block box). Moved the space to a text node between spans; animation
  target preserved. Typecheck and production build pass.
- ✅ **2026-09-09 [UX]** — Re-evaluated and reordered the tracker after the
  source-to-provocation work: Choose → Write now leads the focused POC, paper
  work follows in dependency order, and discovery robustness, Ghost, release,
  and optional enrichment are explicitly separated.
- ✅ **2026-09-09 [UX+Dev]** — Replaced source-headline prompts with a validated
  v2 source → signal → provocation model: deterministic lens-based questions,
  neutral Why now context, stricter relevance, diverse rotation, and provenance-
  only headlines; rebuilt a 33-topic balanced manifest and verified Today,
  Refresh, and Reflect in-browser plus TypeScript and production builds.
- ✅ **2026-09-09 [UX+Dev]** — Redesigned Today as a responsive editorial desk
  with one rank-first lead story, five quieter signals, visible editorial lenses,
  honest provenance, and complete loading/empty states; verified desktop,
  mobile, refresh, selection, and Evergreen behavior, with Lighthouse scores of
  100 performance / 100 accessibility / 100 best practices.
- ✅ **2026-09-08 [UX+Dev]** — Connected Today to the provider-independent
  topic loader, added source/category provenance and honest stale/Evergreen
  labels, wired refresh rotation, and verified source-backed and fallback flows
  in-browser with no topic-selection Anthropic request when unconfigured;
  synchronized the PRD and implementation-plan status.
- ✅ **2026-08-28 [UX]** — Audited the intentional-writing considerations
  against PRD, POC, implementation plan, README, and ideas backlog; confirmed
  coverage and preserved the distinction between documented direction and
  pending UI implementation.
- ✅ **2026-08-28 [UX]** — Integrated the intentional-writing doctrine across
  PRD, POC, implementation plan, README, and ideas backlog: World / Me / Ghost,
  Discover → Choose → Write, optional Guided Reflect, invoked Ghost, raw-draft
  authority, and typing as intrinsic reward.
- ✅ **2026-08-28 [Dev]** — Added root `AGENTS.md` with the mandatory
  tracker workflow, mirrored the rule in `CLAUDE.md`, and established UX / Dev /
  UX+Dev classification for every meaningful project action.
- ✅ **2026-08-28 [Dev]** — Revalidated the current app and topic pipeline after
  the tracking-rule setup: `npm run build` and the pipeline TypeScript check pass.
- ✅ **2026-08-28** — Provider-independent topic pipeline: sources (RSS/DEV/HN/arXiv/GitHub), normalize, dedupe/cluster, rank, categorize, validated `public/topics.json`; verified live (11/12 sources, 50 topics)
- ✅ **2026-08-28** — GitHub Action `topics.yml` (8-hour schedule + manual), commits manifest on change
- ✅ **2026-08-28** — Client `topicSource.ts` loader: manifest fetch/validate, balanced 2/2/2 selection, seen-ID rotation, Evergreen fallback
- ✅ **2026-08-28** — `src/topics.ts` reworked to PRD-honest Evergreen desk (stable IDs, no synthetic recency)
- ✅ **2026-08-28** — PRD, IMPLEMENTATION_PLAN, POC, log docs authored/aligned
- ✅ Phase 1 foundation: Vite + React + TS shell, sequential reflection, paragraph manuscript, fixed writing position, six Anime.js behaviors, versioned localStorage, separate review surface, export
