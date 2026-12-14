# Product Requirements Document: SVR Carriage (formerly SVR Ghostwriter)

> **Naming (author decision 2026-12-14):** the product is now **Carriage** (shown as SVR / Carriage) and the invited editor is **Query**, replacing "Ghostwriter" and "Ghost", whose name contradicted the rule that the editor never writes the author's prose. A carriage carries the page past the still writing line; a query is an editor's margin question to the author. Display text only: storage keys (`svr-ghostwriter-*`), file and component names, CSS classes, the Worker and the repository keep `ghost`/`ghostwriter`. Elsewhere in this document, Ghost means Query.

> **Guidance clarification (September 28):** Memory, Tension, Outcome, System, and People are passive, prompt-specific bullet guides for the main prompt, not separate questions or steps. Guide copy is selected by the exact provocation (or stable Evergreen ID), with separate authored sets for all current prompts; topic changes and restored drafts derive guides from their selected topic. One continuous manuscript sits beneath them and is shared with the focused writing view. Earlier reflection notes remain recoverable. This supersedes the step-based guided-editor description below.

**Status:** Draft for product alignment  
**Version:** 1.0  
**Last updated:** September 29, 2026
**Primary user:** The author  
**Target platform:** Responsive web application  
**Target hosting:** GitHub Pages with optional free serverless AI proxy

> **September 28 UX direction:** The author prefers a guided writing flow with smaller prompts and more writing space. Topic selection opens this spacious guided editor; a visible manuscript bypass remains available at every step. This updates the earlier direct-to-manuscript default below. Reflection notes can be moved into the manuscript explicitly. Drafts and notes save locally without AI review.

## 1. Product summary

SVR Ghostwriter is an intentional writing environment with an optional AI collaborator for a systems-driven B2B product designer who wants to publish grounded UX and product reflections on Medium and LinkedIn. It is not primarily an AI writing tool.

The closest mental model is:

> A typewriter that keeps a designer intellectually curious.

The product removes two recurring barriers:

1. Deciding what current topic is worth writing about.
2. Maintaining attention and momentum once writing begins.

Ghostwriter surfaces relevant material, guides the author through a short self-interview, and then retreats into a calm manuscript experience. Editorial critique is available without turning the manuscript into a chatbot.

The interaction principle is:

> The AI can move; the writing should feel still.

The Ghost behaves like a well-read collaborator sitting quietly across the room: absent while the author is thinking, available when intentionally invited, and never mistaken for the author.

## 2. Problem statement

Current writing tools separate inspiration, reflection, drafting, and editing into unrelated experiences. Generic AI writing products also tend to produce ideas or prose for the author instead of helping the author recover specific experiences and observations.

The author needs a lightweight environment that:

- Continuously supplies credible, current UX and product inspiration.
- Helps connect an industry topic to first-hand product work.
- Preserves the author's warm, grounded, quietly confident voice.
- Makes drafting feel physically steady and distraction-free.
- Protects work across refreshes and browser restarts.
- Does not depend on one hosted AI provider for basic operation.

## 3. Product opportunity

The opportunity is not another general-purpose editor or AI chat interface. It is a personal Ghostwriter environment where the system supplies movement around a stable manuscript:

- Sources and signals move into view.
- Reflection questions move one at a time.
- Editorial notes temporarily appear beside the work.
- The manuscript and current thought remain visually anchored.

### The three actors

| Actor | Responsibility |
| --- | --- |
| **World** | Supplies credible things worth noticing and thinking about |
| **Me** | Thinks, writes, argues, chooses, and remains the author |
| **Ghost** | Questions, challenges, connects, and refines only when invited |

The product must never allow Ghost to take over Me. This separation governs topic sourcing, manuscript behavior, AI invocation, review, and revision acceptance.

## 4. User and jobs to be done

### Primary user

A senior B2B product designer with a UX-generalist and systems-thinking practice. The user writes reflective articles grounded in research, complex workflows, realistic prototypes, team decisions, and observed outcomes.

**Audience direction (author decision 2026-11-24):** the product will be built out for writers in general, both novice and seasoned. Today the author is the only user, so single-author, on-device and account-free remain the V1 constraints. New work must serve both: seasoned writers keep silence and precision (Quiet Ghost), and novice writers can opt into structure and company (see `docs/ghost-companion-design.md`). Progress is shown through the writer's own words, never through scores or streaks.

**Draft memory (FR, prototype 2026-11-24):** from Ghost's menu, **Find related passages in my other drafts** matches the current draft or selected passage against the writer's saved drafts on this device. It returns up to three passages, one per draft, each with its draft title, date, paragraph number and the words it shares. Nothing is sent, and it works with reading off or AI unconfigured. Matching is lexical (BM25) in Phase 1; on-device embeddings may replace scoring later behind the same interface.

### Core jobs

When the user wants to publish but does not know where to begin, they want to see a small set of relevant current conversations so they can identify one that connects to their work.

When a topic feels promising but abstract, they want focused questions that recover a real memory, tension, system, person, and outcome.

When writing, they want the current thought to remain visually stable so they can sustain momentum without managing an editor interface.

When a draft exists, they want structured editorial feedback that improves clarity without replacing their voice.

When they return later, they want the manuscript, settings, reflection context, and editorial feedback restored exactly enough to continue.

## 5. Goals

### Product goals

- Reduce the time between opening the product and beginning a meaningful draft.
- Provide six credible inspiration topics divided across Latest, Trending, and Under the Radar.
- Ensure topic discovery continues without Claude or another hosted LLM.
- Turn reflection into a quiet self-interview rather than a dashboard of prompts.
- Keep writing as the center of the interface and review as a temporary mode.
- Persist active work and recent drafts locally without requiring an account.
- Keep hosting and maintenance free or near-zero for a single author.

### Experience goals

- Calm, editorial, and focused rather than dashboard-like.
- Physical rhythm without nostalgic typewriter decoration.
- Motion that communicates state changes without competing with prose.
- Typing that becomes intrinsically satisfying without scores, streaks, or rewards layered on top.
- Controls that recede once writing begins.
- Clear source provenance for inspiration topics.
- An AI presence that feels invoked and temporary rather than permanent.

### Non-goals for V1

- Multi-user collaboration or shared documents.
- Accounts, cloud sync, or cross-device synchronization.
- A full rich-text or block editor.
- Automatic publication to Medium or LinkedIn.
- General news aggregation.
- AI-generated complete articles before the author writes.
- Inline AI completion, permanent AI sidebars, and unsolicited rewrite suggestions.
- Streaks, XP, badges, or other extrinsic writing gamification.
- Automated LinkedIn scraping.
- Complex analytics or engagement optimization.
- Mobile-native applications.

## 6. Product principles

1. **Writing is primary.** Inspiration, reflection, and review exist to return the user to the manuscript.
2. **The Ghostwriter suggests; it does not dictate.** Prompts should retrieve lived experience rather than manufacture authority.
3. **Evidence is better than claims.** Topic cards link to source material, and critique flags vague or performative language.
4. **Stillness is functional.** The active paragraph remains near the writing line while the manuscript moves underneath it.
5. **Freshness must be honest.** The system never invents novelty when sources have not changed.
6. **AI is an enhancement, not a gate.** Topic discovery, writing, persistence, and export remain usable without a hosted model.
7. **Every feature protects focus.** Features that do not reduce friction or preserve momentum remain out of scope.
8. **Ghost waits to be invited.** It does not interrupt typing, occupy a permanent panel, or offer unsolicited completions.
9. **The raw draft remains untouched.** Ghost may annotate and propose, but only the author changes the manuscript.
10. **Behavior carries the delight.** The product may look quiet in a screenshot; it comes alive through typing, paper movement, and intentional transitions rather than decoration.
11. **Writing is the reward.** Mechanical feedback may reinforce flow, but the product does not gamify authorship.
12. **Sources inform the prompt; they never become the prompt.** Current material supplies evidence and urgency, while Ghostwriter offers an original question that leaves room for the author's experience and point of view.

## 7. Information architecture and primary flow

```text
DISCOVER → CHOOSE → WRITE → REFLECT → GHOST → REFINE → DRAFT
   World       Me       Me       Me      invited     Me       made
```

Mapped to the application:

```text
TODAY
  Review a small editorial desk of current or Evergreen ideas
        ↓
CHOOSE
  One idea carries onto the paper; everything else retreats
        ↓
WRITE
  Chrome-free manuscript with the writing line
        ↓
REFLECT
  The author rereads and decides what the draft is saying
        ↓
GHOST
  Intentionally invoke questions, lenses, or editorial notes
        ↓
REFINE
  Accept, reject, or develop suggestions while preserving the raw draft
        ↓
DRAFT / EXPORT
  A durable piece the author made
```

Guided Memory, Tension, Outcome, System, and People pathways remain an optional way into the manuscript when the author wants help recalling experience. They are not a mandatory gate between choosing an idea and writing. The user may also bypass Today through **Start with a blank page**.

## 8. Scope and current implementation status

| Capability | Target state | Current state |
| --- | --- | --- |
| Today | Provider-independent topic pool | Static source-backed manifest integrated with an honest Evergreen fallback; no Claude topic request |
| Topic categories | 2 Latest, 2 Trending, 2 Under the Radar | Implemented when the manifest can fill all three categories |
| Local topic desk | Honest evergreen fallback and optional inspiration mode | Integrated fallback with stable rotation and explicit no-live-source labeling |
| Guides | Guided writing with a manuscript bypass | Compact prompts, larger response area, free question navigation, explicit note transfer |
| Write | Paragraph-based immersive manuscript | Implemented |
| The writing line | Live line held at the middle of the viewport (34% on phones) | Implemented with Anime.js |
| Review | Intentionally invoked Ghost annotations beside untouched manuscript | Separate review surface implemented; visible button, unstructured response, Claude-dependent |
| Persistence | Debounced local session and recent drafts | Implemented with versioned `localStorage` |
| Export | Markdown, text, Medium handoff | Implemented |
| Motion | Six foundational Anime.js behaviors plus two typewriter responses | Implemented |
| Production hosting | Static GitHub Pages deployment | Published 2026-11-17 |
| Production AI calls | Secure proxy or explicit BYO-key path | Decision required |

### POC findings and product implications

The working interface validates its individual Today, Guides, Write, and Read through surfaces. The focused paper POC and product doctrine refine their target order to Discover → Choose → Write, with Guides optional and post-writing Ghost intentionally invoked.

#### Validated by the working interface

- A direct **Start with a blank page** path protects the core writing job when inspiration or AI services are unavailable.
- One pathway at a time creates a quieter self-interview than presenting five simultaneous cards.
- A paragraph-based manuscript makes fixed-position writing, progressive paragraph quieting, and exact paragraph focus possible.
- A separate Review surface preserves the manuscript as the authoritative object instead of turning it into chat history.
- A 700ms debounced browser write is sufficient for the current single-author, small-document scope.
- Centralizing motion in named Anime.js behaviors makes the “motion serves stillness” rule enforceable.
- Article/LinkedIn and Reflective/Editorial settings are sufficient configuration, but the paper POC shows they should not remain visible while writing.

#### Validated by the local topic-desk experiment

The `src/topics.ts` POC contains 24 manually curated Evergreen prompts: four for each of the six product tags. Stable IDs, a deterministic date seed, persisted seen history through `topicSource.ts`, and a refresh offset support honest rotation. The selection algorithm attempts to show one prompt per tag before repeating a tag.

This validates:

- A useful inspiration experience can exist without any API or model.
- Daily stability is preferable to random reordering on every render.
- Manual Refresh should advance to a different deterministic set.
- Tag diversity is a valuable selection constraint independent of recency.
- The strongest curated content pattern is an observational tension in the title followed by an open reflective question in the teaser.
- A maintained local pool is a credible fallback and a useful source of editorial calibration for live topic generation.
- A deterministic source-to-provocation layer can turn current material into original writing questions without a hosted language model.

#### POC limitations that must not become product claims

- Source-backed categories with fewer than two items retain their available topics; Today discloses each category shortfall. Evergreen is used when no usable source-backed selection is available.
- Today now uses a rank-first editorial hierarchy with one lead story and five quieter signals. The usefulness of its Design, Technology, Industry, Ways of Working, and Self lens mapping still needs observation with real use.
- Evergreen content remains manually authored and does not become current merely because it rotates daily.
- Curated prompts and source-backed provocations use different schemas; source headlines are retained only as evidence and provenance.
- Guided navigation now uses explicit question tabs and Next question; the misleading duplicate angle action is removed.
- The reflection response includes an underlying angle, but the POC does not render it.
- Review is returned as one preformatted text block; the seven editorial sections are not yet represented as structured UI data.
- Drafts now retain a stable ID across autosaves; repeating Review no longer creates duplicate snapshots.
- Browser-storage write failures now display an export recovery warning. Drafts save independently of review.

The product must therefore distinguish **source-backed current topics** from **curated evergreen prompts**. Synthetic recency claims are prohibited outside prototypes.

## 9. Functional requirements

### FR-1: Today and inspiration discovery

#### FR-1.1 Topic presentation

The Today view must present exactly six topics when the current topic pool contains enough qualified material:

- 2 Latest
- 2 Trending
- 2 Under the Radar

Each topic must include:

- A concise, neutral theme label that is not copied from a source headline.
- An original, open-ended provocation designed to elicit experience, judgment, or a defensible point of view.
- A short, neutral **Why now** signal that explains why the theme is current without copying source framing.
- One user-facing lens: Design, Technology, Industry, Ways of Working, or Self.
- One primary tag: Systems, Research, AI, Leadership, Process, or Ethics.
- Category.
- Earliest or most relevant publication date.
- At least one source title and source URL.
- A brief explanation of why the topic belongs in its category.

Curated evergreen prompts may instead use a short observational sentence up to 90 characters followed by a reflective teaser. They must be visibly labeled as curated or evergreen and are not required to carry source-backed recency metadata.

The six items must not appear as six equally weighted dashboard cards. The target editorial composition is one dominant idea with five quieter signals. Selecting an idea makes the remaining desk retreat and carries the chosen provocation onto the manuscript.

Potential user-facing editorial lenses—Design, Technology, Industry, Ways of Working, and Self—may help intellectual serendipity. They are a presentation taxonomy to validate, not a replacement for source-backed recency categories or the internal product tags.

The primary clickable copy is the provocation, never a source headline. Source titles and URLs remain available only as supporting evidence. The conceptual flow is:

`source material → current signal → original provocation → the author's experience and perspective`

#### FR-1.2 Category definitions

**Latest** topics:

- Contain source material published within the last seven days.
- Meet the minimum relevance threshold for the author's UX/product profile.
- Are ranked primarily by recency and semantic relevance.

**Trending** topics:

- Contain material published within the last 21 days.
- Have at least two distinct original publisher hosts, or measured engagement of at least 50 HN points/comments or 10 DEV reactions/comments. Feed rank alone does not qualify.
- Are ranked by momentum, source diversity, relevance, and recency.

**Under the Radar** topics:

- Contain material published within the last 30 days.
- Have high relevance or novelty but limited source coverage or moderate engagement.
- Favor niche practitioner discussions, specialized publications, research, and emerging tools over already-saturated mainstream stories.

Category logic must be deterministic and inspectable. A topic may qualify for multiple categories, but it may appear only once in a displayed set.

#### FR-1.3 Refresh behavior

- On application load, the client fetches the newest available topic manifest.
- The generated topic pool should contain approximately 30–50 clusters rather than only the six displayed items.
- Refresh selects another balanced set from the same pool, prioritizing topics not previously shown to the user.
- Seen topic IDs are stored locally.
- Topics may repeat only after the relevant pool is exhausted or materially updated.
- The interface displays the manifest's last-refreshed timestamp.
- If generation fails, the last valid manifest remains available with a visible stale-state message.
- If fewer than two qualified topics exist in a category, the product shows fewer results and explains why. It must not fabricate topics.
- If no valid manifest exists, the product may offer the curated topic desk under an **Evergreen prompts** label without Latest, Trending, or Under-the-Radar claims.

#### FR-1.4 Start without a topic

The user can enter Write directly through **Start with a blank page**. Topic-service failure must never block writing.

### FR-2: Provider-independent topic intelligence

#### FR-2.1 Source ingestion

The topic system collects permitted public metadata from a configurable source registry. Initial candidates include:

- Curated UX, product, design, research, and technology RSS/Atom feeds.
- DEV/Forem article APIs using relevant tags and fresh/rising states.
- Hacker News's public API with domain and keyword filtering.
- arXiv or OpenAlex records for HCI and human-AI interaction research.
- GitHub repository releases and discussions for design systems and prototyping tools.
- Bluesky public search as an experimental social signal, subject to availability and rate limits.
- A manual inspiration inbox containing URLs or notes supplied by the author.

LinkedIn is not an automated V1 source. The user may add a LinkedIn observation manually.

#### FR-2.2 Scheduled generation

- A scheduled GitHub Action runs every 6–12 hours.
- The job fetches source material in parallel and records source-level failures without failing the entire refresh.
- Only material from the previous 30 days is eligible for the active pool.
- The job emits a static `public/topics.json` manifest suitable for GitHub Pages.
- The previous valid manifest is retained if the new run fails validation.
- A manual workflow trigger is available for on-demand refreshes.

#### FR-2.3 Normalization and deduplication

Every source item is normalized to a common record containing ID, title, description, URL, source, published time, tags, and available engagement signals.

Deduplication occurs in two stages:

1. Exact canonical URL and normalized-title matching.
2. Semantic clustering of related coverage into a single topic.

#### FR-2.4 Hugging Face enrichment

The scheduled job may use a small open embedding or classification model from Hugging Face to:

- Measure relevance to the author's topic profile.
- Group semantically similar source items.
- Detect overlap with recently displayed topics.
- Assign or validate the six product tags.

The preferred runtime is the scheduled Node job, not the user's browser, to avoid repeated model downloads and inconsistent WebGPU support.

Hosted Hugging Face inference must not be required. If local model loading fails, the pipeline falls back to deterministic keyword matching, exact deduplication, and source metadata.

Optional local text generation may propose additional provocation candidates, but the pipeline must remain fully functional with deterministic, human-authored frames and the same originality validation.

#### FR-2.4a Source-to-provocation transformation

- The baseline pipeline detects a theme using inspectable keyword rules and selects from human-authored provocation frames deterministically.
- A provocation must be a question, must not reproduce a source headline, and must leave the position open for the author to form.
- The Why now copy describes the presence of a current signal; it does not summarize or endorse the source author's argument.
- Source titles remain unchanged inside provenance records so evidence is traceable.
- Manifest validation rejects missing provocations, missing Why now context, and excessive prompt-to-headline overlap.
- Hosted generation may improve framing later, but it is never required for topic discovery.

#### FR-2.5 Ranking logic

Initial ranking weights are tunable configuration rather than hard-coded product truth:

- Semantic relevance to the author profile: 35%
- Recency: 25%
- Momentum or engagement velocity: 20%
- Source diversity: 10%
- Novelty relative to recent topic history: 10%

Category-specific adjustments may change the weighting. Under the Radar reduces the benefit of high coverage and rewards novelty and niche-source relevance.

#### FR-2.6 Curated topic desk

The curated desk is an offline fallback and may also become a deliberate inspiration mode.

- The pool remains grouped across Systems, Research, AI, Leadership, Process, and Ethics.
- The maintained pool contains at least four prompts per tag, matching the initial POC baseline; it can expand without changing selection logic.
- Every curated prompt receives a stable ID and optional editorial version date.
- A date-seeded deterministic shuffle provides a stable daily desk.
- A persisted refresh offset and seen-ID history rotate the desk without unnecessary repetition.
- Selection attempts one prompt per tag before allowing duplicate tags.
- Curated prompts use an observational title and a question or tension-based teaser.
- Curated prompts use the category **Evergreen**, not Latest, Trending, Breaking, or Under the Radar.
- Generated “since” labels are not displayed for curated content.
- Updating the pool is a lightweight editorial task and does not require rebuilding product logic.

### FR-3: Guides

Guided reflection is optional. The default POC path is Choose → Write; the author may invoke guided reflection before writing when a topic feels interesting but still abstract.

#### FR-3.1 Writing angles

Memory, Tension, Outcome, System, and People are optional, topic-specific reference guides above one continuous manuscript. They may be used in any order. The topic's editorial lens belongs in the Guides toolbar, outside the manuscript column. The first empty paragraph uses the Memory guide as a placeholder.

#### FR-3.2 Guide behavior

- Each angle can be marked as explored with a reversible native checkbox and a short typed overstrike. Marks persist per draft; existing drafts default to no marks.
- Marks never change manuscript text or restrict another angle. No progress bar, score, required sequence, welcome survey, AI starter draft, or unsolicited tooltip.
- On entry with existing prose, guides fold to label buttons; each reveals its guide and checkbox. Show all / Fold remains available.
- Once the manuscript has words, guides fade to 0.68 opacity without collapsing or moving the caret. Hover and keyboard focus restore full visibility. Forced colors and print retain full opacity.
- Motion stays on Anime.js, with immediate states under reduced motion. GSAP remains Ghost-only.
- Earlier reflection notes remain recoverable and move into the manuscript only on explicit request.

#### FR-3.3 Prompt generation and fallback

- Prompts should ask for concrete memories, assumptions, decisions, people, systems, and outcomes.
- Prompts must not write article prose for the user.
- Hosted AI may personalize prompts to the selected topic.
- Five deterministic fallback prompts ensure Guides remains usable without AI.
- A future provider adapter should allow hosted Claude, another provider, or a local open model without changing the view logic.

### FR-4: Immersive manuscript

#### FR-4.1 Manuscript presentation

- The manuscript uses a 650–720px readable width on desktop.
- The title behaves as part of the manuscript rather than a separate form. Long titles wrap and grow vertically without clipping or horizontal scrolling; Enter moves to the first manuscript paragraph.
- Paragraph inputs have no visible conventional field borders.
- Manuscript typography uses an editorial serif; utilities use sans serif.
- The interface displays a subtle word count.
- The word count includes the manuscript body but excludes the title; the POC currently counts both and should be aligned before release.
- Mode, tone, save state, drafts, and export remain secondary.

#### FR-4.2 Paragraph editing

- Each paragraph is independently editable and grows with its content.
- Enter creates a new paragraph at the cursor position.
- Backspace on an empty non-first paragraph removes it and returns focus to the preceding paragraph.
- Clicking a paragraph makes it active.
- The current manuscript is assembled with blank lines between paragraphs for persistence and export.

#### FR-4.3 The writing line

**The writing line** is the product's name for its signature behaviour (adopted 2026-12-14; use it in copy instead of "typewriter mode" or "fixed writing position"). It differs from common typewriter scrolling in three ways: it holds the *caret line*, not the paragraph, at 30% rather than the centre; it settles after a pause instead of following every keystroke; and older paragraphs quiet (1 / 0.82 / 0.68) instead of disappearing.


- The line being written returns to the middle of the viewport (50%; 34% on screens up to 760px, to stay clear of the on-screen keyboard). Changed from 30% on 2026-12-14 by author decision so 3–4 paragraphs stay visible above it, as on a long-form reading page.
- The target position is `writingAnchor()` in `src/motion.ts` (`WRITING_ANCHOR` 0.5, `WRITING_ANCHOR_COMPACT` 0.34). Entering a paragraph or resuming writing aligns immediately after the sheet layout settles, so ongoing typing cannot cancel its initial position. A wrapped line feeds in brief ratchet steps; other small adjustments settle on a ~600ms pause. Large paste/native caret-scroll displacement is corrected immediately.
- A new sheet begins at the writing line and lengthens upward as it is typed.
- Editing inside an earlier paragraph rests that paragraph's **last** line on the writing line, so the text after the caret stays visible above the platen; a paragraph too tall for the space keeps the caret line in view instead.
- **Preview:** Esc in the manuscript (or the toolbar's **Preview** button) takes the paper off the platen: the platen and desk cover hide, every paragraph is at full ink and the page scrolls freely. Esc again, pressing **Preview** again (it shows as pressed while previewing), or a click on the text returns to the same paragraph and caret.
- The anchor holds the *caret line*, not the paragraph top, so a growing paragraph does not push the caret down the screen.
- The manuscript's trailing space must exceed `100% - WRITING_ANCHOR` of the viewport, or the last lines of a short draft cannot reach the position.
- Older paragraphs remain visible.
- Older paragraphs soften to 0.82 opacity one paragraph back and 0.68 beyond that, keeping the manuscript legible while the active paragraph stays at full ink.
- No paragraph becomes inaccessible or permanently hidden.
- Mobile layouts may remove the visible writing-line marker while retaining readable focus behavior.

#### FR-4.6 The Plume transitions — muted

> **Muted 2026-09-29 by author decision.** The instrument of this product is a
> typewriter, not a quill, so the Plume does not fit the theme. The component and
> its inkwell are retained in the tree but are not rendered; the native caret is
> the only cursor in every view. The transition-only Plume model described below
> was also unwired. The current writing response is described in FR-8.1 and
> `typewriting-feel.md`.


The native text caret remains authoritative for editing, selection, IME
composition, and accessibility. The Plume details below document the built
component, not current application behavior.

**Drawing.** A custom quill of 60px on desktop and 46px on a phone, between real
feather anatomy and a refined editorial line illustration — never an emoji,
stock icon, filled silhouette, or Victorian engraving.

- Three animation groups: feather body (both vanes and all barbs), `shaft`, `nib`. Individual barbs are never animated.
- The vane outlines and barb geometry are generated, not hand-drawn: widths follow a smoothed profile whose fullness sits high on the feather, and the tip closes in a soft cap rather than a point.
- The two vanes are deliberately asymmetric and meet along the shaft; the shaft carries a pronounced curve and runs bare along the calamus below them.
- Barbs rake back toward the quill end and start clear of the shaft so they never cross it; a slight deterministic jitter keeps the outer edge from reading as a perfect arc.
- The nib is a slim cut wedge with its slit, drawn a shade darker (`#14160e`) than the shaft (`#2b2f2a`) and the feather (`#3a3f38`).
- Size is bounded by legibility, not taste: with a 2.15 line height on 22px serif, a feather above ~58px reaches past the x-height of the line above and its full mid-section crosses the words. At 60px only the narrow tip grazes the descenders. 68px was tried and rejected for this reason.
- The quill sits at 0.82 opacity so the line above reads through the tip.

**Anchoring.** Position is expressed from the *nib tip*, never the SVG box.

- The nib tip lands on the text baseline immediately after the last glyph, and follows the caret onto the next line as text wraps.
- The feather is free to extend outside the line box; it is never shrunk to fit.
- Every transform pivots on the nib (`transform-origin` at the nib in both the wrapper and the SVG groups), so the quill turns on its point of contact rather than floating beside the text.
- The whole quill, not just its point of contact, is kept clear of the fixed header.

**Current writing response.** Eligible letters, punctuation, spaces, and erase
keys produce distinct, sub-pixel responses on the active line; arrows, modifiers,
and shortcuts produce none. Return advances the line while the sheet makes one
brief carriage movement. Text commits immediately and is never delayed by motion.
Both responses settle without looping and produce no movement under reduced
motion. The author's first trial found the silent response too subtle to feel
like a typewriter. The author approved sound authenticity and comfort on 2026-10-18, retained the
current motions for now, and requested paper grain. Character landing remains
unimplemented.

**Historical transition states.** arriving, lifting, stowing, departing,
responding, returning, then hidden. No state loops. These states are not currently
wired into the application.

- Ghostwriter thinking: the nib lifts off the baseline, the feather rotates upright, the plume withdraws and fades.
- Ghostwriter finished: the plume returns from the direction it left, the nib approaches the writer's previous caret position and disappears, leaving the native caret.
- Reflection → manuscript: the plume travels from the chosen question down to the first writing baseline, the nib drawing one thin curved stroke that connects the two; the stroke fades shortly after, the quill rotates into its writing angle, and focus follows. Thought, then ink, then writing.
- Entering a writing session: the inkwell appears in the left margin, the plume lifts out of it, rotates upright and travels to the caret. Leaving: the nib lifts, the plume travels back and settles into the well, which then fades.
- The well is anchored to the bottom-left margin (`bottom: 14vh`, `left: max(12px, calc(50% - 476px))`), which holds a 34px gap from the text column at every width and keeps it below the writing line on short viewports. It is hidden under 980px, where the lift is skipped.
- A writing session spans Guides, Write and Read through — only Today is outside it. The inkwell is used for entering and leaving a session, never for Review, where the pen is handed back to the caret it left.

**Contract.** The Plume is a visual layer only: native editing, selection, IME
composition, and accessibility behavior stay with the textarea.

- A textarea mirror (`src/caret.ts`) measures the true insertion point, including mid-line edits and wrapped lines.
- Positioning runs on `requestAnimationFrame` and never causes a React render.
- The native caret remains visible during writing, idle time, and transitions.
- The Plume hides on selection ranges, blur, IME composition, a hidden tab, and whenever the caret leaves the visible sheet.
- Under `prefers-reduced-motion` or forced colors the Plume does not render at all and the native caret returns.
- On coarse pointers the manuscript is not auto-focused on view change, so opening a document never summons the keyboard; the writer taps to begin.
- The Plume is the only skeuomorphic object in the interface: no paper textures, vintage grounds, handwriting faces, ink stains, or shadows around the feather.

#### FR-4.4 Distraction reduction

Once writing begins, inspiration and reflection controls retreat. The manuscript must not turn into a conversation thread or display editorial responses inline with prose.

- No permanent AI panel is visible while typing.
- No inline rewrite, completion, or “improve with AI” affordance interrupts the manuscript.
- Mode and tone controls are hidden or summoned outside the paper rather than occupying the writing surface.
- Review is invoked through a deliberate off-paper action, command, or keystroke.
- Autosave is silent unless it fails.

#### FR-4.5 Typing as intrinsic reward

Typing feedback may use restrained character landing, caret movement, or minute mechanical response to make producing text feel satisfying.

- Feedback must never delay character input or make the manuscript jitter.
- The first sentence may carry slightly more mechanical character.
- After sustained writing, nonessential feedback reduces as the environment enters a quieter flow state. Implemented 2026-12-14 (`src/flow.ts`): key and Return motion stay full for 45 seconds of continuous writing, then ease linearly to half by 90 seconds; a pause of 10 seconds or more starts a fresh stretch at full response. Sound is unchanged, since it is the writer's own opt-in choice.
- Fixed-position settling should occur on paragraph change or a short pause rather than recentering on every keystroke.
- Visual feedback is disabled with reduced motion. Sound is separately opt-in,
  muted by default, and never carries information needed to write.
- The product does not use streaks, XP, celebratory counters, or productivity pressure.

### FR-5: Review and refine

#### FR-5.0 Intentional Ghost invocation

Ghost is represented in the focused manuscript by a static plume plus **Ghost**, fixed low in the right margin. It is the editor's pen, not the author's cursor. It opens by click or Cmd/Ctrl+Shift+Enter; nothing appears unsolicited. Ghost stays out of Guides.

- Reading is saved per draft: on by default for original drafts, off for prompted drafts. Turning it on sends nothing; only an explicit lens, frame check or review sends text.
- Setup explains this boundary, offers all six optional frames and four optional habits, and can be skipped. Completion is remembered on-device.
- Static anchors work without AI or reading consent. Frames are What · So what · Now what, Claim first, SCQA, Case story, Changed my mind, and Hook · Story · Lesson · Ask. Prompted drafts start with their five writing guides as anchors. Authors tick beats themselves and can switch or drop frames without modifying prose.
- Habits are North star, Name your reader, Draft before you edit, and Park the next line. Draft-first is opt-in; its gate is always explained and can be released with First draft done or by switching it off.
- Five lenses are fixed in order: Question my argument, Find what's missing, Help me go deeper, Challenge an assumption, Help me structure this. A lens uses the selected passage when present, otherwise the draft. Full review and Check my frame use the whole draft.

See [GHOST_INVOCATION.md](./GHOST_INVOCATION.md) for the interaction contract.

#### FR-5.1 Review structure

An editor's slip opens alongside the editable manuscript, beside the paragraph it read (tinted, joined by a dotted leader on wide screens, named as ¶n in its caption); lens and review results no longer navigate to a separate Review view. A legacy saved Review surface remains readable for compatibility. The slip never changes raw prose.

Wide screens use the gutter. Where the gutter cannot hold a legible slip, use a bottom sheet with a separate scroll area for the manuscript above it; reserve room for the fixed plume. Escape and Roll up restore the captured caret and selection. Clicking manuscript text closes Ghost and lets the author choose a new caret.

Slips remain visible after editing, marked **Written for an earlier version of this draft**. A failed request preserves the previous slip. Check my frame maps every chosen beat to numbered paragraphs as strong, thin or missing, with a question to develop it. Frames stay author-chosen.

Passage-anchored notes are specified as a design proposal in [docs/passage-notes-design.md](./docs/passage-notes-design.md): explicit attachment, edit tracking, detached-note recovery, and responsive margin presentation. They are not implemented; the current slip behavior above remains shipped behavior.

#### FR-5.2 Critique requirements

A validated JSON response contains, in order:

1. A one-sentence reading of the author's point.
2. One specific strength with an exact quote from supplied text.
3. One next move, framed as a question with its reason.
4. At most two questions to carry into revision.
5. Mechanics folded away behind a count, only in a full review.

Visible response prose is limited to 180 words. No rewritten version, replacement prose, scores, percentages, alternative titles, or hashtags. Tone builds the writer up through specific observations. Invalid responses fail safely rather than rendering arbitrary provider output. The selected reader, north star, mode and tone inform the request. A frame check additionally validates all beat labels and paragraph references.

#### FR-5.3 Mode and tone

The user may choose:

- Article or LinkedIn.
- Reflective or Editorial tone.

These settings persist and inform critique behavior.

#### FR-5.4 Review fallback

Review currently requires a capable language model. If unavailable:

- The manuscript remains editable and exportable.
- The failed review does not overwrite an existing review.
- The interface explains that editorial review is unavailable and offers retry.
- The product does not imply the draft itself was lost.

### FR-6: Persistence and drafts

#### FR-6.1 Active session

- Active session state is stored under `svr-ghostwriter-session`.
- Storage uses a versioned wrapper to support future migrations.
- Writes occur after a real 700ms debounce.
- The UI transitions from Unsaved to Saved only after the browser write succeeds.
- No artificial saving delay is introduced.
- Refreshing or reopening the browser restores the last saved view and content.

The active session contains view, mode, tone, selected topic, pathways, pathway position, reflection responses, title, paragraphs, active paragraph, and review.

#### FR-6.2 Recent drafts

- Recent drafts are stored under `svr-ghostwriter-drafts`.
- Drafts are unbounded; no draft is automatically dropped. If device storage fills, show the storage warning and offer export.
- Draft records include a stable ID, title, timestamp, manuscript content, exact paragraph array, and last active paragraph. New records also track `createdAt`, `firstWordAt`, `exportedAt`, `publishedVia`, and `ghostReadings`; handoff events retain dates and destinations, while `continuedAt` records a prose edit after a new app load. Copy Markdown uses the factual `clipboard` destination alongside `medium`, `linkedin`, and `file`. These are handoff destinations, not verified publications. Older records fall back to splitting content on blank lines.
- Selecting a draft restores its title, exact paragraphs (including Shift+Enter blank lines), and last active paragraph into Write.
- **Back up all drafts** downloads `ghostwriter-drafts-YYYY-MM-DD.json` with `{ version: 1, exportedAt, drafts }`, including the latest current draft.
- **Restore from backup** validates the complete file before merging by ID. Newer `updatedAt` wins; equal timestamps keep the local copy. Explain this policy before restore and report restored and kept counts. Invalid files change no drafts.
- Each Recent drafts row has a right-edge Delete control that appears on hover or keyboard focus and stays visible on touch screens. Deletion requires confirmation; deleting the active draft resets the active session so autosave cannot recreate it.
- Requesting a successful review creates a draft snapshot in the current implementation.
- Requesting Review again must update or intentionally version the existing snapshot rather than silently creating indistinguishable duplicates.

Future consideration: explicit Save snapshot and Rename actions. These are not required for initial V1 acceptance.

### FR-7: Read through and publish

- **Read through** is reachable directly from the Write toolbar and through Export → Read through and publish. It shows the manuscript at full ink, without anchoring, fading, or an AI request. Return to manuscript restores the active paragraph.
- The Publish group offers Copy for Medium (Markdown), Open Medium (new tab), Copy for LinkedIn (plain text), Download Markdown, and Download text. Each is at most two actions from Write.
- Publishing copy includes title and manuscript only. Private guide notes stay out of platform copies. File exports and Copy Markdown retain optional guide notes under H2/H3 headings.
- LinkedIn copy removes common Markdown formatting and preserves paragraph and soft line breaks. Its factual line reports Unicode character count including breaks out of 3,000, states overflow, and never blocks or truncates copy. Limit source: [LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a528176).
- Medium copy is explicitly labeled Markdown; the writer checks formatting after pasting. Open Medium opens the composer without sending manuscript text or publishing automatically.
- Legacy session `review` views map to Read through. Nonempty earlier review text stays available in a collapsed Earlier review section.
- The pre-writing screen is called **Guides** in UI copy. The stored `reflect` identifier remains compatible with old sessions.
- Clipboard success/failure is reported. Failed clipboard actions do not record a handoff; files remain exportable when local saving fails.

### FR-8: Motion system

Anime.js is the primary motion library. Motion is organized into six foundational transition and paragraph behaviors plus two writing responses:

| Behavior | Purpose | Target behavior |
| --- | --- | --- |
| `ghostReveal` | Ghostwriter speaks | Words reveal with restrained irregular timing |
| `pathwayExit` | Leave current prompt | Rise approximately 12px and fade |
| `pathwayEnter` | Introduce next prompt | Enter from slightly below and settle |
| `focusParagraph` | Hold the writing line | Move manuscript so the caret line returns to the writing line (50%, 34% on phones), in ratchet steps for up to four lines |
| `quietParagraph` | Reduce visual competition | Progressively soften older paragraphs |
| `enterWritingMode` | Transition into manuscript | Reflection retreats and manuscript quietly expands |
| `paperImpulse` | Answer a keystroke | Active line takes a short horizontal step and impact; letter, punctuation, space and erase each differ |
| `carriageReturn` | Answer a Return | The text travels right 8px, then settles |

Motion requirements:

- Typical duration remains below approximately 600ms.
- Buttons, badges, and utilities do not bounce or animate decoratively.
- Excessive stagger is prohibited.
- `prefers-reduced-motion` disables nonessential movement.
- The product remains fully usable without animation.
- Motion remains editorial and mechanical: cursor movement, paper shifts, character impressions, prompt collapse, Ghost appearance, margin annotation, and focus transition.
- Playfulness comes from behavior rather than decorative effects.

Sound in the current prototype:

- Opt-in Web Audio keystroke and Return sounds are implemented. A visible header
  toggle is muted by default and remembers the writer's choice; no sound plays
  for shortcuts, arrows, or modifiers. The author approved authenticity and
  comfort on 2026-10-18 and retained the current motions for now. The carriage
  cue plays only when Enter/Return creates a manuscript paragraph, not on
  Shift+Enter, IME confirmation, or title navigation. Sound and its toggle belong
  to Typewriter; Enchanted Diary will not use them.

Optional future immersion:

- ~~A softer custom caret.~~ Built as the Plume (FR-4.6).
- Subtle static paper grain was adopted for Typewriter's Guides surface; since 2026-12-14 (T5c) Reflect sits on the desk as the same white sheet as Write, with angles typed `[ ] Memory` / `[x]` as on the copy holder, and carries no grain. The grain asset and `--paper-grain` token remain for another paper stock.
- Optional monospaced manuscript type.
- Native View Transitions for large mode changes.

### FR-9: Navigation and state continuity

- Today, Write, and Drafts remain accessible from the global header when relevant.
- Leaving Write does not clear manuscript content.
- Entering Review does not change the active manuscript.
- Returning from Review restores the manuscript and last active paragraph.
- Starting a blank manuscript is explicit and must not silently destroy a saved draft snapshot.

### FR-10: Hosting and AI access

#### Static application

- The React application builds as a static bundle.
- GitHub Pages is the preferred free host.
- Topic manifests and source metadata deploy as static assets.

#### Production AI calls

The local Vite proxy is development-only and cannot protect secrets on GitHub Pages. The selected production path is GitHub Pages plus a Cloudflare Worker using the Workers AI binding. It needs no provider API key in the client. Earlier alternatives were:

1. **Recommended:** GitHub Pages plus a free serverless proxy that stores the provider key and applies rate limits.
2. **Personal fallback:** A bring-your-own-key mode with clear disclosure that the credential is stored locally in the browser.

The selected implementation must:

- Never bake a secret API key into the static JavaScript bundle.
- Limit request body size and allowed upstream paths.
- Avoid logging manuscript content by default.
- Return actionable, non-destructive error states.

## 10. Topic data contract

### System shape

```text
Public sources + manual inspiration inbox
                    ↓
        Scheduled GitHub Action
  fetch → normalize → deduplicate → cluster
       → classify → rank → validate
                    ↓
          public/topics.json
                    ↓
        Static React application
  Discover → Choose → Write → Reflect → Ghost → Refine → Draft
                    ↓
      Versioned browser localStorage

Optional review/pathway request
                    ↓
       Restricted serverless proxy
                    ↓
            Configured AI provider
```

The static topic path and manuscript path must continue functioning when the optional AI path is unavailable.

### Manifest

The target generated manifest follows this conceptual structure:

```ts
type TopicManifest = {
  version: 2;
  generatedAt: string;
  windowStart: string;
  windowEnd: string;
  topics: SourceBackedTopic[];
  sourceHealth: SourceHealth[];
};

type TopicBase = {
  id: string;
  title: string;
  tag: "Systems" | "Research" | "AI" | "Leadership" | "Process" | "Ethics";
};

type SourceBackedTopic = TopicBase & {
  provocation: string;
  whyNow: string;
  lens: "Design" | "Technology" | "Industry" | "Ways of Working" | "Self";
  origin: "source-backed";
  category: "Latest" | "Trending" | "Under the Radar";
  publishedAt: string;
  since: string;
  relevanceScore: number;
  categoryReason: string;
  sources: Array<{
    name: string;
    title: string;
    url: string;
    publishedAt: string;
  }>;
};

type CuratedTopic = TopicBase & {
  teaser: string;
  origin: "curated";
  category: "Evergreen";
  editorialVersion?: string;
};
```

The client must validate the manifest before replacing the last known valid pool.

## 11. Visual system

### Palette

- Paper: `#F3F5F2`
- Sheet: `#FAFBF8`
- Write view (Typewriter), the desk since 2026-12-14: `--paper` (desk) `#F3F5F2`, `--sheet` `#FFFFFF`, `--rule` `#E6E8E3`
- Ink: `#20231F`
- Graphite: `#6E746C`
- Rule: `#D9DDD6`
- Signal: `#315B49`

### Typography

- Manuscript and editorial display: Iowan Old Style with Palatino and Georgia fallbacks.
- Controls and metadata: Avenir Next with system sans-serif fallbacks.

### Signature element

The fixed writing line is the product's signature. Since 2026-12-14 it is drawn as **the desk**: a centred white sheet fed up from a platen (rubber roller with a paper scale and a line guide) that sits just under the writing line. The line being typed rests on the platen; everything written has been fed up past it, and the paper below the platen is covered by the desk while a paragraph has focus. A wrapped line feeds the sheet one ratchet notch at once (stepped, under 300ms, with a ratchet tick if Sound is on); a new paragraph slides the line guide back to the margin and lights the margin stop once, with the carriage-return sound split so its stop lands with the slide. The header rests while keys are struck and returns when the pointer moves. The topic's angles sit in a copy holder in the left margin (a typed slug line below 1240px) and Query's labelled frame in the right margin. This supersedes the borderless white canvas of 2026-11-04 (FR-8.1 note) by author decision. Decorative layers are aria-hidden, pointer-transparent, hidden in forced colours and print, and still under reduced motion.

### Responsive behavior

- Desktop manuscript remains centered and narrow.
- Topic rows reduce metadata density on small screens.
- Reflection trail may scroll horizontally.
- Review columns stack on small screens.
- Controls remain keyboard accessible and large enough for touch interaction.

## 12. Voice and content guidelines

Ghostwriter's editorial voice is:

- Warm
- Grounded
- Quietly confident
- Observational rather than opinionated
- Plain and precise
- Evidence-led
- Outcome-aware without overstating impact

Avoid:

- Dramatic hooks.
- Generic UX thought-leadership language.
- Buzzwords and vague transformation claims.
- Overly poetic metaphors.
- Advice that sounds more certain than the author's evidence.
- Writing complete experiences the author did not provide.

## 13. Non-functional requirements

### Accessibility

- All controls are keyboard reachable.
- Focus states are visible.
- Inputs have accessible labels.
- Reduced-motion preferences are respected.
- Color is not the only indicator of state.
- Text and interactive controls meet WCAG AA contrast targets.

### Performance

- The writing route remains responsive during continuous typing.
- Autosave does not block keystrokes.
- Topic retrieval does not block entry into a blank manuscript.
- Topic-manifest payload should remain small enough for immediate static delivery.
- Local Hugging Face model work occurs during scheduled generation, not the typing path.

### Installable and offline (2026-12-14)

- A web app manifest and a service worker (`public/sw.js`, production builds only) make Carriage installable and let it open offline. At install the worker caches the app shell, the sounds and every built file listed in `precache.json` (written by the build), so views never opened online still work.
- Navigation is network first, so a new version arrives whenever the writer is online; build files are cache first.
- `topics.json` and Query's reading are never cached: offline, topics fall back to the curated Evergreen desk, and Query says it needs a connection.
- If Query's code cannot load, Query is left out and the desk stays usable.
- Optional folder copy (File System Access API, Chromium desktop): one Markdown file per draft in a writer-chosen folder, rewritten about 1.5 s after each save; no network.

### Reliability

- A failed source does not invalidate successful sources.
- A failed manifest build does not replace the previous valid manifest.
- Storage parsing failures return safe defaults.
- AI failure never deletes or blocks access to manuscript content.

### Privacy and security

- Manuscripts remain in browser storage unless deliberately submitted for review.
- No analytics or third-party tracking is required for V1.
- Source collection processes public metadata only and respect source terms and rate limits.
- Secrets remain server-side unless the user explicitly selects bring-your-own-key mode.

## 14. States and error handling

### Topics

- Loading: “Listening for current conversations…”
- Missing configuration: explain the unavailable enrichment path and preserve blank writing.
- Refresh failed with cached manifest: show cached topics and their age.
- No qualified topics: explain that no current material met the relevance threshold.
- No valid current manifest: offer clearly labeled Evergreen prompts, never simulated freshness labels.

### Reflection

- Loading: “Finding a way into the story…”
- AI unavailable: load deterministic five-pathway fallback.

### Writing

- Empty manuscript: review action disabled.
- Pending save: Unsaved.
- Completed local write: Saved.
- Storage failure: retain in-memory content and display a specific persistence warning.

### Review

- Loading: “Reading closely…”
- Failure: preserve manuscript and prior review, explain failure, allow retry and export.

## 15. Success measures

Because this is initially a private single-user product, success is measured through behavior and quality checks rather than growth metrics.

### Primary outcome

Distinct manuscripts copied or downloaded per week, grouped by topic versus blank-page entry. A successful handoff is measurable; external publication is not confirmed.

The private `npm run ledger -- <backup.json>` command reads a validated all-drafts backup locally. It reports Monday-start UTC weeks, deduplicates each draft within a week, and reports median entry-to-first-word time and continued-writing share. Continuation requires a prose edit after a new app load; reopening alone does not count. Missing legacy dates remain unknown, and deleted drafts are outside the backup. Assess two weeks of real writing before claiming an outcome improvement.

### Supporting measures

- Time from draft entry (topic selection or blank-page creation) to the first manuscript word. Today browsing time is not recorded.
- Share of topic-started drafts reaching a first manuscript word; browsing sessions are not recorded.
- Percentage of started manuscripts restored and continued in a later session.
- Number of distinct inspiration topics opened before pool repetition.
- Percentage of generated topics with valid sources and dates.
- Percentage of topic refreshes completed without a hosted LLM.
- Successful Ghost readings per draft; failed and cancelled requests do not count. Read through retains its first visit date; return-to-manuscript actions are not counted.

### Initial quality targets

- 100% of displayed topics have at least one valid source URL and date.
- A successful scheduled refresh produces two qualified topics per category when the source pool supports it.
- The manifest is no more than 12 hours old under normal scheduled operation.
- A refresh prioritizes unseen topics until its category pool is exhausted.
- Session content survives refresh and browser restart in supported browsers.
- No manuscript content is lost when topic or review services fail.
- Production build completes successfully.

## 16. Release plan

### Phase 1: Writing foundation — implemented

- Vite, React, and TypeScript shell.
- Sequential reflection flow.
- Immersive paragraph manuscript.
- The writing line (fixed writing position).
- Anime.js motion system.
- Local persistence and recent drafts.
- Separate review surface.
- Markdown and text export.

### Phase 2: Inspiration intelligence — foundation implemented

Implemented:

- Honest local Evergreen desk with stable IDs and deterministic selection.
- Source registry and scheduled collection job.
- Normalization, validation, deterministic filtering, clustering, ranking, and category logic.
- Static 30–50-topic manifest.
- Client manifest validation, balanced selection, seen-topic history, and Evergreen fallback.
- Today integration through `topicSource.loadTopics()` with no Claude topic request.
- Manual source-backed and Evergreen desk rotation through `advanceDeskOffset()`.
- Source provenance, category reasons, manifest age, Latest labeling, and honest Evergreen labeling.
- Rank-first editorial composition with one dominant story, five quieter signals, and visible editorial lenses.
- Partial source-backed desks retain available topics and disclose categories with fewer than two qualified items instead of replacing the desk with Evergreen.

Remaining:

- Add optional local Hugging Face embeddings for improved semantic clustering and relevance.

### Phase 3: Production deployment

- Configure GitHub Pages build and deploy workflow.
- Select secure serverless proxy or bring-your-own-key behavior.
- Add provider abstraction for pathway and critique requests.
- Add rate limits and request validation if proxy is selected.

### Phase 4: Quality and immersion

- Test topic quality against manual author judgment.
- Tune category thresholds and ranking weights.
- Test paragraph focus behavior across long manuscripts and mobile layouts.
- Sound authenticity and comfort approved by the author on 2026-10-18; retain
  current strike/Return motions for now and add paper grain. Custom caret and
  View Transitions remain optional future considerations.

## 17. V1 acceptance criteria

The target V1 is accepted when:

1. The app builds and deploys as a static site.
2. Today loads a validated, source-backed topic manifest without Claude.
3. Under normal source conditions, Today shows two Latest, two Trending, and two Under the Radar topics.
4. Refresh favors unseen topics and never fabricates replacements.
5. When no current manifest is available, the local topic desk displays six honestly labeled Evergreen prompts without simulated dates.
6. Manual Refresh changes the deterministic set and prioritizes unseen prompt IDs.
7. Topic failure does not block blank writing.
8. Selecting a topic carries it directly onto the manuscript without requiring AI or guided reflection.
9. Guided reflection remains intentionally invokable and shows one pathway at a time.
10. All five pathway types are reachable and visited prompts remain navigable.
11. Show me another angle changes the current pathway prompt instead of advancing.
12. Deterministic prompts are available when personalized prompt generation fails.
13. The manuscript is borderless, paragraph-based, and visually primary.
14. The active paragraph returns to the writing line without per-keystroke jitter.
15. Older paragraphs remain readable while becoming visually quieter.
16. Writing-time controls and permanent AI chrome are absent from the paper.
17. Typing feedback reduces during sustained flow and respects reduced motion.
18. Ghost remains dormant until intentionally invoked.
19. Ghost annotations are classified by Idea, Clarity, Voice, Evidence, or Structure and never overwrite raw prose automatically.
20. All eight named Anime.js behaviors are wired and reduced motion is respected.
21. The active session persists across a browser reload.
22. Recent draft snapshots persist and reopen correctly.
23. Review appears separately from the manuscript and does not convert writing into chat.
24. Review failure preserves writing and export.
25. Markdown and text exports contain the complete title and manuscript.
26. No production API secret exists in the client bundle.
27. Keyboard navigation and visible focus work across the primary flow.
28. Source provenance, refresh age, category reasoning, and neutral Why now context are visible for every source-backed topic.
29. No source headline is presented as a writing prompt; every source-backed item carries an original question that passes the overlap gate.

## 18. Risks and mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Sparse UX-specific activity in a short window | Categories may lack two honest topics | Use diverse sources, show fewer topics honestly, retain relevant cached material |
| Curated prompts are mistaken for live industry signals | Loss of trust | Separate Evergreen origin and prohibit synthetic recency claims |
| Source authors' headlines become the writer's prompts | Imitative framing and weakened authorship | Transform sources into original provocations; restrict headlines to provenance |
| “Trending” based on weak engagement data | Misleading category | Combine source diversity, rising states, and time-based velocity; display category reason |
| Under-the-radar ranking becomes arbitrary | Low trust | Require high relevance and expose source count and reason |
| Feed/API changes or rate limits | Refresh failures | Source adapters, health reporting, per-source failure isolation, cached manifest |
| Semantic model download or inference fails | Clustering degrades | Deterministic fallback and previous valid manifest |
| WebGPU/browser inconsistency | Poor client performance | Run enrichment in scheduled Node job instead of browser |
| Local storage is cleared | Lost local-only work | Local-only disclosure; Back up all drafts and validated Restore from backup |
| Static hosting cannot hold secrets | Review unavailable in production | Serverless proxy or explicit BYO-key decision |
| AI critique rewrites the author's identity | Product loses purpose | Strong voice prompt, structured critique, manuscript remains authoritative |
| Ghost becomes an always-on AI assistant | Writing is interrupted and authorship blurs | Dormant-by-default invocation; no inline completion or permanent panel |
| Mechanical typing feedback becomes distracting | Flow degrades and input feels delayed | Subtle response, pause-based settling, adaptive reduction, reduced-motion fallback |
| Motion becomes theatrical | Reduced focus | Named-behavior constraint, short durations, reduced-motion support |

## 19. Open decisions

1. Should the public label be **Latest** or **Breaking**? Current direction favors Latest because it is calmer and more accurate.
2. Which sources form the initial trusted registry, and which remain experimental?
3. Should manual inspiration items participate in ranking or appear in a separate personal queue?
4. Which local Hugging Face embedding model offers the best quality/runtime balance in GitHub Actions?
5. When should the human-authored provocation library expand, and would optional local generation add enough variety to justify its review burden?
6. Should production review use a serverless proxy or bring-your-own-key mode?
7. Is Claude retained for critique, or should the provider adapter support multiple hosted and local models at launch?
8. When should a manuscript become a durable draft snapshot: review, explicit save, navigation away, or a time interval?
9. Sound was approved on 2026-10-18, with the on/off control retained for Typewriter only. Would optional monospaced typography help?
10. Should the curated desk remain a fallback only, or appear as a user-selectable Evergreen mode beside current topics?
11. Should Guides remain a visible optional route, or appear only when the author asks for help getting started?
12. What invokes Ghost after writing: a dormant mark, keyboard command, command palette, or combination?
13. Which typing response adds tactility without delaying input? The first silent trial found the existing sub-pixel paper movement imperceptible and the surface dull. The active-line motion and Return response have been made more visible beside the recorded sounds; the author approved keeping them for now on 2026-10-18. Character landing remains unimplemented.
14. Do the visible Design, Technology, Industry, Ways of Working, and Self lenses improve scanning enough to keep?

## 20. Decisions already made

- 2026-12-14: Product renamed to Carriage and the editor to Query (display text only; see the naming note at the top).

- The product is personal and single-author first.
- Writing is the central interface.
- Reflection shows one pathway at a time.
- The writing line targets the middle of the viewport (34% on phones).
- Anime.js powers six foundational manuscript behaviors plus `paperImpulse` and `carriageReturn`; the Plume is unwired.
- Active work and recent drafts use versioned local browser storage.
- Review is separate from the manuscript rather than chat-based.
- Topic discovery must stop depending on Claude.
- A multi-source scheduled pipeline is preferred over RSS alone.
- Hugging Face is used for optional local enrichment rather than as a required hosted content source.
- Refresh prioritizes unseen topics but does not pretend sources changed when they did not.
- The local topic pool is valuable as an Evergreen desk, but its generated recency labels are not product truth.
- Static, free, low-maintenance hosting remains a product constraint.
- The product is an intentional writing environment with an optional AI collaborator, not an AI writing tool.
- World supplies material, Me remains the author, and Ghost questions or refines only when invited.
- The default POC path is Discover → Choose → Write; guided pre-writing reflection is optional.
- Ghost has no permanent writing-time panel and does not provide unsolicited inline completion.
- The raw manuscript remains authoritative and is never changed without explicit author action.
- Writing itself—not streaks, XP, or productivity scoring—is the reward.
- Today gives the highest-ranked topic dominant editorial weight and presents the remaining five as quieter signals.
- Existing product tags map to visible editorial lenses for evaluation without changing source-backed category logic.


### Desk evidence clarification — 2026-12-13

One displayed desk never repeats a normalized provocation, including within a
category. Category shortfalls are reported rather than filled with duplicates.
Why now states actual source names, item counts and publication recency relative
to the generated edition. Trending requires two distinct original publisher
hosts, or a measured signal of at least 50 HN points plus comments or 10 DEV
reactions plus comments within the existing Trending window. A ranked feed
alone is insufficient; feeds for two tags on the same publisher count once.
Frames and editorial verdicts remain author-owned.

### P1 loop additions — December 14, 2026

- Empty new drafts are retained for recovery. Local history records the first
  departure to Today, another draft, or page exit before any non-whitespace body
  text. The ledger counts unique drafts with that event, including later
  continued drafts. It is not a count of every attempt or a time-on-page measure;
  browser/process crashes may omit exits. Legacy departures are unknown. No
  telemetry or on-screen performance totals are added; metadata travels only in
  the author's manual backup.
- Read through offers Listen only with browser-declared local synthesis voices.
  It highlights the spoken paragraph; Space pauses/resumes outside controls.
  Leaving the view cancels speech. No remote voice fallback is permitted.
- After the first successful platform copy per draft, ask once for publication
  confirmation, with an optional HTTP(S) post link. “Not yet” records no
  publication. Manual recording remains available later for either destination.
  Confirmed publications appear in the drawer and Read through; copying alone
  remains a handoff. Reconfirming the same destination updates its record.
- Kept Query questions are private Park notes with explicit Query provenance,
  never inserted into body text or manuscript exports. The real 18-reading
  quality study remains pending under `GHOST_VALIDATION.md`.

Speech implementation reference: [MDN localService](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService)
distinguishes browser-declared local and remote voices; Listen filters for local
voices and responds to `voiceschanged` as installed voices become available.
