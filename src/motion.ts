import { animate, stagger, steps, type JSAnimation } from "animejs";
import { FLOW_BREAK, flowScale, strikeFlow, type FlowState } from "./flow";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ghostReveal(element: HTMLElement | null) {
  if (!element || reduceMotion()) return;
  animate(element.querySelectorAll("[data-word]"), {
    opacity: [0, 1], translateY: [5, 0], duration: 420,
    delay: stagger(32, { start: 70 }), ease: "out(3)"
  });
}

export function pathwayExit(element: HTMLElement | null) {
  if (!element || reduceMotion()) return;
  animate(element, { opacity: [1, 0], translateY: [0, -12], duration: 180, ease: "in(2)" });
}

export function pathwayEnter(element: HTMLElement | null) {
  if (!element || reduceMotion()) return;
  animate(element, { opacity: [0, 1], translateY: [12, 0], duration: 360, ease: "out(3)" });
}

/** Tuning constants for the writing line, the product's signature rule: the
 * caret line holds at WRITING_ANCHOR of the viewport while the page moves, it
 * settles on a pause, and older paragraphs quiet (POC.md §2). */
export const WRITING_ANCHOR = 0.5;
/** Phones keep the line higher so it stays clear of the on-screen keyboard. */
export const WRITING_ANCHOR_COMPACT = 0.34;
export function writingAnchor() {
  return window.matchMedia("(max-width: 760px)").matches ? WRITING_ANCHOR_COMPACT : WRITING_ANCHOR;
}
export const OPACITY_ACTIVE = 1;
export const OPACITY_PREVIOUS = 0.82;
export const OPACITY_DISTANT = 0.68;

/** Resting opacity for a paragraph `distance` paragraphs behind the caret. */
export function paragraphOpacity(distance: number) {
  if (distance <= 0) return OPACITY_ACTIVE;
  return distance === 1 ? OPACITY_PREVIOUS : OPACITY_DISTANT;
}

/**
 * Hold the live line at a fixed altitude. `caretOffset` is the distance from
 * the paragraph's top down to the line being written, so a growing paragraph
 * keeps the caret in place instead of pushing it toward the bottom.
 */
let writingScroll: JSAnimation | null = null;
/** Up to this many lines, the sheet feeds in ratchet steps. */
const RATCHET_LINES = 4;
let ratcheting = false;
export function stopWritingScroll() { writingScroll?.cancel(); writingScroll = null; ratcheting = false; }
/** A keystroke cancels a long glide, but never a ratchet feed already under way:
 * that feed is what keeps the next line off the platen. */
export function stopWritingGlide() { if (!ratcheting) stopWritingScroll(); }

export function focusParagraph(element: HTMLElement | null, caretOffset = 0, immediate = false) {
  stopWritingScroll();
  if (!element) return 0;
  const scroller = document.scrollingElement as HTMLElement | null;
  if (!scroller) return 0;
  const target = Math.max(0, window.scrollY + element.getBoundingClientRect().top + caretOffset - window.innerHeight * writingAnchor());
  const delta = target - window.scrollY;
  if (Math.abs(delta) < 1) return 0;
  const line = parseFloat(getComputedStyle(element).lineHeight) || 36;
  const lines = Math.round(Math.abs(delta) / line);
  // The position is the rule; only the travel to it is motion.
  if (immediate || reduceMotion()) { scroller.scrollTop = target; return delta > 0 ? lines : 0; }
  // The desk feeds paper like a platen ratchet: a few lines step, notch by
  // notch. A long jump (opening a draft, clicking far away) still glides.
  ratcheting = lines >= 1 && lines <= RATCHET_LINES;
  writingScroll = ratcheting
    ? animate(scroller, { scrollTop: target, duration: 60 + lines * 55, ease: steps(lines * 2), onComplete: () => { ratcheting = false; } })
    : animate(scroller, { scrollTop: target, duration: 500, ease: "inOut(3)" });
  return delta > 0 && lines <= RATCHET_LINES ? lines : 0;
}

/**
 * Let older writing recede into the page. Mirrors the resting values the
 * `is-past` / `is-distant` classes declare, so reduced motion holds the same
 * hierarchy without animating; the active paragraph is restored to full ink.
 */
export function quietParagraph(paragraphs: { element: HTMLElement; distance: number }[]) {
  if (reduceMotion()) return;
  paragraphs.forEach(({ element, distance }) => animate(element, {
    opacity: paragraphOpacity(distance), duration: 320, ease: "out(2)"
  }));
}

export function enterWritingMode(element: HTMLElement | null) {
  if (!element || reduceMotion()) return;
  animate(element, { opacity: [0, 1], scale: [0.985, 1], duration: 560, ease: "out(4)" });
}

let flow: FlowState | null = null;

/** Classify a key the way the mechanism would, not the way the editor does. */
export type Strike = "letter" | "punctuation" | "space" | "erase";
export function strikeOf(key: string): Strike {
  if (key === "Backspace" || key === "Delete") return "erase";
  if (key === " " || key === "Spacebar") return "space";
  if (key.length === 1 && !/[\p{L}\p{N}]/u.test(key)) return "punctuation";
  return "letter";
}

/** Record a keystroke for sustained-flow quieting (FR-4.5). The text itself no
 * longer moves on a strike: the line guide's notch follows the typing point. */
export function noteStrike() { flow = strikeFlow(flow, performance.now()); }

function currentFlow(now: number) {
  return flow && now - flow.last < FLOW_BREAK ? flowScale(now - flow.start) : 1;
}

/**
 * Move the line guide's notch to the typing point. A strike steps it along the
 * paper scale; a new paragraph sends it back to the margin like the carriage.
 */
export function typingPoint(guide: HTMLElement | null, x: number, returning = false) {
  if (!guide) return;
  guide.style.transition = reduceMotion() ? "none" : returning ? "transform 320ms cubic-bezier(.2,.8,.2,1)" : "transform 90ms steps(2, end)";
  guide.style.transform = `translateX(${Math.round(x)}px)`;
}

let stopGlow: JSAnimation | null = null;

/**
 * A new paragraph is the one keystroke with its own visual: the margin stop on
 * the paper scale glows once as the guide returns. It eases with sustained
 * writing, and reduced motion shows nothing.
 */
export function carriageReturn(marginStop: HTMLElement | null) {
  if (!marginStop || reduceMotion()) return;
  stopGlow?.cancel();
  stopGlow = animate(marginStop, { opacity: [0, currentFlow(performance.now()), 0], duration: 420, ease: "out(2)" });
}

// Manual guide marks use a short stepped overstrike; text never moves.
export function guideOverstrike(element: HTMLElement | null, marked: boolean) {
  if (!element) return;
  // The strike is a 1px rule drawn as the text's own background, so it runs
  // through the words line by line in reading order and never past them.
  const to = marked ? "100% 1px" : "0% 1px";
  if (reduceMotion()) { element.style.backgroundSize = to; return; }
  animate(element, { backgroundSize: [marked ? "0% 1px" : "100% 1px", to], duration: 240, ease: steps(8) });
}

export function recedeGuides(element: HTMLElement | null, hasWriting: boolean) {
  if (!element) return;
  const opacity = hasWriting ? .68 : 1;
  if (reduceMotion()) { element.style.opacity = String(opacity); return; }
  const motion = animate(element, { opacity, duration: 240, ease: "linear" });
  return () => { motion.cancel(); };
}
