import { ArrowRight, BarChart3, CalendarRange, Download, FileSpreadsheet, Filter, FolderKanban, ListChecks, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { PageHeader } from '../../components/ui/PagePrimitives'

const iconFor = (type: string) => type === 'Project' ? FolderKanban : type === 'Tasks' ? ListChecks : type === 'Team' ? Users : BarChart3

function downloadCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

export function ReportsPage() {
  usePageMeta('Reports', 'Project, task, team, productivity and workload reports with local CSV export.')
  const { reports, projects, tasks, teamMembers, customers } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [range, setRange] = useState('30')
  const [type, setType] = useState('All')
  const [selectedId, setSelectedId] = useState(reports[0]?.id ?? '')
  const selected = reports.find((report) => report.id === selectedId) ?? reports[0]
  const filteredReports = reports.filter((report) => type === 'All' || report.type === type)

  const rows = useMemo(() => {
    if (!selected) return []
    const cutoff = new Date(2026, 11, 13)
    cutoff.setDate(cutoff.getDate() - Number(range))
    const windowTasks = tasks.filter((task) => new Date(task.createdAt) >= cutoff)
    if (selected.type === 'Project') return projects.map((project) => [project.name, project.status, project.priority, project.progress, teamMembers.find((m) => m.id === project.ownerId)?.name ?? '', windowTasks.filter((task) => task.projectId === project.id).length])
    if (selected.type === 'Tasks') return windowTasks.map((task) => [task.title, task.status, task.priority, projects.find((p) => p.id === task.projectId)?.name ?? '', teamMembers.find((m) => m.id === task.assigneeId)?.name ?? '', task.dueDate.slice(0, 10)])
    if (selected.type === 'Team') return teamMembers.map((member) => [member.name, member.role, member.title, windowTasks.filter((task) => task.assigneeId === member.id).length, windowTasks.filter((task) => task.assigneeId === member.id && task.status === 'Done').length, member.status])
    if (selected.type === 'Analytics') return projects.map((project) => [project.name, project.progress, windowTasks.filter((task) => task.projectId === project.id && task.status === 'Done').length, windowTasks.filter((task) => task.projectId === project.id).length, project.dueDate.slice(0, 10)])
    return teamMembers.map((member) => [member.name, windowTasks.filter((task) => task.assigneeId === member.id && task.status !== 'Done').length, windowTasks.filter((task) => task.assigneeId === member.id && task.status === 'Done').length, member.title])
  }, [selected, projects, tasks, teamMembers, range])

  const headers = selected?.type === 'Project' ? ['Project', 'Status', 'Priority', 'Progress', 'Owner', 'Tasks'] : selected?.type === 'Tasks' ? ['Task', 'Status', 'Priority', 'Project', 'Assignee', 'Due'] : selected?.type === 'Team' ? ['Member', 'Role', 'Title', 'Total tasks', 'Done', 'Status'] : selected?.type === 'Analytics' ? ['Project', 'Progress', 'Done', 'Total', 'Due'] : ['Member', 'Open', 'Done', 'Title']

  const exportReport = () => {
    if (!selected) return
    downloadCsv(`nexora-${selected.title.toLowerCase().replaceAll(' ', '-')}-${range}d.csv`, [headers, ...rows])
    pushToast({ title: 'Report exported', text: `${selected.title} · ${rows.length} rows as CSV.`, tone: 'success' })
  }

  return (
    <>
      <PageHeader kicker="Workspace / Reports" title="Reports" subtitle="Portable views of the workspace. Choose a report, inspect the rows, then export the same data as CSV." actions={<><select className="select" value={range} onChange={(event) => setRange(event.target.value)} aria-label="Report date range"><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="365">Last 365 days</option></select><button className="btn btn-primary btn-sm" onClick={exportReport}><Download /> Export CSV</button></>} />
      <div className="toolbar">
        <div className="hstack gap-1" style={{ fontSize: 10, color: 'var(--muted)' }}><CalendarRange size={12} /> Report window: last {range} days</div>
        <span className="toolbar-spacer" />
        <div className="filter-bar">{[['All'], ['Project'], ['Tasks'], ['Team'], ['Analytics']].map(([item]) => <button key={item} className={`filter-chip ${type === item ? 'active' : ''}`} onClick={() => setType(item)}>{item === 'All' ? 'All reports' : item}</button>)}</div>
      </div>
      <div className="report-grid">
        {filteredReports.map((report) => {
          const Icon = iconFor(report.type)
          return (
            <article className="report-card" key={report.id} style={{ borderColor: selected?.id === report.id ? 'var(--accent)' : undefined }}>
              <div className="hstack between"><span className="mono">{report.type}</span><Icon size={14} style={{ color: 'var(--muted)' }} /></div>
              <h3>{report.title}</h3><p>{report.description}</p>
              <div className="report-card-foot"><span>Updated {new Date(report.updatedAt).toLocaleDateString()}</span><button className="btn btn-ghost btn-sm" onClick={() => setSelectedId(report.id)}>Preview <ArrowRight size={10} /></button></div>
            </article>
          )
        })}
      </div>
      {selected && (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="card-header"><div><div className="card-title">{selected.title} · preview</div><div className="card-sub">{rows.length} rows · generated from the current demo records</div></div><div className="hstack gap-1"><span className="badge badge-outline no-dot">CSV ready</span><button className="btn btn-sm" onClick={exportReport}><FileSpreadsheet /> Export</button></div></div>
          <div className="card-body" style={{ padding: 0 }}>
            <div className="table-wrap">
              <table className="table">
                <thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
                <tbody>{rows.slice(0, 8).map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cellIndex === 0 ? <span className="cell-main">{cell}</span> : cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </div>
          <div className="card-footer"><span style={{ fontSize: 9, color: 'var(--muted)' }}>Showing {Math.min(rows.length, 8)} of {rows.length} rows · customers in dataset: {customers.length}</span><span className="hstack gap-1" style={{ fontSize: 9, color: 'var(--faint)' }}><Filter size={10} /> {range}-day window</span></div>
        </div>
      )}
    </>
  )
}
