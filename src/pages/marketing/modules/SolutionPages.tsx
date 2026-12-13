import { useState } from 'react'
import {
  ArrowRight, ArrowUpRight, BarChart3, Check, CheckCircle2, FileText, FolderOpen,
  LayoutDashboard, ListChecks, ShieldCheck, Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Avatar } from '../../../components/ui/Avatar'
import { ModuleVisual } from '../../../components/marketing/ModuleVisuals'
import {
  ChapterHead, CheckList, ModuleEnd, ModuleHero, ModulePage, PageFaq, QuoteBlock,
} from './ModuleKit'
import { solutionRelated } from '../../../utils/moduleLinks'

/* ------------------------------------------------------------------ */
/* Product teams                                                       */
/* ------------------------------------------------------------------ */

const week = [
  {
    day: 'Mon', label: 'Read the week', detail: 'The weekly review starts from what changed, not what exists. Momentum, workload and the one decision that will shape the next five days.',
    holds: ['Activity trail', 'Project momentum', 'Team workload'], artifact: 'Weekly brief', owner: 'Ayesha Rahman',
  },
  {
    day: 'Tue', label: 'Shape the problem', detail: 'Research notes, customer calls and support themes meet in one place. The project brief is updated before the solution hardens.',
    holds: ['Research notes', 'Customer context', 'Linked files'], artifact: 'Discovery note', owner: 'Mira Solberg',
  },
  {
    day: 'Wed', label: 'Make the call', detail: 'The review begins with the decision, not a tour of every screen. Milestones, files and the open trade-off share one address.',
    holds: ['Milestones', 'Decision trail', 'Design files'], artifact: 'Decision note', owner: 'Noor Haddad',
  },
  {
    day: 'Thu', label: 'Move the work', detail: 'The board shows flow, the list shows load and the calendar shows the promise. A card move is a state change everywhere.',
    holds: ['Task board', 'Checklists', 'Assignments'], artifact: 'Committed sprint', owner: 'Daniyal Khan',
  },
  {
    day: 'Fri', label: 'Close the loop', detail: 'Completion, workload and project progress turn the week into evidence. The retro leaves one change, not a list of complaints.',
    holds: ['Analytics', 'Activity feed', 'Release notes'], artifact: 'Shipped note', owner: 'Ayesha Rahman',
  },
]

function WeekRhythm() {
  const [active, setActive] = useState('Wed')
  const day = week.find((item) => item.day === active) ?? week[2]
  return (
    <div className="pt-week">
      <div className="pt-day-tabs" role="group" aria-label="Choose a day in the product week">
        {week.map((item) => (
          <button type="button" key={item.day} aria-pressed={active === item.day} onClick={() => setActive(item.day)}>
            <span>{item.day}</span><strong>{item.label}</strong>
          </button>
        ))}
      </div>
      <div className="pt-day-panel" aria-live="polite">
        <div className="pt-day-copy">
          <span className="md-kicker">Day {day.day} / {day.label}</span>
          <h3>{day.label}</h3>
          <p>{day.detail}</p>
          <div className="pt-day-owner"><Avatar name={day.owner} size="sm" /><span><strong>{day.owner}</strong><small>Owner of the ritual</small></span></div>
        </div>
        <div className="pt-day-holds">
          <span className="md-kicker">What the workspace holds</span>
          {day.holds.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><CheckCircle2 size={13} /></div>)}
        </div>
        <div className="pt-day-artifact">
          <span className="md-kicker">What leaves with you</span>
          <div className="pt-artifact"><Sparkles size={16} /><strong>{day.artifact}</strong><span>Attached to Atlas Rebrand</span></div>
          <p>One artifact, one owner, one next date. The meeting is over when the record is updated.</p>
        </div>
      </div>
    </div>
  )
}

export function ProductTeamsPage() {  return (
    <ModulePage accent="#615d80" className="md-page-product">
      <ModuleHero
        kind="solution" code="S-01" name="Product teams"
        title={<>From fuzzy idea<br /><span>to shipped.</span></>}
        lede="Product work is not a straight line. A team needs a place where discovery, delivery and the decisions between them remain one readable story instead of a chain of lost links."
        note="One workspace for the research, the roadmap, the release and the reasoning between them."
        tags={['Discovery to delivery', 'Shared design and engineering view', 'Weekly review', 'Handover-ready records']}
        visual={<ModuleVisual layout="studio" />}
        caption="Sprint wall / Q1"
        stats={[
          { value: '08', label: 'collaborators' },
          { value: '04', label: 'core rituals' },
          { value: '35', label: 'working tasks' },
          { value: '01', label: 'shared roadmap' },
        ]}
        primaryLabel="Walk through the product week"
      />

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="01" label="The week"
            title={<>A product week<br />with a memory.</>}
            lede="The work does not happen in five separate tools. Monday’s context is still there on Thursday, and Friday’s evidence becomes next week’s brief."
          />
          <WeekRhythm />
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="02" label="The path"
            title={<>Signal, shape, ship,<br />then learn again.</>}
            lede="Four movements, one record. Each stage leaves an artifact the next stage can use without a translation layer."
          />
          <div className="pt-path">
            {[
              ['01', 'Signal', 'Research notes, calls and support themes', 'A problem worth naming', 'Research note'],
              ['02', 'Shape', 'Brief, owner and first milestone', 'A project with an argument', 'Project brief'],
              ['03', 'Ship', 'Board, checklist, review and release note', 'A release with a trail', 'Release record'],
              ['04', 'Learn', 'Analytics, retro and the next question', 'A better next question', 'Retro note'],
            ].map(([no, title, inputs, output, artifact], index) => (
              <div className="pt-path-step" key={no}>
                <div className="pt-path-top"><span>{no}</span><i /></div>
                <h3>{title}</h3>
                <p>{inputs}</p>
                <div className="pt-path-output"><span className="md-kicker">Output</span><strong>{output}</strong></div>
                <span className="md-chip">{artifact}</span>
                {index < 3 && <ArrowRight size={16} className="pt-path-arrow" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="03" label="The team"
            title={<>Two disciplines,<br />one record.</>}
            lede="Design and engineering do not need the same screen. They need the same truth. The shared record is the handoff, not another meeting."
          />
          <div className="pt-disciplines">
            <div className="pt-discipline">
              <div className="pt-discipline-head"><span className="md-chip">Design</span><span>01</span></div>
              <h3>Why it should feel this way.</h3>
              <ul>
                {['The customer note behind the brief', 'Research files beside the milestone', 'The decision that shaped the direction'].map((item) => <li key={item}><Check size={12} />{item}</li>)}
              </ul>
              <div className="pt-discipline-art"><FolderOpen size={15} /><span>identity-v3.fig</span><em>Noor</em></div>
              <div className="pt-discipline-art"><FileText size={15} /><span>voice-tone.md</span><em>Ayesha</em></div>
            </div>
            <div className="pt-shared">
              <span className="md-kicker">The shared record</span>
              <div className="pt-shared-card">
                <span className="md-chip success">Active</span>
                <h3>Atlas Rebrand</h3>
                <p>A new identity without losing the recognition that took 40 years to build.</p>
                <div className="pt-shared-row"><span>Brief</span><strong>Approved</strong></div>
                <div className="pt-shared-row"><span>Milestone</span><strong>Concepts</strong></div>
                <div className="pt-shared-row"><span>Decision</span><strong>Wordmark · 12 Dec</strong></div>
                <div className="pt-shared-foot"><Avatar name="Ayesha Rahman" size="sm" /><Avatar name="Noor Haddad" size="sm" /><Avatar name="Daniyal Khan" size="sm" /><span>6 members</span></div>
              </div>
            </div>
            <div className="pt-discipline">
              <div className="pt-discipline-head"><span className="md-chip">Engineering</span><span>02</span></div>
              <h3>What must be true to ship.</h3>
              <ul>
                {['The task brief and its definition of done', 'Dependencies, due dates and release state', 'The conversation that explains the change'].map((item) => <li key={item}><Check size={12} />{item}</li>)}
              </ul>
              <div className="pt-discipline-art"><ListChecks size={15} /><span>Build invite screen</span><em>Today</em></div>
              <div className="pt-discipline-art"><BarChart3 size={15} /><span>Release evidence</span><em>68%</em></div>
            </div>
          </div>
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="04" label="The rituals"
            title={<>Meetings that end<br />with a record.</>}
            lede="A ritual earns its place when it produces a decision, a commitment or a change. The workspace holds the input and the output."
          />
          <div className="pt-rituals">
            {[
              ['Monday · 30 min', 'Weekly review', ['Momentum', 'Workload', 'Deadlines'], 'Three decisions, one owner each.'],
              ['Wednesday · 45 min', 'Sprint planning', ['Priorities', 'Capacity', 'Dependencies'], 'A committed set of tasks with dates.'],
              ['Friday · 30 min', 'Retro', ['Activity trail', 'Completion', 'One surprise'], 'One change for next week, written down.'],
            ].map(([time, title, inputs, output], index) => (
              <div className="pt-ritual" key={title as string}>
                <div className="pt-ritual-top"><span>{String(index + 1).padStart(2, '0')}</span><span>{time as string}</span></div>
                <h3>{title as string}</h3>
                <div className="pt-ritual-inputs">{(inputs as string[]).map((input) => <span key={input}>{input}</span>)}</div>
                <div className="pt-ritual-output"><span className="md-kicker">Output</span><p>{output as string}</p></div>
              </div>
            ))}
          </div>
          <Link to="/login" className="md-quiet-link pt-ritual-link">Run the weekly review in the demo <ArrowUpRight size={13} /></Link>
        </div>
      </section>

      <QuoteBlock
        text="The interface should make the next decision feel closer, not make the software feel clever."
        attribution="Ayesha Rahman"
        detail="Demo product voice · Product teams"
      />

      <PageFaq
        items={[
          { q: 'Is this a replacement for a roadmap tool?', a: 'NEXORA is a working workspace demo, not a full roadmapping suite. It shows how outcomes, commitments and decision context can share one record.' },
          { q: 'Can design and engineering see different views?', a: 'They can work from the same project record at different altitudes: files and briefs for design, tasks and release state for engineering.' },
          { q: 'How does the weekly review work?', a: 'It starts from the activity trail and momentum view, then leaves decisions attached to the project. No separate meeting document is required.' },
          { q: 'Is the team data real?', a: 'No. Team members, projects and outcomes are fictional demo content. The interactions and state changes are real in the browser.' },
        ]}
      />

      <ModuleEnd
        kind="solution"
        related={solutionRelated(['customer-success', 'agencies'])}
        backTo="/solutions" backLabel="Solutions"
        ctaTitle="Give the team a shared memory."
        ctaText="Open the workspace and follow one idea from a research note to a release record without changing tools."
      />
    </ModulePage>
  )
}

/* ------------------------------------------------------------------ */
/* Customer success                                                    */
/* ------------------------------------------------------------------ */

const handoffs = [
  { key: 'Sales → Success', short: 'Sales to Success', transfers: 'The promise, the people and the commercial shape', artifact: 'Handoff note', failure: 'A relationship with no brief.' },
  { key: 'Success → Delivery', short: 'Success to Delivery', transfers: 'The open loops, the health state and the next date', artifact: 'Linked project', failure: 'A promise with no project.' },
  { key: 'Delivery → Renewal', short: 'Delivery to Renewal', transfers: 'The evidence, the decisions and the outcome', artifact: 'QBR brief', failure: 'A renewal built on memory.' },
]

function HandoffChain() {
  const [active, setActive] = useState(1)
  const step = handoffs[active]
  return (
    <div className="cs-chain">
      <div className="cs-chain-stages" role="group" aria-label="Choose a handoff in the customer lifecycle">
        {handoffs.map((item, index) => (
          <button type="button" key={item.key} aria-pressed={active === index} onClick={() => setActive(index)}>
            <span className="cs-chain-dot" /><span className="cs-chain-label">{item.short}</span>
          </button>
        ))}
      </div>
      <div className="cs-chain-panel" aria-live="polite">
        <div>
          <span className="md-kicker">What must transfer</span>
          <h3>{step.transfers}</h3>
        </div>
        <div className="cs-chain-artifact"><span className="md-kicker">The artifact</span><strong>{step.artifact}</strong><span className="md-chip success">Required</span></div>
        <div className="cs-chain-failure"><span className="md-kicker">If it does not</span><p>{step.failure}</p></div>
      </div>
    </div>
  )
}

const successAccounts = [
  {
    name: 'Northstar Labs', health: 82, state: 'Active', note: 'Renewal is likely. The reporting fix is the only open promise.',
    signals: [['QBR notes shared', 'Healthy'], ['Reporting fix on track', 'Watch'], ['Renewal window', 'January']],
    next: 'QBR · Thursday 10:00', owner: 'Samira Okafor',
  },
  {
    name: 'Harbor & Pine', health: 54, state: 'At risk', note: 'No contact for 18 days while the identity review slipped.',
    signals: [['Last contact', '18 days'], ['Identity review', 'Slipped'], ['Champion', 'Changed role']],
    next: 'Recovery call · today 14:00', owner: 'Samira Okafor',
  },
  {
    name: 'Cloudline', health: 91, state: 'Active', note: 'Onboarding complete. Expansion conversation is the next useful step.',
    signals: [['Onboarding', 'Complete'], ['Workload', 'Healthy'], ['Expansion', 'Q1']],
    next: 'Expansion review · next week', owner: 'Ayesha Rahman',
  },
]

function AccountHealth() {
  const [active, setActive] = useState(0)
  const account = successAccounts[active]
  return (
    <div className="cs-accounts">
      <div className="cs-account-tabs" role="group" aria-label="Choose an account">
        {successAccounts.map((item, index) => (
          <button type="button" key={item.name} aria-pressed={active === index} onClick={() => setActive(index)}>
            <Avatar name={item.name} size="sm" />
            <span><strong>{item.name}</strong><small>{item.state}</small></span>
            <span className={`cs-tab-health ${item.health < 60 ? 'risk' : item.health < 80 ? 'watch' : ''}`}>{item.health}</span>
          </button>
        ))}
      </div>
      <div className="cs-account-panel" aria-live="polite">
        <div className="cs-health-ring" style={{ background: `conic-gradient(var(--md-accent) ${account.health}%, var(--surface-3) 0)` }}><span>{account.health}</span><small>health</small></div>
        <div className="cs-account-copy">
          <span className="md-chip success">{account.state}</span>
          <h3>{account.name}</h3>
          <p>{account.note}</p>
          <div className="cs-account-signals">{account.signals.map(([label, state]) => <div key={label}><span>{label}</span><span className={`md-chip ${state === 'Slipped' || state === 'Changed role' || state === '18 days' ? 'warning' : ''}`}>{state}</span></div>)}</div>
        </div>
        <div className="cs-account-next">
          <span className="md-kicker">The next conversation</span>
          <strong>{account.next}</strong>
          <div className="hstack gap-1"><Avatar name={account.owner} size="sm" /><span>{account.owner}</span></div>
          <Link to="/login" className="md-quiet-link">Open the account <ArrowUpRight size={12} /></Link>
        </div>
      </div>
    </div>
  )
}

export function CustomerSuccessPage() {
  return (
    <ModulePage accent="#52707a" className="md-page-success">
      <ModuleHero
        kind="solution" code="S-02" name="Customer success"
        title={<>The promise,<br /><span>followed through.</span></>}
        lede="Success teams live in the gap between a promise and an outcome. NEXORA keeps the account, the people, the open commitments and the next conversation in one place."
        note="Health is a story with evidence: a note, a project, an owner and a date."
        tags={['Account health', 'Linked delivery', 'Interaction notes', 'Capacity visibility']}
        visual={<ModuleVisual layout="relationship" />}
        caption="Success desk / Account health"
        variant="reverse"
        stats={[
          { value: '15', label: 'accounts in view' },
          { value: '04', label: 'health states' },
          { value: '08', label: 'owners' },
          { value: '12', label: 'recent interactions' },
        ]}
        primaryLabel="Open the success desk"
      />

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="01" label="The handoff"
            title={<>The promise changes hands.<br />It should not change shape.</>}
            lede="Sales, success, delivery and renewal are not separate products. They are four readers of the same promise, and each handoff needs an artifact."
          />
          <HandoffChain />
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="02" label="The account"
            title={<>Read the health.<br />Then read the story.</>}
            lede="A score is a shortcut, not an explanation. Choose an account and the evidence behind the number stays visible."
          />
          <AccountHealth />
        </div>
      </section>

      <section className="md-section">
        <div className="container">
          <div className="cs-capacity-grid">
            <div>
              <ChapterHead
                no="03" label="The capacity"
                title={<>Before the next promise,<br />read the room.</>}
                lede="A new commitment is a load decision. The team workload view makes capacity visible before the promise is made, not after the renewal is at risk."
              />
              <div className="cs-capacity">
                <div className="cs-capacity-head"><span>Team workload · Week 50</span><span>35 tasks</span></div>
                {[['Tariq Mahmood', 86], ['Ayesha Rahman', 78], ['Daniyal Khan', 64], ['Noor Haddad', 52], ['Samira Okafor', 47]].map(([name, value]) => (
                  <div className="cs-load-row" key={name as string}>
                    <span>{name as string}</span>
                    <span className="cs-load-bar"><i className={(value as number) > 80 ? 'high' : ''} style={{ width: `${value}%` }} /></span>
                    <em>{value}%</em>
                  </div>
                ))}
                <div className="cs-capacity-note"><ShieldCheck size={13} /><span>One person above 80%. That is a planning input, not a performance review.</span></div>
              </div>
            </div>
            <div className="cs-monday">
              <div className="cs-monday-head"><div><span className="md-kicker">Monday priorities</span><h3>The week, in order.</h3></div><span className="md-chip">4 actions</span></div>
              {[
                ['Log the Northstar check-in', '2 days since the last note', 'Ayesha', '10:00'],
                ['Unblock the reporting fix', 'At risk for 3 days', 'Daniyal', 'Today'],
                ['Prepare the Harbor call', 'Health dropped 18 points', 'Samira', '14:00'],
                ['Read the QBR brief', 'Renewal window opens', 'Samira', 'Thu'],
              ].map(([title, reason, owner, due], index) => (
                <div className="cs-monday-row" key={title}>
                  <span className="cs-monday-no">0{index + 1}</span>
                  <div><strong>{title}</strong><span>{reason}</span></div>
                  <Avatar name={owner} size="sm" />
                  <em>{due}</em>
                </div>
              ))}
              <div className="cs-monday-foot"><span>Every action has a reason.</span><span>Local demo data</span></div>
            </div>
          </div>
        </div>
      </section>

      <QuoteBlock
        text="Good success work removes the next surprise, not just the last ticket."
        attribution="Samira Okafor"
        detail="Demo success lead · Customer success"
      />

      <PageFaq
        items={[
          { q: 'How is account health calculated?', a: 'The demo health score is illustrative but traceable: it reflects the account state, recent interactions and linked project signals shown on the record.' },
          { q: 'Does this replace a support desk?', a: 'No. NEXORA is a customer-context workspace demo, not a ticketing system. It focuses on the relationship, the promise and the work that resolves it.' },
          { q: 'Can success and delivery share the same project?', a: 'Yes. A customer record links to the projects serving the relationship, so both teams read the same commitments and the same next date.' },
          { q: 'Are the accounts real?', a: 'No. Northstar Labs, Harbor & Pine, Cloudline and all associated people are fictional demo content.' },
        ]}
      />

      <ModuleEnd
        kind="solution"
        related={solutionRelated(['product-teams', 'operations'])}
        backTo="/solutions" backLabel="Solutions"
        ctaTitle="Follow the promise to the work."
        ctaText="Open the success desk, read an account and follow the linked project that keeps the relationship honest."
      />
    </ModulePage>
  )
}

/* ------------------------------------------------------------------ */
/* Agencies                                                            */
/* ------------------------------------------------------------------ */

const agencyClients = [
  { name: 'Northstar Labs', project: 'Signal Onboarding', health: 'Active', value: 'Rs 1.33cr', next: 'QBR Thu' },
  { name: 'Harbor & Pine', project: 'Atlas Rebrand', health: 'At risk', value: 'Rs 1.08cr', next: 'Review today' },
  { name: 'Looma Studio', project: 'Design System', health: 'Active', value: 'Rs 25lac', next: 'Sprint Mon' },
  { name: 'Cloudline', project: 'Onboarding', health: 'Lead', value: 'Rs 33lac', next: 'Scope call' },
  { name: 'Motive Works', project: 'Reporting UI', health: 'Active', value: 'Rs 58lac', next: 'Demo Fri' },
]

function ClientPortfolio() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Active', 'At risk', 'Lead']
  const visible = agencyClients.filter((client) => filter === 'All' || client.health === filter)
  return (
    <div className="ag-portfolio">
      <div className="ag-portfolio-head">
        <div><span className="md-kicker">Client portfolio · this month</span><h3>12 active relationships</h3></div>
        <div className="ag-filters" role="group" aria-label="Filter clients by health">
          {filters.map((item) => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
      </div>
      <div className="ag-table">
        <div className="ag-row ag-row-head"><span>Client</span><span>Project</span><span>Health</span><span>Value</span><span>Next date</span></div>
        {visible.map((client) => (
          <div className="ag-row" key={client.name}>
            <span className="ag-client"><Avatar name={client.name} size="sm" /><strong>{client.name}</strong></span>
            <span>{client.project}</span>
            <span><span className={`md-chip ${client.health === 'At risk' ? 'warning' : client.health === 'Lead' ? '' : 'success'}`}>{client.health}</span></span>
            <span className="ag-value">{client.value}</span>
            <span className="ag-next">{client.next}<ArrowUpRight size={11} /></span>
          </div>
        ))}
      </div>
      <div className="ag-portfolio-foot"><span>Showing {visible.length} of 5 demo clients</span><span>Value is fictional demo data</span></div>
    </div>
  )
}

export function AgenciesPage() {
  return (
    <ModulePage accent="#9a6a3c" className="md-page-agency">
      <ModuleHero
        kind="solution" code="S-03" name="Agencies"
        title={<>The desk behind<br /><span>the craft.</span></>}
        lede="Agency work asks you to be deep in the craft and clear with the client at the same time. The workspace has to hold the relationship, the delivery and the margin without becoming a second job."
        note="Client context, creative files and delivery pressure on the same desk."
        tags={['Client records', 'Creative files', 'Workload visibility', 'Exportable reports']}
        visual={<ModuleVisual layout="desk" />}
        caption="Agency desk / Client portfolio"
        variant="stage"
        stats={[
          { value: '15', label: 'client records' },
          { value: '08', label: 'live projects' },
          { value: '12', label: 'working assets' },
          { value: '01', label: 'source of truth' },
        ]}
        primaryLabel="Open the agency desk"
      />

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="01" label="The portfolio"
            title={<>The whole desk,<br />one honest read.</>}
            lede="Every client, every live project, every health signal and the next date that matters. Filter the portfolio without losing the story."
          />
          <ClientPortfolio />
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="02" label="The three rooms"
            title={<>The work, the craft<br />and the story.</>}
            lede="An agency runs three conversations at once. Each one needs its own surface, and all three should read from the same project record."
          />
          <div className="ag-rooms">
            <div className="ag-room">
              <div className="ag-room-top"><LayoutDashboard size={17} /><span>01</span></div>
              <h3>The work</h3>
              <p>Projects show scope, owner, progress and the next milestone. The delivery conversation starts from the record.</p>
              <div className="ag-room-ui">
                <div className="ag-room-ui-head"><span>Atlas Rebrand</span><span className="md-chip success">On track</span></div>
                <div className="ag-room-progress"><span style={{ width: '68%' }} /></div>
                <div className="ag-room-row"><span>Concepts</span><strong>68%</strong></div>
                <div className="ag-room-row"><span>Review</span><strong>Thu</strong></div>
              </div>
            </div>
            <div className="ag-room">
              <div className="ag-room-top"><FolderOpen size={17} /><span>02</span></div>
              <h3>The craft</h3>
              <p>Design files, brand material and research live beside the brief. Assets have a project and an owner.</p>
              <div className="ag-room-files">
                {[['FIG', 'identity-v3'], ['PDF', 'brand-principles'], ['WEBP', 'atlas-hero']].map(([type, name]) => (
                  <div className="ag-room-file" key={name}><span>{type}</span><strong>{name}</strong><em>Atlas</em></div>
                ))}
              </div>
            </div>
            <div className="ag-room">
              <div className="ag-room-top"><BarChart3 size={17} /><span>03</span></div>
              <h3>The story</h3>
              <p>Reports turn the month into a shareable artifact: momentum, workload and the decisions behind them.</p>
              <div className="ag-room-report">
                <div className="ag-room-row"><span>Tasks completed</span><strong>09 / 21</strong></div>
                <div className="ag-room-row"><span>Billable load</span><strong>72%</strong></div>
                <div className="ag-room-row"><span>Next review</span><strong>Thu</strong></div>
                <span className="ag-room-export">Export monthly report <ArrowUpRight size={11} /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="md-section">
        <div className="container">
          <div className="ag-margin-grid">
            <ChapterHead
              no="03" label="The margin"
              title={<>Margin is a design<br />decision.</>}
              lede="Scope creep, unclear handoffs and invisible workload all show up in the same place eventually. The workspace can make them visible earlier."
            />
            <div className="ag-margin">
              {[
                ['Scope', 78, 'Projects inside the agreed brief', 'A written brief is a commercial instrument.'],
                ['Utilisation', 72, 'Billable time this month', 'Capacity is planned before the promise, not after.'],
                ['Handoff', 86, 'Assets with an owner and a project', 'The file that cannot be found is a margin problem.'],
              ].map(([label, value, note, detail]) => (
                <div className="ag-lever" key={label as string}>
                  <div className="ag-lever-head"><span>{label as string}</span><strong>{value}%</strong></div>
                  <div className="ag-lever-bar"><span style={{ width: `${value}%` }} /></div>
                  <p>{note as string}</p>
                  <small>{detail as string}</small>
                </div>
              ))}
              <span className="ag-margin-note">Illustrative demo figures · derived from fictional records</span>
            </div>
          </div>

          <div className="ag-handoff">
            <div className="ag-handoff-copy">
              <span className="md-chapter-label">The client handoff</span>
              <h2>Make the handoff<br />feel like the work.</h2>
              <p>The client remembers how the month was explained. A short, evidence-led handoff beats a long deck that arrived late.</p>
              <Link to="/login" className="md-quiet-link">Open the client desk <ArrowUpRight size={13} /></Link>
            </div>
            {[
              ['01', 'Recap', 'What changed, in the client’s language.', 'Monthly note'],
              ['02', 'Review', 'The one decision the next month needs.', 'Review agenda'],
              ['03', 'Approve', 'What happens next, who owns it and when.', 'Shared next date'],
            ].map(([no, title, text, artifact]) => (
              <div className="ag-handoff-step" key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p><strong>{artifact}</strong></div>
            ))}
          </div>
        </div>
      </section>

      <QuoteBlock
        text="The client remembers how the handoff felt, not how many tools you used."
        attribution="Iris Tan"
        detail="Demo studio director · Agencies"
      />

      <PageFaq
        items={[
          { q: 'Can I see all clients and projects in one view?', a: 'Yes. The agency portfolio combines client health, the live project, commercial value and the next date in one filterable table.' },
          { q: 'Are files organized by client?', a: 'Files can be grouped by project and category, and the same asset can be surfaced beside the brief or in a task attachment.' },
          { q: 'Does this handle invoices?', a: 'No. It shows the commercial context and reporting surface. Invoicing and payments are outside this frontend demo.' },
          { q: 'Are the agency metrics real?', a: 'No. Scope, utilisation and handoff figures are illustrative values built from fictional demo data.' },
        ]}
      />

      <ModuleEnd
        kind="solution"
        related={solutionRelated(['product-teams', 'operations'])}
        backTo="/solutions" backLabel="Solutions"
        ctaTitle="Put the whole desk in view."
        ctaText="Open the agency desk and read the client, the work and the month as one story."
      />
    </ModulePage>
  )
}

/* ------------------------------------------------------------------ */
/* Operations                                                          */
/* ------------------------------------------------------------------ */

const runbookSteps = [
  { title: 'Confirm the handover note', text: 'The promise, the owner and the next date are written down.' },
  { title: 'Check the linked project', text: 'The work exists and the owner can continue from the record.' },
  { title: 'Verify the checklist', text: 'Done is defined before the next step begins.' },
  { title: 'Schedule the review', text: 'The repeatable work has a date, not just an intention.' },
  { title: 'Archive the decision', text: 'The trail survives the person who started it.' },
]

function Runbook() {
  const [done, setDone] = useState<number[]>([0, 1, 3])
  const progress = Math.round((done.length / runbookSteps.length) * 100)
  const toggle = (index: number) => setDone((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
  return (
    <div className="op-runbook">
      <div className="op-runbook-head">
        <div><span className="md-kicker">Runbook / Client handover</span><h3>The repeatable path through a new promise.</h3></div>
        <span className="md-chip">{done.length} of {runbookSteps.length} complete</span>
      </div>
      <div className="op-progress"><span><i style={{ width: `${progress}%` }} /></span><em>{progress}%</em></div>
      <div className="op-run-list">
        {runbookSteps.map((step, index) => (
          <label className={`op-run-step ${done.includes(index) ? 'done' : ''}`} key={step.title}>
            <input type="checkbox" checked={done.includes(index)} onChange={() => toggle(index)} />
            <span className="op-run-check">{done.includes(index) && <Check size={12} />}</span>
            <span className="op-run-no">0{index + 1}</span>
            <span className="op-run-copy"><strong>{step.title}</strong><span>{step.text}</span></span>
            <span className="op-run-type">{index === 0 ? 'Note' : index === 4 ? 'Trail' : 'Check'}</span>
          </label>
        ))}
      </div>
      <div className="op-runbook-foot"><span>The checklist is the product.</span><span>State persists in this browser</span></div>
    </div>
  )
}

export function OperationsPage() {
  return (
    <ModulePage accent="#7f9a87" className="md-page-operations">
      <ModuleHero
        kind="solution" code="S-04" name="Operations"
        title={<>Structure that outlasts<br /><span>the sprint.</span></>}
        lede="Operations is where the same questions return with different details. The work needs structure that survives the person who started it, plus a second lens for the health of the platform itself."
        note="Repeatable work, a visible trail and a separate admin view that tells the truth about what it is."
        tags={['Repeatable projects', 'Checklist discipline', 'Role-based views', 'Admin oversight']}
        visual={<ModuleVisual layout="operations" />}
        caption="Admin / Platform operations"
        variant="band"
        tone="dark"
        stats={[
          { value: '08', label: 'projects in view' },
          { value: '05', label: 'repeatable workflows' },
          { value: '08', label: 'team members' },
          { value: '01', label: 'admin view' },
        ]}
        primaryLabel="Open the operations desk"
      />

      <section className="md-section">
        <div className="container">
          <div className="op-runbook-grid">
            <div>
              <ChapterHead
                no="01" label="The runbook"
                title={<>Make the repeatable<br />impossible to lose.</>}
                lede="A checklist is not bureaucracy when it holds the parts everyone forgets. The runbook turns tribal knowledge into a working surface."
              />
              <CheckList items={['Templates with a clear owner', 'A checklist that defines done', 'A review date for every commitment', 'An activity trail that survives handoffs']} />
              <Link to="/login" className="md-quiet-link">Run the checklist in the demo <ArrowUpRight size={13} /></Link>
              <div className="op-runbook-note">
                <div className="op-runbook-note-head"><ShieldCheck size={15} /><span>The handover standard</span></div>
                <p>No handover is complete without four things: a written promise, a linked project, a definition of done and a next date.</p>
                <div className="op-runbook-note-foot"><span><i /> Local demo</span><span>5 checks · 1 owner</span></div>
              </div>
            </div>
            <Runbook />
          </div>
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="02" label="The rhythm"
            title={<>Three cadences,<br />one operating system.</>}
            lede="Operations is not one long urgent list. It is a weekly rhythm, a monthly review and a quarterly read of the platform."
          />
          <div className="op-rhythm">
            {[
              ['Weekly', 'Keep the work moving', ['Activity trail', 'Workload', 'Open decisions'], 'A short list of what needs a hand.'],
              ['Monthly', 'Read the evidence', ['Project progress', 'Invoices', 'Capacity'], 'A plan for the next month’s load.'],
              ['Quarterly', 'Review the institution', ['Admin metrics', 'Plan mix', 'Access model'], 'One structural change, written down.'],
            ].map(([label, title, inputs, output], index) => (
              <div className="op-rhythm-col" key={label as string}>
                <div className="op-rhythm-top"><span>0{index + 1}</span><span>{label as string}</span></div>
                <h3>{title as string}</h3>
                <div className="op-rhythm-inputs">{(inputs as string[]).map((input) => <span key={input}>{input}</span>)}</div>
                <div className="op-rhythm-output"><span className="md-kicker">Output</span><p>{output as string}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="03" label="The two lenses"
            title={<>The member workspace.<br />The admin view.</>}
            lede="They are deliberately different interfaces. One manages the work; the other manages the platform. The separation is part of the design."
          />
          <div className="op-lenses">
            <div className="op-lens">
              <div className="op-lens-head"><span className="md-chip">Member workspace</span><span>01</span></div>
              <h3>The work, at eye level.</h3>
              <div className="op-lens-nav">
                {['Dashboard', 'Projects', 'Tasks', 'Customers', 'Files', 'Analytics'].map((item, index) => <span className={index === 1 ? 'active' : ''} key={item}>{item}</span>)}
              </div>
              <p>Projects, tasks, customer context and files. The interface a team uses every day.</p>
            </div>
            <div className="op-lens">
              <div className="op-lens-head"><span className="md-chip warning">Admin environment</span><span>02</span></div>
              <h3>The platform, one altitude up.</h3>
              <div className="op-lens-admin"><ShieldCheck size={14} /><span>Simulated role access</span><span className="md-chip">Not production auth</span></div>
              <div className="op-admin-stats">
                <div><span>Workspaces</span><strong>06</strong></div>
                <div><span>Users</span><strong>24</strong></div>
                <div><span>Subscriptions</span><strong>04</strong></div>
              </div>
              <p>Users, workspaces, subscriptions, transactions and content, with an explicit demo boundary.</p>
            </div>
          </div>

          <div className="op-health">
            <div className="op-health-head"><div><span className="md-chapter-label">Platform health</span><h2>The numbers behind<br />the operation.</h2></div><span className="md-chip">Illustrative demo data</span></div>
            <div className="op-health-grid">
              {[
                ['Demo MRR', 'Rs 18.7lac', '+12.4%'], ['Active subscriptions', '04', 'of 6 workspaces'],
                ['Open transactions', '02', '1 pending · 1 refunded'], ['Content records', '12', '8 published'],
              ].map(([label, value, note]) => (
                <div className="op-health-card" key={label}><span className="md-kicker">{label}</span><strong>{value}</strong><span>{note}</span></div>
              ))}
            </div>
            <div className="op-health-bars">
              {[['Enterprise', 78], ['Professional', 54], ['Starter', 31]].map(([label, value]) => (
                <div className="op-health-bar" key={label as string}><span>{label as string}</span><span><i style={{ width: `${value}%` }} /></span><em>{value}%</em></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuoteBlock
        text="A system is mature when it still works after the person who built it moves on."
        attribution="Daniyal Khan"
        detail="Demo engineering lead · Operations"
      />

      <PageFaq
        items={[
          { q: 'Is the admin area secure authorization?', a: 'No. Admin access is a simulated frontend role experience. It demonstrates navigation and state, not production security.' },
          { q: 'Can I use the runbook as a template?', a: 'Yes. Checklist templates and repeatable project structures are part of the demo workspace and can be copied when you adapt the template.' },
          { q: 'What does the admin view include?', a: 'Users, workspaces, projects, subscriptions, transactions, reports, content and activity, each with local CRUD-style interactions.' },
          { q: 'Are the platform metrics real?', a: 'No. MRR, subscriptions and transaction figures are fictional demo values generated for the illustrative admin experience.' },
        ]}
      />

      <ModuleEnd
        kind="solution"
        related={solutionRelated(['agencies', 'product-teams'])}
        backTo="/solutions" backLabel="Solutions"
        ctaTitle="Build an operation that outlasts the week."
        ctaText="Open the runbook, complete a checklist and read the platform from the second lens."
      />
    </ModulePage>
  )
}
