import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/funded-base")({
  head: () => publishedProjectHead("funded-base"),
  component: () => <PublishedProjectCaseStudy slug="funded-base" />,
});
