import { ShaderField } from "@/components/fx/ShaderField";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LabelDecode } from "@/components/site/LabelDecode";
import { ROUTE_KEY } from "@/lib/routeTransition";
import { RouteTransition } from "@/components/site/RouteTransition";
import { SiteExperience } from "@/components/site/SiteExperience";
import { site } from "@/config/site";

function NotFoundComponent() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink px-5 text-ink-foreground">
      <ShaderField colors={["#2563ff", "#06b6d4", "#1e3a8a"]} intensity={0.45} />
      <span aria-hidden className="grid-faint absolute inset-0 opacity-20" />
      <div className="relative w-full max-w-3xl border-y border-ink-border py-12 text-center md:py-16">
        <p className="mono-label text-chrome">Error / System path unavailable</p>
        <h1 className="mt-6 font-display text-[clamp(7rem,24vw,15rem)] font-semibold leading-[0.72] tracking-[-0.08em] text-ink-foreground">
          404
        </h1>
        <h2 className="display-md mt-10 text-ink-foreground">System couldn't find this page.</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-muted md:text-base">
          The route may have moved, changed or never existed. Return to the studio homepage to
          continue.
        </p>
        <div className="mt-8">
          <Link to="/" className="btn-base btn-ink">
            Return home →
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: site.name },
      { name: "description", content: site.description },
      { name: "author", content: site.name },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.name },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Marcellus&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/brand/logo-symbol.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/brand/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/brand/favicon-16.png", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/brand/icon-192.png", sizes: "192x192" },
    ],
    scripts: [
      {
        // Returning visitors (or reduced motion) get the quick loader wipe from the first paint.
        // Arriving through a page transition, the closed loader also shows the destination's
        // name and the seam, carried over from the page that was left (see RouteTransition). The
        // stamp only counts for the page it names, for a few seconds; RouteTransition clears it.
        children: `try{var s=sessionStorage,c='';if(s.getItem('winspire-intro-seen')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches){c+='.site-loader-hud,.site-loader-cube,.site-loader-wordmark{display:none!important}'}var r=JSON.parse(s.getItem('${ROUTE_KEY}')||'null');if(r&&Date.now()-r.t<8000&&String(r.path).split('#')[0]===location.pathname){var q=function(v){return '"'+String(v).replace(/[^A-Za-z0-9 \\/#&._-]/g,'').slice(0,60)+'"'};c+=':root{--route-label:'+q(r.label)+';--route-path:'+q(r.path)+'}.site-loader-route-arrival{display:flex!important}.site-loader .route-seam{display:block!important}'}if(c){var e=document.createElement('style');e.textContent=c;document.head.appendChild(e)}}catch(e){}`,
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteExperience />
      <LabelDecode />
      <RouteTransition />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
