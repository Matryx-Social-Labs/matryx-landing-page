import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// AI and search crawlers are welcome on the company page. /pitch only
// redirects to the gated, noindex subdomain, and /api is form posts.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/pitch"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
