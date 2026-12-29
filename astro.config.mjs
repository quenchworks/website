import { defineConfig } from "astro/config";
import { SAME_CATEGORY } from "./src/data/category-names.mjs";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import astroExpressiveCode from "astro-expressive-code";
import { catalogRefs } from "./src/data/catalog-refs.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://quench-works.com",
  // the compressor drops the line break between text and the next inline tag ("and506")
  compressHTML: false,
  // i18n scaffold: `en` is the default and stays at the root (no prefix), so
  // every existing route keeps working unchanged. `ar` (RTL) and `es` live
  // under /ar and /es.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ar", "es"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // Docs MDX shortcodes (Steps, Notice, Tabs, ...) are provided to each page
    // via the native <Content components={shortcodes} /> prop in
    // src/pages/**/docs/[...slug].astro, see src/components/shortcodes/index.ts.
    // (Replaced astro-auto-import, which doesn't support Astro 7.)
    // Expressive Code must precede mdx() so it can pre-process fenced code
    // blocks before MDX compiles each page. Config lives in ec.config.mjs.
    astroExpressiveCode(),
    mdx(),
    // hreflang alternates in the sitemap, mirroring the i18n config above.
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", ar: "ar", es: "es" },
      },
    }),
  ],
  // Prefetch internal links on hover so navigation across the catalog feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  // The combined /catalog section is retired in favour of dedicated /charts + /images.
  // Keep old links alive: /catalog -> /charts, and per-app /catalog/<slug> -> /charts/<slug>.
  redirects: {
    // two names for one category became one (2026-12-23)
    ...Object.fromEntries(Object.entries(SAME_CATEGORY).flatMap(([was, now]) => {
      const slug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return ["", "/ar", "/es"].flatMap((l) => (was === "Base image" ? ["images"] : ["images", "charts"]).map((k) => [`${l}/${k}/category/${slug(was)}`, `${l}/${k}/category/${slug(now)}`]));
    })),
    // Calico 3.33 runs these from calico/calico; their images stopped at 3.32 (2026-12-29)
    ...Object.fromEntries(["cni", "csi", "key-cert-provisioner", "kube-controllers", "node-driver-registrar", "pod2daemon-flexvol", "typha"].flatMap((n) =>
      ["", "/ar", "/es"].map((l) => [`${l}/images/calico-${n}`, `${l}/images/calico-calico`]))),
    // "Datastore" was only the fallback category of charts with no image row (2026-12-22).
    "/charts/category/datastore": "/charts",
    "/ar/charts/category/datastore": "/ar/charts",
    "/catalog": "/charts",
    "/catalog/[slug]": "/charts/[slug]",
    // The combined /runtimes section is retired in favour of dedicated /images.
    "/runtimes": "/images",
    "/runtimes/[slug]": "/images/[slug]",
    // The bare /api lands on the docs.
    "/api": "/api/docs",
    // The bespoke Bitnami page is now one of the data-driven /alternative/<vendor>
    // pages; keep the old URL (and its localized variants) alive, each to its
    // own locale's vendor page.
    "/bitnami-alternative": "/alternative/bitnami",
    "/ar/bitnami-alternative": "/ar/alternative/bitnami",
    "/es/bitnami-alternative": "/es/alternative/bitnami",
    // unthrottle now lives under /projects.
    "/unthrottle": "/projects/unthrottle",
    "/ar/unthrottle": "/ar/projects/unthrottle",
    "/es/unthrottle": "/es/projects/unthrottle",
  },
  vite: {
    plugins: [catalogRefs(), tailwindcss()],
    ssr: {
      external: ["@xt0rted/expressive-code-file-icons"],
    },
  },
});
