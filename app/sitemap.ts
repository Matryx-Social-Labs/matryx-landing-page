import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// The company site is one page. The pitch is deliberately absent: it lives on
// its own host, behind a gate, and is noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 }];
}
