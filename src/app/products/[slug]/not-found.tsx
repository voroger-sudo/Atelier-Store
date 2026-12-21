import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="section container-page flex-1 text-center">
      <p className="eyebrow">Not found</p>
      <h1 className="mt-3">This piece is no longer here</h1>
      <div className="mt-8">
        <Link href="/" className="btn btn-outline">Return home</Link>
      </div>
    </main>
  );
}
