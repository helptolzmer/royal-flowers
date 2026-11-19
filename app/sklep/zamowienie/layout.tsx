import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zamówienie",
  description: "Royal Flowers — kwiaciarnia i kwiatomaty w Nowym Sączu.",
  alternates: { canonical: "/sklep/zamowienie" },
  openGraph: { title: "Zamówienie", description: "Royal Flowers — kwiaciarnia i kwiatomaty w Nowym Sączu.", url: "/sklep/zamowienie" },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
