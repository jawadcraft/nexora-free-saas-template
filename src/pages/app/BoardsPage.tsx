import { Filter, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { TaskBoard } from '../../components/tasks/TaskBoard'
import { PageHeader } from '../../components/ui/PagePrimitives'

export function BoardsPage() {
  usePageMeta('Boards', 'Kanban board for the NEXORA workspace.')
  const { tasks, projects } = useAppStore()
  const [project, setProject] = useState('All')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return tasks.filter((task) => (project === 'All' || task.projectId === project) && (!term || task.title.toLowerCase().includes(term)))
  }, [tasks, project, query])
  return (
    <>
      <PageHeader kicker="Workspace / Boards" title="The board" subtitle="Drag a card between columns to change its status. The list, calendar and analytics update from the same record." actions={<Link to="/app/tasks/create" className="btn btn-primary btn-sm"><Plus /> New task</Link>} />
      <div className="toolbar">
        <div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Filter cards…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Filter board" /></div>
        <select className="select" value={project} onChange={(event) => setProject(event.target.value)} aria-label="Filter board project"><option value="All">All projects</option>{projects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
        <span className="filter-chip"><Filter size={10} /> {filtered.length} cards</span>
        <span className="toolbar-spacer" />
        <span className="mono" style={{ color: 'var(--faint)' }}>Drag & drop enabled</span>
      </div>
      <TaskBoard tasks={filtered} />
    </>
  )
}
