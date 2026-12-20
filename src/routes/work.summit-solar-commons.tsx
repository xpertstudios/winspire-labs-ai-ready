import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/summit-solar-commons")({
  head: () => publishedProjectHead("summit-solar-commons"),
  component: () => <PublishedProjectCaseStudy slug="summit-solar-commons" />,
});
