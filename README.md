# GEEZEE Technologies

The existing GEEZEE website is being expanded in phases. Phase 1 provides a Next.js App Router public site with a curated set of 100 routes, reusable TypeScript components, Tailwind CSS, and PostgreSQL-backed enquiry forms using Prisma.

The public routes cover company information, service details, industries, explicitly labeled portfolio concepts, resources, careers, enquiry forms, draft legal information, and clearly marked Phase 2 portal routes. Portfolio entries are demonstration concepts, not client case studies. No client outcomes, awards, testimonials, or connected analytics are claimed.

Client sign-in, project tracking, employee tools, and admin dashboards are not connected in Phase 1. The identity provider has not been selected; these routes display an explicit Phase 2 status rather than fake account or dashboard data.

## Requirements

- Node.js 20.9+ (Node.js 22 LTS recommended)
- npm
- Docker Desktop or another Docker Compose-compatible runtime for local PostgreSQL

## Local setup

1. Copy `.env.example` to `.env`. Replace the local PostgreSQL password and update `DATABASE_URL` to match it. Do not commit `.env` or use development credentials in production.
2. Start PostgreSQL:

   ```sh
   docker compose up -d postgres
   ```

3. Install dependencies, generate Prisma Client, and apply the checked-in migration:

   ```sh
   npm install
   npm run db:generate
   npm run db:deploy
   ```

4. Start Next.js:

   ```sh
   npm run dev
   ```

Open `http://localhost:3000`. The health endpoint at `/api/health` reports whether PostgreSQL is reachable. If the database is unavailable, inquiry submissions return an error instead of a success response.

## Production checks

```sh
npm run typecheck
npm run build
npm start
```

Set `DATABASE_URL` through the deployment platform's secret/environment configuration. Run `npm run db:deploy` as a controlled deployment migration step. Do not expose a production database or its credentials in the client bundle.

## Inquiry handling

The `POST /api/inquiries` endpoint validates input with Zod and stores contact, consultation, quote, project, partnership, and general career inquiries in PostgreSQL. It does not send email or upload resumes; career applicants can provide a portfolio/profile link. Configure real mail delivery, retention, access controls, and privacy terms before collecting production customer data.

## Page structure

The root homepage plus 99 named routes are generated from `lib/pages.ts`. The module checks the route total and slug uniqueness during builds. Directory pages link to their distinct detail pages; `/resources` includes client-side search. The `/legal/*` pages are drafts that require review against actual company practices and applicable law before publication.
