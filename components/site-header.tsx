import Image from "next/image";
import Link from "next/link";

const links = [
  ["Company", "/company"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Portfolio", "/portfolio"],
  ["Resources", "/resources"],
  ["Careers", "/careers"]
];

export function SiteHeader() {
  return (
    <>
      <div className="topline">
        <div className="page-shell flex items-center justify-between">
          <a href="mailto:geezeetechnologies@gmail.com">geezeetechnologies@gmail.com</a>
          <span>California, USA</span>
        </div>
      </div>
      <header className="site-header">
        <div className="page-shell header-content">
          <Link className="brand" href="/" aria-label="GEEZEE home">
            <Image src="/geezee.png" alt="" width={42} height={42} priority />
            <span>GEEZEE</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
            <Link className="button button-primary nav-cta" href="/consultation">Let&apos;s talk</Link>
          </nav>
          <details className="mobile-nav">
            <summary aria-label="Open navigation menu"><span className="menu-icon" /></summary>
            <nav aria-label="Mobile navigation">
              {links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
              <Link className="button button-primary" href="/consultation">Let&apos;s talk</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
