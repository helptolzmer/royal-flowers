import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dekoracje ślubne i wypożyczalnia dekoracji Nowy Sącz",
  description: "Dekoracje sali weselnej, aranżacje eventowe i akcesoria ślubne — projekt, dobór kwiatów i kolorystyki, montaż na miejscu. Nowy Sącz i okolice.",
  alternates: { canonical: "/dekoracje-slubne" },
  openGraph: { title: "Dekoracje ślubne i wypożyczalnia dekoracji Nowy Sącz", description: "Dekoracje sali weselnej, aranżacje eventowe i akcesoria ślubne — projekt, dobór kwiatów i kolorystyki, montaż na miejscu. Nowy Sącz i okolice.", url: "/dekoracje-slubne" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
