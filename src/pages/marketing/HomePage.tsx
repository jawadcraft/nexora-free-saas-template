import {
  ArrowRight, ArrowUpRight, BarChart3, Blocks, BriefcaseBusiness, Building2, Check, CircleDot,
  FileCheck2, FolderSearch, Gauge, Handshake, Layers3, MessageSquare, MousePointer2,
  Search, Sparkles, Users, Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { faqs, solutions, testimonials } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { Avatar } from '../../components/ui/Avatar'
import { CatalogCarousel } from '../../components/marketing/CatalogCarousel'
import { EditorialHero } from '../../components/marketing/EditorialHero'
import { FaqAccordion } from '../../components/marketing/FaqAccordion'
import { PricingCards } from '../../components/marketing/PricingCards'
import { ProductPreview } from '../../components/marketing/ProductPreview'
import { visualImageFor } from '../../utils/visualImages'

const tooltipStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 10, color: 'var(--ink)' }

export function HomePage() {
  usePageMeta('Intelligent Workspace', 'NEXORA is a connected SaaS workspace for projects, teams, customers and delivery analytics. Explore a complete frontend demo.')
  const { projects, tasks, teamMembers, customers, activities } = useAppStore()
  const done = tasks.filter((task) => task.status === 'Done').length
  const statusData = ['Backlog', 'Todo', 'In progress', 'Review', 'Done'].map((status) => ({ name: status, value: tasks.filter((task) => task.status === status).length })).filter((item) => item.value > 0)
  const statusColors = ['var(--faint)', 'var(--warning)', 'var(--accent)', 'var(--info)', 'var(--success)']
  const projectData = projects.slice(0, 5).map((project) => ({ name: project.name.split(' ')[0], progress: project.progress }))
  const activityData = [
    { week: 'W1', events: 4 }, { week: 'W2', events: 7 }, { week: 'W3', events: 5 }, { week: 'W4', events: 9 }, { week: 'W5', events: 6 }, { week: 'W6', events: 11 },
  ]
  const featuredProject = projects[0]
  const featuredTasks = tasks.filter((task) => task.projectId === featuredProject?.id)
  const aboutImage = visualImageFor('hero-atmosphere')
  const roleMarks = [
    [Layers3, 'Product'], [MousePointer2, 'Design'], [Blocks, 'Engineering'], [Users, 'Success'], [Workflow, 'Operations'], [BarChart3, 'Data'],
  ] as const

  return (
    <>
      <EditorialHero />

      <section className="ref-about ref-about-advanced">
        <div className="container">
          <div className="about-head">
            <div>
              <span className="ref-mini-label">About NEXORA / A workspace with a point of view</span>
              <h2>Built for the work<br />behind the work.</h2>
            </div>
            <p className="about-lede">NEXORA connects the project, the people, the customer and the evidence into one legible surface. The goal is not another dashboard. It is continuation: arriving at the next decision with the context still intact.</p>
          </div>
          <div className="about-stage">
            <div className="about-visual">
              {aboutImage && <img src={aboutImage} alt="" loading="lazy" />}
              <div className="about-visual-wash" />
              <div className="about-visual-card">
                <div className="hstack between"><span className="mono">Workspace signal</span><span className="dot dot-online" /></div>
                <strong>68%</strong>
                <div className="progress"><span style={{ width: '68%' }} /></div>
                <div className="hstack between" style={{ fontSize: 8.5, color: 'rgba(248,246,240,.6)', marginTop: 5 }}><span>Project momentum</span><span>+9.4% this month</span></div>
              </div>
              <div className="about-visual-tag"><span>24.8607° N</span><span>Karachi / local-first</span></div>
            </div>
            <div className="about-copy">
              <p>This is a fictional SaaS product and a fully interactive frontend template. Every module is navigable, every seeded relationship is coherent, and nothing pretends to need a backend you cannot see.</p>
              <div className="about-tenets">
                {[
                  ['A record with a memory', 'A task knows its project. A project knows its people. A customer knows the work in flight.'],
                  ['Dense where it matters', 'Tables for comparison, generous space for the decision, and one clear action on every screen.'],
                  ['Honest about the simulation', 'Authentication, billing and permissions are labeled demos, not production claims.'],
                ].map(([title, text], index) => (
                  <div className="about-tenet" key={title}>
                    <span>0{index + 1}</span>
                    <div><strong>{title}</strong><p>{text}</p></div>
                  </div>
                ))}
              </div>
              <div className="hstack gap-3 wrap">
                <Link to="/about" className="ref-text-link">More about the demo <ArrowUpRight size={13} /></Link>
                <Link to="/download" className="ref-text-link">Download the template <ArrowRight size={13} /></Link>
              </div>
            </div>
            <div className="about-stats">
              {[[String(projects.length).padStart(2, '0'), 'projects in the workspace'], [String(tasks.length), 'tasks with real state'], [String(customers.length), 'customer records'], [String(teamMembers.length).padStart(2, '0'), 'people with distinct roles']].map(([value, label], index) => (
                <div className="about-stat" key={label}><span className="about-stat-index">0{index + 1}</span><strong>{value}</strong><span>{label}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ref-logos" aria-label="Illustrative workspace functions">
        <div className="container">
          <div className="ref-logo-row">
            {roleMarks.map(([Icon, label]) => <span className="ref-logo-mark" key={label}><Icon size={14} /> {label.toUpperCase()}</span>)}
          </div>
          <div className="ref-logo-caption">Illustrative function marks · not third-party integrations</div>
        </div>
      </section>

      <section className="ref-section ref-catalog-section">
        <div className="container ref-catalog">
          <CatalogCarousel />
        </div>
      </section>

      <section className="ref-section ref-process-section">
        <div className="container">
          <div className="ref-process-head">
            <h2>How we work</h2>
            <p>We made the path from scattered context to a confident decision as simple and transparent as possible.</p>
          </div>
          <div className="ref-process-grid">
            <div className="ref-process-visual" aria-label="Illustrative workspace project panel">
              <div className="ref-proc-plane a" />
              <div className="ref-proc-plane b" />
              <div className="ref-proc-card">
                <div className="ref-proc-card-head"><span className="ref-proc-glyph" style={{ background: featuredProject?.color }}>{featuredProject?.name.slice(0, 2).toUpperCase()}</span><div><strong>{featuredProject?.name}</strong><span>{featuredProject?.status} · due {new Date(featuredProject?.dueDate ?? '2026-12-31').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span></div><span className="badge badge-outline no-dot" style={{ fontSize: 7 }}>Active</span></div>
                <div className="ref-proc-progress"><span>Project progress</span><b>{featuredProject?.progress}%</b><div className="progress"><span style={{ width: `${featuredProject?.progress}%` }} /></div></div>
                <div className="ref-proc-mini">
                  {[['Open tasks', featuredTasks.filter((task) => task.status !== 'Done').length], ['Completed', featuredTasks.filter((task) => task.status === 'Done').length], ['Members', featuredProject?.memberIds.length ?? 0]].map(([label, value]) => <div key={label as string}><span>{label as string}</span><strong>{value as number}</strong></div>)}
                </div>
                <div className="ref-proc-task-list">
                  {featuredTasks.slice(0, 3).map((task, index) => <div key={task.id}><span className={`task-check ${task.status === 'Done' ? 'done' : ''}`}>{task.status === 'Done' ? <Check /> : null}</span><span>{task.title}</span><em>{index === 0 ? 'Today' : index === 1 ? 'Thu' : 'Next'}</em></div>)}
                </div>
              </div>
              <div className="ref-proc-note"><Sparkles size={12} /><span><strong>A decision, not a data dump.</strong>The next action is always visible.</span></div>
              <div className="ref-proc-avatars"><span className="avatar-stack">{teamMembers.slice(0, 4).map((member) => <Avatar key={member.id} name={member.name} size="sm" />)}</span><span>{teamMembers.length} collaborators</span></div>
              <span className="ref-proc-coord">24.8607° N / 67.0011° E</span>
            </div>
            <div className="ref-process-list">
              {[
                [MessageSquare, 'Capture the shape', 'A project holds the outcome, the brief, the owner and the people who will make it real. It starts legible.'],
                [FolderSearch, 'Make commitments visible', 'Tasks carry a brief, a checklist, a conversation and a date. The board shows flow; the list shows load.'],
                [FileCheck2, 'Keep the relationship close', 'Customer records link to the delivery work they depend on, so the next conversation starts with context.'],
                [Handshake, 'Read the evidence', 'Analytics summarize the same records you just worked in. Export the view when you need to share it.'],
                [Gauge, 'Improve the system', 'The workspace learns from the week: what moved, what stalled and what needs a decision. The next pass starts with less reconstruction.'],
              ].map(([Icon, title, text]) => {
                const Component = Icon as typeof MessageSquare
                return (
                  <div className="ref-process-step" key={title as string}>
                    <span className="ref-process-icon"><Component size={15} /></span>
                    <div><h3>{title as string}</h3><p>{text as string}</p></div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="ref-section ref-capabilities-section">
        <div className="container">
          <div className="ref-capabilities">
            {[
              ['Projects', 'Grid, list, detail, milestones, settings'],
              ['Tasks', 'List, board, calendar, comments, checklists'],
              ['Customers', 'Directory, notes, owners, linked projects'],
              ['Analytics', 'Five chart types, filters, real exports'],
              ['Team', 'Profiles, roles, workload, invitations'],
              ['Files', 'Folders, categories, local upload metadata'],
              ['Inbox', 'Threaded conversations and replies'],
              ['Control', 'Settings, billing, admin, reset'],
            ].map(([title, text], index) => (
              <div className="ref-capability" key={title}><span>0{index + 1}</span><div><strong>{title}</strong><p>{text}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="ref-section ref-product-section" id="preview">
        <div className="container">
          <div className="ref-section-head">
            <div><span className="ref-mini-label">Interactive / 04</span><h2>Look around.<br />It responds.</h2></div>
            <p>This is a working preview, not a video. Change the view and the interface changes with you. Everything is local demo state.</p>
          </div>
          <div className="ref-product-frame"><ProductPreview /></div>
        </div>
      </section>

      <section className="ref-section">
        <div className="container">
          <div className="ref-section-head">
            <div><span className="ref-mini-label">Use cases / 05</span><h2>Built for the work<br />behind the work.</h2></div>
            <Link to="/solutions" className="ref-text-link">All solutions <ArrowUpRight size={13} /></Link>
          </div>
          <div className="ref-use-grid">
            {solutions.slice(0, 3).map((solution, index) => (
              <Link to={`/solutions/${solution.slug}`} className="ref-use-card" key={solution.slug}>
                <span className="ref-use-index">0{index + 1}</span>
                <div><span className="ref-mini-label">{solution.kicker}</span><h3>{solution.title}</h3><p>{solution.summary}</p></div>
                <span className="ref-use-arrow"><ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ref-section ref-evidence-section">
        <div className="container">
          <div className="ref-section-head">
            <div><span className="ref-mini-label">Evidence / 06</span><h2>Charts that match<br />the records.</h2></div>
            <p>These visualizations are computed from the seeded project and task data, not invented for a screenshot.</p>
          </div>
          <div className="ref-evidence-grid">
            <div className="ref-evidence-card">
              <div className="ref-evidence-head"><div><strong>Task distribution</strong><span>{tasks.length} tasks across five states</span></div><BarChart3 size={15} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: 8 }}>
                <ResponsiveContainer width="100%" height={150}><PieChart><Pie data={statusData} dataKey="value" nameKey="name" innerRadius={40} outerRadius={62} paddingAngle={3} stroke="none">{statusData.map((entry, index) => <Cell key={entry.name} fill={statusColors[index]} />)}</Pie><Tooltip contentStyle={tooltipStyle} /></PieChart></ResponsiveContainer>
                <div className="analytics-legend">{statusData.map((item, index) => <span key={item.name}><i style={{ background: statusColors[index] }} />{item.name}<b style={{ marginLeft: 'auto' }}>{item.value}</b></span>)}</div>
              </div>
            </div>
            <div className="ref-evidence-card">
              <div className="ref-evidence-head"><div><strong>Project momentum</strong><span>Completion by seeded project</span></div><span className="badge badge-outline no-dot">Top 5</span></div>
              <ResponsiveContainer width="100%" height={170}><BarChart data={projectData} margin={{ top: 10, right: 0, left: -28, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 8 }} /><Tooltip contentStyle={tooltipStyle} /><Bar dataKey="progress" fill="var(--accent)" radius={[4, 4, 0, 0]} barSize={20} /></BarChart></ResponsiveContainer>
            </div>
            <div className="ref-evidence-card ref-evidence-wide">
              <div className="ref-evidence-head"><div><strong>Workspace activity</strong><span>{activities.length} seeded activity records · illustrative weekly aggregation</span></div><div className="analytics-big" style={{ fontSize: 27 }}>{done}<small> tasks done</small></div></div>
              <ResponsiveContainer width="100%" height={140}><AreaChart data={activityData} margin={{ top: 8, right: 4, left: -28, bottom: 0 }}><defs><linearGradient id="refArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={0.23} /><stop offset="100%" stopColor="var(--accent)" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" /><XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 8 }} /><Tooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey="events" stroke="var(--accent)" strokeWidth={2} fill="url(#refArea)" /></AreaChart></ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section className="ref-section">
        <div className="container">
          <div className="ref-integration">
            <div className="ref-integration-visual" aria-hidden="true">
              <span className="ref-int-ring r1" /><span className="ref-int-ring r2" /><span className="ref-int-core">NX</span>
              {[Building2, BriefcaseBusiness, Users, Search, CircleDot].map((Icon, index) => <span className={`ref-int-node n${index + 1}`} key={index}><Icon size={14} /></span>)}
            </div>
            <div>
              <span className="ref-mini-label">Connected by design / 07</span>
              <h2>One graph of context,<br />not a drawer of apps.</h2>
              <p>Projects, tasks, people, customers and files share identifiers. That is what makes a link feel like a link instead of another place to search.</p>
              <div className="hstack gap-1 wrap" style={{ marginTop: 15 }}>{['Projects', 'Tasks', 'Team', 'Customers', 'Files', 'Reports', 'Notifications', 'Invoices'].map((item) => <span className="tag" key={item}>{item}</span>)}</div>
              <div className="ref-logo-caption" style={{ marginTop: 16 }}>Illustrative connection map · no third-party integrations</div>
            </div>
          </div>
        </div>
      </section>

      <section className="ref-section">
        <div className="container">
          <div className="ref-section-head">
            <div><span className="ref-mini-label">Voices / 08</span><h2>What the demo is<br />trying to prove.</h2></div>
            <p>Fictional voices, clearly labeled. These are illustrative testimonials written for the portfolio narrative, not real customer endorsements.</p>
          </div>
          <div className="testimonial-grid">
            <article className="testimonial-lead">
              <blockquote>“{testimonials[0].quote}”</blockquote>
              <footer><Avatar name={testimonials[0].name} /><span><strong>{testimonials[0].name}</strong><span>{testimonials[0].role}</span><span className="demo-tag">Illustrative testimonial</span></span></footer>
            </article>
            <div className="testimonial-side">
              {testimonials.slice(1, 3).map((item) => (
                <article className="testimonial-quote" key={item.name}>
                  <p>“{item.quote}”</p>
                  <footer><Avatar name={item.name} size="sm" /><span><strong>{item.name}</strong><span>{item.role}</span><span className="demo-tag">Illustrative testimonial</span></span></footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ref-section">
        <div className="container">
          <div className="ref-section-head">
            <div><span className="ref-mini-label">Plans / 09</span><h2>A plan for the<br />shape you are in.</h2></div>
            <Link to="/pricing" className="ref-text-link">Compare every plan <ArrowUpRight size={13} /></Link>
          </div>
          <PricingCards compact />
        </div>
      </section>

      <section className="ref-section">
        <div className="container ref-faq-grid">
          <div><span className="ref-mini-label">Questions / 10</span><h2>The short,<br />honest answers.</h2><Link to="/faq" className="ref-text-link">Read all questions <ArrowUpRight size={13} /></Link></div>
          <FaqAccordion items={faqs.slice(0, 5)} />
        </div>
      </section>

      <section className="ref-section ref-final">
        <div className="container">
          <div className="ref-final-band">
            <div><span className="ref-mini-label" style={{ color: 'color-mix(in srgb, var(--bg) 60%, transparent)' }}>Ready when you are</span><h2>Bring the work<br />into focus.</h2></div>
            <div className="ref-final-actions"><p>Open the demo, change something, and watch the workspace respond. Or download the source and make it yours. No API key or backend required.</p><Link to="/login" className="ref-pill ref-pill-light">Open the demo <ArrowRight size={14} /></Link><Link to="/download" className="ref-text-link ref-text-link-light">Download free template <ArrowUpRight size={13} /></Link></div>
          </div>
        </div>
      </section>
    </>
  )
}
