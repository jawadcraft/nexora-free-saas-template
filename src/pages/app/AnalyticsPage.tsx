import { Activity, ArrowUpRight, BarChart3, CheckCircle2, Download, Filter, FolderKanban, PieChart, TrendingUp, Users } from 'lucide-react'
import { useMemo, useState, type CSSProperties } from 'react'
import { Area, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Line, Pie, PieChart as RePieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { PageHeader } from '../../components/ui/PagePrimitives'

const tooltipStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 10, color: 'var(--ink)' }
const palette = ['var(--accent)', 'var(--teal)', 'var(--warning)', 'var(--danger)', 'var(--info)']

export function AnalyticsPage() {
  usePageMeta('Analytics', 'Delivery, workload and completion analytics for the NEXORA demo.')
  const { tasks, projects, teamMembers, activities } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [range, setRange] = useState('30')
  const [teamFilter, setTeamFilter] = useState('All')

  const filteredTasks = useMemo(() => teamFilter === 'All' ? tasks : tasks.filter((task) => task.assigneeId === teamFilter), [tasks, teamFilter])
  const done = filteredTasks.filter((task) => task.status === 'Done').length
  const completion = filteredTasks.length ? Math.round((done / filteredTasks.length) * 100) : 0
  const statusData = ['Backlog', 'Todo', 'In progress', 'Review', 'Done'].map((status, index) => ({ name: status, value: filteredTasks.filter((task) => task.status === status).length, color: palette[index] })).filter((item) => item.value > 0)
  const projectData = projects.slice(0, 6).map((project) => ({ name: project.name.split(' ')[0], progress: project.progress, tasks: filteredTasks.filter((task) => task.projectId === project.id).length }))
  const workload = teamMembers.map((member) => ({ name: member.name.split(' ')[0], open: filteredTasks.filter((task) => task.assigneeId === member.id && task.status !== 'Done').length, done: filteredTasks.filter((task) => task.assigneeId === member.id && task.status === 'Done').length })).sort((a, b) => b.open - a.open)
  const projectStatus = ['Planning', 'Active', 'On hold', 'Completed'].map((status, index) => ({ name: status, value: projects.filter((project) => project.status === status).length, color: palette[index] }))
  const trend = useMemo(() => {
    const days = Number(range)
    return Array.from({ length: Math.min(days, 14) }, (_, index) => {
      const date = new Date(2026, 11, 13)
      date.setDate(date.getDate() - (Math.min(days, 14) - 1 - index))
      const key = date.toISOString().slice(0, 10)
      return {
        day: date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        activity: activities.filter((item) => item.createdAt.slice(0, 10) === key).length,
        completed: tasks.filter((task) => task.status === 'Done' && task.dueDate.slice(0, 10) === key).length,
      }
    })
  }, [range, activities, tasks])

  const exportTasks = () => {
    const rows = [['id', 'title', 'status', 'priority', 'assignee', 'project', 'dueDate'], ...filteredTasks.map((task) => [task.id, task.title, task.status, task.priority, teamMembers.find((m) => m.id === task.assigneeId)?.name ?? '', projects.find((p) => p.id === task.projectId)?.name ?? '', task.dueDate])]
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `nexora-tasks-${range}d.csv`
    anchor.click()
    URL.revokeObjectURL(url)
    pushToast({ title: 'CSV exported', text: `${filteredTasks.length} tasks in the current view.`, tone: 'success' })
  }

  return (
    <>
      <PageHeader kicker="Workspace / Analytics" title="Analytics" subtitle="The evidence behind the work: completion, project momentum, workload and activity over time. Every chart reads the same demo records." actions={<><div className="range-picker"><Filter size={12} style={{ color: 'var(--muted)' }} /><select className="select" value={range} onChange={(event) => setRange(event.target.value)} aria-label="Date range"><option value="7">Last 7 days</option><option value="14">Last 14 days</option><option value="30">Last 30 days</option></select><select className="select" value={teamFilter} onChange={(event) => setTeamFilter(event.target.value)} aria-label="Team filter"><option value="All">All team</option>{teamMembers.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}</select></div><button className="btn btn-sm" onClick={exportTasks}><Download /> Export CSV</button></>} />
      <div className="stat-grid" style={{ marginBottom: 14 }}>
        {[[FolderKanban, 'Active projects', projects.filter((p) => p.status === 'Active').length, '+2', 'var(--accent)'], [CheckCircle2, 'Completion rate', `${completion}%`, '+8.2%', 'var(--success)'], [Users, 'Team members', teamMembers.length, '8 seeded', 'var(--warning)'], [Activity, 'Activity records', activities.length, 'last 14 days', 'var(--info)']].map(([Icon, label, value, note, color]) => {
          const Component = Icon as typeof Users
          return <div className="stat-card" key={label as string} style={{ '--stat-color': color } as CSSProperties}><div className="stat-label"><Component />{label as string}</div><div className="stat-value">{value as string | number}</div><div className="stat-meta"><span className="up"><ArrowUpRight /> {note as string}</span></div></div>
        })}
      </div>
      <div className="analytics-layout">
        <div className="analytics-main">
          <div className="card chart-card">
            <div className="card-header"><div><div className="card-title">Activity over time</div><div className="card-sub">Workspace events vs. completed tasks · last {Math.min(Number(range), 14)} days shown</div></div><div className="chart-legend"><span><i style={{ background: 'var(--accent)' }} /> Activity</span><span><i style={{ background: 'var(--teal)' }} /> Completed</span></div></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={230}>
                <ComposedChart data={trend} margin={{ top: 8, right: 4, left: -28, bottom: 0 }}>
                  <defs><linearGradient id="anActivity" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={0.28} /><stop offset="100%" stopColor="var(--accent)" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 8 }} allowDecimals={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="activity" stroke="var(--accent)" strokeWidth={2} fill="url(#anActivity)" />
                  <Line type="monotone" dataKey="completed" stroke="var(--teal)" strokeWidth={1.8} dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="grid-2">
            <div className="card chart-card">
              <div className="card-header"><div><div className="card-title">Team workload</div><div className="card-sub">Open and completed tasks</div></div><Users size={14} style={{ color: 'var(--muted)' }} /></div>
              <div className="card-body"><ResponsiveContainer width="100%" height={190}><BarChart data={workload} layout="vertical" margin={{ top: 4, right: 4, left: -22, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" /><XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 7 }} allowDecimals={false} /><YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 7 }} width={52} /><Tooltip contentStyle={tooltipStyle} /><Bar dataKey="open" stackId="a" fill="var(--accent)" barSize={8} /><Bar dataKey="done" stackId="a" fill="var(--success)" radius={[0, 3, 3, 0]} barSize={8} /></BarChart></ResponsiveContainer></div>
            </div>
            <div className="card chart-card">
              <div className="card-header"><div><div className="card-title">Task states</div><div className="card-sub">Where the work sits now</div></div><PieChart size={14} style={{ color: 'var(--muted)' }} /></div>
              <div className="card-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center' }}>
                <ResponsiveContainer width="100%" height={150}><RePieChart><Pie data={statusData} dataKey="value" nameKey="name" innerRadius={34} outerRadius={56} paddingAngle={3} stroke="none">{statusData.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip contentStyle={tooltipStyle} /></RePieChart></ResponsiveContainer>
                <div className="analytics-legend">{statusData.map((item) => <span key={item.name}><i style={{ background: item.color }} />{item.name}<b style={{ marginLeft: 'auto' }}>{item.value}</b></span>)}</div>
              </div>
            </div>
          </div>
          <div className="card chart-card">
            <div className="card-header"><div><div className="card-title">Project momentum</div><div className="card-sub">Progress and task volume by project</div></div><BarChart3 size={14} style={{ color: 'var(--muted)' }} /></div>
            <div className="card-body"><ResponsiveContainer width="100%" height={210}><BarChart data={projectData} margin={{ top: 8, right: 4, left: -26, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 8 }} /><Tooltip contentStyle={tooltipStyle} /><Bar dataKey="progress" fill="var(--accent)" radius={[4, 4, 0, 0]} barSize={18} /><Bar dataKey="tasks" fill="var(--teal)" radius={[4, 4, 0, 0]} barSize={10} /></BarChart></ResponsiveContainer></div>
          </div>
        </div>
        <aside className="analytics-side">
          <div className="insight-card"><span className="mono">Completion signal</span><strong>{completion}%</strong><p>{done} of {filteredTasks.length} tasks are complete in this filter. The seeded workspace is deliberately mid-flight.</p><div className="progress" style={{ marginTop: 9 }}><span style={{ width: `${completion}%` }} /></div></div>
          <div className="insight-card"><span className="mono">Busiest member</span><strong>{workload[0]?.name ?? '—'}</strong><p>{workload[0]?.open ?? 0} open tasks. Workload is a count of assignments, not a judgment of performance.</p></div>
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 9 }}>Project states</div>
            <ResponsiveContainer width="100%" height={130}><RePieChart><Pie data={projectStatus} dataKey="value" nameKey="name" innerRadius={35} outerRadius={54} paddingAngle={4} stroke="none">{projectStatus.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip contentStyle={tooltipStyle} /></RePieChart></ResponsiveContainer>
            <div className="analytics-legend">{projectStatus.map((item) => <span key={item.name}><i style={{ background: item.color }} />{item.name}<b style={{ marginLeft: 'auto' }}>{item.value}</b></span>)}</div>
          </div>
          <div className="card card-pad">
            <div className="hstack gap-2"><TrendingUp size={14} style={{ color: 'var(--success)' }} /><span className="card-title">Reading this honestly</span></div>
            <p style={{ fontSize: 9.5, color: 'var(--muted)', lineHeight: 1.55, marginTop: 7 }}>Charts summarize the same seeded records used across the workspace. Activity and completion are counts, not projections. No external benchmark is implied.</p>
          </div>
        </aside>
      </div>
    </>
  )
}
