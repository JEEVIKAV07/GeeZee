import Image from "next/image";
import Link from "next/link";
import { getSectionPages, totalPageCount } from "@/lib/pages";

const services = getSectionPages("Services").slice(0, 4);
const concepts = getSectionPages("Portfolio").slice(0, 3);

export default function HomePage() {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-orb" />
        <div className="page-shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Software engineering for what&apos;s next</p>
            <h1>We build software that <span>moves you forward.</span></h1>
            <p className="hero-description">
              GEEZEE brings product thinking, considered design, and dependable engineering together to solve meaningful business challenges.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" href="/project-enquiry">Discuss a project <span aria-hidden="true">↗</span></Link>
              <Link className="button button-secondary button-large" href="/services">Explore services</Link>
            </div>
            <p className="hero-note"><span className="note-symbol">✳</span> Thoughtful by design. Engineered for what&apos;s next.</p>
          </div>
          <div className="hero-visual">
            <Image
              src="/geezee.png"
              alt="GEEZEE brand mark"
              className="hero-mark"
              width={300}
              height={300}
              priority
            />
            <div className="visual-glass visual-glass-top"><span className="glass-icon">⌘</span><span><strong>Connected systems</strong><small>Designed to scale</small></span></div>
            <div className="visual-glass visual-glass-bottom"><span className="glass-icon">↗</span><span><strong>Ideas into impact</strong><small>One clear step at a time</small></span></div>
            <div className="visual-ring ring-a" /><div className="visual-ring ring-b" />
          </div>
        </div>
      </section>

      <section className="trust-row" aria-label="Our working principles">
        <div className="page-shell trust-items">
          <span><i>◇</i> Clarity before code</span>
          <span><i>◈</i> Quality throughout</span>
          <span><i>↗</i> Built to evolve</span>
          <span><i>◎</i> Collaborative delivery</span>
        </div>
      </section>

      <section className="section-block">
        <div className="page-shell">
          <div className="section-heading centered">
            <p className="eyebrow">What we do</p>
            <h2>Digital products, engineered with purpose.</h2>
            <p>Bring a focused capability or combine disciplines around the needs of your product and team.</p>
          </div>
          <div className="card-grid service-grid">
            {services.map((service) => (
              <article className="content-card service-tile" key={service.slug}>
                <span className="tile-symbol" aria-hidden="true">✦</span>
                <h3><Link href={`/${service.slug}`}>{service.title}</Link></h3>
                <p>{service.summary}</p>
                <Link className="text-link" href={`/${service.slug}`}>Explore capability <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
          <div className="center-action"><Link className="button button-secondary" href="/services">View all services <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>

      <section className="section-block section-tint">
        <div className="page-shell about-grid">
          <div className="about-visual">
            <Image src="/geezee.png" alt="" width={300} height={300} />
            <div className="about-caption"><strong>Engineering with care</strong><span>Clear decisions. Practical delivery.</span></div>
          </div>
          <div>
            <p className="eyebrow">A little about us</p>
            <h2 className="section-title">Make the complex feel clear.</h2>
            <p className="body-copy">We learn the context behind a request before choosing a technical approach. That makes room for honest trade-offs, useful prototypes, and software teams can maintain.</p>
            <ul className="principle-list">
              <li><span>01</span><div><strong>Understand the work</strong><p>Start from real users, workflows, and constraints.</p></div></li>
              <li><span>02</span><div><strong>Build with intention</strong><p>Keep quality, accessibility, and security in view.</p></div></li>
              <li><span>03</span><div><strong>Leave a clear handover</strong><p>Make the product understandable to the people who own it.</p></div></li>
            </ul>
            <Link className="text-link" href="/company/about">More about GEEZEE <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="page-shell">
          <div className="section-heading">
            <p className="eyebrow">Portfolio</p>
            <h2>Product ideas, shown as demonstrations.</h2>
            <p>These are interface concepts for illustration, not client engagements or claims of delivered outcomes.</p>
          </div>
          <div className="card-grid">
            {concepts.map((concept) => (
              <article className="content-card concept-card" key={concept.slug}>
                <span className="card-kicker">Demonstration concept</span>
                <h3><Link href={`/${concept.slug}`}>{concept.title}</Link></h3>
                <p>{concept.summary}</p>
                <Link className="text-link" href={`/${concept.slug}`}>View concept details <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
          <div className="center-action"><Link className="button button-secondary" href="/portfolio">Browse concept portfolio</Link></div>
        </div>
      </section>

      <section className="cta-band">
        <div className="page-shell cta-content">
          <div><p className="eyebrow">Start a conversation</p><h2>Have a challenge worth solving?</h2><p>Tell us what you are working toward. We&apos;ll start with context, not a pre-made pitch.</p></div>
          <div className="cta-actions">
            <Link className="button button-white" href="/consultation">Request a consultation <span aria-hidden="true">↗</span></Link>
            <Link className="cta-quiet-link" href="/request-a-quote">Request a quote</Link>
          </div>
        </div>
      </section>
      <div className="page-count-note" aria-label={`This site contains ${totalPageCount} structured pages`}>{totalPageCount} structured pages</div>
    </main>
  );
}
