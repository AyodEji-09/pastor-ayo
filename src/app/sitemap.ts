import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { books, mockBlogPosts } from "@/lib/data";
import { listSaleBundles } from "@/lib/saleBooks";
import { getAllPosts } from "@/sanity/queries/blogs";
import { slugify } from "@/lib/utils";

// Rebuild the sitemap hourly so new blog posts appear without a redeploy.
export const revalidate = 3600;

const STATIC_PATHS = [
  "/home",
  "/about",
  "/shop",
  "/blogs",
  "/events",
  "/bookings",
  "/support",
  "/ministry/music",
  "/ministry/marriage",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: absoluteUrl(path),
  }));

  const products = [
    ...listSaleBundles().map((b) => b.slug),
    ...books.map((b) => slugify(b.title)),
  ];
  const productPages: MetadataRoute.Sitemap = [...new Set(products)].map(
    (slug) => ({ url: absoluteUrl(`/checkout/${encodeURIComponent(slug)}`) }),
  );

  // Same source the blog pages use: Sanity, falling back to the bundled posts.
  const fetched = await getAllPosts();
  const posts = fetched.length > 0 ? fetched : mockBlogPosts;
  const postPages: MetadataRoute.Sitemap = posts
    .filter((p) => p.slug?.current)
    .map((p) => ({
      url: absoluteUrl(`/blogs/${p.slug.current}`),
      lastModified: p.publishedAt || p._createdAt,
    }));

  return [...pages, ...productPages, ...postPages];
}
