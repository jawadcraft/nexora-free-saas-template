import { ArrowRight, Compass, Eye, Layers3, Scale } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { CtaBand } from '../../components/marketing/CtaBand'
import { Avatar } from '../../components/ui/Avatar'

export function AboutPage() {
  usePageMeta('About', 'Why NEXORA exists, how the demo was designed, and the principles behind the workspace.')
  const teamMembers = useAppStore((state) => state.teamMembers)
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / About</div>
            <h1>We wanted the workspace to remember.</h1>
            <p>NEXORA is a fictional SaaS identity built as a serious frontend portfolio project: a complete product surface, an honest local demo, and a design point of view.</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">The premise</span>Most work software is good at storing things. Very little of it is good at helping a person continue.</aside>
        </div>
      </section>
      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            <h2>The brief we gave ourselves</h2>
            <p>Build a SaaS product that a reviewer can actually enter: not a landing page with a dashboard screenshot, and not a dashboard with a marketing page bolted on. Every visible control should do something. Every module should share the same data. The simulation should be explicit.</p>
            <p>That meant a real local architecture: typed entities, seeded relationships, a persisted store, reusable CRUD functions, and a routing structure that keeps the public site, the member workspace and the admin area clearly separated.</p>
            <h2>What we believe about tools</h2>
            <blockquote>A good workspace does not make you feel busy. It makes the next decision feel closer.</blockquote>
            <p>The visual system follows from that. Restrained color, strong typographic hierarchy, fine rules, dense tables where density helps, and generous space where a decision needs air. Motion explains a change or confirms an action; it does not perform.</p>
            <h2>What is real, and what is not</h2>
            <p>This is a frontend demonstration. There is no backend, database, payment gateway or external API. Authentication is simulated and clearly labeled. Files are metadata. Billing changes local state. Admin access demonstrates an interface, not production authorization.</p>
            <p>The honest boundary is part of the craft. Once you know what is simulated, you can judge the interaction quality instead of guessing.</p>
          </article>
          <aside className="article-aside">
            <div className="mono">Principles</div>
            {[
              ['Legible before clever', 'A screen should explain its own state.'],
              ['One thread', 'Connected data beats a larger menu.'],
              ['Quiet density', 'Respect attention; use space as structure.'],
              ['Honest simulation', 'Label what is not real, then make it convincing.'],
              ['Accessible by default', 'Keyboard, focus, contrast and motion are not a later pass.'],
            ].map(([title, text]) => <p key={title}><strong style={{ color: 'var(--ink)' }}>{title}.</strong> {text}</p>)}
          </aside>
        </div>
      </section>
      <section className="section section-rule">
        <div className="container">
          <div className="section-head"><div><div className="section-index">The demo team</div><h2 className="section-title">Fictional people, coherent roles.</h2><p className="section-desc">These profiles exist to make ownership, workload and permissions feel like a real workspace. They are not real staff.</p></div></div>
          <div className="team-grid">
            {teamMembers.slice(0, 8).map((member) => (
              <article className="member-card" key={member.id}>
                <div className="member-card-head"><Avatar name={member.name} size="lg" /><span className="badge badge-outline no-dot" style={{ fontSize: 7 }}>{member.role}</span></div>
                <h3>{member.name}</h3><div className="role">{member.title}</div>
                <div className="member-tags">{member.skills.slice(0, 2).map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
                <div className="member-foot"><span><span className={`dot dot-${member.status}`} /> {member.status}</span><span>{member.timezone.split('/')[1]?.replaceAll('_', ' ')}</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="index-grid">
            {[
              [Compass, 'Direction', 'A workspace organized around continuation, not feature count.'],
              [Eye, 'Clarity', 'Hierarchy, contrast and honest empty states at every width.'],
              [Layers3, 'Architecture', 'Modular routes, typed local state, shared primitives.'],
              [Scale, 'Restraint', 'No dependency for a problem CSS or the platform already solves.'],
            ].map(([Icon, title, text]) => {
              const Component = Icon as typeof Compass
              return <article className="index-card" key={title as string}><div className="index-card-top"><span className="mono">Value</span><Component /></div><h3>{title as string}</h3><p>{text as string}</p></article>
            })}
          </div>
        </div>
      </section>
      <section className="section section-rule">
        <div className="container hstack between gap-4 wrap">
          <div><div className="section-index">Keep reading</div><h2 className="section-title">The field notes go deeper.</h2></div>
          <Link to="/blog" className="btn">Read the journal <ArrowRight /></Link>
        </div>
      </section>
      <CtaBand title="See the argument in the product." text="The demo is the long-form version of this page. Open it and explore the complete workspace." />
    </>
  )
}
