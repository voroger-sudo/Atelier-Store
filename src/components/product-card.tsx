import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import type { CatalogProduct } from "@/lib/queries/catalog";

export function ProductCard({ product, priority = false }: { product: CatalogProduct; priority?: boolean }) {
  return (
    <Link href={`/products/${product.slug}`} className="product-card">
      <div className="product-card__media">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover"
        />
        {product.isNew && <span className="label absolute left-3 top-3 bg-background px-2 py-1">New</span>}
      </div>
      <div className="product-card__body">
        <p className="label text-muted">{product.category.name}</p>
        <h3 className="product-card__title mt-1 font-sans">{product.name}</h3>
        <p className="product-card__price">{formatPrice(product.priceCents, product.currency)}</p>
      </div>
    </Link>
  );
}
