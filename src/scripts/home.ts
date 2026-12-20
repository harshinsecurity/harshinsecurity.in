// Home page motion. Everything here is decoration on top of content that is
// already readable without JavaScript, and it all stands still under
// prefers-reduced-motion.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

// Reveal on scroll: headings un-redact, groups rise in with a short stagger.
const rv = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const t = e.target as HTMLElement;
    [...t.querySelectorAll<HTMLElement>(':scope > *, :scope > li, .ledger > div')].forEach((c, i) => {
      c.style.transitionDelay = `${Math.min(i * 45, 600)}ms`;
    });
    t.classList.add('in');
    rv.unobserve(t);
  }
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('.home h3, .home .rise').forEach((el) => rv.observe(el));

// Disclosure IDs decrypt on hover: characters cycle through noise and settle
// left to right in about 450ms. The real ID stays in the DOM for readers.
const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
function decrypt(el: HTMLElement) {
  const text = el.dataset.text ?? el.textContent ?? '';
  if (el.dataset.busy) return;
  el.dataset.busy = '1';
  const start = performance.now();
  const step = (now: number) => {
    const settled = Math.floor(((now - start) / 450) * text.length);
    el.textContent = [...text]
      .map((ch, i) => (i < settled || ch === '-' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
      .join('');
    if (settled < text.length) requestAnimationFrame(step);
    else { el.textContent = text; delete el.dataset.busy; }
  };
  requestAnimationFrame(step);
}
if (!still && finePointer) {
  document.querySelectorAll<HTMLElement>('.home .cve').forEach((row) => {
    const id = row.querySelector<HTMLElement>('.id');
    if (id) row.addEventListener('pointerenter', () => decrypt(id));
  });
}

// Writing: on desktop, the series' cover follows the pointer while you hover it.
const peek = document.querySelector<HTMLElement>('.home .peek');
const peekImg = peek ? (peek.querySelector('img') ?? peek.appendChild(Object.assign(document.createElement('img'), { alt: '' }))) : null;
if (peek && peekImg && finePointer && !still) {
  let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
  const loop = () => {
    x += (tx - x) * 0.18; y += (ty - y) * 0.18;
    peek.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  document.querySelectorAll<HTMLElement>('.home .vol[data-cover]').forEach((vol) => {
    vol.addEventListener('pointerenter', (e) => {
      if (peekImg.getAttribute('src') !== vol.dataset.cover) peekImg.src = vol.dataset.cover!;
      tx = x = e.clientX + 24; ty = y = e.clientY - 90;
      peek.classList.add('on');
    });
    vol.addEventListener('pointermove', (e) => {
      tx = e.clientX + 24; ty = e.clientY - 90;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    vol.addEventListener('pointerleave', () => peek.classList.remove('on'));
  });
}
