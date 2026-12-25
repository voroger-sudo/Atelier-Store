import { asc, desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/db";
import { categories, products } from "@/db/schema";

const productWith = { category: true, inventory: true } as const;

export type CatalogProduct = NonNullable<Awaited<ReturnType<typeof getProduct>>>;
export type CatalogCategory = Awaited<ReturnType<typeof getCategories>>[number];

export async function getCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return db.select().from(categories).orderBy(asc(categories.sortOrder));
}

export async function getProducts() {
  "use cache";
  cacheLife("minutes"); // includes stock, so keep it short
  cacheTag("products", "inventory");
  return db.query.products.findMany({ with: productWith, orderBy: asc(products.id) });
}

export async function getLatestProducts(limit = 24) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products", "inventory");
  return db.query.products.findMany({
    with: productWith,
    orderBy: [desc(products.createdAt), desc(products.id)],
    limit,
  });
}

export async function getCategoryWithProducts(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("categories", "products", "inventory", `category:${slug}`);
  const row = await db.query.categories.findFirst({
    where: eq(categories.slug, slug),
    with: { products: { with: productWith, orderBy: asc(products.id) } },
  });
  return row ?? null;
}

export async function getProduct(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products", "inventory", `product:${slug}`);
  const row = await db.query.products.findFirst({ where: eq(products.slug, slug), with: productWith });
  return row ?? null;
}

export async function getProductSlugs() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  const rows = await db.select({ slug: products.slug }).from(products);
  return rows.map((r) => r.slug);
}
