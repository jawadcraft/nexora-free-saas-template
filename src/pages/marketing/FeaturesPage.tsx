import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { features } from '../../config/content'
import type { ModuleLayout } from '../../config/modulePages'
import { usePageMeta } from '../../hooks/usePageMeta'
import { CtaBand } from '../../components/marketing/CtaBand'
import { ModuleVisual } from '../../components/marketing/ModuleVisuals'

const featureLayouts: Record<string, ModuleLayout> = {
  'project-command': 'command',
  'task-orchestration': 'board',
  'customer-context': 'ledger',
  analytics: 'evidence',
  'workspace-control': 'console',
  files: 'archive',
}

const featureAccents = ['#4d5a4e', '#a1763f', '#8a6532', '#6d8aa3', '#5e7063', '#92423d']

const foundations = [
  { title: 'Connected records', text: 'A task knows its project. A project knows its people. A customer knows the work in flight.' },
  { title: 'A real local layer', text: 'Typed state, persisted preferences and CRUD operations that update every dependent view.' },
  { title: 'Designed for the daily', text: 'Dense where it matters, quiet where it helps, and responsive down to a small phone.' },
  { title: 'Honest by default', text: 'Demo boundaries are labelled. Buttons do what they say. No fake backend is implied.' },
]

export function FeaturesPage() {
  usePageMeta('Features', 'Explore the NEXORA platform: projects, tasks, customer context, analytics, files and workspace control.')
  return (
    <>
      <section className="fp-hero">
        <span className="fp-hero-watermark" aria-hidden="true">06</span>
        <div className="container">
          <nav className="md-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span aria-current="page">Features</span></nav>
          <div className="fp-hero-grid">
            <div className="fp-hero-copy">
              <span className="md-eyebrow"><i aria-hidden="true" />Platform index <span>/</span> 06 modules</span>
              <h1>Six surfaces.<br /><span>One record.</span></h1>
              <p>NEXORA connects the record, the relationship and the evidence. Start anywhere; the context follows. Every module is a different reading of one working record.</p>
              <div className="fp-hero-actions">
                <Link to="/login" className="btn btn-primary btn-lg">Open the demo <ArrowRight /></Link>
                <Link to="/solutions" className="md-quiet-link">See the four lenses <ArrowUpRight size={14} /></Link>
              </div>
              <div className="fp-hero-facts">
                <div><strong>06</strong><span>working surfaces</span></div>
                <div><strong>35</strong><span>seeded tasks</span></div>
                <div><strong>08</strong><span>demo teammates</span></div>
                <div><strong>00</strong><span>backend calls</span></div>
              </div>
            </div>
            <aside className="fp-hero-index" aria-label="Feature index">
              <div className="fp-index-head"><span>Workspace index</span><span>06 modules</span></div>
              {features.map((feature, index) => (
                <Link to={`/features/${feature.slug}`} key={feature.slug}>
                  <span className="fp-index-no">0{index + 1}</span>
                  <span className="fp-index-kicker">{feature.kicker}</span>
                  <span className="fp-index-title">{feature.title}</span>
                  <ArrowUpRight size={14} />
                </Link>
              ))}
              <div className="fp-index-foot"><span className="dot dot-online" />Every surface reads the same local record.</div>
            </aside>
          </div>
        </div>
      </section>

      <section className="fp-mosaic-section">
        <div className="container">
          <div className="fp-section-head">
            <div>
              <span className="md-chapter-label">The platform, surface by surface</span>
              <h2>Not six tools.<br />One place to think.</h2>
            </div>
            <p>Each module holds a different altitude of the same work: the project, the promise, the evidence, the assets and the controls. Open any panel to see the full record.</p>
          </div>
          <div className="fp-mosaic">
            {features.map((feature, index) => (
              <Link to={`/features/${feature.slug}`} className={`fp-panel fp-panel-${index + 1}`} key={feature.slug} style={{ '--panel-accent': featureAccents[index] } as CSSProperties}>
                <div className="fp-panel-top">
                  <span className="fp-panel-no">0{index + 1}</span>
                  <span className="fp-panel-kicker">{feature.kicker}</span>
                  <span className="fp-panel-metric">{feature.metric}</span>
                </div>
                <div className="fp-panel-visual">
                  <div className="md-visual" aria-hidden="true"><ModuleVisual layout={featureLayouts[feature.slug]} /></div>
                </div>
                <div className="fp-panel-copy">
                  <h2>{feature.title}</h2>
                  <p>{feature.summary}</p>
                  <div className="fp-panel-foot">
                    <span>{feature.bullets.slice(0, 2).join(' · ')}</span>
                    <span className="fp-panel-arrow"><ArrowUpRight size={14} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="fp-tissue-section">
        <div className="container">
          <div className="fp-tissue">
            <div className="fp-tissue-copy">
              <span className="md-chapter-label">The connective tissue</span>
              <h2>Six views.<br />One record.</h2>
              <p>The interface changes altitude; the data underneath does not. A task knows its project. A project carries its files. A customer record points at the work that keeps the promise.</p>
              <div className="fp-tissue-facts">
                <div><strong>01</strong><span>typed local store</span></div>
                <div><strong>06</strong><span>connected modules</span></div>
                <div><strong>00</strong><span>sync queues</span></div>
              </div>
            </div>
            <div className="fp-diagram" aria-label="Six feature surfaces connected to one local record">
              <div className="fp-diagram-core"><span>One typed local record</span><strong>projects · tasks · people · customers · files</strong><i className="dot dot-online" /><em>Persisted in this browser</em></div>
              <div className="fp-diagram-nodes">
                {features.map((feature, index) => (
                  <div className="fp-diagram-node" key={feature.slug}>
                    <span>0{index + 1}</span>
                    <strong>{feature.title}</strong>
                    <Check size={12} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fp-foundation-section">
        <div className="container">
          <div className="fp-foundation">
            <div className="fp-foundation-copy">
              <span className="md-chapter-label">The shared foundation</span>
              <h2>Different surfaces.<br />One standard.</h2>
              <p>The visible product is only half the template. The other half is the engineering discipline underneath it: state, accessibility, responsiveness and honesty.</p>
              <Link to="/download" className="md-quiet-link">Download the template <ArrowUpRight size={14} /></Link>
            </div>
            <ol className="fp-foundation-list">
              {foundations.map((item, index) => (
                <li key={item.title}>
                  <span>0{index + 1}</span>
                  <div><h3>{item.title}</h3><p>{item.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand title="Start with the surface you need." text="Open the demo and move between the project, the task, the customer and the evidence without losing the thread." />
    </>
  )
}
