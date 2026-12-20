// GitHub sign-in for the blog editor (/admin), step 2 of 2.
// GitHub sends the browser back here with a code; we check the state cookie,
// swap the code for a token, and hand the token to the editor window that
// opened the popup (Decap/Sveltia "authorization:github:..." message protocol).
// The token only ever goes to this site's own origin.
import { createHash } from 'node:crypto';

const page = (origin, status, payload) => {
  const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
  const script = `(() => {
  const origin = ${JSON.stringify(origin)};
  const message = ${JSON.stringify(message)};
  if (!window.opener) { document.body.textContent = 'Sign-in finished. You can close this window.'; return; }
  window.addEventListener('message', (e) => {
    if (e.origin !== origin) return;
    window.opener.postMessage(message, origin);
    setTimeout(() => window.close(), 300);
  }, { once: true });
  window.opener.postMessage('authorizing:github', origin);
})();`;
  const hash = createHash('sha256').update(script).digest('base64');
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Signing in</title><body>Signing in…<script>${script}</script></body>`,
    {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'content-security-policy': `default-src 'none'; script-src 'sha256-${hash}'; base-uri 'none'; frame-ancestors 'none'`,
        'referrer-policy': 'no-referrer',
        'x-robots-tag': 'noindex',
        // Clear the one-time state.
        'set-cookie': 'cms_oauth_state=; Path=/api; Max-Age=0; HttpOnly; Secure; SameSite=Lax',
      },
    },
  );
};

export async function GET(request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = (request.headers.get('cookie') ?? '').match(/(?:^|;\s*)cms_oauth_state=([a-f0-9]+)/)?.[1];

  if (url.searchParams.get('error')) {
    return page(origin, 'error', { message: 'GitHub sign-in was cancelled.' });
  }
  if (!code || !state || !cookie || state !== cookie) {
    return page(origin, 'error', { message: 'Sign-in expired or was tampered with. Please try again.' });
  }

  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { accept: 'application/json', 'content-type': 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${origin}/api/callback`,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    return page(origin, 'error', { message: 'GitHub did not return a token. Please try again.' });
  }
  return page(origin, 'success', { token: data.access_token, provider: 'github' });
}
