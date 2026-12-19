// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://harshinsecurity.in',
  output: 'static',
  // Links, canonicals and the sitemap all use /blog/post (no trailing slash); vercel.json enforces it.
  trailingSlash: 'never',
  // Old Next.js blog addresses, so links people shared keep working.
  redirects: {
    '/blog/posts/hacking-graphql-applications-part-1': '/blog/graphql-security-part-1',
    '/blog/posts/hacking-graphql-applications-part-2': '/blog/graphql-security-part-2',
    '/blog/posts/hacking-graphql-applications-part-3': '/blog/graphql-security-part-2',
    '/blog/posts/what-is-gravity-part1': '/blog/what-is-gravity-part-1',
    '/blog/posts/what-is-gravity-part2': '/blog/what-is-gravity-part-2',
    '/blog/posts/the-quantum-threat-part1': '/blog/quantum-threat-part-1',
    '/blog/categories': '/blog',
  },
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Ship every script as a file so the CSP in vercel.json needs no per-build hashes.
    build: { assetsInlineLimit: 0 },
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
