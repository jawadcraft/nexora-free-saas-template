import { Activity, CalendarDays, CheckCircle2, FolderOpen, LayoutDashboard, ListChecks, Users, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { useAppStore } from '../../stores/useAppStore'
import { Avatar } from '../ui/Avatar'
import { Progress } from '../ui/Badge'

const velocity = [
  { day: 'Mon', value: 8 }, { day: 'Tue', value: 13 }, { day: 'Wed', value: 11 },
  { day: 'Thu', value: 18 }, { day: 'Fri', value: 16 }, { day: 'Sat', value: 7 }, { day: 'Sun', value: 5 },
]

const tooltipStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 9, color: 'var(--ink)' }

export function HeroProduct() {
  const { projects, tasks, teamMembers } = useAppStore()
  const done = tasks.filter((task) => task.status === 'Done').length
  return (
    <div className="hero-visual" aria-label="Illustrative NEXORA product preview">
      <div className="hero-orbit" aria-hidden="true" />
      <div className="hero-product">
        <div className="hero-product-head">
          <span className="dots"><i /><i /><i /></span>
          <span className="crumb">Workspace / Overview</span>
          <span className="live"><i /> live demo</span>
        </div>
        <div className="hero-product-body">
          <div className="hero-product-title">
            <strong>Good morning, Ayesha.</strong>
            <span>13 DEC 2026</span>
          </div>
          <div className="hero-mini-stats">
            <div className="hero-mini-stat"><span>Active projects</span><strong>{projects.filter((p) => p.status === 'Active').length}</strong><em>+2 this month</em></div>
            <div className="hero-mini-stat"><span>Tasks complete</span><strong>{done}</strong><em>{Math.round((done / tasks.length) * 100)}% completion</em></div>
            <div className="hero-mini-stat"><span>Team online</span><strong>{teamMembers.filter((m) => m.status === 'online').length}</strong><em>of {teamMembers.length} members</em></div>
          </div>
          <div className="hero-chart">
            <div className="hero-chart-head"><span>Weekly throughput</span><b>+18.4%</b></div>
            <ResponsiveContainer width="100%" height={66}>
              <AreaChart data={velocity} margin={{ top: 5, right: 0, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={1.6} fill="url(#heroFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="hero-project-list">
            {projects.slice(0, 3).map((project) => (
              <div className="hero-project-row" key={project.id}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: project.color }} />
                <strong>{project.name}</strong>
                <span className="bar"><i style={{ width: `${project.progress}%` }} /></span>
                <span>{project.progress}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-float f1"><CheckCircle2 /><span><strong>Task completed</strong>Orbital token audit</span></div>
      <div className="hero-float f2"><Users /><span><strong>3 teammates online</strong>Design & engineering</span></div>
    </div>
  )
}

export function ProductPreview() {
  const [tab, setTab] = useState<'workspace' | 'analytics' | 'team'>('workspace')
  const { projects, tasks, teamMembers } = useAppStore()
  const chartData = projects.slice(0, 5).map((project) => ({ name: project.name.split(' ')[0], progress: project.progress }))
  const previewNav: { label: string; icon: LucideIcon }[] = [
    { label: 'Overview', icon: LayoutDashboard }, { label: 'Projects', icon: FolderOpen }, { label: 'Tasks', icon: ListChecks }, { label: 'Calendar', icon: CalendarDays }, { label: 'Team', icon: Users },
  ]
  return (
    <div className="product-preview">
      <div className="product-preview-bar">
        <span className="mono" style={{ color: 'var(--faint)' }}>Interactive preview</span>
        <div className="segmented" role="tablist" aria-label="Product preview views">
          <button className={tab === 'workspace' ? 'active' : ''} onClick={() => setTab('workspace')} role="tab" aria-selected={tab === 'workspace'}><LayoutDashboard /> Workspace</button>
          <button className={tab === 'analytics' ? 'active' : ''} onClick={() => setTab('analytics')} role="tab" aria-selected={tab === 'analytics'}><Activity /> Analytics</button>
          <button className={tab === 'team' ? 'active' : ''} onClick={() => setTab('team')} role="tab" aria-selected={tab === 'team'}><Users /> Team</button>
        </div>
      </div>
      <div className="product-preview-body">
        <div className="preview-side">
          <div className="side-section-label">Workspace</div>
          {previewNav.map(({ label, icon: Icon }) => (
            <button key={label} className={`side-link ${label === 'Overview' ? 'active' : ''}`} style={{ width: '100%', textAlign: 'left' }}>
              <Icon /> <span>{label}</span>
            </button>
          ))}
          <div className="side-section-label" style={{ marginTop: 14 }}>Signal Onboarding</div>
          {['Research', 'Prototype', 'Usability round'].map((label, index) => (
            <button key={label} className="side-link" style={{ width: '100%', textAlign: 'left' }}>
              <span className="dot" style={{ background: index === 0 ? 'var(--success)' : index === 1 ? 'var(--accent)' : 'var(--border-strong)' }} /> <span>{label}</span>
            </button>
          ))}
        </div>
        <div className="preview-main">
          {tab === 'workspace' && (
            <>
              <div className="preview-head"><h4>Workspace overview</h4><span>Updated just now</span></div>
              <div className="preview-cards">
                <div className="preview-card"><span>Projects</span><strong>{projects.length}</strong></div>
                <div className="preview-card"><span>Open tasks</span><strong>{tasks.filter((t) => t.status !== 'Done').length}</strong></div>
                <div className="preview-card"><span>Team</span><strong>{teamMembers.length}</strong></div>
              </div>
              <div className="preview-chart">
                <div className="preview-chart-head"><b>Project momentum</b><span>Progress / project</span></div>
                <ResponsiveContainer width="100%" height={112}>
                  <BarChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 7 }} />
                    <Bar dataKey="progress" fill="var(--accent)" radius={[3, 3, 0, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="preview-list">
                {projects.slice(0, 3).map((project) => (
                  <div className="preview-list-row" key={project.id}>
                    <span className="dot" style={{ background: project.color }} />
                    <strong style={{ flex: 1 }}>{project.name}</strong>
                    <Progress value={project.progress} />
                    <em>{project.progress}%</em>
                  </div>
                ))}
              </div>
            </>
          )}
          {tab === 'analytics' && (
            <>
              <div className="preview-head"><h4>Delivery analytics</h4><span>Last 30 days</span></div>
              <div className="preview-cards">
                <div className="preview-card"><span>Completed</span><strong>{tasks.filter((t) => t.status === 'Done').length}</strong></div>
                <div className="preview-card"><span>In review</span><strong>{tasks.filter((t) => t.status === 'Review').length}</strong></div>
                <div className="preview-card"><span>Overdue</span><strong>{tasks.filter((t) => new Date(t.dueDate) < new Date('2026-12-13')).length}</strong></div>
              </div>
              <div className="preview-chart">
                <div className="preview-chart-head"><b>Weekly output</b><span>Tasks completed</span></div>
                <ResponsiveContainer width="100%" height={160}>
                  <AreaChart data={velocity} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                    <defs><linearGradient id="previewFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={0.3} /><stop offset="100%" stopColor="var(--accent)" stopOpacity={0} /></linearGradient></defs>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Area type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2} fill="url(#previewFill)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </>
          )}
          {tab === 'team' && (
            <>
              <div className="preview-head"><h4>Team workload</h4><span>{teamMembers.length} members</span></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {teamMembers.slice(0, 5).map((member) => {
                  const assigned = tasks.filter((task) => task.assigneeId === member.id && task.status !== 'Done').length
                  return (
                    <div key={member.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 9 }}>
                      <Avatar name={member.name} size="sm" />
                      <span style={{ flex: 1, minWidth: 0 }}><strong style={{ display: 'block', fontSize: 9.5 }}>{member.name}</strong><span style={{ color: 'var(--muted)', fontSize: 8 }}>{member.title}</span></span>
                      <span className="badge badge-outline no-dot" style={{ fontSize: 7 }}>{assigned} open</span>
                      <Progress value={Math.min(100, assigned * 20)} className="progress-sm" />
                    </div>
                  )
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
