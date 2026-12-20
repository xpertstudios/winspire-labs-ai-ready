# Interactive homepage

The homepage (`src/routes/index.tsx`) is built from chapters in `src/components/home/`.
Styles live in `src/home.css`. Every effect has a still version for visitors who prefer reduced
motion and for the site-wide "Motion on/off" button.

| Chapter          | Component                  | What the visitor can do                                                   |
| ---------------- | -------------------------- | ------------------------------------------------------------------------- |
| Hero             | `ModeHero.tsx`             | Switch Build / Fix / Automate; the particle word reacts to the cursor/tap |
| Marquee          | `VelocityMarquee.tsx`      | Text speeds up, reverses and skews with scroll speed                      |
| Studio statement | `ScrollStatement.tsx`      | Words light up while scrolling                                            |
| 01 Capabilities  | `CapabilityIndex.tsx`      | Filter by mode; hover a row for a preview card (desktop)                  |
| 02 Rescue lab    | `RescueLab.tsx`            | Scroll (desktop) or drag the slider (mobile) to repair a broken app       |
| 03 Automation    | `AutomationPlayground.tsx` | Pick a scenario, run it, drag the nodes                                   |
| 04 Work          | `WorkReel.tsx`             | Horizontal reel driven by scroll (desktop) or swipe (mobile)              |
| 05 Process       | `ProcessTimeline.tsx`      | Drag/click the seven-step timeline                                        |
| 07 Toolbox       | `StackPlayground.tsx`      | Grab, throw and shake the tool tokens                                     |
| Closing CTA      | `KineticCta.tsx`           | Letters lift towards the cursor; magnetic "Start a project" orb           |

Shared pieces:

- `motion.ts` — `useMotionAllowed`, `useInView`, `useScrollProgress` helpers.
- `particleField.ts` — the canvas engine behind the hero word.
- `ChapterRail.tsx` — chapter index on very wide screens.
- Any element with `data-magnetic` drifts towards the pointer, and any element with
  `data-cursor-label="Text"` shows that label in the custom cursor
  (`src/components/site/SiteExperience.tsx`).

## Editing content

- Work reel: projects come from `src/data/portfolio.ts` (`featured: true`; see `PORTFOLIO.md`).
- Reviews: `src/data/testimonials.ts`.
- Hero modes, capabilities, scenarios, process steps and tools are plain arrays at the top of each
  component file.

## Effects, 3D and sound (all pages)

- `src/components/fx/ShaderField.tsx` — subtle WebGL light field behind dark heroes (brand blue only).
- `src/components/fx/Model3D.tsx` — Three.js `laptop` / `phone` devices that display a real
  screenshot (case studies, Web & SaaS and Mobile Apps service pages). Loaded only when on screen.
- Service pages: `/services/<slug>` from `src/data/services.ts` (all use the brand palette).
- Sound: `src/lib/sound.ts` synthesises UI cues with the Web Audio API. Sound is off by default; the
  header toggle (`SoundToggle.tsx`) turns it on and remembers the choice. Call `playCue("whoosh")`
  etc. from any component.
- `src/components/fx/ImageShowcase.tsx` — real screenshots as a layered 3D deck (glass browser frame
  in front, related work behind). Used by the /services hero (Build / Fix / Automate tabs), the
  Services guide, service pages without a `device` in `src/data/services.ts`, the Portfolio hero
  (cycles through client projects) and Insights. Shots come from `src/lib/serviceShots.ts`.
- `src/components/fx/BlurWords.tsx` — blur-to-sharp word reveal; wrap a heading's text in it.
- `/services` (desktop): `ServiceJourney.tsx` pins the real-work deck while the nine service lines
  scroll past; phones get the `ServiceLines.tsx` card grid instead.
- Homepage brief builder: `BriefBuilder.tsx` + `src/lib/brief.ts` turn a one-line idea into a
  brief card locally (no AI call). "Send this brief" fills the contact form (`Contact.tsx`).
- Everything respects reduced motion and the site "Motion off" button.
