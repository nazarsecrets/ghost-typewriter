/**
 * Sustained-flow quieting (PRD FR-4.5): after a stretch of continuous writing,
 * nonessential mechanical feedback eases off so the page grows quieter while
 * the writer is in flow. Pure timing logic, kept apart from Anime.js so it can
 * be tested; `src/motion.ts` applies the scale.
 *
 * - A pause of FLOW_BREAK or longer ends a stretch; the next key starts afresh
 *   at full response.
 * - Response stays full for FLOW_AFTER of continuous writing, then eases
 *   linearly down to FLOW_FLOOR by FLOW_FULL. It never reaches zero and never
 *   steps abruptly.
 */
export const FLOW_BREAK = 10_000;
export const FLOW_AFTER = 45_000;
export const FLOW_FULL = 90_000;
export const FLOW_FLOOR = 0.5;

export type FlowState = { start: number; last: number };

/** Record a keystroke at `now` and return the updated stretch. */
export function strikeFlow(state: FlowState | null, now: number): FlowState {
  if (!state || now - state.last >= FLOW_BREAK) return { start: now, last: now };
  return { start: state.start, last: now };
}

/** Scale for mechanical feedback after `elapsed` ms of continuous writing. */
export function flowScale(elapsed: number): number {
  if (elapsed <= FLOW_AFTER) return 1;
  if (elapsed >= FLOW_FULL) return FLOW_FLOOR;
  const progress = (elapsed - FLOW_AFTER) / (FLOW_FULL - FLOW_AFTER);
  return 1 - progress * (1 - FLOW_FLOOR);
}
