import {
  ArrowLeft, CalendarDays, CheckCircle2, Clock3, Copy, FileText, Flag, MessageSquare,
  MoreHorizontal, Paperclip, Plus, Send, Tag, Trash2, UserRound,
} from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { Avatar } from '../../components/ui/Avatar'
import { PriorityBadge, StatusBadge } from '../../components/ui/Badge'
import { ConfirmDialog } from '../../components/ui/Modal'
import { Dropdown } from '../../components/ui/Dropdown'

export function TaskDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { tasks, projects, teamMembers, updateTask, deleteTask, addTaskComment, toggleChecklistItem, session } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const task = tasks.find((item) => item.id === id)
  const [comment, setComment] = useState('')
  const [confirm, setConfirm] = useState(false)
  const [title, setTitle] = useState(task?.title ?? '')
  usePageMeta(task?.title ?? 'Task')

  if (!task) return <Navigate to="/app/tasks" replace />
  const project = projects.find((item) => item.id === task.projectId)
  const assignee = teamMembers.find((member) => member.id === task.assigneeId)
  const doneChecklist = task.checklist.filter((item) => item.done).length

  const submitComment = () => {
    if (!comment.trim()) return
    addTaskComment(task.id, comment.trim())
    setComment('')
    pushToast({ title: 'Comment added', text: 'The conversation is updated locally.', tone: 'success' })
  }

  return (
    <>
      <div className="hstack gap-2 wrap" style={{ marginBottom: 12, fontSize: 10.5, color: 'var(--muted)' }}>
        <Link to="/app/tasks" className="hstack gap-1" style={{ color: 'var(--muted)' }}><ArrowLeft size={12} /> Tasks</Link><span>/</span>
        <Link to={`/app/projects/${project?.id}`} style={{ color: 'var(--muted)' }}>{project?.name}</Link><span>/</span><span style={{ color: 'var(--ink)' }}>{task.id.toUpperCase()}</span>
      </div>

      <h1 className="sr-only">Task: {task.title}</h1>
      <div className="task-detail-grid">
        <div className="detail-main">
          <div className="card">
            <div className="hstack between gap-2" style={{ marginBottom: 11 }}>
              <div className="hstack gap-2"><StatusBadge status={task.status} /><PriorityBadge priority={task.priority} /><span className="mono" style={{ color: 'var(--faint)' }}>{task.id.toUpperCase()}</span></div>
              <Dropdown trigger={({ toggle }) => <button className="btn btn-sm btn-icon" onClick={toggle} aria-label="Task actions"><MoreHorizontal /></button>}>
                <button className="dropdown-item" onClick={() => { navigator.clipboard?.writeText(task.title); pushToast({ title: 'Task title copied', tone: 'success' }) }}><Copy /> Copy title</button>
                <Link to="/app/tasks/create" className="dropdown-item"><Plus /> New task</Link>
                <div className="dropdown-sep" />
                <button className="dropdown-item danger" onClick={() => setConfirm(true)}><Trash2 /> Delete task</button>
              </Dropdown>
            </div>
            <input
              className="task-title-input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onBlur={() => { if (title.trim() && title !== task.title) { updateTask(task.id, { title: title.trim() }); pushToast({ title: 'Task renamed', tone: 'success' }) } }}
              aria-label="Task title"
            />
            <p className="task-desc" style={{ marginTop: 8 }}>{task.description}</p>
            <div className="hstack gap-1 wrap" style={{ marginTop: 11 }}>{task.labels.map((label) => <span className="tag" key={label}>{label}</span>)}</div>
            <div className="hstack gap-3 wrap" style={{ marginTop: 14, paddingTop: 11, borderTop: '1px solid var(--border)', fontSize: 9, color: 'var(--muted)' }}>
              <span className="hstack gap-1"><CalendarDays size={10} /> Due {new Date(task.dueDate).toLocaleDateString()}</span>
              <span className="hstack gap-1"><Clock3 size={10} /> Created {new Date(task.createdAt).toLocaleDateString()}</span>
              <span className="hstack gap-1"><MessageSquare size={10} /> {task.comments.length} comments</span>
            </div>
          </div>

          <div className="card card-pad">
            <div className="hstack between" style={{ marginBottom: 8 }}><div className="card-title">Checklist</div><span className="mono" style={{ color: 'var(--faint)' }}>{doneChecklist}/{task.checklist.length}</span></div>
            <div className="progress progress-sm" style={{ marginBottom: 10 }}><span style={{ width: `${task.checklist.length ? (doneChecklist / task.checklist.length) * 100 : 0}%` }} /></div>
            <div className="checklist">
              {task.checklist.map((item) => (
                <label className={`checklist-item ${item.done ? 'done' : ''}`} key={item.id}>
                  <input type="checkbox" checked={item.done} onChange={() => toggleChecklistItem(task.id, item.id)} /> <span>{item.label}</span>
                </label>
              ))}
              {task.checklist.length === 0 && <p style={{ fontSize: 10.5, color: 'var(--muted)' }}>No checklist items yet.</p>}
            </div>
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 8 }} onClick={() => updateTask(task.id, { checklist: [...task.checklist, { id: `ch_${Date.now()}`, label: 'New checklist item', done: false }] })}><Plus /> Add item</button>
          </div>

          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 10 }}>Attachments</div>
            {task.attachments.map((attachment) => <div className="attachment-row" key={attachment} style={{ marginBottom: 5 }}><FileText /> <span style={{ marginLeft: 0, color: 'var(--ink)', fontFamily: 'var(--font-ui)', fontSize: 10 }}>{attachment}</span><span>Local demo reference</span></div>)}
            <button className="btn btn-sm" style={{ marginTop: 4 }} onClick={() => updateTask(task.id, { attachments: [...task.attachments, `brief-${task.id}.pdf`] })}><Paperclip /> Attach demo file</button>
          </div>

          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 13 }}>Conversation <span className="tab-count">{task.comments.length}</span></div>
            <div className="comment-list">
              {task.comments.map((item) => {
                const author = teamMembers.find((member) => member.id === item.authorId)
                return (
                  <div className="comment" key={item.id}>
                    <Avatar name={author?.name ?? 'Teammate'} size="sm" />
                    <div className="comment-body"><strong>{author?.name ?? 'Teammate'}</strong><p>{item.body}</p><time>{new Date(item.createdAt).toLocaleString()}</time></div>
                  </div>
                )
              })}
              {task.comments.length === 0 && <p style={{ fontSize: 10.5, color: 'var(--muted)' }}>No comments yet. Start the thread.</p>}
            </div>
            <div className="comment-form">
              <Avatar name={session?.name ?? 'Ayesha Rahman'} size="sm" />
              <input className="input" value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a comment…" onKeyDown={(event) => { if (event.key === 'Enter') submitComment() }} aria-label="New comment" />
              <button className="btn btn-primary btn-sm btn-icon" onClick={submitComment} aria-label="Send comment"><Send /></button>
            </div>
          </div>
        </div>

        <aside className="detail-side">
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 12 }}>Properties</div>
            <div className="side-meta">
              <div className="side-meta-row"><span><Flag size={9} /> Status</span><select className="select" value={task.status} onChange={(event) => updateTask(task.id, { status: event.target.value as typeof task.status })}>{['Backlog', 'Todo', 'In progress', 'Review', 'Done'].map((status) => <option key={status}>{status}</option>)}</select></div>
              <div className="side-meta-row"><span><Flag size={9} /> Priority</span><select className="select" value={task.priority} onChange={(event) => updateTask(task.id, { priority: event.target.value as typeof task.priority })}>{['Low', 'Medium', 'High', 'Urgent'].map((priority) => <option key={priority}>{priority}</option>)}</select></div>
              <div className="side-meta-row"><span><UserRound size={9} /> Assignee</span><select className="select" value={task.assigneeId} onChange={(event) => updateTask(task.id, { assigneeId: event.target.value })}>{teamMembers.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}</select></div>
              <div className="side-meta-row"><span><CheckCircle2 size={9} /> Project</span><select className="select" value={task.projectId} onChange={(event) => updateTask(task.id, { projectId: event.target.value })}>{projects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></div>
              <div className="side-meta-row"><span><CalendarDays size={9} /> Start date</span><input type="date" className="input" value={task.startDate.slice(0, 10)} onChange={(event) => updateTask(task.id, { startDate: event.target.value })} /></div>
              <div className="side-meta-row"><span><CalendarDays size={9} /> Due date</span><input type="date" className="input" value={task.dueDate.slice(0, 10)} onChange={(event) => updateTask(task.id, { dueDate: event.target.value })} /></div>
              <div className="side-meta-row"><span><Tag size={9} /> Labels</span><div className="hstack gap-1 wrap">{task.labels.map((label) => <span className="tag" key={label}>{label}</span>)}<button className="btn btn-ghost btn-sm" onClick={() => updateTask(task.id, { labels: [...task.labels, 'New label'] })}><Plus size={9} /></button></div></div>
            </div>
          </div>
          <div className="card card-pad">
            <div className="card-title">Assignee</div>
            {assignee && <div className="hstack gap-2" style={{ marginTop: 10 }}><Avatar name={assignee.name} size="lg" /><div><strong style={{ fontSize: 11 }}>{assignee.name}</strong><div style={{ fontSize: 9, color: 'var(--muted)' }}>{assignee.title}</div><div className="hstack gap-1" style={{ fontSize: 8, color: 'var(--muted)', marginTop: 3 }}><span className={`dot dot-${assignee.status}`} /> {assignee.status}</div></div></div>}
          </div>
          <div className="card card-pad">
            <div className="card-title">Project</div>
            {project && <><div className="hstack gap-2" style={{ marginTop: 9 }}><span className="project-glyph" style={{ background: project.color, width: 28, height: 28, fontSize: 8 }}>{project.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span><div><strong style={{ fontSize: 10.5 }}>{project.name}</strong><div style={{ fontSize: 8.5, color: 'var(--muted)' }}>{project.status} · {project.progress}% complete</div></div></div><Link to={`/app/projects/${project.id}`} className="btn btn-sm full" style={{ marginTop: 10 }}>Open project</Link></>}
          </div>
        </aside>
      </div>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={() => { deleteTask(task.id); pushToast({ title: 'Task deleted', tone: 'info' }); navigate('/app/tasks') }} title="Delete this task?" body="The task, its comments and checklist will be removed from the local demo workspace." confirmLabel="Delete task" danger />
    </>
  )
}
