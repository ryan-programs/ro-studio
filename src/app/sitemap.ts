import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { activeCategories } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/portfolio", ...activeCategories.map((c) => `/portfolio/${c.slug}`), "/services", "/about", "/contact"];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
