import Link from "next/link";

const columns = [
  { title: "Client service", links: ["Contact us", "Shipping", "Returns", "FAQ"] },
  { title: "The house", links: ["Our story", "Craftsmanship", "Sustainability", "Careers"] },
  { title: "Shop", links: ["Women", "Men", "Bags", "Shoes"] },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-5 lg:py-16">
        <div className="lg:col-span-2">
          <h4>Newsletter</h4>
          <p className="mt-3 max-w-sm text-muted">New collections and private events, delivered occasionally.</p>
          <form className="mt-5 flex max-w-md flex-col gap-2 sm:flex-row">
            <label htmlFor="footer-email" className="sr-only">Email address</label>
            <input id="footer-email" type="email" placeholder="Email address" className="field" />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l}>
                  <Link href="#" className="text-muted hover:text-foreground">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 sm:flex-row sm:justify-between">
          <p className="label text-muted">© 2026 Élan. Demo storefront.</p>
          <p className="label text-muted">United States · English</p>
        </div>
      </div>
    </footer>
  );
}
