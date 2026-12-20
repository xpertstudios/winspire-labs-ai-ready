import { createFileRoute } from "@tanstack/react-router";
import { llmsFullTxt } from "@/lib/ai-content";

/** The site's full text for AI assistants: every service, case study, sample and review. */
export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(llmsFullTxt(), {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});
