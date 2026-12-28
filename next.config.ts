import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The homepage lives at /home; tell search engines the move is permanent
  // (308) instead of the temporary redirect from app/page.tsx.
  async redirects() {
    return [{ source: "/", destination: "/home", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
      {
        protocol: "https",
        hostname: "blogger.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
