import { SOURCES } from './config.ts';
import type { NormalizedItem } from './types.ts';

export function publisher(item: Pick<NormalizedItem, 'url'>): string {
  try {
    const host = new URL(item.url).hostname.toLowerCase().replace(/^www\./, '');
    // Tags, community feeds and mirrors of the same publisher are not
    // independent sources. Count original publisher hosts, not adapter keys.
    for (const shared of ['medium.com', 'dev.to', 'arxiv.org', 'github.com']) if (host === shared || host.endsWith(`.${shared}`)) return shared;
    return host;
  } catch { return ''; }
}
export function independentPublishers(items: NormalizedItem[]): number {
  return new Set(items.map(publisher).filter(Boolean)).size;
}
export function engagementSignal(items: NormalizedItem[]): string | null {
  for (const item of items) {
    if (!Number.isFinite(item.engagement)) continue;
    if (item.source.startsWith('hn-') && item.engagement! >= 50) return `Hacker News: ${item.engagement} points and comments`;
    if (item.source.startsWith('devto-') && item.engagement! >= 10) return `DEV: ${item.engagement} reactions and comments`;
  }
  return null;
}
export function sourceName(key: string): string {
  return SOURCES.find(s => s.key === key)?.label ?? (key === 'inbox' ? 'author inbox' : key);
}
export function whyNow(items: NormalizedItem[], now: number): string {
  const unique = [...new Map(items.map(i => [i.url.replace(/[?#].*$/, ''), i])).values()];
  const names = [...new Set(unique.map(i => sourceName(i.source)))];
  const label = names.length <= 2 ? names.join(' and ') : `${names.slice(0, 2).join(', ')} and ${names.length - 2} more feeds`;
  const dates = unique.map(i => Date.parse(i.publishedAt)).filter(Number.isFinite);
  const days = dates.length ? Math.max(0, Math.floor((now - Math.min(...dates)) / 86400000)) : null;
  const recency = days === null ? 'publication date unavailable' : days === 0 ? 'published within the day before this edition' : `published within the ${days + 1} days before this edition`;
  return `${unique.length} source ${unique.length === 1 ? 'item' : 'items'} from ${label}; ${recency}.`;
}
