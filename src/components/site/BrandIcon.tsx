import {
  siAnthropic,
  siBlender,
  siGodotengine,
  siLua,
  siRoblox,
  siThreedotjs,
  siUnity,
  siClaude,
  siCloudflare,
  siDocker,
  siExpo,
  siFigma,
  siFirebase,
  siFlutter,
  siFramer,
  siGithub,
  siGraphql,
  siGooglesheets,
  siHubspot,
  siMailchimp,
  siMake,
  siMongodb,
  siMysql,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPaypal,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siReplit,
  siRive,
  siShopify,
  siStripe,
  siTailwindcss,
  siSupabase,
  siTypescript,
  siV0,
  siVercel,
  siWebflow,
  siWordpress,
  siZapier,
  siZoho,
  type SimpleIcon,
} from "simple-icons";

const brandIcons: Record<string, SimpleIcon> = {
  React: siReact,
  "React Native": siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  Claude: siClaude,
  "Claude Code": siClaude,
  Anthropic: siAnthropic,
  Supabase: siSupabase,
  PostgreSQL: siPostgresql,
  Firebase: siFirebase,
  MongoDB: siMongodb,
  MySQL: siMysql,
  Redis: siRedis,
  Prisma: siPrisma,
  GraphQL: siGraphql,
  Flutter: siFlutter,
  Expo: siExpo,
  n8n: siN8n,
  Make: siMake,
  Zapier: siZapier,
  Zoho: siZoho,
  HubSpot: siHubspot,
  "Google Sheets": siGooglesheets,
  Shopify: siShopify,
  Stripe: siStripe,
  PayPal: siPaypal,
  Mailchimp: siMailchimp,
  WordPress: siWordpress,
  Webflow: siWebflow,
  Replit: siReplit,
  v0: siV0,
  Figma: siFigma,
  Framer: siFramer,
  Rive: siRive,
  Vercel: siVercel,
  Cloudflare: siCloudflare,
  Docker: siDocker,
  GitHub: siGithub,
  "Node.js": siNodedotjs,
  "Tailwind CSS": siTailwindcss,
  "Three.js": siThreedotjs,
  Roblox: siRoblox,
  Lua: siLua,
  Godot: siGodotengine,
  Unity: siUnity,
  Blender: siBlender,
};

/**
 * A tool's logo. `mono` draws it in the surrounding text colour and hides it from screen readers,
 * for places where the tool's name is already written next to it. `hideUnknown` draws nothing
 * (instead of initials) when no logo is on file.
 */
export function BrandIcon({
  name,
  className = "size-5",
  mono = false,
  hideUnknown = false,
}: {
  name: string;
  className?: string;
  mono?: boolean;
  hideUnknown?: boolean;
}) {
  const icon = brandIcons[name];

  if (!icon) {
    if (hideUnknown) return null;
    return (
      <span
        aria-hidden
        className={`${className} grid shrink-0 place-items-center rounded bg-current/10 font-mono text-[0.5rem] font-semibold`}
      >
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <svg
      role={mono ? undefined : "img"}
      aria-label={mono ? undefined : `${name} logo`}
      aria-hidden={mono || undefined}
      viewBox="0 0 24 24"
      className={`${className} shrink-0`}
      style={mono ? undefined : { color: icon.hex === "000000" ? "currentColor" : `#${icon.hex}` }}
    >
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}
