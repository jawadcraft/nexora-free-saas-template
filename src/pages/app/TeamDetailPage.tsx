import { ArrowLeft, Check, Clock3, Mail, MapPin, Pencil, ShieldCheck, Trash2, UserCheck } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { Avatar } from '../../components/ui/Avatar'
import { PriorityBadge, Progress, StatusBadge } from '../../components/ui/Badge'
import { ConfirmDialog, Modal } from '../../components/ui/Modal'

const tooltipStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 10, color: 'var(--ink)' }

export function TeamDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { teamMembers, tasks, projects, activities, updateMember, removeMember } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const member = teamMembers.find((item) => item.id === id)
  const [confirm, setConfirm] = useState(false)
  const [edit, setEdit] = useState(false)
  const [form, setForm] = useState({ role: member?.role ?? 'Member', status: member?.status ?? 'offline', title: member?.title ?? '' })
  usePageMeta(member?.name ?? 'Team member')

  if (!member) return <Navigate to="/app/team" replace />
  const memberTasks = tasks.filter((task) => task.assigneeId === member.id)
  const openTasks = memberTasks.filter((task) => task.status !== 'Done')
  const workload = projects.map((project) => ({ name: project.name.split(' ')[0], tasks: memberTasks.filter((task) => task.projectId === project.id).length })).filter((item) => item.tasks > 0)
  const memberActivity = activities.filter((item) => item.actorId === member.id)

  const save = () => {
    updateMember(member.id, form)
    pushToast({ title: 'Member updated', text: 'Role, status and title saved locally.', tone: 'success' })
    setEdit(false)
  }
  const accept = () => { updateMember(member.id, { invited: false, status: 'online' }); pushToast({ title: 'Invitation accepted', text: `${member.name} is now active in the demo.`, tone: 'success' }) }
  const remove = () => { removeMember(member.id); pushToast({ title: 'Member removed', tone: 'info' }); navigate('/app/team') }

  return (
    <>
      <div className="hstack gap-2" style={{ marginBottom: 12, fontSize: 10.5, color: 'var(--muted)' }}><Link to="/app/team" className="hstack gap-1" style={{ color: 'var(--muted)' }}><ArrowLeft size={12} /> Team</Link><span>/</span><span style={{ color: 'var(--ink)' }}>{member.name}</span></div>
      <div className="detail-hero">
        <div className="detail-hero-main">
          <Avatar name={member.name} size="xl" />
          <div>
            <div className="hstack gap-2 wrap"><h1>{member.name}</h1><span className={`badge ${member.role === 'Owner' ? 'badge-accent' : 'badge-outline'} no-dot`}>{member.role}</span>{member.invited && <span className="badge badge-warning">Invite pending</span>}</div>
            <p>{member.title} · {member.email}</p>
            <div className="detail-meta"><span><span className={`dot dot-${member.status}`} /> {member.status}</span><span><MapPin /> {member.timezone}</span><span><Clock3 /> Joined {new Date(member.joinedAt).toLocaleDateString()}</span></div>
          </div>
        </div>
        <div className="detail-hero-actions">
          {member.invited && <button className="btn btn-sm btn-primary" onClick={accept}><UserCheck /> Accept invite</button>}
          <button className="btn btn-sm" onClick={() => setEdit(true)}><Pencil /> Edit</button>
          <button className="btn btn-sm btn-danger" onClick={() => setConfirm(true)}><Trash2 /> Remove</button>
        </div>
      </div>
      <div className="detail-layout">
        <div className="detail-main">
          <div className="detail-stat-row">
            <div className="detail-stat"><span>Open tasks</span><strong>{openTasks.length}</strong><span style={{ fontSize: 8 }}>assigned now</span></div>
            <div className="detail-stat"><span>Completed</span><strong>{memberTasks.length - openTasks.length}</strong><span style={{ fontSize: 8 }}>all time</span></div>
            <div className="detail-stat"><span>Projects</span><strong>{new Set(memberTasks.map((task) => task.projectId)).size}</strong><span style={{ fontSize: 8 }}>involved</span></div>
            <div className="detail-stat"><span>Completion</span><strong>{memberTasks.length ? Math.round(((memberTasks.length - openTasks.length) / memberTasks.length) * 100) : 0}%</strong><Progress value={memberTasks.length ? ((memberTasks.length - openTasks.length) / memberTasks.length) * 100 : 0} className="progress-sm" /></div>
          </div>
          <div className="card chart-card">
            <div className="card-header"><div><div className="card-title">Workload by project</div><div className="card-sub">Assigned tasks across the workspace</div></div><span className="badge badge-outline no-dot">{workload.reduce((sum, item) => sum + item.tasks, 0)} total</span></div>
            <div className="card-body">
              {workload.length === 0 ? <p style={{ fontSize: 11, color: 'var(--muted)' }}>No assigned tasks yet.</p> : (
                <ResponsiveContainer width="100%" height={190}>
                  <BarChart data={workload} margin={{ top: 8, right: 5, left: -28, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 8 }} allowDecimals={false} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="tasks" fill="var(--accent)" radius={[4, 4, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div><div className="card-title">Assigned tasks</div><div className="card-sub">{openTasks.length} open · {memberTasks.length} total</div></div><Link to={`/app/tasks?assignee=${member.id}`} className="section-link" style={{ fontSize: 10 }}>Open task view</Link></div>
            <div className="card-body" style={{ padding: 0 }}>
              {memberTasks.slice(0, 6).map((task) => (
                <div className="task-row" key={task.id}>
                  <span className={`task-check ${task.status === 'Done' ? 'done' : ''}`}>{task.status === 'Done' ? <Check /> : null}</span>
                  <div className="task-main"><Link to={`/app/tasks/${task.id}`}>{task.title}</Link><div className="task-sub"><span>{projects.find((project) => project.id === task.projectId)?.name}</span><i /><span>{task.status}</span></div></div>
                  <PriorityBadge priority={task.priority} /><StatusBadge status={task.status} />
                </div>
              ))}
              {memberTasks.length === 0 && <p style={{ padding: 20, fontSize: 11, color: 'var(--muted)' }}>No tasks assigned.</p>}
            </div>
          </div>
        </div>
        <aside className="detail-side">
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 10 }}>Profile</div>
            <div className="side-meta">
              <div className="side-meta-row"><span>Email</span><strong style={{ fontSize: 10.5 }} className="hstack gap-1"><Mail size={11} /> {member.email}</strong></div>
              <div className="side-meta-row"><span>Role</span><strong style={{ fontSize: 10.5 }}>{member.role}</strong></div>
              <div className="side-meta-row"><span>Timezone</span><strong style={{ fontSize: 10.5 }}>{member.timezone}</strong></div>
              <div className="side-meta-row"><span>Language</span><strong style={{ fontSize: 10.5 }}>{member.language}</strong></div>
            </div>
            <div className="hstack gap-1 wrap" style={{ marginTop: 12 }}>{member.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
          </div>
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 7 }}>Permissions</div>
            <div className="permission-grid">{member.permissions.map((permission) => <div className="permission-item" key={permission}><ShieldCheck /> {permission}</div>)}</div>
            <p style={{ fontSize: 9, color: 'var(--faint)', marginTop: 8 }}>Simulated role controls, not production authorization.</p>
          </div>
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 8 }}>Recent activity</div>
            {memberActivity.length === 0 ? <p style={{ fontSize: 10, color: 'var(--muted)' }}>No recent activity in the feed.</p> : <div className="timeline">{memberActivity.slice(0, 4).map((item) => <div className="timeline-item" key={item.id}><p>{item.action} <strong>{item.target}</strong></p><time>{new Date(item.createdAt).toLocaleDateString()}</time></div>)}</div>}
          </div>
        </aside>
      </div>
      <Modal open={edit} onClose={() => setEdit(false)} title="Edit member" subtitle="Changes are local to this demo workspace." footer={<><button className="btn btn-ghost" onClick={() => setEdit(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Save member</button></>}>
        <div className="form-stack">
          <div className="field"><label className="field-label" htmlFor="member-title">Job title</label><input id="member-title" className="input" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></div>
          <div className="form-grid">
            <div className="field"><label className="field-label" htmlFor="member-role">Role</label><select id="member-role" className="select" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value as typeof form.role })}>{['Owner', 'Admin', 'Manager', 'Member', 'Viewer'].map((item) => <option key={item}>{item}</option>)}</select></div>
            <div className="field"><label className="field-label" htmlFor="member-status">Status</label><select id="member-status" className="select" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as typeof form.status })}><option value="online">Online</option><option value="away">Away</option><option value="offline">Offline</option></select></div>
          </div>
        </div>
      </Modal>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={remove} title="Remove this member?" body={`${member.name} will be removed from the demo workspace. Assigned tasks remain in the project but become unassigned in the interface.`} confirmLabel="Remove member" danger />
    </>
  )
}
