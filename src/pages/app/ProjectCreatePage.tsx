import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, FolderPlus, Users } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { Avatar } from '../../components/ui/Avatar'
import { PageHeader } from '../../components/ui/PagePrimitives'

const schema = z.object({
  name: z.string().min(3, 'Give the project a name.'),
  description: z.string().min(20, 'A short brief helps (20+ characters).'),
  ownerId: z.string().min(1),
  status: z.enum(['Planning', 'Active', 'On hold', 'Completed']),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']),
  startDate: z.string().min(1, 'Choose a start date.'),
  dueDate: z.string().min(1, 'Choose a due date.'),
  tags: z.string(),
  memberIds: z.array(z.string()),
}).refine((data) => new Date(data.dueDate) > new Date(data.startDate), { path: ['dueDate'], message: 'The due date must be after the start date.' })
type Values = z.infer<typeof schema>

const colors = ['#4f5b50', '#687266', '#a17c4a', '#a45b4d', '#596b78', '#65776c']

export function ProjectCreatePage() {
  usePageMeta('Create project', 'Create a project in the NEXORA demo workspace.')
  const navigate = useNavigate()
  const { teamMembers, createProject } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { ownerId: 'tm1', status: 'Planning', priority: 'Medium', startDate: '2026-12-13', dueDate: '2027-01-31', tags: '', memberIds: ['tm1'] },
  })
  const ownerId = watch('ownerId')

  const onSubmit = (values: Values) => {
    const created = createProject({
      name: values.name, description: values.description, ownerId: values.ownerId,
      memberIds: [...new Set([ownerId, ...values.memberIds])],
      status: values.status, priority: values.priority, progress: 0,
      startDate: values.startDate, dueDate: values.dueDate,
      tags: values.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      color: colors[Math.floor(Math.random() * colors.length)],
    })
    pushToast({ title: 'Project created', text: `${created.name} is now in the workspace.`, tone: 'success' })
    navigate(`/app/projects/${created.id}`)
  }

  return (
    <>
      <PageHeader kicker="Projects / Create" title="Start a new project." subtitle="Give the outcome a name, an owner and enough shape to be useful on day one." actions={<Link to="/app/projects" className="btn btn-sm"><ArrowLeft /> Back to projects</Link>} />
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="detail-layout">
          <div className="detail-main">
            <div className="card card-pad">
              <div className="card-title" style={{ marginBottom: 14 }}>Project brief</div>
              <div className="form-stack">
                <div className="field">
                  <label className="field-label" htmlFor="project-name">Project name</label>
                  <input id="project-name" className="input" placeholder="e.g. Atlas Rebrand" {...register('name')} aria-invalid={Boolean(errors.name)} />
                  {errors.name && <span className="field-error">{errors.name.message}</span>}
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="project-description">Description</label>
                  <textarea id="project-description" className="textarea" placeholder="What is this project for? What does done look like?" {...register('description')} aria-invalid={Boolean(errors.description)} />
                  {errors.description && <span className="field-error">{errors.description.message}</span>}
                </div>
                <div className="form-grid">
                  <div className="field"><label className="field-label" htmlFor="project-start">Start date</label><input id="project-start" type="date" className="input" {...register('startDate')} />{errors.startDate && <span className="field-error">{errors.startDate.message}</span>}</div>
                  <div className="field"><label className="field-label" htmlFor="project-due">Due date</label><input id="project-due" type="date" className="input" {...register('dueDate')} />{errors.dueDate && <span className="field-error">{errors.dueDate.message}</span>}</div>
                </div>
                <div className="form-grid">
                  <div className="field"><label className="field-label" htmlFor="project-status">Status</label><select id="project-status" className="select" {...register('status')}><option>Planning</option><option>Active</option><option>On hold</option><option>Completed</option></select></div>
                  <div className="field"><label className="field-label" htmlFor="project-priority">Priority</label><select id="project-priority" className="select" {...register('priority')}><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select></div>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="project-tags">Tags <span className="field-hint">comma separated</span></label>
                  <input id="project-tags" className="input" placeholder="Product, Research, Q1" {...register('tags')} />
                </div>
              </div>
            </div>
            <div className="card card-pad">
              <div className="card-title" style={{ marginBottom: 5 }}>Team members</div>
              <p style={{ fontSize: 10.5, color: 'var(--muted)', marginBottom: 13 }}>The owner is always included. Add anyone who should see the project in their workspace.</p>
              <div className="grid-2">
                {teamMembers.map((member) => (
                  <label key={member.id} className="permission-item" style={{ cursor: 'pointer' }}>
                    <input type="checkbox" value={member.id} {...register('memberIds')} />
                    <Avatar name={member.name} size="sm" /> <span style={{ flex: 1 }}>{member.name}<br /><span style={{ fontSize: 8, color: 'var(--muted)' }}>{member.title}</span></span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <aside className="detail-side">
            <div className="card card-pad">
              <div className="card-title">Owner</div>
              <div className="member-list" style={{ marginTop: 7 }}>
                {teamMembers.slice(0, 4).map((member) => (
                  <button key={member.id} className={`member-row ${ownerId === member.id ? 'selected' : ''}`} style={{ width: '100%', textAlign: 'left' }} onClick={() => setValue('ownerId', member.id)}>
                    <Avatar name={member.name} size="sm" /><div className="meta"><strong>{member.name}</strong><span>{member.title}</span></div>{ownerId === member.id && <span className="dot dot-accent" />}
                  </button>
                ))}
              </div>
            </div>
            <div className="card card-pad">
              <div className="hstack gap-2"><FolderPlus size={15} style={{ color: 'var(--accent)' }} /><span className="card-title">What happens next</span></div>
              <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: 8, lineHeight: 1.55 }}>The project opens with an overview, an empty task list and a settings page. Add tasks from the project or the global task view.</p>
              <div className="hstack gap-1" style={{ marginTop: 10, fontSize: 9, color: 'var(--muted)' }}><Users size={11} /> Shared with the workspace</div>
            </div>
            <button className="btn btn-primary btn-lg full" type="submit">Create project <ArrowRight /></button>
          </aside>
        </div>
      </form>
    </>
  )
}
