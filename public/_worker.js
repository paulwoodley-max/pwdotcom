// paulwoodley.com is a single page. Serve the home page and its image;
// send every other path back to the home page.
const SERVED = new Set(["/", "/index.html", "/lobby.jpg", "/pw-logo.png", "/favicon.png", "/robots.txt", "/privacy.html", "/terms.html"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/__debug") {
      return new Response(JSON.stringify({
        pathname: url.pathname,
        served: [...SERVED],
        hasPrivacy: SERVED.has("/privacy.html"),
      }), { headers: { "content-type": "application/json" } });
    }
    if (url.pathname === "/__debug-asset") {
      const assetReq = new Request(new URL("/privacy.html", url.origin), request);
      const assetRes = await env.ASSETS.fetch(assetReq);
      const bodyText = await assetRes.clone().text();
      return new Response(JSON.stringify({
        status: assetRes.status,
        headers: [...assetRes.headers.entries()],
        bodyStart: bodyText.slice(0, 80),
      }), { headers: { "content-type": "application/json" } });
    }
    if (SERVED.has(url.pathname)) {
      return env.ASSETS.fetch(request);
    }
    return Response.redirect(url.origin + "/", 302);
  },
};
