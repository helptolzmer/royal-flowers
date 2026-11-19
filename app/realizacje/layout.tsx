import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Realizacje — bukiety, kompozycje i dekoracje ślubne",
  description: "Zobacz nasze bukiety, kompozycje kwiatowe i dekoracje ślubne. Kwiaciarnia Royal Flowers, Nowy Sącz.",
  alternates: { canonical: "/realizacje" },
  openGraph: { title: "Realizacje — bukiety, kompozycje i dekoracje ślubne", description: "Zobacz nasze bukiety, kompozycje kwiatowe i dekoracje ślubne. Kwiaciarnia Royal Flowers, Nowy Sącz.", url: "/realizacje" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
