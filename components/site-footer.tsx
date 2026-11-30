import Image from "next/image";
import Link from "next/link";

const legalLinks = [
  ["Privacy notice", "/legal/privacy"],
  ["Website terms", "/legal/terms"],
  ["Data handling", "/legal/data-handling"],
  ["Site map", "/legal/sitemap"]
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="brand brand-inverted" href="/">
              <Image src="/geezee.png" alt="" width={40} height={40} />
              <span>GEEZEE</span>
            </Link>
            <p>Thoughtful software engineering for ambitious ideas.</p>
            <a href="mailto:geezeetechnologies@gmail.com">geezeetechnologies@gmail.com</a>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <Link href="/services">Services</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/portfolio">Portfolio concepts</Link>
            <Link href="/resources">Resources</Link>
          </div>
          <div className="footer-column">
            <h2>Company</h2>
            <Link href="/company/about">About</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/client-portal">Client portal status</Link>
          </div>
          <div className="footer-column">
            <h2>Information</h2>
            {legalLinks.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} GEEZEE Technologies.</span>
          <span>Blue-and-white engineering, built with care.</span>
        </div>
      </div>
    </footer>
  );
}
