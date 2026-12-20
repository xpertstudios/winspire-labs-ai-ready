import { createFileRoute } from "@tanstack/react-router";

/**
 * Google Search Console's ownership check. The app serves it, not the static files: the static
 * host redirects any ".html" address to the same path without ".html", and the check must load
 * this exact address. The body has to stay exactly as Google issued it.
 */
const verification = "google-site-verification: googleaa03c1436bc6587a.html";

export const Route = createFileRoute("/googleaa03c1436bc6587a.html")({
  server: {
    handlers: {
      GET: () =>
        new Response(verification, {
          headers: {
            "content-type": "text/html; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});
