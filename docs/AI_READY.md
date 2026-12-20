# AI-ready Winspire Labs

This repo is a copy of the Winspire Labs website (from `xpertstudios/winspire-labs`) with a layer
added for AI assistants and AI agents. Humans see the same site. Machines get a version they can
read and act on.

## What was added

| Address                      | What it is                                                                                                       | File                                   |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `/llms.txt`                  | Short Markdown map of the studio: services, case studies, contact, how agents can hire you                       | `src/routes/llms[.]txt.ts`             |
| `/llms-full.txt`             | Full text for language models: every service with deliverables and FAQs, every case study, Lab sample and review | `src/routes/llms-full[.]txt.ts`        |
| `/mcp`                       | MCP server (Streamable HTTP, no sign-in) that AI agents connect to                                               | `src/routes/mcp.ts`                    |
| Homepage structured data     | Organization now has a logo, slogan, the list of services, and `sameAs` profile links once you add them          | `src/lib/seo.ts`, `src/config/site.ts` |
| Service page structured data | Each service page now marks up its FAQs (`FAQPage`)                                                              | `src/routes/services_.$slug.tsx`       |
| `robots.txt`                 | Names the AI search crawlers (ChatGPT, Perplexity, Claude) as allowed and points agents to `/llms.txt`           | `public/robots.txt`                    |
| Footer link                  | "For AI agents" links to `/llms.txt`, so crawlers find it                                                        | `src/components/site/Footer.tsx`       |

All of it is generated from the same data files as the pages (`src/data/*`), in
`src/lib/ai-content.ts`. Edit a service or case study once and the human page, `llms.txt`,
`llms-full.txt` and the MCP tools all update together.

## The MCP tools

| Tool                                       | Does                                                                     |
| ------------------------------------------ | ------------------------------------------------------------------------ |
| `get_studio_info`                          | Who the studio is, contact details, how to hire, form options            |
| `list_services`, `get_service`             | Services, with deliverables, outcomes, stack, FAQs, related work         |
| `list_case_studies`, `get_case_study`      | Client work (filter by category) and full case-study text                |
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

## To do (owner)

1. **Add your profiles** to `profiles` in `src/config/site.ts`: Fiverr, LinkedIn, GitHub, Upwork,
   Clutch, X. They become `sameAs`, which tells search engines and AI that they are the same
   business as this site.
2. **Add "starting from" prices** to the services. AI assistants answer "how much does X cost"
   questions, and the site currently has no prices.
3. **Bing Webmaster Tools**: submit `https://winspirelabs.com/sitemap.xml`. ChatGPT search relies
   on Bing's index. Google Search Console is already set up.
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
