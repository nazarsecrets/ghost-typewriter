import type { DraftHistory } from "./draftHistory";
import type { GhostState } from './ghostModel';
import type { DisplayTopic } from './topicSource';

export type Draft = DraftHistory & {
  id: string; title: string; updatedAt: string; content: string;
  paragraphs?: string[]; activeParagraph?: number;
  guideChecks?: string[]; ghost?: GhostState; topic?: DisplayTopic | null;
  notes?: Partial<Record<'Memory' | 'Tension' | 'Outcome' | 'System' | 'People', string>>;
};

export function restoreParagraphs(draft: Draft) {
  const paragraphs = draft.paragraphs?.length ? [...draft.paragraphs] : draft.content.split(/\n\s*\n/);
  const activeParagraph = Math.max(0, Math.min(draft.activeParagraph ?? 0, paragraphs.length - 1));
  return { paragraphs, activeParagraph };
}

const record = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const strings = (v: unknown): v is string[] => Array.isArray(v) && v.every(x => typeof x === 'string');
const date = (v: unknown) => typeof v === 'string' && Number.isFinite(Date.parse(v));
const fields = (v: Record<string, unknown>, names: string[]) => names.every(k => typeof v[k] === 'string');

function validTopic(v: unknown): boolean {
  if (v === null) return true;
  if (!record(v) || !fields(v, ['id', 'title', 'tag']) || !['Systems', 'Research', 'AI', 'Leadership', 'Process', 'Ethics'].includes(String(v.tag))) return false;
  if (v.origin === 'curated') return v.category === 'Evergreen' && typeof v.teaser === 'string';
  return v.origin === 'source-backed' && fields(v, ['provocation', 'whyNow', 'lens', 'publishedAt', 'since', 'categoryReason']) && date(v.publishedAt)
    && ['Latest', 'Trending', 'Under the Radar'].includes(String(v.category)) && typeof v.relevanceScore === 'number'
    && Array.isArray(v.sources) && v.sources.every(s => record(s) && fields(s, ['name', 'title', 'url', 'publishedAt']));
}
function validGhost(v: unknown): boolean {
  if (!record(v) || !fields(v, ['frame', 'northStar', 'reader', 'park']) || typeof v.reading !== 'boolean' || typeof v.firstDraftDone !== 'boolean' || !strings(v.completed)
    || !record(v.habits) || !['northStar', 'reader', 'draftFirst', 'park'].every(k => typeof (v.habits as Record<string, unknown>)[k] === 'boolean')) return false;
  if (v.keptQuestions !== undefined && (!Array.isArray(v.keptQuestions) || !v.keptQuestions.every(q => record(q) && q.from === 'ghost' && typeof q.question === 'string' && date(q.keptAt)))) return false;
  if (v.slip === undefined) return true;
  const s = v.slip;
  if (!record(s) || !fields(s, ['source', 'title', 'action', 'scope']) || !record(s.result)) return false;
  const r = s.result;
  return typeof r.understanding === 'string' && record(r.strength) && fields(r.strength, ['quote', 'note']) && record(r.move) && fields(r.move, ['question', 'reason'])
    && strings(r.questions) && strings(r.mechanics) && (r.frame === undefined || (Array.isArray(r.frame) && r.frame.every(f => record(f) && fields(f, ['beat', 'status', 'question']) && Array.isArray(f.paragraphs) && f.paragraphs.every(Number.isInteger))));
}

export function parseBackup(raw: string): Draft[] {
  const value: unknown = JSON.parse(raw);
  if (!record(value) || value.version !== 1 || !date(value.exportedAt) || !Array.isArray(value.drafts)) throw new Error('Expected a version 1 Carriage drafts backup.');
  const ids = new Set<string>();
  for (const d of value.drafts) {
    if (!record(d) || !fields(d, ['id', 'title', 'content', 'updatedAt']) || !String(d.id).trim() || !date(d.updatedAt) || ids.has(String(d.id))
      || (d.paragraphs !== undefined && (!strings(d.paragraphs) || !d.paragraphs.length || d.paragraphs.join('\n\n') !== d.content))
      || (d.activeParagraph !== undefined && (!Number.isInteger(d.activeParagraph) || Number(d.activeParagraph) < 0))
      || ['leftBeforeWordAt', 'publicationAskedAt', 'createdAt', 'firstWordAt', 'exportedAt', 'readThroughAt', 'continuedAt'].some(k => d[k] !== undefined && !date(d[k]))
      || (d.publications !== undefined && (!Array.isArray(d.publications) || !d.publications.every(p => record(p) && ['medium', 'linkedin'].includes(String(p.via)) && date(p.at) && (p.url === undefined || (typeof p.url === 'string' && /^https?:\/\//i.test(p.url) && (() => { try { return !!new URL(p.url).hostname; } catch { return false; } })())))))
      || (d.ghostReadings !== undefined && (!Number.isInteger(d.ghostReadings) || Number(d.ghostReadings) < 0))
      || (d.lastWritingSession !== undefined && typeof d.lastWritingSession !== 'string')
      || (d.publishedVia !== undefined && (!strings(d.publishedVia) || !d.publishedVia.every(v => ['medium', 'linkedin', 'file', 'clipboard'].includes(v))))
      || (d.handoffs !== undefined && (!Array.isArray(d.handoffs) || !d.handoffs.every(h => record(h) && date(h.at) && ['medium', 'linkedin', 'file', 'clipboard'].includes(String(h.via)))))
      || (d.guideChecks !== undefined && !strings(d.guideChecks))
      || (d.notes !== undefined && (!record(d.notes) || !Object.values(d.notes).every(n => typeof n === 'string')))
      || (d.topic !== undefined && !validTopic(d.topic)) || (d.ghost !== undefined && !validGhost(d.ghost))) {
      throw new Error('Invalid draft in backup. No drafts were restored.');
    }
    ids.add(String(d.id));
  }
  return value.drafts as Draft[];
}

export function mergeDrafts(local: Draft[], incoming: Draft[]) {
  const merged = new Map(local.map(d => [d.id, d]));
  let restored = 0, kept = 0;
  for (const draft of incoming) {
    const current = merged.get(draft.id);
    if (!current || Date.parse(draft.updatedAt) > Date.parse(current.updatedAt)) { merged.set(draft.id, draft); restored++; }
    else kept++;
  }
  return { drafts: [...merged.values()].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)), restored, kept };
}

// Navigation and backup are not edits. Keep the saved date when draft state
// is unchanged, so preserving an open draft cannot defeat a newer backup.
export function retainDraftTimestamp(draft: Draft, existing?: Draft): Draft {
  const keys = Object.keys(draft).filter(key => key !== 'updatedAt') as (keyof Draft)[];
  return existing && keys.every(key => JSON.stringify(draft[key]) === JSON.stringify(existing[key]))
    ? { ...draft, updatedAt: existing.updatedAt } : draft;
}
