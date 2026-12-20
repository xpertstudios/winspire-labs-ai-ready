import { createClient } from "@supabase/supabase-js";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { site } from "@/config/site";

const projectTypes = [
  "Website",
  "Mobile App",
  "SaaS",
  "AI Agent",
  "Automation",
  "Ecommerce",
  "Fix Existing Project",
  "Other",
] as const;

const budgets = ["Under $500", "$500–$1,000", "$1,000–$3,000", "$3,000–$5,000", "$5,000+"] as const;
const timelines = ["ASAP", "2–4 weeks", "1–3 months", "3+ months", "Flexible"] as const;

const MAX_REQUEST_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestCounts = new Map<string, { count: number; resetAt: number }>();

const projectRequestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(150).nullable().optional(),
  website: z.string().trim().url().max(500).nullable().optional(),
  project_type: z.enum(projectTypes),
  description: z.string().trim().min(20).max(5000),
  budget: z.enum(budgets).nullable().optional(),
  timeline: z.enum(timelines).nullable().optional(),
  contact_url: z.string().max(200).optional(),
});

type ProjectRequest = z.infer<typeof projectRequestSchema>;

function escapeHtml(value: string | null | undefined) {
  return (value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function detailRow(label: string, value: string | null | undefined) {
  return `<tr><td style="padding:8px 16px 8px 0;color:#777;font-size:12px;text-transform:uppercase;letter-spacing:.08em;vertical-align:top">${escapeHtml(label)}</td><td style="padding:8px 0;color:#111;font-size:15px;vertical-align:top">${escapeHtml(value || "Not provided")}</td></tr>`;
}

function projectRequestEmail(data: ProjectRequest) {
  return `<!doctype html>
<html lang="en"><body style="margin:0;background:#f3f1ec;font-family:Arial,sans-serif;color:#111">
  <div style="max-width:680px;margin:0 auto;padding:36px 18px">
    <div style="background:#111;color:#fff;border-radius:18px 18px 0 0;padding:24px 28px">
      <div style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#b78cff">Winspire Labs / Project request</div>
      <h1 style="margin:12px 0 0;font-size:28px;line-height:1.2">New enquiry from ${escapeHtml(data.name)}</h1>
    </div>
    <div style="background:#fff;border:1px solid #ddd;border-top:0;border-radius:0 0 18px 18px;padding:24px 28px">
      <table role="presentation" style="border-collapse:collapse;width:100%">
        ${detailRow("Email", data.email)}
        ${detailRow("Company", data.company)}
        ${detailRow("Website", data.website)}
        ${detailRow("Project type", data.project_type)}
        ${detailRow("Budget", data.budget)}
        ${detailRow("Timeline", data.timeline)}
      </table>
      <div style="margin-top:20px;padding-top:20px;border-top:1px solid #e5e5e5">
        <div style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#777">Project description</div>
        <p style="font-size:16px;line-height:1.65;white-space:pre-wrap">${escapeHtml(data.description)}</p>
      </div>
      <a href="mailto:${escapeHtml(data.email)}" style="display:inline-block;margin-top:12px;padding:13px 20px;border-radius:999px;background:#111;color:#fff;text-decoration:none;font-weight:600">Reply to ${escapeHtml(data.name)}</a>
    </div>
  </div>
</body></html>`;
}

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function getClientAddress(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

function isRateLimited(request: Request) {
  const now = Date.now();
  const key = getClientAddress(request);
  const current = requestCounts.get(key);

  if (!current || current.resetAt <= now) {
    requestCounts.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  current.count += 1;
  if (requestCounts.size > 1_000) {
    for (const [address, entry] of requestCounts) {
      if (entry.resetAt <= now) requestCounts.delete(address);
    }
  }
  return current.count > RATE_LIMIT_MAX_REQUESTS;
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

        const supabaseUrl = process.env["VITE_SUPABASE_URL"];
        const supabaseKey = process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
        const resendApiKey = process.env["RESEND_API_KEY"];
        const notificationEmail = site.email;

        if (!supabaseUrl || !supabaseKey) {
          console.error("Project request handler is missing Supabase configuration");
          return jsonResponse({ ok: false, error: "Submission service unavailable" }, 500);
        }

        const id = crypto.randomUUID();
        const createdAt = new Date().toISOString();
        const supabase = createClient(supabaseUrl, supabaseKey, {
          auth: { persistSession: false, autoRefreshToken: false },
        });

        const { error: databaseError } = await supabase.from("project_requests").insert({
          id,
          created_at: createdAt,
          name: data.name,
          email: data.email,
          company: data.company || null,
          website: data.website || null,
          project_type: data.project_type,
          description: data.description,
          budget: data.budget || null,
          timeline: data.timeline || null,
        });

        if (databaseError) {
          console.error("Project request database insert failed", {
            code: databaseError.code,
            message: databaseError.message,
          });
          return jsonResponse({ ok: false, error: "Could not save your request" }, 500);
        }

        if (!resendApiKey) {
          console.warn("Project request saved without notification: email is not configured", {
            requestId: id,
          });
          return jsonResponse({ ok: true, notification_sent: false }, 202);
        }

        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
            "Idempotency-Key": `project-request-${id}`,
          },
          body: JSON.stringify({
            from:
              process.env["PROJECT_REQUEST_FROM_EMAIL"] || "Winspire Labs <onboarding@resend.dev>",
            to: [notificationEmail],
            reply_to: data.email,
            subject: `New project request from ${data.name}`,
            html: projectRequestEmail(data),
          }),
        });

        if (!emailResponse.ok) {
          console.error("Project request notification failed", {
            status: emailResponse.status,
            response: await emailResponse.text(),
            requestId: id,
          });
          return jsonResponse({ ok: true, notification_sent: false }, 202);
        }

        return jsonResponse({ ok: true, notification_sent: true }, 201);
      },
    },
  },
});
