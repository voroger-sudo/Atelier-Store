import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/product-card";
import { getLatestProducts } from "@/lib/queries/catalog";

export const metadata: Metadata = {
  title: "New arrivals — Élan",
  description: "The latest pieces to join the Élan collection.",
};

async function LatestGrid() {
  const products = await getLatestProducts();

  if (products.length === 0) {
    return (
      <div className="container-page py-16 text-center">
        <p className="text-muted">New pieces are on their way. Please check back soon.</p>
        <div className="mt-8">
          <Link href="/" className="btn btn-outline">Return home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page">
      <p className="label mb-4 text-muted" aria-live="polite">
        {products.length} {products.length === 1 ? "piece" : "pieces"}
      </p>
      <div className="product-grid">
        {products.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 4} />
        ))}
      </div>
    </div>
  );
}

export default function NewArrivalsPage() {
  return (
    <main className="flex-1 pb-[var(--section-y)]">
      <nav aria-label="Breadcrumb" className="container-page py-4">
        <ol className="label flex flex-wrap gap-2 text-muted">
          <li>
            <Link href="/" className="hover:text-foreground">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">New arrivals</li>
        </ol>
      </nav>

      <header className="container-page mb-8 text-center md:mb-12">
        <p className="eyebrow">Selected for the season</p>
        <h1 className="mt-3">New arrivals</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The latest pieces to join the collection, newest first.
        </p>
      </header>

      <Suspense fallback={<div className="container-page"><div className="aspect-[4/3] bg-subtle" aria-hidden="true" /></div>}>
        <LatestGrid />
      </Suspense>
    </main>
  );
}
