import { createFileRoute, notFound } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import { KineticCta } from "@/components/home/KineticCta";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { serviceBySlug } from "@/data/services";
import { absoluteSiteUrl, socialPreviewUrl } from "@/config/site";
import {
  breadcrumbStructuredData,
  faqStructuredData,
  serviceStructuredData,
  structuredDataScript,
} from "@/lib/seo";

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) => {
    // Return only serialisable data; the service (with icon components) is looked up in render.
    if (!serviceBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const loaderData = serviceBySlug(params.slug);
    const title = loaderData
      ? (loaderData.seoTitle ?? `${loaderData.name} — ${loaderData.tagline} | Winspire Labs`)
      : "Services | Winspire Labs";
    const description =
      loaderData?.metaDescription ?? loaderData?.intro ?? "Winspire Labs services.";
    const path = `/services/${params.slug}`;
    const pageUrl = absoluteSiteUrl(path);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: pageUrl },
        { property: "og:image", content: socialPreviewUrl },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: socialPreviewUrl },
      ],
      links: [{ rel: "canonical", href: pageUrl }],
      scripts: loaderData
        ? [
            structuredDataScript(
              serviceStructuredData({ name: loaderData.name, description, path }),
              breadcrumbStructuredData([
                ["Home", "/"],
                ["Services", "/services"],
                [loaderData.name, path],
              ]),
              faqStructuredData(loaderData.faqs.map(({ q, a }) => ({ question: q, answer: a }))),
            ),
          ]
        : [],
    };
  },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { slug } = Route.useLoaderData();
  const service = serviceBySlug(slug)!;
  return (
    <>
      <Navbar />
      <main>
        <ServiceDetail service={service} />
        <KineticCta />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
