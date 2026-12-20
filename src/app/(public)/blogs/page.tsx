import type { Metadata } from "next";
import UtilityBanner from "@/app/components/layout/UtilityBanner";
// import AdPlaceholder from "@/app/components/AdPlaceholder";
// import BundlesCarousel from "@/app/components/BundlesCarousel";
import { BlogCard } from "@/app/components/ui/BlogCard";
import { mockBlogPosts } from "@/lib/data";
import { pageMetadata } from "@/lib/site";
import { getAllPosts } from "@/sanity/queries/blogs";
// import { blogs } from "@/lib/data";

export const metadata: Metadata = pageMetadata({ title: "Blog", path: "/blogs" });

// Rendered on the server so search engines see the posts, refreshed every
// 5 minutes so new Sanity posts show up without a redeploy.
export const revalidate = 300;

const Blogs = async () => {
  // getAllPosts returns [] on error; use the bundled posts in that case.
  const fetchedPosts = await getAllPosts();
  const posts = fetchedPosts.length > 0 ? fetchedPosts : mockBlogPosts;

  return (
    <div className="space-y-4 mb-20">
      <UtilityBanner page="Blogs" />
      <div className="container mx-auto px-4">
        {/* Top responsive ad for Blogs */}
        {/*<div className="my-6">
          <AdPlaceholder variant="responsive" aspectRatio={6.4}>
            <BundlesCarousel />
          </AdPlaceholder>
        </div>*/}

        {/*<div className="flex flex-wrap gap-4">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              title={blog.title}
              description={blog.description}
              author={blog.author}
              date={blog.date}
              img={blog.image_url}
              url={blog.url}
            />
          ))}
        </div>*/}
        {/* Blog Posts Grid */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            {posts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground mb-4">
                  No blog posts found.
                </p>
                <p className="text-muted-foreground">
                  Configure your Sanity project to start publishing content.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <BlogCard key={post._id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Blogs;
