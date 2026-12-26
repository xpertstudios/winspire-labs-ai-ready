import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import {
  InsightsCta,
  InsightsGuides,
  InsightsHero,
  InsightsLenses,
  InsightsLibrary,
} from "@/components/site/InsightsPage";
import { Navbar } from "@/components/site/Navbar";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import { absoluteSiteUrl, socialPreviewUrl } from "@/config/site";

const title = "Insights — Winspire Labs";
const description =
  "Practical guides from Winspire Labs on AI-built apps, AI agents and receptionists, automation and CRMs, web and mobile apps, production readiness and Roblox games.";
const pageUrl = absoluteSiteUrl("/insights");

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: socialPreviewUrl },
      { property: "og:image:alt", content: "Winspire Labs — Ideas × Build × Impact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialPreviewUrl },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: InsightsRoute,
});

function InsightsRoute() {
  return (
    <>
      <Navbar />
      <main>
        <InsightsHero />
        <InsightsLibrary />
        <InsightsGuides />
        <InsightsLenses />
        <InsightsCta />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
