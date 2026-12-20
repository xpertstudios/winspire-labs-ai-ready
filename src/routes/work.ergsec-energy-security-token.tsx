import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/ergsec-energy-security-token")({
  head: () => publishedProjectHead("ergsec-energy-security-token"),
  component: () => <PublishedProjectCaseStudy slug="ergsec-energy-security-token" />,
});
