import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import { VibeCodeRescuePage } from "@/components/site/VibeCodeRescuePage";
import { absoluteSiteUrl, organizationStructuredData, socialPreviewUrl } from "@/config/site";

const title = "Vibe Code Rescue | Fix and Ship AI-Built Apps — Winspire Labs";
const description =
  "Engineering help for AI-built apps: we diagnose bugs, integrations, deployment failures, mobile issues and production blockers without an unnecessary rebuild.";
const pageUrl = absoluteSiteUrl("/vibe-code-rescue");

const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vibe Code Rescue",
  description,
  url: pageUrl,
  provider: { "@id": organizationStructuredData["@id"] },
  areaServed: "Worldwide",
  serviceType: "Engineering support for AI-built applications",
};

export const Route = createFileRoute("/vibe-code-rescue")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: socialPreviewUrl },
      { property: "og:image:alt", content: "Winspire Labs Vibe Code Rescue engineering support" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialPreviewUrl },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(serviceStructuredData) }],
  }),
  component: VibeCodeRescueRoute,
});

function VibeCodeRescueRoute() {
  return (
    <>
      <Navbar />
      <main>
        <VibeCodeRescuePage />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
