import { ArrowRight, Quote, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { caseStudies, testimonials } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import { Avatar } from '../../components/ui/Avatar'
import { CtaBand } from '../../components/marketing/CtaBand'

const logos = ['Northstar Labs', 'Looma', 'Motive Works', 'Cloudline', 'Harbor & Pine', 'Quanta Health']

export function CustomersPage() {
  usePageMeta('Customers', 'Illustrative customer stories and testimonials for the NEXORA demo.')
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / Customers</div>
            <h1>The workspace, seen from the inside.</h1>
            <p>Fictional teams, realistic problems. These stories are illustrative portfolio content, clearly not real endorsements.</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">A note on names</span>Every customer, quote and outcome on this page is invented for the demo. The design should still feel credible.</aside>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="hero-rail" style={{ marginTop: 0, marginBottom: 34 }}>
            <span className="hero-rail-label">Illustrative teams</span>
            <div className="hero-rail-items">{logos.map((logo) => <span className="hero-rail-item" key={logo}>{logo}<span>fictional customer</span></span>)}</div>
          </div>
          <div className="testimonial-grid">
            <article className="testimonial-lead">
              <Quote size={28} style={{ opacity: .5 }} />
              <blockquote>“{testimonials[0].quote}”</blockquote>
              <footer><Avatar name={testimonials[0].name} /><span><strong>{testimonials[0].name}</strong><span>{testimonials[0].role}</span><span className="demo-tag">Illustrative testimonial</span></span></footer>
            </article>
            <div className="testimonial-side">
              {testimonials.slice(1).map((item) => (
                <article className="testimonial-quote" key={item.name}>
                  <p>“{item.quote}”</p>
                  <footer><Avatar name={item.name} size="sm" /><span><strong>{item.name}</strong><span>{item.role}</span><span className="demo-tag">Illustrative testimonial</span></span></footer>
                </article>
              ))}
            </div>
          </div>
          <div className="hstack gap-1" style={{ justifyContent: 'center', marginTop: 20, color: 'var(--warning)' }} aria-label="Five-star illustrative rating">
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} fill="currentColor" />)}
            <span style={{ fontSize: 10, color: 'var(--muted)', marginLeft: 6 }}>A fictional rating for a fictional product. The honesty is the point.</span>
          </div>
        </div>
      </section>
      <section className="section section-rule">
        <div className="container">
          <div className="section-head"><div><div className="section-index">Go deeper</div><h2 className="section-title">Read a case study.</h2></div><Link to="/case-studies" className="section-link">All case studies <ArrowRight /></Link></div>
          <div className="case-list">
            {caseStudies.slice(0, 3).map((study, index) => (
              <Link to={`/case-studies/${study.slug}`} className="case-row" key={study.slug}>
                <span className="mono">CS / 0{index + 1}</span>
                <div><h3>{study.title}</h3><p>{study.client} · {study.summary}</p></div>
                <div className="case-metric">{study.metric}<span>{study.metricLabel}</span></div>
                <ArrowRight />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Your turn to look around." text="The demo workspace is populated with fictional customers, projects and conversations." />
    </>
  )
}
