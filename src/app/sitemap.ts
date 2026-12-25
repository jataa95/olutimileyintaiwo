import type { MetadataRoute } from "next";
import { paintings } from "@/content/paintings";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/paintings", "/about", "/enquire", ...paintings.map((p) => `/paintings/${p.slug}`)].map((path) => ({ url: new URL(path, site.url).href }));
}
