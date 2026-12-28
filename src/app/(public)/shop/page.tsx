import type { Metadata } from "next";
import BookSearch from "@/app/components/BookSearch";
import {
  Breadcrumb,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import BreadcrumbItem from "antd/es/breadcrumb/BreadcrumbItem";
import Link from "next/link";
import BundlesCarousel from "@/app/components/BundlesCarousel";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Shop",
  path: "/shop",
  description:
    "Books by Ayodeji Anifowose on marriage, fatherhood, parenting and Christian living, plus devotionals and stories for children.",
});

export const revalidate = 0;
export const dynamic = "force-dynamic";

export default function Page() {
  // const cookieStore = cookies();
  // const country = cookieStore.get("country")?.value || "US";

  return (
    <main>
      <h1 className="sr-only">Bookshop</h1>
      <div className="container mx-auto px-4 py-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>Bookshop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="container mx-auto px-4">
        <BundlesCarousel />
      </div>

      <BookSearch />
    </main>
  );
}
