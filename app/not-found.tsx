import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <p className="eyebrow">404 · Page not found</p>
        <h1>That page isn&apos;t here.</h1>
        <p>Check the address or return to the GEEZEE home page to find the section you need.</p>
        <Link className="button button-primary" href="/">Back to home <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}
