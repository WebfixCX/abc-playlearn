// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Final domain. Until the client approves the redesign the site runs on a Vercel preview with noindex.
export default defineConfig({
  site: "https://abc.org.pl",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "pl", locales: { pl: "pl-PL", en: "en-GB" } },
    }),
  ],
});
