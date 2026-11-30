import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** Search and AI-search crawlers are welcome (list from CLAUDE.md). Service URLs are closed. */
const BOTS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
];
const DISALLOW = ["/api/", "/keystatic", "/en/ui", "/et/ui", "/ru/ui"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: BOTS, allow: "/", disallow: DISALLOW },
      { userAgent: "*", allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
