import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllLabPieces } from "@/lib/lab";

function parseSafeDate(val: string | undefined, fallback: Date): Date {
  if (!val) return fallback;
  const parsed = new Date(val);
  return isNaN(parsed.getTime()) ? fallback : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pieces = getAllLabPieces();

  const staticHubs: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const blogUrls: MetadataRoute.Sitemap = pieces.map((piece) => ({
    url: `${siteConfig.url}/blog/${piece.slug}`,
    lastModified: parseSafeDate(piece.date || undefined, now),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticHubs, ...blogUrls];
}
