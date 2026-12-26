import { absoluteSiteUrl, organizationStructuredData, site } from "@/config/site";
import { portfolioProjects } from "@/data/portfolio";
import { services } from "@/data/services";

/** The studio, as the provider or creator named in a page's structured data. */
const studio = {
  "@type": "Organization",
  "@id": organizationStructuredData["@id"],
  name: site.name,
  url: absoluteSiteUrl("/"),
} as const;

/** The trail search results show above a page's title: [name, path] from the home page down. */
export function breadcrumbStructuredData(trail: Array<[name: string, path: string]>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteSiteUrl(path),
    })),
  };
}

/** A service the studio offers, for its service page. */
export function serviceStructuredData(input: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.name,
    description: input.description,
    url: absoluteSiteUrl(input.path),
    provider: studio,
    areaServed: "Worldwide",
  };
}

/**
 * A page's questions and answers, as FAQPage structured data. Pass only the questions shown on that
 * same page: search engines ignore (and can penalise) FAQ markup that does not match visible text.
 */
export function faqStructuredData(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/** A guide or article the studio wrote, for its page under /insights. */
export function articleStructuredData(input: {
  title: string;
  description: string;
  path: string;
  section: string;
  published: string;
  updated?: string | undefined;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: absoluteSiteUrl(input.path),
    mainEntityOfPage: absoluteSiteUrl(input.path),
    image: input.image,
    articleSection: input.section,
    datePublished: input.published,
    dateModified: input.updated ?? input.published,
    author: studio,
    publisher: studio,
  };
}

/** The studio with its list of services, for the home page. */
export function organizationWithServicesStructuredData() {
  return {
    ...organizationStructuredData,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${site.name} services`,
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.metaDescription ?? service.intro,
          url: absoluteSiteUrl(`/services/${service.slug}`),
        },
      })),
    },
  };
}

/** A piece of work the studio made: a case study or a Lab demo. */
export function creativeWorkStructuredData(input: {
  name: string;
  description: string;
  path: string;
  image?: string | undefined;
  keywords?: string[] | undefined;
  genre?: string | undefined;
  year?: string | undefined;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: input.name,
    description: input.description,
    url: absoluteSiteUrl(input.path),
    ...(input.image ? { image: absoluteSiteUrl(input.image) } : {}),
    ...(input.keywords?.length ? { keywords: input.keywords.join(", ") } : {}),
    ...(input.genre ? { genre: input.genre } : {}),
    ...(input.year ? { dateCreated: input.year } : {}),
    creator: studio,
  };
}

/** A page head's JSON-LD script. "<" is escaped so no text can close the script early. */
export function structuredDataScript(...items: object[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(items.length === 1 ? items[0] : items).replace(/</g, "\\u003c"),
  };
}

/** Structured data for a case study page under /work, from the portfolio data. */
export function caseStudyScript(slug: string) {
  const project = portfolioProjects.find((item) => item.slug === slug);
  if (!project) throw new Error(`No portfolio project "${slug}"`);
  const path = `/work/${slug}`;
  return structuredDataScript(
    creativeWorkStructuredData({
      name: project.title,
      description: project.description,
      path,
      image: project.screenshots?.[0]?.src ?? project.image?.src,
      keywords: project.tags,
      genre: project.category,
      year: project.year,
    }),
    breadcrumbStructuredData([
      ["Home", "/"],
      ["Portfolio", "/portfolio"],
      [project.title, path],
    ]),
  );
}
