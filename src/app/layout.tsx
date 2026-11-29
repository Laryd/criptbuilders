import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { getBrand } from "@/lib/brand";
import { getContent } from "@/lib/content";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const [{ site, home }, brand] = await Promise.all([getContent(), getBrand()]);
  const title = `${site.name} | ${home.hero.headline}`;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    description: site.description,
    keywords: [
      "web design Kenya",
      "website developer Nairobi",
      "school management system Kenya",
      "POS system Kenya",
      "SACCO system",
      "M-Pesa integration",
      "online payments integration",
      "landing page design",
      "mobile app development Kenya",
    ],
    openGraph: {
      type: "website",
      locale: "en_KE",
      url: site.url,
      siteName: site.name,
      title,
      description: site.description,
    },
    twitter: { card: "summary_large_image" },
    alternates: { canonical: "/" },
    formatDetection: { telephone: false },
    icons: { icon: brand.favicon.src, apple: brand.favicon.src },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-KE" className={`${bricolage.variable} ${figtree.variable} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
