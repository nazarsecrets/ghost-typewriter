# Frame candidates and editorial decisions — 2026-12-14

**Status: accepted by the author on 2026-12-14.** Explicit session approval
covered all 12 frames and all three verdicts. They have been applied to the
existing frame lists, guide copy and `editorial-verdicts.json`. The checkboxes
below record that acceptance; source-grounded reasoning remains reviewable.

## Review evidence

`npm run topics:review` inspected the 2026-12-14T06:15:39.996Z snapshot:
38 topics, 16 flagged (flags overlap). Five prompts exceed two topics each:
7 on design-system exceptions, 6 on agent responsibility, 5 on research handoff,
3 on uncertain systems, and 3 on the Process fallback. The 12 candidates below
add three alternatives for each affected theme. They are original editorial
questions, not paraphrased headlines or evidence that a source makes a claim.

Structured staging files: `frame-candidates.json` and
`editorial-verdict-candidates.json`. Neither staging file is loaded by the topic pipeline; accepted content is copied into the canonical runtime files.

## Three accepted verdicts

### V1 · drop · `577be07924fc`

- [x] Accept · [ ] Strike
- Source: [Meet AI 2027 Conference (Dec 1)](https://smashingmagazine.com/2026/11/online-smashingconf-ai-2027/)
- Accepted theme: not applicable; remove from the desk
- Reason: Event promotion for the December 1 conference, rather than an observed product or design development. Exclude from the writing desk.

### V2 · drop · `7a7c98e576ea`

- [x] Accept · [ ] Strike
- Source: [Job Opening: Senior Experience Designer (Remote, Full-time; Europe)](https://www.nngroup.com/news/item/job-opening-senior-experience-designer-remote-full/?utm_source=rss&utm_medium=feed&utm_campaign=rss-syndication)
- Accepted theme: not applicable; remove from the desk
- Reason: Recruitment announcement. The senior-role keyword should not turn a job listing into a leadership provocation.

### V3 · retheme · `679cad795361`

- [x] Accept · [ ] Strike
- Source: [P2P Fraud Is a UX Problem: How One "Payment Confirmed" Button Empties Wallets](https://dev.to/unctech/p2p-fraud-is-a-ux-problem-how-one-payment-confirmed-button-empties-wallets-21ge)
- Accepted theme: Interfaces and attention
- Reason: The article examines how payment-state labels, checkmarks, timers and dispute visibility can obscure consequences. Interface attention is more specific than the generic Process fallback.

The event page was read as an event programme with ticket sales; the NN/g page
was read as a job listing. The DEV article was read through its public article
API: its interface-state argument supports retheming, while its fraud-frequency
and efficacy claims were not independently verified. No such claims are adopted
into the prompt or guide copy. The author explicitly accepted these recommendations as verdicts in this session. No source prose is copied into the candidate guides.

## Candidate frames

`How the work gets made` is the existing **Process fallback**, not a named
keyword theme: accepted WORK candidates must join `FALLBACKS.Process.provocations`.
The other candidates join their existing named theme. No new keyword mapping or
relevance judgement is implied by accepting a frame.

### DS-1 · Design systems and judgment

- [x] Accept · [ ] Strike

**What does a team lose when every design-system exception looks like a mistake?**

- **Memory:** Recall an exception that helped someone complete a real task.
- **Tension:** What did the shared rule protect, and what did the exception reveal?
- **Outcome:** What happened after the exception was allowed or rejected?
- **System:** How were exceptions recorded, reviewed, and shared with other teams?
- **People:** Whose experience was missing when the rule was judged?

### DS-2 · Design systems and judgment

- [x] Accept · [ ] Strike

**Which decision should a design system explain before it enforces a rule?**

- **Memory:** Think of a rule whose reason you had to ask someone to explain.
- **Tension:** Where did enforcing the rule conflict with understanding the problem?
- **Outcome:** What changed when the reasoning became visible?
- **System:** Which document, review, or tool carried the reason behind the rule?
- **People:** Who needed that explanation to make a sound decision?

### DS-3 · Design systems and judgment

- [x] Accept · [ ] Strike

**When does adopting a shared component make a product harder to understand?**

- **Memory:** Recall a shared component that did not fit a particular task.
- **Tension:** What became consistent, and what became less clear?
- **Outcome:** What did people do differently after the component was introduced?
- **System:** Which component assumption did the product inherit without discussing?
- **People:** Who had to work around the mismatch, and how did you notice?

### AI-1 · Designing with uncertain systems

- [x] Accept · [ ] Strike

**What should happen when an agent's next step is reasonable but unwanted?**

- **Memory:** Recall an automated action that made sense but was not what you wanted.
- **Tension:** Where did a plausible next step diverge from the intended one?
- **Outcome:** What happened when the person tried to stop or undo the action?
- **System:** Which boundary made permission, timing, or recovery explicit?
- **People:** Who carried the consequence of the unwanted action?

### AI-2 · Designing with uncertain systems

- [x] Accept · [ ] Strike

**Which part of an AI-assisted result needs a way to be checked?**

- **Memory:** Think of an output you could use only after checking one detail.
- **Tension:** What looked convincing before you knew whether it was correct?
- **Outcome:** What changed after someone checked the result?
- **System:** Where could evidence, limits, or an independent check be found?
- **People:** Who had the knowledge and time to verify the result?

### AI-3 · Designing with uncertain systems

- [x] Accept · [ ] Strike

**Where does the work go when AI makes the visible task faster?**

- **Memory:** Recall a task that became quicker after an AI tool entered the work.
- **Tension:** Which effort disappeared from view, and which effort remained?
- **Outcome:** What changed in the time spent checking, coordinating, or repairing?
- **System:** Which handoff or measure counted speed without counting the added work?
- **People:** Who took on the less visible work, and could they change it?

### RES-1 · Research that changes work

- [x] Accept · [ ] Strike

**What would let a research finding survive the next planning meeting?**

- **Memory:** Recall a finding that mattered during research but faded during planning.
- **Tension:** What competed with the finding when the team chose its next step?
- **Outcome:** Which decision changed, or stayed the same, after the discussion?
- **System:** How did the finding travel from its evidence into the planning process?
- **People:** Who could carry the finding forward, and who was absent?

### RES-2 · Research that changes work

- [x] Accept · [ ] Strike

**Which disagreement is your research plan avoiding?**

- **Memory:** Think of a research plan written while the team disagreed about the problem.
- **Tension:** Which assumption was easiest to leave outside the study?
- **Outcome:** What happened when the disagreement was addressed or left unresolved?
- **System:** How did the brief, method, or timeline shape what could be questioned?
- **People:** Whose account of the problem did the plan make hardest to hear?

### RES-3 · Research that changes work

- [x] Accept · [ ] Strike

**When does a polished research artifact hide an unresolved question?**

- **Memory:** Recall a diagram or report that looked clearer than the underlying evidence.
- **Tension:** What uncertainty became less visible as the artifact became more polished?
- **Outcome:** How did the artifact affect the next discussion or decision?
- **System:** Where could someone trace the artifact back to observations and limits?
- **People:** Who understood the uncertainty, and who saw only the finished artifact?

### WORK-1 · How the work gets made

- [x] Accept · [ ] Strike

**Which status in your workflow records a claim rather than a checked fact?**

- **Memory:** Recall a status you trusted before learning what it actually recorded.
- **Tension:** Where did a reported action look like a verified outcome?
- **Outcome:** What changed when the distinction became explicit?
- **System:** Which state, label, or handoff needed a separate verification step?
- **People:** Who relied on that status, and who could check it?

### WORK-2 · How the work gets made

- [x] Accept · [ ] Strike

**What should a product make easier to question when something goes wrong?**

- **Memory:** Think of a failure where the product made the next safe step hard to find.
- **Tension:** Which default encouraged continuing when someone needed to question it?
- **Outcome:** What happened after the person challenged the apparent state?
- **System:** How did escalation, dispute, or review fit into the main workflow?
- **People:** Who could interrupt the process before the consequence became final?

### WORK-3 · How the work gets made

- [x] Accept · [ ] Strike

**Where should a workflow slow down so people can recover control?**

- **Memory:** Recall a fast process that left someone without time to check or recover.
- **Tension:** What did speed help, and what did it make harder to notice?
- **Outcome:** What changed when a pause or recovery step was introduced?
- **System:** Which deadline, default, or dependency made slowing down difficult?
- **People:** Who needed more time, and who set the pace?

## Applying acceptance

1. Add only accepted questions to the relevant existing provocation list.
2. Add their exact question strings as keys in `src/writingGuideCopy.json`,
   each containing the five lines above in Memory/Tension/Outcome/System/People order.
3. Copy only accepted verdict records into `data/editorial-verdicts.json`.
4. Rebuild topics and run guide coverage, pipeline typecheck and the build.
   Review applied/stale/invalid verdict IDs and the new frame-reuse counts.
5. Re-run `npm run topics:review` weekly. This packet completes one prepared
   review, not a claim that a weekly author practice has already occurred.

Changing a theme's candidate count can change deterministic question selection
for existing topic IDs. Saved manuscripts and their stored topic copy must stay
untouched. More candidates do not guarantee no overused questions across an
entire manifest; the client still guarantees no repeated question within a desk.


## Applied validation — 2026-12-14

- Author accepted all 12 frames and all 3 verdicts in this session.
- `npm run topics:build` regenerated 36 source-backed topics.
- `npm run topics:review`: 3 applied, 0 stale, 0 invalid verdicts.
- Conference and job-listing IDs are absent; the P2P article is now under
  Interfaces and attention.
- `npm run build`: 72 guide sets cover 36 current provocations and 24 Evergreen
  prompts; every new question has exactly five nonempty guide lines within the
  existing 88-character limit.
- Pipeline typecheck and all nine P1 contract/desk/history tests pass.

Remaining reuse in this edition (not duplicate questions within one desk):

- 5 topics: **When does adopting a shared component make a product harder to understand?** (Design systems and judgment).
- 4 topics: **Which part of research work most often disappears between learning and deciding?** (Research that changes work).
- 4 topics: **How does product responsibility change when an interface can act on a person's behalf?** (Designing with uncertain systems).

The pre-review edition had five overused questions (maximum seven topics); this
edition has three (maximum five). This comparison includes a fresh source fetch,
so it is a snapshot comparison, not a controlled measure of frame quality.
Deterministic selection can still collide as source topics change. Revisit these
three clusters in the next weekly review rather than claiming overuse is solved
for every future edition. Dates and source evidence were not editorially rewritten;
saved manuscripts and their stored topics were not migrated.
