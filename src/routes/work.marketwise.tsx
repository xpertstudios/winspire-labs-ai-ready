import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/marketwise")({
  head: () => publishedProjectHead("marketwise"),
  component: () => <PublishedProjectCaseStudy slug="marketwise" />,
});
