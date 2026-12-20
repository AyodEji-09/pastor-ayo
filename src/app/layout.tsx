import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { icons, description, title } from "@/lib/metaData";
import { SITE_NAME, SITE_URL, baseOpenGraph } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  icons,
  title: {
    default: title(SITE_NAME),
    // Same "Page | Ayodeji Anifowose" format the title() helper produces.
    template: `%s | ${SITE_NAME}`,
  },
  description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  openGraph: baseOpenGraph,
  twitter: {
    card: "summary_large_image",
    site: "@GFatherGHusband",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
