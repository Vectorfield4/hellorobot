// @ts-check
import { writeFile } from "node:fs/promises";
import path from "node:path";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import stylex from "@stylexjs/unplugin/vite";
import { defineConfig } from "astro/config";

// @astrojs/sitemap writes sitemap-index.xml + sitemap-N.xml, but nothing
// points search engines at them: robots.txt is emitted here, after the build.
/** @returns {import('astro').AstroIntegration} */
const robotsIntegration = () => ({
  name: "robots-txt",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const configuredSite = new URL(process.env.PUBLIC_SITE_URL ?? "https://hellorobot.ru");
      const baseUrl = configuredSite.href.endsWith("/")
        ? configuredSite.href
        : `${configuredSite.href}/`;
      const robotsContent = `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", baseUrl).href}\n`;
      await writeFile(new URL("robots.txt", dir), robotsContent, "utf-8");
    },
  },
});

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? "https://hellorobot.ru",
  trailingSlash: "never",
  // The home page is the news index, so the old list route collapses into it.
  redirects: {
    "/news": "/",
  },
  integrations: [react(), sitemap(), robotsIntegration()],
  build: {
    // Keep page CSS as external, render-blocking assets: StyleX appends its
    // collected rules to the shared layout stylesheet during the build, and
    // inlining would drop them from the first paint.
    inlineStylesheets: "never",
  },
  i18n: {
    defaultLocale: "ru",
    locales: ["ru"],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [
      stylex({
        useCSSLayers: true,
        // In dev the stylesheet link below is the source of truth (blocking, so
        // no flash of unstyled cards); css-only serves the HMR cache-bust shim.
        devMode: "css-only",
        // The babel plugin resolves theme imports (`*.stylex.ts`) itself, and it
        // accepts only absolute paths or the `/ROOT/` marker. A plain `./src/*`
        // alias sends it looking for `src/...` next to the importing file, so
        // every `@/shared/design/tokens.stylex` import would fail to resolve.
        aliases: {
          "@/*": ["/ROOT/src/*"],
          "@": ["/ROOT/src"],
        },
        unstable_moduleResolution: {
          type: "commonJS",
          rootDir: process.cwd(),
        },
      }),
    ],
    resolve: {
      alias: {
        "@": new URL("./src", import.meta.url).pathname,
        ...(process.env.DATA_SERVICE_SNAPSHOT_DIR
          ? {
              [path.resolve("scripts/sources.json")]: path.resolve(
                process.env.DATA_SERVICE_SNAPSHOT_DIR,
                "sources.json",
              ),
              [path.resolve("src/shared/data/posts.snapshot.json")]: path.resolve(
                process.env.DATA_SERVICE_SNAPSHOT_DIR,
                "posts.snapshot.json",
              ),
              [path.resolve("src/shared/data/products.snapshot.json")]: path.resolve(
                process.env.DATA_SERVICE_SNAPSHOT_DIR,
                "products.snapshot.json",
              ),
            }
          : {}),
      },
    },
  },
});
