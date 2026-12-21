// Static storefront content and display helpers. Products, categories and stock live in the database (see src/lib/queries/catalog.ts).

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;

export const hero = {
  kicker: "Winter 2026",
  title: "The Quiet Season",
  body: "Considered tailoring and soft textures for the colder months.",
  image: img("1539109136881-3be0616acf4b"),
  alt: "Model wearing a tailored winter look",
};

export const editorial = {
  main: { image: img("1490481651871-ab68de25d43d"), alt: "Garments on a rail" },
  side: [
    { image: img("1445205170230-053b83016050"), alt: "Editorial portrait", title: "The Atelier", kicker: "Craft" },
    { image: img("1515886657613-9f3515b0c78f"), alt: "Editorial portrait", title: "Evening Edit", kicker: "Occasion" },
  ],
};

export const formatPrice = (cents: number, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(cents / 100);

export type StockState = { label: string; tone: "available" | "low" | "out" };

export const getStockState = (stock: number): StockState => {
  if (stock <= 0) return { label: "Sold out", tone: "out" };
  if (stock <= 3) return { label: `Low stock: only ${stock} left`, tone: "low" };
  return { label: "In stock", tone: "available" };
};
