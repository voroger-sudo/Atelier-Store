import Link from "next/link";

const nav = [
  { href: "/new-arrivals", label: "New arrivals" },
  { href: "/women", label: "Women" },
  { href: "/men", label: "Men" },
  { href: "/bags", label: "Bags" },
  { href: "/shoes", label: "Shoes" },
  { href: "/accessories", label: "Accessories" },
];

export function SiteHeader() {
  return (
    <>
      <div className="bg-foreground py-2 text-center text-background">
        <p className="label">Complimentary shipping &amp; returns on all orders</p>
      </div>
      <header className="site-header">
        <div className="container-page relative grid h-full grid-cols-[1fr_auto_1fr] items-center">
          {/* Mobile menu (no JS: details/summary) */}
          <details className="group lg:hidden">
            <summary className="label inline-flex min-h-11 cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              aria-label="Primary"
              className="absolute inset-x-0 top-full border-b border-line bg-background px-[var(--gutter)] py-4"
            >
              <ul className="flex flex-col">
                {nav.map((item) => (
                  <li key={item.href} className="border-b border-line last:border-0">
                    <Link href={item.href} className="label block py-4">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/" className="font-serif text-2xl tracking-[0.3em] md:text-3xl" aria-label="Élan home">
            ÉLAN
          </Link>

          <ul className="flex items-center justify-end gap-5 md:gap-8">
            <li className="hidden sm:block">
              <Link href="/search" className="nav-link">Search</Link>
            </li>
            <li className="hidden sm:block">
              <Link href="/account" className="nav-link">Account</Link>
            </li>
            <li>
              <Link href="/cart" className="nav-link">Bag (0)</Link>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}
