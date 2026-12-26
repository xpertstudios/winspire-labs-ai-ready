import { createFileRoute, notFound } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { InsightArticle } from "@/components/site/InsightArticle";
import { Navbar } from "@/components/site/Navbar";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import { absoluteSiteUrl, socialPreviewUrl } from "@/config/site";
import { insightBySlug } from "@/data/insights";
import {
  articleStructuredData,
  breadcrumbStructuredData,
  faqStructuredData,
  structuredDataScript,
} from "@/lib/seo";

export const Route = createFileRoute("/insights_/$slug")({
  loader: ({ params }) => {
    if (!insightBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const insight = insightBySlug(params.slug);
    if (!insight) return { meta: [{ title: "Insights | Winspire Labs" }] };
    const path = `/insights/${insight.slug}`;
    const pageUrl = absoluteSiteUrl(path);
    return {
      meta: [
        { title: insight.seoTitle },
        { name: "description", content: insight.description },
        { property: "og:title", content: insight.title },
        { property: "og:description", content: insight.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: pageUrl },
        { property: "og:image", content: socialPreviewUrl },
        { property: "article:published_time", content: insight.published },
        { property: "article:modified_time", content: insight.updated ?? insight.published },
        { property: "article:section", content: insight.category },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: insight.title },
        { name: "twitter:description", content: insight.description },
        { name: "twitter:image", content: socialPreviewUrl },
      ],
      links: [{ rel: "canonical", href: pageUrl }],
      scripts: [
        structuredDataScript(
          articleStructuredData({
            title: insight.title,
            description: insight.description,
            path,
            section: insight.category,
            published: insight.published,
            updated: insight.updated,
            image: socialPreviewUrl,
          }),
          breadcrumbStructuredData([
            ["Home", "/"],
            ["Insights", "/insights"],
            [insight.title, path],
          ]),
          faqStructuredData(insight.faqs),
        ),
      ],
    };
  },
  component: InsightRoute,
});

function InsightRoute() {
  const { slug } = Route.useLoaderData();
  const insight = insightBySlug(slug)!;
  return (
    <>
      <Navbar />
      <main>
        <InsightArticle key={insight.slug} insight={insight} />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
