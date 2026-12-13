import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { features, featureBySlug } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import { CtaBand } from '../../components/marketing/CtaBand'

export function FeaturesPage() {
  usePageMeta('Features', 'Explore the NEXORA platform: projects, tasks, customer context, analytics, files and workspace control.')
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / Features</div>
            <h1>One surface for the whole shape of the work.</h1>
            <p>NEXORA connects the record, the relationship and the evidence. Start anywhere; the context follows.</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">Platform index</span>Every feature below is implemented in the demo with local state. Open one to see what it actually does.</aside>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="index-grid">
            {features.map((feature, index) => (
              <article className="index-card" key={feature.slug}>
                <div className="index-card-top"><span className="mono">0{index + 1} / {feature.kicker}</span><Sparkles /></div>
                <h2>{feature.title}</h2>
                <p>{feature.summary}</p>
                <Link to={`/features/${feature.slug}`} className="section-link">Read the detail <ArrowRight /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-rule">
        <div className="container grid-3">
          {[
            ['Connected records', 'A task knows its project. A project knows its people. A customer knows the work in flight.'],
            ['A real local layer', 'Typed state, persisted preferences and CRUD operations that update every dependent view.'],
            ['Designed for the daily', 'Dense where it matters, quiet where it helps, and responsive down to a small phone.'],
          ].map(([title, text]) => (
            <article className="feature-side-card" key={title} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', minHeight: 160 }}>
              <div><span className="icon-box"><Check /></span><h4>{title}</h4><p>{text}</p></div>
            </article>
          ))}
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
          </article>
          <aside className="article-aside">
            <div className="mono">In this feature</div>
            {feature.bullets.map((bullet) => <p key={bullet}>· {bullet}</p>)}
            <div style={{ marginTop: 20, padding: 12, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)' }}>
              <div className="mono" style={{ color: 'var(--accent)' }}>Try it</div>
              <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: 5 }}>Open the demo with the documented account and explore the full workspace.</p>
              <Link to="/login" className="btn btn-sm btn-primary" style={{ marginTop: 8 }}>Open demo</Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section-rule">
        <div className="container">
          <div className="section-head"><div><div className="section-index">Related</div><h2 className="section-title">Keep following the thread.</h2></div></div>
          <div className="grid-2">
            {related.map((item) => (
              <article className="index-card" key={item.slug} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                <div className="index-card-top"><span className="mono">{item.kicker}</span><ArrowRight /></div>
                <h3>{item.title}</h3><p>{item.summary}</p>
                <Link to={`/features/${item.slug}`} className="section-link">Explore feature <ArrowRight /></Link>
              </article>
            ))}
          </div>
          <Link to="/features" className="btn btn-ghost" style={{ marginTop: 16 }}><ArrowLeft /> Back to all features</Link>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
