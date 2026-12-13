import { ArrowRight, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { faqs } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import { FaqAccordion } from '../../components/marketing/FaqAccordion'
import { CtaBand } from '../../components/marketing/CtaBand'

export function FaqPage() {
  usePageMeta('FAQ', 'Honest answers about the NEXORA demo, authentication, data, billing and the technology stack.')
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / FAQ</div>
            <h1>Questions worth asking.</h1>
            <p>What is real, what is simulated, and what should you expect when you open the workspace?</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">No fine print</span>The demo should be clear about its boundaries before you spend time inside it.</aside>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <FaqAccordion items={faqs} />
          <div className="panel" style={{ padding: 20, marginTop: 24, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="icon-box" style={{ width: 34, height: 34, border: '1px solid var(--border)', borderRadius: 7, display: 'grid', placeItems: 'center', color: 'var(--accent)' }}><MessageSquare size={16} /></span>
            <div style={{ flex: 1 }}><strong style={{ fontSize: 12 }}>Something not covered?</strong><p style={{ fontSize: 10.5, color: 'var(--muted)' }}>Send a note through the contact form or explore the help center.</p></div>
            <Link to="/contact" className="btn btn-sm">Contact the demo <ArrowRight /></Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
