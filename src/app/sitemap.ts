import type { MetadataRoute } from "next";
import { localePath, locales } from "@/content";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}${localePath[l]}`]));
  return locales.map((l) => ({
    url: `${siteUrl}${localePath[l]}`,
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
