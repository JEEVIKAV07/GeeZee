import Link from "next/link";
import type { SitePage } from "@/lib/pages";

interface DirectoryGridProps {
  pages: SitePage[];
}

export function DirectoryGrid({ pages }: DirectoryGridProps) {
  return (
    <div className="card-grid">
      {pages.map((page) => (
        <article className="content-card" key={page.slug}>
          <div className="directory-image">
            <img
              src={`https://images.unsplash.com/${page.image}?auto=format&fit=crop&w=720&q=82`}
              alt=""
              loading="lazy"
            />
          </div>
          <span className="card-kicker">{page.section}{page.kind === "concept" ? " · Demonstration" : ""}</span>
          <h2><Link href={`/${page.slug}`}>{page.title}</Link></h2>
          <p>{page.summary}</p>
          <Link className="text-link" href={`/${page.slug}`}>
            {page.kind === "concept" ? "View labeled concept" : "Explore"} <span aria-hidden="true">→</span>
          </Link>
        </article>
      ))}
    </div>
  );
}
