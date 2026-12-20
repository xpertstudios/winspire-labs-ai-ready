// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// True only for Vercel builds of a branch other than main (the staging review build). Drafts in
// src/data/portfolio.ts show there and in development; the live build from main never has them.
const stagingBuild =
  process.env["VERCEL"] === "1" && process.env["VERCEL_GIT_COMMIT_REF"] !== "main";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    define: { __STAGING_BUILD__: JSON.stringify(stagingBuild) },
  },
});
