import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import { KineticCta } from "@/components/home/KineticCta";
import { LabIndex } from "@/components/lab/LabPages";
import { absoluteSiteUrl } from "@/config/site";

const title = "The Lab — Playable Studio Samples | Winspire Labs";
const description =
  "Play with live studio samples from Winspire Labs: 3D commerce, browser games, Roblox tools, AI agents, voice AI, CRM automation, mobile apps and app rescues.";
const pageUrl = absoluteSiteUrl("/lab");
const image = absoluteSiteUrl("/media/lab/product-configurator.webp");

export const Route = createFileRoute("/lab/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: LabRoute,
});

function LabRoute() {
  return (
    <>
      <Navbar />
      <main>
        <LabIndex />
        <KineticCta />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
