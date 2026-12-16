# NEXORA · Free SaaS Website Template

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/nexora-free-saas-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/nexora-free-saas-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/nexora.html](https://docs.jawadiftikhar.com/docs/nexora.html) - setup, customisation, deployment and connecting real data.

A **free, open-source SaaS website template** and interactive workspace demo built with React, TypeScript and custom CSS. It includes a complete marketing site, authentication screens, onboarding, member dashboard, project and task management, CRM, files, analytics, billing simulation and a separate admin area.

**Live demo:** https://nexora.jawadiftikhar.com/  
**Download / source:** https://github.com/jawadcraft/nexora-free-saas-template

> One workspace. Complete control. Better decisions.

If you are searching for a free SaaS template, a React SaaS dashboard, an admin dashboard template, an open-source SaaS boilerplate or a complete frontend project to learn from, this repository is built to be downloaded, explored and rebranded.

## Hire the developer

Need this template customized, a premium redesign, real integrations, a backend, authentication, payments or an entirely new website? I am available for freelance and product work.

- **Website & contact:** https://www.jawadiftikhar.com#contact
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+923076987496](https://wa.me/923076987496)
- **All projects:** https://www.jawadiftikhar.com/projects

## Download and run

```bash
git clone https://github.com/jawadcraft/nexora-free-saas-template.git
cd nexora-free-saas-template
npm install
npm run dev
```

Production checks:

```bash
npm run build
npm run lint
```

The build also generates route-level SEO HTML, `sitemap.xml`, `robots.txt` and the GitHub Pages SPA fallback.

## Demo account

| Field | Value |
| --- | --- |
| Email | `demo@nexora.app` |
| Password | `demo1234` |

Any seeded teammate email with a 6+ character password also opens the demo. Authentication is **simulated**: demo credentials are compared in the browser, no password is written to LocalStorage, and no production security is claimed. The `/admin` area demonstrates role-based navigation, not secure authorization.

## What is included

- Public marketing site: home, features + detail, solutions + detail, pricing, download, about, contact, blog + article, customers, case studies + detail, FAQ, help, privacy and terms
- Auth experience: login, register, forgot/reset password, email verification, two-factor and success screens
- Eight-step onboarding flow
- Member workspace: dashboard, projects CRUD, project settings, tasks list/board/calendar, task detail and comments, full Kanban board, calendar CRUD, team directory + profiles, customer CRM, files, analytics, reports with CSV export, notifications, activity, inbox, global search and command palette (`Ctrl/⌘ + K`)
- Settings: profile, account, workspace, team roles, notifications, appearance (light/dark/system), security, billing, plan switching, invoices and preferences
- Admin workspace: overview, users, workspaces, projects, subscriptions, transactions, reports, content staging, activity and platform settings
- Light and dark themes, responsive layouts, keyboard focus states, reduced-motion support, accessible dialogs and a custom scrollbar
- 8 projects, 35 tasks, 8 team members, 15 customers, 20 notifications, 12 calendar events, 12 activity records, 6 conversations, 3 plans and 8 invoices

Every visible data control is backed by local state. CRUD changes, plan changes, notification read state, replies, file metadata and settings survive a refresh until you reset demo data.

## Stack

- React 19 + TypeScript, built with Vite
- React Router DOM
- Custom CSS with design tokens (no Tailwind, Bootstrap or component CSS framework)
- Zustand + LocalStorage persistence
- Framer Motion for interface motion
- Lucide React icons
- Recharts data visualization
- React Hook Form + Zod for forms
- No backend, database, API key or payment gateway is required

## Project structure

```text
src/
  assets/            generated artwork and fonts
  components/        common, layout, navigation, marketing, admin, tasks, ui
  config/             brand, navigation, plans, marketing content
  data/               coherent seed data
  hooks/              page metadata helper
  pages/              marketing, auth, onboarding, app, admin
  stores/             Zustand application and UI state
  styles/             tokens, global CSS, UI, layout, marketing, app pages
  types/              typed domain models
  utils/              currency, dates, image discovery
scripts/              post-build SEO and asset tooling
.github/workflows/    GitHub Pages deployment
```

## Local data model

Typed entities live in `src/types`, seed data in `src/data/seed.ts`, and persisted state in `src/stores/useAppStore.ts` (Zustand `persist` middleware). The store exposes typed operations such as `createProject`, `updateTask`, `createCustomer`, `addMember`, `updateSubscription` and `resetDemoData`.

Nothing sensitive is stored. The session contains a demo name, email, role and timestamp. Reset the whole experience from **Settings → Preferences → Reset demo data**.

## SEO and GitHub Pages

The template is prepared for search discovery and static hosting:

- Unique title, description, canonical URL, Open Graph and Twitter metadata
- Organization, WebSite, SoftwareApplication, WebPage, BlogPosting, Article and breadcrumb JSON-LD
- Route-specific static HTML entry points for public pages
- `sitemap.xml`, `robots.txt`, web manifest and a 1200 × 630 social preview image
- SPA `404.html` fallback that preserves deep links on GitHub Pages
- `%BASE_URL%`-aware favicon, manifest and router basename
- GitHub Actions workflow for GitHub Pages deployment

`VITE_BASE_PATH` and `VITE_SITE_URL` live in `.env.production`. The production site is served from the custom domain `nexora.jawadiftikhar.com`, so the base path is `/`. Change these values and `public/CNAME` if you fork the repository under a different name or deploy to another domain.

## Currency

The demo displays Pakistani rupees with the `Rs` prefix. Conversion is centralized in `src/utils/currency.ts`. The brief contained both “1 PKR = 0.13 USD” and “Rs 100 = $0.36”; those conflict. The project follows the concrete example and market-scale relationship (about **Rs 278 per USD**, so Rs 100 ≈ $0.36). Change `PKR_PER_USD` in one place if a different demo rate is required.

## Contact details

The fictional NEXORA studio is in Karachi, Pakistan:

- Studio 04, Clifton Block 5, Karachi 75600, Pakistan
- `+92 21 555 0148`
- `hello@nexora.pk`
- Karachi time · Asia/Karachi

These details are part of the demo identity, not a working support desk.

## Visual assets

All original NEXORA visual assets are reserved to **Jawad Iftikhar** under `ASSET-LICENSE.md`. The source code is released under the MIT license in `LICENSE`.

- Brand mark and favicon: `public/nexora-mark.svg` (500 × 500 vector)
- Social preview: `public/og-image.png` (1200 × 700)
- Blog covers: `src/assets/blog/`
- Marketing artwork: `src/assets/visuals/`

`src/utils/blogImages.ts` and `src/utils/visualImages.ts` discover the artwork at build time. If an asset is missing, the interface falls back gracefully instead of showing a broken image.

## Design notes

The visual direction is an original warm editorial system: bone paper, ink-led hierarchy, rounded media panels, fine rules and a restrained signal palette. It takes cues from the supplied reference's composition and confidence, not its identity or content. Type is Manrope for display and Inter for interface copy.

## Honest limits

This is a frontend demonstration. Authentication, billing, invitations, file uploads, admin permissions and external integrations are simulated. There is no server, no payment processing and no cloud file storage. Customer and testimonial names are fictional.

## License

- **Code:** MIT
- **Visual assets:** reserved to Jawad Iftikhar. See `ASSET-LICENSE.md`.

If you need commercial permission for the visual assets or a custom build, contact [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com).
