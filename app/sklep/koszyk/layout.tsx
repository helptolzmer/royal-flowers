import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Koszyk",
  description: "Royal Flowers — kwiaciarnia i kwiatomaty w Nowym Sączu.",
  alternates: { canonical: "/sklep/koszyk" },
  openGraph: { title: "Koszyk", description: "Royal Flowers — kwiaciarnia i kwiatomaty w Nowym Sączu.", url: "/sklep/koszyk" },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
