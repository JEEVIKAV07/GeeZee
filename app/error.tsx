"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page rendering failed:", error);
  }, [error]);

  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <p className="eyebrow">Something went wrong</p>
        <h1>This page could not be loaded.</h1>
        <p>Try again. If the problem continues, contact GEEZEE and include this reference: {error.digest ?? "unavailable"}.</p>
        <button className="button button-primary" onClick={reset}>Try again</button>
      </div>
    </main>
  );
}
