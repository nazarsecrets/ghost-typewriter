// Orchestrator: fetch → normalize → cluster → rank → categorize → validate →
// write public/topics.json and data/editorial-review.json. Retains the previous
// valid manifest on failure (FR-2.2). Run: `npm run topics:build`.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { MANIFEST_MAX_TOPICS, SOURCES, WINDOW_DAYS } from "./config.ts";
import type { Cluster, RawItem, SourceHealth, SourceBackedTopic, TopicManifest } from "./types.ts";
import { normalize } from "./enrich.ts";
import { cluster } from "./cluster.ts";
import { editorialize, THEME_TITLES, type ThemeMatch } from "./editorialize.ts";
import { applyCategories, rank } from "./rank.ts";
import { buildReview, loadVerdicts, REVIEW_PATH } from "./review.ts";
import { fetchSource } from "./sources.ts";
import { jaccard, normalizeTitle } from "./util.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const MANIFEST_PATH = join(HERE, "..", "public", "topics.json");
const INBOX_PATH = join(HERE, "..", "data", "inbox.json");

function sinceLabel(iso: string, now: number): string {
  const days = Math.max(0, Math.round((now - Date.parse(iso)) / 86_400_000));
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  const weeks = Math.round(days / 7);
  return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
}

function toTopic(c: Cluster, now: number, forcedTheme?: string): { topic: SourceBackedTopic; match: ThemeMatch } {
  const { match, ...editorial } = editorialize(c, forcedTheme, now);
  const topic: SourceBackedTopic = {
    id: c.id,
    ...editorial,
    tag: c.tag,
    origin: "source-backed",
    category: c.category,
    publishedAt: c.publishedAt,
    since: sinceLabel(c.publishedAt, now),
    relevanceScore: Number(c.relevanceScore.toFixed(3)),
    categoryReason: c.categoryReason,
    sources: c.items.slice(0, 4).map((i) => ({ name: i.source, title: i.title, url: i.url, publishedAt: i.publishedAt })),
  };
  return { topic, match };
}

// A manifest is valid only if it carries real, source-backed topics.
function validate(manifest: TopicManifest): string | null {
  if (manifest.version !== 2) return "bad version";
  if (!Array.isArray(manifest.topics) || manifest.topics.length === 0) return "no topics produced";
  for (const t of manifest.topics) {
    if (!t.id || !t.title || !t.provocation || !t.whyNow || !t.tag || !t.lens) return `topic missing required fields (${t.id})`;
    if (!t.provocation.trim().endsWith("?")) return `topic ${t.id} has no question provocation`;
    if (!t.sources?.length || !t.sources[0].url) return `topic ${t.id} has no source URL`;
    if (Number.isNaN(Date.parse(t.publishedAt))) return `topic ${t.id} has invalid date`;
    const prompt = normalizeTitle(t.provocation);
    if (t.sources.some((source) => jaccard(prompt, normalizeTitle(source.title)) >= 0.55)) {
      return `topic ${t.id} repeats source framing`;
    }
  }
  return null;
}

async function loadInbox(): Promise<RawItem[]> {
  try {
    const items = JSON.parse(await readFile(INBOX_PATH, "utf8")) as Array<Partial<RawItem>>;
    return items
      .filter((i) => i.title && i.url)
      .map((i) => ({
        source: "inbox",
        title: i.title!,
        description: i.description ?? "",
        url: i.url!,
        publishedAt: i.publishedAt ?? new Date().toISOString(),
        engagement: i.engagement,
      }));
  } catch {
    return [];
  }
}

async function loadPreviousManifest(): Promise<TopicManifest | null> {
  try {
    return JSON.parse(await readFile(MANIFEST_PATH, "utf8")) as TopicManifest;
  } catch {
    return null;
  }
}

async function main() {
  const now = Date.now();
  console.log(`\n▪ Building topic manifest — ${SOURCES.filter((s) => s.enabled !== false).length} sources\n`);

  // 1. Fetch all sources in parallel; isolate failures.
  const results = await Promise.all(SOURCES.filter((s) => s.enabled !== false).map(fetchSource));
  const health: SourceHealth[] = results.map((r) => r.health);
  const raw: RawItem[] = results.flatMap((r) => r.items).concat(await loadInbox());

  for (const h of health) {
    console.log(`  ${h.ok ? "✓" : "✗"} ${h.source.padEnd(18)} ${h.ok ? `${h.items} items` : h.error}`);
  }

  // 2..5 Enrich → cluster → rank → categorize.
  const seenIds = new Set((await loadPreviousManifest())?.topics.map((t) => t.id) ?? []);
  const normalized = normalize(raw, now);
  const ranked = applyCategories(rank(cluster(normalized), now, seenIds), now);

  // Author verdicts from the editorial review: drop a topic or file it under a
  // named theme. Verdicts never touch dates, sources, or category reasons.
  const verdicts = await loadVerdicts();
  const live = new Set(ranked.map((c) => c.id));
  const invalid = verdicts.filter((v) => v.verdict === "retheme" && !THEME_TITLES.includes(v.theme ?? "")).map((v) => v.id);
  const usable = verdicts.filter((v) => live.has(v.id) && !invalid.includes(v.id));
  const dropped = new Set(usable.filter((v) => v.verdict === "drop").map((v) => v.id));
  const rethemed = new Map(usable.filter((v) => v.verdict === "retheme").map((v) => [v.id, v.theme!]));

  const clusters = ranked.filter((c) => !dropped.has(c.id)).slice(0, MANIFEST_MAX_TOPICS);
  const edited = clusters.map((c) => toTopic(c, now, rethemed.get(c.id)));

  const manifest: TopicManifest = {
    version: 2,
    generatedAt: new Date(now).toISOString(),
    windowStart: new Date(now - WINDOW_DAYS * 86_400_000).toISOString(),
    windowEnd: new Date(now).toISOString(),
    topics: edited.map((e) => e.topic),
    sourceHealth: health,
  };

  // 6. Validate. On failure, keep the previous valid manifest untouched.
  const problem = validate(manifest);
  const byCat = manifest.topics.reduce<Record<string, number>>((a, t) => ((a[t.category] = (a[t.category] ?? 0) + 1), a), {});
  console.log(`\n  raw=${raw.length} normalized=${normalized.length} clusters=${manifest.topics.length}`);
  console.log(`  categories: ${JSON.stringify(byCat)}`);

  if (problem) {
    console.error(`\n✗ Manifest invalid: ${problem}. Keeping previous manifest.\n`);
    process.exitCode = 1;
    return;
  }

  await mkdir(dirname(MANIFEST_PATH), { recursive: true });
  await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`\n✓ Wrote ${MANIFEST_PATH} (${manifest.topics.length} topics)`);

  // 7. Record how each topic reached its frame, weak matches first.
  const review = buildReview(
    edited,
    { applied: usable.map((v) => v.id), stale: verdicts.filter((v) => !live.has(v.id)).map((v) => v.id), invalid },
    manifest.generatedAt,
  );
  await writeFile(REVIEW_PATH, JSON.stringify(review, null, 2) + "\n");
  console.log(`✓ Wrote ${REVIEW_PATH} (${review.summary.flagged} flagged — \`npm run topics:review\`)\n`);
}

main().catch((error) => {
  console.error("\n✗ Pipeline crashed:", error);
  process.exitCode = 1;
});
