import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import AboutSection from "@/app/components/home-page/AboutSection";
import BlogSection from "@/app/components/home-page/BlogSection";
import BookingsSection from "@/app/components/home-page/BookingsSection";
import EmailMarketingSection from "@/app/components/home-page/EmailMarketingSection";
import SupportSection from "@/app/components/home-page/SupportSection";
import HeroSection from "@/app/components/home-page/HeroSection";
import MusicSection from "@/app/components/home-page/MusicSection";
import VideosSection from "@/app/components/home-page/VideosSection";
// import AdPlaceholder from "@/app/components/AdPlaceholder";
// import BundlesCarousel from "@/app/components/BundlesCarousel";

export const metadata: Metadata = pageMetadata({
  path: "/home",
  description:
    "Ayodeji Anifowose is an author, content creator, marriage and life coach, songwriter and Lead Pastor at RCCG, Arise Church, Riverside, California.",
});

// Latest blog posts are fetched on the server; refresh every 5 minutes.
export const revalidate = 300;

const Home = () => {
  return (
    <div className="space-y-20 bg-secondary">
      <h1 className="sr-only">Ayodeji Anifowose</h1>
      <HeroSection />

      {/* Banner ad just under the hero */}
      {/*<div className="container mx-auto px-4">
        <AdPlaceholder variant="banner" className="mx-auto my-6">
          <BundlesCarousel />
        </AdPlaceholder>
      </div>*/}

      <AboutSection />

      {/* Medium rectangle ad between About and Videos */}
      {/*<div className="flex justify-center">
        <AdPlaceholder variant="box" className="my-6">
          <BundlesCarousel />
        </AdPlaceholder>
      </div>*/}

      <VideosSection />
      <MusicSection />

      {/* Responsive banner above bookings */}
      {/*<div className="container mx-auto px-4">
        <AdPlaceholder variant="responsive" aspectRatio={6.4} className="my-6">
          <BundlesCarousel />
        </AdPlaceholder>
      </div>*/}

      <BookingsSection />
      <BlogSection />
      <SupportSection />
      <EmailMarketingSection />

      {/* Floating square ad (desktop only) */}
      {/*<div className="hidden md:block">
        <div style={{ position: "fixed", right: 16, bottom: 24, zIndex: 9999 }}>
          <AdPlaceholder variant="square">
            <BundlesCarousel />
          </AdPlaceholder>
        </div>
      </div>*/}
    </div>
  );
};

export default Home;
