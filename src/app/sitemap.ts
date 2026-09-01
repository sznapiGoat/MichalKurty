import type { MetadataRoute } from "next";
import { site, nav } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const priorities: Record<string, number> = {
    "/vodoinstalace": 0.9,
    "/topeni-a-kotle": 0.9,
    "/tepelna-cerpadla": 0.9,
    "/cenik": 0.7,
    "/kontakt": 0.7,
    "/reference": 0.6,
    "/o-nas": 0.6,
  };

  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...nav.map((item) => ({
      url: `${site.url}${item.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: priorities[item.href] ?? 0.5,
    })),
  ];
}
