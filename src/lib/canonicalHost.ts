import { site } from "@/config/site";

/**
 * Other addresses that serve this same Worker. Their pages answer with a permanent redirect to the
 * same path on the site's one address (site.url), so links and search results move to the domain.
 */
const redirectHosts = new Set([
  "www.winspirelabs.com",
  "www.winspirelabs.workers.dev",
  "winspire-labs.winspirelabs.workers.dev",
]);

/**
 * Paths that are never redirected: the API (a redirected form POST would arrive as a GET without
 * its data) and Google's ownership file, which must keep answering on the old address for Search
 * Console's change of address.
 */
const keepPaths = [/^\/api\//, /^\/google[0-9a-f]+\.html$/];

/** The redirect for a request on one of the other addresses, or null to serve it as usual. */
export function canonicalRedirect(request: Request): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const url = new URL(request.url);
  if (!redirectHosts.has(url.hostname)) return null;
  if (keepPaths.some((path) => path.test(url.pathname))) return null;
  return new Response(null, {
    status: 301,
    headers: { location: `${site.url}${url.pathname}${url.search}` },
  });
}
