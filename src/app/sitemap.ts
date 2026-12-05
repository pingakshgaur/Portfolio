import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/profile";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pingakshgaur.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${SITE_URL}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectRoutes,
  ];
}
