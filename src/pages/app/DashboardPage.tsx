import {
  Activity, ArrowRight, ArrowUpRight, BarChart3, CalendarDays, CheckCircle2, Clock3, FolderKanban,
  ListChecks, Plus, Sparkles, Target, TrendingUp, Users, Wallet,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { formatPkrCompact } from '../../utils/currency'
import { Avatar, AvatarStack } from '../../components/ui/Avatar'
import { StatusBadge } from '../../components/ui/Badge'
import { StatCard } from '../../components/ui/PagePrimitives'

const tooltipStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 10, color: 'var(--ink)' }

export function DashboardPage() {
  usePageMeta('Dashboard', 'Your NEXORA workspace overview.')
  const navigate = useNavigate()
  const { projects, tasks, teamMembers, customers, activities, session, onboarding } = useAppStore()
  const doneTasks = tasks.filter((task) => task.status === 'Done').length
  const activeTasks = tasks.filter((task) => !['Done', 'Backlog'].includes(task.status)).length
  const pipeline = customers.reduce((sum, customer) => sum + customer.value, 0)
  const statusData = ['Backlog', 'Todo', 'In progress', 'Review', 'Done'].map((status) => ({ name: status, value: tasks.filter((task) => task.status === status).length })).filter((item) => item.value > 0)
  const statusColors = ['var(--faint)', 'var(--warning)', 'var(--accent)', 'var(--info)', 'var(--success)']
  const projectDelivery = projects.slice(0, 6).map((project) => ({
    name: project.name.split(' ')[0],
    done: tasks.filter((task) => task.projectId === project.id && task.status === 'Done').length,
    open: tasks.filter((task) => task.projectId === project.id && task.status !== 'Done').length,
  }))
  const weekly = [
    { week: 'W1', completed: 5, created: 9 }, { week: 'W2', completed: 8, created: 11 },
    { week: 'W3', completed: 6, created: 8 }, { week: 'W4', completed: 12, created: 10 },
    { week: 'W5', completed: 9, created: 12 }, { week: 'W6', completed: 14, created: 11 },
  ]
  const upcoming = [...tasks].sort((a, b) => +new Date(a.dueDate) - +new Date(b.dueDate)).filter((task) => task.status !== 'Done').slice(0, 5)
  const teamLoad = teamMembers.map((member) => ({
    ...member,
    open: tasks.filter((task) => task.assigneeId === member.id && task.status !== 'Done').length,
  })).sort((a, b) => b.open - a.open).slice(0, 4)
  const firstName = (session?.name ?? 'Ayesha').split(' ')[0]

  return (
    <>
      <div className="welcome-strip">
        <div>
          <h1>Good morning, {firstName}.</h1>
          <p>Sunday, 13 December 2026 <i /> NEXORA Studio <i /> Professional plan <i /> Demo environment</p>
        </div>
        <div className="welcome-actions">
          <button className="btn btn-sm" onClick={() => navigate('/app/tasks/create')}><Plus /> New task</button>
          <button className="btn btn-sm btn-primary" onClick={() => navigate('/app/projects/create')}><FolderKanban /> New project</button>
        </div>
      </div>

      <div className="stat-grid" style={{ marginTop: 14 }}>
        <StatCard label="Total projects" value={projects.length} icon={<FolderKanban />} meta={<><span className="up"><ArrowUpRight /> 2</span> this month</>} color="var(--accent)" />
        <StatCard label="Active tasks" value={activeTasks} icon={<ListChecks />} meta={<><span className="up"><ArrowUpRight /> 8.2%</span> vs last week</>} color="var(--info)" />
        <StatCard label="Completed" value={doneTasks} icon={<CheckCircle2 />} meta={<><span className="up">{Math.round((doneTasks / tasks.length) * 100)}%</span> completion rate</>} color="var(--success)" />
        <StatCard label="Team members" value={teamMembers.length} icon={<Users />} meta={<><span className="up">{teamMembers.filter((m) => m.status === 'online').length} online</span> right now</>} color="var(--warning)" />
      </div>

      <div className="dashboard-grid" style={{ marginTop: 14 }}>
        <div className="dashboard-main">
          <div className="card chart-card">
            <div className="card-header">
              <div><div className="card-title">Weekly activity</div><div className="card-sub">Tasks created vs. completed · seeded demo trend</div></div>
              <div className="chart-legend"><span><i style={{ background: 'var(--accent)' }} /> Completed</span><span><i style={{ background: 'var(--teal)' }} /> Created</span></div>
            </div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={210}>
                <AreaChart data={weekly} margin={{ top: 8, right: 4, left: -26, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dashCompleted" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={0.3} /><stop offset="100%" stopColor="var(--accent)" stopOpacity={0} /></linearGradient>
                    <linearGradient id="dashCreated" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--teal)" stopOpacity={0.2} /><stop offset="100%" stopColor="var(--teal)" stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 8 }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="created" stroke="var(--teal)" strokeWidth={1.7} fill="url(#dashCreated)" />
                  <Area type="monotone" dataKey="completed" stroke="var(--accent)" strokeWidth={2} fill="url(#dashCompleted)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid-2">
            <div className="card chart-card">
              <div className="card-header"><div><div className="card-title">Task mix</div><div className="card-sub">Current workspace states</div></div><BarChart3 size={14} style={{ color: 'var(--muted)' }} /></div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={150}>
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={38} outerRadius={58} paddingAngle={3} stroke="none">
                      {statusData.map((entry, index) => <Cell key={entry.name} fill={statusColors[index]} />)}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="hstack wrap gap-2" style={{ marginTop: 5 }}>
                  {statusData.map((item, index) => <span key={item.name} style={{ fontSize: 8.5, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 4 }}><i style={{ width: 5, height: 5, borderRadius: 2, background: statusColors[index] }} /> {item.name} <b style={{ color: 'var(--ink)' }}>{item.value}</b></span>)}
                </div>
              </div>
            </div>
            <div className="card chart-card">
              <div className="card-header"><div><div className="card-title">Delivery by project</div><div className="card-sub">Completed vs. open tasks</div></div><Target size={14} style={{ color: 'var(--muted)' }} /></div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={185}>
                  <BarChart data={projectDelivery} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 7 }} />
                    <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 7 }} width={54} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="done" stackId="a" fill="var(--success)" radius={[0, 0, 0, 0]} barSize={8} />
                    <Bar dataKey="open" stackId="a" fill="var(--accent)" radius={[0, 3, 3, 0]} barSize={8} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><div><div className="card-title">Project progress</div><div className="card-sub">The active workspace at a glance</div></div><Link to="/app/projects" className="section-link" style={{ fontSize: 10 }}>All projects <ArrowRight size={11} /></Link></div>
            <div className="card-body">
              <div className="project-progress-list">
                {projects.slice(0, 5).map((project) => (
                  <div className="project-progress-row" key={project.id}>
                    <span className="project-glyph" style={{ background: project.color, width: 26, height: 26, fontSize: 8 }}>{project.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
                    <div className="pp-main"><strong><Link to={`/app/projects/${project.id}`}>{project.name}</Link></strong><span>{project.status} · due {new Date(project.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span></div>
                    <div className="progress"><span style={{ width: `${project.progress}%`, background: project.color }} /></div>
                    <span className="pp-pct">{project.progress}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-side">
          <div className="card card-pad" style={{ background: 'linear-gradient(140deg, var(--accent-wash), var(--surface) 60%)' }}>
            <div className="hstack between"><span className="mono" style={{ color: 'var(--accent)' }}>Workspace signal</span><Sparkles size={14} style={{ color: 'var(--accent)' }} /></div>
            <div className="stat-value" style={{ fontSize: 31, marginTop: 10 }}>{formatPkrCompact(pipeline)}</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2 }}>Estimated customer value in the demo pipeline</div>
            <div className="hstack gap-2" style={{ marginTop: 13 }}><span className="badge badge-success">+12.6%</span><span style={{ fontSize: 9, color: 'var(--muted)' }}>vs. previous period</span></div>
            <button className="btn btn-sm full" style={{ marginTop: 14 }} onClick={() => navigate('/app/customers')}>Open customers <ArrowRight /></button>
          </div>

          <div className="card">
            <div className="card-header"><div><div className="card-title">Upcoming deadlines</div><div className="card-sub">Next commitments</div></div><CalendarDays size={14} style={{ color: 'var(--muted)' }} /></div>
            <div className="card-body" style={{ paddingTop: 4 }}>
              <div className="deadline-list">
                {upcoming.map((task) => (
                  <div className="deadline-row" key={task.id}>
                    <div className="deadline-date"><span>{new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short' })}</span><strong>{new Date(task.dueDate).getDate()}</strong></div>
                    <div className="deadline-main"><strong><Link to={`/app/tasks/${task.id}`}>{task.title}</Link></strong><span>{projects.find((p) => p.id === task.projectId)?.name}</span></div>
                    <StatusBadge status={task.priority} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><div><div className="card-title">Team workload</div><div className="card-sub">Open tasks by member</div></div><Users size={14} style={{ color: 'var(--muted)' }} /></div>
            <div className="card-body">
              <div className="team-perf">
                {teamLoad.map((member) => (
                  <div className="team-perf-row" key={member.id}>
                    <Avatar name={member.name} size="sm" />
                    <div className="team-perf-main"><strong>{member.name}</strong><span>{member.title}</span></div>
                    <div className="team-perf-bar"><div className="progress progress-sm"><span style={{ width: `${Math.min(100, member.open * 16)}%`, background: member.open > 3 ? 'var(--warning)' : 'var(--accent)' }} /></div></div>
                    <span className="team-perf-score">{member.open}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-sm full" style={{ marginTop: 12 }} onClick={() => navigate('/app/team')}>Manage team <ArrowRight /></button>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><div><div className="card-title">Recent activity</div><div className="card-sub">Across the workspace</div></div><Activity size={14} style={{ color: 'var(--muted)' }} /></div>
            <div className="card-body" style={{ paddingTop: 2 }}>
              <div className="activity-list">
                {activities.slice(0, 5).map((item) => {
                  const actor = teamMembers.find((member) => member.id === item.actorId)
                  return (
                    <div className="activity-row" key={item.id}>
                      <span className="act-icon"><Activity /></span>
                      <div><p><strong>{actor?.name ?? 'A teammate'}</strong> {item.action} <strong>{item.target}</strong></p><time>{new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: 'numeric' })}</time></div>
                    </div>
                  )
                })}
              </div>
              <Link to="/app/activity" className="btn btn-ghost btn-sm full" style={{ marginTop: 8 }}>Open activity feed <ArrowRight /></Link>
            </div>
          </div>

          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 10 }}>Quick actions</div>
            <div className="quick-actions">
              {[
                [Plus, 'Create task', '/app/tasks/create'], [FolderKanban, 'New project', '/app/projects/create'],
                [Users, 'Invite member', '/app/team'], [BarChart3, 'View analytics', '/app/analytics'],
                [Wallet, 'Billing', '/app/settings/billing'], [Clock3, 'My tasks', '/app/tasks?view=mine'],
              ].map(([Icon, label, to]) => {
                const Component = Icon as typeof Plus
                return <button key={label as string} className="quick-action" onClick={() => navigate(to as string)}><Component /> {label as string}</button>
              })}
            </div>
          </div>

          {onboarding.dashboardFocus.length > 0 && (
            <div className="card card-pad">
              <div className="mono" style={{ color: 'var(--faint)' }}>Your focus</div>
              <div className="hstack wrap gap-1" style={{ marginTop: 8 }}>{onboarding.dashboardFocus.map((focus) => <span className="chip chip-accent" key={focus}>{focus}</span>)}</div>
            </div>
          )}

          <div className="card card-pad">
            <div className="hstack gap-2"><AvatarStack names={teamMembers.slice(0, 4).map((m) => m.name)} /><span style={{ fontSize: 9, color: 'var(--muted)' }}>+{teamMembers.length - 4} teammates</span></div>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 9 }}>This demo is fully local. Changes stay in your browser until you reset the data.</div>
            <Link to="/app/settings/preferences" className="section-link" style={{ marginTop: 9, fontSize: 10 }}>Demo preferences <TrendingUp size={11} /></Link>
          </div>
        </div>
      </div>
    </>
  )
}
