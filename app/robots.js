import { siteConfig } from "@/config/site";

/**
 * Next.js App Router robots.txt generator.
 * Allows all crawlers full access except internal API routes,
 * and explicitly declares the sitemap URL.
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/static/"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
