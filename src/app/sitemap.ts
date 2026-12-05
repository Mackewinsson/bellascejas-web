import type { MetadataRoute } from "next";
import { getSiteUrl, marketingPathsForSitemap } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();
  return marketingPathsForSitemap().map((path) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/reservar") ? 0.9 : 0.7,
  }));
}