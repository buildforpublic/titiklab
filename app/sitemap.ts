import type { MetadataRoute } from "next";
import { getAllInstruments, getAllTitik } from "@/lib/content";
import { SITE } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/history", "/titik", "/instruments", "/gallery", "/resources", "/about", "/perasmian"];
  const staticPages = routes.map((route) => ({
    url: `${SITE.url}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const titikPages = getAllTitik().map((t) => ({
    url: `${SITE.url}/titik/${t.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const instrumentPages = getAllInstruments().map((i) => ({
    url: `${SITE.url}/instruments/${i.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Hidden profile page (not linked from the site UI); canonical host is www.
  const profilePage = {
    url: `${SITE.url}/people/rashad`,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  };

  const bfpPage = {
    url: `${SITE.url}/build-for-public`,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  };

  return [...staticPages, ...titikPages, ...instrumentPages, profilePage, bfpPage];
}
