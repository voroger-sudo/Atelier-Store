import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getStockState } from "@/lib/catalog";
import { getProduct, getProductSlugs } from "@/lib/queries/catalog";

const toneClass = {
  available: "bg-foreground",
  low: "bg-sale",
  out: "border border-muted",
};

export async function generateStaticParams() {
  return (await getProductSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return { title: `${product.name} — Élan`, description: product.description };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const stock = getStockState(product.inventory?.quantity ?? 0);
  const categoryHref = `/${product.category.slug}`;

  return (
    <main className="flex-1">
      <nav aria-label="Breadcrumb" className="container-page py-4">
        <ol className="label flex flex-wrap gap-2 text-muted">
          <li>
            <Link href="/" className="hover:text-foreground">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={categoryHref} className="hover:text-foreground">{product.category.name}</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">{product.name}</li>
        </ol>
      </nav>

      <div className="grid border-y border-line lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="relative aspect-[4/5] bg-subtle">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover"
          />
          {product.isNew && <span className="label absolute left-3 top-3 bg-background px-2 py-1">New</span>}
        </div>

        <div className="px-[var(--gutter)] py-10 lg:px-16 lg:py-16">
          <div className="max-w-md lg:sticky lg:top-[calc(var(--header-h)+4rem)]">
            <p className="eyebrow">{product.category.name}</p>
            <h1 className="mt-3">{product.name}</h1>
            <p className="mt-4 text-lg">{formatPrice(product.priceCents, product.currency)}</p>

            <p className={`label mt-6 flex items-center gap-2 ${stock.tone === "low" ? "text-sale" : ""}`}>
              <span aria-hidden="true" className={`size-2 rounded-full ${toneClass[stock.tone]}`} />
              {stock.label}
            </p>

            <hr className="my-8" />

            <p className="text-muted">{product.description}</p>

            <h4 className="mt-8">Details</h4>
            <ul className="mt-3 border-t border-line">
              {product.details.map((d) => (
                <li key={d} className="border-b border-line py-3">{d}</li>
              ))}
            </ul>

            <p className="label mt-8 text-muted">Complimentary shipping &amp; returns</p>
          </div>
        </div>
      </div>
    </main>
  );
}
