// GitHub sign-in for the blog editor (/admin), step 1 of 2.
// The editor opens this in a popup; we send the browser to GitHub's consent
// page with a one-time state value kept in a short-lived cookie.
// Needs GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in the Vercel project.
import { randomBytes } from 'node:crypto';

export function GET(request) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId || !process.env.GITHUB_CLIENT_SECRET) {
    return new Response('GitHub sign-in is not set up yet. Use "Sign In Using Access Token" instead.', {
      status: 503,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  const url = new URL(request.url);
  // The repo is public, so public_repo is enough to commit posts. Whatever the
  // editor asks for, it never gets access to private repos.
  const scope = 'public_repo';
  const state = randomBytes(24).toString('hex');
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', clientId);
  authorize.searchParams.set('redirect_uri', `${url.origin}/api/callback`);
  authorize.searchParams.set('scope', scope);
  authorize.searchParams.set('state', state);
  return new Response(null, {
    status: 302,
    headers: {
      location: authorize.href,
      'set-cookie': `cms_oauth_state=${state}; Path=/api; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
      'cache-control': 'no-store',
    },
  });
}
