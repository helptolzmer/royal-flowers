import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

const pages = [
  "/",
  "/kwiaciarnia",
  "/kwiatomaty",
  "/sklep",
  "/wesele",
  "/dekoracje-slubne",
  "/realizacje",
  "/zamow",
  "/o-nas",
  "/social-media",
  "/regulamin",
  "/polityka-prywatnosci",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p) })),
    ...CATEGORIES.map((c) => ({ url: absoluteUrl(`/sklep/${c.slug}`) })),
    ...CATEGORIES.flatMap((c) => c.products.map((p) => ({ url: absoluteUrl(`/sklep/${c.slug}/${p.slug}`) }))),
  ];
}
