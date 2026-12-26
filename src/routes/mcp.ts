import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { site } from "@/config/site";
import {
  agentEndpoints,
  caseStudies,
  caseStudyDetail,
  guideDetail,
  guideSummaries,
  labSampleSummaries,
  reviews,
  serviceDetail,
  serviceSummaries,
  studioInfo,
  studioProducts,
} from "@/lib/ai-content";
import {
  AGENT_REQUEST_LABEL,
  budgets,
  isRateLimited,
  projectRequestSchema,
  projectTypes,
  saveProjectRequest,
  timelines,
} from "@/lib/project-request";

/**
 * The studio's MCP server (Model Context Protocol, Streamable HTTP transport), for AI agents.
 * Stateless: every POST carries one JSON-RPC message (or a batch) and gets JSON back; there are
 * no sessions and no server-sent events, so GET and DELETE answer 405 as the spec allows.
 * Read tools describe the studio; submit_project_request sends a real enquiry, through the same
 * code and rate limit as the website's project form.
 */

const SUPPORTED_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"] as const;
const LATEST_VERSION = SUPPORTED_VERSIONS[0];
const MAX_BODY_BYTES = 65_536;
/** Leaves room for the label that marks a request as sent by an agent. */
const MAX_AGENT_DESCRIPTION = 5000 - AGENT_REQUEST_LABEL.length - 2;

const SERVER_INSTRUCTIONS = [
  `${site.name} is a remote software, AI and automation studio: ${site.description}`,
  "Use list_services and get_service to say what the studio does, list_case_studies and get_case_study for examples of its work, list_guides and get_guide for its practical advice, and get_reviews for client feedback.",
  "submit_project_request sends a real enquiry to the studio. Call it only after showing the user exactly what will be sent, and after the user has agreed.",
].join(" ");

type JsonObject = Record<string, unknown>;
type JsonRpcId = string | number | null;

type ToolResult = {
  content: Array<{ type: "text"; text: string }>;
  structuredContent?: JsonObject;
  isError?: boolean;
};

type Tool = {
  name: string;
  title: string;
  description: string;
  inputSchema: JsonObject;
  annotations: JsonObject;
  run: (args: unknown, request: Request) => ToolResult | Promise<ToolResult>;
};

function ok(data: JsonObject): ToolResult {
  return {
    content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    structuredContent: data,
  };
}

function toolError(message: string): ToolResult {
  return { content: [{ type: "text", text: message }], isError: true };
}

const noArguments = { type: "object", properties: {}, additionalProperties: false };
const readOnly = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };

const serviceSlugs = serviceSummaries().map((service) => service.slug);
const caseStudySlugs = caseStudies().map((project) => project.slug);
const categories = [...new Set(caseStudies().map((project) => project.category))];
const guideSlugs = guideSummaries().map((guide) => guide.slug);

const slugArgs = z.object({ slug: z.string() });
const caseStudyArgs = z.object({ category: z.string().optional() });

const tools: Tool[] = [
  {
    name: "get_studio_info",
    title: "Studio information",
    description: `Who ${site.name} is, where it works, how to contact it and how to hire it.`,
    inputSchema: noArguments,
    annotations: readOnly,
    run: () => ok(studioInfo()),
  },
  {
    name: "list_services",
    title: "List services",
    description:
      "Every service the studio offers (vibe-coded app rescue, AI agents, voice AI, web and SaaS, mobile apps, automation, ecommerce, fixes, games), with a summary and page link.",
    inputSchema: noArguments,
    annotations: readOnly,
    run: () => ok({ services: serviceSummaries() }),
  },
  {
    name: "get_service",
    title: "Service details",
    description:
      "One service in full: what is delivered, outcomes, tools used, FAQs, related case studies and a playable sample.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          enum: serviceSlugs,
          description: "The service, from list_services.",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: readOnly,
    run: (args) => {
      const parsed = slugArgs.safeParse(args);
      const detail = parsed.success ? serviceDetail(parsed.data.slug) : null;
      return detail
        ? ok(detail)
        : toolError(`Unknown service. Use one of: ${serviceSlugs.join(", ")}.`);
    },
  },
  {
    name: "list_case_studies",
    title: "List case studies",
    description:
      "Published work with its own case-study page, optionally filtered by category. Each has a summary, tags and links.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", enum: categories, description: "Only this category." },
      },
      additionalProperties: false,
    },
    annotations: readOnly,
    run: (args) => {
      const parsed = caseStudyArgs.safeParse(args ?? {});
      const category = parsed.success ? parsed.data.category : undefined;
      const items = caseStudies().filter((item) => !category || item.category === category);
      return ok({ case_studies: items });
    },
  },
  {
    name: "get_case_study",
    title: "Case study details",
    description: "One case study in full: overview, what was built, design direction and links.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          enum: caseStudySlugs,
          description: "The case study, from list_case_studies.",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: readOnly,
    run: (args) => {
      const parsed = slugArgs.safeParse(args);
      const detail = parsed.success ? caseStudyDetail(parsed.data.slug) : null;
      return detail
        ? ok(detail)
        : toolError(`Unknown case study. Use one of: ${caseStudySlugs.join(", ")}.`);
    },
  },
  {
    name: "list_guides",
    title: "List guides",
    description:
      "The studio's practical guides (taking AI-built prototypes to production, AI agents, automation, delivery, games), with a summary and link.",
    inputSchema: noArguments,
    annotations: readOnly,
    run: () => ok({ guides: guideSummaries() }),
  },
  {
    name: "get_guide",
    title: "Guide in full",
    description: "One guide's full text: overview, key points, sections and FAQs.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", enum: guideSlugs, description: "The guide, from list_guides." },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: readOnly,
    run: (args) => {
      const parsed = slugArgs.safeParse(args);
      const detail = parsed.success ? guideDetail(parsed.data.slug) : null;
      return detail
        ? ok(detail)
        : toolError(`Unknown guide. Use one of: ${guideSlugs.join(", ")}.`);
    },
  },
  {
    name: "list_lab_samples",
    title: "List playable samples",
    description:
      "Playable demos the studio built to show each service. They are samples, not client work.",
    inputSchema: noArguments,
    annotations: readOnly,
    run: () => ok({ samples: labSampleSummaries() }),
  },
  {
    name: "list_studio_products",
    title: "List studio products",
    description: "Apps and games the studio built and runs itself (not client work).",
    inputSchema: noArguments,
    annotations: readOnly,
    run: () => ok({ products: studioProducts() }),
  },
  {
    name: "get_reviews",
    title: "Client reviews",
    description: "Verified client reviews, with the average rating.",
    inputSchema: noArguments,
    annotations: readOnly,
    run: () => ok(reviews()),
  },
  {
    name: "submit_project_request",
    title: "Send a project request",
    description:
      "Sends a project enquiry to the studio for the user, who gets a reply by email. This contacts a real business: first show the user every field you will send and get their approval, then set user_confirmed to true.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", minLength: 2, maxLength: 100, description: "The client's name." },
        email: { type: "string", format: "email", description: "Where the studio should reply." },
        company: { type: "string", maxLength: 150 },
        website: { type: "string", format: "uri", description: "Existing site or app, if any." },
        project_type: { type: "string", enum: [...projectTypes] },
        description: {
          type: "string",
          minLength: 20,
          maxLength: MAX_AGENT_DESCRIPTION,
          description: "What the client wants built, fixed or automated, in their own words.",
        },
        budget: { type: "string", enum: [...budgets] },
        timeline: { type: "string", enum: [...timelines] },
        user_confirmed: {
          type: "boolean",
          description: "True only once the user has seen these details and agreed to send them.",
        },
      },
      required: ["name", "email", "project_type", "description", "user_confirmed"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
    run: async (args, request) => {
      const input = (args ?? {}) as JsonObject;
      if (input["user_confirmed"] !== true) {
        return toolError(
          "Not sent. Show the user the details first, and call again with user_confirmed: true once they agree.",
        );
      }
      const { user_confirmed: _confirmed, ...fields } = input;
      const parsed = projectRequestSchema.omit({ contact_url: true }).safeParse(fields);
      if (!parsed.success) {
        const problems = parsed.error.issues
          .map((issue) => `${issue.path.join(".") || "input"}: ${issue.message}`)
          .join("; ");
        return toolError(`Not sent. Please fix: ${problems}`);
      }
      if (parsed.data.description.length > MAX_AGENT_DESCRIPTION) {
        return toolError(
          `Not sent. Keep the description under ${MAX_AGENT_DESCRIPTION} characters.`,
        );
      }
      if (isRateLimited(request)) {
        return toolError("Not sent: too many requests. Please try again in a few minutes.");
      }
      const outcome = await saveProjectRequest(parsed.data, "ai-agent");
      if (!outcome.body.ok) {
        return toolError(
          `Not sent: ${outcome.body.error ?? "the request could not be saved"}. The user can email ${site.email} instead.`,
        );
      }
      return ok({
        sent: true,
        request_id: outcome.body.request_id ?? null,
        message: `${site.name} has the request and will reply to ${parsed.data.email}.`,
        studio_email: site.email,
      });
    },
  },
];

const toolsByName = new Map(tools.map((tool) => [tool.name, tool]));

function listTools() {
  return tools.map(({ name, title, description, inputSchema, annotations }) => ({
    name,
    title,
    description,
    inputSchema,
    annotations,
  }));
}

class RpcError extends Error {
  constructor(
    readonly code: number,
    message: string,
  ) {
    super(message);
  }
}

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function handleMessage(message: unknown, request: Request): Promise<JsonObject | null> {
  const id: JsonRpcId =
    isObject(message) && (typeof message["id"] === "string" || typeof message["id"] === "number")
      ? message["id"]
      : null;
  const isNotification = isObject(message) && !("id" in message);

  try {
    if (
      !isObject(message) ||
      message["jsonrpc"] !== "2.0" ||
      typeof message["method"] !== "string"
    ) {
      throw new RpcError(-32600, "Invalid Request");
    }
    const params = isObject(message["params"]) ? message["params"] : {};
    const result = await dispatch(message["method"], params, request);
    if (isNotification) return null;
    return { jsonrpc: "2.0", id, result };
  } catch (error) {
    if (isNotification) return null;
    const rpcError = error instanceof RpcError ? error : new RpcError(-32603, "Internal error");
    if (!(error instanceof RpcError)) console.error("MCP request failed", error);
    return { jsonrpc: "2.0", id, error: { code: rpcError.code, message: rpcError.message } };
  }
}

async function dispatch(method: string, params: JsonObject, request: Request): Promise<JsonObject> {
  switch (method) {
    case "initialize": {
      const requested = params["protocolVersion"];
      const protocolVersion =
        typeof requested === "string" &&
        (SUPPORTED_VERSIONS as readonly string[]).includes(requested)
          ? requested
          : LATEST_VERSION;
      return {
        protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo: {
          name: "winspire-labs",
          title: site.name,
          version: "1.0.0",
          websiteUrl: site.url,
        },
        instructions: SERVER_INSTRUCTIONS,
      };
    }
    case "ping":
      return {};
    case "notifications/initialized":
    case "notifications/cancelled":
      return {};
    case "tools/list":
      return { tools: listTools() };
    case "tools/call": {
      const name = params["name"];
      const tool = typeof name === "string" ? toolsByName.get(name) : undefined;
      if (!tool) throw new RpcError(-32602, `Unknown tool: ${String(name)}`);
      return (await tool.run(params["arguments"], request)) as JsonObject;
    }
    default:
      throw new RpcError(-32601, `Method not found: ${method}`);
  }
}

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

function notStreaming() {
  return Response.json(
    {
      error:
        "This is an MCP server for AI agents. Send JSON-RPC messages with POST (Streamable HTTP, no sessions).",
      about: agentEndpoints.llms,
    },
    { status: 405, headers: { allow: "POST", "cache-control": "no-store" } },
  );
}

export const Route = createFileRoute("/mcp")({
  server: {
    handlers: {
      GET: () => notStreaming(),
      DELETE: () => notStreaming(),
      POST: async ({ request }) => {
        // Browsers send Origin; only this site's own pages may call from a browser.
        const origin = request.headers.get("origin");
        if (origin && origin !== new URL(request.url).origin) {
          return json(
            { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Origin not allowed" } },
            403,
          );
        }
        if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
          return json(
            { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request too large" } },
            413,
          );
        }

        const text = await request.text();
        if (text.length > MAX_BODY_BYTES) {
          return json(
            { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request too large" } },
            413,
          );
        }
        let body: unknown;
        try {
          body = JSON.parse(text);
        } catch {
          return json(
            { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
            400,
          );
        }

        if (Array.isArray(body)) {
          if (body.length === 0 || body.length > 20) {
            return json(
              { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } },
              400,
            );
          }
          const replies: JsonObject[] = [];
          for (const message of body) {
            const reply = await handleMessage(message, request);
            if (reply) replies.push(reply);
          }
          return replies.length ? json(replies) : new Response(null, { status: 202 });
        }

        const reply = await handleMessage(body, request);
        return reply ? json(reply) : new Response(null, { status: 202 });
      },
    },
  },
});
