import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

// The events page is a client component, so its metadata lives here.
export const metadata: Metadata = pageMetadata({
  title: "Events",
  path: "/events",
  description: "Find upcoming events and ministrations with Pastor Ayodeji Anifowose.",
});

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
