# Skills for building Winspire Labs portfolio samples

A curated list of open-source Claude Code / agent skills (and MCP servers) found on GitHub that can
build portfolio samples for every discipline the studio offers. Researched 17 December 2026 by
searching GitHub and reading the `SKILL.md` files of the most relevant repositories.

Stars and "last updated" change quickly; check each repository before installing.

## How to install

Most repositories support one of these:

```text
/plugin marketplace add OWNER/REPO        # inside Claude Code, then:
/plugin install PLUGIN@MARKETPLACE
```

```bash
npx skills add OWNER/REPO
```

or copy a skill folder into the project's `.claude/skills/` directory.

**Safety first.** Skills can ship scripts and hooks that run on your machine. Read a skill's
`SKILL.md` and any scripts before installing it, prefer official and well-maintained repositories,
and install only what a sample needs. Never install "client", "bypass" or cheat tooling (for
example Minecraft ghost-client skills): it breaks game rules and is a security risk.

## Skills by service

The nine services on the homepage, the skills that build samples for each, and the sample now live
in the site's Lab (`/lab`).

| Service             | Best skills / MCP servers                                                                                                                                                                                                                                                                                                                                                                                               | Lab sample                                         |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| 01 Vibe Coding      | [Wunderlandmedia/launchworthy](https://github.com/Wunderlandmedia/launchworthy) (audits Lovable/Bolt/v0 apps before launch), [whawkinsiv/solo-founder-skills](https://github.com/whawkinsiv/solo-founder-skills), [BehiSecc/VibeSec-Skill](https://github.com/BehiSecc/VibeSec-Skill), [supabase/agent-skills](https://github.com/supabase/agent-skills)                                                                | Prototype → Production                             |
| 02 AI Agents        | `mcp-builder` + `claude-api` ([anthropics/skills](https://github.com/anthropics/skills)), [czlonkowski/n8n-skills](https://github.com/czlonkowski/n8n-skills) (`n8n-agents`), [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps), [firecrawl/skills](https://github.com/firecrawl/skills)                                                                                                | Research Agent                                     |
| 03 Voice AI         | **Official** [VapiAI/skills](https://github.com/VapiAI/skills) + [VapiAI/mcp-server](https://github.com/VapiAI/mcp-server), [TargetDial/retell-ai-skill](https://github.com/TargetDial/retell-ai-skill), [mahimailabs/voice-ai-skills](https://github.com/mahimailabs/voice-ai-skills), [RobStrayer/voice-agent-skills](https://github.com/RobStrayer/voice-agent-skills)                                               | Voice Receptionist                                 |
| 04 Web & SaaS       | `frontend-design` + `web-artifacts-builder` ([anthropics/skills](https://github.com/anthropics/skills)), [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [wasp-lang/open-saas](https://github.com/wasp-lang/open-saas), [DangJin/bi-builder-skills](https://github.com/DangJin/bi-builder-skills)                                                                      | SaaS Analytics Dashboard                           |
| 05 Mobile Apps      | **Official** [expo/skills](https://github.com/expo/skills), [twostraws/SwiftUI-Agent-Skill](https://github.com/twostraws/SwiftUI-Agent-Skill), [evanca/flutter-ai-rules](https://github.com/evanca/flutter-ai-rules), [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill)                                                                                                                         | Habit App                                          |
| 06 CRM & Automation | [czlonkowski/n8n-skills](https://github.com/czlonkowski/n8n-skills) + [n8n-mcp](https://github.com/czlonkowski/n8n-mcp), [TomGranot/hubspot-admin-skills](https://github.com/TomGranot/hubspot-admin-skills), [basicmachines-co/open-ghl-mcp](https://github.com/basicmachines-co/open-ghl-mcp) (GoHighLevel), [zapier/gtm-cheat-codes](https://github.com/zapier/gtm-cheat-codes)                                      | Pipeline Autopilot                                 |
| 07 Ecommerce        | **Official** [Shopify/agent-skills](https://github.com/Shopify/agent-skills), **official** [stripe/ai](https://github.com/stripe/ai), **official** [Automattic/claude-woocommerce-toolkit](https://github.com/Automattic/claude-woocommerce-toolkit), [hookdeck/webhook-skills](https://github.com/hookdeck/webhook-skills)                                                                                             | 3D Product Configurator                            |
| 08 Fix & Rescue     | `webapp-testing` ([anthropics/skills](https://github.com/anthropics/skills)), [obra/superpowers](https://github.com/obra/superpowers) (systematic debugging), [Farenhytee/database-sentinel](https://github.com/Farenhytee/database-sentinel) (Supabase RLS audit), [amElnagdy/guard-skills](https://github.com/amElnagdy/guard-skills)                                                                                 | Performance Rescue                                 |
| 09 Games & Servers  | [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills), [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios), Roblox and Minecraft skills below, [emalorenzo/three-agent-skills](https://github.com/emalorenzo/three-agent-skills), [pavalso/pterodactyl-mcp](https://github.com/pavalso/pterodactyl-mcp) (server panels) | Orbit Patch · Voxel Builder · Roblox Economy Tuner |

## Honest portfolio rule

Label everything built with these skills as a **studio sample / lab project**, never as client
work, and never invent client names, testimonials or metrics.

---

## 1. Foundations (use on every sample)

| Repository                                                                                      | Stars | What it gives you                                                                                                                          |
| ----------------------------------------------------------------------------------------------- | ----: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [anthropics/skills](https://github.com/anthropics/skills)                                       |  209k | Official: `frontend-design`, `web-artifacts-builder`, `algorithmic-art`, `canvas-design`, `webapp-testing`, `mcp-builder`, `skill-creator` |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |     — | Design-system generator, style/colour/type catalogues, UX checklist (used for the homepage)                                                |
| [MengTo/Skills](https://github.com/MengTo/Skills)                                               |   11k | 300+ design and Three.js skills: materials, water, sky, virtual tours, motion                                                              |
| [obra/superpowers](https://github.com/obra/superpowers)                                         |  339k | Planning, TDD and debugging methodology for building samples properly                                                                      |
| [BehiSecc/VibeSec-Skill](https://github.com/BehiSecc/VibeSec-Skill)                             |  1.5k | Secure-by-default code for AI-built apps (pairs with the Vibe Rescue offer)                                                                |

## 2. Games — 2D and 3D

| Repository                                                                                                                                    |      Stars | Best for                                                                                                                                                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ---------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)                                 |        16k | 83 skills. `game-loop` builds a playable game from a one-line idea; `prototype-fast`, `web-game-playtest`, `itch-publish`, `steam-publish`; Phaser, PixiJS, three.js, Godot, Unity, Unreal, Bevy, Love2D, pygame; genre skills (platformer, roguelike, tower defense, card game, RPG, puzzle) |
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios)                                                   |        43k | A full "game studio" template: 49 agents, 78 skills. `/prototype` builds a playable browser game and screenshots it                                                                                                                                                                           |
| [htdt/godogen](https://github.com/htdt/godogen)                                                                                               |       7.7k | Builds games in Godot, Bevy, Babylon.js or three.js, plus `asset-gen` for sprites and images                                                                                                                                                                                                  |
| [Yakoub-ai/phaser4-gamedev](https://github.com/Yakoub-ai/phaser4-gamedev)                                                                     |         33 | Phaser 4 plugin: brainstorm → GDD → code → debug → build                                                                                                                                                                                                                                      |
| [cesartevisual/threejs-skills](https://github.com/cesartevisual/threejs-skills)                                                               |         33 | 26 Three.js skills including `threejs-game`, physics, particles, accessibility                                                                                                                                                                                                                |
| [viettranx/3dviz-pro-max](https://github.com/viettranx/3dviz-pro-max)                                                                         |       1.8k | Idea → Three.js/Blender scene                                                                                                                                                                                                                                                                 |
| [Coding-Solo/godot-mcp](https://github.com/Coding-Solo/godot-mcp)                                                                             |       7.1k | MCP: launch Godot, run projects, capture output                                                                                                                                                                                                                                               |
| [CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp)                                                                                 |        17k | MCP bridge to the Unity Editor                                                                                                                                                                                                                                                                |
| [chongdashu/unreal-mcp](https://github.com/chongdashu/unreal-mcp)                                                                             |       2.2k | MCP control of Unreal Engine                                                                                                                                                                                                                                                                  |
| [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) · [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | 39k · 6.6k | 3D models, UVs and renders for game assets and thumbnails                                                                                                                                                                                                                                     |
| [MalloyTheDev/aseprite-mcp](https://github.com/MalloyTheDev/aseprite-mcp)                                                                     |         48 | Pixel-art sprites drawn headlessly in Aseprite                                                                                                                                                                                                                                                |

## 3. Games — Roblox

| Repository                                                                        | Stars | Best for                                                                                                                                           |
| --------------------------------------------------------------------------------- | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Roblox/studio-rust-mcp-server](https://github.com/Roblox/studio-rust-mcp-server) |   515 | **Official** Roblox Studio MCP server: lets Claude read and edit a place                                                                           |
| [SyphoDev-yt/roblox-ai-skills](https://github.com/SyphoDev-yt/roblox-ai-skills)   |   371 | 18 skills. `create-roblox-game` runs genre → plan → code → map/UI/VFX/SFX → playtest → publish; headless maps, UI, VFX, animation; market research |
| [EL4CTEO/roblox-skills](https://github.com/EL4CTEO/roblox-skills)                 |   244 | 23 docs-grounded skills: Luau, DataStores, networking, security, monetization, NPC AI, testing, `roblox-code-review`                               |
| [brockmartin/roblox-game-skill](https://github.com/brockmartin/roblox-game-skill) |   632 | One broad skill: simulator, tycoon, obby, RPG, horror and battle-royale patterns                                                                   |
| [boshyxd/robloxstudio-mcp](https://github.com/boshyxd/robloxstudio-mcp)           |   509 | Community Studio MCP with more editing tools                                                                                                       |

## 4. Games — Minecraft

| Repository                                                                                      | Stars | Best for                                                                                                                         |
| ----------------------------------------------------------------------------------------------- | ----: | -------------------------------------------------------------------------------------------------------------------------------- |
| [Jahrome907/minecraft-agent-skills](https://github.com/Jahrome907/minecraft-agent-skills)       |   233 | 13 skills: datapacks, NeoForge/Fabric mods, Paper plugins, resource packs, world generation, commands, server admin, CI releases |
| [stellarfeline/delvewright](https://github.com/stellarfeline/delvewright)                       |    15 | Prompt → story-driven RPG dungeon datapack with quests and NPCs, machine-verified as finishable                                  |
| [chouzz/minecraft-mod-dev](https://github.com/chouzz/minecraft-mod-dev)                         |    30 | NeoForge/Fabric mods with JEI, AE2 and Create integrations                                                                       |
| [yimeng-YM/minecraft-build-design](https://github.com/yimeng-YM/minecraft-build-design)         |    24 | Designs Java builds that paste into a world                                                                                      |
| [yuniko-software/minecraft-mcp-server](https://github.com/yuniko-software/minecraft-mcp-server) |   853 | Mineflayer MCP: an AI-controlled player that can build and test in a live world                                                  |
| [RenasDemirbas/BlockBenchMCP](https://github.com/RenasDemirbas/BlockBenchMCP)                   |    56 | Blocky 3D models, textures and animations in Blockbench                                                                          |

## 5. AI agents and automation

| Repository                                                                                                              |      Stars | Best for                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------- | ---------: | --------------------------------------------------------------------------------------------- |
| [czlonkowski/n8n-skills](https://github.com/czlonkowski/n8n-skills) + [n8n-mcp](https://github.com/czlonkowski/n8n-mcp) | 6.8k · 23k | 15 skills to design, validate and debug n8n workflows and AI agents; MCP to build them in n8n |
| `mcp-builder` in [anthropics/skills](https://github.com/anthropics/skills)                                              |          — | Building MCP servers that connect AI agents to client systems                                 |
| [mahimailabs/voice-ai-skills](https://github.com/mahimailabs/voice-ai-skills)                                           |          4 | Vendor-neutral voice-agent design (works alongside Vapi, Retell, Twilio)                      |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps)                                       |       148k | 100+ open-source agent and RAG apps to adapt into demos                                       |
| [firecrawl/skills](https://github.com/firecrawl/skills)                                                                 |        203 | Web search, scraping and crawling for research agents                                         |
| [hookdeck/webhook-skills](https://github.com/hookdeck/webhook-skills)                                                   |        104 | Reliable webhook integrations (Stripe, Shopify, GitHub and more)                              |

## 6. Apps — mobile, web and SaaS

| Repository                                                                                                                                                      |     Stars | Best for                                                                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------: | ------------------------------------------------------------------------------------------------------ |
| [expo/skills](https://github.com/expo/skills)                                                                                                                   |      4.4k | **Official** Expo: design systems, animation, data fetching, EAS builds, store submission, web hosting |
| [twostraws/SwiftUI-Agent-Skill](https://github.com/twostraws/SwiftUI-Agent-Skill) · [AvdLee/SwiftUI-Agent-Skill](https://github.com/AvdLee/SwiftUI-Agent-Skill) | 6.8k · 4k | Native iOS with SwiftUI best practices                                                                 |
| [evanca/flutter-ai-rules](https://github.com/evanca/flutter-ai-rules)                                                                                           |       683 | Flutter rules and skills                                                                               |
| [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill)                                                                                       |      8.6k | HIG-based UI review for Flutter, React Native, Tauri, Electron                                         |
| [supabase/agent-skills](https://github.com/supabase/agent-skills)                                                                                               |      3.2k | **Official** Supabase and Postgres best practices                                                      |
| [Shopify/agent-skills](https://github.com/Shopify/agent-skills)                                                                                                 |       116 | **Official** Shopify: Hydrogen, Liquid, Functions, checkout and admin extensions                       |
| [wasp-lang/open-saas](https://github.com/wasp-lang/open-saas)                                                                                                   |       17k | Free SaaS boilerplate (auth, payments, admin) for SaaS demos                                           |

## 7. Websites, motion and 3D web

| Repository                                                                              | Stars | Best for                                                                |
| --------------------------------------------------------------------------------------- | ----: | ----------------------------------------------------------------------- |
| `frontend-design` in [anthropics/skills](https://github.com/anthropics/skills)          |     — | Distinctive, non-generic UI direction                                   |
| [superdesigndev/superdesign-skill](https://github.com/superdesigndev/superdesign-skill) |  1.2k | Turns briefs into designed UI before coding                             |
| [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui)                                     |  4.7k | Explore and compare distinct design directions                          |
| [SandroHub013/awwwards-skill](https://github.com/SandroHub013/awwwards-skill)           |    72 | Scores pages against Awwwards' design / usability / creativity criteria |
| [AThevon/genjutsu](https://github.com/AThevon/genjutsu)                                 |    1k | Motion and micro-interactions                                           |
| [Moh4696/open-3d-skills](https://github.com/Moh4696/open-3d-skills)                     |   772 | 3D websites, scroll films, cursor rigs                                  |
| [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything)             |  4.2k | Finds and fixes "AI-generated looking" UI                               |

## 8. Presenting the samples (videos, thumbnails, testing)

| Repository                                                                                                                                          |    Stars | Best for                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | -------: | ------------------------------------------------------ |
| [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills)                                                   |     3.9k | Index of video-making skills (Remotion and others)     |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft)                                                                 |      27k | Editable product promo videos with Remotion            |
| [AbubakrChan/product-launch-motion](https://github.com/AbubakrChan/product-launch-motion)                                                           |      625 | Launch videos for each sample's case-study page        |
| `webapp-testing` in [anthropics/skills](https://github.com/anthropics/skills) · [SawyerHood/dev-browser](https://github.com/SawyerHood/dev-browser) | — · 6.8k | Playtest and screenshot every sample before publishing |

## 9. Catalogues to keep exploring

[ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) (82k) ·
[hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) (60k) ·
[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) (52k) ·
[travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills) (16k) ·
[heilcheng/awesome-agent-skills](https://github.com/heilcheng/awesome-agent-skills) (6.5k)

---

## Sample production plan

One sample per discipline, each with a live demo, a short launch video and a case-study page on the
site. Studio-built samples live on `/lab`.

| Sample                                | Skills to use                                                               | Where it ships                                       |
| ------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------- |
| 2D web arcade game                    | `game-loop`, `phaser-*` or PixiJS, `game-feel`, `web-game-playtest`         | Embedded on `/lab`, published on itch.io             |
| 3D browser game or scene              | `threejs-game`, MengTo 3D skills, `threejs-performance`                     | Embedded on `/lab`                                   |
| Godot game with web export            | godogen `engine-guide`, `godot-*` skills, godot-mcp, `godot-export`         | itch.io HTML5 build, linked from `/games`            |
| Roblox experience (obby or simulator) | `create-roblox-game`, EL4CTEO `roblox-*` + `roblox-code-review`, Studio MCP | Published Roblox place, trailer on `/games`          |
| Minecraft adventure datapack          | Delvewright, `minecraft-datapack`, `minecraft-resource-pack`                | Downloadable pack + screenshots on `/games`          |
| Minecraft Paper plugin or Fabric mod  | `minecraft-plugin-dev` / `minecraft-modding`, `minecraft-testing`           | Modrinth / GitHub release                            |
| AI receptionist / voice agent         | `voice-ai-skills`, `mcp-builder`, n8n skills                                | Live demo number + recorded call on `/ai-automation` |
| n8n automation templates              | n8n-skills + n8n-mcp                                                        | Downloadable workflow JSON on `/ai-automation`       |
| Mobile app                            | expo skills (`expo-design-system`, `eas-hosting`)                           | Web preview + store screenshots on `/apps`           |
| Shopify storefront                    | Shopify skills (Hydrogen)                                                   | Demo store on `/web`                                 |
| Launch video for every sample         | video-shotcraft / product-launch-motion                                     | Case-study pages                                     |
