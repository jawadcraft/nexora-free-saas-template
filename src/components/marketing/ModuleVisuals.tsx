import {
  ArrowUpRight, BarChart3, Check, CircleDot, Clock3, Folder,
  Search, ShieldCheck, Sparkles,
} from 'lucide-react'
import type { ModuleLayout } from '../../config/modulePages'
import { Avatar } from '../ui/Avatar'

function Topbar({ label }: { label: string }) {
  return <div className="mv-topbar"><span className="mv-dots"><i /><i /><i /></span><span>{label}</span><span className="mv-live"><i /> live</span></div>
}

function CommandVisual() {
  return (
    <div className="mv-window">
      <Topbar label="Projects / Atlas Rebrand" />
      <div className="mv-split">
        <aside className="mv-side">
          {[['Overview', true], ['Tasks', false], ['Team', false], ['Files', false], ['Activity', false]].map(([label, active]) => <span className={active ? 'active' : ''} key={label as string}>{label as string}</span>)}
          <div className="mv-side-label">Milestones</div>
          {['Research synthesis', 'Identity concepts', 'Docs release'].map((item, index) => <span key={item} className="mv-side-small"><i style={{ background: index === 0 ? 'var(--success)' : index === 1 ? 'var(--accent)' : 'var(--border-strong)' }} />{item}</span>)}
        </aside>
        <div className="mv-main">
          <div className="mv-title-row"><div><span className="mv-kicker">Project / 01</span><strong>Atlas Rebrand</strong></div><span className="mv-chip success">Active</span></div>
          <div className="mv-progress-block"><div className="hstack between"><span>Project progress</span><b>68%</b></div><div className="progress"><span style={{ width: '68%' }} /></div></div>
          <div className="mv-mini-stats">{[['Open', '12'], ['Done', '9'], ['Team', '05']].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
          <div className="mv-task-rows">{['Synthesize stakeholder interviews', 'Explore wordmark directions', 'Write voice and tone guide'].map((task, index) => <div key={task}><span className={`task-check ${index === 0 ? 'done' : ''}`}>{index === 0 ? <Check /> : null}</span><span>{task}</span><span className="mv-due">{index === 0 ? 'Done' : index === 1 ? 'Today' : 'Fri'}</span></div>)}</div>
        </div>
      </div>
    </div>
  )
}

function BoardVisual() {
  return (
    <div className="mv-window">
      <Topbar label="Tasks / Delivery board" />
      <div className="mv-board">
        {[['Todo', 2, 'var(--warning)'], ['In progress', 2, 'var(--accent)'], ['Review', 1, 'var(--info)']].map(([status, count, color], col) => (
          <div className="mv-board-col" key={status as string}>
            <div className="mv-board-head"><span className="dot" style={{ background: color as string }} /><strong>{status as string}</strong><span>{count as number}</span></div>
            {Array.from({ length: count as number }).map((_, index) => <div className="mv-kanban-card" key={index}><span className="mv-kicker">{col === 0 ? 'Product' : col === 1 ? 'Design' : 'Frontend'}</span><strong>{col === 0 ? (index ? 'Instrument onboarding events' : 'Run usability sessions') : col === 1 ? (index ? 'Polish approval sheet' : 'Build invite screen') : 'Audit contrast tokens'}</strong><div><span className="mv-chip">{col === 0 ? 'High' : col === 1 ? 'Medium' : 'Review'}</span><Avatar name={index ? 'Noor Haddad' : 'Tariq Mahmood'} size="sm" /></div></div>)}
          </div>
        ))}
      </div>
    </div>
  )
}

function LedgerVisual() {
  return (
    <div className="mv-window">
      <Topbar label="Customers / Northstar Labs" />
      <div className="mv-pad">
        <div className="mv-account-head"><Avatar name="Northstar Labs" size="lg" /><div><strong>Northstar Labs</strong><span>Marin Vale · Enterprise · Karachi</span></div><span className="mv-chip success">Active</span></div>
        <div className="mv-account-meta"><div><span>Estimated value</span><strong>Rs 1.33cr</strong></div><div><span>Owner</span><strong>Ayesha Rahman</strong></div><div><span>Last contact</span><strong>2 days ago</strong></div></div>
        <div className="mv-ledger-grid">
          <div className="mv-note"><span className="mv-kicker">Latest note</span><p>Renewal conversation moved to January. The reporting delay is the open promise; product itself is healthy.</p><div className="hstack gap-1"><span className="mv-chip">Renewal</span><span className="mv-chip">Reporting</span></div></div>
          <div className="mv-timeline"><span className="mv-kicker">Interaction trail</span>{[['Check-in logged', '2d'], ['Project linked', '5d'], ['Contract note', '12d']].map(([label, time]) => <div key={label}><i /><span>{label}</span><em>{time}</em></div>)}</div>
        </div>
      </div>
    </div>
  )
}

function EvidenceVisual() {
  return (
    <div className="mv-window">
      <Topbar label="Analytics / Delivery evidence" />
      <div className="mv-pad">
        <div className="mv-analytics-head"><div><span className="mv-kicker">Completion rate</span><strong>20%</strong><span className="mv-up">+8.2% vs last period</span></div><span className="mv-chip">Last 30 days</span></div>
        <div className="mv-chart-grid">
          <div className="mv-chart"><div className="hstack between"><span>Weekly output</span><BarChart3 size={11} /></div><div className="mv-bars">{[34, 52, 41, 67, 58, 82, 71, 90, 76, 94].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div></div>
          <div className="mv-chart"><div className="hstack between"><span>Task mix</span><CircleDot size={11} /></div><div className="mv-donut"><span>35</span></div><div className="mv-legend"><i style={{ background: 'var(--accent)' }} />Active <i style={{ background: 'var(--success)' }} />Done</div></div>
        </div>
        <div className="mv-table-mini">{[['Atlas Rebrand', '68%', 'On track'], ['Signal Onboarding', '54%', 'Watch'], ['Orbital Design System', '63%', 'On track']].map(([name, pct, state]) => <div key={name}><span>{name}</span><span className="progress"><span style={{ width: pct }} /></span><em>{pct}</em><span className={`mv-chip ${state === 'Watch' ? 'warning' : 'success'}`}>{state}</span></div>)}</div>
      </div>
    </div>
  )
}

function ConsoleVisual() {
  return (
    <div className="mv-window">
      <Topbar label="Settings / Team & roles" />
      <div className="mv-split">
        <aside className="mv-side">
          <div className="mv-side-label">Workspace</div>
          {['Profile', 'Account', 'Workspace', 'Team & roles', 'Appearance', 'Security', 'Billing'].map((item, index) => <span className={index === 3 ? 'active' : ''} key={item}>{item}</span>)}
        </aside>
        <div className="mv-main">
          <div className="mv-title-row"><div><span className="mv-kicker">Access model</span><strong>Roles & permissions</strong></div><span className="mv-chip">Simulated</span></div>
          <div className="mv-role-matrix">
            <div className="mv-matrix-head"><span>Role</span><span>Projects</span><span>Team</span><span>Billing</span></div>
            {[['Owner', true, true, true], ['Admin', true, true, true], ['Manager', true, true, false], ['Member', true, false, false], ['Viewer', false, false, false]].map(([role, projects, team, billing]) => <div className="mv-matrix-row" key={role as string}><span>{role as string}</span>{[projects, team, billing].map((allowed, index) => <span key={index} className={`mv-toggle ${allowed ? 'on' : ''}`}><i /></span>)}</div>)}
          </div>
          <div className="mv-audit"><ShieldCheck size={12} /><span><strong>Frontend role demo</strong> Not production authorization.</span></div>
        </div>
      </div>
    </div>
  )
}

function ArchiveVisual() {
  return (
    <div className="mv-window">
      <Topbar label="Files / Project assets" />
      <div className="mv-split">
        <aside className="mv-side">
          <div className="hstack gap-1 mv-side-search"><Search size={9} /> Search files</div>
          {['All files', 'Atlas Rebrand', 'Signal Onboarding', 'Design System', 'Brand', 'Research'].map((item, index) => <span className={index === 1 ? 'active' : ''} key={item}><Folder size={9} />{item}</span>)}
        </aside>
        <div className="mv-main">
          <div className="mv-title-row"><div><span className="mv-kicker">Atlas Rebrand</span><strong>Project files</strong></div><span className="mv-chip">8 assets</span></div>
          <div className="mv-file-grid">{['brand-principles.pdf', 'identity-v3.fig', 'voice-tone.md', 'atlas-hero.webp', 'research.zip', 'tokens.json'].map((file, index) => <div className="mv-file" key={file}><span className="mv-file-icon" style={{ color: index % 2 ? 'var(--accent)' : 'var(--warning)' }}>{index % 2 ? 'FIG' : 'PDF'}</span><strong>{file}</strong><span>{index % 2 ? 'Design' : 'Document'} · {(index + 1) * 0.4} MB</span></div>)}</div>
          <div className="mv-storage"><div className="hstack between"><span>Storage</span><span>8.4 MB of 25 MB</span></div><div className="mv-storage-bar"><i style={{ width: '28%', background: 'var(--accent)' }} /><i style={{ width: '9%', background: 'var(--warning)' }} /><i style={{ width: '5%', background: 'var(--teal)' }} /></div></div>
        </div>
      </div>
    </div>
  )
}

function StudioVisual() {
  return (
    <div className="mv-studio">
      <div className="mv-studio-head"><span className="mv-kicker">Sprint wall / Q1</span><span className="mv-chip">Product team</span></div>
      <div className="mv-studio-cols">
        {[['Now', 'var(--accent)', ['Onboarding flow', 'Identity review']], ['Next', 'var(--warning)', ['Mobile beta', 'Token audit']], ['Later', 'var(--faint)', ['CRM rollout', 'Content engine']]].map(([title, color, items]) => <div className="mv-studio-col" key={title as string}><div className="mv-studio-col-head"><span className="dot" style={{ background: color as string }} /><strong>{title as string}</strong></div>{(items as string[]).map((item, index) => <div className="mv-sticky" key={item} style={{ transform: `rotate(${index ? 1.4 : -1.1}deg)` }}><span>{item}</span><Avatar name={index ? 'Noor Haddad' : 'Ayesha Rahman'} size="sm" /></div>)}</div>)}
      </div>
      <div className="mv-studio-quote"><Sparkles size={13} /><span>“The roadmap is a promise with a date attached.”</span></div>
    </div>
  )
}

function DeskVisual() {
  return (
    <div className="mv-window">
      <Topbar label="Agency desk / Client portfolio" />
      <div className="mv-pad">
        <div className="mv-agency-head"><div><span className="mv-kicker">This month</span><strong>12 active relationships</strong></div><span className="mv-chip success">+2 new</span></div>
        <div className="mv-client-table">
          <div className="mv-client-row mv-client-head"><span>Client</span><span>Project</span><span>Health</span><span>Value</span></div>
          {[['Northstar Labs', 'Signal Onboarding', 'Active', 'Rs 1.33cr'], ['Harbor & Pine', 'Atlas Rebrand', 'At risk', 'Rs 1.08cr'], ['Looma', 'Design System', 'Active', 'Rs 25lac'], ['Cloudline', 'Onboarding', 'Lead', 'Rs 33lac']].map(([client, project, health, value]) => <div className="mv-client-row" key={client}><span className="hstack gap-1"><Avatar name={client} size="sm" />{client}</span><span>{project}</span><span className={`mv-chip ${health === 'At risk' ? 'danger' : health === 'Lead' ? 'warning' : 'success'}`}>{health}</span><span>{value}</span></div>)}
        </div>
        <div className="mv-desk-foot"><div><span className="mv-kicker">Next handoff</span><strong>Atlas concept review</strong></div><div className="hstack gap-1"><Avatar name="Mira Solberg" size="sm" /><Avatar name="Noor Haddad" size="sm" /><span className="mv-chip">Today 3pm</span></div></div>
      </div>
    </div>
  )
}

function RelationshipVisual() {
  return (
    <div className="mv-window">
      <Topbar label="Success desk / Account health" />
      <div className="mv-pad">
        <div className="mv-health-top"><div className="mv-health-ring"><span>82</span><small>health</small></div><div><span className="mv-kicker">Northstar Labs</span><strong>Renewal is likely. Reporting is the open promise.</strong><div className="hstack gap-1"><span className="mv-chip success">Active</span><span className="mv-chip">Enterprise</span><span className="mv-chip warning">1 open risk</span></div></div></div>
        <div className="mv-health-grid">
          <div className="mv-health-card"><span className="mv-kicker">Next check-in</span><strong>Tomorrow · 10:00</strong><span>Owner: Ayesha Rahman</span><button className="mv-action">Log interaction <ArrowUpRight size={10} /></button></div>
          <div className="mv-health-feed"><span className="mv-kicker">Relationship trail</span>{[['QBR notes shared', '2d'], ['Project linked: Reporting', '5d'], ['Champion changed role', '9d']].map(([label, time]) => <div key={label}><i /><span>{label}</span><em>{time}</em></div>)}</div>
        </div>
      </div>
    </div>
  )
}

function OperationsVisual() {
  return (
    <div className="mv-window">
      <Topbar label="Admin / Platform operations" />
      <div className="mv-pad">
        <div className="mv-admin-strip"><span><ShieldCheck size={11} /> Admin environment</span><span className="mv-chip warning">Simulated</span><span className="mv-chip">6 workspaces</span></div>
        <div className="mv-ops-grid">
          <div className="mv-ops-stat"><span className="mv-kicker">Demo MRR</span><strong>Rs 18.7lac</strong><span className="mv-up">+12.4%</span></div>
          <div className="mv-ops-stat"><span className="mv-kicker">Active subscriptions</span><strong>04</strong><span>of 6 workspaces</span></div>
          <div className="mv-ops-stat"><span className="mv-kicker">Open transactions</span><strong>02</strong><span>1 pending · 1 refunded</span></div>
        </div>
        <div className="mv-ops-chart"><div className="hstack between"><span>Plan distribution</span><span className="mv-chip">Demo data</span></div>{[['Enterprise', 78, 'var(--accent)'], ['Professional', 54, 'var(--teal)'], ['Starter', 31, 'var(--warning)']].map(([label, width, color]) => <div className="mv-ops-bar" key={label as string}><span>{label as string}</span><span><i style={{ width: `${width}%`, background: color as string }} /></span><em>{width as number}</em></div>)}</div>
        <div className="mv-activity-line"><Clock3 size={10} /> Latest platform event · Workspace plan updated · 2 minutes ago</div>
      </div>
    </div>
  )
}

export function ModuleVisual({ layout }: { layout: ModuleLayout }) {
  switch (layout) {
    case 'command': return <CommandVisual />
    case 'board': return <BoardVisual />
    case 'ledger': return <LedgerVisual />
    case 'evidence': return <EvidenceVisual />
    case 'console': return <ConsoleVisual />
    case 'archive': return <ArchiveVisual />
    case 'studio': return <StudioVisual />
    case 'desk': return <DeskVisual />
    case 'relationship': return <RelationshipVisual />
    case 'operations': return <OperationsVisual />
  }
}
