import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/kiss-agency")({
  head: () => publishedProjectHead("kiss-agency"),
  component: () => <PublishedProjectCaseStudy slug="kiss-agency" />,
});
