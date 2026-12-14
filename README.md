# SVR Carriage

_Formerly SVR Ghostwriter. The invited editor, formerly Ghost, is now **Query**: it asks, and never writes your prose._

An intentional writing environment with an optional AI collaborator for turning current UX ideas into grounded, reflective articles.

The product loop is: **Discover → Choose → Guides or blank page → Write → Read through → Publish**.

World supplies things worth noticing. You remain the author. Query questions and refines only when invited.

## The writing line

The line you are typing stays still while the page moves past it, like paper through a typewriter carriage. It differs from the usual typewriter scrolling in three ways: it holds the line you are typing on a platen at the middle of the screen (higher on phones, above the keyboard), so three or four paragraphs stay in view above it; it settles after you pause instead of following every keystroke, and older paragraphs quiet rather than disappear. Press **Esc** (or **Preview**) to take the paper off the platen and read the whole sheet; Esc again returns to the same line. Typing and Return motion ease off after a long stretch of continuous writing, and are off entirely when your system asks for reduced motion.

[![A plain editor's typing line sinks to the bottom of the screen, while in Carriage the line rests on the platen at the middle of the screen and the sheet feeds up; Esc then previews the whole sheet](docs/media/writing-line.png)](docs/media/writing-line.webm)

[Watch the 15-second comparison, with a Preview step (WebM)](docs/media/writing-line.webm)

## Start writing

Open [Carriage](https://nazarsecrets.github.io/ghost-typewriter/). Writing needs no account or AI key.

1. Choose an idea from Today, or select **Start with a blank page →** if you already know what to write.
2. With a topic, write directly beneath its prompt. **Memory, Tension, Outcome, System, and People are angles, not steps**—use any, in any order. You can leave the others alone. The empty first paragraph carries the topic's Memory cue to help you begin; typing replaces the placeholder.
3. Select **Focus on manuscript →** when you want more space. This is the same manuscript, so your writing carries across. Use **Guides** to return to the topic's angles.
4. When you return to the Guides view with words already in your draft, the angles fold to their labels. Select a label to reveal its guide, **Show all angles** to expand them, or **Fold to labels** to put them away. Mark any angle you have explored using its checkbox; its overstrike is optional, reversible, and saved with that draft. Guides fade to a quieter level once the draft has words, without moving the manuscript. Hover over them or focus a control to read them at full strength.
5. **Read through** opens a calm reading view with **Copy for Medium**, **Open Medium**, **Copy for LinkedIn**, **Download Markdown** and **Download text**. LinkedIn copy is plain text with a factual 3,000-character line; over-limit drafts can still be copied. Medium copy is Markdown: check formatting after pasting. These actions hand off your words; publishing happens on the external platform.
6. Drafts save in this browser on this device. Check the save status, reopen work through **Drafts**, and use **Export ▾** to copy Markdown or download a copy you can keep elsewhere.

**Drafts** also offers **Back up all drafts** and **Restore from backup**. Keep a backup elsewhere; storage is local to this browser.

In Chrome and Edge on a computer, **Drafts → Keep a copy in a folder…** also writes each draft as a Markdown file in a folder you choose, updated a moment after each save. Pick a folder your own cloud app syncs (iCloud Drive, Dropbox, OneDrive, Google Drive). Renaming a draft renames its file; deleting a draft leaves its file alone. After a browser restart, **Reconnect** lets it write again. Other browsers keep the manual backup.

With a topic chosen, the Guides view may show **one** earlier passage of yours that is close to it, with the draft, date, paragraph and the words it shares. It appears only on a strong match, is found on this device, and **Not now** hides it.

Carriage can be installed from the browser (Add to Home Screen, or Install app) and opens without a connection once it has loaded online. Writing, drafts and export work offline; topics fall back to the curated Evergreen set, and Query needs a connection.

Sound is optional and starts off. Use **Sound on/off** in the header to choose what feels comfortable.

## Invite Query when you want a reading

In the focused manuscript, open **Query**. Setup is optional; you can skip it and keep writing. Topic-based drafts start with reading off; blank-page drafts start with reading on. You can change **Let Ghost read this draft** for each draft.

Turning reading on sends nothing. Choosing a lens, a frame check, or an editorial review sends the draft or selected passage to the hosted Cloudflare reading service. Choose **Question my argument**, for example, when you want a question about your reasoning. Ghost returns an editorial slip alongside your unchanged words. Static anchors remain available with reading off, and writing and export work without AI.

## Run locally

```sh
npm install
npm run dev
```

Topic discovery and writing do not require an API key. To enable optional hosted Query readings locally, copy `.env.example` to `.env`, set `VITE_GHOST_API_URL` to a Worker configured to allow your local app origin, and restart Vite. For a local Worker, use `GHOST_LOCAL=1` with Wrangler on port 8787. See [the Worker setup guide](./server/ghost/README.md). Never put a secret in a `VITE_` variable.

Current sources are converted into original, lens-based questions by a deterministic local pipeline. Article headlines are kept only as provenance behind each prompt; no hosted model is needed to generate the Today desk.

Each build also records how every source reached its question in `data/editorial-review.json`. `npm run topics:review` lists the weak matches (no theme found, a theme supported only by the description, or two themes tied), the keywords behind them, and the questions carried by more than two topics. To overrule a match, add an entry to `data/editorial-verdicts.json` and rebuild:

```json
[
  { "id": "41b123757eeb", "verdict": "retheme", "theme": "Research that changes work", "note": "about method, not leadership" },
  { "id": "169857c0668c", "verdict": "drop", "note": "not a design question" }
]
```

`id` is the topic id shown by the review; `theme` must be an existing theme title in `pipeline/editorialize.ts`. A verdict changes only the frame or whether the topic appears; dates, sources, and category reasons always come from the source.

## Validate

```sh
npm run build
```

See [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) for the interaction model, design system, and hosting details.

See [PRD.md](./PRD.md) for the complete product requirements, inspiration-intelligence logic, acceptance criteria, risks, and release plan.


## Private outcome ledger

New drafts retain creation and first-word dates, successful copy/download
handoffs, successful Query reading counts, and later-session prose edits.
Each drawer row describes that draft in words. No analytics leaves the device.
A handoff is not confirmation that a piece was published.

Download **Back up all drafts**, then run:

```sh
npm run ledger -- path/to/ghostwriter-drafts-YYYY-MM-DD.json
```

The command prints distinct manuscripts handed off per Monday-start UTC week,
topic versus blank-page entry, median entry-to-first-word time, and the share
continued after a new app load. Earlier drafts' missing history stays unknown;
deleted drafts and Today visits cannot be recovered from the backup. Use two
weeks of real writing before judging outcomes.

Desk selection never repeats a question within one desk. A category may have
fewer than two ideas when distinct questions or supporting evidence run out.
Why now names source feeds and counts with recency relative to the edition.
Trending requires at least two original publisher hosts, or measured community
engagement: 50 HN points plus comments or 10 DEV reactions plus comments.
Different tags from one publisher do not count as independent sources.
