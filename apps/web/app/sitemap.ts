import type { MetadataRoute } from "next";
import { apiFetch } from "@/lib/api";
import { siteConfig } from "@/lib/config";
import type { Board, Paginated } from "@/lib/types";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/boards`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/classes`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/subjects`, changeFrequency: "daily", priority: 0.8 },
    { url: `${siteConfig.url}/login`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.url}/register`, changeFrequency: "yearly", priority: 0.3 },
  ];

  try {
    const boards = await apiFetch<Paginated<Board>>(
      "/boards?pageSize=100",
      { revalidate: 3600 }
    );
    for (const b of boards.items) {
      base.push({
        url: `${siteConfig.url}/boards/${b.slug}`,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  } catch {
    /* API may be down at build time – degrade gracefully */
  }

  return base;
}
