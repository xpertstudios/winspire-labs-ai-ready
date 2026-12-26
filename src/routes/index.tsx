import { BriefBuilder } from "@/components/home/BriefBuilder";
import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import { Testimonials } from "@/components/site/Testimonials";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { ModeHero } from "@/components/home/ModeHero";
import { VelocityMarquee } from "@/components/home/VelocityMarquee";
import { ScrollStatement } from "@/components/home/ScrollStatement";
import { CapabilityIndex } from "@/components/home/CapabilityIndex";
import { RescueLab } from "@/components/home/RescueLab";
import { AutomationPlayground } from "@/components/home/AutomationPlayground";
import { WorkReel } from "@/components/home/WorkReel";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { StackPlayground } from "@/components/home/StackPlayground";
import { KineticCta } from "@/components/home/KineticCta";
import { ChapterRail } from "@/components/home/ChapterRail";
import { LabWall } from "@/components/home/LabWall";
import { absoluteSiteUrl, site, socialPreviewUrl, websiteStructuredData } from "@/config/site";
import { organizationWithServicesStructuredData } from "@/lib/seo";
import { FieldNotes } from "@/components/home/FieldNotes";

const title = site.title;
const description = site.description;
const pageUrl = absoluteSiteUrl("/");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.name },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: socialPreviewUrl },
      {
        property: "og:image:alt",
        content: "Winspire Labs software development and digital innovation studio",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialPreviewUrl },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([
          websiteStructuredData,
          organizationWithServicesStructuredData(),
        ]).replace(/</g, "\\u003c"),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <ModeHero />
        <VelocityMarquee />
        <ScrollStatement />
        <LabWall />
        <CapabilityIndex />
        <RescueLab />
        <AutomationPlayground />
        <WorkReel />
        <ProcessTimeline />
        <Testimonials />
        <FieldNotes />
        <StackPlayground />
        <About />
        <KineticCta />
        <BriefBuilder />
        <Contact />
      </main>
      <Footer />
      <ChapterRail />
      <ScrollMotion />
      <Toaster />
    </>
  );
}
