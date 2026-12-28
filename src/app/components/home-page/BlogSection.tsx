import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeaderStyleComponent } from "./HeroSection";
import { FaArrowRight } from "react-icons/fa";
import { BlogCard } from "../ui/BlogCard";
import { getAllPosts } from "@/sanity/queries/blogs";

const BlogSection = async () => {
  const posts = await getAllPosts();

  return (
    <section className="py-12 flex justify-center items-center">
      <div className="space-y-2 relative z-10">
        <HeaderStyleComponent variant="dark" title="Blogs" />

        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4">
            {posts.slice(0, 3).map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        </div>
        <div className="mt-8 flex justify-center">
          <Button asChild>
            <Link href="/blogs">
              See All Blogs <FaArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
