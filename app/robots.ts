import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/local-seo"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin", "/dashboard", "/auth/", "/medarbejder", "/kunde", "/t/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
