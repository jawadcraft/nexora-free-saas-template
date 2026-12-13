import { CalendarDays, GripVertical, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { Task, TaskStatus } from '../../types'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { Avatar } from '../ui/Avatar'
import { PriorityBadge } from '../ui/Badge'

const columns: { status: TaskStatus; color: string }[] = [
  { status: 'Backlog', color: 'var(--faint)' },
  { status: 'Todo', color: 'var(--warning)' },
  { status: 'In progress', color: 'var(--accent)' },
  { status: 'Review', color: 'var(--info)' },
  { status: 'Done', color: 'var(--success)' },
]

export function TaskBoard({ tasks, compact = false }: { tasks: Task[]; compact?: boolean }) {
  const { updateTask, teamMembers, projects } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const navigate = useNavigate()
  const [dragging, setDragging] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState<TaskStatus | null>(null)

  const drop = (status: TaskStatus) => {
    if (!dragging) return
    const task = tasks.find((item) => item.id === dragging)
    if (task && task.status !== status) {
      updateTask(task.id, { status })
      pushToast({ title: 'Task moved', text: `${task.title} → ${status}`, tone: 'success' })
    }
    setDragging(null)
    setDragOver(null)
  }

  return (
    <div className="kanban" style={compact ? { gridTemplateColumns: 'repeat(5, minmax(175px, 1fr))' } : undefined}>
      {columns.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.status)
        return (
          <section
            className={`kanban-col ${dragOver === column.status ? 'drag-over' : ''}`}
            key={column.status}
            onDragOver={(event) => { event.preventDefault(); setDragOver(column.status) }}
            onDragLeave={() => setDragOver((value) => value === column.status ? null : value)}
            onDrop={() => drop(column.status)}
            aria-label={`${column.status} column`}
          >
            <div className="kanban-col-head">
              <span className="dot" style={{ background: column.color }} />
              <strong>{column.status}</strong>
              <span>{columnTasks.length}</span>
            </div>
            <div className="kanban-cards">
              {columnTasks.map((task) => {
                const assignee = teamMembers.find((member) => member.id === task.assigneeId)
                const project = projects.find((item) => item.id === task.projectId)
                return (
                  <article
                    className={`kanban-card ${dragging === task.id ? 'dragging' : ''}`}
                    key={task.id}
                    draggable
                    onDragStart={() => setDragging(task.id)}
                    onDragEnd={() => { setDragging(null); setDragOver(null) }}
                  >
                    <div className="kc-top">
                      <h4><Link to={`/app/tasks/${task.id}`}>{task.title}</Link></h4>
                      <GripVertical size={11} style={{ color: 'var(--faint)', flex: 'none' }} />
                    </div>
                    <p>{project?.name}</p>
                    <div className="kc-meta">
                      <PriorityBadge priority={task.priority} />
                      <span className="kc-due"><CalendarDays /> {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                      {assignee && <Avatar name={assignee.name} size="sm" />}
                    </div>
                  </article>
                )
              })}
              {columnTasks.length === 0 && <div style={{ padding: '18px 8px', textAlign: 'center', fontSize: 9, color: 'var(--faint)' }}>Drop a task here</div>}
            </div>
            <button className="kanban-add" onClick={() => navigate(`/app/tasks/create?status=${encodeURIComponent(column.status)}`)}><Plus size={10} /> Add task</button>
          </section>
        )
      })}
    </div>
  )
}
