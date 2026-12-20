import { createFileRoute } from "@tanstack/react-router";
import { PublishedProjectCaseStudy } from "@/components/site/PublishedProjectCaseStudy";
import { publishedProjectHead } from "@/data/published-projects";

export const Route = createFileRoute("/work/xrp-aggregator")({
  head: () => publishedProjectHead("xrp-aggregator"),
  component: () => <PublishedProjectCaseStudy slug="xrp-aggregator" />,
});
