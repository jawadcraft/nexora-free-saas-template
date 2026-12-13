import { ArrowRight, CalendarDays, Filter, Grid3X3, List, Plus, Search, SlidersHorizontal, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { AvatarStack } from '../../components/ui/Avatar'
import { PriorityBadge, Progress, StatusBadge } from '../../components/ui/Badge'
import { EmptyState, PageHeader } from '../../components/ui/PagePrimitives'

export function ProjectsPage() {
  usePageMeta('Projects', 'Browse and manage projects in the NEXORA workspace.')
  const navigate = useNavigate()
  const { projects, teamMembers, tasks } = useAppStore()
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [priority, setPriority] = useState('All')
  const [sort, setSort] = useState('recent')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = projects.filter((project) => {
      const matchesQuery = !term || `${project.name} ${project.description} ${project.tags.join(' ')}`.toLowerCase().includes(term)
      return matchesQuery && (status === 'All' || project.status === status) && (priority === 'All' || project.priority === priority)
    })
    return [...list].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'due') return +new Date(a.dueDate) - +new Date(b.dueDate)
      if (sort === 'progress') return b.progress - a.progress
      return +new Date(b.createdAt) - +new Date(a.createdAt)
    })
  }, [projects, query, status, priority, sort])

  return (
    <>
      <PageHeader
        kicker="Workspace / Projects"
        title="Projects"
        subtitle="Outcomes with an owner, a shape and a history. Scan the grid, compare in the list, or open a record to continue the thread."
        actions={<><button className="btn btn-sm" onClick={() => navigate('/app/boards')}><Grid3X3 /> Board view</button><Link to="/app/projects/create" className="btn btn-primary btn-sm"><Plus /> New project</Link></>}
      />
      <div className="toolbar">
        <div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Search projects…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search projects" /></div>
        <select className="select" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option>All</option><option>Active</option><option>Planning</option><option>On hold</option><option>Completed</option></select>
        <select className="select" value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Filter by priority"><option>All</option><option>Urgent</option><option>High</option><option>Medium</option><option>Low</option></select>
        <select className="select" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort projects"><option value="recent">Newest first</option><option value="due">Due soonest</option><option value="progress">Most progress</option><option value="name">Name A–Z</option></select>
        <span className="toolbar-spacer" />
        <div className="segmented" role="group" aria-label="Project view">
          <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="Grid view"><Grid3X3 /></button>
          <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="List view"><List /></button>
        </div>
      </div>
      <div className="hstack between gap-2" style={{ marginBottom: 12 }}>
        <span style={{ fontSize: 10, color: 'var(--muted)' }}>{filtered.length} of {projects.length} projects · {tasks.filter((task) => task.status !== 'Done').length} open tasks</span>
        <span className="filter-bar"><span className={`filter-chip ${status !== 'All' || priority !== 'All' ? 'active' : ''}`}><Filter size={10} /> Filters {status !== 'All' || priority !== 'All' ? 'on' : 'off'}</span><span className="filter-chip"><SlidersHorizontal size={10} /> {sort}</span></span>
      </div>

      {filtered.length === 0 ? (
        <div className="card"><EmptyState title="No project matches that view." text="Try a different search or clear the filters. The seeded workspace has eight projects to explore." action={<button className="btn btn-sm" onClick={() => { setQuery(''); setStatus('All'); setPriority('All') }}>Clear filters</button>} /></div>
      ) : view === 'grid' ? (
        <div className="project-grid">
          {filtered.map((project) => {
            const members = teamMembers.filter((member) => project.memberIds.includes(member.id))
            const projectTasks = tasks.filter((task) => task.projectId === project.id)
            return (
              <article className="project-card" key={project.id}>
                <div className="project-card-head">
                  <span className="project-glyph" style={{ background: project.color }}>{project.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</span>
                  <StatusBadge status={project.status} />
                </div>
                <h3><Link to={`/app/projects/${project.id}`}>{project.name}</Link></h3>
                <p>{project.description}</p>
                <div className="project-card-tags"><PriorityBadge priority={project.priority} />{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                <div className="project-card-foot">
                  <AvatarStack names={members.map((member) => member.name)} max={2} />
                  <Progress value={project.progress} />
                  <span>{project.progress}%</span>
                </div>
                <div className="hstack between" style={{ marginTop: 8, fontSize: 8.5, color: 'var(--muted)' }}>
                  <span className="hstack gap-1"><CalendarDays size={10} /> {new Date(project.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                  <span className="hstack gap-1"><Users size={10} /> {projectTasks.length} tasks</span>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="list-view">
          <div className="list-view-head"><span>Project</span><span>Status</span><span>Priority</span><span>Owner</span><span>Progress</span><span /></div>
          {filtered.map((project) => {
            const owner = teamMembers.find((member) => member.id === project.ownerId)
            return (
              <div className="list-view-row" key={project.id}>
                <div className="name"><span className="project-glyph" style={{ background: project.color }}>{project.name.slice(0, 2).toUpperCase()}</span><div><strong><Link to={`/app/projects/${project.id}`}>{project.name}</Link></strong><span>Due {new Date(project.dueDate).toLocaleDateString()}</span></div></div>
                <div><StatusBadge status={project.status} /></div>
                <div><PriorityBadge priority={project.priority} /></div>
                <div className="hstack gap-1" style={{ fontSize: 9 }}>{owner && <><span className="avatar avatar-sm" style={{ width: 20, height: 20, fontSize: 6 }}>{owner.avatar}</span>{owner.name.split(' ')[0]}</>}</div>
                <div className="hstack gap-1"><Progress value={project.progress} /><span style={{ fontFamily: 'var(--font-mono)', fontSize: 8 }}>{project.progress}%</span></div>
                <Link to={`/app/projects/${project.id}`} aria-label={`Open ${project.name}`}><ArrowRight size={13} /></Link>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}
