import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/5iv-fitness")({
  head: () => publishedProjectHead("5iv-fitness"),
  component: () => <PublishedProjectCaseStudy slug="5iv-fitness" />,
});
