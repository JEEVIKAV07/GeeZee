import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DirectoryGrid } from "@/components/directory-grid";
import { InquiryForm } from "@/components/inquiry-form";
import { ResourceSearch } from "@/components/resource-search";
import { getPage, getSectionPages, pages, resourcePagesForSearch } from "@/lib/pages";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.slug.split("/") }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug.join("/"));
  if (!page) return { title: "Page not found" };
  return {
    title: page.title,
    description: page.summary,
    robots: page.kind === "phase2" ? { index: false, follow: false } : undefined
  };
}

export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getPage(slug.join("/"));
  if (!page) notFound();

  const children = page.kind === "directory" ? getSectionPages(page.section) : [];
  const related = page.kind !== "directory"
    ? getSectionPages(page.section).filter((item) => item.slug !== page.slug).slice(0, 3)
    : [];

  return (
    <main>
      <section className="page-hero">
        <div className="page-shell page-hero-inner">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>{page.section}</span></nav>
          <p className="eyebrow">{page.section}</p>
          <h1>{page.title}</h1>
          <p className="page-summary">{page.summary}</p>
          {page.kind === "concept" && <p className="notice notice-demo"><strong>Demonstration concept.</strong> This page is illustrative and does not represent a real client, delivered engagement, or measured result.</p>}
        </div>
      </section>

      {page.kind === "directory" && (
        <section className="section-block">
          <div className="page-shell">
            {page.slug === "resources" ? <ResourceSearch items={resourcePagesForSearch} /> : <DirectoryGrid pages={children} />}
          </div>
        </section>
      )}

      {page.kind === "form" && (
        <section className="section-block form-section">
          <div className="page-shell form-layout">
            <div className="form-aside">
              <p className="eyebrow">A useful first step</p>
              <h2>Share the context that matters.</h2>
              <ul>
                <li>No commitment is created by submitting this form.</li>
                <li>Submissions require a configured PostgreSQL database.</li>
                {page.inquiryKind === "career" && <li>This is a general expression of interest, not an advertised vacancy.</li>}
              </ul>
            </div>
            <InquiryForm kind={page.inquiryKind!} title={page.title} />
          </div>
        </section>
      )}

      {page.kind === "phase2" && (
        <section className="section-block">
          <div className="page-shell">
            <div className="phase-two-panel">
              <span className="phase-label">Phase 2 · Not connected</span>
              <h2>{page.title} is not available yet.</h2>
              <p>No authentication provider is configured, and no client, employee, or administrative records are being displayed.</p>
              <Link className="button button-primary" href="/contact">Contact GEEZEE about access <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>
      )}

      {page.kind === "article" && (
        <section className="section-block article-section">
          <div className="page-shell article-layout">
            <article className="article-content">
              <div
                className="page-feature-image"
                role="img"
                aria-label={`Technology visual for ${page.title}`}
                style={{ backgroundImage: `linear-gradient(140deg,rgba(6,27,99,.12),rgba(0,200,255,.15)),url("https://images.unsplash.com/${page.image}?auto=format&fit=crop&w=1200&q=86")` }}
              />
              {page.section === "Resources" && <p className="notice">Educational overview: validate recommendations against your product context, risk profile, and current platform documentation.</p>}
              {page.section === "Careers" && <p className="notice">No open roles are listed here. GEEZEE does not claim to be recruiting for a specific position on this page.</p>}
              {page.section === "Company" && <p>GEEZEE shares its working principles here without making unverified claims about client counts, awards, certifications, or business outcomes.</p>}
              <h2>Explore this area with context.</h2>
              <Link className="button button-primary" href="/project-enquiry">Discuss a related need <span aria-hidden="true">↗</span></Link>
            </article>
            <aside className="article-aside">
              <p className="eyebrow">Explore next</p>
              {related.map((item) => <Link className="related-link" href={`/${item.slug}`} key={item.slug}>{item.title}<span aria-hidden="true">→</span></Link>)}
              <Link className="related-link" href="/consultation">Request a consultation<span aria-hidden="true">↗</span></Link>
            </aside>
          </div>
        </section>
      )}

      {page.kind === "legal" && page.slug === "legal/sitemap" && (
      <section className="section-block">
        <div className="page-shell">
          <DirectoryGrid pages={pages} />
        </div>
      </section>
      )}

      {page.kind === "legal" && page.slug !== "legal/sitemap" && (
        <section className="section-block article-section">
          <div className="page-shell legal-draft">
            <p className="eyebrow">Information</p>
            <p className="notice notice-draft"><strong>Review required.</strong> This content is a draft and must be checked against actual company practices and applicable law before being treated as an official policy.</p>
            <p>Do not rely on this draft as legal advice. Confirm data processors, collection purposes, retention periods, access controls, and user rights with qualified counsel before using the website for live customer information.</p>
            <Link className="button button-secondary" href="/contact">Ask a question</Link>
          </div>
        </section>
      )}

      {page.kind === "concept" && (
        <section className="section-block">
          <div className="page-shell concept-detail">
            <div
              className="concept-art"
              role="img"
              aria-label={`Abstract visual for ${page.title}`}
              style={{ backgroundImage: `linear-gradient(140deg,rgba(6,27,99,.12),rgba(0,200,255,.15)),url("https://images.unsplash.com/${page.image}?auto=format&fit=crop&w=1200&q=86")` }}
            />
            <div>
              <p className="eyebrow">Demonstration only</p>
              <h2>A product direction to discuss, not a claimed case study.</h2>
              <p>This illustrative direction can help start a conversation about the workflow and the questions worth validating before product decisions are made.</p>
              <p className="notice notice-demo">No client, launch, metric, testimonial, or business result is represented on this page.</p>
              <Link className="button button-primary" href="/project-enquiry">Explore a similar challenge <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
