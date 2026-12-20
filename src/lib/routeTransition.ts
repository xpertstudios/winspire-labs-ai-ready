/** sessionStorage key that carries the destination from the page being left to the next one. */
export const ROUTE_KEY = "winspire-route";

export type RouteStamp = { label: string; path: string; t: number };

const sectionLabels: Record<string, string> = {
  "": "Home",
  portfolio: "Portfolio",
  lab: "Lab",
  services: "Services",
  insights: "Insights",
  "vibe-code-rescue": "Vibe Rescue",
  work: "Case study",
};

/** Labels for a page inside a section (e.g. /lab/voxel-builder). */
const nestedLabels: Record<string, string> = {
  lab: "Lab demo",
  services: "Service",
  insights: "Insight",
  work: "Case study",
  portfolio: "Portfolio",
};

/** Labels for homepage chapters reached from another page (e.g. /#contact). */
const homeHashLabels: Record<string, string> = {
  work: "Work",
  about: "Studio",
  contact: "Contact",
};

/** The big word on the doors and the small path under it. Always our own words, never page text. */
export function routeFor(url: URL) {
  const segments = url.pathname.split("/").filter(Boolean);
  const first = segments[0] ?? "";
  const hash = url.hash.replace(/^#/, "");
  let label: string;
  if (segments.length > 1) label = nestedLabels[first] ?? sectionLabels[first] ?? "Winspire Labs";
  else if (!first && hash) label = homeHashLabels[hash] ?? "Home";
  else label = sectionLabels[first] ?? "Winspire Labs";
  return { label, path: url.pathname + (url.hash || "") };
}

/**
 * The internal page an anchor click would open, or null when the click should be left alone:
 * new tabs, downloads, other sites, mail/phone links, files, and jumps within the same page.
 */
export function pageDestination(anchor: HTMLAnchorElement) {
  if (anchor.hasAttribute("download") || anchor.dataset["noTransition"] !== undefined) return null;
  const target = anchor.getAttribute("target");
  if (target && target !== "_self") return null;
  let url: URL;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return null;
  }
  if (url.origin !== window.location.origin || !/^https?:$/.test(url.protocol)) return null;
  // Files (videos, images, PDFs) open as they are.
  if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return null;
  // Same page: only the hash changes, so the browser just scrolls.
  if (url.pathname === window.location.pathname && url.search === window.location.search)
    return null;
  return url;
}
