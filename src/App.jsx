import { useState } from "react";

const services = [
  {
    title: "Full Stack Development",
    description: "Seamless frontend and backend engineering for ambitious digital products.",
    image: "photo-1498050108023-c5249f4df085",
    icon: "bi-code-slash"
  },
  {
    title: "Software Development",
    description: "Thoughtfully architected applications, built to solve real business challenges.",
    image: "photo-1555066931-4365d14bab8c",
    icon: "bi-braces"
  },
  {
    title: "Mobile App Development",
    description: "Intuitive iOS and Android experiences designed for everyday use.",
    image: "photo-1551650975-87deedd944c3",
    icon: "bi-phone"
  },
  {
    title: "UI/UX Design",
    description: "Research-led interfaces and design systems that make complex products feel clear.",
    image: "photo-1558655146-d09347e92766",
    icon: "bi-bezier2"
  },
  {
    title: "Software Testing",
    description: "Quality engineering that helps your team ship with confidence.",
    image: "photo-1460925895917-afdab827c52f",
    icon: "bi-shield-check"
  },
  {
    title: "Database Systems",
    description: "Secure, efficient data foundations built for reliability and growth.",
    image: "photo-1544383835-bda2bc66a55d",
    icon: "bi-database"
  },
  {
    title: "Custom Software",
    description: "Purpose-built enterprise tools and workflow automation for your operations.",
    image: "photo-1553877522-43269d4ea984",
    icon: "bi-grid-1x2"
  },
  {
    title: "Web Development",
    description: "Responsive, high-performing websites and web applications.",
    image: "photo-1467232004584-a241de8bcf5d",
    icon: "bi-window"
  }
];

const imageUrl = (id, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function Brand({ footer = false }) {
  return (
    <a className={`brand d-inline-flex align-items-center gap-2${footer ? " brand-footer" : ""}`} href="#home" aria-label="GEEZEE home">
      <img src="/geezee.png" alt="" />
      <span>GEEZEE</span>
    </a>
  );
}

function Header() {
  return (
    <>
      <div className="topline">
        <div className="container d-flex justify-content-between">
          <span><i className="bi bi-envelope me-2" />geezeetechnologies@gmail.com</span>
          <span><i className="bi bi-geo-alt me-2" />California, USA</span>
        </div>
      </div>
      <nav className="navbar navbar-expand-lg navbar-light sticky-top site-nav">
        <div className="container">
          <Brand />
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#site-nav" aria-controls="site-nav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="site-nav">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#work">Our work</a></li>
              <li className="nav-item ms-lg-3"><a className="btn btn-primary-brand" href="#contact">Let's Talk <i className="bi bi-arrow-up-right ms-1" /></a></li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

function SectionHeading({ eyebrow, title, copy, centered = false }) {
  return (
    <div className={`section-heading${centered ? " text-center mx-auto" : ""}`}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow" />
      <div className="container hero-container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> Software engineering for what's next</div>
            <h1>We build software that <span>moves you forward.</span></h1>
            <p>From first idea to trusted product, GEEZEE brings design and engineering together to solve meaningful business challenges.</p>
            <div className="d-flex flex-wrap gap-3">
              <a className="btn btn-primary-brand btn-lg" href="#contact">Let's build together <i className="bi bi-arrow-up-right ms-2" /></a>
              <a className="btn btn-outline-brand btn-lg" href="#services">Explore services</a>
            </div>
            <div className="hero-proof"><span className="proof-icon"><i className="bi bi-stars" /></span><span><strong>Thoughtful by design.</strong><br />Engineered for what's next.</span></div>
          </div>
          <div className="col-lg-6">
            <div className="hero-art">
              <img src={imageUrl("photo-1518770660439-4636190af475", 1500)} alt="Detailed digital circuitry representing connected technology" fetchPriority="high" />
              <div className="hero-art-shade" />
              <div className="floating-card card-top"><span className="mini-icon"><i className="bi bi-diagram-3" /></span><span><strong>Connected systems</strong><small>Designed to scale</small></span></div>
              <div className="floating-card card-bottom"><span className="pulse-mark"><i className="bi bi-lightning-charge-fill" /></span><span><strong>Ideas into impact</strong><small>One thoughtful step at a time</small></span></div>
              <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            </div>
          </div>
        </div>
      </div>
      <div className="hero-bottom-line" />
    </section>
  );
}

function Services() {
  return (
    <section className="section-space" id="services">
      <div className="container">
        <SectionHeading eyebrow="What we do" title="Digital products, engineered with purpose." copy="The right mix of strategy, design, and technical execution to bring your next idea to life." centered />
        <div className="row g-4 mt-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-3" key={service.title}>
              <article className="service-card" style={{ "--card-delay": `${index * 55}ms` }}>
                <div className="service-image">
                  <img src={imageUrl(service.image, 850)} alt="" loading="lazy" />
                  <span className="service-icon"><i className={`bi ${service.icon}`} /></span>
                </div>
                <div className="service-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact" aria-label={`Discuss ${service.title}`}>Discuss this service <i className="bi bi-arrow-right" /></a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const highlights = [
    ["bi-bullseye", "Start with the why", "We learn your goals, users, and constraints before choosing a solution."],
    ["bi-braces-asterisk", "Craft with care", "Clean architecture and considered details make software easier to trust and evolve."],
    ["bi-graph-up-arrow", "Grow with confidence", "We build adaptable foundations that keep pace with your business."]
  ];

  return (
    <section className="about-section section-space" id="about">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="about-image">
              <img src={imageUrl("photo-1521737711867-e3b97375f902", 1300)} alt="Technology team working together around a table" loading="lazy" />
              <div className="about-image-note"><i className="bi bi-patch-check-fill" /><span>People-first<br /><strong>engineering</strong></span></div>
            </div>
          </div>
          <div className="col-lg-6">
            <SectionHeading eyebrow="A little about us" title="A good partner makes the complex feel clear." copy="GEEZEE is a software development team committed to building reliable digital experiences with care, clarity, and a long-term mindset." />
            <div className="about-highlights">
              {highlights.map(([icon, title, copy]) => (
                <div className="about-highlight" key={title}>
                  <span className="highlight-icon"><i className={`bi ${icon}`} /></span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  const projects = [
    {
      title: "Insightful business intelligence",
      type: "Analytics platform",
      tags: ["Web application", "Data"],
      image: "photo-1551288049-bebda4e38f71"
    },
    {
      title: "A simpler way to shop online",
      type: "Digital commerce",
      tags: ["E-commerce", "Experience"],
      image: "photo-1556742049-0cfed4f6a45d"
    },
    {
      title: "One clear view of operations",
      type: "Enterprise dashboard",
      tags: ["Custom software", "Cloud"],
      image: "photo-1460925895917-afdab827c52f"
    }
  ];

  return (
    <section className="section-space work-section" id="work">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3">
          <SectionHeading eyebrow="Selected capabilities" title="Made for the work that matters." copy="A glimpse of the digital experiences we help bring to life." />
          <a className="text-link mb-2" href="#contact">Have a project in mind? <i className="bi bi-arrow-up-right" /></a>
        </div>
        <div className="row g-4 mt-3">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.title}>
              <article className="work-card">
                <div className="work-image"><img src={imageUrl(project.image, 1000)} alt={`${project.type} interface concept`} loading="lazy" /></div>
                <div className="work-copy"><span>{project.type}</span><h3>{project.title}</h3><div className="work-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState({ kind: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ kind: "idle", message: "" });
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your inquiry.");
      form.reset();
      setStatus({ kind: "success", message: result.message });
    } catch (error) {
      setStatus({ kind: "error", message: error.message || "Unable to reach the server. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="contact-section section-space" id="contact">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <SectionHeading eyebrow="Start a conversation" title="Let's make something useful." copy="Share a little about what you have in mind. We’ll get back to you to talk through the next steps." />
            <div className="contact-details">
              <a href="mailto:geezeetechnologies@gmail.com"><span><i className="bi bi-envelope" /></span>geezeetechnologies@gmail.com</a>
              <div><span><i className="bi bi-geo-alt" /></span>California, USA</div>
            </div>
          </div>
          <div className="col-lg-7">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><h3>Tell us about your project</h3><p>We’ll follow up as soon as we can.</p></div>
              {status.message && <div className={`alert ${status.kind === "success" ? "alert-success" : "alert-danger"}`} role="status">{status.message}</div>}
              <div className="row g-3">
                <div className="col-md-6"><label className="form-label" htmlFor="contact-name">Your name</label><input className="form-control" id="contact-name" name="name" autoComplete="name" maxLength="120" required /></div>
                <div className="col-md-6"><label className="form-label" htmlFor="contact-email">Work email</label><input className="form-control" id="contact-email" name="email" type="email" autoComplete="email" maxLength="254" required /></div>
                <div className="col-12"><label className="form-label" htmlFor="contact-service">What can we help with?</label><select className="form-select" id="contact-service" name="service" defaultValue="Full Stack Development">{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></div>
                <div className="col-12"><label className="form-label" htmlFor="contact-message">A few project details</label><textarea className="form-control" id="contact-message" name="message" rows="4" maxLength="5000" required /></div>
                <div className="col-12 d-flex flex-wrap align-items-center gap-3"><button className="btn btn-primary-brand" type="submit" disabled={submitting}>{submitting ? "Sending..." : "Send inquiry"} <i className="bi bi-arrow-up-right ms-2" /></button><small>Your details are only used to respond to your inquiry.</small></div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div><Brand footer /><p>Thoughtful software engineering for ambitious ideas.</p></div>
          <div className="footer-links"><a href="#about">About</a><a href="#services">Services</a><a href="#work">Our work</a><a href="#contact">Contact</a></div>
          <a className="footer-email" href="mailto:geezeetechnologies@gmail.com">Let’s talk <i className="bi bi-arrow-up-right" /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} GEEZEE Technologies. All rights reserved.</span><span>Designed for what's next.</span></div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="trust-strip"><div className="container"><span><i className="bi bi-shield-check" /> Built with care</span><span><i className="bi bi-lightning-charge" /> Thoughtful delivery</span><span><i className="bi bi-layers" /> Ready to evolve</span><span><i className="bi bi-chat-dots" /> Collaborative by nature</span></div></div>
        <Services />
        <About />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
