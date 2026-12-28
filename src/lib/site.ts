import type { Metadata } from "next";
import shareImage from "@/assets/images/marriage2.jpg";

/**
 * Public origin of the live site, used for canonical URLs, Open Graph
 * images, the sitemap and robots.txt.
 *
 * NEXT_PUBLIC_SITE_URL wins if set. Otherwise Vercel supplies the project's
 * production domain (the custom domain when there is one), so live pages
 * never advertise localhost. BASE_URL is the checkout's existing setting.
 */
function resolveSiteUrl(): URL {
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    vercelDomain && `https://${vercelDomain}`,
    process.env.BASE_URL,
  ];
  for (const candidate of candidates) {
    if (candidate && URL.canParse(candidate)) return new URL(candidate);
  }
  return new URL("http://localhost:3000");
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "Ayodeji Anifowose";

/** Absolute URL for a site path, e.g. absoluteUrl("/about"). */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}


/** Site-wide Open Graph defaults (Next replaces, not merges, openGraph per page). */
export const baseOpenGraph: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  siteName: SITE_NAME,
  locale: "en_US",
  images: [
    {
      url: shareImage.src,
      width: shareImage.width,
      height: shareImage.height,
      alt: SITE_NAME,
    },
  ],
};

/**
 * Per-page metadata: title (run through the root title template), canonical
 * URL and matching Open Graph tags. Description is optional; without it the
 * site-wide description is used.
 */
export function pageMetadata({
  title,
  path,
  description,
}: {
  title?: string;
  path: string;
  description?: string;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      url: path,
      ...(title ? { title: `${title} | ${SITE_NAME}` } : {}),
      ...(description ? { description } : {}),
    },
  };
}
