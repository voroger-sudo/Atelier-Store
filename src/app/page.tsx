import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { Suspense } from "react";
import { editorial, hero } from "@/lib/catalog";
import { getCategories, getProducts } from "@/lib/queries/catalog";

async function CategoryTiles() {
  const categories = await getCategories();
  return (
    <ul className="grid grid-cols-2 gap-0.5 lg:grid-cols-5">
      {categories.map((c, i) => (
        <li key={c.slug}>
          <Link href={`/${c.slug}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-subtle">
              <Image
                src={c.image}
                alt={c.alt}
                fill
                priority={i < 2}
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="py-4 text-center">
              <p className="label text-muted">{c.kicker}</p>
              <h3 className="mt-1">{c.name}</h3>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function NewArrivals() {
  const products = await getProducts();
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative">
        <div className="media-hero !aspect-[4/5] sm:!aspect-[16/10] lg:!aspect-[21/9]">
          <Image
            src={hero.image}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
          <div className="container-page absolute inset-x-0 bottom-0 pb-10 text-white md:pb-16">
            <p className="label">{hero.kicker}</p>
            <h1 className="mt-3 max-w-2xl">{hero.title}</h1>
            <p className="mt-4 max-w-md text-white/85">{hero.body}</p>
            <Link href="/women" className="btn mt-8 border-white text-white hover:bg-white hover:text-foreground">
              Discover the collection
            </Link>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="section container-page">
        <div className="mb-8 flex items-end justify-between md:mb-12">
          <h2>Shop by category</h2>
          <Link href="/women" className="label link hidden sm:inline">View all</Link>
        </div>
        <Suspense fallback={<div className="aspect-[3/4] bg-subtle" aria-hidden="true" />}>
          <CategoryTiles />
        </Suspense>
      </section>

      {/* Featured products */}
      <section className="pb-[var(--section-y)]">
        <div className="container-page mb-8 text-center md:mb-12">
          <p className="eyebrow">Selected for the season</p>
          <h2 className="mt-3">New arrivals</h2>
        </div>
        <div className="container-page">
          <Suspense fallback={<div className="aspect-[4/3] bg-subtle" aria-hidden="true" />}>
            <NewArrivals />
          </Suspense>
          <div className="mt-10 text-center">
            <Link href="/new-arrivals" className="btn btn-outline">Shop all new arrivals</Link>
          </div>
        </div>
      </section>

      {/* Editorial split */}
      <section className="border-t border-line">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/5] bg-subtle lg:aspect-auto lg:min-h-[44rem]">
            <Image
              src={editorial.main.image}
              alt={editorial.main.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-[var(--gutter)] py-14 lg:px-20">
            <p className="eyebrow">The house</p>
            <h2 className="mt-3 max-w-md">Made slowly, worn for years</h2>
            <p className="mt-5 max-w-md text-muted">
              Every piece is cut and finished by hand in small ateliers, using materials chosen for how they age.
            </p>
            <div className="mt-8">
              <Link href="/story" className="btn btn-outline">Our craftsmanship</Link>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
          {editorial.side.map((s) => (
            <Link key={s.title} href="/women" className="group relative block aspect-[4/3] overflow-hidden bg-subtle">
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
              <div className="absolute bottom-0 p-6 text-white md:p-10">
                <p className="label">{s.kicker}</p>
                <h3 className="mt-2">{s.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Service strip */}
      <section className="border-y border-line">
        <ul className="container-page grid gap-6 py-10 text-center sm:grid-cols-3">
          {["Complimentary delivery", "30-day returns", "Gift packaging"].map((t) => (
            <li key={t} className="label">{t}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
