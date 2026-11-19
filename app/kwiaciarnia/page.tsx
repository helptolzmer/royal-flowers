import fs from "fs";
import path from "path";
import type { Aktualnosc } from "@/lib/aktualnosci";
import KwiaciarniaContent from "@/components/KwiaciarniaContent";

function getAktualnosci(): Aktualnosc[] {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "aktualnosci.json"),
      "utf-8"
    );
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export const metadata = {
  title: "Kwiaciarnia Nowy Sącz — bukiety, flowerboxy i kompozycje",
  description:
    "Kwiaciarnia Royal Flowers przy ul. Długosza 23 w Nowym Sączu: bukiety na każdą okazję, flowerboxy, kompozycje i kwiaty doniczkowe. Pon–Pt 9–17, Sob 9–14.",
  alternates: { canonical: "/kwiaciarnia" },
};

export default function KwiaciarniaPage() {
  return <KwiaciarniaContent aktualnosci={getAktualnosci()} />;
}
