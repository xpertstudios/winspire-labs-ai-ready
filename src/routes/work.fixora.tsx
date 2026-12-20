import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { FinalCta } from "@/components/site/FinalCta";
import { Tags } from "@/components/site/primitives";
import { FixoraPhones, Phone, fixoraScreens } from "@/components/site/FixoraVisual";
import { portfolioProjects } from "@/data/portfolio";
import { absoluteSiteUrl } from "@/config/site";
import { caseStudyScript } from "@/lib/seo";

const title = "Fixora — Home Services Booking App | Winspire Labs";
const description =
  "Case study: Fixora, a mobile-first home services booking prototype built with Base44 by Winspire Labs.";
const pageUrl = absoluteSiteUrl("/work/fixora");
const project = portfolioProjects.find((p) => p.slug === "fixora")!;

export const Route = createFileRoute("/work/fixora")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: pageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [caseStudyScript("fixora")],
  }),
  component: FixoraCaseStudy,
});

const flow = [
  { ...fixoraScreens.home, label: "01 / Discover services" },
  { ...fixoraScreens.detail, label: "02 / Service details" },
  { ...fixoraScreens.book, label: "03 / Select date & time" },
  { ...fixoraScreens.bookings, label: "04 / Manage bookings" },
];

function Block({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 border-t border-border py-12 md:grid-cols-[14rem_1fr] md:py-16">
      <p className="mono-label">
        {index} / {label}
      </p>
      <div className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
        {children}
      </div>
    </div>
  );
}

function FixoraCaseStudy() {
  const [enlarged, setEnlarged] = useState<(typeof flow)[number] | null>(null);
  const next = portfolioProjects.find((p) => p.slug === "lab-habit-app");

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-ink text-ink-foreground">
          <span aria-hidden className="grid-faint absolute inset-0 opacity-30" />
          <div className="container-x relative grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <Link
                to="/portfolio"
                className="mono-label inline-flex items-center gap-2 text-ink-muted hover:text-primary"
              >
                <ArrowLeft aria-hidden className="size-3.5" /> Portfolio
              </Link>
              <p className="mono-label mt-8 text-primary">{project.category}</p>
              <h1 className="display-lg mt-4 text-balance">Fixora — Home Services Booking App</h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted md:text-lg">
                {project.description}
              </p>
              <dl className="mt-8 grid max-w-md grid-cols-2 gap-4 font-mono text-[0.65rem] uppercase tracking-[0.12em]">
                <div>
                  <dt className="text-ink-muted">Status</dt>
                  <dd className="mt-1">{project.status}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Technology</dt>
                  <dd className="mt-1">{project.tags.join(" · ")}</dd>
                </div>
              </dl>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-ink mt-9"
              >
                Live Demo <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            <div className="group">
              <FixoraPhones eager />
            </div>
          </div>
        </section>

        <section className="section-y">
          <div className="container-x">
            <Block index="01" label="Overview">
              Fixora is a home services booking app. Users browse categories like cleaning, plumbing
              and electrical work, open a service to see what's included and who provides it, pick a
              date and time slot, and keep track of upcoming and completed bookings — all in a
              mobile-first interface.
            </Block>
            <Block index="02" label="The Challenge">
              Booking home services is often scattered across calls, messages and forms. The goal
              was to make discovering and booking a service simple and convenient, in a few clear
              steps on a phone.
            </Block>
            <Block index="03" label="The Solution">
              A mobile-first interface with service discovery, step-by-step booking, appointment
              summaries and booking management — with clear categories, a focused calendar and
              time-slot picker, and a bookings view separating upcoming from completed services.
            </Block>
          </div>
        </section>

        <section className="section-y bg-surface">
          <div className="container-x">
            <p className="mono-label">04 / App Experience</p>
            <h2 className="display-md mt-4">Real screens, real flow.</h2>
            <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
              {flow.map((s) => (
                <li key={s.label} className="rounded-xl bg-ink p-4 md:p-5">
                  <button
                    type="button"
                    onClick={() => setEnlarged(s)}
                    aria-label={`Enlarge screenshot: ${s.label}`}
                    className="block w-full rounded-[1.6rem] transition-transform duration-500 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none"
                  >
                    <Phone src={s.src} alt={s.alt} label={s.label} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-y">
          <div className="container-x">
            <Block index="05" label="Development Approach">
              Fixora was prototyped in Base44, which let us move quickly from idea to a working,
              clickable app. We then refined the responsive interface — spacing, typography,
              navigation and booking steps — so the flow feels natural on a phone.
            </Block>
            <Block index="06" label="Technology">
              <Tags items={["Base44", "Mobile-First Web Design", "Interactive Prototyping"]} />
            </Block>
            <Block index="07" label="Prototype Scope">
              This is an interactive prototype. Service providers, prices, offers and bookings shown
              are sample data. It does not process real payments, verify providers, or run as a live
              business, and it is not published on the app stores.
            </Block>

            <div className="flex flex-col gap-4 border-t border-border pt-12 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-outline"
              >
                Live Demo <ArrowUpRight aria-hidden className="size-4" />
              </a>
              {next ? (
                <a
                  href={next.caseStudyHref ?? `/portfolio#${next.slug}`}
                  className="group mono-label inline-flex items-center gap-2 hover:text-primary"
                >
                  Next project: {next.title}
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 transition-transform group-hover:translate-x-1"
                  />
                </a>
              ) : null}
            </div>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />

      {enlarged ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlarged.label}
          onClick={() => setEnlarged(null)}
          onKeyDown={(e) => e.key === "Escape" && setEnlarged(null)}
          className="fixed inset-0 z-50 grid place-items-center bg-ink/90 p-6"
        >
          <button
            type="button"
            autoFocus
            className="absolute top-5 right-5 mono-label text-ink-foreground"
            onClick={() => setEnlarged(null)}
          >
            Close ✕
          </button>
          <img src={enlarged.src} alt={enlarged.alt} className="max-h-[88vh] w-auto rounded-2xl" />
        </div>
      ) : null}
    </>
  );
}
