import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kwiaty na ślub i wesele — florystyka ślubna Nowy Sącz",
  description: "Bukiety ślubne, butonierki, dekoracje kościoła i sali tworzone przez dyplomowaną florystkę. Projektujemy od zera pod Waszą salę i kolory. Nowy Sącz.",
  alternates: { canonical: "/wesele" },
  openGraph: { title: "Kwiaty na ślub i wesele — florystyka ślubna Nowy Sącz", description: "Bukiety ślubne, butonierki, dekoracje kościoła i sali tworzone przez dyplomowaną florystkę. Projektujemy od zera pod Waszą salę i kolory. Nowy Sącz.", url: "/wesele" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
