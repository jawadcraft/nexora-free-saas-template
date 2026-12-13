import {
  ArrowRight, ArrowUpRight, Check, Clipboard, Code2, ExternalLink, FolderTree,
  GitBranch, Layers3, Mail, MessageCircle, Palette, Rocket, ShieldCheck, Sparkles, Terminal, Wrench,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { CtaBand } from '../../components/marketing/CtaBand'

const repoUrl = import.meta.env.VITE_GITHUB_REPO || 'https://github.com/jawadiftikhar-dev/nexora-free-saas-template'
const developerUrl = import.meta.env.VITE_DEVELOPER_URL || 'https://www.jawadiftikhar.com'
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'hello@jawadiftikhar.com'
const whatsapp = import.meta.env.VITE_WHATSAPP || '+923076987496'

export function DownloadPage() {
  usePageMeta('Download the Free SaaS Template', 'Download NEXORA free: an open-source React SaaS website template with dashboard, CRM, analytics, billing and admin. Code is MIT licensed.')
  const [copied, setCopied] = useState(false)
  const clone = `git clone ${repoUrl}.git`
  const copy = () => {
    navigator.clipboard?.writeText(clone)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / Download</div>
            <div className="hstack gap-2 wrap" style={{ marginBottom: 15 }}><span className="badge badge-success">Free & open source</span><span className="badge badge-outline no-dot">MIT code license</span></div>
            <h1>Download NEXORA.<br />Make it yours.</h1>
            <p>A complete SaaS frontend template: marketing site, authentication demo, onboarding, member workspace, CRM, analytics, billing simulation and admin. Clone it, rebrand it, ship your own version.</p>
            <div className="hero-actions" style={{ marginTop: 22 }}>
              <a href={repoUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg"><GitBranch /> View on GitHub <ArrowUpRight /></a>
              <Link to="/login" className="btn btn-lg">Try the live demo <ArrowRight /></Link>
            </div>
          </div>
          <aside className="page-hero-aside"><span className="mono">What it costs</span><strong style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 36, letterSpacing: '-.05em', color: 'var(--ink)' }}>Free</strong>The source code is MIT licensed. Visual assets are reserved separately. No account or API key is required to run the demo.</aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card card-pad">
              <div className="hstack between gap-2"><div><div className="card-title">Clone the repository</div><div className="card-sub">Node 20+ and npm are the only requirements.</div></div><Terminal size={16} style={{ color: 'var(--muted)' }} /></div>
              <div className="panel-flat" style={{ padding: 13, marginTop: 14, fontFamily: 'var(--font-mono)', fontSize: 10.5, display: 'flex', alignItems: 'center', gap: 10, overflowX: 'auto' }}>
                <span style={{ color: 'var(--success)' }}>$</span><span style={{ flex: 1, whiteSpace: 'nowrap' }}>{clone}</span>
                <button className="btn btn-sm btn-icon" onClick={copy} aria-label="Copy clone command">{copied ? <Check /> : <Clipboard />}</button>
              </div>
              <div className="panel-flat" style={{ padding: 13, marginTop: 8, fontFamily: 'var(--font-mono)', fontSize: 10.5, overflowX: 'auto' }}>
                <div><span style={{ color: 'var(--success)' }}>$</span> cd nexora-free-saas-template</div>
                <div><span style={{ color: 'var(--success)' }}>$</span> npm install</div>
                <div><span style={{ color: 'var(--success)' }}>$</span> npm run dev</div>
              </div>
              <div className="hstack gap-2 wrap" style={{ marginTop: 12 }}><span className="chip">Demo login</span><span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--muted)' }}>demo@nexora.app / demo1234</span></div>
            </div>
            <div className="card card-pad">
              <div className="card-title">What do you need?</div>
              <div className="vstack gap-2" style={{ marginTop: 12 }}>
                {[
                  [Rocket, 'Use the template as-is', 'Run the demo, change the brand config and deploy your own build.'],
                  [Palette, 'Make it yours', 'The design tokens, content and mock data are centralized for a full rebrand.'],
                  [Wrench, 'Hire a developer', 'Need integrations, a backend or a premium custom build? Start a conversation.'],
                ].map(([Icon, title, text]) => {
                  const Component = Icon as typeof Rocket
                  return <div className="panel-flat" key={title as string} style={{ padding: 13, display: 'flex', gap: 10 }}><Component size={16} style={{ color: 'var(--accent)', flex: 'none', marginTop: 2 }} /><div><strong style={{ fontSize: 11 }}>{title as string}</strong><p style={{ fontSize: 10, color: 'var(--muted)', lineHeight: 1.55, marginTop: 2 }}>{text as string}</p></div></div>
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <div className="section-head"><div><div className="section-index">Included</div><h2 className="section-title">A complete surface, not a starter shell.</h2><p className="section-desc">Everything in the live demo is in the repository: routes, components, typed data, seed content, local persistence and documentation.</p></div><a href={repoUrl} className="section-link" target="_blank" rel="noreferrer">Explore the source <ArrowUpRight size={13} /></a></div>
          <div className="help-grid">
            {[
              [Layers3, 'Marketing + application', 'Public pages, auth, onboarding, workspace and admin in one coherent design system.'],
              [Code2, 'Typed local data layer', 'Zustand, LocalStorage, reusable CRUD operations and coherent seed relationships.'],
              [Palette, 'Custom CSS tokens', 'Warm editorial design system with light and dark themes, responsive layouts and motion.'],
              [ShieldCheck, 'Demo-safe by default', 'No backend, no payment gateway, no secrets. Authentication and permissions are clearly simulated.'],
              [FolderTree, 'Maintainable structure', 'Feature-oriented folders, reusable primitives, route-level pages and central configuration.'],
              [Sparkles, 'SEO-ready shell', 'Per-route metadata, structured data, sitemap, robots and GitHub Pages deployment.'],
            ].map(([Icon, title, text]) => {
              const Component = Icon as typeof Layers3
              return <article className="help-card" key={title as string}><Component /><h3>{title as string}</h3><p>{text as string}</p></article>
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="ref-integration" style={{ paddingTop: 0, borderTop: 0 }}>
            <div className="card card-pad">
              <div className="hstack gap-2"><ShieldCheck size={16} style={{ color: 'var(--success)' }} /><div className="card-title">License at a glance</div></div>
              <div className="setting-row"><div className="setting-row-main"><strong>Source code</strong><span>MIT · use, modify and distribute</span></div><span className="badge badge-success">MIT</span></div>
              <div className="setting-row"><div className="setting-row-main"><strong>Visual assets</strong><span>Reserved to Jawad Iftikhar · see ASSET-LICENSE.md</span></div><span className="badge badge-warning">Reserved</span></div>
              <p style={{ fontSize: 9.5, color: 'var(--muted)', lineHeight: 1.6, marginTop: 10 }}>You can learn from, fork and customize the code. The NEXORA brand imagery and original artwork remain the property of their creator. Need commercial permission? Get in touch.</p>
            </div>
            <div>
              <div className="section-index">Work with the developer</div>
              <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-.05em', lineHeight: 1 }}>Want a fully customized, premium build?</h2>
              <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.65, marginTop: 13, maxWidth: 440 }}>I build polished websites and full product interfaces with real integrations. If you want this template made yours, or need an entirely new site, let’s talk about the scope.</p>
              <div className="vstack gap-2" style={{ marginTop: 16 }}>
                <a href={`${developerUrl}#contact`} target="_blank" rel="noreferrer" className="search-result"><span className="sr-icon"><ExternalLink /></span><span className="sr-main"><strong>Hire me on jawadiftikhar.com</strong><span>Project enquiries and custom builds</span></span><ArrowUpRight size={12} /></a>
                <a href={`mailto:${contactEmail}`} className="search-result"><span className="sr-icon"><Mail /></span><span className="sr-main"><strong>{contactEmail}</strong><span>Direct email</span></span><ArrowUpRight size={12} /></a>
                <a href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="search-result"><span className="sr-icon"><MessageCircle /></span><span className="sr-main"><strong>WhatsApp {whatsapp}</strong><span>Quick questions and availability</span></span><ArrowUpRight size={12} /></a>
                <a href={`${developerUrl}/projects`} target="_blank" rel="noreferrer" className="search-result"><span className="sr-icon"><FolderTree /></span><span className="sr-main"><strong>See all projects</strong><span>jawadiftikhar.com/projects</span></span><ArrowUpRight size={12} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Start with the template. Finish with your product." text="Download NEXORA, explore the source, or bring the brief to me for a custom build." />
    </>
  )
}
