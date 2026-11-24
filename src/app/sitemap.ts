import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllProjects, getAllLabPieces } from "@/lib/lab";
import { getAllProjectSlugs } from "@/data/projects";
import { LAB_EXPERIMENTS } from "@/data/lab-experiments";

function parseSafeDate(val: string | undefined, fallback: Date): Date {
  if (!val) return fallback;
  const parsed = new Date(val);
  return isNaN(parsed.getTime()) ? fallback : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projects = getAllProjects();
  const pieces = getAllLabPieces();
  const caseStudySlugs = getAllProjectSlugs();

  // 1. Primary Core Hubs
  const staticHubs: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteConfig.url}/labs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteConfig.url}/projects`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/lab`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // 2. The 24 Verified Lab Experiments
  const experimentUrls: MetadataRoute.Sitemap = LAB_EXPERIMENTS.map((exp) => ({
    url: `${siteConfig.url}/labs/${exp.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // 3. Project Case Studies (e.g. /projects/aeon, /projects/sih)
  const caseStudyUrls: MetadataRoute.Sitemap = caseStudySlugs
    .filter((slug) => slug !== "ashi")
    .map((slug) => ({
      url: `${siteConfig.url}/projects/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    }));

  // 4. Blog Posts
  const blogUrls: MetadataRoute.Sitemap = pieces.map((piece) => ({
    url: `${siteConfig.url}/blog/${piece.slug}`,
    lastModified: parseSafeDate(piece.date || undefined, now),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // 5. Legacy Lab Project Hubs
  const projectUrls: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${siteConfig.url}/lab/${p.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticHubs,
    ...experimentUrls,
    ...caseStudyUrls,
    ...blogUrls,
    ...projectUrls,
  ];
}
