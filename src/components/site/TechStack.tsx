import { Section } from "./primitives";
import { BrandIcon } from "./BrandIcon";

const groups = [
  { label: "Build", items: ["React", "Next.js", "React Native", "Flutter"] },
  { label: "AI", items: ["OpenAI", "Claude", "Vapi", "Retell"] },
  { label: "Data", items: ["Supabase", "PostgreSQL", "Firebase"] },
  { label: "Automate", items: ["n8n", "Make", "Zapier"] },
  { label: "Business", items: ["Zoho", "HubSpot", "GoHighLevel", "Shopify"] },
  { label: "Ship", items: ["Vercel", "Docker", "AWS"] },
  { label: "AI builders", items: ["Lovable", "Base44", "Replit", "Bolt", "v0", "Claude Code"] },
];

export function TechStack() {
  return (
    <Section id="stack">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="eyebrow">Technology / WL-STACK</p>
          <h2 className="display-lg mt-3">
            Tools change.
            <br />
            The standard doesn't.
          </h2>
        </div>
        <span className="mono-label hidden shrink-0 sm:block">STACK</span>
      </div>

      <dl className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div
            key={g.label}
            className="group bg-background p-6 transition-colors hover:bg-surface md:p-8"
          >
            <dt className="mono-label text-accent-foreground">{g.label}</dt>
            <dd className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
              {g.items.map((i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
                >
                  <BrandIcon name={i} className="size-4" />
                  {i}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
