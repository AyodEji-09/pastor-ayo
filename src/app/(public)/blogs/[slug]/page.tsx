import type { Metadata } from "next";
import { cache } from "react";
import { ArrowLeft, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { urlFor } from "@/sanity/client";
import {
  getPostBySlug,
  BlogPost as BlogPostType,
} from "@/sanity/queries/blogs";
import { mockBlogPosts } from "@/lib/data";
import { pageMetadata } from "@/lib/site";
import { PortableTextRenderer } from "@/app/components/ui/PortableTextRenderer";
import { Badge } from "@/components/ui/badge";
// Direct import: from a server component, "antd" would ship the whole library.
import Avatar from "antd/es/avatar";
import { UserOutlined } from "@ant-design/icons";
// import AdPlaceholder from "@/app/components/AdPlaceholder";
// import BundlesCarousel from "@/app/components/BundlesCarousel";

// This function generates static pages at build time
export async function generateStaticParams() {
  // In a real app, you would fetch all post slugs from your CMS
  return mockBlogPosts.map((post) => ({
    slug: post.slug.current,
  }));
}

// Shared by generateMetadata and the page; cache() avoids fetching twice.
const loadPost = cache(async (slug: string): Promise<BlogPostType | null> => {
  try {
    const fetchedPost = await getPostBySlug(slug);
    if (fetchedPost) return fetchedPost;
  } catch (error) {
    console.error("Error loading post:", error);
  }
  return mockBlogPosts.find((p) => p.slug.current === slug) || null;
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) return {};

  const description = post.excerpt?.replace(/\s+/g, " ").trim().slice(0, 160);
  const base = pageMetadata({
    title: post.title,
    path: `/blogs/${slug}`,
    description,
  });
  const image = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : undefined;

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt || post._createdAt,
      ...(post.author?.name ? { authors: [post.author.name] } : {}),
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: post.title }] } : {}),
    },
    // Bundled placeholder posts (ids "mock-...") must not be indexed.
    ...(post._id.startsWith("mock-") ? { robots: { index: false, follow: true } } : {}),
  };
}

// This is the page component, now a Server Component
export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await loadPost(slug);

  // If no post is found, render the 404 page
  if (!post) {
    notFound();
  }

  // const imageUrl = post.mainImage ? post.mainImage.asset.url : null;
  const imageUrl = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(600).url()
    : null;

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : new Date(post._createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });

  return (
    <article className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-4 pt-8">
        <Link
          href="/blogs"
          className="btn btn-ghost btn-sm inline-flex items-center"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Link>
      </div>

      {/* Hero Image */}
      {imageUrl && (
        <div className="max-w-5xl mx-auto px-4 mt-8">
          <div className="relative w-full h-[400px] md:h-[500px]">
            <Image
              src={imageUrl}
              alt={post.title}
              className="object-cover rounded-2xl shadow-2xl"
              fill
              preload
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            />
          </div>
        </div>
      )}

      {/* Article Header */}
      <header className="max-w-3xl mx-auto px-4 mt-12 mb-8">
        {post.categories && post.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.categories.map((category) => (
              <Badge key={category._id} variant="secondary" className="text-xs">
                {category.title}
              </Badge>
            ))}
          </div>
        )}

        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-6 text-muted-foreground whitespace-nowrap flex-wrap">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.publishedAt || post._createdAt}>
              {formattedDate}
            </time>
          </div>
          {post.author && (
            <div className="flex items-center gap-2">
              {post.author.image ? (
                <Image
                  src={post.author.image.asset.url}
                  alt={post.author.name}
                  className="w-8 h-8 rounded-full"
                  width={40}
                  height={40}
                />
              ) : (
                <Avatar icon={<UserOutlined />} />
              )}
              <span className="font-medium">{post.author.name}</span>
            </div>
          )}
        </div>
      </header>

      {/* Inline ad between header and article content */}
      {/*<div className="max-w-3xl mx-auto px-4">
        <AdPlaceholder variant="responsive" aspectRatio={6.4} className="my-6">
          <BundlesCarousel />
        </AdPlaceholder>
      </div>*/}

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 pb-20">
        <div className="prose prose-lg max-w-none">
          {post.body ? (
            <PortableTextRenderer value={post.body} />
          ) : (
            <p>This post has no content.</p>
          )}
        </div>
      </div>
    </article>
  );
}
