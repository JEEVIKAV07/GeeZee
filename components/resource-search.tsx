"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

interface ResourceSearchProps {
  items: Array<{ slug: string; title: string; summary: string }>;
}

export function ResourceSearch({ items }: ResourceSearchProps) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return items;
    return items.filter((item) =>
      `${item.title} ${item.summary}`.toLocaleLowerCase().includes(normalized)
    );
  }, [items, query]);

  return (
    <div className="resource-search">
      <label className="search-field">
        <span className="sr-only">Search articles and resources</span>
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search guides, topics, and tutorials"
        />
        {query && <button type="button" onClick={() => setQuery("")}>Clear</button>}
      </label>
      <p className="search-count" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "resource" : "resources"} found
      </p>
      {filtered.length ? (
        <div className="card-grid">
          {filtered.map((item) => (
            <article className="content-card" key={item.slug}>
              <span className="card-kicker">Guide / tutorial</span>
              <h2><Link href={`/${item.slug}`}>{item.title}</Link></h2>
              <p>{item.summary}</p>
              <Link className="text-link" href={`/${item.slug}`}>Read resource <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state"><h2>No matching resources</h2><p>Try a broader term such as design, database, testing, or API.</p></div>
      )}
    </div>
  );
}
