import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { features, featureBySlug, solutions, solutionBySlug } from '../../config/content'
import { featurePageConfig, solutionPageConfig, type ModulePageConfig } from '../../config/modulePages'
import { visualForFeature, visualForSolution } from '../../config/visualMap'
import { usePageMeta } from '../../hooks/usePageMeta'
import { CtaBand } from '../../components/marketing/CtaBand'
import { ModuleVisual } from '../../components/marketing/ModuleVisuals'
import { visualImageFor } from '../../utils/visualImages'

type RelatedItem = { slug: string; title: string; summary: string; kicker: string; to: string; image?: string }

function ModulePage({ kind, title, kicker, summary, bullets, config, related, backTo, backLabel, metric }: {
  kind: 'feature' | 'solution'
  title: string
  kicker: string
  summary: string
  bullets: string[]
  config: ModulePageConfig
  related: RelatedItem[]
  backTo: string
  backLabel: string
  metric?: string
}) {
  const root = kind === 'feature' ? 'features' : 'solutions'
  return (
    <div className={`module-page module-layout-${config.layout}`} style={{ '--module-accent': config.accent } as CSSProperties}>
      <section className="module-hero">
        <div className="container">
          <div className="breadcrumb-line"><Link to="/">Home</Link> / <Link to={backTo}>{backLabel}</Link> / {kicker}</div>
          <div className="module-hero-grid">
            <div className="module-hero-copy">
              <span className="module-kicker"><i />{kind} / {kicker}</span>
              <h1>{title}</h1>
              <p>{summary}</p>
              <div className="hero-actions"><Link to="/login" className="btn btn-primary">Explore in the demo <ArrowRight /></Link><Link to="/download" className="btn">Download free</Link></div>
              <div className="module-hero-tags">{bullets.slice(0, 3).map((bullet) => <span className="tag" key={bullet}>{bullet}</span>)}</div>
              <div className="module-hero-meta"><span>Free template</span><span>Local demo state</span><span>Responsive by default</span></div>
            </div>
            <div className="module-hero-visual">
              <ModuleVisual layout={config.layout} />
              <div className="module-visual-caption"><span>Illustrative interface</span><span>{metric ?? `${config.layout} surface`}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="module-lede">
        <div className="container module-lede-grid">
          <p>{config.intro}</p>
          <div className="module-metrics">{config.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
        </div>
      </section>

      <section className="module-story">
        <div className="container module-story-grid">
          <aside className="module-story-index">
            <span className="ref-mini-label">On this page</span>
            {config.sections.map((section, index) => <a href={`#module-section-${index + 1}`} key={section.title}><span>0{index + 1}</span>{section.title}</a>)}
            <div className="module-story-note"><span className="dot dot-online" /><span>Every view in the demo reads the same local records.</span></div>
          </aside>
          <div className="module-story-body">
            {config.sections.map((section, index) => (
              <article className="module-story-section" id={`module-section-${index + 1}`} key={section.title}>
                <div className="module-story-section-head"><span className="mono">0{index + 1} / {kicker}</span><h2>{section.title}</h2></div>
                <p>{section.body}</p>
                {section.points && <ul className="module-points">{section.points.map((point) => <li key={point}><Check size={12} />{point}</li>)}</ul>}
                {index === 1 && <blockquote className="module-inline-quote">“{config.quote.text}”<span>{config.quote.attribution}</span></blockquote>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="module-flow">
        <div className="container">
          <div className="module-flow-head"><span className="ref-mini-label">The working loop</span><h2>How it moves.</h2><p>The same rhythm at every altitude: capture the context, make the change, leave the next person closer.</p></div>
          <div className="module-flow-grid">{config.flow.map((step, index) => <div className="module-flow-step" key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div>
        </div>
      </section>

      <section className="module-quote">
        <div className="container">
          <Sparkles size={16} />
          <blockquote>{config.quote.text}</blockquote>
          <span>{config.quote.attribution}</span>
        </div>
      </section>

      <section className="module-related">
        <div className="container">
          <div className="section-head"><div><span className="ref-mini-label">Continue exploring</span><h2 className="section-title">Adjacent surfaces.</h2></div><Link to={backTo} className="section-link">View all {backLabel.toLowerCase()} <ArrowRight size={13} /></Link></div>
          <div className="module-related-grid">
            {related.map((item) => (
              <Link to={item.to} className="module-related-card" key={item.slug}>
                <div className="module-related-image">{item.image ? <img src={item.image} alt="" loading="lazy" /> : <span>{item.title.slice(0, 2).toUpperCase()}</span>}</div>
                <div className="module-related-copy"><span className="mono">{item.kicker}</span><h3>{item.title}</h3><p>{item.summary}</p><span className="ref-text-link">Open surface <ArrowUpRight size={12} /></span></div>
              </Link>
            ))}
          </div>
          <Link to={backTo} className="btn btn-ghost" style={{ marginTop: 16 }}>Back to {root}</Link>
        </div>
      </section>
      <CtaBand />
    </div>
  )
}

export function FeatureModulePage() {
  const { slug } = useParams()
  const feature = slug ? featureBySlug(slug) : undefined
  const config = slug ? featurePageConfig[slug] : undefined
  usePageMeta(feature?.title ?? 'Features', feature?.summary)
  if (!feature || !config) return <Navigate to="/features" replace />
  const related: RelatedItem[] = []
  for (const relatedSlug of config.related) {
    const item = features.find((entry) => entry.slug === relatedSlug)
    if (item) related.push({ slug: item.slug, title: item.title, summary: item.summary, kicker: item.kicker, to: `/features/${item.slug}`, image: visualImageFor(`catalog-${visualForFeature(item.slug)}`) })
  }
  return <ModulePage kind="feature" title={feature.title} kicker={feature.kicker} summary={feature.summary} bullets={feature.bullets} config={config} related={related} backTo="/features" backLabel="Features" metric={feature.metric} />
}

export function SolutionModulePage() {
  const { slug } = useParams()
  const solution = slug ? solutionBySlug(slug) : undefined
  const config = slug ? solutionPageConfig[slug] : undefined
  usePageMeta(solution?.title ?? 'Solutions', solution?.summary)
  if (!solution || !config) return <Navigate to="/solutions" replace />
  const related: RelatedItem[] = []
  for (const relatedSlug of config.related) {
    const item = solutions.find((entry) => entry.slug === relatedSlug)
    if (item) related.push({ slug: item.slug, title: item.title, summary: item.summary, kicker: item.kicker, to: `/solutions/${item.slug}`, image: visualImageFor(`catalog-${visualForSolution(item.slug)}`) })
  }
  return <ModulePage kind="solution" title={solution.title} kicker={solution.kicker} summary={solution.summary} bullets={solution.bullets} config={config} related={related} backTo="/solutions" backLabel="Solutions" />
}
