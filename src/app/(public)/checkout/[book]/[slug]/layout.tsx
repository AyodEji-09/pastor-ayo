import type { Metadata } from "next";

// Payment success/failure screens: keep out of search results.
export const metadata: Metadata = {
  title: "Order Status",
  robots: { index: false, follow: false },
};

export default function CheckoutStatusLayout({ children }: { children: React.ReactNode }) {
  return children;
}
