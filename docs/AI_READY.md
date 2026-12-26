# AI-ready Winspire Labs

This repo is a copy of the Winspire Labs website (from `xpertstudios/winspire-labs`) with a layer
added for AI assistants and AI agents. Humans see the same site. Machines get a version they can
read and act on.

## What was added

This repo follows the main site (`xpertstudios/winspire-labs`); the last sync is noted in the git
log. The main site already has `/llms.txt`, FAQ markup on service pages and its GitHub profile as
`sameAs`. This repo adds the pieces below on top.

| Address                  | What it is                                                                                                              | File                                   |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `/mcp`                   | MCP server (Streamable HTTP, no sign-in) that AI agents connect to                                                      | `src/routes/mcp.ts`                    |
| `/llms-full.txt`         | Full text for language models: every service with deliverables and FAQs, every case study, Lab sample, guide and review | `src/routes/llms-full[.]txt.ts`        |
| `/llms.txt`              | The main site's file, plus a "For AI agents" section pointing to `/mcp` and `/llms-full.txt`                            | `src/routes/llms[.]txt.ts`             |
| Homepage structured data | Organization now has a logo, slogan and the list of services; `sameAs` takes any profiles you add                       | `src/lib/seo.ts`, `src/config/site.ts` |
| `robots.txt`             | Names the AI search crawlers (ChatGPT, Perplexity, Claude) as allowed and points agents to `/llms.txt`                  | `public/robots.txt`                    |
| Footer link              | "For AI agents" links to `/llms.txt`, so crawlers find it                                                               | `src/components/site/Footer.tsx`       |
| Preview guard            | Any `*.workers.dev` copy answers with `X-Robots-Tag: noindex`, so a test deploy can't compete with the domain           | `src/server.ts`                        |

`/llms-full.txt` and the MCP tools are generated from the same data files as the pages
(`src/data/*`), in `src/lib/ai-content.ts`. Edit a service, case study or guide once and the human
page and the machine versions update together.

## The MCP tools

| Tool                                       | Does                                                                     |
| ------------------------------------------ | ------------------------------------------------------------------------ |
| `get_studio_info`                          | Who the studio is, contact details, how to hire, form options            |
| `list_services`, `get_service`             | Services, with deliverables, outcomes, stack, FAQs, related work         |
| `list_case_studies`, `get_case_study`      | Client work (filter by category) and full case-study text                |
| `list_guides`, `get_guide`                 | The Insights guides, in full with their FAQs                             |
| `list_lab_samples`, `list_studio_products` | Playable samples and the studio's own products                           |
| `get_reviews`                              | Verified client reviews and the average rating                           |
| `submit_project_request`                   | Sends a real enquiry for the user. Refuses unless `user_confirmed: true` |

`submit_project_request` goes through the same code as the website's project form
(`src/lib/project-request.ts`): same validation, same Supabase table, same email, same rate limit
(5 per address per 10 minutes, shared with the form). Agent requests are marked
"[Sent by an AI agent on the client's behalf]" in the saved description, and the email subject
says "via AI agent".

### Try it

Add it to an MCP client as a remote server, URL `https://winspirelabs.com/mcp` (after deploying).
For example, in Claude: Settings → Connectors → Add custom connector. Or from a terminal:

```bash
curl -s https://winspirelabs.com/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Preview

Every push to `main` builds this repo with GitHub Actions and deploys it as its own Cloudflare
Worker, `winspire-labs-ai-ready`, at https://winspire-labs-ai-ready.winspirelabs.workers.dev
(`.github/workflows/deploy-preview.yml`). The live site is never touched, and the preview tells
search engines not to index it. The workflow needs the repository secret `CLOUDFLARE_API_TOKEN`
(Cloudflare's "Edit Cloudflare Workers" token template).

On the preview, the agent server is at
https://winspire-labs-ai-ready.winspirelabs.workers.dev/mcp. Project requests only send there once
`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` and `RESEND_API_KEY` are added to that Worker
in the Cloudflare dashboard (Settings, then Variables and Secrets).

## To do (owner)

1. **Add your other profiles** to `profiles` in `src/config/site.ts`: Fiverr, LinkedIn, Upwork,
   Clutch, X (GitHub is already there). They become `sameAs`, which tells search engines and AI
   that they are the same business as this site.
2. **Add "starting from" prices** to the services. AI assistants answer "how much does X cost"
   questions, and the site currently has no prices.
3. **Bing Webmaster Tools**: submit `https://winspirelabs.com/sitemap.xml` (and run
   `bun run indexnow` after changes go live). ChatGPT search relies on Bing's index. Google Search
   Console is already set up.
4. **Cloudflare**: in the dashboard, check that "Block AI bots" / AI Crawl Control is not blocking
   OAI-SearchBot, PerplexityBot or Claude-SearchBot.
5. **Profiles and reviews elsewhere**: Google Business Profile (as a service-area business), Clutch,
   and more Fiverr/Upwork reviews. AI recommendations lean heavily on listings and reviews.
6. **Check monthly**: ask ChatGPT, Perplexity, Gemini and Claude questions a client would ask
   ("who can fix my Lovable app", "AI receptionist developer") and note whether Winspire Labs
   appears.

## Going live

This repo is **not** connected to Lovable or to the live site. To publish these changes, they have
to be brought into `xpertstudios/winspire-labs` (for example as a pull request) and published from
Lovable as usual.
