import type { MetadataRoute } from "next";
import { guides } from "@/lib/docs";

const BASE = "https://fanimate.org";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const docs = (await guides()).map((g) => ({
    url: `${BASE}/docs/${g.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/install`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/docs`, changeFrequency: "weekly", priority: 0.8 },
    ...docs,
    { url: `${BASE}/assistant`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/whats-new`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/report`, changeFrequency: "yearly", priority: 0.4 },
  ];
}
