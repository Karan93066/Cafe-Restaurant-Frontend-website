import { siteConfig } from "@/config/site";

/**
 * Builds a complete Next.js Metadata object for a given page, merging
 * page-specific values on top of the site-wide defaults defined in
 * config/site.js.
 *
 * Usage in any page.js:
 *
 *   import { buildMetadata } from "@/lib/metadata";
 *   export const metadata = buildMetadata({
 *     title: "Reserve a Table",
 *     description: "...",
 *     path: "/reservations",
 *   });
 *
 * @param {object} opts
 * @param {string} opts.title       - Page-level title (inserted into `%s | Site Name` template)
 * @param {string} opts.description - Page-level meta description
 * @param {string} opts.path        - Absolute path, e.g. "/menu" (no trailing slash)
 * @param {string} [opts.image]     - Optional OG image URL override
 */
export function buildMetadata({ title, description, path = "", image }) {
  const canonicalUrl = `${siteConfig.url}${path}`;
  const ogImage = image || siteConfig.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: canonicalUrl,
      title: `${title} | ${siteConfig.name}`,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [ogImage],
      creator: siteConfig.twitterHandle,
      site: siteConfig.twitterHandle,
    },
  };
}

/**
 * Builds a <script type="application/ld+json"> compatible JSON string
 * for a given schema object or array of schema objects.
 */
export function jsonLdScript(schema) {
  return JSON.stringify(schema);
}
