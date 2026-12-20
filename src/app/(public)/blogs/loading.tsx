import UtilityBanner from "@/app/components/layout/UtilityBanner";
import { Loader2 } from "lucide-react";

// Same spinner the page showed while it fetched posts in the browser.
export default function Loading() {
  return (
    <div className="space-y-4 mb-20">
      <UtilityBanner page="Blogs" />
      <div className="container mx-auto px-4">
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
