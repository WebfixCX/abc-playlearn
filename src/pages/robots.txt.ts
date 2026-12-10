import type { APIRoute } from "astro";
import { NOINDEX } from "../data/site";

// While NOINDEX is on (preview), keep every crawler out. Flip NOINDEX in src/data/site.ts at launch.
export const GET: APIRoute = ({ site }) => {
  const body = NOINDEX
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", site).href}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
