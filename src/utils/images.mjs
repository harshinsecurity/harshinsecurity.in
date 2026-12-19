// Image URL helpers. Old post images live on Cloudinary, which can resize and
// convert on the fly by putting options after /upload/. Local images
// (public/images/blog, where the editor saves uploads) are served as they are.
const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:v\d+\/)?(.+)$/;

export const isCloudinary = (src = '') => CLOUDINARY.test(src);

/** Same image, at most `width` px wide, in the best format the browser takes. */
export function sized(src, width, extra = '') {
  const m = src?.match(CLOUDINARY);
  if (!m) return src;
  return `${m[1]}f_auto,q_auto,c_limit,w_${width}${extra ? ',' + extra : ''}/${m[2]}`;
}

/** srcset for Cloudinary images; undefined for local ones. */
export function srcset(src, widths = [640, 1040, 1600, 2080]) {
  if (!isCloudinary(src)) return undefined;
  return widths.map((w) => `${sized(src, w)} ${w}w`).join(', ');
}

/** 1200x630 JPEG crop for social cards. */
export function socialCard(src) {
  const m = src?.match(CLOUDINARY);
  if (!m) return src;
  return `${m[1]}c_fill,g_auto,w_1200,h_630,f_jpg,q_auto/${m[2]}`;
}
