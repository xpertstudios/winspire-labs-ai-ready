import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/pandgroup-website-redesign")({
  head: () => publishedProjectHead("pandgroup-website-redesign"),
  component: () => <PublishedProjectCaseStudy slug="pandgroup-website-redesign" />,
});
