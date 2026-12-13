import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CtaBand } from '../../../components/marketing/CtaBand'
import type { RelatedLink } from '../../../utils/moduleLinks'

export function ModulePage({ accent, className = '', children }: { accent: string; className?: string; children: ReactNode }) {
  return (
    <div className={`md-page ${className}`} style={{ '--md-accent': accent } as CSSProperties}>
      {children}
    </div>
  )
}

export function ModuleHero({
  kind, code, name, title, lede, note, tags = [], meta = [], visual, caption,
  variant = 'split', tone = 'paper', stats, primaryLabel = 'Explore in the demo',
}: {
  kind: 'feature' | 'solution'
  code: string
  name: string
  title: ReactNode
  lede: string
  note?: string
  tags?: string[]
  meta?: string[]
  visual: ReactNode
  caption: string
  variant?: 'split' | 'reverse' | 'stage' | 'band'
  tone?: 'paper' | 'dark'
  stats?: { value: string; label: string }[]
  primaryLabel?: string
}) {
  const kindPath = kind === 'feature' ? '/features' : '/solutions'
  const kindLabel = kind === 'feature' ? 'Features' : 'Solutions'
  return (
    <section className={`md-hero md-hero-${variant} ${tone === 'dark' ? 'md-hero-dark' : ''}`}>
      <div className="md-hero-glow" aria-hidden="true" />
      <div className="container">
        <nav className="md-crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span>/</span><Link to={kindPath}>{kindLabel}</Link><span>/</span><span aria-current="page">{name}</span>
        </nav>
        <div className="md-hero-grid">
          <div className="md-hero-copy">
            <span className="md-eyebrow"><i aria-hidden="true" />{code} <span>/</span> {name}</span>
            <h1>{title}</h1>
            <p className="md-hero-lede">{lede}</p>
            {note && <p className="md-hero-note">{note}</p>}
            <div className="md-hero-actions">
              <Link to="/login" className="btn btn-primary btn-lg">{primaryLabel} <ArrowRight /></Link>
              <Link to="/download" className="md-quiet-link">Download free <ArrowUpRight size={14} /></Link>
            </div>
            {tags.length > 0 && <div className="md-hero-tags">{tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>}
            {meta.length > 0 && <div className="md-hero-meta">{meta.map((item) => <span key={item}>{item}</span>)}</div>}
          </div>
          <div className="md-hero-art">
            <div className="md-visual" aria-hidden="true">{visual}</div>
            <div className="md-visual-caption"><span>Illustrative product surface</span><span>{caption}</span></div>
          </div>
        </div>
        {stats && (
          <div className="md-stat-tape" aria-label="Demo workspace figures">
            {stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
        )}
      </div>
    </section>
  )
}

export function ChapterHead({
  no, label, title, lede, action, id,
}: {
  no: string
  label: string
  title: ReactNode
  lede?: string
  action?: ReactNode
  id?: string
}) {
  return (
    <header className="md-chapter-head" id={id}>
      <span className="md-chapter-no">{no}</span>
      <div className="md-chapter-title">
        <span className="md-chapter-label">{label}</span>
        <h2>{title}</h2>
      </div>
      {lede && <p className="md-chapter-lede">{lede}</p>}
      {action && <div className="md-chapter-action">{action}</div>}
    </header>
  )
}

export function CheckList({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`md-checklist ${columns === 2 ? 'md-checklist-two' : ''}`}>
      {items.map((item) => <li key={item}><span className="md-check-icon"><Check size={11} /></span>{item}</li>)}
    </ul>
  )
}

export function QuoteBlock({ text, attribution, detail }: { text: string; attribution: string; detail?: string }) {
  return (
    <section className="md-quote">
      <div className="container md-quote-grid">
        <span className="md-quote-glyph" aria-hidden="true">“</span>
        <div>
          <blockquote>{text}</blockquote>
          <div className="md-quote-meta"><span>{attribution}</span>{detail && <span>{detail}</span>}</div>
        </div>
      </div>
    </section>
  )
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="md-faq">
      {items.map((item) => (
        <details className="md-faq-item" key={item.q}>
          <summary>{item.q}<span className="md-faq-icon"><Plus size={15} /></span></summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  )
}

export function RelatedModules({ kind, items, backTo, backLabel }: {
  kind: 'feature' | 'solution'
  items: RelatedLink[]
  backTo: string
  backLabel: string
}) {
  return (
    <section className="md-related">
      <div className="container">
        <div className="md-related-head">
          <div>
            <span className="md-chapter-label">Continue exploring</span>
            <h2>{kind === 'feature' ? 'The next surface.' : 'Another lens.'}</h2>
          </div>
          <Link to={backTo} className="md-quiet-link">All {backLabel.toLowerCase()} <ArrowRight size={13} /></Link>
        </div>
        <div className="md-related-grid">
          {items.map((item, index) => (
            <Link to={item.to} className="md-related-card" key={item.to}>
              <div className="md-related-media">
                {item.image ? <img src={item.image} alt="" loading="lazy" /> : <span>{String(index + 1).padStart(2, '0')}</span>}
                <span className="md-related-media-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {item.image && (
                  <div className="md-related-overlay" aria-hidden="true">
                    <div className="md-related-overlay-head"><span className="md-related-overlay-dots"><i /><i /><i /></span><span>{item.kicker}</span></div>
                    <strong>{item.title}</strong>
                    <div className="md-related-overlay-bar"><i style={{ width: `${62 + index * 12}%` }} /></div>
                    <div className="md-related-overlay-foot"><span>Interface preview</span><span>NX / 0{index + 1}</span></div>
                  </div>
                )}
              </div>
              <div className="md-related-copy">
                <span className="md-related-kicker">{item.kicker}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="md-related-link">Open surface <ArrowUpRight size={13} /></span>
              </div>
            </Link>
          ))}
        </div>
        <Link to={backTo} className="md-back-link"><ArrowLeft size={13} /> Back to all {backLabel.toLowerCase()}</Link>
      </div>
    </section>
  )
}

export function ModuleEnd({
  kind, related, backTo, backLabel, ctaTitle, ctaText,
}: {
  kind: 'feature' | 'solution'
  related: RelatedLink[]
  backTo: string
  backLabel: string
  ctaTitle?: string
  ctaText?: string
}) {
  return (
    <>
      <RelatedModules kind={kind} items={related} backTo={backTo} backLabel={backLabel} />
      <CtaBand title={ctaTitle} text={ctaText} />
    </>
  )
}

export function EmbeddedVisual({ children, label, note }: { children: ReactNode; label: string; note: string }) {
  return (
    <div className="md-embed">
      <div className="md-visual" aria-hidden="true">{children}</div>
      <div className="md-embed-caption"><span>{label}</span><span>{note}</span></div>
    </div>
  )
}

export function PageFaq({ items, title = 'Questions, answered.' }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="md-section md-faq-section">
      <div className="container md-faq-grid">
        <ChapterHead no="FAQ" label="Before you ask" title={title} lede="Short answers about what is real in this demo and where the boundaries sit." />
        <FaqList items={items} />
      </div>
    </section>
  )
}
