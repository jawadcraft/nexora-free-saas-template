import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Layers3, MousePointer2, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { features, featureBySlug } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import { CtaBand } from '../../components/marketing/CtaBand'
import { WorkspaceCover } from '../../components/marketing/WorkspaceCover'

const featureVisuals = {
  'project-command': 'projects',
  'task-orchestration': 'reports',
  'customer-context': 'customers',
  analytics: 'analytics',
  'workspace-control': 'team',
  files: 'files',
} as const

const visualFor = (slug: string) => featureVisuals[slug as keyof typeof featureVisuals] ?? 'projects'

const foundations = [
  { icon: Layers3, title: 'Connected records', text: 'A task knows its project. A project knows its people. A customer knows the work in flight.' },
  { icon: Check, title: 'A real local layer', text: 'Typed state, persisted preferences and CRUD operations that update every dependent view.' },
  { icon: MousePointer2, title: 'Designed for the daily', text: 'Dense where it matters, quiet where it helps, and responsive down to a small phone.' },
  { icon: ShieldCheck, title: 'Accessible by default', text: 'Keyboard paths, visible focus, semantic structure, reduced motion and readable contrast.' },
]

export function FeaturesPage() {
  usePageMeta('Features', 'Explore the NEXORA platform: projects, tasks, customer context, analytics, files and workspace control.')
  const [active, setActive] = useState(features[0])
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / Features</div>
            <h1>One surface for the whole shape of the work.</h1>
            <p>NEXORA connects the record, the relationship and the evidence. Start anywhere; the context follows.</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">Platform index</span>Every feature below is implemented in the demo with local state. Hover, focus or open one to see what it actually does.</aside>
        </div>
      </section>

      <section className="section">
        <div className="container feature-index-shell">
          <div className="feature-index-list" onMouseLeave={() => setActive(features[0])}>
            <div className="feature-index-intro"><span className="ref-mini-label">The index / 06 modules</span><p>One coherent workspace, six ways in. The stage follows your focus.</p></div>
            {features.map((feature, index) => (
              <Link
                to={`/features/${feature.slug}`}
                className={`feature-index-item ${active.slug === feature.slug ? 'active' : ''}`}
                key={feature.slug}
                onMouseEnter={() => setActive(feature)}
                onFocus={() => setActive(feature)}
              >
                <span className="feature-index-num">0{index + 1}</span>
                <div className="feature-index-copy">
                  <span className="mono">{feature.kicker}</span>
                  <h2>{feature.title}</h2>
                  <p>{feature.summary}</p>
                </div>
                <span className="feature-index-arrow"><ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>

          <aside className="feature-stage" aria-live="polite">
            <div className="feature-stage-visual">
              <WorkspaceCover variant={visualFor(active.slug)} label={`NX / ${active.kicker.toUpperCase()}`} />
              <span className="feature-stage-mark">Live workspace surface</span>
            </div>
            <div className="feature-stage-copy">
              <div className="hstack between gap-2"><span className="mono" style={{ color: 'var(--accent)' }}>Now viewing / {active.kicker}</span><span className="mono" style={{ color: 'var(--faint)' }}>{active.metric ?? 'Demo'}</span></div>
              <h3>{active.title}</h3>
              <p>{active.summary}</p>
              <div className="hstack gap-1 wrap">{active.bullets.slice(0, 3).map((bullet) => <span className="tag" key={bullet}>{bullet}</span>)}</div>
              <Link to={`/features/${active.slug}`} className="ref-text-link">Open the feature <ArrowRight size={13} /></Link>
            </div>
            <div className="feature-stage-foot"><span>Updates with local state</span><span>No backend required</span></div>
          </aside>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container feature-foundation">
          <div className="feature-foundation-head">
            <span className="ref-mini-label">The shared foundation</span>
            <h2>Different surfaces.<br />One data model.</h2>
            <p>The interface changes altitude; the record underneath stays consistent. That is what makes the workspace feel like a product rather than a collection of screens.</p>
            <Link to="/download" className="ref-text-link">Download the template <ArrowUpRight size={13} /></Link>
          </div>
          <div className="feature-foundation-grid">
            {foundations.map(({ icon: Icon, title, text }, index) => (
              <article className="feature-foundation-card" key={title}>
                <div className="hstack between"><Icon size={16} /><span className="mono">0{index + 1}</span></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function FeatureDetailPage() {
  const { slug } = useParams()
  const feature = slug ? featureBySlug(slug) : undefined
  usePageMeta(feature?.title ?? 'Features', feature?.summary)
  if (!feature) return <Navigate to="/features" replace />
  const index = features.findIndex((item) => item.slug === feature.slug)
  const prev = features[(index - 1 + features.length) % features.length]
  const next = features[(index + 1) % features.length]
  const related = features.filter((item) => item.slug !== feature.slug).slice(0, 2)

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / <Link to="/features">Features</Link> / {feature.kicker}</div>
            <h1>{feature.title}</h1>
            <p>{feature.summary}</p>
            <div className="hero-actions" style={{ marginTop: 20 }}>
              <Link to="/login" className="btn btn-primary">Explore in the demo <ArrowRight /></Link>
              <Link to="/features" className="btn">All features</Link>
            </div>
          </div>
          <aside className="page-hero-aside"><span className="mono">Feature / {feature.kicker}</span>{feature.metric && <div style={{ fontFamily: 'var(--font-display)', fontSize: 40, letterSpacing: '-.06em', color: 'var(--ink)', marginTop: 8 }}>{feature.metric}</div>}A working module inside the NEXORA demo workspace.</aside>
        </div>
      </section>

      <section className="feature-detail-stage">
        <div className="container feature-detail-grid">
          <div className="feature-detail-visual">
            <WorkspaceCover variant={visualFor(feature.slug)} label={`NX / ${feature.kicker.toUpperCase()}`} />
            <div className="feature-detail-visual-foot"><span>Interface preview</span><span>Seeded data · live state</span></div>
          </div>
          <div className="feature-detail-panel">
            <span className="ref-mini-label">In the demo</span>
            <h2>What you can actually do.</h2>
            <ul className="feature-check-list">{feature.bullets.map((bullet) => <li key={bullet}><Check size={12} />{bullet}</li>)}</ul>
            <div className="feature-detail-note"><span className="dot dot-online" /><span><strong>Fully interactive</strong>Changes persist in this browser until you reset the demo.</span></div>
            <div className="hstack gap-2 wrap"><Link to="/login" className="btn btn-primary btn-sm">Open workspace</Link><Link to="/download" className="btn btn-sm">Download free</Link></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            <h2>What it is</h2>
            {feature.body.map((paragraph) => <p key={paragraph.slice(0, 20)}>{paragraph}</p>)}
            <h2>What the demo includes</h2>
            <ul>{feature.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            <blockquote>The measure of a feature is not how much it can do. It is how little you have to reconstruct after using it.</blockquote>
            <h2>How it connects</h2>
            <p>This module reads and writes the same local records as the dashboard, reports and search. Create something here and it appears where it should: in the project, the activity feed, the analytics, and the command palette.</p>
            <div className="feature-module-links">
              <Link to={`/features/${prev.slug}`}><ArrowLeft size={12} /><span><small>Previous</small>{prev.title}</span></Link>
              <Link to={`/features/${next.slug}`}><span><small>Next</small>{next.title}</span><ArrowRight size={12} /></Link>
            </div>
          </article>
          <aside className="article-aside">
            <div className="mono">In this feature</div>
            {feature.bullets.map((bullet) => <p key={bullet}>· {bullet}</p>)}
            <div style={{ marginTop: 20, padding: 12, border: '1px solid var(--border)', borderRadius: 8, background: 'var(--surface)' }}>
              <div className="mono" style={{ color: 'var(--accent)' }}>Try it</div>
              <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: 5 }}>Open the demo with the documented account and explore the full workspace.</p>
              <Link to="/login" className="btn btn-sm btn-primary" style={{ marginTop: 8 }}>Open demo</Link>
            </div>
            <div className="divider" style={{ margin: '16px 0' }} />
            <div className="mono">Related</div>
            {related.map((item) => <p key={item.slug}><Link to={`/features/${item.slug}`} style={{ color: 'var(--ink)', fontWeight: 600 }}>{item.title}</Link></p>)}
          </aside>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <div className="section-head"><div><div className="section-index">Related</div><h2 className="section-title">Keep following the thread.</h2></div><Link to="/features" className="section-link">All features <ArrowRight size={13} /></Link></div>
          <div className="grid-2">
            {related.map((item) => (
              <Link to={`/features/${item.slug}`} className="feature-related-card" key={item.slug}>
                <div className="feature-related-visual">
                  <WorkspaceCover variant={visualFor(item.slug)} label={`NX / ${item.kicker.toUpperCase()}`} />
                </div>
                <div className="feature-related-copy"><span className="mono">{item.kicker}</span><h3>{item.title}</h3><p>{item.summary}</p><span className="ref-text-link">Explore feature <ArrowRight size={12} /></span></div>
              </Link>
            ))}
          </div>
          <Link to="/features" className="btn btn-ghost" style={{ marginTop: 16 }}><ArrowLeft /> Back to all features</Link>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
