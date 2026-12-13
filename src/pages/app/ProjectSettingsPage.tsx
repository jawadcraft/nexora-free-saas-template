import { ArrowLeft, Save, ShieldCheck, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { Avatar } from '../../components/ui/Avatar'
import { ConfirmDialog } from '../../components/ui/Modal'
import { PageHeader } from '../../components/ui/PagePrimitives'

export function ProjectSettingsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { projects, teamMembers, updateProject, deleteProject } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const project = projects.find((item) => item.id === id)
  const [confirm, setConfirm] = useState(false)
  const [form, setForm] = useState(() => project ? {
    name: project.name, description: project.description, status: project.status, priority: project.priority,
    ownerId: project.ownerId, dueDate: project.dueDate, progress: project.progress, memberIds: project.memberIds,
    tags: project.tags.join(', '),
  } : null)
  usePageMeta(project ? `Settings · ${project.name}` : 'Project settings')
  if (!project || !form) return <Navigate to="/app/projects" replace />

  const save = () => {
    if (form.name.trim().length < 3) { pushToast({ title: 'Name is too short', text: 'Give the project a recognizable name.', tone: 'error' }); return }
    updateProject(project.id, {
      ...form,
      name: form.name.trim(),
      progress: Number(form.progress),
      tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      memberIds: [...new Set([form.ownerId, ...form.memberIds])],
    })
    pushToast({ title: 'Project updated', text: 'Changes are saved in this browser.', tone: 'success' })
  }

  const remove = () => {
    deleteProject(project.id)
    pushToast({ title: 'Project deleted', text: 'The demo project was removed.', tone: 'info' })
    navigate('/app/projects')
  }

  return (
    <>
      <PageHeader kicker="Projects / Settings" title="Project settings" subtitle={`${project.name} · configure the record, access and lifecycle.`} actions={<Link to={`/app/projects/${project.id}`} className="btn btn-sm"><ArrowLeft /> Back to project</Link>} />
      <div className="detail-layout">
        <div className="detail-main">
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 14 }}>General</div>
            <div className="form-stack">
              <div className="field"><label className="field-label" htmlFor="ps-name">Project name</label><input id="ps-name" className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div>
              <div className="field"><label className="field-label" htmlFor="ps-desc">Description</label><textarea id="ps-desc" className="textarea" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></div>
              <div className="form-grid">
                <div className="field"><label className="field-label" htmlFor="ps-status">Status</label><select id="ps-status" className="select" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as typeof form.status })}><option>Planning</option><option>Active</option><option>On hold</option><option>Completed</option></select></div>
                <div className="field"><label className="field-label" htmlFor="ps-priority">Priority</label><select id="ps-priority" className="select" value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value as typeof form.priority })}><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select></div>
              </div>
              <div className="form-grid">
                <div className="field"><label className="field-label" htmlFor="ps-owner">Owner</label><select id="ps-owner" className="select" value={form.ownerId} onChange={(event) => setForm({ ...form, ownerId: event.target.value })}>{teamMembers.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}</select></div>
                <div className="field"><label className="field-label" htmlFor="ps-due">Due date</label><input id="ps-due" type="date" className="input" value={form.dueDate.slice(0, 10)} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} /></div>
              </div>
              <div className="field"><label className="field-label" htmlFor="ps-tags">Tags <span className="field-hint">comma separated</span></label><input id="ps-tags" className="input" value={form.tags} onChange={(event) => setForm({ ...form, tags: event.target.value })} /></div>
              <div className="field"><label className="field-label" htmlFor="ps-progress">Progress <span className="field-hint">{form.progress}%</span></label><input id="ps-progress" type="range" min={0} max={100} value={form.progress} onChange={(event) => setForm({ ...form, progress: Number(event.target.value) })} style={{ accentColor: 'var(--accent)' }} /></div>
            </div>
            <div className="hstack gap-2" style={{ justifyContent: 'flex-end', marginTop: 18 }}><Link to={`/app/projects/${project.id}`} className="btn btn-sm">Cancel</Link><button className="btn btn-primary btn-sm" onClick={save}><Save /> Save changes</button></div>
          </div>
          <div className="card card-pad danger-zone" style={{ borderColor: 'color-mix(in srgb, var(--danger) 30%, var(--border))' }}>
            <div className="card-title" style={{ color: 'var(--danger)' }}>Danger zone</div>
            <p style={{ fontSize: 10.5, color: 'var(--muted)', margin: '5px 0 13px' }}>Deleting the project also removes its linked tasks and milestones from this demo. Reset demo data restores the seed.</p>
            <button className="btn btn-danger btn-sm" onClick={() => setConfirm(true)}><Trash2 /> Delete project</button>
          </div>
        </div>
        <aside className="detail-side">
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 9 }}>Members</div>
            {teamMembers.map((member) => (
              <label key={member.id} className="member-row" style={{ cursor: 'pointer' }}>
                <input type="checkbox" checked={form.memberIds.includes(member.id)} onChange={(event) => setForm({ ...form, memberIds: event.target.checked ? [...form.memberIds, member.id] : form.memberIds.filter((id) => id !== member.id) })} style={{ accentColor: 'var(--accent)' }} />
                <Avatar name={member.name} size="sm" /><div className="meta"><strong>{member.name}</strong><span>{member.role}</span></div>
              </label>
            ))}
          </div>
          <div className="card card-pad">
            <div className="hstack gap-2"><ShieldCheck size={15} style={{ color: 'var(--success)' }} /><span className="card-title">Access</span></div>
            <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: 7, lineHeight: 1.5 }}>Visibility and permissions are simulated in this frontend demo. No production authorization is claimed.</p>
          </div>
        </aside>
      </div>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={remove} title="Delete this project?" body="This removes the project, its tasks and milestones from the local workspace." confirmLabel="Delete project" danger />
    </>
  )
}
