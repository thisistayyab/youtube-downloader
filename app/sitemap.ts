import type { MetadataRoute } from "next"

import { getSiteUrl, isIndexingAllowed } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexingAllowed()) {
    return []
  }

  return [
    {
      url: getSiteUrl().toString(),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ]
}
