import {
  ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, FileText, FolderOpen,
  MoreHorizontal, Pencil, Plus, Settings, Target, Trash2, Users,
} from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { Avatar } from '../../components/ui/Avatar'
import { PriorityBadge, Progress, StatusBadge } from '../../components/ui/Badge'
import { ConfirmDialog } from '../../components/ui/Modal'
import { Dropdown } from '../../components/ui/Dropdown'

const tabs = ['Overview', 'Tasks', 'Team', 'Files', 'Milestones', 'Activity'] as const
type Tab = typeof tabs[number]

export function ProjectDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { projects, tasks, teamMembers, files, activities, milestones, deleteProject } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [tab, setTab] = useState<Tab>('Overview')
  const [confirm, setConfirm] = useState(false)
  const project = projects.find((item) => item.id === id)
  usePageMeta(project?.name ?? 'Project', project?.description)

  if (!project) return <Navigate to="/app/projects" replace />
  const members = teamMembers.filter((member) => project.memberIds.includes(member.id))
  const owner = teamMembers.find((member) => member.id === project.ownerId)
  const projectTasks = tasks.filter((task) => task.projectId === project.id)
  const done = projectTasks.filter((task) => task.status === 'Done').length
  const projectMilestones = milestones.filter((item) => item.projectId === project.id)
  const projectFiles = files.filter((file) => file.folder.toLowerCase().includes(project.name.toLowerCase().split(' ')[0]))

  const remove = () => {
    deleteProject(project.id)
    pushToast({ title: 'Project deleted', text: `${project.name} and its linked tasks were removed from the demo.`, tone: 'info' })
    navigate('/app/projects')
  }

  return (
    <>
      <div className="hstack gap-2" style={{ marginBottom: 12, fontSize: 10.5, color: 'var(--muted)' }}>
        <Link to="/app/projects" className="hstack gap-1" style={{ color: 'var(--muted)' }}><ArrowLeft size={12} /> Projects</Link>
        <span>/</span><span style={{ color: 'var(--ink)' }}>{project.name}</span>
      </div>
      <div className="detail-hero">
        <div className="detail-hero-main">
          <span className="detail-glyph" style={{ background: project.color }}>{project.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
          <div>
            <div className="hstack gap-2 wrap"><h1>{project.name}</h1><StatusBadge status={project.status} /><PriorityBadge priority={project.priority} /></div>
            <p>{project.description}</p>
            <div className="detail-meta">
              <span><CalendarDays /> {new Date(project.startDate).toLocaleDateString()} → {new Date(project.dueDate).toLocaleDateString()}</span>
              <span><Users /> {members.length} members</span>
              <span><CheckCircle2 /> {done}/{projectTasks.length} tasks done</span>
            </div>
          </div>
        </div>
        <div className="detail-hero-actions">
          <Link to={`/app/tasks/create?project=${project.id}`} className="btn btn-sm"><Plus /> Task</Link>
          <Link to={`/app/projects/${project.id}/settings`} className="btn btn-sm"><Settings /> Settings</Link>
          <Dropdown trigger={({ toggle }) => <button className="btn btn-sm btn-icon" onClick={toggle} aria-label="Project actions"><MoreHorizontal /></button>}>
            <Link className="dropdown-item" to={`/app/projects/${project.id}/settings`}><Pencil /> Edit project</Link>
            <button className="dropdown-item"><FileText /> Export summary</button>
            <div className="dropdown-sep" />
            <button className="dropdown-item danger" onClick={() => setConfirm(true)}><Trash2 /> Delete project</button>
          </Dropdown>
        </div>
      </div>

      <div className="tabs detail-tabs" role="tablist" aria-label="Project sections">
        {tabs.map((item) => <button key={item} className="tab" role="tab" aria-selected={tab === item} onClick={() => setTab(item)}>{item}{item === 'Tasks' && <span className="tab-count">{projectTasks.length}</span>}{item === 'Team' && <span className="tab-count">{members.length}</span>}</button>)}
      </div>

      <div className="detail-tab-content">
        {tab === 'Overview' && (
          <div className="detail-layout">
            <div className="detail-main">
              <div className="detail-stat-row">
                <div className="detail-stat"><span>Progress</span><strong>{project.progress}%</strong><Progress value={project.progress} className="progress-sm" /></div>
                <div className="detail-stat"><span>Open tasks</span><strong>{projectTasks.length - done}</strong><span style={{ fontSize: 8 }}>of {projectTasks.length}</span></div>
                <div className="detail-stat"><span>Milestones</span><strong>{projectMilestones.filter((m) => m.done).length}/{projectMilestones.length}</strong><span style={{ fontSize: 8 }}>complete</span></div>
                <div className="detail-stat"><span>Owner</span><strong style={{ fontSize: 14 }}>{owner?.name.split(' ')[0] ?? 'Unassigned'}</strong><span style={{ fontSize: 8 }}>{owner?.title}</span></div>
              </div>
              <div className="card card-pad">
                <div className="card-title" style={{ marginBottom: 10 }}>Project brief</div>
                <p className="task-desc">{project.description}</p>
                <div className="hstack gap-1 wrap" style={{ marginTop: 13 }}>{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              </div>
              <div className="card">
                <div className="card-header"><div><div className="card-title">Recent tasks</div><div className="card-sub">The next work in this project</div></div><Link to={`/app/tasks?project=${project.id}`} className="section-link" style={{ fontSize: 10 }}>All tasks <ArrowRight size={11} /></Link></div>
                <div className="card-body" style={{ padding: 0 }}>
                  <div className="task-list">
                    {projectTasks.slice(0, 4).map((task) => {
                      const assignee = teamMembers.find((member) => member.id === task.assigneeId)
                      return (
                        <div className="task-row" key={task.id}>
                          <span className={`task-check ${task.status === 'Done' ? 'done' : ''}`}>{task.status === 'Done' ? <CheckCircle2 /> : null}</span>
                          <div className="task-main"><Link to={`/app/tasks/${task.id}`}>{task.title}</Link><div className="task-sub"><span>{task.status}</span><i /><span>{assignee?.name}</span></div></div>
                          <PriorityBadge priority={task.priority} />{assignee && <Avatar name={assignee.name} size="sm" />}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
            <aside className="detail-side">
              <div className="card card-pad">
                <div className="hstack between"><div className="card-title">Team</div><Link to="/app/team" className="section-link" style={{ fontSize: 9 }}>Manage</Link></div>
                <div className="member-list" style={{ marginTop: 6 }}>{members.map((member) => <div className="member-row" key={member.id}><Avatar name={member.name} size="sm" /><div className="meta"><strong>{member.name}</strong><span>{member.title}</span></div><span className={`dot dot-${member.status}`} /></div>)}</div>
              </div>
              <div className="card card-pad">
                <div className="hstack between"><div className="card-title">Milestones</div><Target size={14} style={{ color: 'var(--muted)' }} /></div>
                <div className="milestone-list" style={{ marginTop: 6 }}>
                  {projectMilestones.length === 0 && <p style={{ fontSize: 10, color: 'var(--muted)' }}>No milestones yet.</p>}
                  {projectMilestones.map((milestone) => <div className={`milestone-row ${milestone.done ? 'done' : ''}`} key={milestone.id}><span className="milestone-check"><CheckCircle2 /></span><strong>{milestone.title}</strong><span>{new Date(milestone.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span></div>)}
                </div>
              </div>
              <div className="card card-pad">
                <div className="card-title">Dates</div>
                <div className="side-meta" style={{ marginTop: 9 }}>
                  <div className="side-meta-row"><span>Started</span><strong style={{ fontSize: 11 }}>{new Date(project.startDate).toLocaleDateString()}</strong></div>
                  <div className="side-meta-row"><span>Due</span><strong style={{ fontSize: 11 }}>{new Date(project.dueDate).toLocaleDateString()}</strong></div>
                  <div className="side-meta-row"><span>Created</span><strong style={{ fontSize: 11 }}>{new Date(project.createdAt).toLocaleDateString()}</strong></div>
                </div>
              </div>
            </aside>
          </div>
        )}
        {tab === 'Tasks' && (
          <div className="card">
            <div className="card-header"><div><div className="card-title">All project tasks</div><div className="card-sub">{done} done · {projectTasks.length - done} open</div></div><Link to={`/app/tasks/create?project=${project.id}`} className="btn btn-sm btn-primary"><Plus /> New task</Link></div>
            <div className="card-body" style={{ padding: 0 }}>
              {projectTasks.length === 0 ? <div className="empty-state"><div className="empty-title">No tasks yet.</div><p className="empty-text">Add the first commitment to this project.</p><Link to={`/app/tasks/create?project=${project.id}`} className="btn btn-sm">Create task</Link></div> : (
                <div className="task-list">{projectTasks.map((task) => {
                  const assignee = teamMembers.find((m) => m.id === task.assigneeId)
                  return <div className="task-row" key={task.id}><span className={`task-check ${task.status === 'Done' ? 'done' : ''}`}>{task.status === 'Done' ? <CheckCircle2 /> : null}</span><div className="task-main"><Link to={`/app/tasks/${task.id}`}>{task.title}</Link><div className="task-sub"><span>{task.status}</span><i /><span>{assignee?.name}</span><i /><span>{task.labels.join(', ')}</span></div></div><PriorityBadge priority={task.priority} /><span className="task-due">{new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>{assignee && <Avatar name={assignee.name} size="sm" />}</div>
                })}</div>
              )}
            </div>
          </div>
        )}
        {tab === 'Team' && (
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 10 }}>Project team</div>
            <div className="grid-2">{members.map((member) => <div className="member-row" key={member.id} style={{ padding: 10, border: '1px solid var(--border)', borderRadius: 7 }}><Avatar name={member.name} /><div className="meta"><strong>{member.name}</strong><span>{member.title} · {member.role}</span></div><span className={`dot dot-${member.status}`} /></div>)}</div>
          </div>
        )}
        {tab === 'Files' && (
          <div className="card card-pad">
            <div className="hstack between" style={{ marginBottom: 10 }}><div className="card-title">Project files</div><Link to="/app/files" className="btn btn-sm"><FolderOpen /> Open file manager</Link></div>
            {projectFiles.length === 0 ? <p style={{ fontSize: 11, color: 'var(--muted)' }}>No files are linked to this project yet. The file manager has {files.length} demo assets.</p> : projectFiles.map((file) => <div className="attachment-row" key={file.id} style={{ marginBottom: 5 }}><FileText /><span style={{ marginLeft: 0, color: 'var(--ink)', fontFamily: 'var(--font-ui)', fontSize: 10 }}>{file.name}</span><span>{file.kind} · {file.ownerId}</span></div>)}
          </div>
        )}
        {tab === 'Milestones' && (
          <div className="card card-pad">
            <div className="hstack between" style={{ marginBottom: 10 }}><div className="card-title">Project milestones</div><button className="btn btn-sm"><Plus /> Milestone</button></div>
            {projectMilestones.map((milestone) => <div className={`milestone-row ${milestone.done ? 'done' : ''}`} key={milestone.id} style={{ padding: 11 }}><span className="milestone-check"><CheckCircle2 /></span><strong>{milestone.title}</strong><StatusBadge status={milestone.done ? 'Completed' : 'Planning'} /><span>{new Date(milestone.dueDate).toLocaleDateString()}</span></div>)}
          </div>
        )}
        {tab === 'Activity' && (
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 12 }}>Project activity</div>
            <div className="timeline">{activities.slice(0, 8).map((item) => <div className="timeline-item" key={item.id}><p><strong>{teamMembers.find((m) => m.id === item.actorId)?.name ?? 'Teammate'}</strong> {item.action} <strong>{item.target}</strong></p><time>{new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: 'numeric' })}</time></div>)}</div>
          </div>
        )}
      </div>

      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={remove} title="Delete this project?" body={`${project.name} and its ${projectTasks.length} linked tasks will be removed from this demo. You can restore everything with Reset demo data.`} confirmLabel="Delete project" danger />
    </>
  )
}
