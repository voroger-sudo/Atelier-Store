import { config } from "dotenv";
import { sql } from "drizzle-orm";

config({ path: ".env.local" });
config();

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;

const categorySeed = [
  { slug: "women", name: "Women", kicker: "Ready-to-wear", image: img("1509631179647-0177331693ae"), alt: "Woman in a flowing dress", sortOrder: 1 },
  { slug: "men", name: "Men", kicker: "Tailoring", image: img("1507679799987-c73779587ccf"), alt: "Man in a dark suit", sortOrder: 2 },
  { slug: "bags", name: "Bags", kicker: "Leather goods", image: img("1594223274512-ad4803739b7c"), alt: "Teal leather handbag", sortOrder: 3 },
  { slug: "shoes", name: "Shoes", kicker: "Footwear", image: img("1543163521-1bf539c55dd2"), alt: "Pair of shoes", sortOrder: 4 },
  { slug: "accessories", name: "Accessories", kicker: "Finishing touches", image: img("1523170335258-f5ed11844a49"), alt: "Wristwatch", sortOrder: 5 },
];

const productSeed = [
  { slug: "structured-tote", name: "Structured leather tote", category: "bags", price: 2450, image: img("1584917865442-de89df76afd3"), alt: "Structured leather tote", isNew: true, stock: 12, description: "A roomy, structured tote that holds its shape, made to carry the day from desk to evening.", details: ["Full-grain leather", "Twin top handles", "Interior zip pocket"] },
  { slug: "leather-biker-jacket", name: "Leather biker jacket", category: "women", price: 3200, image: img("1551028719-00167b16eac5"), alt: "Black leather jacket", isNew: false, stock: 3, description: "A classic biker jacket in black leather, cut close and designed to soften with wear.", details: ["Leather outer", "Asymmetric zip front", "Zipped pockets"] },
  { slug: "court-sneaker", name: "Low-top court sneaker", category: "shoes", price: 690, image: img("1491553895911-0055eca6402d"), alt: "White sneaker", isNew: true, stock: 24, description: "A clean low-top silhouette with a pared-back finish that works with tailoring or denim.", details: ["Leather upper", "Lace-up front", "Rubber sole"] },
  { slug: "acetate-sunglasses", name: "Acetate round sunglasses", category: "accessories", price: 420, image: img("1572635196237-14b3f281503f"), alt: "Round sunglasses", isNew: false, stock: 0, description: "Softly rounded frames in polished acetate, an understated finish for any season.", details: ["Acetate frame", "UV-protective lenses", "Protective case included"] },
  { slug: "shoulder-bag", name: "Mini shoulder bag", category: "bags", price: 1980, image: img("1566150905458-1bf1fc113f0d"), alt: "Mini shoulder bag", isNew: false, stock: 2, description: "A compact shoulder bag sized for the essentials, with a refined, minimal line.", details: ["Leather outer", "Shoulder strap", "Interior card slot"] },
  { slug: "field-jacket", name: "Waxed field jacket", category: "men", price: 1750, image: img("1591047139829-d91aecb6caea"), alt: "Field jacket", isNew: false, stock: 8, description: "A hard-wearing field jacket in waxed cloth, ready for changeable weather.", details: ["Waxed cotton", "Front flap pockets", "Button and zip closure"] },
  { slug: "steel-watch", name: "Steel automatic watch", category: "accessories", price: 3900, image: img("1523170335258-f5ed11844a49"), alt: "Wristwatch", isNew: false, stock: 5, description: "An automatic watch in stainless steel with a quiet, legible dial.", details: ["Stainless steel case", "Automatic movement", "Two-year warranty"] },
  { slug: "floral-satin-pump", name: "Floral satin pump", category: "shoes", price: 850, image: img("1543163521-1bf539c55dd2"), alt: "Floral heeled shoes", isNew: false, stock: 0, description: "A heeled pump in floral satin, an elegant point of colour for occasions.", details: ["Satin upper", "Leather lining", "Slim heel"] },
];

async function main() {
  // Import after dotenv has loaded: src/db/index.ts throws if DATABASE_URL is unset.
  const { db } = await import("./index");
  const { categories, products, inventory } = await import("./schema");

  const cats = await db
    .insert(categories)
    .values(categorySeed)
    .onConflictDoUpdate({
      target: categories.slug,
      set: {
        name: sql`excluded.name`,
        kicker: sql`excluded.kicker`,
        image: sql`excluded.image`,
        alt: sql`excluded.alt`,
        sortOrder: sql`excluded.sort_order`,
      },
    })
    .returning({ id: categories.id, slug: categories.slug });
  const catId = new Map(cats.map((c) => [c.slug, c.id]));

  for (const p of productSeed) {
    const values = {
      slug: p.slug,
      name: p.name,
      categoryId: catId.get(p.category)!,
      priceCents: p.price * 100,
      image: p.image,
      alt: p.alt,
      isNew: p.isNew,
      description: p.description,
      details: p.details,
    };
    const [row] = await db
      .insert(products)
      .values(values)
      .onConflictDoUpdate({ target: products.slug, set: { ...values, updatedAt: new Date() } })
      .returning({ id: products.id });

    // Seed stock only for new rows so re-running never overwrites live quantities.
    await db.insert(inventory).values({ productId: row.id, quantity: p.stock }).onConflictDoNothing();
  }

  const [[c], [p], [i]] = await Promise.all([
    db.select({ n: sql<number>`count(*)::int` }).from(categories),
    db.select({ n: sql<number>`count(*)::int` }).from(products),
    db.select({ n: sql<number>`count(*)::int` }).from(inventory),
  ]);
  console.log(`Seeded: ${c.n} categories, ${p.n} products, ${i.n} inventory rows`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
