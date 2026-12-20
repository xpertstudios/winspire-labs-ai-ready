import { createFileRoute } from "@tanstack/react-router";
import {
  MAX_REQUEST_BYTES,
  isRateLimited,
  projectRequestSchema,
  saveProjectRequest,
} from "@/lib/project-request";

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export const Route = createFileRoute("/api/project-request")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (origin && new URL(origin).origin !== new URL(request.url).origin) {
          return jsonResponse({ ok: false, error: "Invalid request origin" }, 403);
        }

        if (!request.headers.get("content-type")?.includes("application/json")) {
          return jsonResponse({ ok: false, error: "Expected JSON" }, 415);
        }

        const contentLength = Number(request.headers.get("content-length") ?? 0);
        if (contentLength > MAX_REQUEST_BYTES) {
          return jsonResponse({ ok: false, error: "Request is too large" }, 413);
        }

        if (isRateLimited(request)) {
          return jsonResponse(
            { ok: false, error: "Too many requests. Please try again later." },
            429,
          );
        }

        let input: unknown;
        try {
          input = await request.json();
        } catch {
          return jsonResponse({ ok: false, error: "Invalid JSON" }, 400);
        }

        const result = projectRequestSchema.safeParse(input);
        if (!result.success) {
          return jsonResponse({ ok: false, error: "Please check the form fields" }, 400);
        }

        const data = result.data;
        if (data.contact_url) return jsonResponse({ ok: true }, 200);

        const outcome = await saveProjectRequest(data);
        return jsonResponse(outcome.body, outcome.status);
      },
    },
  },
});
