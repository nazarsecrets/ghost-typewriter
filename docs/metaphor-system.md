# Metaphor system: one scene, one prop per actor

_Adopted 2026-12-14 (theme strategy T2). Product: **Carriage**. Editor: **Query**._

## The scene

A writer's desk with an editor on call. Everything the interface draws, names or
animates belongs to this one scene. Nothing is magical, and nothing comes from
another era of writing (no quills, inkwells, scrolls or enchanted books).

| Actor | Prop | What it means in the product | Where it shows |
| --- | --- | --- | --- |
| **Me** (the writer) | The typewriter: sheet, platen, line guide, carriage return | The line you type rests on the platen; what you have written is fed up past it | The writing line (caret held at 30%), the desk's platen and ratchet feed, the line guide and margin stop (`typingPoint`, `carriageReturn`), opt-in key, ratchet and carriage sounds |
| **Query** (the editor) | The margin query: a circled question tied to the text by a leader | Query asks questions in the margin and never writes in your text | The trigger mark, the editor's slip, frame checks, lenses |
| **The World** | The morning edition on the desk, and the copy you clip beside the machine | Current material arrives as an edition you read; the piece you chose sits in the copy holder while you type | Today: lead story, quieter signals, sync line, sources; Write: the copy holder (topic and angles) |

## Rules

1. **One prop per actor.** A new feature uses its actor's prop or none. Query never
   borrows the typewriter; the World never borrows the margin.
2. **Query stays in the margin.** Its mark, slips and notes sit outside the text
   column. Its mark points at the text and never touches it. A pencil or pen is not
   used for Query, because it suggests editing the author's words.
3. **Name the behaviour, not the costume.** Copy says "the writing line", not
   "typewriter mode"; "Query", not "AI".
4. **Variants are paper, not worlds.** A future appearance (the former Enchanted
   Diary idea) is a paper stock of the same machine: paper tone, ribbon colour,
   typeface. It never adds a fourth metaphor.
5. **Behaviour carries the theme.** Props show through motion, sound and placement,
   not through textures or illustrations. There is no texture: Reflect dropped its static grain on 2026-12-14 (T5c) and sits on the same white sheet as Write.

## The Query mark

- Drawn in `src/Ghost.tsx` as `QueryMark`: three typed lines (the middle one
  shorter), a dotted leader from the short line, and a circled question mark in the
  margin. `viewBox` 32×32, strokes 1.1–1.5 in `currentColor`, rendered at 26px.
- Reading on: the ring takes `--signal` at 12% fill (`.query-mark-ring`). Reading
  off: outline only. Forced colors: the trigger keeps its `ButtonText` border.
- The mark is static. No motion was added; Query's existing GSAP interactions are
  unchanged.
- Rejected on 2026-12-14: an editor's pencil (reads as "edits your text"), a
  circled question alone (reads as Help), a question on a diagonal leader (reads as
  a magnifier or key).

## Internal names

Display names changed; code did not. `Ghost.tsx`, `ghostModel`, `ghost-*` classes,
`GHOST_*` constants, the Worker and every `svr-ghostwriter-*` storage key keep
their names. The muted `PlumeCursor` files remain unrendered.
