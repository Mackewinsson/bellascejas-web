import type { MetadataRoute } from "next";
import { AI_CRAWLER_USER_AGENTS, getSiteUrl } from "@/lib/seo";

const DISALLOW = ["/admin/", "/api/"];

function publicRules(userAgent: string) {
  return {
    userAgent,
    allow: "/" as const,
    disallow: DISALLOW,
  };
}

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      publicRules("*"),
      ...AI_CRAWLER_USER_AGENTS.map((ua) => publicRules(ua)),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}