import type { CollectionEntry } from 'astro:content';

/** Tags with post counts, most used first, then alphabetical. */
export function tagCounts(posts: CollectionEntry<'blog'>[]) {
  const counts = new Map<string, number>();
  for (const p of posts) for (const t of p.data.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
