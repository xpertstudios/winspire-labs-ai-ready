import { createFileRoute } from "@tanstack/react-router";
import { absoluteSiteUrl, site } from "@/config/site";
import { insights } from "@/data/insights";
import { labSamples } from "@/data/lab";
import { portfolioProjects, studioBuilds } from "@/data/portfolio";
import { services } from "@/data/services";
import { clientWork, studioWork, type WorkItem } from "@/lib/portfolioView";

/**
 * /llms.txt: a plain-text guide to the site for AI assistants and LLM-based search
 * (the llmstxt.org format). Built from the site's own data on each request, so it always matches
 * the services, projects and demos the site shows.
 */
function link(title: string, url: string, note: string) {
  return `- [${title}](${url}): ${note.replace(/\s+/g, " ").trim()}`;
}

/** Full project descriptions by slug; the work items only carry a shortened first sentence. */
const descriptions = new Map(
  [...portfolioProjects, ...studioBuilds].map((project) => [project.slug, project.description]),
);

function workLine(item: WorkItem) {
  // Clips under /media are raw video files; the Portfolio page is the useful place to send readers.
  const href = item.href?.startsWith("/media/") ? "/portfolio" : item.href;
  const url = href?.startsWith("/") ? absoluteSiteUrl(href) : href;
  const note = descriptions.get(item.slug) ?? item.summary;
  return url ? link(item.title, url, `${note} (${item.category}, ${item.kind})`) : null;
}

function buildLlmsTxt() {
  const caseStudies = clientWork.filter((item) => item.href?.startsWith("/work/"));
  const otherWork = [
    ...clientWork.filter((item) => !item.href?.startsWith("/work/")),
    ...studioWork,
  ];
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Winspire Labs is a software studio. It builds websites, SaaS platforms, mobile apps, AI agents and voice AI, CRM and business automation, ecommerce stores, and games (2D, 3D, Roblox and Minecraft), and it fixes and finishes apps built with AI tools such as Lovable, Base44, Bolt, Replit and v0. It works with clients worldwide.",
    "",
    `- Website: ${absoluteSiteUrl("/")}`,
    `- Start a project: ${absoluteSiteUrl("/#contact")}`,
    `- Email: ${site.email}`,
    `- GitHub: ${site.github}`,
    "",
    "## For AI agents",
    "",
    `- MCP server: ${absoluteSiteUrl("/mcp")} (Streamable HTTP, no sign-in). Its tools describe the services, case studies, guides and reviews, and can send a project request for a user once the user approves it.`,
    `- Full text for language models: ${absoluteSiteUrl("/llms-full.txt")}`,
    "",
    "## Services",
    "",
    ...services.map((service) =>
      link(
        service.name,
        absoluteSiteUrl(`/services/${service.slug}`),
        service.metaDescription ?? service.intro,
      ),
    ),
    link(
      "Vibe Code Rescue",
      absoluteSiteUrl("/vibe-code-rescue"),
      "Engineering help to fix and ship apps built with AI tools.",
    ),
    "",
    "## Case studies",
    "",
    ...caseStudies.flatMap((item) => workLine(item) ?? []),
    "",
    "## More work",
    "",
    ...otherWork.flatMap((item) => workLine(item) ?? []),
    "",
    "## Guides",
    "",
    ...insights.map((insight) =>
      link(insight.title, absoluteSiteUrl(`/insights/${insight.slug}`), insight.description),
    ),
    "",
    "## Playable studio samples (the Lab)",
    "",
    "These are demos built by the studio to show each service; they are not client work.",
    "",
    ...labSamples.map((sample) =>
      link(
        sample.title,
        absoluteSiteUrl(`/lab/${sample.slug}`),
        sample.metaDescription ?? sample.description,
      ),
    ),
    "",
    "## Pages",
    "",
    link(
      "Portfolio",
      absoluteSiteUrl("/portfolio"),
      "Every project, filterable by line of work, with video previews.",
    ),
    link("Services", absoluteSiteUrl("/services"), "All services in one place."),
    link("The Lab", absoluteSiteUrl("/lab"), "Playable demos of each service."),
    link(
      "Project Galaxy",
      absoluteSiteUrl("/galaxy"),
      "A scroll-through three.js website where every planet is a real project.",
    ),
    link(
      "Insights",
      absoluteSiteUrl("/insights"),
      "Practical guides from the studio, each with common questions answered.",
    ),
    "",
  ];
  return lines.join("\n");
}

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildLlmsTxt(), {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});
