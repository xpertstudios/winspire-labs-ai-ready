import { createFileRoute, notFound } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import { KineticCta } from "@/components/home/KineticCta";
import { LabSampleView } from "@/components/lab/LabPages";
import { labSample } from "@/data/lab";
import { absoluteSiteUrl } from "@/config/site";
import {
  breadcrumbStructuredData,
  creativeWorkStructuredData,
  structuredDataScript,
} from "@/lib/seo";

export const Route = createFileRoute("/lab/$slug")({
  loader: ({ params }) => {
    const sample = labSample(params.slug);
    if (!sample) throw notFound();
    return sample;
  },
  head: ({ loaderData, params }) => {
    const title = loaderData
      ? `${loaderData.title} | Winspire Labs Lab`
      : "The Lab | Winspire Labs";
    const description =
      loaderData?.metaDescription ??
      loaderData?.description ??
      "Playable studio samples from Winspire Labs.";
    const path = `/lab/${params.slug}`;
    const pageUrl = absoluteSiteUrl(path);
    const image = loaderData ? absoluteSiteUrl(loaderData.image) : undefined;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: pageUrl },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: pageUrl }],
      scripts: loaderData
        ? [
            structuredDataScript(
              creativeWorkStructuredData({
                name: loaderData.title,
                description,
                path,
                image: loaderData.image,
                keywords: loaderData.stack,
                genre: loaderData.category,
              }),
              breadcrumbStructuredData([
                ["Home", "/"],
                ["Lab", "/lab"],
                [loaderData.title, path],
              ]),
            ),
          ]
        : [],
    };
  },
  component: LabSampleRoute,
});

function LabSampleRoute() {
  const sample = Route.useLoaderData();
  return (
    <>
      <Navbar />
      <main>
        <LabSampleView sample={sample} />
        <KineticCta />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
