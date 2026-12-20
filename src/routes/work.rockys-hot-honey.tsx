import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/rockys-hot-honey")({
  head: () => publishedProjectHead("rockys-hot-honey"),
  component: () => <PublishedProjectCaseStudy slug="rockys-hot-honey" />,
});
