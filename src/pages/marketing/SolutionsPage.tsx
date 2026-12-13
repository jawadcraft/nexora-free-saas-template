import { ArrowLeft, ArrowRight, Check, LayoutDashboard, ListChecks, RotateCcw } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { solutions, solutionBySlug } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import { CtaBand } from '../../components/marketing/CtaBand'
import { WorkspaceCover } from '../../components/marketing/WorkspaceCover'
import { Avatar } from '../../components/ui/Avatar'
import { useAppStore } from '../../stores/useAppStore'

const solutionVisuals = {
  'product-teams': 'projects',
  agencies: 'files',
  'customer-success': 'customers',
  operations: 'team',
} as const

const visualFor = (slug: string) => solutionVisuals[slug as keyof typeof solutionVisuals] ?? 'analytics'

export function SolutionsPage() {
  usePageMeta('Solutions', 'See how NEXORA fits product teams, agencies, customer success and operations.')
  const teamMembers = useAppStore((state) => state.teamMembers)
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / Solutions</div>
            <h1>Different teams. The same need for a thread.</h1>
            <p>The work changes by discipline. The problem of losing context between people, projects and customers does not.</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">Four lenses</span>These are fictional scenarios used to demonstrate how one workspace can be read by different roles.</aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="solution-index-head">
            <div><span className="ref-mini-label">Choose your lens</span><h2>One workspace.<br />Four ways to read it.</h2></div>
            <p>Each card opens the same product from a different angle: craft, client, relationship or operation. The records are shared; the emphasis changes.</p>
          </div>
          <div className="solution-lens-grid">
            {solutions.map((solution, index) => (
              <Link to={`/solutions/${solution.slug}`} className="solution-lens-card" key={solution.slug}>
                <div className="solution-lens-media"><WorkspaceCover variant={visualFor(solution.slug)} label={`LENS / 0${index + 1}`} /><span className="solution-lens-num">0{index + 1}</span></div>
                <div className="solution-lens-copy">
                  <span className="mono">{solution.kicker}</span>
                  <h2>{solution.title}</h2>
                  <p>{solution.summary}</p>
                  <div className="hstack between gap-2" style={{ marginTop: 12 }}><span className="tag">{solution.bullets.length} working views</span><span className="solution-lens-arrow"><ArrowRight size={14} /></span></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <div className="section-head"><div><div className="section-index">Shared surface</div><h2 className="section-title">A workspace is a point of view.</h2><p className="section-desc">The same records can be read for craft, for delivery, for the customer or for the health of the operation.</p></div></div>
          <div className="testimonial-grid">
            <article className="testimonial-lead">
              <blockquote>“The interface should make the next decision feel closer, not make the software feel clever.”</blockquote>
              <footer><Avatar name="Ayesha Rahman" /><span><strong>Ayesha Rahman</strong><span>Head of Product · NEXORA demo</span></span></footer>
            </article>
            <div className="testimonial-side">
              {teamMembers.slice(1, 3).map((member) => (
                <article className="testimonial-quote" key={member.id}>
                  <p>{member.title} perspective: “{member.id === 'tm2' ? 'A system is only fast if the next person can continue without asking me.' : 'Design the empty state before the happy path. It is where trust is won.'}”</p>
                  <footer><Avatar name={member.name} size="sm" /><span><strong>{member.name}</strong><span>{member.title} · demo team</span></span></footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function SolutionDetailPage() {
  const { slug } = useParams()
  const solution = slug ? solutionBySlug(slug) : undefined
  usePageMeta(solution?.title ?? 'Solutions', solution?.summary)
  if (!solution) return <Navigate to="/solutions" replace />
  const siblings = solutions.filter((item) => item.slug !== solution.slug)
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / <Link to="/solutions">Solutions</Link> / {solution.kicker}</div>
            <h1>{solution.title}</h1><p>{solution.summary}</p>
            <div className="hero-actions" style={{ marginTop: 20 }}><Link to="/login" className="btn btn-primary">Try this lens <ArrowRight /></Link><Link to="/solutions" className="btn">All solutions</Link></div>
          </div>
          <aside className="page-hero-aside"><span className="mono">Solution / {solution.kicker}</span>A fictional operating scenario built on the same demo workspace.</aside>
        </div>
      </section>

      <section className="solution-detail-stage">
        <div className="container solution-detail-grid">
          <div className="solution-detail-visual"><WorkspaceCover variant={visualFor(solution.slug)} label={`NX / ${solution.kicker.toUpperCase()}`} /><div className="feature-detail-visual-foot"><span>Role lens</span><span>Same records · different emphasis</span></div></div>
          <div className="solution-detail-panel">
            <span className="ref-mini-label">The lens in one line</span>
            <h2>{solution.summary}</h2>
            <ul className="feature-check-list">{solution.bullets.map((bullet) => <li key={bullet}><Check size={12} />{bullet}</li>)}</ul>
            <div className="hstack gap-2 wrap"><Link to="/login" className="btn btn-primary btn-sm">Open workspace</Link><Link to="/download" className="btn btn-sm">Download free</Link></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            <h2>The shape of the problem</h2>
            {solution.body.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
            <h2>What this lens makes visible</h2>
            <ul>{solution.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            <h2>How the workspace supports it</h2>
            <p>Start from the dashboard, then move into the project, the task or the customer record. Every view shares the same local data, so the story stays consistent as you change altitude.</p>
            <div className="panel" style={{ padding: 18, marginTop: 24 }}>
              <div className="mono" style={{ color: 'var(--accent)' }}>A note on the demo</div>
              <p style={{ fontSize: 11.5, marginTop: 6 }}>These solutions are illustrative. The team names, customer names and outcomes are fictional portfolio content, not claims from real companies.</p>
            </div>
          </article>
          <aside className="article-aside">
            <div className="mono">At a glance</div>
            {solution.bullets.map((bullet) => <p key={bullet} style={{ display: 'flex', gap: 5 }}><Check size={11} style={{ flex: 'none', marginTop: 2, color: 'var(--success)' }} />{bullet}</p>)}
            <div className="divider" style={{ margin: '16px 0' }} />
            <div className="mono">Try another lens</div>
            {siblings.slice(0, 3).map((item) => <p key={item.slug}><Link to={`/solutions/${item.slug}`} style={{ color: 'var(--ink)', fontWeight: 600 }}>{item.title}</Link></p>)}
          </aside>
        </div>
      </section>

      <section className="section section-rule">
        <div className="container">
          <div className="solution-rhythm-head"><span className="ref-mini-label">The operating rhythm</span><h2>Enter with a question.<br />Leave with the next action.</h2></div>
          <div className="solution-rhythm">
            {[
              [LayoutDashboard, 'Start at the dashboard', 'Read the pulse: active work, customer signal, deadlines and the shape of the team.'],
              [ListChecks, 'Open the record', 'Move from project to task to customer without losing the reason you came.'],
              [RotateCcw, 'Return with context', 'The next person finds the decision, the file and the conversation in one place.'],
            ].map(([Icon, title, text], index) => {
              const Component = Icon as typeof LayoutDashboard
              return <div className="solution-rhythm-step" key={title as string}><span className="solution-rhythm-num">0{index + 1}</span><Component size={16} /><h3>{title as string}</h3><p>{text as string}</p></div>
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><div><div className="section-index">Keep exploring</div><h2 className="section-title">Another angle on the same workspace.</h2></div><Link to="/solutions" className="section-link">All solutions <ArrowRight size={13} /></Link></div>
          <div className="solution-related-grid">
            {siblings.slice(0, 3).map((item) => (
              <Link to={`/solutions/${item.slug}`} className="solution-related-card" key={item.slug}>
                <WorkspaceCover variant={visualFor(item.slug)} label={`LENS / ${item.kicker.toUpperCase()}`} />
                <div><span className="mono">{item.kicker}</span><h3>{item.title}</h3><p>{item.summary}</p></div>
              </Link>
            ))}
          </div>
          <Link to="/solutions" className="btn btn-ghost" style={{ marginTop: 16 }}><ArrowLeft /> All solutions</Link>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
