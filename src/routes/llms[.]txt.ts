import { createFileRoute } from "@tanstack/react-router";
import { llmsTxt } from "@/lib/ai-content";

/**
 * A short Markdown map of the site for AI assistants and agents (format: llmstxt.org). It is
 * generated from the same data as the pages, so it stays in step with them.
 */
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(llmsTxt(), {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});
