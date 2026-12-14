import type { Draft } from './drafts';
export type PublishVia = 'medium' | 'linkedin' | 'file' | 'clipboard';
export type DraftHistory = {
  leftBeforeWordAt?: string; publicationAskedAt?: string; publications?: { via: "medium" | "linkedin"; at: string; url?: string }[];
  createdAt?: string; firstWordAt?: string; exportedAt?: string;
  publishedVia?: PublishVia[]; ghostReadings?: number;
  readThroughAt?: string; continuedAt?: string; lastWritingSession?: string;
  handoffs?: { at: string; via: PublishVia }[];
};
const keys = ['leftBeforeWordAt', 'publicationAskedAt', 'publications', 'createdAt', 'firstWordAt', 'exportedAt', 'publishedVia', 'ghostReadings', 'readThroughAt', 'continuedAt', 'lastWritingSession', 'handoffs'] as const;
export function historyOf(draft?: DraftHistory): DraftHistory {
  return Object.fromEntries(keys.filter(k => draft?.[k] !== undefined).map(k => [k, draft![k]]));
}
export function draftWithHistory(draft: Draft, previous: Draft | undefined, pending: DraftHistory | undefined, now: string, session: string): Draft {
  const history = { ghostReadings: 0, ...historyOf(previous), ...pending };
  const changed = draft.content !== (previous?.content ?? '');
  if (changed && draft.content.trim()) {
    // Existing prose has no knowable first-word time. Never invent one.
    if (!history.firstWordAt && history.createdAt && !previous?.content.trim()) history.firstWordAt = now;
    if (previous?.content.trim() && history.lastWritingSession && history.lastWritingSession !== session) history.continuedAt ??= now;
    history.lastWritingSession = session;
  }
  return { ...draft, ...history };
}
export function recordHandoff(history: DraftHistory, via: PublishVia, at: string): DraftHistory {
  return { ...history, exportedAt: at, publishedVia: [...new Set([...(history.publishedVia ?? []), via])], handoffs: [...(history.handoffs ?? []), { at, via }] };
}
const when = (date: string) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
export function draftState(draft: Draft): string {
  const words = draft.content.trim().split(/\s+/).filter(Boolean).length;
  const parts = [draft.createdAt ? `Started ${when(draft.createdAt)}` : 'Earlier draft', `${words} ${words === 1 ? 'word' : 'words'}`];
  const publication = draft.publications?.at(-1);
  if (publication) parts.push(`Published on ${publication.via === "medium" ? "Medium" : "LinkedIn"} ${when(publication.at)}`);
  const handoff = draft.handoffs?.at(-1);
  if (!publication && handoff) parts.push(`${handoff.via === 'file' ? 'Downloaded' : handoff.via === 'clipboard' ? 'Copied Markdown' : `Copied for ${handoff.via === 'medium' ? 'Medium' : 'LinkedIn'}`} ${when(handoff.at)}`);
  else if (draft.exportedAt) parts.push(`Exported ${when(draft.exportedAt)}`);
  else if (draft.readThroughAt) parts.push(`Read through ${when(draft.readThroughAt)}`);
  else if (draft.firstWordAt) parts.push('Writing');
  else if (!words && draft.createdAt) parts.push('Ready to begin');
  return parts.join(' · ');
}
