import type { Metadata } from "next";
import { Suspense } from "react";
import SupportSuccessContent from "./SupportSuccessContent";

// Post-payment confirmation: keep out of search results.
export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
};

const SupportSuccessPage = () => {
  return (
    <Suspense
      fallback={
        <div className="bg-secondary min-h-[70vh] flex items-center justify-center px-4 py-20">
          <p className="text-text">Loading...</p>
        </div>
      }
    >
      <SupportSuccessContent />
    </Suspense>
  );
};

export default SupportSuccessPage;
