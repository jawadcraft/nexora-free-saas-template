import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { caseStudies, caseStudyBySlug } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import { visualImageFor } from '../../utils/visualImages'
import { CtaBand } from '../../components/marketing/CtaBand'

const caseVisuals = ['catalog-customers', 'catalog-projects', 'catalog-files', 'catalog-reports']

export function CaseStudiesPage() {
  usePageMeta('Case studies', 'Illustrative NEXORA customer stories built for the portfolio demo.')
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / Case studies</div>
            <h1>Four stories about finding the thread.</h1>
            <p>Each study is fictional and designed to show a different operating shape: enterprise product, studio, customer success and startup operations.</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">Illustrative outcomes</span>Metrics are narrative devices for the demo, not verified customer results.</aside>
        </div>
      </section>
      <section className="section">
        <div className="container case-list">
          {caseStudies.map((study, index) => (
            <Link to={`/case-studies/${study.slug}`} className="case-row" key={study.slug}>
              <div className="case-row-thumb">{visualImageFor(caseVisuals[index % caseVisuals.length]) && <img src={visualImageFor(caseVisuals[index % caseVisuals.length])} alt="" loading="lazy" />}<span>CS / 0{index + 1}</span></div>
              <div><h3>{study.title}</h3><p>{study.client} · {study.summary}</p></div>
              <div className="case-metric">{study.metric}<span>{study.metricLabel}</span></div>
              <ArrowRight />
            </Link>
          ))}
        </div>
      </section>
      <CtaBand title="The demo is the evidence." text="Open the workspace and judge the product surface for yourself." />
    </>
  )
}

export function CaseStudyDetailPage() {
  const { slug } = useParams()
  const study = slug ? caseStudyBySlug(slug) : undefined
  usePageMeta(study?.title ?? 'Case study', study?.summary)
  if (!study) return <Navigate to="/case-studies" replace />
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / <Link to="/case-studies">Case studies</Link> / {study.client}</div>
            <h1>{study.title}</h1><p>{study.summary}</p>
            <div className="hstack gap-1 wrap" style={{ marginTop: 16 }}>{study.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}<span className="demo-tag" style={{ marginLeft: 5 }}>Illustrative case study</span></div>
          </div>
          <aside className="page-hero-aside"><span className="mono">The headline</span><div style={{ fontFamily: 'var(--font-display)', fontSize: 46, letterSpacing: '-.06em', color: 'var(--ink)' }}>{study.metric}</div>{study.metricLabel}</aside>
        </div>
      </section>
      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            <h2>The situation</h2>
            {study.body.map((paragraph) => <p key={paragraph.slice(0, 20)}>{paragraph}</p>)}
            <h2>What changed</h2>
            <ul>
              <li>A shared record replaced the weekly reconstruction ritual.</li>
              <li>The customer relationship became part of the delivery context.</li>
              <li>Workload and progress were visible before they became a surprise.</li>
            </ul>
            <blockquote>The result was not more software. It was fewer places to look.</blockquote>
            <p>This study is fiction built on the same demo data model you can explore in the workspace. The point is the shape of the change, not a claim about a real company.</p>
          </article>
          <aside className="article-aside">
            <div className="mono">Details</div>
            <p><strong style={{ color: 'var(--ink)' }}>Client</strong><br />{study.client}</p>
            <p><strong style={{ color: 'var(--ink)' }}>Context</strong><br />{study.tags.join(' · ')}</p>
            <p><strong style={{ color: 'var(--ink)' }}>Headline</strong><br />{study.metric} {study.metricLabel}</p>
            <div className="divider" style={{ margin: '15px 0' }} />
            <div className="mono">More</div>
            {caseStudies.filter((item) => item.slug !== study.slug).slice(0, 2).map((item) => <p key={item.slug}><Link to={`/case-studies/${item.slug}`} style={{ color: 'var(--ink)', fontWeight: 600 }}>{item.client}</Link></p>)}
            <Link to="/case-studies" className="btn btn-sm" style={{ marginTop: 10 }}><ArrowLeft /> All studies</Link>
          </aside>
        </div>
      </section>
    </>
  )
}
