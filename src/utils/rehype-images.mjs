// Post body images: load lazily, decode off the main thread, and ask
// Cloudinary for a right-sized modern format. Local images get their real
// width and height so the page does not jump when they load.
import { visit } from 'unist-util-visit';
import sharp from 'sharp';
import { sized, srcset } from './images.mjs';

export default function rehypeImages() {
  return async (tree) => {
    const local = [];
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'img') return;
      const p = node.properties;
      const src = String(p.src ?? '');
      p.loading ??= 'lazy';
      p.decoding ??= 'async';
      if (srcset(src)) {
        p.srcSet = srcset(src, [720, 1440]);
        p.sizes = '(min-width: 760px) 720px, 100vw';
        p.src = sized(src, 1440);
      } else if (src.startsWith('/images/') && !p.width) {
        local.push(node);
      }
    });
    await Promise.all(
      local.map(async (node) => {
        try {
          const { width, height } = await sharp(`public${decodeURI(String(node.properties.src))}`).metadata();
          if (width && height) Object.assign(node.properties, { width, height });
        } catch {
          // Missing file: leave the tag as written so the author sees it.
        }
      }),
    );
  };
}
