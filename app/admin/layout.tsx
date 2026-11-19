import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel",
  description: "Royal Flowers — kwiaciarnia i kwiatomaty w Nowym Sączu.",
  alternates: { canonical: "/admin" },
  openGraph: { title: "Panel", description: "Royal Flowers — kwiaciarnia i kwiatomaty w Nowym Sączu.", url: "/admin" },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
