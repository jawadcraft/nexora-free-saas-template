import {
  CalendarDays, Check, ChevronLeft, ChevronRight, Columns3, List, ListFilter,
  Plus, Search,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { Avatar } from '../../components/ui/Avatar'
import { PriorityBadge, StatusBadge } from '../../components/ui/Badge'
import { EmptyState, PageHeader } from '../../components/ui/PagePrimitives'
import { TaskBoard } from '../../components/tasks/TaskBoard'

type View = 'list' | 'board' | 'calendar'
type Scope = 'all' | 'mine' | 'assigned' | 'completed'

export function TasksPage() {
  usePageMeta('Tasks', 'Manage tasks across projects, people and time.')
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { tasks, projects, teamMembers, updateTask, session } = useAppStore()
  const [view, setView] = useState<View>('list')
  const [scope, setScope] = useState<Scope>('all')
  const [query, setQuery] = useState('')
  const [projectFilter, setProjectFilter] = useState(params.get('project') ?? 'All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState(params.get('status') ?? 'All')
  const [sort, setSort] = useState('due')
  const [month, setMonth] = useState(() => new Date(2026, 11, 1))

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = tasks.filter((task) => {
      const matchesTerm = !term || `${task.title} ${task.labels.join(' ')} ${task.description}`.toLowerCase().includes(term)
      const matchesScope = scope === 'all' || (scope === 'mine' && task.assigneeId === (session?.userId ?? 'tm1')) || (scope === 'assigned' && Boolean(task.assigneeId)) || (scope === 'completed' && task.status === 'Done')
      return matchesTerm && matchesScope && (projectFilter === 'All' || task.projectId === projectFilter) && (priorityFilter === 'All' || task.priority === priorityFilter) && (statusFilter === 'All' || task.status === statusFilter)
    })
    return [...list].sort((a, b) => sort === 'priority' ? a.priority.localeCompare(b.priority) : sort === 'title' ? a.title.localeCompare(b.title) : +new Date(a.dueDate) - +new Date(b.dueDate))
  }, [tasks, query, scope, projectFilter, priorityFilter, statusFilter, sort, session])

  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1)
    const start = new Date(first)
    start.setDate(first.getDate() - ((first.getDay() + 6) % 7))
    return Array.from({ length: 42 }, (_, index) => { const date = new Date(start); date.setDate(start.getDate() + index); return date })
  }, [month])
  const todayKey = '2026-12-13'

  return (
    <>
      <PageHeader kicker="Workspace / Tasks" title="Tasks" subtitle="Commitments with enough context to finish. Switch between the list, the board and the calendar without losing the same records." actions={<Link to="/app/tasks/create" className="btn btn-primary btn-sm"><Plus /> New task</Link>} />
      <div className="tabs" style={{ marginBottom: 13 }}>
        {[
          ['all', 'All tasks'], ['mine', 'My tasks'], ['assigned', 'Assigned'], ['completed', 'Completed'],
        ].map(([id, label]) => <button key={id} className={`tab ${scope === id ? 'active' : ''}`} onClick={() => setScope(id as Scope)}>{label}<span className="tab-count">{id === 'all' ? tasks.length : id === 'completed' ? tasks.filter((t) => t.status === 'Done').length : id === 'mine' ? tasks.filter((t) => t.assigneeId === (session?.userId ?? 'tm1')).length : tasks.filter((t) => t.assigneeId).length}</span></button>)}
      </div>
      <div className="toolbar">
        <div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Search tasks…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search tasks" /></div>
        <select className="select" value={projectFilter} onChange={(event) => setProjectFilter(event.target.value)} aria-label="Filter project"><option value="All">All projects</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select>
        <select className="select" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter status"><option value="All">All statuses</option>{['Backlog', 'Todo', 'In progress', 'Review', 'Done'].map((status) => <option key={status}>{status}</option>)}</select>
        <select className="select" value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)} aria-label="Filter priority"><option value="All">All priorities</option>{['Urgent', 'High', 'Medium', 'Low'].map((priority) => <option key={priority}>{priority}</option>)}</select>
        <select className="select" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort tasks"><option value="due">Due soonest</option><option value="priority">Priority</option><option value="title">Title A–Z</option></select>
        <span className="toolbar-spacer" />
        <div className="segmented" role="group" aria-label="Task view">
          <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}><List /> List</button>
          <button className={view === 'board' ? 'active' : ''} onClick={() => setView('board')}><Columns3 /> Board</button>
          <button className={view === 'calendar' ? 'active' : ''} onClick={() => setView('calendar')}><CalendarDays /> Calendar</button>
        </div>
      </div>
      <div className="hstack between gap-2 wrap" style={{ marginBottom: 10, fontSize: 9.5, color: 'var(--muted)' }}>
        <span>{filtered.length} tasks in view · updates save locally</span>
        <span className="filter-bar"><span className="filter-chip"><ListFilter size={10} /> {scope === 'all' ? 'All scopes' : scope}</span>{projectFilter !== 'All' && <span className="filter-chip active">Project filter</span>}{statusFilter !== 'All' && <span className="filter-chip active">{statusFilter}</span>}</span>
      </div>

      {filtered.length === 0 ? (
        <div className="card"><EmptyState title="Nothing in this view." text="Adjust the filters or create a task to give the workspace something new to carry." action={<Link to="/app/tasks/create" className="btn btn-sm">Create a task</Link>} /></div>
      ) : view === 'board' ? (
        <TaskBoard tasks={filtered} />
      ) : view === 'calendar' ? (
        <div className="calendar-shell">
          <div className="calendar-toolbar">
            <button className="btn btn-icon btn-sm" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} aria-label="Previous month"><ChevronLeft /></button>
            <h2>{month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2>
            <button className="btn btn-icon btn-sm" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month"><ChevronRight /></button>
            <button className="btn btn-sm" onClick={() => setMonth(new Date(2026, 11, 1))}>Today</button>
            <span className="toolbar-spacer" /><span className="mono" style={{ color: 'var(--faint)' }}>Task due dates</span>
          </div>
          <div className="calendar-grid">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <div className="calendar-dow" key={day}>{day}</div>)}
            {days.map((date) => {
              const key = date.toISOString().slice(0, 10)
              const dateTasks = filtered.filter((task) => task.dueDate.slice(0, 10) === key)
              return (
                <div key={key} className={`calendar-day ${date.getMonth() !== month.getMonth() ? 'outside' : ''} ${key === todayKey ? 'today' : ''}`}>
                  <span className="calendar-day-num">{date.getDate()}</span>
                  <div className="calendar-events">{dateTasks.slice(0, 3).map((task) => <Link to={`/app/tasks/${task.id}`} className={`calendar-event ${task.status === 'Done' ? 'event' : 'task'}`} key={task.id}><i /><span>{task.title}</span></Link>)}{dateTasks.length > 3 && <span className="calendar-more">+{dateTasks.length - 3} more</span>}</div>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="card" style={{ overflow: 'hidden' }}>
          <div className="task-list">
            {filtered.map((task) => {
              const assignee = teamMembers.find((member) => member.id === task.assigneeId)
              const project = projects.find((item) => item.id === task.projectId)
              return (
                <div className="task-row" key={task.id}>
                  <button className={`task-check ${task.status === 'Done' ? 'done' : ''}`} onClick={() => updateTask(task.id, { status: task.status === 'Done' ? 'Todo' : 'Done' })} aria-label={task.status === 'Done' ? 'Reopen task' : 'Complete task'}>{task.status === 'Done' ? <Check /> : null}</button>
                  <div className="task-main"><Link to={`/app/tasks/${task.id}`}>{task.title}</Link><div className="task-sub"><span style={{ color: project?.color }}>{project?.name}</span><i /><span>{task.status}</span><i /><span>{task.labels.slice(0, 2).join(', ')}</span></div></div>
                  <PriorityBadge priority={task.priority} />
                  <StatusBadge status={task.status} />
                  <span className={`task-due ${new Date(task.dueDate) < new Date('2026-12-13') && task.status !== 'Done' ? 'late' : ''}`}>{new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                  {assignee && <Avatar name={assignee.name} size="sm" />}
                </div>
              )
            })}
          </div>
        </div>
      )}
      <div className="hstack between gap-2 wrap" style={{ marginTop: 12 }}>
        <span style={{ fontSize: 9, color: 'var(--faint)' }}>Showing {filtered.length} of {tasks.length} seeded tasks</span>
        <button className="btn btn-sm" onClick={() => navigate('/app/boards')}><Columns3 /> Open full board</button>
      </div>
    </>
  )
}
