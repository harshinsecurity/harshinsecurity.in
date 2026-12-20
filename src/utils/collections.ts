// Groups posts into collections: a series becomes one collection with its
// parts in order; a standalone post is a collection of one. Shelves split
// security work from everything else (Physics posts).
import type { CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'blog'>;
export interface Collection {
  name: string;
  shelf: 'Security research' | 'Beyond security';
  posts: Post[];
  total: number;
  latest: Date;
  first: Post;
}

// One line per series for the collection header. New series fall back to part 1's description.
const blurbs: Record<string, string> = {
  'Hacking GraphQL Applications': 'Testing GraphQL from a home lab to production: recon, endpoints that hide when introspection is off, and the authorization flaws behind them.',
  'The Quantum Threat': 'Why data encrypted today can be read tomorrow, and what post-quantum cryptography changes.',
  'What is Gravity?': 'From Newton’s apple to Einstein’s curved spacetime, written for curious non-physicists.',
};
export const blurb = (c: { name: string; first: Post }) => blurbs[c.name] ?? c.first.data.description;

export function collect(posts: Post[]): Collection[] {
  const map = new Map<string, Post[]>();
  for (const p of posts) {
    const key = p.data.series?.name ?? p.data.title;
    map.set(key, [...(map.get(key) ?? []), p]);
  }
  return [...map.entries()]
    .map(([name, list]) => {
      const sorted = [...list].sort((a, b) => (a.data.series?.part ?? 0) - (b.data.series?.part ?? 0));
      return {
        name,
        shelf: sorted.some((p) => p.data.category === 'Physics') ? 'Beyond security' : 'Security research',
        posts: sorted,
        total: sorted[0].data.series?.total ?? 1,
        latest: new Date(Math.max(...sorted.map((p) => p.data.pubDate.valueOf()))),
        first: sorted[0],
      } satisfies Collection;
    })
    .sort((a, b) =>
      a.shelf !== b.shelf
        ? a.shelf === 'Security research' ? -1 : 1
        : b.posts.length - a.posts.length || b.latest.valueOf() - a.latest.valueOf(),
    );
}
