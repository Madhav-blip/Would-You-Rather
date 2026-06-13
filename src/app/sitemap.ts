import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/data/categories";
import { QUESTIONS } from "@/data/questions";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wouldyourather.game";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/daily-challenge`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/category/${cat.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const questionRoutes: MetadataRoute.Sitemap = QUESTIONS.map((q) => ({
    url: `${SITE_URL}/would-you-rather/${q.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...questionRoutes];
}
