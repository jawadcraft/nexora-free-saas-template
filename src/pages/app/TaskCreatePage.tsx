import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, ListPlus } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { Avatar } from '../../components/ui/Avatar'
import { PageHeader } from '../../components/ui/PagePrimitives'

const schema = z.object({
  title: z.string().min(3, 'Give the task a clear title.'),
  description: z.string().min(15, 'A short brief helps (15+ characters).'),
  status: z.enum(['Backlog', 'Todo', 'In progress', 'Review', 'Done']),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']),
  assigneeId: z.string().min(1, 'Choose an assignee.'),
  projectId: z.string().min(1, 'Choose a project.'),
  startDate: z.string().min(1),
  dueDate: z.string().min(1),
  labels: z.string(),
}).refine((data) => new Date(data.dueDate) >= new Date(data.startDate), { path: ['dueDate'], message: 'Due date cannot be before the start date.' })
type Values = z.infer<typeof schema>

export function TaskCreatePage() {
  usePageMeta('Create task', 'Add a task to the NEXORA workspace.')
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { projects, teamMembers, createTask } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      status: (params.get('status') as Values['status']) || 'Todo',
      priority: 'Medium',
      assigneeId: 'tm1',
      projectId: params.get('project') || projects[0]?.id || '',
      startDate: '2026-12-13',
      dueDate: '2026-12-20',
      labels: '',
    },
  })
  const onSubmit = (values: Values) => {
    const created = createTask({
      ...values,
      labels: values.labels.split(',').map((label) => label.trim()).filter(Boolean),
    })
    pushToast({ title: 'Task created', text: `${created.title} is now in the workspace.`, tone: 'success' })
    navigate(`/app/tasks/${created.id}`)
  }
  return (
    <>
      <PageHeader kicker="Tasks / Create" title="Capture a commitment." subtitle="A title, an owner, a date and enough context for the next person to continue." actions={<Link to="/app/tasks" className="btn btn-sm"><ArrowLeft /> Back to tasks</Link>} />
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="detail-layout">
          <div className="detail-main">
            <div className="card card-pad">
              <div className="card-title" style={{ marginBottom: 14 }}>Task details</div>
              <div className="form-stack">
                <div className="field"><label className="field-label" htmlFor="task-title">Title</label><input id="task-title" className="input" placeholder="What needs to happen?" {...register('title')} aria-invalid={Boolean(errors.title)} />{errors.title && <span className="field-error">{errors.title.message}</span>}</div>
                <div className="field"><label className="field-label" htmlFor="task-description">Description</label><textarea id="task-description" className="textarea" placeholder="Context, acceptance notes, links to decisions…" {...register('description')} aria-invalid={Boolean(errors.description)} />{errors.description && <span className="field-error">{errors.description.message}</span>}</div>
                <div className="form-grid">
                  <div className="field"><label className="field-label" htmlFor="task-project">Project</label><select id="task-project" className="select" {...register('projectId')}>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select>{errors.projectId && <span className="field-error">{errors.projectId.message}</span>}</div>
                  <div className="field"><label className="field-label" htmlFor="task-assignee">Assignee</label><select id="task-assignee" className="select" {...register('assigneeId')}>{teamMembers.map((member) => <option key={member.id} value={member.id}>{member.name} · {member.title}</option>)}</select></div>
                </div>
                <div className="form-grid">
                  <div className="field"><label className="field-label" htmlFor="task-status">Status</label><select id="task-status" className="select" {...register('status')}><option>Backlog</option><option>Todo</option><option>In progress</option><option>Review</option><option>Done</option></select></div>
                  <div className="field"><label className="field-label" htmlFor="task-priority">Priority</label><select id="task-priority" className="select" {...register('priority')}><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select></div>
                </div>
                <div className="form-grid">
                  <div className="field"><label className="field-label" htmlFor="task-start">Start date</label><input id="task-start" type="date" className="input" {...register('startDate')} /></div>
                  <div className="field"><label className="field-label" htmlFor="task-due">Due date</label><input id="task-due" type="date" className="input" {...register('dueDate')} />{errors.dueDate && <span className="field-error">{errors.dueDate.message}</span>}</div>
                </div>
                <div className="field"><label className="field-label" htmlFor="task-labels">Labels <span className="field-hint">comma separated</span></label><input id="task-labels" className="input" placeholder="Design, Review, Q1" {...register('labels')} /></div>
              </div>
            </div>
          </div>
          <aside className="detail-side">
            <div className="card card-pad">
              <div className="card-title" style={{ marginBottom: 9 }}>Who is available</div>
              {teamMembers.slice(0, 5).map((member) => <div className="member-row" key={member.id}><Avatar name={member.name} size="sm" /><div className="meta"><strong>{member.name}</strong><span>{member.status} · {member.title}</span></div><span className={`dot dot-${member.status}`} /></div>)}
            </div>
            <div className="card card-pad">
              <div className="hstack gap-2"><ListPlus size={15} style={{ color: 'var(--accent)' }} /><span className="card-title">After you create it</span></div>
              <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: 8, lineHeight: 1.5 }}>The task opens as a full record with a checklist area, comments and a place for attachments. You can change every field from there.</p>
            </div>
            <button className="btn btn-primary btn-lg full" type="submit">Create task <ArrowRight /></button>
          </aside>
        </div>
      </form>
    </>
  )
}
