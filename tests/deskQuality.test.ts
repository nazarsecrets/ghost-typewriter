import { test } from 'node:test';
import assert from 'node:assert/strict';
import { selectBalanced } from '../src/topicSelection';
import { applyCategories } from '../pipeline/rank';
import { editorialize } from '../pipeline/editorialize';
import type { Cluster, NormalizedItem } from '../pipeline/types';
const now = Date.parse('2026-12-13T12:00:00Z');
const item = (source: string, url: string, engagement?: number): NormalizedItem => ({ id: url, source, url, engagement, title: 'Design system judgment', description: 'Design system', publishedAt: '2026-12-12T12:00:00Z', tags: ['Systems'], relevance: 0.8 });
const cluster = (items: NormalizedItem[]): Cluster => ({ id: 'abc123', items, tag: 'Systems', title: '', teaser: '', publishedAt: items[0].publishedAt, score: 1, relevanceScore: 0.8, category: 'Latest', categoryReason: '' });
test('questions remain distinct within and across categories, even with seen candidates and shortfalls', () => {
  const topics = [
    { id: 'a', category: 'Latest' as const, provocation: 'Same question?' },
    { id: 'b', category: 'Latest' as const, provocation: ' same  question? ' },
    { id: 'c', category: 'Latest' as const, provocation: 'Different?' },
    { id: 'd', category: 'Trending' as const, provocation: 'Same question?' },
    { id: 'e', category: 'Trending' as const, provocation: 'Third?' },
  ];
  const selected = selectBalanced(topics, new Set(['c']));
  assert.deepEqual(selected.map(t => t.id), ['a', 'c', 'e']);
});
test('Trending requires independent publishers or measured threshold engagement', () => {
  const cases = [
    [cluster([item('devto-ux', 'https://dev.to/a')]), 'Latest'],
    [cluster([item('devto-ux', 'https://dev.to/a'), item('devto-design', 'https://dev.to/b')]), 'Latest'],
    [cluster([item('devto-ux', 'https://dev.to/a', 10)]), 'Trending'],
    [cluster([item('hn-ux', 'https://example.com/a', 49)]), 'Latest'],
    [cluster([item('hn-ux', 'https://example.com/a', 50)]), 'Trending'],
    [cluster([item('nngroup', 'https://nngroup.com/a'), item('smashing', 'https://smashingmagazine.com/a')]), 'Trending'],
  ] as const;
  for (const [c, expected] of cases) assert.equal(applyCategories([c], now)[0].category, expected);
});
test('Why now names real sources and counts publication recency without source framing', () => {
  const result = editorialize(cluster([item('nngroup', 'https://nngroup.com/a'), item('smashing', 'https://smashingmagazine.com/a')]), undefined, now);
  assert.match(result.whyNow, /2 source items/); assert.match(result.whyNow, /NN|Nielsen/i); assert.match(result.whyNow, /Smashing/i);
  assert.match(result.whyNow, /2 days before this edition/);
  assert.doesNotMatch(result.whyNow, /raising questions/);
  assert.ok(result.provocation.endsWith('?'));
});
