// Shared business data for SEO (metadata, sitemap, structured data).
// The public address lives in one place (override with NEXT_PUBLIC_SITE_URL). Not SITE_URL: that one
// is the payment return URL and may point at a preview deployment.
export const site = {
  name: "Royal Flowers",
  legalName: "Kwiaciarnia Royal Flowers",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.kwiaciarnia-royalflowers.pl").replace(/\/$/, ""),
  phone: "+48 694 285 505",
  email: "kwiaciarniaroyalflowers@gmail.com",
  address: {
    street: "ul. Długosza 23",
    postalCode: "33-300",
    locality: "Nowy Sącz",
    region: "małopolskie",
    country: "PL",
  },
  mapUrl: "https://maps.app.goo.gl/qoMMwg95DWk7NCGd7",
  // Mo–Fr 9–17, Sat 9–14 (as shown in the footer).
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
    { days: ["Saturday"], opens: "09:00", closes: "14:00" },
  ],
  sameAs: [
    "https://www.facebook.com/KwiaciarniaRoyalFlowers",
    "https://www.instagram.com/kwiaciarnia_royal_flowers/",
    "https://www.instagram.com/kwiatomaty_royalflowers/",
  ],
  ogImage: "/images/kwiatomat-malgorzata-szeroki.jpg",
} as const;

/** Flower vending machines (open 24/7) — mirrors app/kwiatomaty. */
export const kwiatomaty = [
  { name: "Kwiatomat ul. Witosa", street: "ul. Wincentego Witosa 110", locality: "Nowy Sącz" },
  { name: "Kwiatomat Galeria Trzy Korony", street: "naprzeciwko Galerii Trzy Korony", locality: "Nowy Sącz" },
  { name: "Kwiatomat ul. Długosza", street: "ul. Długosza 23", locality: "Nowy Sącz" },
  { name: "Kwiatomat ul. Papieska", street: "ul. Papieska 11", locality: "Nowy Sącz" },
  { name: "Kwiatomat Galeria Gołąbkowice", street: "przy wejściu do Galerii Gołąbkowice", locality: "Nowy Sącz" },
  { name: "Kwiatomat Orlen Stary Sącz", street: "przed wejściem na stację Orlen", locality: "Stary Sącz" },
];

export const absoluteUrl = (path: string) => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Florist + kwiatomaty as schema.org JSON-LD (rendered once in the root layout). */
export function businessJsonLd() {
  const id = `${site.url}/#florist`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Florist",
        "@id": id,
        name: site.name,
        alternateName: site.legalName,
        url: site.url,
        image: absoluteUrl(site.ogImage),
        telephone: site.phone,
        email: site.email,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          postalCode: site.address.postalCode,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          addressCountry: site.address.country,
        },
        hasMap: site.mapUrl,
        openingHoursSpecification: site.hours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
        areaServed: ["Nowy Sącz", "Stary Sącz", "Sądecczyzna"].map((name) => ({ "@type": "City", name })),
        sameAs: site.sameAs,
        department: kwiatomaty.map((k) => ({
          "@type": "Store",
          name: k.name,
          address: { "@type": "PostalAddress", streetAddress: k.street, addressLocality: k.locality, addressCountry: "PL" },
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "00:00",
            closes: "23:59",
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "pl-PL",
        publisher: { "@id": id },
      },
    ],
  };
}
