import { BlurWords } from "@/components/fx/BlurWords";
import { Suspense, type CSSProperties } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, Plus } from "lucide-react";
import { BrandIcon } from "@/components/site/BrandIcon";
import { ShaderField } from "@/components/fx/ShaderField";
import { ImageShowcase } from "@/components/fx/ImageShowcase";
import { Model3D } from "@/components/fx/Model3D";
import { fullBleedSamples, sampleComponents } from "@/components/lab/registry";
import { GuideCard } from "@/components/site/GuideCard";
import { insights } from "@/data/insights";
import { labSample } from "@/data/lab";
import { portfolioProjects } from "@/data/portfolio";
import { services, type Service } from "@/data/services";
import { serviceShots } from "@/lib/serviceShots";

const steps = ["Discover", "Plan", "Build", "Test", "Launch"];

export function ServiceDetail({ service }: { service: Service }) {
  const sample = labSample(service.sample);
  const Sample = sampleComponents[service.sample];
  const fullBleed = fullBleedSamples.has(service.sample);
  const related = service.related
    .map((slug) => portfolioProjects.find((project) => project.slug === slug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
  const others = services.filter((item) => item.slug !== service.slug);
  const guides = insights.filter((insight) => insight.services.includes(service.slug)).slice(0, 3);
  const vars = { "--svc": service.color, "--svc-2": service.partner } as CSSProperties;
  const longestWord = Math.max(...service.name.split(/\s+/).map((word) => word.length));

  return (
    <div className="service-page" style={vars}>
      <section className="service-hero relative overflow-hidden bg-ink text-ink-foreground">
        <ShaderField colors={["#2563ff", "#06b6d4", "#1e3a8a"]} intensity={0.45} />
        <span aria-hidden className="service-hero-line absolute top-0 bottom-0 left-0 w-1.5" />
        <div className="container-x relative grid min-h-[calc(100svh-4rem)] items-center gap-10 pt-28 pb-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pt-24">
          <div className="service-hero-copy min-w-0">
            <a
              href="/services"
              className="mono-label inline-flex min-h-11 items-center gap-2 text-ink-muted hover:text-ink-foreground"
            >
              <ArrowLeft aria-hidden className="size-3.5" /> All services
            </a>
            <p className="mt-6 flex flex-wrap items-center gap-3">
              <span className="service-pill">
                {service.index} · {service.mode}
              </span>
              <span className="mono-label text-ink-muted">Winspire Labs service line</span>
            </p>
            <h1
              className="service-title mt-6"
              style={{ "--longest": longestWord } as CSSProperties}
            >
              <BlurWords>{service.name}</BlurWords>
            </h1>
            <p className="service-tagline mt-5">{service.tagline}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
              {service.intro}
            </p>
            <ul className="mt-7 grid gap-2.5">
              {service.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-center gap-3 text-sm md:text-base">
                  <span className="service-tick grid size-6 shrink-0 place-items-center rounded-full">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="/#contact" className="service-cta btn-base" data-magnetic>
                Start a {service.name.toLowerCase()} project{" "}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
              <a
                href="#sample"
                className="btn-base border border-white/20 text-ink-foreground hover:border-white/50"
              >
                Play the sample <ArrowDown aria-hidden className="size-4" />
              </a>
            </div>
          </div>
          <div className="relative h-[22rem] sm:h-[28rem] lg:h-[36rem]">
            <span aria-hidden className="service-orbit absolute inset-[8%] rounded-full" />
            {service.device ? (
              <Model3D
                model={service.device}
                colors={["#5b8cff", "#06b6d4", "#ffffff"]}
                image={service.image}
                className="absolute inset-0"
              />
            ) : (
              <ImageShowcase
                shots={serviceShots(service)}
                caption={`winspirelabs / lab / ${service.sample}`}
                className="absolute inset-0"
              />
            )}
          </div>
        </div>
      </section>

      <div
        aria-hidden
        className="service-stack overflow-hidden border-b border-border bg-background py-5"
      >
        <div className="service-stack-track flex w-max items-center gap-10">
          {[...service.stack, ...service.stack, ...service.stack, ...service.stack].map(
            (item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-3 text-lg font-semibold text-muted-foreground"
              >
                <BrandIcon name={item} className="size-6" /> {item}
              </span>
            ),
          )}
        </div>
      </div>

      <section aria-labelledby="deliverables-title" className="bg-background">
        <div className="container-x py-20 md:py-28">
          <p className="mono-label">What's included</p>
          <h2 id="deliverables-title" className="display-lg mt-4 max-w-3xl">
            <BlurWords>
              Everything this takes, <span className="text-primary">handled.</span>
            </BlurWords>
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  data-tilt
                  className="service-card relative overflow-hidden rounded-3xl border border-border bg-card p-6"
                >
                  <span className="service-icon grid size-12 place-items-center rounded-2xl">
                    <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                  </span>
                  <p className="mt-6 font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  <span
                    aria-hidden
                    className="service-card-glow pointer-events-none absolute inset-0"
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        id="sample"
        aria-labelledby="sample-title"
        className="scroll-mt-16 border-y border-border bg-surface"
      >
        <div className="container-x flex flex-col gap-4 pt-20 md:flex-row md:items-end md:justify-between md:pt-28">
          <div>
            <p className="mono-label">Playable studio sample</p>
            <h2 id="sample-title" className="display-lg mt-4">
              <BlurWords>
                Don't take our word.
                <br />
                <span className="text-primary">Try it.</span>
              </BlurWords>
            </h2>
          </div>
          {sample ? (
            <div className="max-w-sm">
              <p className="text-sm font-semibold">{sample.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{sample.tagline}</p>
              <a
                href={`/lab/${sample.slug}`}
                className="mono-label mt-3 inline-flex items-center gap-2 hover:text-foreground"
              >
                Open in the Lab <ArrowUpRight aria-hidden className="size-3.5" />
              </a>
            </div>
          ) : null}
        </div>
        {Sample ? (
          fullBleed ? (
            <div className="mt-12">
              <Suspense
                fallback={
                  <div className="mono-label grid min-h-96 place-items-center">Loading sample…</div>
                }
              >
                <Sample />
              </Suspense>
            </div>
          ) : (
            <div className="container-x py-12 md:py-16">
              <Suspense
                fallback={
                  <div className="mono-label grid min-h-96 place-items-center">Loading sample…</div>
                }
              >
                <Sample />
              </Suspense>
            </div>
          )
        ) : null}
      </section>

      {related.length ? (
        <section aria-labelledby="related-title" className="bg-background">
          <div className="container-x py-20 md:py-28">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 id="related-title" className="display-lg">
                <BlurWords>
                  Projects like this,
                  <br />
                  <span className="text-primary">shipped.</span>
                </BlurWords>
              </h2>
              <a href="/portfolio" className="btn-base btn-outline">
                Full portfolio <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {related.map((project) => {
                const image = project.image?.src ?? project.screenshots?.[0]?.src;
                return (
                  <li key={project.slug}>
                    <a
                      href={project.caseStudyHref ?? `/portfolio#${project.slug}`}
                      data-tilt
                      data-cursor-label="View"
                      className="lab-card group block overflow-hidden rounded-3xl border border-border bg-card"
                    >
                      <div className="relative aspect-[16/11] overflow-hidden bg-ink">
                        {image ? (
                          <img
                            src={image}
                            alt={
                              project.image?.alt ?? project.screenshots?.[0]?.alt ?? project.title
                            }
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <span className="service-related-fallback absolute inset-0 grid place-items-center font-brand text-2xl text-ink-foreground">
                            {project.title.split(" — ")[0]}
                          </span>
                        )}
                        <span
                          aria-hidden
                          className="lab-card-glare pointer-events-none absolute inset-0"
                        />
                      </div>
                      <div className="p-5">
                        <p className="mono-label">{project.category}</p>
                        <h3 className="mt-2 text-lg leading-snug font-semibold">{project.title}</h3>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      <section
        aria-labelledby="steps-title"
        className="relative overflow-hidden bg-ink text-ink-foreground"
      >
        <ShaderField colors={["#2563ff", "#1e3a8a", "#0b1020"]} intensity={0.35} />
        <div className="container-x relative py-20 md:py-28">
          <p className="mono-label text-ink-muted">How it runs</p>
          <h2 id="steps-title" className="display-lg mt-4 text-ink-foreground">
            <BlurWords>
              From idea to <span className="text-chrome">shipped.</span>
            </BlurWords>
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {steps.map((step, index) => (
              <li
                key={step}
                className="service-step rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm"
              >
                <p className="font-mono text-xs text-[color:var(--svc)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-lg font-semibold">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="bg-background">
        <div className="container-x grid gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <h2 id="faq-title" className="display-lg">
            <BlurWords>
              Questions people
              <br />
              ask <span className="text-primary">first.</span>
            </BlurWords>
          </h2>
          <div className="divide-y divide-border border-y border-border">
            {service.faqs.map((faq) => (
              <details key={faq.q} className="service-faq group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold md:text-lg">
                  {faq.q}
                  <Plus
                    aria-hidden
                    className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {guides.length ? (
        <section aria-labelledby="service-guides" className="border-t border-border bg-background">
          <div className="container-x py-16 md:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mono-label text-primary">From Insights</p>
                <h2 id="service-guides" className="display-md mt-4">
                  Read before you start
                </h2>
              </div>
              <a href="/insights#guides" className="btn-base btn-outline">
                All guides <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
            <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {guides.map((insight) => (
                <li key={insight.slug}>
                  <GuideCard insight={insight} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="other-services" className="border-t border-border bg-surface">
        <div className="container-x py-16 md:py-20">
          <h2 id="other-services" className="display-md">
            Need something else?
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((item) => (
              <li key={item.slug}>
                <a
                  href={`/services/${item.slug}`}
                  className="service-line-link group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-4"
                  style={{ "--line": item.color } as CSSProperties}
                >
                  <span className="flex items-center gap-3">
                    <span aria-hidden className="size-3 rounded-full bg-[color:var(--line)]" />
                    <span className="font-mono text-xs text-muted-foreground">{item.index}</span>
                    <span className="text-sm font-semibold">{item.name}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
