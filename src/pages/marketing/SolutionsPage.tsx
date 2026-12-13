import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { solutions } from '../../config/content'
import { visualForSolution } from '../../config/visualMap'
import { usePageMeta } from '../../hooks/usePageMeta'
import { CtaBand } from '../../components/marketing/CtaBand'
import { WorkspaceCover } from '../../components/marketing/WorkspaceCover'

const lensNotes = [
  { monday: 'Sprint wall · 3 open decisions', modules: 'Projects · Tasks · Files', role: 'Product lead' },
  { monday: 'Health 82 · 1 open promise', modules: 'Customers · Projects · Analytics', role: 'Success lead' },
  { monday: '5 clients · 1 review today', modules: 'Customers · Files · Reports', role: 'Studio director' },
  { monday: 'Runbook · 3 of 5 complete', modules: 'Projects · Admin · Analytics', role: 'Operations lead' },
]

const capabilityRows: { label: string; values: ('core' | 'support' | 'none')[] }[] = [
  { label: 'Projects', values: ['core', 'core', 'core', 'core'] },
  { label: 'Tasks', values: ['core', 'support', 'core', 'core'] },
  { label: 'Customer context', values: ['support', 'core', 'core', 'support'] },
  { label: 'Files', values: ['core', 'support', 'core', 'support'] },
  { label: 'Analytics', values: ['core', 'core', 'core', 'core'] },
  { label: 'Team & roles', values: ['support', 'support', 'support', 'core'] },
  { label: 'Billing', values: ['support', 'support', 'support', 'core'] },
  { label: 'Admin workspace', values: ['none', 'none', 'none', 'core'] },
]

export function SolutionsPage() {
  usePageMeta('Solutions', 'See how NEXORA fits product teams, agencies, customer success and operations.')
  return (
    <>
      <section className="sp-hero">
        <div className="sp-hero-glow" aria-hidden="true" />
        <div className="container">
          <nav className="md-crumb md-crumb-dark" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span aria-current="page">Solutions</span></nav>
          <div className="sp-hero-grid">
            <div className="sp-hero-copy">
              <span className="md-eyebrow"><i aria-hidden="true" />Solutions <span>/</span> four lenses</span>
              <h1>One workspace.<br /><span>Four lenses.</span></h1>
              <p>The work changes by discipline. The problem of losing context between people, projects and customers does not. Choose the lens that matches your Monday.</p>
              <div className="fp-hero-actions">
                <Link to="/login" className="btn btn-primary btn-lg">Open the demo <ArrowRight /></Link>
                <Link to="/features" className="md-quiet-link md-quiet-link-light">Browse the six features <ArrowUpRight size={14} /></Link>
              </div>
            </div>
            <div className="sp-hero-note">
              <span className="md-kicker">Four fictional scenarios</span>
              <p>These are role lenses on the same demo workspace, not separate products. Product teams, success, studios and operations read one record from different altitudes.</p>
              <div className="sp-hero-note-foot"><span className="dot dot-online" /><span>Shared records · different emphasis</span></div>
            </div>
          </div>
          <div className="sp-hero-rail">
            {solutions.map((solution, index) => (
              <Link to={`/solutions/${solution.slug}`} key={solution.slug}>
                <span className="sp-rail-no">0{index + 1}</span>
                <span className="sp-rail-role">{lensNotes[index].role}</span>
                <strong>{solution.title}</strong>
                <span className="sp-rail-line" aria-hidden="true" />
                <ArrowUpRight size={15} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-lenses-section">
        <div className="container">
          <div className="fp-section-head sp-lenses-head">
            <div>
              <span className="md-chapter-label">Choose your lens</span>
              <h2>Same record.<br />Different priorities.</h2>
            </div>
            <p>Each lens changes what is foregrounded: the craft, the relationship, the client month or the health of the operation. Nothing has to be copied between them.</p>
          </div>
          <div className="sp-lenses">
            {solutions.map((solution, index) => (
              <article className={`sp-lens ${index % 2 === 1 ? 'sp-lens-reverse' : ''}`} key={solution.slug}>
                <div className="sp-lens-media">
                  <WorkspaceCover variant={visualForSolution(solution.slug)} label={`LENS / 0${index + 1}`} />
                  <div className="sp-lens-overlay"><span>{lensNotes[index].monday}</span><strong>{solution.metric}</strong></div>
                  <span className="sp-lens-corner">0{index + 1}</span>
                </div>
                <div className="sp-lens-copy">
                  <div className="sp-lens-meta"><span className="md-kicker">Solution / {solution.kicker}</span><span className="md-kicker">{lensNotes[index].role}</span></div>
                  <h2>{solution.title}</h2>
                  <p className="sp-lens-summary">{solution.summary}</p>
                  <ul className="md-checklist">
                    {solution.bullets.slice(0, 3).map((bullet) => <li key={bullet}><span className="md-check-icon"><Check size={11} /></span>{bullet}</li>)}
                  </ul>
                  <div className="sp-lens-foot">
                    <span>Modules in view · {lensNotes[index].modules}</span>
                    <Link to={`/solutions/${solution.slug}`} className="sp-lens-link">Open the lens <ArrowUpRight size={14} /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-table-section">
        <div className="container">
          <div className="fp-section-head">
            <div>
              <span className="md-chapter-label">The shared surface</span>
              <h2>What each lens<br />leans on.</h2>
            </div>
            <p>The same six modules underpin every scenario. The difference is emphasis, not access to a different product.</p>
          </div>
          <div className="sp-table-hint">Swipe to compare all four lenses <ArrowRight size={12} /></div>
          <div className="sp-table-wrap">
            <div className="sp-table">
              <div className="sp-table-row sp-table-head">
                <span>Capability</span>
                {solutions.map((solution) => <span key={solution.slug}>{solution.title}</span>)}
              </div>
              {capabilityRows.map((row) => (
                <div className="sp-table-row" key={row.label}>
                  <span>{row.label}</span>
                  {row.values.map((value, index) => (
                    <span key={solutions[index].slug} className={`sp-mark sp-mark-${value}`}>
                      {value === 'core' ? <><i /><em>Core</em></> : value === 'support' ? <><i /><em>Supporting</em></> : <><i /><em>Separate view</em></>}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="sp-table-legend"><span><i className="core" />Core surface</span><span><i className="support" />Supporting context</span><span><i className="none" />Not the focus</span></div>
        </div>
      </section>

      <section className="sp-premise-section">
        <div className="container sp-premise">
          <div className="sp-premise-copy">
            <span className="md-chapter-label">The shared premise</span>
            <h2>A workspace is<br />a point of view.</h2>
            <p>The same record can be read for craft, for the relationship, for the client month or for the health of the operation. The point is not to build four products. It is to make one product legible from four seats.</p>
            <Link to="/features" className="md-quiet-link">See how the six surfaces connect <ArrowUpRight size={14} /></Link>
          </div>
          <div className="sp-premise-facts">
            <div><strong>04</strong><span>role lenses</span><p>Product, success, studio and operations.</p></div>
            <div><strong>06</strong><span>shared modules</span><p>Projects, tasks, customers, files, analytics and control.</p></div>
            <div><strong>01</strong><span>local record</span><p>Every lens reads the same typed demo state.</p></div>
          </div>
        </div>
      </section>

      <CtaBand title="Pick the lens that fits your Monday." text="Open the demo, choose a role and read the same workspace from the seat you actually sit in." />
    </>
  )
}
