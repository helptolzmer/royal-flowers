import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Potwierdzenie zamówienia",
  description: "Royal Flowers — kwiaciarnia i kwiatomaty w Nowym Sączu.",
  alternates: { canonical: "/potwierdzenie" },
  openGraph: { title: "Potwierdzenie zamówienia", description: "Royal Flowers — kwiaciarnia i kwiatomaty w Nowym Sączu.", url: "/potwierdzenie" },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
