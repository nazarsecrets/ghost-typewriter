type Candidate = { id: string; category: 'Latest' | 'Trending' | 'Under the Radar'; provocation: string };
export function selectBalanced<T extends Candidate>(topics: T[], seen: Set<string>): T[] {
  const chosen: T[] = [];
  const used = new Set<string>();
  for (const category of ['Latest', 'Trending', 'Under the Radar'] as const) {
    const pool = topics.filter(t => t.category === category);
    const ordered = [...pool.filter(t => !seen.has(t.id)), ...pool.filter(t => seen.has(t.id))];
    let count = 0;
    for (const topic of ordered) {
      const key = topic.provocation.trim().replace(/\s+/g, ' ').toLowerCase();
      if (used.has(key)) continue;
      chosen.push(topic); used.add(key);
      if (++count === 2) break;
    }
  }
  return chosen;
}
