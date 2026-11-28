import type { MetadataRoute } from "next";
import { ALL_DOC_ITEMS } from "@/lib/docs";
import { siteConfig } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...ALL_DOC_ITEMS.map((item) => ({
      url: `${baseUrl}${item.href}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  return routes;
}
