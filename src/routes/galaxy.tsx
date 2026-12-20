import { createFileRoute } from "@tanstack/react-router";
import { GalaxySite } from "@/components/galaxy/GalaxySite";
import { absoluteSiteUrl } from "@/config/site";
import {
  breadcrumbStructuredData,
  creativeWorkStructuredData,
  structuredDataScript,
} from "@/lib/seo";

const title = "Project Galaxy: a 3D portfolio | Winspire Labs";
const description =
  "A scroll-through three.js website where every planet is a real Winspire Labs project. Fly from orbit to orbit and open each piece of work.";
const path = "/galaxy";
const image = "/media/lab/project-galaxy.webp";

export const Route = createFileRoute("/galaxy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteSiteUrl(path) },
      { property: "og:image", content: absoluteSiteUrl(image) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: absoluteSiteUrl(image) },
    ],
    links: [{ rel: "canonical", href: absoluteSiteUrl(path) }],
    scripts: [
      structuredDataScript(
        creativeWorkStructuredData({
          name: "Project Galaxy",
          description,
          path,
          image,
          keywords: ["Three.js", "WebGL", "3D website"],
          genre: "Games & 3D",
        }),
        breadcrumbStructuredData([
          ["Home", "/"],
          ["Lab", "/lab"],
          ["Project Galaxy", path],
        ]),
      ),
    ],
  }),
  component: GalaxySite,
});
