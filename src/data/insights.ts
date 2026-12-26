/**
 * The Insights guides: the notes on /insights and the full articles at /insights/<slug>.
 * Each guide's FAQs are shown on its page and sent as FAQPage structured data, so keep them in step.
 * Write from the studio's own practice: no invented statistics, prices or client results.
 */
export type InsightCategory = "Product" | "AI" | "Automation" | "Delivery" | "Games";

export type InsightSection = {
  heading: string;
  paragraphs: string[];
  /** An optional list shown after the paragraphs. */
  points?: string[];
};

export type Insight = {
  slug: string;
  index: string;
  category: InsightCategory;
  title: string;
  /** The search-result title, about 60 characters with the studio name. */
  seoTitle: string;
  /** The search-result description, about 150 characters. */
  description: string;
  summary: string;
  takeaways: string[];
  /** ISO dates. */
  published: string;
  updated?: string;
  sections: InsightSection[];
  faqs: { question: string; answer: string }[];
  /** Slugs of the service pages this guide leads to. */
  services: string[];
  /** Real pages on this site (or the studio's own live apps) that show the guide in practice. */
  related: { label: string; href: string; note: string }[];
};

export const insightCategories = ["Product", "AI", "Automation", "Delivery", "Games"] as const;

export const insights: Insight[] = [
  {
    slug: "ai-prototype-to-production",
    index: "01",
    category: "Delivery",
    title: "From AI-assisted prototype to dependable product",
    seoTitle: "Make a Lovable, Bolt or Base44 App Production-Ready | Winspire Labs",
    description:
      "How to take an app built with Lovable, Bolt, Base44, Replit or v0 to production: audit, sign-in and data access, payments, testing, deployment and monitoring.",
    summary:
      "A prototype proves an idea. Production work proves that the idea can survive real users, permissions, failures and change.",
    takeaways: [
      "Audit the current architecture before adding features",
      "Treat authentication and data access as product design",
      "Make deployment, logging and recovery part of the build",
    ],
    published: "2026-12-23",
    sections: [
      {
        heading: "What your prototype has already proved",
        paragraphs: [
          "An app built with Lovable, Bolt, Base44, Replit or v0 is real progress. It shows the screens, the main flow and, often, that people want the thing. That is the hardest part of any product, and it should not be thrown away.",
          "What a prototype has not proved yet is everything around that flow: many people using it at once, someone trying to read data that is not theirs, a payment provider sending the same event twice, a second developer making changes without breaking the first one's work. Production work is about those cases.",
        ],
      },
      {
        heading: "Start with an audit, not new features",
        paragraphs: [
          "Adding features to an app nobody has read yet multiplies the risk. Before anything new, read what exists and write down what could hurt you, ranked by how likely and how costly it is. The questions we start with:",
        ],
        points: [
          "Where do API keys and secrets live? Anything in browser code is public.",
          "Can a signed-in user read or change another user's records?",
          "Which work runs in the browser that should run on a server?",
          "What happens when a payment, email or AI service is slow or down?",
          "Is there a staging copy, or does every change go straight to real users?",
        ],
      },
      {
        heading: "Treat sign-in and data access as product design",
        paragraphs: [
          "Who can see what is a product decision before it is a technical one. Write it down plainly: the roles (owner, team member, client, admin), what each can see and change, how people are invited and what happens when someone leaves.",
          "Then make the database enforce it, not just the interface. In Supabase that means row-level security policies; in Base44 it means entity permissions. Test it with two real accounts side by side: sign in as one and try to open the other's records directly.",
        ],
      },
      {
        heading: "Make payments and outside services safe to repeat",
        paragraphs: [
          "Payment and email providers retry when they do not get a quick answer, so the same event can arrive twice. Verify every webhook's signature, record what you have already processed and make each step safe to run again. Keep test and live keys separate, and send email from your own domain with SPF and DKIM set up so it lands in inboxes rather than spam.",
        ],
      },
      {
        heading: "Make deployment, logging and recovery part of the build",
        paragraphs: [
          "A dependable product has a staging copy to try changes on, settings and secrets kept out of the code, error tracking that tells someone when things break, and backups you have actually restored once. It also has a way back: if a release goes wrong, the previous version should be one step away.",
        ],
      },
      {
        heading: "Keep the work you have already done",
        paragraphs: [
          "Most AI-built apps do not need a rewrite. The usual path is to keep the interface and flows, rebuild the risky parts underneath and add tests around the paths that matter. A rebuild is the right call only when the data model is wrong at the root, or when the tool's limits block something the business needs.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I have to rebuild my Lovable or Base44 app from scratch?",
        answer:
          "Usually not. Most AI-built apps keep their interface and flows, while the risky parts underneath (data access, secrets, payments and deployment) are rebuilt properly and covered by tests. A full rebuild only makes sense when the data model is wrong at the root or the platform cannot support something the business needs.",
      },
      {
        question: "Can I keep editing in Lovable after a developer works on the app?",
        answer:
          "Yes. Lovable syncs with a GitHub repository, so a developer can work in the same code. Agree who changes what, keep the connected branch in a working state and avoid rewriting its history, and both of you can keep shipping.",
      },
      {
        question: "How long does it take to make an AI-built app production-ready?",
        answer:
          "It depends on how much the app does and what the audit finds. Fixing access rules and secrets in a small app is very different from rebuilding a payments flow. Starting with an audit turns the question into a ranked list with an estimate, so you can decide what to fix first.",
      },
      {
        question: "Which AI app builders do you work with?",
        answer:
          "Lovable, Base44, Bolt, Replit and v0, as well as apps written with AI coding assistants. The checks are the same whichever tool produced the code.",
      },
    ],
    services: ["vibe-coding", "fix-rescue"],
    related: [
      {
        label: "Vibe Code Rescue",
        href: "/vibe-code-rescue",
        note: "How the studio takes AI-built apps to production.",
      },
      {
        label: "Prototype to production (Lab demo)",
        href: "/lab/prototype-to-production",
        note: "A playable walk through the production checklist.",
      },
    ],
  },
  {
    slug: "automation-that-shows-failure",
    index: "02",
    category: "Automation",
    title: "Good automation makes failure visible",
    seoTitle: "Reliable Business Automation: Design for Failure | Winspire Labs",
    description:
      "Why reliable automations in n8n, Make or Zapier are designed around failure: clear owners, safe retries, human review and alerts with useful context.",
    summary:
      "The best workflow is not the one with the most nodes. It is the one the team can observe, understand and recover when an outside service changes.",
    takeaways: [
      "Define owners and handoff points",
      "Design retries and human review before launch",
      "Record useful context when a step fails",
    ],
    published: "2026-12-23",
    sections: [
      {
        heading: "Every automation depends on things you do not control",
        paragraphs: [
          "An automation connects services that change without asking you. Tokens expire, an app renames a field, a form gains a question, a provider has a slow hour. The question is not whether a step will fail one day, but whether anyone will know when it does.",
          "The worst failure is the silent one: leads that never reach the CRM, invoices that never send, and nobody notices for a month. Good automation is designed so that failure is loud, specific and easy to fix.",
        ],
      },
      {
        heading: "Give every workflow an owner and clear handoffs",
        paragraphs: [
          "Each workflow needs a named person who gets the alert and decides what happens next. Write one short paragraph on what the workflow does, what starts it and where it hands work to a person. If nobody can write that paragraph, the workflow is too big or too unclear to trust.",
        ],
      },
      {
        heading: "Design retries and review before launch",
        paragraphs: [
          "Not every error deserves the same answer. Plan the response for each kind before the workflow goes live:",
        ],
        points: [
          "Retry temporary errors, such as timeouts and rate limits, with a growing delay between attempts.",
          "Do not retry errors that will never succeed, such as missing or invalid data. Send them for review.",
          "Make steps safe to run twice: check whether the contact, deal or invoice already exists before creating it.",
          "Put a person in front of actions that are costly to undo, such as refunds or emails to every customer.",
        ],
      },
      {
        heading: "Record useful context when a step fails",
        paragraphs: [
          "An alert that says 'workflow failed' starts an investigation. An alert that names the workflow, the record, the step, the error and the likely fix ends one. Keep a log of runs, send alerts where the owner will see them and look over the week's failures regularly; patterns there show what to fix properly.",
        ],
      },
      {
        heading: "Several small workflows beat one giant one",
        paragraphs: [
          "Split long chains into small workflows with clear inputs and outputs. They are easier to test, easier to understand when one breaks and easier to move if you change tools later. It also means one failing step does not stop everything else.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I use n8n, Make or Zapier?",
        answer:
          "All three are dependable. Zapier is the quickest for straightforward app-to-app steps. Make handles more complex branching in a visual editor. n8n can be self-hosted, which suits technical teams and data that must stay on your own servers. Choose by the workflow's complexity, its volume, your budget and who will maintain it.",
      },
      {
        question: "What happens to my automations when an app changes its API?",
        answer:
          "A well-built workflow fails loudly instead of silently dropping records: the owner gets an alert naming the step and the record, the change is fixed, and the failed items are run again. Monitoring and a run log are what make that possible.",
      },
      {
        question: "Can an automation include a human approval step?",
        answer:
          "Yes, and it should wherever a mistake is costly. The workflow prepares the action, a person approves it in email, Slack or the CRM, and only then does it run.",
      },
    ],
    services: ["crm-automation", "ai-agents"],
    related: [
      {
        label: "Pipeline Autopilot (Lab demo)",
        href: "/lab/pipeline-autopilot",
        note: "Watch a deal move and the follow-ups run themselves.",
      },
      {
        label: "Instagram comment-to-DM automation",
        href: "/work/instagram-comment-dm-automation",
        note: "A real automation project from the portfolio.",
      },
      {
        label: "AI video production pipeline",
        href: "/work/ai-video-automation",
        note: "A multi-step production workflow with tracking at each stage.",
      },
    ],
  },
  {
    slug: "ai-receptionist-handoff",
    index: "03",
    category: "AI",
    title: "Designing a useful AI receptionist handoff",
    seoTitle: "How to Design an AI Receptionist Handoff | Winspire Labs",
    description:
      "How to design an AI phone or chat receptionist that handles the right requests, collects the right details and hands over to a person at the right moment.",
    summary:
      "Voice and messaging systems become credible when they know what they can resolve, what they should collect and when a person needs to step in.",
    takeaways: [
      "Start with a narrow set of customer intentions",
      "Keep escalation paths explicit",
      "Test the uncomfortable edge cases, not only the demo path",
    ],
    published: "2026-12-23",
    sections: [
      {
        heading: "Start with a narrow set of requests",
        paragraphs: [
          "List the reasons people actually call or message: booking, rescheduling, prices, opening hours, an urgent problem, a complaint. Pick the three to five most common ones that can be handled from start to finish, and handle those well. Everything else is collected and handed to a person.",
          "A receptionist that does a few things reliably earns trust. One that tries to do everything gets the important calls wrong.",
        ],
      },
      {
        heading: "Decide what it must collect",
        paragraphs: [
          "For each request, write down the minimum details the team needs to act without calling back to ask again. Have the receptionist read them back to confirm, then write them straight into the calendar or CRM.",
        ],
        points: [
          "Name and the best number to call back",
          "What the request is about, in the caller's words",
          "Preferred time, and an address for call-outs",
          "Anything urgent, such as a leak, a breakdown or a deadline",
        ],
      },
      {
        heading: "Make escalation explicit",
        paragraphs: [
          "Decide in advance when the receptionist stops and brings in a person: when the caller asks for one, when it hears emergency words, when the caller is upset, after two misunderstandings in a row, and for anything about money, refunds, health or legal questions.",
          "Then decide what the handover looks like. During opening hours that may be a live transfer; out of hours, a callback task with a summary and transcript. Callers should never feel trapped talking to a machine.",
        ],
      },
      {
        heading: "Say plainly that it is an AI",
        paragraphs: [
          "Introduce the receptionist as an AI assistant at the start of the call or chat. People cope well with an honest assistant and badly with one that pretends. In some places, disclosure is also a legal requirement.",
        ],
      },
      {
        heading: "Test the uncomfortable cases",
        paragraphs: [
          "The demo path always works. Real callers bring background noise, strong accents, half-finished sentences, two requests at once, wrong numbers and long silences. Test those on purpose before launch, then listen to a sample of real conversations every week in the first month and adjust the prompts and rules.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will an AI receptionist replace my front desk?",
        answer:
          "It works best alongside them. It covers missed calls, after-hours enquiries and routine bookings, so your team spends its time on the conversations that need a person.",
      },
      {
        question: "Can an AI receptionist book straight into my calendar?",
        answer:
          "Yes. Connected to your calendar or booking system, it checks availability, offers times, confirms the booking and updates your CRM. For services that need a check first, it can create a booking request for your team to approve.",
      },
      {
        question: "What happens when the AI does not understand the caller?",
        answer:
          "After a set number of attempts it stops trying, takes a callback number and creates a task with the transcript, or transfers the call to a person during opening hours.",
      },
    ],
    services: ["voice-ai", "ai-agents"],
    related: [
      {
        label: "AI receptionist & missed-call recovery",
        href: "/work/ai-receptionist",
        note: "An interactive prototype of the full booking flow.",
      },
      {
        label: "Voice receptionist (Lab demo)",
        href: "/lab/voice-receptionist",
        note: "Try a receptionist call in the browser.",
      },
    ],
  },
  {
    slug: "web-app-or-mobile-app",
    index: "04",
    category: "Product",
    title: "Choose a web app or mobile app from the journey",
    seoTitle: "Web App or Mobile App? How to Choose | Winspire Labs",
    description:
      "How to choose between a web app, a mobile app or both, based on how people use your product, how they find it and what the device needs to do.",
    summary:
      "Platform decisions should follow usage, distribution and device needs, not the format that happens to feel more impressive.",
    takeaways: [
      "Map where and how the product is used",
      "Separate device requirements from visual preference",
      "Plan the release and maintenance path early",
    ],
    published: "2026-12-23",
    sections: [
      {
        heading: "Start with where the product is used",
        paragraphs: [
          "Picture the people using it. Staff at a desk doing longer tasks, such as managing orders or reports, are well served by a web app. Customers checking something for a few seconds several times a day, on the move, are often better served by a mobile app that lives on their home screen and can send notifications.",
        ],
      },
      {
        heading: "Separate device needs from visual preference",
        paragraphs: [
          "Some needs genuinely point to a mobile app. Looking modern is not one of them: a well-built web app looks and works great on a phone. The needs that do:",
        ],
        points: [
          "Notifications that are central to the product, not a nice extra",
          "Camera or barcode scanning used constantly",
          "Working offline, such as on a site with no signal",
          "Location in the background, Bluetooth or other device hardware",
          "A place on the home screen that people open daily",
        ],
      },
      {
        heading: "Think about how people will find it",
        paragraphs: [
          "A web app can be found in search, opened from any link and used without installing anything. A mobile app has to be found in an app store and installed first, which is a real step for a new user. Many products use both: the website brings people in, and the app keeps the regulars.",
        ],
      },
      {
        heading: "You do not always have to choose",
        paragraphs: [
          "Starting with a responsive web app and adding a mobile app once usage proves the need is a sound path. When you do need an app, cross-platform frameworks such as React Native with Expo let one codebase serve iPhone and Android, and often the web as well, instead of building everything twice.",
        ],
      },
      {
        heading: "Plan the release and maintenance path early",
        paragraphs: [
          "A web update reaches everyone the moment it is deployed. A mobile update goes through store review and reaches people when they update. Apps also need developer accounts, store listings and updates for each yearly iOS and Android release. None of this is hard, but it belongs in the plan and the budget from the start.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a web app cheaper to build than a mobile app?",
        answer:
          "Usually, yes. A single responsive web app has one release process and no store review, so it is less to build and maintain than separate store apps. Cross-platform frameworks narrow the gap when you need both.",
      },
      {
        question: "Can one codebase run on iPhone, Android and the web?",
        answer:
          "Yes. Cross-platform frameworks such as React Native with Expo share most of the code between iPhone and Android, and can serve a web version too. Some device-specific work remains, but far less than building each one separately.",
      },
      {
        question: "Do I need a mobile app to send push notifications?",
        answer:
          "A native app gives the most reliable notifications. Web push works in most browsers, but on iPhone it only works once the person has added the site to their home screen, so products built around notifications usually need an app.",
      },
    ],
    services: ["mobile-apps", "web-saas"],
    related: [
      {
        label: "Habit app (Lab demo)",
        href: "/lab/habit-app",
        note: "A mobile-first app sample you can tap through.",
      },
      {
        label: "SaaS dashboard (Lab demo)",
        href: "/lab/saas-dashboard",
        note: "A desk-first web app sample.",
      },
      {
        label: "5IV personalized fitness",
        href: "/work/5iv-fitness",
        note: "A mobile fitness product from the portfolio.",
      },
    ],
  },
  {
    slug: "write-a-clear-project-brief",
    index: "05",
    category: "Product",
    title: "A clearer brief reduces expensive rework",
    seoTitle: "How to Write a Software Project Brief | Winspire Labs",
    description:
      "What to put in a website, app or software project brief so the team builds the right thing first: the user, the outcome, the riskiest assumption and the first release.",
    summary:
      "A focused brief aligns the team around the user, the business outcome and the riskiest assumption before screens and code multiply.",
    takeaways: [
      "Name the primary user and decision",
      "Define what the first release must prove",
      "Separate required flows from attractive extras",
    ],
    published: "2026-12-23",
    sections: [
      {
        heading: "Why rework happens",
        paragraphs: [
          "Most expensive rework is not caused by bad code. It comes from decisions that were never made, discovered halfway through: screens designed for someone who is not the main user, features nobody needed, or a goal that changed because it was never written down.",
          "A good brief does not need to be long. It needs to make the few decisions that everything else depends on.",
        ],
      },
      {
        heading: "Name the primary user and the decision they make",
        paragraphs: [
          "Pick one primary user, even if several kinds of people will use the product. Describe what they are trying to get done and what they need to decide on the screen. 'A homeowner choosing whether to book a survey' gives a team far more to work with than 'customers'.",
        ],
      },
      {
        heading: "Define what the first release must prove",
        paragraphs: [
          "Finish this sentence: 'The first release proves that…'. For example, that tradespeople will send quotes from their phone, or that visitors will book without calling. Then say how you will know: a number, a behaviour, a piece of feedback. This keeps the first release small and focused on the riskiest assumption.",
        ],
      },
      {
        heading: "Separate required flows from attractive extras",
        paragraphs: [
          "Write two lists: what the first release cannot work without, and what would be nice later. Be strict with the first list. Extras are not rejected, only scheduled, and many look different once real users arrive.",
        ],
      },
      {
        heading: "A one-page brief you can copy",
        paragraphs: [
          "Answer each of these in a few sentences and you have a brief a team can act on:",
        ],
        points: [
          "Who it is for, and what they are trying to do",
          "The problem today, and what it costs",
          "What success looks like, and how you will measure it",
          "What the first release must include",
          "What already exists: brand, content, systems, data and logins",
          "Constraints: deadline, budget range and anything regulated",
          "Examples you like, and what exactly you like about them",
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a project brief be?",
        answer:
          "One to two pages is enough for most projects. What matters is that it names the main user, the outcome, what the first release must include and the constraints, not the number of pages.",
      },
      {
        question: "Do I need to know the technology before writing a brief?",
        answer:
          "No. Describe the outcome, the users and the constraints. Choosing the technology is the studio's job, and a brief written around outcomes leaves room for the best option.",
      },
      {
        question: "Should a brief include a budget?",
        answer:
          "A range helps. It lets the team suggest the scope that gives the most value for it, instead of guessing, and it surfaces early whether the first release needs to be smaller.",
      },
    ],
    services: ["web-saas", "mobile-apps"],
    related: [
      {
        label: "Start a project",
        href: "/#contact",
        note: "The project form asks these questions for you.",
      },
      {
        label: "All services",
        href: "/services",
        note: "What the studio builds, and how a project runs.",
      },
    ],
  },
  {
    slug: "production-readiness",
    index: "06",
    category: "Delivery",
    title: "Production readiness is a system, not a checklist",
    seoTitle: "Production Readiness: What to Check Before Launch | Winspire Labs",
    description:
      "What production readiness means for a website or app: testing the full user journey, monitoring, security basics, clear ownership and a rollback and support plan.",
    summary:
      "Testing, monitoring, security and handover work best when they are designed into delivery rather than added during the final afternoon.",
    takeaways: [
      "Verify the full user path, not only the interface",
      "Document ownership and operational decisions",
      "Launch with a clear rollback and support path",
    ],
    published: "2026-12-23",
    sections: [
      {
        heading: "Why the final-afternoon checklist fails",
        paragraphs: [
          "A checklist run on launch day finds problems when there is no time left to fix them properly. The things that make a product dependable, such as tests, monitoring, access rules and backups, shape how it is built. They work when they are part of delivery from the first week.",
        ],
      },
      {
        heading: "Verify the full user path",
        paragraphs: [
          "Test the journey as a customer lives it, not page by page: from the ad or search result, through sign-up and payment, to the confirmation email arriving and the record appearing in your systems. Do it on real phones, on a slow connection and with a fresh account. Then automate tests for the paths that would hurt most if they broke, such as sign-in and checkout.",
        ],
      },
      {
        heading: "Watch it once it is live",
        paragraphs: [
          "You should hear about problems before your customers tell you. That takes error tracking for the app, uptime checks for the site and key services, and alerts that reach a named person. Keep an eye on speed too: Google Search Console and PageSpeed Insights report Core Web Vitals from real visitors.",
        ],
      },
      {
        heading: "Security basics that are often missed",
        points: [
          "Secrets kept out of the code and out of the browser",
          "Each person and service given only the access it needs",
          "Admin pages behind proper sign-in, not a hidden link",
          "Forms protected against spam and abuse",
          "Dependencies kept up to date",
          "Backups taken automatically, and restored at least once to prove they work",
        ],
        paragraphs: [
          "Most incidents come from basics rather than clever attacks. Check these before launch:",
        ],
      },
      {
        heading: "Document ownership and decisions",
        paragraphs: [
          "Write down who owns the domain, hosting, email and app store accounts, where credentials are kept, how to deploy and what to do when common things go wrong. The business should own its accounts; developers should be given access, not ownership.",
        ],
      },
      {
        heading: "Launch with a rollback and support path",
        paragraphs: [
          "Know how to put the previous version back in minutes, and who will do it. Decide where customer problems will arrive and who answers them in the first week, when most issues appear. A calm launch is mostly preparation.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference between staging and production?",
        answer:
          "Production is the live site or app your customers use. Staging is a private copy where changes are tried and checked first, so mistakes are caught before they reach anyone.",
      },
      {
        question: "How do I know if my website is fast enough?",
        answer:
          "Check Core Web Vitals in Google Search Console, which reports what real visitors experience, and run key pages through PageSpeed Insights. Aim for 'Good' on loading, responsiveness and visual stability, on mobile as well as desktop.",
      },
      {
        question: "Who should own the hosting and domain accounts?",
        answer:
          "The business should. Give developers and agencies their own access to your accounts rather than letting them own them, so you never lose control of your site if a relationship ends.",
      },
    ],
    services: ["fix-rescue", "web-saas"],
    related: [
      {
        label: "Performance rescue (Lab demo)",
        href: "/lab/performance-rescue",
        note: "See a slow page diagnosed and fixed step by step.",
      },
      {
        label: "Prototype to production (Lab demo)",
        href: "/lab/prototype-to-production",
        note: "The production checklist, made playable.",
      },
    ],
  },
  {
    slug: "where-ai-agents-help",
    index: "07",
    category: "AI",
    title: "Where an AI agent helps a business, and where it does not",
    seoTitle: "AI Agents for Business: Where They Really Help | Winspire Labs",
    description:
      "Where AI agents save real time in a business, such as triage, research, drafting and updating systems, where they do not, and how approval steps keep a person in charge.",
    summary:
      "An AI agent earns its place when the task is frequent, the inputs are messy and a person can check the result quickly. Elsewhere, plain software is often the better tool.",
    takeaways: [
      "Pick frequent tasks with messy inputs",
      "Keep a person on decisions that are costly to undo",
      "Measure time saved, not messages generated",
    ],
    published: "2026-12-23",
    sections: [
      {
        heading: "What an AI agent actually is",
        paragraphs: [
          "A chatbot answers questions. An agent can also act: read an inbox, search your documents, look up a customer, draft a reply, update the CRM. You give it a goal and the tools it is allowed to use, and it works out the steps.",
          "That flexibility is the point and the risk. It handles messy, varied inputs that rigid rules cannot, and for the same reason it needs limits and checks.",
        ],
      },
      {
        heading: "Good first jobs for an agent",
        paragraphs: [
          "The best first tasks happen often, take a person real time and are quick to check:",
        ],
        points: [
          "Sorting incoming enquiries and emails, and routing each to the right person",
          "Researching a lead or company before a call and writing a short brief",
          "Drafting replies or quotes from your own documents for a person to send",
          "Pulling details out of documents such as forms and invoices into your systems",
          "Answering staff questions from internal guides and policies",
        ],
      },
      {
        heading: "Where plain software is better",
        paragraphs: [
          "If a task follows fixed rules, such as 'when a form arrives, create a contact and send this email', a normal automation is cheaper, faster and completely predictable. Exact calculations belong in code. And anything where a mistake is costly and cannot be reviewed should not be left to an agent alone.",
        ],
      },
      {
        heading: "Keep a person on the decisions that matter",
        paragraphs: [
          "Let the agent prepare and a person approve: the draft is written, the person sends it. Give the agent only the access it needs, so a reading task cannot delete anything. Keep a log of what it did and why, so any result can be traced.",
        ],
      },
      {
        heading: "Ground it in your own information",
        paragraphs: [
          "An agent is only as good as the information it works from. Point it at your real documents, prices and policies, have it show where an answer came from, and make 'I don't know, I'll pass this to the team' an acceptable answer. Keeping those documents current matters more than the choice of model.",
        ],
      },
      {
        heading: "Measure it like any other tool",
        paragraphs: [
          "Start with one task and measure the hours saved each week, how often people have to correct its work and whether customers notice a difference. Expand when the numbers hold up, not because the demo was impressive.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is an AI agent the same as a chatbot?",
        answer:
          "No. A chatbot answers questions in a conversation. An agent can also take actions in your systems, such as searching documents, drafting replies or updating the CRM, within the permissions you give it.",
      },
      {
        question: "Will an AI agent make mistakes?",
        answer:
          "Sometimes, which is why it should be designed for that: approval steps before costly actions, limited permissions, a log of what it did, and a rule to hand over to a person when it is unsure.",
      },
      {
        question: "Can an AI agent work with the tools we already use?",
        answer:
          "Usually, yes. Most email, calendar, CRM, document and spreadsheet tools have APIs or automation connectors an agent can use, so it fits into how your team already works.",
      },
    ],
    services: ["ai-agents", "crm-automation"],
    related: [
      {
        label: "Research agent (Lab demo)",
        href: "/lab/research-agent",
        note: "Watch an agent research and summarise a topic.",
      },
      {
        label: "AI Quote Builder",
        href: "https://ai-quote-builder-66a5fb27.base44.app",
        note: "A live studio app: describe a job, get an itemised quote to review.",
      },
    ],
  },
  {
    slug: "choosing-a-crm",
    index: "08",
    category: "Automation",
    title: "Choosing a CRM: HubSpot, GoHighLevel, Zoho or custom",
    seoTitle: "HubSpot, GoHighLevel, Zoho or a Custom CRM? | Winspire Labs",
    description:
      "How to choose a CRM and automation setup for your business, whether HubSpot, GoHighLevel, Zoho or a custom build, based on your pipeline, team and existing tools.",
    summary:
      "The right CRM is the one your team will actually keep up to date. Start from how a deal moves today, then pick the tool that fits it with the least friction.",
    takeaways: [
      "Map the pipeline before comparing tools",
      "Count the integrations you cannot live without",
      "Plan the data move and the team's first week",
    ],
    published: "2026-12-23",
    sections: [
      {
        heading: "Map how a deal moves today",
        paragraphs: [
          "Before comparing tools, draw your pipeline from first contact to paid invoice. Name each stage, who handles it, what information they need and where deals tend to stall. That map is the real requirement; a CRM that does not fit it will be worked around, then abandoned.",
        ],
      },
      {
        heading: "How the common options differ",
        paragraphs: ["Each of these is a good choice for the right business. In broad terms:"],
        points: [
          "HubSpot: polished and widely used, with strong sales and marketing tools and a large integration marketplace. Costs grow with seats and higher tiers.",
          "GoHighLevel: popular with agencies and local service businesses. It puts CRM, funnels, SMS and email, booking and reviews in one place, and agencies can white-label it.",
          "Zoho CRM: flexible and often cost-effective, and part of a wider suite of business apps for accounting, support and more.",
          "A custom CRM: fits an unusual process exactly and has no per-seat fees, but you own its upkeep. It makes sense when the process is your edge, or when off-the-shelf tools force constant workarounds.",
        ],
      },
      {
        heading: "Count the integrations that matter",
        paragraphs: [
          "List the tools the CRM must talk to: email and calendar, phone and SMS, website forms, payments and accounting. Check which connect natively and which need an automation platform such as n8n, Make or Zapier in between. The tool that connects cleanly to your essentials usually beats the one with the longest feature list.",
        ],
      },
      {
        heading: "Automate the follow-ups first",
        paragraphs: [
          "The quickest win from any CRM is speed: an instant reply to a new enquiry, a task for the right person, a reminder when a lead goes untouched, and next steps that start automatically when a deal changes stage. Get those running before building anything elaborate.",
        ],
      },
      {
        heading: "Plan the move",
        paragraphs: [
          "Clean the data before importing it: remove duplicates, agree on field names and decide what history is worth bringing. Keep the old system read-only for a while, train the team on their daily tasks rather than every feature, and check in after the first week, when habits form.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is GoHighLevel or HubSpot better for a small business?",
        answer:
          "It depends on the business. GoHighLevel suits service businesses and agencies that want funnels, SMS, booking and reviews in one place. HubSpot suits teams that want a widely used CRM with deep sales and marketing features and many integrations. Map your pipeline first and the better fit is usually clear.",
      },
      {
        question: "When does a custom CRM make sense?",
        answer:
          "When your process is unusual enough that off-the-shelf tools need constant workarounds, when per-seat costs become significant, or when the way you handle customers is part of your competitive edge. You take on its upkeep in return.",
      },
      {
        question: "Can you move our contacts and history from our current CRM?",
        answer:
          "Usually, yes. Most CRMs can export data or offer an API. The main work is cleaning duplicates and mapping fields so the history lands in the right place.",
      },
    ],
    services: ["crm-automation"],
    related: [
      {
        label: "Lead Desk",
        href: "https://lead-desk-e713fbcf.base44.app",
        note: "A live studio app: a mini CRM with a drag-and-drop pipeline and AI lead scoring.",
      },
      {
        label: "Pipeline Autopilot (Lab demo)",
        href: "/lab/pipeline-autopilot",
        note: "Move a deal and watch the follow-ups run.",
      },
    ],
  },
  {
    slug: "building-a-roblox-game",
    index: "09",
    category: "Games",
    title: "What goes into a polished Roblox game",
    seoTitle: "Roblox Game Development: What It Takes | Winspire Labs",
    description:
      "What goes into a Roblox game people come back to: the core loop, game feel and VFX, safe data saving, an economy players trust, and regular updates after launch.",
    summary:
      "Players decide in the first minute whether a Roblox game is worth their time. A polished experience gets the core loop, the feel and the saving right before adding more content.",
    takeaways: [
      "Make the first minute fun",
      "Save player data safely from day one",
      "Plan updates, not just a launch",
    ],
    published: "2026-12-23",
    sections: [
      {
        heading: "Start with the core loop",
        paragraphs: [
          "Every lasting game has a loop the player repeats: do something, earn something, spend it on getting better at the thing. Define it in one sentence, build it with simple grey blocks and test it with real players before any art goes in. If the loop is not fun in grey, art will not save it.",
          "Then look hard at the first minute. New players should understand what to do and enjoy doing it almost immediately.",
        ],
      },
      {
        heading: "Feel matters: animation, VFX and sound",
        paragraphs: [
          "Game feel is the difference between a swing and a satisfying hit: the animation, the impact particles, a small camera shake, the sound. It is often what players remember and share. The Roblox combat and ability clips on our Portfolio page show this layer: slashes, impacts and effects captured in game.",
        ],
      },
      {
        heading: "Systems that have to be right",
        paragraphs: ["Some systems cannot be patched later without hurting players:"],
        points: [
          "Saving player data with retries and session locking, so progress is never lost or duplicated",
          "Keeping game logic on the server and checking every request from the client, so exploiters cannot give themselves items",
          "Performance on low-end phones, where a large share of Roblox players are",
        ],
      },
      {
        heading: "An economy players trust",
        paragraphs: [
          "Game passes and developer products fund a game, but players leave when it feels pay-to-win. Balance prices and rewards so free players can progress and paying players get speed, style or convenience. Model the economy before launch: how fast currency comes in, where it goes and what stops inflation.",
        ],
      },
      {
        heading: "Launch, then keep updating",
        paragraphs: [
          "A Roblox game is a live service. Watch where players drop off, fix bugs quickly, run events and ship regular updates so there is always a reason to come back. A community space, such as a Discord server, turns players into testers and fans.",
        ],
      },
    ],
    faqs: [
      {
        question: "What language are Roblox games written in?",
        answer:
          "Luau, Roblox's version of Lua with optional typing, written in Roblox Studio. Systems such as combat, saving and economies are Luau scripts running on the server and the player's device.",
      },
      {
        question: "Can you work on an existing Roblox game?",
        answer:
          "Yes: fixing bugs, adding new systems, improving VFX and game feel, securing the game against exploits and optimising performance for phones.",
      },
      {
        question: "Do you also build Minecraft servers and plugins?",
        answer:
          "Yes. The studio builds Minecraft plugins, datapacks, mods and builds, and sets up and maintains the servers behind them.",
      },
    ],
    services: ["games-servers"],
    related: [
      {
        label: "Roblox VFX clips",
        href: "/portfolio",
        note: "Combat, ability and destruction effects captured in game, on the Portfolio page.",
      },
      {
        label: "Economy tuner (Lab demo)",
        href: "/lab/economy-tuner",
        note: "Balance a game economy and watch the effect.",
      },
      {
        label: "Medieval 3D chess",
        href: "/work/medieval-3d-chess",
        note: "A 3D browser game from the portfolio.",
      },
    ],
  },
];

export function insightBySlug(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}

/** Reading time at about 220 words a minute. */
export function readingMinutes(insight: Insight) {
  const text = [
    insight.summary,
    ...insight.sections.flatMap((section) => [...section.paragraphs, ...(section.points ?? [])]),
    ...insight.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "23 December 2026", the same on the server and in every browser. */
export function formatInsightDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${months[(month ?? 1) - 1]} ${year}`;
}
