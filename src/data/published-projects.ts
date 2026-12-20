import { portfolioProjects } from "./portfolio";
import { absoluteSiteUrl } from "@/config/site";
import { caseStudyScript } from "@/lib/seo";

export const publishedProjectDetails = {
  "pandgroup-website-redesign": {
    headline: "From a dense legacy page to a clear energy-consultancy experience.",
    overview:
      "PandGroup's existing website contained substantial expertise and service information, but the opening experience was visually dense and difficult to scan. The redesign reorganizes that material into a clear, responsive website that helps utilities, municipal leaders and clean-tech operators understand the consultancy, explore its work and reach the right next step.",
    experience: [
      {
        title: "Clarify the first impression",
        copy: "The redesigned hero replaces a long opening block with a concise positioning statement, visible service context and two focused calls to action.",
      },
      {
        title: "Build a useful content path",
        copy: "Persistent navigation and dedicated sections for services, project initiatives, leadership, publications and consultation turn the website into a coherent client journey.",
      },
      {
        title: "Modernize without losing context",
        copy: "PandGroup's existing identity, energy expertise and public information remain recognizable while spacing, hierarchy, imagery and responsive behavior receive a complete presentation upgrade.",
      },
    ],
    direction:
      "A deep navy foundation, clean white surfaces and electric-blue accents connect the redesign to energy infrastructure without repeating the previous purple-heavy composition. Strong typographic hierarchy, framed photography and disciplined content cards make technical material easier to navigate.",
    platform:
      "A responsive multi-page website with routes for company information, project initiatives, publications, DERMS resources and contact. The comparison uses live captures of the original PandGroup homepage and the published redesign; it does not claim measured conversion or traffic improvements.",
    next: "summit-solar-commons",
  },
  "summit-solar-commons": {
    headline: "A complex energy vision, made navigable.",
    overview:
      "Summit Solar Commons is Pandgroup's investor-facing website for a proposed predevelopment-stage project in Red Hook, Brooklyn. It organizes an urban food hall, battery storage, rooftop solar and EV fast charging into one coherent digital investment narrative.",
    experience: [
      {
        title: "Explain the four-asset vision",
        copy: "The opening experience introduces the site, project context and complementary food-hall, storage, solar and charging components with clear predevelopment disclosures.",
      },
      {
        title: "Structure technical detail",
        copy: "Site plans, interconnection information, energy flows and policy pathways are broken into scannable sections instead of being buried in a long project document.",
      },
      {
        title: "Support investor diligence",
        copy: "Scenario controls, preliminary financial figures, bankability levers, a five-phase roadmap and a structured inquiry form connect the concept to next-step conversations.",
      },
    ],
    direction:
      "Deep navy, clean-energy green and solar yellow create a confident infrastructure palette. Large architectural renderings, modular data panels and persistent navigation balance visual impact with the density of an investor presentation.",
    platform:
      "A responsive investor website with an introductory experience, section navigation, interactive scenario presentation, community-impact content, development roadmap and investor inquiry interface. The project is presented as predevelopment throughout the published site.",
    next: "pandestate",
  },
  pandestate: {
    headline: "Hospitality shaped around the landscape.",
    overview:
      "Sunset Camp is Pandgroup's public hospitality website for an eco-conscious Catskills retreat. The experience connects the story of the stay with accommodations, amenities, sustainability, local-area guidance and a direct path to booking information.",
    experience: [
      {
        title: "Lead with the place",
        copy: "A full-width Catskills landscape, restrained navigation and clear booking calls to action establish the setting before visitors explore the details of the stay.",
      },
      {
        title: "Make the stay tangible",
        copy: "Dedicated accommodation and gallery pages combine real property imagery with capacity, seasonal pricing and comfort details for a more informed visit.",
      },
      {
        title: "Connect values to action",
        copy: "Amenities, sustainability, local-area, FAQ, contact and booking routes turn the retreat's carbon-free positioning into an understandable visitor journey.",
      },
    ],
    direction:
      "Editorial serif typography, muted forest green, warm neutrals and generous landscape photography give the site a grounded hospitality identity. Clear page hierarchy keeps practical information readable while the imagery carries the atmosphere.",
    platform:
      "A responsive browser experience with dedicated routes for the stay, amenities, sustainability, gallery, local area, FAQs, contact and direct booking information. The live project is presented here using screenshots captured from the published PandEstate website.",
    next: "inspire24",
  },
  inspire24: {
    headline: "A clearer view of your day.",
    overview:
      "INSPIRE²⁴ brings the day's schedule and activity progress into one focused workspace. Its mobile-first layout connects the next task with a wider view of the full day, helping users see what is planned, what is coming up and what has been completed.",
    experience: [
      {
        title: "Start with today",
        copy: "The home screen brings planned hours, completed activities and progress together, with dedicated Now and Up Next cards for immediate context.",
      },
      {
        title: "See the full 24 hours",
        copy: "A daily timeline presents scheduled activities alongside time ranges and completion states, with visual separation for night, office hours and personal time.",
      },
      {
        title: "Keep progress in view",
        copy: "A dedicated progress view complements the planner, while persistent bottom navigation connects Home, Planner, Progress and Profile.",
      },
    ],
    direction:
      "A deep blue header, bright blue accents and rounded activity cards establish a calm, easy-to-scan interface. The narrow layout places the day's essentials within reach on a phone and keeps the same focused experience on larger screens.",
    platform:
      "Built with Lovable and available as a browser-based application. The project combines a mobile-first dashboard, daily planning views and progress presentation.",
    next: "marketwise",
  },
  marketwise: {
    headline: "Every price has a conversation.",
    overview:
      "MarketWise is a community space for discussing everyday costs and exploring prices reported by members. The public experience brings local prices, resale and collectibles, and trading-market conversations into a shared feed.",
    experience: [
      {
        title: "Find a relevant conversation",
        copy: "The feed groups discussions by market category and highlights active threads, helping visitors move from broad discovery to a specific topic.",
      },
      {
        title: "Explore price reports",
        copy: "A dedicated price-report view presents items with their reported prices, currencies and locations, giving each report context beyond a single number.",
      },
      {
        title: "Read the discussion",
        copy: "Thread pages bring the original question and replies together. Sign-in and registration entry points support the transition from browsing to participation.",
      },
    ],
    direction:
      "An editorial serif headline, muted green accents and compact report cards give the product a clear identity. The mobile-first layout keeps categories, discussions and price details readable in a compact space.",
    platform:
      "Built with Base44 and available as a browser-based community application. Prices are presented as member reports, with source context and discussions rather than a verified pricing feed.",
    next: "fixora",
  },
  "rockys-hot-honey": {
    headline: "A food brand with heat, character and a direct path to purchase.",
    overview:
      "Rocky's Hot Honey is a product-led ecommerce experience for a small-batch wildflower honey and habanero brand. The public site combines a memorable illustrated identity with product education, serving ideas, customer reactions and a clear buying journey.",
    experience: [
      {
        title: "Lead with the product",
        copy: "The opening screen puts the bottle and brand characters at the center, giving visitors an immediate view of the product before introducing supporting detail.",
      },
      {
        title: "Explain the flavor",
        copy: "Product messaging describes the sweet-and-hot profile, ingredients and possible uses in a compact format designed for quick scanning.",
      },
      {
        title: "Move toward purchase",
        copy: "Repeated calls to action, social proof and product-focused storytelling support a direct journey from discovery to the published store experience.",
      },
    ],
    direction:
      "Warm cream, punchy red and orange, checkerboard borders and custom illustrated characters give the brand an energetic shelf presence. The oversized bottle visual keeps the product recognizable even in a compact portfolio frame.",
    platform:
      "A responsive ecommerce website for a consumer hot-honey brand. This case study presents the publicly visible brand, product and purchase experience without making claims about private store operations or sales performance.",
    next: "qc-advanced",
  },
  "qc-advanced": {
    headline: "Restaurant quality operations, presented as one connected system.",
    overview:
      "QC Advanced presents a quality-control platform for restaurant teams. The published experience explains how checklists, business setup and operational actions can be brought into a single digital workflow focused on consistent service standards.",
    experience: [
      {
        title: "Introduce the platform clearly",
        copy: "The hero pairs a concise quality-growth message with mobile product screens, giving visitors an immediate view of the intended restaurant workflow.",
      },
      {
        title: "Show the operating model",
        copy: "Supporting sections organize the experience around administration, business configuration and actions instead of presenting disconnected feature lists.",
      },
      {
        title: "Keep the next step visible",
        copy: "Focused calls to action and a restrained page structure help visitors move from the product overview toward account or platform exploration.",
      },
    ],
    direction:
      "A red-and-white system, generous spacing and layered phone mockups create a clean SaaS presentation. Rounded product panels make the operational subject feel approachable without losing its professional tone.",
    platform:
      "A responsive public product website for a restaurant quality-control platform. The case study reflects the features and workflows described on the published site and does not claim access to private customer data or internal operations.",
    next: "xrp-aggregator",
  },
  "xrp-aggregator": {
    headline: "Exchange discovery and XRP context in one focused interface.",
    overview:
      "XRPScanTrade is a market-focused web experience that brings XRP exchange information, ecosystem education and common questions together. Its public presentation is designed to help visitors move between rate discovery and broader Ripple-related context.",
    experience: [
      {
        title: "Frame the purpose quickly",
        copy: "The opening experience identifies the product as an XRP information hub and introduces exchange discovery without a long onboarding sequence.",
      },
      {
        title: "Organize market information",
        copy: "Exchange-oriented content and rate information are grouped into a high-contrast interface built for quick comparison and scanning.",
      },
      {
        title: "Add ecosystem context",
        copy: "Educational content and frequently asked questions give visitors a wider view of XRP and Ripple alongside the market-focused material.",
      },
    ],
    direction:
      "Deep black surfaces, electric green accents and compact data treatments create a recognizable crypto-market aesthetic. Strong contrast keeps headings and interface states legible across the long-form page.",
    platform:
      "A responsive XRP information and exchange-discovery website. The case study describes the public information experience only and does not present the site as financial advice or verify exchange execution capabilities.",
    next: "kiss-agency",
  },
  "kiss-agency": {
    headline: "A digital-agency identity built around contrast and motion.",
    overview:
      "Kiss Agency is a public-facing studio website presenting design, software, web development, digital marketing and AI services. The experience uses a high-contrast split composition to turn a broad service offering into a distinctive first impression.",
    experience: [
      {
        title: "Create a memorable entrance",
        copy: "The opening view uses opposing black-and-white panels and oversized statements to establish the agency's experimental visual identity immediately.",
      },
      {
        title: "Connect services to outcomes",
        copy: "Service sections group design, development, marketing and AI capabilities into a structured path rather than a dense capabilities list.",
      },
      {
        title: "Keep interaction central",
        copy: "Motion, cursor-responsive details and layered transitions support the digital-experience positioning while navigation and contact routes remain visible.",
      },
    ],
    direction:
      "A strict monochrome split, editorial typography and restrained red accents create tension between the two sides of the composition. The interactive treatment reinforces the agency's focus on crafted digital experiences.",
    platform:
      "A responsive agency marketing website with interactive presentation, service storytelling and contact pathways. This case study reflects the published website and does not attribute proprietary client systems or private results to the public interface.",
    next: "ergsec-energy-security-token",
  },
  "ergsec-energy-security-token": {
    headline: "A renewable-energy token concept given a technical visual language.",
    overview:
      "ERGSEC is a concept landing page presenting an energy-security token narrative through public sections for the sale concept, tokenomics, roadmap, documentation and frequently asked questions. It is shown here as a marketing and interface project, not as verification of an active investment product.",
    experience: [
      {
        title: "Establish the concept",
        copy: "The opening screen connects the energy-security theme with a prominent token message and navigation to the supporting sections.",
      },
      {
        title: "Structure complex content",
        copy: "Tokenomics, roadmap, documentation and FAQ sections break the concept into recognizable information groups for prospective visitors.",
      },
      {
        title: "Maintain clear boundaries",
        copy: "The portfolio presentation treats the published interface as a concept website and does not claim that its token sale, countdown or investment functions are operational.",
      },
    ],
    direction:
      "Near-black surfaces, a fine technical grid and vivid green accents create an infrastructure-and-security mood. Large condensed typography gives the token concept a strong landing-page hierarchy.",
    platform:
      "A responsive marketing concept for a renewable-energy security token. The visible site includes placeholder content, so this case study intentionally avoids claims about production readiness, transactions or regulatory status.",
    next: "funded-base",
  },
  "funded-base": {
    headline: "A trader-focused funding journey with a clear conversion path.",
    overview:
      "FundedBase is a public marketing website for a trading-funding platform. It presents challenge and evaluation paths, funded account options, payout methods, supported trading platforms and onboarding calls to action in one dark product experience.",
    experience: [
      {
        title: "Lead with the offer",
        copy: "The hero makes the funding proposition and primary next steps visible immediately, supported by a branded three-dimensional centerpiece.",
      },
      {
        title: "Explain the path",
        copy: "Supporting sections present account challenges, evaluation expectations and platform information in a sequence designed for prospective traders.",
      },
      {
        title: "Use market context",
        copy: "A persistent ticker and trading-focused interface cues reinforce the subject while account and payout content remains the core of the page.",
      },
    ],
    direction:
      "Deep navy and black surfaces, metallic branding and bright white type create a premium fintech atmosphere. Glowing product imagery and the market ticker add movement without displacing the main calls to action.",
    platform:
      "A responsive public marketing website for a trading-funding service. The case study describes the published presentation and does not independently verify account funding, payouts or trading performance.",
    next: "2dot4-diamonds",
  },
  "2dot4-diamonds": {
    headline: "A deep-tech diamond story presented with restraint.",
    overview:
      "2DOT4 Diamonds is a corporate website for a lab-grown diamond company. The experience introduces the organization's technology, seed-to-polished-stone process, applications and career opportunities through a cinematic editorial presentation.",
    experience: [
      {
        title: "Lead with precision",
        copy: "The opening image of a diamond under inspection establishes a technical, process-led tone before visitors enter the company story.",
      },
      {
        title: "Explain the journey",
        copy: "Dedicated sections organize the technology and production process from seed through the finished stone, supported by focused visual storytelling.",
      },
      {
        title: "Broaden the company view",
        copy: "Applications, company information, contact and career content extend the experience beyond a single product or manufacturing claim.",
      },
    ],
    direction:
      "A near-monochrome palette, large condensed headlines and cinematic process imagery give the site an elevated industrial character. Minimal navigation keeps the visual focus on material, craft and technology.",
    platform:
      "A responsive corporate website presenting lab-grown diamond technology, production, applications and careers. The portfolio reflects the published company narrative without adding unverified production metrics or technical claims.",
    next: "5iv-fitness",
  },
  "5iv-fitness": {
    headline: "A personalized fitness product shown through the workout itself.",
    overview:
      "5IV is a fitness-app product website presenting custom workout creation, a library of exercises, training goals and multiple workout styles. The public experience uses the mobile interface as the central visual rather than separating the product from its marketing story.",
    experience: [
      {
        title: "Start with the workout",
        copy: "The hero presents the app interface, daily workout controls and store links together, making the intended mobile experience visible from the first screen.",
      },
      {
        title: "Support different goals",
        copy: "The published page organizes its messaging around muscle growth, weight goals, result tracking and motivation without overloading the opening view.",
      },
      {
        title: "Show training variety",
        copy: "Home, gym, outdoor and cross-workout sections broaden the product story while the mobile device remains a consistent visual anchor.",
      },
    ],
    direction:
      "A black foundation, blue-to-lilac gradients and animated device compositions create a modern fitness-tech aesthetic. Bright category chips inside the mobile UI help the workout details remain readable against the dark presentation.",
    platform:
      "A responsive product website presenting a personalized fitness application and its public download calls to action. The linked site currently exposes a pre-existing client-side console error, so this case study does not claim complete technical verification of the external application.",
    next: "ai-receptionist",
  },
} as const;

export const projectComparisons = {
  "pandgroup-website-redesign": {
    eyebrow: "02 / Before and after",
    title: "Drag to compare the transformation.",
    copy: "Move the divider to compare the legacy homepage with the redesigned experience. The captures use the same viewport so the change in hierarchy, navigation and content structure is easy to assess.",
    before: {
      src: "/media/pandgroup-redesign/before-pandgroup.webp",
      alt: "Original PandGroup homepage before the redesign",
      label: "Before — legacy website",
    },
    after: {
      src: "/media/pandgroup-redesign/after-pandgroup.webp",
      alt: "PandGroup homepage after the redesign",
      label: "After — redesign",
    },
  },
} as const;

export type PublishedProjectSlug = keyof typeof publishedProjectDetails;

export function publishedProjectHead(slug: PublishedProjectSlug) {
  const project = portfolioProjects.find((item) => item.slug === slug)!;
  const url = absoluteSiteUrl(`/work/${slug}`);
  const title = `${project.title} | Winspire Labs`;
  const socialImage = project.screenshots?.[0] ?? project.image;
  const image = socialImage
    ? absoluteSiteUrl(socialImage.src)
    : absoluteSiteUrl("/media/og-image.jpg");
  return {
    meta: [
      { title },
      { name: "description", content: project.description },
      { property: "og:title", content: title },
      { property: "og:description", content: project.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: socialImage?.alt ?? project.title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: project.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [caseStudyScript(slug)],
  };
}
