> **AI-ready copy of the Winspire Labs website.** Adds `llms.txt`, an MCP server for AI agents and richer structured data. See [docs/AI_READY.md](docs/AI_READY.md).

# Winspire Labs Showcase

Build a premium responsive portfolio website for Winspire Labs, a modern AI and software development studio.

Do not over-engineer the first version. Create a clean reusable structure that can be refined later without rebuilding the entire site.

BRAND POSITIONING

Winspire Labs helps startups and businesses:

Build. Fix. Automate.

We specialize in turning ideas, AI-generated prototypes, broken applications and manual business processes into working digital products.

Main capabilities:

Vibe coding development and app rescue

AI agents and business automation

Voice AI agents

Web and SaaS development

Mobile apps

CRM automation

Ecommerce integrations

Game mods and server setups

Debugging and production fixes

Relevant tools include Lovable, Base44, Replit, Bolt, v0, Claude Code, Supabase, Firebase, Vercel, React, Next.js, React Native, Flutter, n8n, Make, Zapier, OpenAI, Claude, Vapi, Retell, Twilio, Zoho, HubSpot, GoHighLevel and Shopify.

DESIGN

Create a minimalist modern technology-studio aesthetic.

Use:

Light-first UI

Warm white/light-gray background

Near-black typography

Electric blue primary accent

Subtle cyan/indigo secondary accents

Occasional dark sections

Geist, Inter or similar modern font

Large clear typography

Generous whitespace

Thin borders

Soft shadows

12–20px radius

Simple line icons

Subtle animations only

Avoid:

Generic agency templates

Excessive purple gradients

Cyberpunk styling

Stock AI robot images

Heavy glassmorphism

Constant animation

Clutter

SITE STRUCTURE

Create these homepage sections:

NAVBAR

Logo:
WINSPIRE LABS

Links:
Services
Work
Process
About
Contact

CTA:
Start a Project

HERO

Eyebrow:
AI • SOFTWARE • AUTOMATION

Headline:
Ideas into intelligent digital products.

Copy:
Winspire Labs designs, builds, fixes and automates websites, apps, AI agents and digital systems — from rapid MVPs to production-ready products.

Buttons:
Start a Project
Explore Our Work

Add a subtle visual showing:

IDEA → DESIGN → BUILD → AUTOMATE → DEPLOY

SERVICES

Headline:
One studio. Multiple capabilities.

Use a clean Bento grid for:

Vibe Coding
AI Agents
Voice AI
Web & SaaS
Mobile Apps
CRM Automation
Ecommerce
Game & Servers
Fix & Rescue

Each card needs only:
title
short description
simple icon
optional technology tags

VIBE CODING FEATURE

Headline:
Vibe coded. Engineer finished.

Copy:
AI can get you to version one fast. We help take it the rest of the way.

Visual flow:

Prompt → Prototype → Engineering → Production

Mention:
database
authentication
APIs
payments
testing
performance
deployment

CTA:
Make My App Production Ready

AI AUTOMATION

Show a simple workflow:

Customer → AI Agent → CRM → Calendar → Database → Team

Highlight:
AI assistants
voice agents
lead qualification
booking
support
workflow automation

WORK

Create reusable project cards with placeholders for future real case studies.

Use example categories only:

AI Receptionist
SaaS App Rescue
Mobile Subscription App
CRM Automation
Shopify Integration
Game Server System

Do not invent client names, testimonials or fake metrics.

PROBLEM/SOLUTION

Two large panels:

BUILD SOMETHING NEW

Strategy
UI/UX
Development
Automation
Launch

CTA:
Build My Idea

FIX SOMETHING EXISTING

Debugging
AI-generated apps
Supabase
APIs
Authentication
Deployment
Performance

CTA:
Fix My Project

PROCESS

Use:

01 Discover
02 Plan
03 Design
04 Build
05 Test
06 Deploy
07 Improve

Keep descriptions short.

TECH STACK

Group instead of creating a huge logo wall.

BUILD:
React, Next.js, React Native, Flutter

AI:
OpenAI, Claude, Vapi, Retell

DATA:
Supabase, PostgreSQL, Firebase

AUTOMATE:
n8n, Make, Zapier

BUSINESS:
Zoho, HubSpot, GoHighLevel, Shopify

SHIP:
Vercel, Docker, AWS

AI BUILDERS:
Lovable, Base44, Replit, Bolt, v0, Claude Code

ABOUT

Keep this short.

Position Winspire Labs as a multidisciplinary studio combining AI-assisted development, software engineering and business automation.

FINAL CTA

Use a premium dark section.

Headline:

Have an idea? Let's make it work.

Copy:

Tell us what you're building, what isn't working, or what you want to automate.

CTA:
Start a Project

CONTACT

Create a clean project inquiry form:

Name
Email
Project type
Project description
Budget range
Timeline

Project type options:

Build something new
Fix existing project
AI Automation
Voice Agent
Mobile App
Website/SaaS
Game/Server
Not sure

DEVELOPMENT REQUIREMENTS

Use reusable components.

Make the site fully responsive.

Prioritize:

clean component architecture

mobile responsiveness

accessibility

SEO

performance

semantic HTML

responsive typography

no horizontal overflow

subtle hover states

smooth but lightweight animations

Do not spend unnecessary implementation effort on complex effects.

Build the strongest polished first version possible while keeping the code easy to modify in later prompts.

Do not redesign or rewrite sections unnecessarily once they already work.

## Live site

- **Official website**: https://www.winspirelabs.workers.dev/
- **Lovable preview**: https://xperteamz.lovable.app

## Development

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c09ab78c-4b16-45e2-9adb-c07c04a5bdfb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

### Local development

Prefer working locally? Install [Bun](https://bun.sh/) to use the committed lockfile and the
repository's dependency safeguards.

```sh
git clone <this-repository-url>
cd <repository-name>
bun install --frozen-lockfile
cp .env.example .env.local
bun run dev
```

Run the complete local verification suite with `bun run check`.
