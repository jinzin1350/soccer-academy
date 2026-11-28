// Pitch Ready site router.
// The front page (/) is the landing page, kept in landing.html. Every other path
// is served as before: files by name, and anything else (/app, /join/<academy>)
// gets the app, which the Android app also loads as index.html.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      url.pathname = "/landing";            // landing.html, without the .html redirect
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  }
};
