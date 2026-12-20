import { absoluteSiteUrl, site } from "@/config/site";
import { labSamples } from "@/data/lab";
import { portfolioProjects, studioBuilds } from "@/data/portfolio";
import { publishedProjectDetails, type PublishedProjectSlug } from "@/data/published-projects";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { budgets, projectTypes, timelines } from "@/lib/project-request";

/**
 * What the site says, in plain data for AI assistants and agents: /llms.txt, /llms-full.txt and
 * the /mcp tools all read from here. Everything comes from the same data files as the pages, so
 * the machine version can never say something different from the human one.
 */

export const agentEndpoints = {
  llms: absoluteSiteUrl("/llms.txt"),
  llmsFull: absoluteSiteUrl("/llms-full.txt"),
  mcp: absoluteSiteUrl("/mcp"),
  contact: absoluteSiteUrl("/#contact"),
  sitemap: absoluteSiteUrl("/sitemap.xml"),
};

export function studioInfo() {
  return {
    name: site.name,
    url: absoluteSiteUrl("/"),
    slogan: site.slogan,
    summary: site.description,
    about:
      "A multidisciplinary studio for founders and growing teams. It turns ideas, AI-generated prototypes, broken apps and manual processes into working digital products: designed with care, engineered to last and automated to scale. Approach: AI-assisted, engineer-finished. Range: rapid MVPs to production systems.",
    location: "Remote, working worldwide",
    contact: {
      email: site.email,
      phone: site.phone,
      whatsapp: `+${site.whatsappHref.replace(/^\+/, "")}`,
      whatsapp_url: site.whatsappUrl,
      project_form: agentEndpoints.contact,
    },
    profiles: [...site.profiles],
    how_to_hire: [
      "Send a project request with the project form on the website, by email or on WhatsApp.",
      "AI agents can send a project request for their user with the submit_project_request tool of the MCP server, once the user has approved the details.",
    ],
    project_request_options: {
      project_types: [...projectTypes],
      budgets: [...budgets],
      timelines: [...timelines],
    },
  };
}

export function serviceSummaries() {
  return services.map((service) => ({
    slug: service.slug,
    name: service.name,
    mode: service.mode,
    tagline: service.tagline,
    summary: service.metaDescription ?? service.intro,
    url: absoluteSiteUrl(`/services/${service.slug}`),
  }));
}

export function serviceDetail(slug: string) {
  const service = services.find((item) => item.slug === slug);
  if (!service) return null;
  const relatedWork = service.related
    .map((projectSlug) => caseStudies().find((project) => project.slug === projectSlug))
    .filter((project) => project !== undefined)
    .map(({ slug, title, url }) => ({ slug, title, url }));
  const sample = labSamples.find((item) => item.slug === service.sample);
  return {
    slug: service.slug,
    name: service.name,
    mode: service.mode,
    tagline: service.tagline,
    intro: service.intro,
    outcomes: service.outcomes,
    deliverables: service.deliverables.map(({ title, text }) => ({ title, text })),
    stack: service.stack,
    faqs: service.faqs.map(({ q, a }) => ({ question: q, answer: a })),
    related_case_studies: relatedWork,
    playable_sample: sample
      ? { title: sample.title, url: absoluteSiteUrl(`/lab/${sample.slug}`) }
      : null,
    url: absoluteSiteUrl(`/services/${service.slug}`),
  };
}

/**
 * Published work with its own case-study page under /work. The portfolio list also carries the
 * Lab samples (their pages are under /lab); those are listed separately, never as case studies.
 * Drafts never leave the staging build.
 */
export function caseStudies() {
  return portfolioProjects
    .filter((project) => !project.draft && project.caseStudyHref?.startsWith("/work/"))
    .map((project) => ({
      slug: project.slug,
      title: project.title,
      category: project.category,
      year: project.year,
      summary: project.description,
      tags: project.tags,
      ...(project.status ? { status: project.status } : {}),
      url: absoluteSiteUrl(project.caseStudyHref ?? `/work/${project.slug}`),
      ...(project.liveUrl ? { live_url: project.liveUrl } : {}),
    }));
}

export function caseStudyDetail(slug: string) {
  const project = caseStudies().find((item) => item.slug === slug);
  if (!project) return null;
  const details =
    slug in publishedProjectDetails
      ? publishedProjectDetails[slug as PublishedProjectSlug]
      : undefined;
  return {
    ...project,
    ...(details
      ? {
          headline: details.headline,
          overview: details.overview,
          highlights: details.experience.map(({ title, copy }) => ({ title, text: copy })),
          design_direction: details.direction,
          platform: details.platform,
        }
      : {}),
  };
}

/** The studio's own products and apps (not client work). */
export function studioProducts() {
  return studioBuilds
    .filter((project) => !project.draft)
    .map((project) => ({
      slug: project.slug,
      title: project.title,
      category: project.category,
      summary: project.description,
      tags: project.tags,
      ...(project.liveUrl ? { live_url: project.liveUrl } : {}),
    }));
}

/** Playable demos the studio built to show each service. Samples, never client work. */
export function labSampleSummaries() {
  return labSamples.map((sample) => ({
    slug: sample.slug,
    title: sample.title,
    service: sample.service,
    tagline: sample.tagline,
    summary: sample.description,
    stack: sample.stack,
    url: absoluteSiteUrl(`/lab/${sample.slug}`),
  }));
}

export function reviews() {
  const total = testimonials.reduce((sum, item) => sum + item.rating, 0);
  return {
    count: testimonials.length,
    average_rating: testimonials.length
      ? Math.round((total / testimonials.length) * 10) / 10
      : null,
    reviews: testimonials.map((item) => ({
      author: item.author,
      source: item.source,
      rating: item.rating,
      project: item.project,
      quote: item.quote,
    })),
  };
}

function line(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

/** /llms.txt: a short Markdown map of the site, in the format proposed at llmstxt.org. */
export function llmsTxt() {
  const info = studioInfo();
  const { count, average_rating } = reviews();
  const out: string[] = [
    `# ${site.name}`,
    "",
    `> ${line(site.description)} ${info.location}. ${site.slogan}`,
    "",
    line(info.about),
    "",
    "Contact and hiring:",
    "",
    `- Email: ${site.email}`,
    `- Phone: ${site.phone}`,
    `- WhatsApp: ${info.contact.whatsapp}`,
    `- Project request form: ${agentEndpoints.contact}`,
    ...(count
      ? [`- Client reviews: ${count} verified reviews, average ${average_rating} out of 5`]
      : []),
    ...info.profiles.map((url) => `- Profile: ${url}`),
    "",
    "For AI agents: an MCP server at " +
      `${agentEndpoints.mcp} (Streamable HTTP, no sign-in) lists services, case studies and reviews, ` +
      "and can send a project request on a user's behalf once the user approves it. " +
      `The full text of this site for language models is at ${agentEndpoints.llmsFull}.`,
    "",
    "## Services",
    "",
    ...serviceSummaries().map(
      (service) => `- [${service.name}](${service.url}): ${line(service.summary)}`,
    ),
    "",
    "## Case studies",
    "",
    ...caseStudies().map(
      (project) =>
        `- [${project.title}](${project.url}): ${line(project.summary)} (${project.category}, ${project.year})`,
    ),
    "",
    "## Studio products",
    "",
    ...studioProducts().map(
      (product) =>
        `- [${product.title}](${product.live_url ?? absoluteSiteUrl("/portfolio")}): ${line(product.summary)}`,
    ),
    "",
    "## Optional",
    "",
    `- [The Lab](${absoluteSiteUrl("/lab")}): ${labSamples.length} playable samples, one for every service`,
    `- [Vibe Code Rescue](${absoluteSiteUrl("/vibe-code-rescue")}): fixing and finishing apps built with AI tools`,
    `- [Insights](${absoluteSiteUrl("/insights")}): articles from the studio`,
    `- [Full text for language models](${agentEndpoints.llmsFull})`,
    `- [Sitemap](${agentEndpoints.sitemap})`,
    "",
  ];
  return out.join("\n");
}

/** /llms-full.txt: everything an assistant needs to answer questions about the studio. */
export function llmsFullTxt() {
  const info = studioInfo();
  const reviewData = reviews();
  const out: string[] = [
    `# ${site.name}: full text for language models`,
    "",
    `> ${line(site.description)} ${info.location}. ${site.slogan}`,
    "",
    line(info.about),
    "",
    `Website: ${info.url}`,
    `Email: ${site.email} · Phone: ${site.phone} · WhatsApp: ${info.contact.whatsapp}`,
    `Project request form: ${agentEndpoints.contact}`,
    `MCP server for AI agents: ${agentEndpoints.mcp}`,
    "",
    "## How to hire the studio",
    "",
    ...info.how_to_hire.map((step) => `- ${step}`),
    `- Project types: ${projectTypes.join(", ")}`,
    `- Budget ranges on the form: ${budgets.join(", ")}`,
    `- Timelines on the form: ${timelines.join(", ")}`,
    "",
    "## Services",
    "",
  ];

  for (const summary of serviceSummaries()) {
    const service = serviceDetail(summary.slug);
    if (!service) continue;
    out.push(
      `### ${service.name}`,
      "",
      `${service.tagline} (${service.mode}) · ${service.url}`,
      "",
      line(service.intro),
      "",
      "Outcomes:",
      ...service.outcomes.map((item) => `- ${item}`),
      "",
      "What is delivered:",
      ...service.deliverables.map((item) => `- ${item.title}: ${item.text}`),
      "",
      `Tools: ${service.stack.join(", ")}`,
      "",
      "Questions:",
      ...service.faqs.map((faq) => `- Q: ${faq.question}\n  A: ${line(faq.answer)}`),
      ...(service.related_case_studies.length
        ? ["", `Related work: ${service.related_case_studies.map((item) => item.title).join("; ")}`]
        : []),
      ...(service.playable_sample
        ? [`Playable sample: ${service.playable_sample.title} (${service.playable_sample.url})`]
        : []),
      "",
    );
  }

  out.push("## Case studies", "");
  for (const summary of caseStudies()) {
    const project = caseStudyDetail(summary.slug);
    if (!project) continue;
    out.push(
      `### ${project.title}`,
      "",
      `${project.category} · ${project.year} · ${project.url}` +
        (project.live_url ? ` · Live: ${project.live_url}` : ""),
      "",
      line(project.summary),
      ...("overview" in project && project.overview ? ["", line(project.overview)] : []),
      ...("highlights" in project && project.highlights
        ? ["", ...project.highlights.map((item) => `- ${item.title}: ${line(item.text)}`)]
        : []),
      "",
      `Tags: ${project.tags.join(", ")}`,
      "",
    );
  }

  out.push("## Studio products", "", "Apps and games the studio built and runs itself.", "");
  for (const product of studioProducts()) {
    out.push(
      `- ${product.title}${product.live_url ? ` (${product.live_url})` : ""}: ${line(product.summary)}`,
    );
  }

  out.push(
    "",
    "## The Lab: playable samples",
    "",
    "Demos the studio built to show each service. They are samples, not client work.",
    "",
    ...labSampleSummaries().map(
      (sample) =>
        `- [${sample.title}](${sample.url}) — ${sample.service}: ${line(sample.summary)} Stack: ${sample.stack.join(", ")}.`,
    ),
    "",
  );

  if (reviewData.count) {
    out.push(
      "## Client reviews",
      "",
      `${reviewData.count} verified reviews, average ${reviewData.average_rating} out of 5.`,
      "",
      ...reviewData.reviews.map(
        (item) =>
          `- ${item.rating}/5, ${item.source} by ${item.author}, for "${item.project}": "${line(item.quote)}"`,
      ),
      "",
    );
  }

  return out.join("\n");
}
