#!/usr/bin/env node
/**
 * Post-build SEO for GitHub Pages.
 * - writes unique static HTML entry points for public routes
 * - injects route-specific metadata and JSON-LD
 * - writes sitemap.xml, robots.txt and the SPA 404 fallback
 *
 * No secrets are read. VITE_* values are public deployment settings.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const envFile = join(root, '.env.production')
const fileEnv = existsSync(envFile)
  ? Object.fromEntries(readFileSync(envFile, 'utf8').split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith('#') && line.includes('=')).map((line) => { const index = line.indexOf('='); return [line.slice(0, index), line.slice(index + 1)] }))
  : {}
const env = { ...fileEnv, ...process.env }
const base = `${(env.VITE_BASE_PATH || '/').replace(/\/+$/, '')}/`.replace(/^([^/])/, '/$1')
const siteUrl = `${(env.VITE_SITE_URL || 'https://jawadiftikhar-dev.github.io/nexora-free-saas-template').replace(/\/+$/, '')}/`
const absolute = (path) => path === '/' ? siteUrl : `${siteUrl}${path.replace(/^\/+|\/+$/g, '')}/`
const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

const routes = [
  { path: '/', title: 'NEXORA | Free SaaS Website Template (React + TypeScript)', description: 'Download NEXORA, a free open-source SaaS website template built with React and TypeScript: marketing site, dashboard, CRM, analytics, billing demo and admin.', priority: '1.0' },
  { path: '/download', title: 'Download Free SaaS Template | NEXORA React Workspace', description: 'Download the free NEXORA SaaS template. Clone the React + TypeScript source, run the demo and customize the marketing site, dashboard, CRM, billing and admin.', priority: '0.95' },
  { path: '/features', title: 'SaaS Template Features | Projects, CRM & Analytics | NEXORA', description: 'Explore the NEXORA SaaS template features: project management, tasks, CRM, analytics, files, team administration and workspace controls.', priority: '0.9' },
  { path: '/features/project-command', title: 'Project Management Template | NEXORA SaaS UI', description: 'A production-style project management interface with grid and list views, milestone tracking, owners, team members and project settings.', priority: '0.8' },
  { path: '/features/task-orchestration', title: 'Task Management Template | Kanban, List & Calendar', description: 'Task orchestration for SaaS products: Kanban drag-and-drop, list and calendar views, comments, checklists, labels and assignments.', priority: '0.8' },
  { path: '/features/customer-context', title: 'CRM Dashboard Template | Customer Context | NEXORA', description: 'A polished CRM interface with a customer directory, status tags, notes, activity history, linked projects and relationship value tracking.', priority: '0.8' },
  { path: '/features/analytics', title: 'SaaS Analytics Dashboard Template | Recharts', description: 'Analytics built on real demo data: completion trends, workload, project progress and CSV export, all in a responsive React interface.', priority: '0.8' },
  { path: '/features/workspace-control', title: 'Workspace Admin Template | Roles & Settings', description: 'A full settings and administration surface for workspace identity, members, roles, themes, notifications, security and billing simulation.', priority: '0.8' },
  { path: '/features/files', title: 'File Management UI Template | Local Upload Demo', description: 'File workspace with folders, categories, search, storage visualization, local upload metadata, rename and delete interactions.', priority: '0.8' },
  { path: '/solutions', title: 'SaaS Website Solutions | Product, Agency & Success Teams', description: 'See how NEXORA fits product teams, agencies, customer success and operations. A flexible SaaS template you can rebrand for any workflow.', priority: '0.75' },
  { path: '/solutions/product-teams', title: 'SaaS Template for Product Teams | NEXORA', description: 'A connected workspace for research, delivery, design decisions, tasks and project milestones. Built for product teams that need context.', priority: '0.7' },
  { path: '/solutions/agencies', title: 'SaaS Template for Agencies & Studios | NEXORA', description: 'Client projects, creative files, workload, reporting and customer context in one polished agency workspace template.', priority: '0.7' },
  { path: '/solutions/customer-success', title: 'SaaS Template for Customer Success | NEXORA', description: 'Account health, customer notes, linked delivery projects and team ownership in a modern CRM-style workspace.', priority: '0.7' },
  { path: '/solutions/operations', title: 'SaaS Template for Operations Teams | NEXORA', description: 'Repeatable projects, clear ownership, admin oversight and operational reporting in a premium React workspace template.', priority: '0.7' },
  { path: '/pricing', title: 'SaaS Template Pricing | Free Download & Demo Plans | NEXORA', description: 'Download the NEXORA SaaS template free. Compare the Starter, Professional and Enterprise demo plans and explore the simulated billing management experience.', priority: '0.85' },
  { path: '/about', title: 'About NEXORA | Free React SaaS Portfolio Project', description: 'Why NEXORA exists, how the demo was designed and what is real versus simulated in this free React and TypeScript SaaS template by Jawad Iftikhar.', priority: '0.6' },
  { path: '/contact', title: 'Contact | Hire a SaaS Developer | NEXORA', description: 'Contact the NEXORA template project. Ask about customization, integrations, a premium redesign or hiring the developer for your next SaaS website.', priority: '0.6' },
  { path: '/blog', title: 'SaaS Design & Development Notes | NEXORA Journal', description: 'Essays on context switching, dashboard design, CRM memory, empty states, local-first demos and building a useful SaaS template.', priority: '0.75' },
  { path: '/blog/the-cost-of-context-switching', title: 'The Real Cost of Context Switching | NEXORA', description: 'Why tool changes are expensive, and how a connected SaaS workspace reduces the mental rebuild between each step.', priority: '0.65', type: 'blog', date: '2026-12-12' },
  { path: '/blog/dashboards-should-earn-their-pixels', title: 'Dashboards Should Earn Their Pixels | NEXORA', description: 'A design essay on making SaaS dashboards useful: fewer decorative charts, more decisions, and metrics that match the records behind them.', priority: '0.65', type: 'blog', date: '2026-11-28' },
  { path: '/blog/a-crm-is-a-memory-system', title: 'A CRM Is a Memory System | NEXORA Field Notes', description: 'The value of a CRM is not its fields, but whether the next person can continue the customer relationship without starting over.', priority: '0.65', type: 'blog', date: '2026-11-14' },
  { path: '/blog/designing-empty-states-with-respect', title: 'Designing Empty States With Respect | NEXORA', description: 'An empty state is the first honest explanation of what a product does. A practical design note on clarity, context and next actions.', priority: '0.65', type: 'blog', date: '2026-10-30' },
  { path: '/blog/local-first-demos-that-tell-the-truth', title: 'Local-First Demos That Tell the Truth | NEXORA', description: 'How to build an honest frontend demo: typed local state, clear simulation labels, working controls and no fake backend claims.', priority: '0.65', type: 'blog', date: '2026-10-17' },
  { path: '/blog/the-weekly-review-that-takes-20-minutes', title: 'The Weekly Review That Takes 20 Minutes | NEXORA', description: 'A short, repeatable weekly review structure for teams: what moved, what is stuck and what needs a decision before next week.', priority: '0.65', type: 'blog', date: '2026-10-02' },
  { path: '/customers', title: 'Customer Stories & Testimonials | NEXORA SaaS Template', description: 'Illustrative customer stories and testimonials for the NEXORA SaaS template. Clearly labeled fictional content, not real endorsements.', priority: '0.65' },
  { path: '/case-studies', title: 'SaaS Case Studies | Product, Studio, CRM & Ops | NEXORA', description: 'Four fictional case studies showing different operating shapes for a connected SaaS workspace: enterprise product, studio, success and operations.', priority: '0.7' },
  { path: '/case-studies/northstar-labs', title: 'Northstar Labs Case Study | NEXORA SaaS Workspace', description: 'How a fictional 42-person product org used one operating view for product, success and delivery. Illustrative portfolio content.', priority: '0.6', type: 'article' },
  { path: '/case-studies/looma-design', title: 'Looma Design Studio Case Study | NEXORA', description: 'A fictional design studio organizes client relationships, project context and working assets around one shared index.', priority: '0.6', type: 'article' },
  { path: '/case-studies/motive-works', title: 'Motive Works Customer Handoff | NEXORA Case Study', description: 'A fictional manufacturing team connects customer success notes, delivery projects and workload without adding another system of record.', priority: '0.6', type: 'article' },
  { path: '/case-studies/cloudline', title: 'Cloudline Startup Operations | NEXORA Case Study', description: 'A fictional startup turns a founder dashboard habit into a shared operating rhythm that survives its first ten hires.', priority: '0.6', type: 'article' },
  { path: '/faq', title: 'SaaS Template FAQ | Download, License & Demo | NEXORA', description: 'Honest answers about the NEXORA free SaaS template: what is functional, authentication simulation, local data, licensing, tech stack and image generation.', priority: '0.7' },
  { path: '/help', title: 'Help Center | Explore the NEXORA SaaS Demo', description: 'Guides for exploring projects, tasks, customers, files, analytics, settings and the demo environment in the NEXORA SaaS template.', priority: '0.55' },
  { path: '/privacy', title: 'Privacy | NEXORA Local-First SaaS Demo', description: 'What the NEXORA frontend demo stores in your browser, what it never stores, and how to remove your local demo data.', priority: '0.3' },
  { path: '/terms', title: 'Terms | NEXORA SaaS Template Demo', description: 'Terms for using the NEXORA portfolio demo and open-source SaaS template, including the limits of simulated features.', priority: '0.3' },
]

const noindexRoutes = [
  { path: '/login', title: 'Sign In | NEXORA SaaS Template Demo' },
  { path: '/register', title: 'Create a Demo Account | NEXORA SaaS Template' },
  { path: '/forgot-password', title: 'Forgot Password | NEXORA Demo' },
  { path: '/reset-password', title: 'Reset Password | NEXORA Demo' },
  { path: '/verify-email', title: 'Verify Email | NEXORA Demo' },
  { path: '/two-factor', title: 'Two-Factor Verification | NEXORA Demo' },
  { path: '/auth/success', title: 'Authentication Success | NEXORA Demo' },
]

const template = readFileSync(join(dist, 'index.html'), 'utf8')

function routeFile(path) {
  if (path === '/') return join(dist, 'index.html')
  return join(dist, path.replace(/^\//, ''), 'index.html')
}

function structuredData(route) {
  const pageUrl = absolute(route.path)
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      ...(route.path === '/' ? [] : [{ '@type': 'ListItem', position: 2, name: route.title.split('|')[0].trim(), item: pageUrl }]),
    ],
  }
  if (route.type === 'blog') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'BlogPosting', headline: route.title, description: route.description, url: pageUrl, mainEntityOfPage: pageUrl, datePublished: route.date, dateModified: route.date, author: { '@type': 'Person', name: 'Jawad Iftikhar', url: 'https://www.jawadiftikhar.com' }, publisher: { '@id': `${siteUrl}#organization` }, inLanguage: 'en' },
        breadcrumb,
      ],
    }
  }
  if (route.type === 'article') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Article', headline: route.title, description: route.description, url: pageUrl, mainEntityOfPage: pageUrl, author: { '@type': 'Person', name: 'Jawad Iftikhar', url: 'https://www.jawadiftikhar.com' }, publisher: { '@id': `${siteUrl}#organization` }, inLanguage: 'en' },
        breadcrumb,
      ],
    }
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', name: route.title, description: route.description, url: pageUrl, isPartOf: { '@id': `${siteUrl}#website` }, about: { '@id': `${siteUrl}#organization` }, inLanguage: 'en' },
      breadcrumb,
    ],
  }
}

function withMeta(route, noindex = false) {
  const pageUrl = absolute(route.path)
  let html = template
  const title = esc(route.title)
  const description = esc(route.description || 'A free open-source SaaS website template built with React and TypeScript by Jawad Iftikhar.')
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
  html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(pageUrl)}$2`)
  html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
  html = html.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(pageUrl)}$2`)
  html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`)
  html = html.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${description}$2`)
  if (noindex) html = html.replace(/(<meta name="robots" content=")[^"]*(")/, '$1noindex,nofollow$2')
  else html = html.replace(/(<meta name="robots" content=")[^"]*(")/, '$1index,follow,max-image-preview:large$2')
  const extra = `<link rel="alternate" hreflang="en" href="${esc(pageUrl)}" />\n    <script type="application/ld+json">${JSON.stringify(noindex ? { '@context': 'https://schema.org', '@type': 'WebPage', name: route.title, url: pageUrl, isPartOf: { '@id': `${siteUrl}#website` } } : structuredData(route))}</script>\n  </head>`
  html = html.replace('</head>', extra)
  return html
}

for (const route of routes) {
  const file = routeFile(route.path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, withMeta(route))
}
for (const route of noindexRoutes) {
  const file = routeFile(route.path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, withMeta(route, true))
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url>\n    <loc>${esc(absolute(route.path))}</loc>\n    <lastmod>2026-12-13</lastmod>\n    <changefreq>${route.type === 'blog' ? 'yearly' : 'monthly'}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`).join('\n')}\n</urlset>\n`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)

const robots = `User-agent: *\nAllow: ${base}\nDisallow: ${base}app/\nDisallow: ${base}admin/\nDisallow: ${base}login\nDisallow: ${base}register\n\nSitemap: ${siteUrl}sitemap.xml\n`
writeFileSync(join(dist, 'robots.txt'), robots)

const notFound = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Redirecting · NEXORA</title>
    <script>
      (function () {
        var base = ${JSON.stringify(base)};
        var path = window.location.pathname;
        var route = path.indexOf(base) === 0 ? path.slice(base.length - 1) : path;
        var target = base + '?redirect=' + encodeURIComponent(route + window.location.search + window.location.hash);
        window.location.replace(target);
      })();
    </script>
  </head>
  <body style="background:#f2f0eb;color:#1c1c19;font-family:system-ui,sans-serif;padding:40px">
    <p>Redirecting to the NEXORA workspace…</p>
    <p><a href="${base}" style="color:#1c1c19">Continue to NEXORA</a></p>
  </body>
</html>
`
writeFileSync(join(dist, '404.html'), notFound)
writeFileSync(join(dist, '.nojekyll'), '')

console.log(`SEO postbuild complete: ${routes.length} indexed routes, ${noindexRoutes.length} noindex routes, sitemap, robots and 404 fallback.`)
