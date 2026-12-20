import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { cookies } from "next/headers";
import { CheckoutWrapper } from "../../../components/ui/CheckoutWrapper";
import { notFound } from "next/navigation";
import { BookType, books } from "@/lib/data";
import { getBundleBySlug, SaleBundle } from "@/lib/saleBooks";
import { slugify } from "@/lib/utils";

export async function generateMetadata({
  params,
}: PageProps<"/checkout/[book]">): Promise<Metadata> {
  const { book } = await params;
  const key = String(book).trim().toLowerCase();
  const product =
    getBundleBySlug(key) ?? books.find((b) => slugify(b.title) === key);
  if (!product) return {};

  const description = product.description
    ? product.description.replace(/\s+/g, " ").trim().slice(0, 160)
    : undefined;

  return pageMetadata({
    title: product.title,
    path: `/checkout/${encodeURIComponent(key)}`,
    description,
  });
}

const Checkout = async ({ params }: PageProps<"/checkout/[book]">) => {
  // const router = useRouter();
  const { book } = await params;

  // Try to find a bundle first (route param may be a bundle slug)
  const bundle: SaleBundle | undefined = getBundleBySlug(
    String(book).trim().toLowerCase(),
  );

  const cookieStore = await cookies();
  const country = cookieStore.get("country")?.value || "US";

  // productForComponents will be a BookType-shaped object used by existing components.
  let productForComponents: BookType;

  if (bundle) {
    // Use bundle-provided prices directly (you said prices will be added directly)

    const displayPrice =
      country === "NG"
        ? `NGN${bundle.sale_price_ngn}`
        : `$${bundle.sale_price_usd}`;

    // Map SaleBundle -> legacy BookType shape expected by Checkout components.
    productForComponents = {
      title: bundle.title,
      description: bundle.description ?? "",
      // bundle cover image
      img: bundle.image ?? undefined,
      img_url: bundle.image_url ?? "",
      url: "",
      url_2: "",
      price_ngn: bundle.price_ngn ?? "",
      price_usd: bundle.price_usd ?? "",
      displayPrice,
      // Represent bundle members as `format` entries so UI shows them (type=member title)
      dop: bundle.dop ?? bundle.createdAt ?? "",
      language: "Mixed",
    } as BookType;
  } else {
    console.log("Legacy book not found");
    // Fallback: try to find a legacy single book entry in src/lib/data.ts
    const legacy = books.find(
      (b) => slugify(b.title) === String(book).trim().toLowerCase(),
    );

    if (!legacy) {
      // Neither bundle nor legacy book found -> 404
      notFound();
    }

    // Use the legacy book directly and ensure displayPrice is populated from the provided fields
    const displayPrice =
      country === "NG" ? `NGN${legacy.price_ngn}` : `$${legacy.price_usd}`;

    productForComponents = {
      ...legacy,
      displayPrice,
    } as BookType;
  }

  return (
    // <main id="shop__page">
    <div className="bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Complete Your Order
            </h1>
            {/* <p className="text-muted-foreground">
              Secure checkout powered by industry-leading encryption
            </p> */}
          </div>

          {/* Main Content */}
          <CheckoutWrapper
            product={productForComponents}
            initialCountry={country}
          />
        </div>
      </div>
    </div>
    // </main>
  );
};

export default Checkout;
