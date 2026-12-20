import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/inspire24")({
  head: () => publishedProjectHead("inspire24"),
  component: () => <PublishedProjectCaseStudy slug="inspire24" />,
});
