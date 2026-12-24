// paulwoodley.com is a single page. Serve the home page, its image, and the
// two legal pages (at their clean, extensionless URLs — Cloudflare's asset
// server already redirects "/privacy.html" to "/privacy" on its own, so the
// allow-list below has to match that clean form or it gets redirected again).
const SERVED = new Set(["/", "/index.html", "/lobby.jpg", "/pw-logo.png", "/favicon.png", "/robots.txt", "/privacy", "/terms"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (SERVED.has(url.pathname)) {
      return env.ASSETS.fetch(request);
    }
    return Response.redirect(url.origin + "/", 302);
  },
};
