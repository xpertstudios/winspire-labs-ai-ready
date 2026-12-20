import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/2dot4-diamonds")({
  head: () => publishedProjectHead("2dot4-diamonds"),
  component: () => <PublishedProjectCaseStudy slug="2dot4-diamonds" />,
});
