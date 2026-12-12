import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// Builds /robots.txt: the note that tells search engines what they may crawl.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Behind-the-scenes pages that shouldn't show up in search results
      disallow: ["/api/", "/studio", "/design-system"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
