import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kwiatomaty 24h w Nowym Sączu i Starym Sączu",
  description: "Sześć kwiatomatów Royal Flowers czynnych całą dobę: ul. Witosa, Długosza, Papieska, Galeria Trzy Korony, Gołąbkowice i Orlen Stary Sącz. Świeże bukiety o każdej porze.",
  alternates: { canonical: "/kwiatomaty" },
  openGraph: { title: "Kwiatomaty 24h w Nowym Sączu i Starym Sączu", description: "Sześć kwiatomatów Royal Flowers czynnych całą dobę: ul. Witosa, Długosza, Papieska, Galeria Trzy Korony, Gołąbkowice i Orlen Stary Sącz. Świeże bukiety o każdej porze.", url: "/kwiatomaty" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
