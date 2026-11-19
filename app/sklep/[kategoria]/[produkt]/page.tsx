import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { absoluteUrl, site } from "@/lib/site";
import { CATEGORIES, findProduct } from "@/lib/products";
import ProductDetail from "@/components/ProductDetail";

export function generateStaticParams() {
  return CATEGORIES.flatMap((c) =>
    c.products.map((p) => ({ kategoria: c.slug, produkt: p.slug }))
  );
}

export async function generateMetadata(
  props: {
    params: Promise<{ kategoria: string; produkt: string }>;
  }
) {
  const params = await props.params;
  const found = findProduct(params.kategoria, params.produkt);
  if (!found) return { title: "Sklep" };
  const { category, product } = found;
  const url = `/sklep/${category.slug}/${product.slug}`;
  const image = firstExistingImage(product.variants.map((v) => v.image)) ?? category.image;
  return {
    title: `${product.name} — ${category.name.toLowerCase()} od ${product.priceFrom} zł`,
    description: `${product.description}`.slice(0, 300),
    alternates: { canonical: url },
    openGraph: { title: product.name, url, images: [{ url: image }] },
  };
}

export default async function ProduktPage(
  props: {
    params: Promise<{ kategoria: string; produkt: string }>;
  }
) {
  const params = await props.params;
  const found = findProduct(params.kategoria, params.produkt);
  if (!found) notFound();

  const { category, product } = found;
  const url = absoluteUrl(`/sklep/${category.slug}/${product.slug}`);
  const prices = product.variants.map((v) => v.price);
  const images = product.variants.map((v) => v.image).filter((img): img is string => !!img && publicFileExists(img));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.description,
        url,
        image: (images.length ? images : [category.image]).map(absoluteUrl),
        category: category.name,
        brand: { "@type": "Brand", name: site.name },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "PLN",
          lowPrice: Math.min(...prices),
          highPrice: Math.max(...prices),
          offerCount: prices.length,
          availability: "https://schema.org/InStock",
          seller: { "@id": `${site.url}/#florist` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Sklep", item: absoluteUrl("/sklep") },
          { "@type": "ListItem", position: 2, name: category.name, item: absoluteUrl(`/sklep/${category.slug}`) },
          { "@type": "ListItem", position: 3, name: product.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail category={category} product={product} />
    </>
  );
}

function publicFileExists(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

function firstExistingImage(srcs: (string | null)[]) {
  return srcs.find((s): s is string => !!s && publicFileExists(s));
}
