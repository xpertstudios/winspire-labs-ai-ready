import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { site } from "@/config/site";

/**
 * A project request: saved to Supabase and emailed to the studio. Shared by the website form
 * (/api/project-request) and the AI-agent endpoint (/mcp), so both follow the same rules.
 */

export const projectTypes = [
  "Website",
  "Mobile App",
  "SaaS",
  "AI Agent",
  "Automation",
  "Ecommerce",
  "Fix Existing Project",
  "Other",
] as const;

export const budgets = [
  "Under $500",
  "$500–$1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000+",
] as const;
export const timelines = ["ASAP", "2–4 weeks", "1–3 months", "3+ months", "Flexible"] as const;

export const MAX_REQUEST_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestCounts = new Map<string, { count: number; resetAt: number }>();

export const projectRequestSchema = z.object({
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

export type ProjectRequest = z.infer<typeof projectRequestSchema>;

/** Where a request came from. Agent requests are labelled so the studio can tell them apart. */
export type ProjectRequestChannel = "website" | "ai-agent";

export const AGENT_REQUEST_LABEL = "[Sent by an AI agent on the client's behalf]";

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

function getClientAddress(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

/** At most 5 requests per address in 10 minutes, counted across the form and the agent endpoint. */
export function isRateLimited(request: Request) {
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

export type SaveOutcome = {
  status: number;
  body: { ok: boolean; error?: string; notification_sent?: boolean; request_id?: string };
};

/** Saves a validated request and emails the studio. The status and body are the HTTP answer. */
export async function saveProjectRequest(
  input: ProjectRequest,
  channel: ProjectRequestChannel = "website",
): Promise<SaveOutcome> {
  const data =
    channel === "ai-agent"
      ? { ...input, description: `${AGENT_REQUEST_LABEL}\n\n${input.description}` }
      : input;

  const supabaseUrl = process.env["VITE_SUPABASE_URL"];
  const supabaseKey = process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  const resendApiKey = process.env["RESEND_API_KEY"];
  const notificationEmail = site.email;

  if (!supabaseUrl || !supabaseKey) {
    console.error("Project request handler is missing Supabase configuration");
    return { status: 500, body: { ok: false, error: "Submission service unavailable" } };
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
    return { status: 500, body: { ok: false, error: "Could not save your request" } };
  }

  // The website form has always answered without the id; only the agent endpoint reports it.
  const reference = channel === "ai-agent" ? { request_id: id } : {};

  if (!resendApiKey) {
    console.warn("Project request saved without notification: email is not configured", {
      requestId: id,
    });
    return { status: 202, body: { ok: true, notification_sent: false, ...reference } };
  }

  const subjectPrefix =
    channel === "ai-agent" ? "New project request (via AI agent)" : "New project request";
  const emailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `project-request-${id}`,
    },
    body: JSON.stringify({
      from: process.env["PROJECT_REQUEST_FROM_EMAIL"] || "Winspire Labs <onboarding@resend.dev>",
      to: [notificationEmail],
      reply_to: data.email,
      subject: `${subjectPrefix} from ${data.name}`,
      html: projectRequestEmail(data),
    }),
  });

  if (!emailResponse.ok) {
    console.error("Project request notification failed", {
      status: emailResponse.status,
      response: await emailResponse.text(),
      requestId: id,
    });
    return { status: 202, body: { ok: true, notification_sent: false, ...reference } };
  }

  return { status: 201, body: { ok: true, notification_sent: true, ...reference } };
}
