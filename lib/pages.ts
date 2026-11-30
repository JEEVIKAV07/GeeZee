export type InquiryKind =
  | "contact"
  | "consultation"
  | "quote"
  | "project"
  | "technical-discovery"
  | "team-extension"
  | "partnership"
  | "career";

export type PageKind = "directory" | "article" | "form" | "concept" | "phase2" | "legal";

export type PageSection =
  | "Company"
  | "Services"
  | "Industries"
  | "Portfolio"
  | "Resources"
  | "Careers"
  | "Enquiries"
  | "Legal"
  | "Platform";

export interface SitePage {
  slug: string;
  section: PageSection;
  title: string;
  summary: string;
  kind: PageKind;
  image: string;
  inquiryKind?: InquiryKind;
}

type Row = [slug: string, title: string, summary: string];

function makePages(
  section: PageSection,
  prefix: string,
  rows: Row[],
  kind: PageKind = "article"
): SitePage[] {
  return rows.map(([slug, title, summary]) => ({
    slug: slug ? (prefix ? `${prefix}/${slug}` : slug) : prefix,
    section,
    title,
    summary,
    kind,
    image: imageFor(section, slug)
  }));
}

function imageFor(section: PageSection, slug = ""): string {
  const topicImages: Record<string, string> = {
    "full-stack-development": "photo-1498050108023-c5249f4df085",
    "custom-software": "photo-1553877522-43269d4ea984",
    "web-platforms": "photo-1467232004584-a241de8bcf5d",
    "mobile-apps": "photo-1551650975-87deedd944c3",
    "product-design": "photo-1558655146-d09347e92766",
    "quality-engineering": "photo-1460925895917-afdab827c52f",
    "data-platforms": "photo-1544383835-bda2bc66a55d",
    "cloud-engineering": "photo-1518770660439-4636190af475",
    "api-development": "photo-1558494949-ef010cbdcc31",
    "legacy-modernization": "photo-1451187580459-43490279c0fa",
    "platform-maintenance": "photo-1581091226825-a6a2a5aee158",
    "healthcare-scheduling": "photo-1576091160399-112ba8d25d1d",
    "retail-commerce": "photo-1556742049-0cfed4f6a45d",
    "retail-commerce-demo": "photo-1556742049-0cfed4f6a45d",
    "supply-chain-dashboard": "photo-1586528116311-ad8dd3c8310d",
    "learning-platform": "photo-1501504905252-473c47e087f8",
    "field-service": "photo-1581091226825-a6a2a5aee158",
    "financial-planning": "photo-1460925895917-afdab827c52f",
    "property-operations": "photo-1486406146926-c627a92ad1ab",
    "energy-monitor": "photo-1473341304170-971dccb5ac1e",
    "customer-support": "photo-1556761175-b413da4baf72",
    "productivity-workspace": "photo-1497366754035-f200968a6e72",
    "mobile-onboarding": "photo-1512499617640-c74ae3a79d37"
  };
  if (topicImages[slug]) return topicImages[slug];
  const images: Record<PageSection, string> = {
    Company: "photo-1521737711867-e3b97375f902",
    Services: "photo-1498050108023-c5249f4df085",
    Industries: "photo-1486406146926-c627a92ad1ab",
    Portfolio: "photo-1551288049-bebda4e38f71",
    Resources: "photo-1456324504439-367cee3b3c32",
    Careers: "photo-1521737711867-e3b97375f902",
    Enquiries: "photo-1497366754035-f200968a6e72",
    Legal: "photo-1450101499163-c8848c66ca85",
    Platform: "photo-1518770660439-4636190af475"
  };
  return images[section];
}

const companyPages = makePages("Company", "company", [
  ["", "Company", "Learn how GEEZEE approaches software engineering, quality, and long-term collaboration."],
  ["about", "About GEEZEE", "Get to know our software engineering practice, working principles, and the way we collaborate with clients."],
  ["our-approach", "Our approach", "We begin with context and constraints, then shape a practical path from discovery to delivery."],
  ["engineering-principles", "Engineering principles", "Our engineering decisions emphasize clarity, maintainability, accessibility, and measured trade-offs."],
  ["quality-practices", "Quality practices", "Quality is designed into planning, code review, automated checks, and release readiness."],
  ["security-by-design", "Security by design", "Security considerations belong in architecture and delivery, not as a last-minute checklist."],
  ["technical-architecture", "Technical architecture", "We choose architecture around product needs, operational capacity, and future change."],
  ["accessibility", "Accessibility commitment", "Accessible experiences make digital products more usable across abilities and contexts."]
], "directory").map((page): SitePage => page.slug === "company" ? page : { ...page, kind: "article" });

const servicePages = makePages("Services", "services", [
  ["", "Software development services", "Explore focused engineering capabilities that can be combined around your product goals."],
  ["full-stack-development", "Full-stack development", "Bring interface, application logic, and data workflows together in one coherent product."],
  ["custom-software", "Custom software", "Replace brittle workarounds with software shaped around the way your organization operates."],
  ["web-platforms", "Web platforms", "Build accessible, responsive web applications with clear ownership boundaries and reliable performance."],
  ["mobile-apps", "Mobile app development", "Design and engineer mobile experiences that serve real tasks on the devices people use."],
  ["product-design", "Product and UI/UX design", "Turn user research and product requirements into understandable interfaces and reusable design systems."],
  ["quality-engineering", "Quality engineering", "Reduce release risk through test strategy, automation, and repeatable quality checks."],
  ["data-platforms", "Database and data platforms", "Create dependable data models and APIs that support reporting, operations, and future product needs."],
  ["cloud-engineering", "Cloud engineering", "Plan cloud workloads around reliability, security, cost awareness, and the team's operating model."],
  ["api-development", "API development and integration", "Connect products with well-defined APIs, validated contracts, and observable integrations."],
  ["legacy-modernization", "Legacy modernization", "Improve aging systems incrementally while protecting the workflows people still rely on."],
  ["platform-maintenance", "Platform maintenance and support", "Keep software healthy with clear maintenance routines, dependency updates, and operational handover."]
], "directory").map((page): SitePage => page.slug === "services" ? page : { ...page, kind: "article" });

const industryPages = makePages("Industries", "industries", [
  ["", "Industries we support", "Explore how thoughtful engineering can address the distinct workflows and constraints across industries."],
  ["financial-services", "Financial services", "Design financial workflows with careful attention to data handling, auditability, and clear customer journeys."],
  ["healthcare", "Healthcare", "Support care operations with privacy-conscious experiences and dependable information workflows."],
  ["education", "Education", "Create learning and administration tools that work for students, educators, and support teams."],
  ["retail-commerce", "Retail and commerce", "Connect product discovery, catalog operations, and checkout into a coherent commerce experience."],
  ["manufacturing", "Manufacturing", "Make production, quality, and inventory information easier to coordinate across teams."],
  ["logistics", "Logistics and transportation", "Help teams coordinate dispatch, shipment visibility, and exception handling across moving operations."],
  ["real-estate", "Real estate and property", "Improve property operations with clear tenant, maintenance, and portfolio workflows."],
  ["professional-services", "Professional services", "Support client delivery with tools for scheduling, collaboration, and consistent service operations."],
  ["media-entertainment", "Media and entertainment", "Build content and audience experiences with manageable publishing and distribution workflows."],
  ["travel-hospitality", "Travel and hospitality", "Simplify discovery, booking, and service coordination for travel and hospitality teams."],
  ["nonprofit", "Nonprofit organizations", "Help mission-focused teams manage programs, supporters, and service delivery with accessible tools."],
  ["energy-utilities", "Energy and utilities", "Present operational information clearly while planning for reliability and responsible data access."],
  ["agriculture", "Agriculture", "Connect field activity, supply information, and operational planning in practical digital workflows."],
  ["public-sector", "Public sector", "Design accessible public services with transparent processes and dependable information handling."]
], "directory").map((page): SitePage => page.slug === "industries" ? page : { ...page, kind: "article" });

const portfolioPages = makePages("Portfolio", "portfolio", [
  ["", "Portfolio concepts", "Review clearly labeled demonstration concepts that show possible product directions, not claimed client work."],
  ["healthcare-scheduling", "Care coordination scheduling concept", "A demonstration concept for coordinating appointment requests, reminders, and staff availability in one interface."],
  ["retail-commerce-demo", "Accessible commerce storefront concept", "A demonstration concept for product discovery, accessible catalog browsing, and a streamlined checkout journey."],
  ["supply-chain-dashboard", "Supply chain visibility concept", "A demonstration concept for surfacing shipment status, delayed items, and operational exceptions."],
  ["learning-platform", "Modular learning platform concept", "A demonstration concept for course navigation, learning activities, and educator-managed content."],
  ["field-service", "Field service operations concept", "A demonstration concept for assigning work, capturing field updates, and tracking follow-up tasks."],
  ["financial-planning", "Personal finance planning concept", "A demonstration concept for organizing budgets and account activity without representing a financial product."],
  ["property-operations", "Property maintenance workspace concept", "A demonstration concept for routing tenant requests and coordinating maintenance work."],
  ["energy-monitor", "Energy usage insight concept", "A demonstration concept for presenting energy consumption trends and facility-level observations."],
  ["customer-support", "Customer support workspace concept", "A demonstration concept for organizing customer conversations and knowledge resources for support teams."],
  ["productivity-workspace", "Team productivity workspace concept", "A demonstration concept for coordinating shared work, review states, and team knowledge."],
  ["mobile-onboarding", "Mobile onboarding journey concept", "A demonstration concept for a clear, accessible onboarding sequence across common mobile screen sizes."]
], "directory").map((page): SitePage => page.slug === "portfolio" ? page : { ...page, kind: "concept" });

const resourcePages = makePages("Resources", "resources", [
  ["", "Insights and resources", "Search practical notes, tutorials, and explainers about software product design and engineering."],
  ["accessible-design-foundations", "Accessible design foundations", "Start with semantic structure, keyboard support, readable contrast, and clear feedback states."],
  ["api-versioning", "A practical guide to API versioning", "Choose API evolution strategies that communicate change and give consumers a safe transition path."],
  ["automated-testing-pyramid", "Choosing an automated testing mix", "Balance fast unit checks, integration coverage, and a small set of confidence-building end-to-end tests."],
  ["database-indexing-basics", "Database indexing fundamentals", "Use query patterns and measured plans to guide indexes instead of adding them by guesswork."],
  ["reliable-background-jobs", "Designing reliable background jobs", "Make asynchronous tasks observable, idempotent where possible, and explicit about retry behavior."],
  ["event-driven-systems", "When event-driven systems fit", "Evaluate coupling, delivery guarantees, operational complexity, and team readiness before adding messaging."],
  ["frontend-performance-checklist", "Frontend performance checklist", "Prioritize responsive images, route-level payloads, rendering work, and real-user measurements."],
  ["full-stack-estimation", "Estimating full-stack product work", "Break uncertainty into discovery, implementation, review, and operational readiness rather than one optimistic number."],
  ["secure-session-management", "Session management essentials", "Understand cookie flags, session expiry, revocation, and the boundaries of browser-based credentials."],
  ["responsive-design-systems", "Building responsive design systems", "Define fluid layout rules and reusable components that adapt without one-off breakpoint patches."],
  ["observability-practices", "Observability for application teams", "Combine actionable logs, service metrics, and traces with ownership and incident response habits."],
  ["technical-discovery-checklist", "Running useful technical discovery", "Translate goals, constraints, and unknowns into a decision record and a testable delivery plan."],
  ["data-privacy-by-design", "Data privacy by design", "Collect only necessary information, limit access, and plan retention before a form reaches production."],
  ["developer-onboarding", "A better developer onboarding path", "Document the shortest safe path from a fresh checkout to a tested change and a running service."],
  ["ci-cd-release-safety", "Safer CI/CD release practices", "Use repeatable checks, deployment gates, and clear rollback ownership to reduce release uncertainty."],
  ["modernizing-legacy-software", "Modernizing legacy software incrementally", "Map the existing system's valuable behavior before extracting, replacing, or redesigning components."],
  ["mobile-offline-first", "Planning offline-capable mobile experiences", "Decide what must work offline, how data conflicts resolve, and how users understand sync state."],
  ["postgres-data-modeling", "PostgreSQL data modeling notes", "Use domain relationships, constraints, and migration practices to make persisted data dependable."],
  ["product-analytics-ethics", "Responsible product analytics", "Define useful product questions while minimizing personal data and avoiding misleading metrics."],
  ["contract-testing-apis", "Contract testing for APIs", "Make interface expectations explicit so independently changing services can detect incompatibility early."],
  ["web-accessibility", "Web accessibility review workflow", "Pair automated checks with keyboard, screen-reader, zoom, and content-clarity reviews."],
  ["web-security-headers", "Understanding browser security headers", "Learn how policies such as CSP and frame restrictions reduce specific browser-side risks."],
  ["writing-technical-requirements", "Writing testable technical requirements", "Describe outcomes, constraints, failure states, and acceptance signals in language teams can verify."],
  ["zero-downtime-migrations", "Planning safer database migrations", "Separate schema changes into compatible steps and rehearse the rollback and verification plan."]
], "directory").map((page): SitePage => page.slug === "resources" ? page : { ...page, kind: "article" });

const careerPages = makePages("Careers", "careers", [
  ["", "Careers at GEEZEE", "Learn about our working principles and how to share interest without implying that roles are currently open."],
  ["internships", "Internships", "Internship opportunities are not currently published; this page explains how future listings will be shared."],
  ["early-career", "Early-career engineering", "We value clear fundamentals, curiosity, and thoughtful communication in early-career applications."],
  ["software-engineering", "Software engineering careers", "Explore the practices and collaboration expected in software engineering work at GEEZEE."],
  ["product-design-career", "Product design careers", "Learn how product designers partner with engineering and stakeholders to make complex workflows clearer."],
  ["quality-engineering-career", "Quality engineering careers", "Quality engineering spans test design, automation, risk analysis, and feedback throughout delivery."],
  ["hiring-process", "Our hiring process", "A respectful hiring process should communicate expectations, steps, and feedback without unnecessary surprises."],
  ["general-application", "General application", "Share a short introduction and portfolio link; this is an expression of interest, not an active job listing."]
], "directory").map((page): SitePage => page.slug === "careers" ? page : page.slug === "careers/general-application" ? { ...page, kind: "form", inquiryKind: "career" } : { ...page, kind: "article" });

const enquiryPages: SitePage[] = [
  { slug: "contact", section: "Enquiries", title: "Contact GEEZEE", summary: "Send a general message to start a conversation with the GEEZEE team.", kind: "form", image: imageFor("Enquiries"), inquiryKind: "contact" },
  { slug: "consultation", section: "Enquiries", title: "Book a consultation", summary: "Request a focused conversation about your product goals, constraints, and possible next steps.", kind: "form", image: imageFor("Enquiries"), inquiryKind: "consultation" },
  { slug: "request-a-quote", section: "Enquiries", title: "Request a project quote", summary: "Describe the outcomes, scope, and timing you have in mind so the team can assess the request.", kind: "form", image: imageFor("Enquiries"), inquiryKind: "quote" },
  { slug: "project-enquiry", section: "Enquiries", title: "Project enquiry", summary: "Share your project context and receive a follow-up about a suitable discovery path.", kind: "form", image: imageFor("Enquiries"), inquiryKind: "project" },
  { slug: "technical-discovery", section: "Enquiries", title: "Technical discovery", summary: "Request a structured discussion to clarify technical unknowns and identify useful validation work.", kind: "form", image: imageFor("Enquiries"), inquiryKind: "technical-discovery" },
  { slug: "team-extension", section: "Enquiries", title: "Team extension enquiry", summary: "Discuss capability gaps, collaboration boundaries, and delivery expectations before considering team extension.", kind: "form", image: imageFor("Enquiries"), inquiryKind: "team-extension" },
  { slug: "partnership-enquiry", section: "Enquiries", title: "Partnership enquiry", summary: "Tell us about a potential delivery or technology partnership and the teams it would serve.", kind: "form", image: imageFor("Enquiries"), inquiryKind: "partnership" }
];

const legalPages = makePages("Legal", "legal", [
  ["privacy", "Privacy notice", "This draft explains inquiry data handling for review; publish only after confirming actual processing and retention practices."],
  ["terms", "Website terms", "This draft terms page needs review by qualified counsel before it is treated as binding or published as final."],
  ["cookies", "Cookie information", "Document only cookies and tracking that are actually enabled; no analytics integration is claimed by this page."],
  ["data-handling", "Data handling and retention", "Define access, retention, deletion, and processor responsibilities before accepting live customer information."],
  ["accessibility-statement", "Accessibility statement", "This draft records accessibility intent and should be updated after a documented audit of the deployed experience."],
  ["sitemap", "Site map", "Browse the public company, services, industries, concept portfolio, resource, career, and utility sections."]
], "legal");

const platformPages = makePages("Platform", "", [
  ["client-portal", "Client portal", "Phase 2: authenticated client access is not connected; no account or project information is available here."],
  ["project-tracking", "Project tracking", "Phase 2: project tracking requires an identity provider and authorized project data source."],
  ["client-documents", "Client documents", "Phase 2: document access is not enabled; do not upload or expect files to be stored on this page."],
  ["sign-in", "Secure sign-in", "Phase 2: identity provider selection is pending; sign-in is intentionally unavailable."],
  ["employee-dashboard", "Employee workspace", "Phase 2: employee tools require verified identity, assigned roles, and approved internal data."],
  ["admin-dashboard", "Administration workspace", "Phase 2: administration controls are not enabled and no analytics or operational data is shown."]
], "phase2");

export const pages: SitePage[] = [
  ...companyPages,
  ...servicePages,
  ...industryPages,
  ...portfolioPages,
  ...resourcePages,
  ...careerPages,
  ...enquiryPages,
  ...legalPages,
  ...platformPages
];

const routeSlugs = new Set(pages.map((page) => page.slug));
const pageTitles = new Set(pages.map((page) => page.title));
const pageSummaries = new Set(pages.map((page) => page.summary));
const pagesMissingFormTypes = pages.filter((page) => page.kind === "form" && !page.inquiryKind);

if (
  pages.length !== 99 ||
  routeSlugs.size !== pages.length ||
  pageTitles.size !== pages.length ||
  pageSummaries.size !== pages.length ||
  pagesMissingFormTypes.length > 0
) {
  throw new Error(
    `Expected 99 unique non-home pages with unique titles and summaries; found ${pages.length} routes, ${routeSlugs.size} slugs, ${pageTitles.size} titles, and ${pageSummaries.size} summaries.`
  );
}

export const totalPageCount = pages.length + 1;

export function getPage(slug: string): SitePage | undefined {
  return pages.find((page) => page.slug === slug);
}

export function getSectionPages(section: PageSection): SitePage[] {
  return pages.filter((page) => page.section === section && page.kind !== "directory");
}

export const resourcePagesForSearch = getSectionPages("Resources").map(({ slug, title, summary }) => ({
  slug,
  title,
  summary
}));
