import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/qc-advanced")({
  head: () => publishedProjectHead("qc-advanced"),
  component: () => <PublishedProjectCaseStudy slug="qc-advanced" />,
});
