import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import { CartProvider } from "@/lib/CartContext";
import ReviewPopup from "@/components/ReviewPopup";
import { businessJsonLd, site } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kwiaciarnia Nowy Sącz – Royal Flowers | bukiety i kwiatomaty 24h",
    template: "%s | Royal Flowers Nowy Sącz",
  },
  description:
    "Kwiaciarnia Royal Flowers w Nowym Sączu: bukiety, flowerboxy, kwiaty na ślub i 6 kwiatomatów czynnych całą dobę. Zamów online lub odbierz w kwiatomacie.",
  alternates: { canonical: "/" },
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: site.name,
    url: "/",
    images: [{ url: site.ogImage, alt: "Kwiatomat Royal Flowers w Nowym Sączu" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true, address: true, email: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="bg-dark text-cream min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()) }}
        />
        <CartProvider>
          <Navbar />
          {children}
          <CartDrawer />
          <ReviewPopup />
        </CartProvider>
      </body>
    </html>
  );
}
