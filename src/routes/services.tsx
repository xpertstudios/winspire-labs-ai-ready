import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import {
  CapabilityNavigator,
  ServicesHero,
  ServicesFaq,
  ServicesProcess,
  ServicesProof,
  ServicesStack,
  ServicesStats,
  StudioDeliveryModel,
} from "@/components/site/ServicesPage";
import { ServiceJourney } from "@/components/services/ServiceJourney";
import { ServiceLines } from "@/components/services/ServiceLines";
import { absoluteSiteUrl, socialPreviewUrl } from "@/config/site";
import { generalServiceFaqs } from "@/data/services";
import { faqStructuredData, structuredDataScript } from "@/lib/seo";

const title = "Services — Winspire Labs";
const description =
  "Explore Winspire Labs services across websites, mobile apps, AI agents, automation, ecommerce and app rescue.";
const pageUrl = absoluteSiteUrl("/services");

export const Route = createFileRoute("/services")({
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
    scripts: [structuredDataScript(faqStructuredData(generalServiceFaqs))],
  }),
  component: ServicesRoute,
});

function ServicesRoute() {
  return (
    <>
      <Navbar />
      <main>
        <ServicesHero />
        <ServiceJourney />
        <ServiceLines />
        <ServicesStats />
        <CapabilityNavigator />
        <ServicesStack />
        <ServicesProof />
        <StudioDeliveryModel />
        <ServicesProcess />
        <ServicesFaq />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
