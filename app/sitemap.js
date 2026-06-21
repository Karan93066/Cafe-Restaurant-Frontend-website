import { siteConfig } from "@/config/site";

/**
 * Next.js App Router sitemap. Returns every public route with accurate
 * priority and change-frequency values tuned for a restaurant site:
 * - Homepage: weekly (menu/hours can change)
 * - Menu/Reservations: weekly (live menu changes, booking availability)
 * - About/Gallery: monthly (stable content)
 * - Contact: yearly (address/hours rarely change)
 */
export default function sitemap() {
  const routes = [
    { path: "",            changeFrequency: "weekly",  priority: 1.0  },
    { path: "/menu",       changeFrequency: "weekly",  priority: 0.9  },
    { path: "/reservations",changeFrequency:"weekly",  priority: 0.9  },
    { path: "/about",      changeFrequency: "monthly", priority: 0.7  },
    { path: "/gallery",    changeFrequency: "monthly", priority: 0.6  },
    { path: "/contact",    changeFrequency: "yearly",  priority: 0.5  },
  ];

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date().toISOString(),
    changeFrequency,
    priority,
  }));
}
