import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/components/product-card";
import { getCategories, getCategoryWithProducts } from "@/lib/queries/catalog";

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[category]">): Promise<Metadata> {
  const category = await getCategoryWithProducts((await params).category);
  if (!category) return {};
  return {
    title: `${category.name} — Élan`,
    description: `Shop ${category.name.toLowerCase()}: ${category.kicker.toLowerCase()} from Élan.`,
  };
}

export default async function CategoryPage({ params }: PageProps<"/[category]">) {
  const category = await getCategoryWithProducts((await params).category);
  if (!category) notFound();

  const { products } = category;

  return (
    <main className="flex-1 pb-[var(--section-y)]">
      <nav aria-label="Breadcrumb" className="container-page py-4">
        <ol className="label flex flex-wrap gap-2 text-muted">
          <li>
            <Link href="/" className="hover:text-foreground">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">{category.name}</li>
        </ol>
      </nav>

      <header className="container-page mb-8 text-center md:mb-12">
        <p className="eyebrow">{category.kicker}</p>
        <h1 className="mt-3">{category.name}</h1>
      </header>

      <Suspense fallback={<div className="container-page"><div className="aspect-[4/3] bg-subtle" aria-hidden="true" /></div>}>
        {products.length === 0 ? (
          <div className="container-page py-16 text-center">
            <p className="text-muted">New pieces are on their way. Please check back soon.</p>
            <div className="mt-8">
              <Link href="/new-arrivals" className="btn btn-outline">See new arrivals</Link>
            </div>
          </div>
        ) : (
          <div className="container-page">
            <p className="label mb-4 text-muted">
              {products.length} {products.length === 1 ? "piece" : "pieces"}
            </p>
            <div className="product-grid">
              {products.map((p, i) => (
                <ProductCard key={p.slug} product={p} priority={i < 4} />
              ))}
            </div>
          </div>
        )}
      </Suspense>
    </main>
  );
}
