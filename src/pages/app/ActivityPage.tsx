import { Activity, Building2, FolderKanban, ListChecks, Search, Settings2, Users } from 'lucide-react'
import { useState } from 'react'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { Avatar } from '../../components/ui/Avatar'
import { EmptyState, PageHeader } from '../../components/ui/PagePrimitives'

export function ActivityPage() {
  usePageMeta('Activity', 'A chronological record of workspace changes.')
  const { activities, teamMembers } = useAppStore()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const filtered = activities.filter((item) => {
    const term = query.trim().toLowerCase()
    const actor = teamMembers.find((member) => member.id === item.actorId)?.name ?? ''
    return (filter === 'all' || item.type === filter) && (!term || `${item.action} ${item.target} ${actor}`.toLowerCase().includes(term))
  })
  const iconFor = (type: string) => type === 'project' ? FolderKanban : type === 'task' ? ListChecks : type === 'member' ? Users : type === 'customer' ? Building2 : Settings2
  return (
    <>
      <PageHeader kicker="Workspace / Activity" title="Activity" subtitle="The workspace as a timeline: project changes, task movement, customer notes and team events." />
      <div className="toolbar">
        <div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Search activity…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search activity" /></div>
        <div className="filter-bar">{[['all', 'Everything'], ['project', 'Projects'], ['task', 'Tasks'], ['member', 'Team'], ['customer', 'Customers'], ['system', 'System']].map(([id, label]) => <button key={id} className={`filter-chip ${filter === id ? 'active' : ''}`} onClick={() => setFilter(id)}>{label}</button>)}</div>
        <span className="toolbar-spacer" /><span style={{ fontSize: 9.5, color: 'var(--muted)' }}>{filtered.length} records</span>
      </div>
      <div className="card card-pad">
        {filtered.length === 0 ? <EmptyState title="No activity matches." text="Try a broader term or another event type." /> : (
          <div className="activity-timeline">
            {filtered.map((item) => {
              const actor = teamMembers.find((member) => member.id === item.actorId)
              const Icon = iconFor(item.type)
              return (
                <div className="activity-row" key={item.id}>
                  <span className="act-icon"><Icon /></span>
                  {actor && <Avatar name={actor.name} size="sm" />}
                  <div style={{ flex: 1 }}><p><strong>{actor?.name ?? 'A teammate'}</strong> {item.action} <strong>{item.target}</strong></p><time>{new Date(item.createdAt).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</time></div>
                  <span className="chip">{item.type}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
      <div className="hstack gap-2" style={{ marginTop: 12, fontSize: 9, color: 'var(--faint)' }}><Activity size={10} /> Timestamps are seeded relative to 13 Dec 2026. New actions appear as you work.</div>
    </>
  )
}
