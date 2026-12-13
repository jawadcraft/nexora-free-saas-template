import { CalendarDays, ChevronLeft, ChevronRight, Clock3, Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import type { CalendarEvent } from '../../types'
import { addDays, dateKey, monthGrid, weekDays } from '../../utils/date'
import { Modal, ConfirmDialog } from '../../components/ui/Modal'
import { PageHeader } from '../../components/ui/PagePrimitives'

type View = 'month' | 'week' | 'day'
type Draft = { title: string; date: string; time: string; type: CalendarEvent['type']; projectId: string; description: string }

const emptyDraft = (date = '2026-12-13'): Draft => ({ title: '', date, time: '10:00', type: 'meeting', projectId: '', description: '' })

export function CalendarPage() {
  usePageMeta('Calendar', 'Team events, task deadlines and project milestones.')
  const { events, tasks, milestones, projects, createEvent, updateEvent, deleteEvent } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [view, setView] = useState<View>('month')
  const [cursor, setCursor] = useState(new Date(2026, 11, 13))
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<CalendarEvent | null>(null)
  const [draft, setDraft] = useState<Draft>(emptyDraft())
  const [confirm, setConfirm] = useState(false)
  const todayKey = '2026-12-13'

  const days = useMemo(() => view === 'month' ? monthGrid(cursor) : weekDays(cursor), [cursor, view])
  const itemsFor = (key: string) => ({
    events: events.filter((event) => event.date === key),
    tasks: tasks.filter((task) => task.dueDate.slice(0, 10) === key),
    milestones: milestones.filter((milestone) => milestone.dueDate === key),
  })

  const openNew = (date: string) => { setEditing(null); setDraft(emptyDraft(date)); setOpen(true) }
  const openEdit = (event: CalendarEvent) => {
    setEditing(event)
    setDraft({ title: event.title, date: event.date, time: event.time ?? '10:00', type: event.type, projectId: event.projectId ?? '', description: event.description })
    setOpen(true)
  }
  const save = () => {
    if (draft.title.trim().length < 2) { pushToast({ title: 'Add a title', text: 'The event needs a name.', tone: 'error' }); return }
    const payload = { ...draft, title: draft.title.trim(), projectId: draft.projectId || undefined }
    if (editing) { updateEvent(editing.id, payload); pushToast({ title: 'Event updated', tone: 'success' }) }
    else { createEvent(payload); pushToast({ title: 'Event created', text: `${payload.title} on ${payload.date}.`, tone: 'success' }) }
    setOpen(false)
  }
  const remove = () => { if (editing) { deleteEvent(editing.id); pushToast({ title: 'Event deleted', tone: 'info' }); setOpen(false) } }

  const move = (direction: number) => setCursor((value) => view === 'month' ? new Date(value.getFullYear(), value.getMonth() + direction, 1) : addDays(value, direction * (view === 'week' ? 7 : 1)))
  const label = view === 'month' ? cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) : view === 'week' ? `Week of ${weekDays(cursor)[0].toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}` : cursor.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

  const renderAgenda = (key: string) => {
    const { events: dayEvents, tasks: dayTasks, milestones: dayMilestones } = itemsFor(key)
    return (
      <div className="calendar-events">
        {dayEvents.slice(0, 3).map((event) => <button key={event.id} className={`calendar-event ${event.type}`} onClick={(click) => { click.stopPropagation(); openEdit(event) }}><i /><span>{event.time} {event.title}</span></button>)}
        {dayTasks.slice(0, 2).map((task) => <Link key={task.id} to={`/app/tasks/${task.id}`} className="calendar-event task" onClick={(click) => click.stopPropagation()}><i /><span>{task.title}</span></Link>)}
        {dayMilestones.slice(0, 1).map((milestone) => <span key={milestone.id} className="calendar-event milestone"><i /><span>{milestone.title}</span></span>)}
        {dayEvents.length + Math.min(dayTasks.length, 2) + Math.min(dayMilestones.length, 1) > 3 && <span className="calendar-more">more…</span>}
      </div>
    )
  }

  return (
    <>
      <PageHeader kicker="Workspace / Calendar" title="Calendar" subtitle="Events, deadlines and milestones on one time axis. Click a day to create; click an event to edit." actions={<button className="btn btn-primary btn-sm" onClick={() => openNew(dateKey(cursor))}><Plus /> New event</button>} />
      <div className="calendar-shell">
        <div className="calendar-toolbar">
          <button className="btn btn-icon btn-sm" onClick={() => move(-1)} aria-label="Previous period"><ChevronLeft /></button>
          <button className="btn btn-icon btn-sm" onClick={() => move(1)} aria-label="Next period"><ChevronRight /></button>
          <h2>{label}</h2>
          <button className="btn btn-sm" onClick={() => setCursor(new Date(2026, 11, 13))}>Today</button>
          <div className="segmented" role="group" aria-label="Calendar view">
            {(['month', 'week', 'day'] as View[]).map((item) => <button key={item} className={view === item ? 'active' : ''} onClick={() => setView(item)} style={{ textTransform: 'capitalize' }}>{item}</button>)}
          </div>
        </div>
        {view === 'month' && (
          <div className="calendar-grid">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <div className="calendar-dow" key={day}>{day}</div>)}
            {days.map((date) => {
              const key = dateKey(date)
              return (
                <div key={key} className={`calendar-day ${date.getMonth() !== cursor.getMonth() ? 'outside' : ''} ${key === todayKey ? 'today' : ''}`} onClick={() => openNew(key)} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === 'Enter') openNew(key) }} aria-label={`Create event on ${date.toDateString()}`}>
                  <span className="calendar-day-num">{date.getDate()}</span>
                  {renderAgenda(key)}
                </div>
              )
            })}
          </div>
        )}
        {view === 'week' && (
          <div className="calendar-grid calendar-week-view">
            {days.map((date) => {
              const key = dateKey(date)
              return (
                <div key={key} className={`calendar-day ${key === todayKey ? 'today' : ''}`} onClick={() => openNew(key)} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === 'Enter') openNew(key) }}>
                  <div className="hstack between"><span className="calendar-day-num">{date.getDate()}</span><span className="mono" style={{ color: 'var(--faint)', fontSize: 7 }}>{date.toLocaleDateString(undefined, { weekday: 'short' })}</span></div>
                  {renderAgenda(key)}
                </div>
              )
            })}
          </div>
        )}
        {view === 'day' && (
          <div className="calendar-day-view">
            <div className="hstack between" style={{ marginBottom: 15 }}><div><div className="mono" style={{ color: 'var(--accent)' }}>Agenda</div><h2 style={{ fontSize: 22, marginTop: 3 }}>{cursor.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</h2></div><button className="btn btn-sm" onClick={() => openNew(dateKey(cursor))}><Plus /> Add to this day</button></div>
            {(() => {
              const key = dateKey(cursor)
              const { events: dayEvents, tasks: dayTasks, milestones: dayMilestones } = itemsFor(key)
              return (
                <div className="calendar-agenda">
                  {dayEvents.map((event) => <button key={event.id} className="calendar-agenda-row" onClick={() => openEdit(event)} style={{ width: '100%', textAlign: 'left' }}><time>{event.time ?? 'All day'}</time><div style={{ flex: 1 }}><strong>{event.title}</strong><p>{event.description}</p></div><span className={`badge badge-${event.type === 'meeting' ? 'accent' : event.type === 'event' ? 'success' : event.type === 'milestone' ? 'warning' : 'info'}`}>{event.type}</span></button>)}
                  {dayTasks.map((task) => <Link key={task.id} to={`/app/tasks/${task.id}`} className="calendar-agenda-row"><time>Task</time><div style={{ flex: 1 }}><strong>{task.title}</strong><p>{projects.find((project) => project.id === task.projectId)?.name} · due today</p></div><span className="badge badge-info">{task.status}</span></Link>)}
                  {dayMilestones.map((milestone) => <div key={milestone.id} className="calendar-agenda-row"><time>Milestone</time><div style={{ flex: 1 }}><strong>{milestone.title}</strong><p>{projects.find((project) => project.id === milestone.projectId)?.name}</p></div><span className="badge badge-warning">Milestone</span></div>)}
                  {dayEvents.length + dayTasks.length + dayMilestones.length === 0 && <div className="empty-state"><div className="empty-title">A clear day.</div><p className="empty-text">Nothing is scheduled. Use the button above to add an event.</p></div>}
                </div>
              )
            })()}
          </div>
        )}
      </div>
      <div className="hstack between gap-2 wrap" style={{ marginTop: 12 }}>
        <div className="hstack gap-3 wrap" style={{ fontSize: 9, color: 'var(--muted)' }}>
          <span className="hstack gap-1"><i className="dot dot-accent" /> Your events</span><span className="hstack gap-1"><i className="dot" style={{ background: 'var(--info)' }} /> Task deadlines</span><span className="hstack gap-1"><i className="dot" style={{ background: 'var(--warning)' }} /> Milestones</span>
        </div>
        <span className="hstack gap-1" style={{ fontSize: 9, color: 'var(--faint)' }}><CalendarDays size={10} /> {events.length} events · {tasks.length} task dates</span>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit event' : 'Create event'} subtitle="Changes update the local calendar immediately." footer={<><button className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button>{editing && <button className="btn btn-danger" onClick={() => setConfirm(true)}><Trash2 /> Delete</button>}<button className="btn btn-primary" onClick={save}>{editing ? 'Save event' : 'Create event'}</button></>}>
        <div className="form-stack">
          <div className="field"><label className="field-label" htmlFor="event-title">Title</label><input id="event-title" className="input" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="What is happening?" autoFocus /></div>
          <div className="form-grid">
            <div className="field"><label className="field-label" htmlFor="event-date">Date</label><input id="event-date" type="date" className="input" value={draft.date} onChange={(event) => setDraft({ ...draft, date: event.target.value })} /></div>
            <div className="field"><label className="field-label" htmlFor="event-time">Time</label><input id="event-time" type="time" className="input" value={draft.time} onChange={(event) => setDraft({ ...draft, time: event.target.value })} /></div>
          </div>
          <div className="form-grid">
            <div className="field"><label className="field-label" htmlFor="event-type">Type</label><select id="event-type" className="select" value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value as Draft['type'] })}><option value="meeting">Meeting</option><option value="event">Team event</option><option value="task">Task block</option><option value="milestone">Milestone</option></select></div>
            <div className="field"><label className="field-label" htmlFor="event-project">Project <span className="field-hint">optional</span></label><select id="event-project" className="select" value={draft.projectId} onChange={(event) => setDraft({ ...draft, projectId: event.target.value })}><option value="">No project</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select></div>
          </div>
          <div className="field"><label className="field-label" htmlFor="event-desc">Description</label><textarea id="event-desc" className="textarea" value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} placeholder="Agenda, context or notes…" /></div>
          <div className="hstack gap-1" style={{ fontSize: 9, color: 'var(--muted)' }}><Clock3 size={11} /> {draft.time || 'All day'} · saved in your browser</div>
        </div>
      </Modal>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={remove} title="Delete this event?" body="The event will be removed from the local calendar. Task deadlines and milestones are unaffected." confirmLabel="Delete event" danger />
    </>
  )
}
