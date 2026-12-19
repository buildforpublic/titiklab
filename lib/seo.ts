import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const OG_IMAGE = "/media/gallery/titiklab-hero-ensemble.png";

/** Per-route metadata: own title/description, self canonical, Open Graph and Twitter tags. */
export function pageMeta(opts: { title: string; description: string; path: string }): Metadata {
  const url = `${SITE.url}${opts.path}`;
  const fullTitle = `${opts.title} — ${SITE.name}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: fullTitle,
      description: opts.description,
      url,
      images: [{ url: OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: [OG_IMAGE],
    },
  };
}
