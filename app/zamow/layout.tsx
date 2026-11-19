import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Szybkie zamówienie kwiatów — Nowy Sącz",
  description: "Zamów bukiet róż, flowerbox lub kompozycję w kilka minut. Odbiór w kwiaciarni przy ul. Długosza 23 w Nowym Sączu.",
  alternates: { canonical: "/zamow" },
  openGraph: { title: "Szybkie zamówienie kwiatów — Nowy Sącz", description: "Zamów bukiet róż, flowerbox lub kompozycję w kilka minut. Odbiór w kwiaciarni przy ul. Długosza 23 w Nowym Sączu.", url: "/zamow" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
