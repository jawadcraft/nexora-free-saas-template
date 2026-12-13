import { Mail, Plus, Search, ShieldCheck, UserPlus, Users } from 'lucide-react'
import { useMemo, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import type { TeamMember } from '../../types'
import { Avatar } from '../../components/ui/Avatar'
import { Modal } from '../../components/ui/Modal'
import { EmptyState, PageHeader } from '../../components/ui/PagePrimitives'

export function TeamPage() {
  usePageMeta('Team', 'People, roles, workload and invitations in the NEXORA workspace.')
  const { teamMembers, tasks, addMember } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('All')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<{ name: string; email: string; title: string; role: TeamMember['role']; status: TeamMember['status'] }>({ name: '', email: '', title: 'Product Designer', role: 'Member', status: 'offline' })

  const filtered = useMemo(() => teamMembers.filter((member) => {
    const term = query.trim().toLowerCase()
    return (!term || `${member.name} ${member.email} ${member.title}`.toLowerCase().includes(term)) && (role === 'All' || member.role === role)
  }), [teamMembers, query, role])

  const invite = () => {
    if (form.name.trim().length < 2 || !form.email.includes('@')) { pushToast({ title: 'Check the details', text: 'A name and valid email are required.', tone: 'error' }); return }
    addMember({
      name: form.name.trim(), email: form.email.trim(), title: form.title, role: form.role, status: form.status,
      avatar: form.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase(), timezone: 'UTC',
      language: 'English (US)', skills: ['New member'], permissions: ['Projects', 'Tasks'], invited: true,
    })
    pushToast({ title: 'Invitation created', text: `${form.name} appears as invite pending. No email was sent.`, tone: 'success' })
    setOpen(false)
    setForm({ name: '', email: '', title: 'Product Designer', role: 'Member', status: 'offline' })
  }

  const online = teamMembers.filter((member) => member.status === 'online').length
  const pending = teamMembers.filter((member) => member.invited).length
  return (
    <>
      <PageHeader kicker="Workspace / Team" title="Team" subtitle="Who is here, what they carry and what they can see. Invitations are simulated records, not emails." actions={<button className="btn btn-primary btn-sm" onClick={() => setOpen(true)}><UserPlus /> Invite member</button>} />
      <div className="stat-grid" style={{ marginBottom: 14 }}>
        {[[Users, 'Members', teamMembers.length, 'in this workspace'], [Users, 'Online now', online, 'right now'], [Mail, 'Pending invites', pending, 'simulated'], [ShieldCheck, 'Roles in use', new Set(teamMembers.map((member) => member.role)).size, 'Owner → Viewer']].map(([Icon, label, value, note]) => {
          const Component = Icon as typeof Users
          return <div className="stat-card" key={label as string} style={{ '--stat-color': 'var(--accent)' } as CSSProperties}><div className="stat-label"><Component />{label as string}</div><div className="stat-value">{value as number}</div><div className="stat-meta">{note as string}</div></div>
        })}
      </div>
      <div className="toolbar">
        <div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Search people…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search team" /></div>
        <select className="select" value={role} onChange={(event) => setRole(event.target.value)} aria-label="Filter by role"><option>All</option>{['Owner', 'Admin', 'Manager', 'Member', 'Viewer'].map((item) => <option key={item}>{item}</option>)}</select>
        <span className="toolbar-spacer" /><span style={{ fontSize: 9.5, color: 'var(--muted)' }}>{filtered.length} people · 8 seeded profiles</span>
      </div>
      {filtered.length === 0 ? <div className="card"><EmptyState title="No one matches." text="Try another name or role." action={<button className="btn btn-sm" onClick={() => { setQuery(''); setRole('All') }}>Clear filters</button>} /></div> : (
        <div className="team-grid">
          {filtered.map((member) => {
            const openTasks = tasks.filter((task) => task.assigneeId === member.id && task.status !== 'Done').length
            return (
              <article className="member-card" key={member.id}>
                <div className="member-card-head">
                  <Avatar name={member.name} size="lg" />
                  <div className="vstack gap-1" style={{ alignItems: 'flex-end' }}>
                    <span className={`badge ${member.role === 'Owner' ? 'badge-accent' : member.role === 'Admin' ? 'badge-warning' : 'badge-outline'} no-dot`} style={{ fontSize: 7 }}>{member.role}</span>
                    <span className="hstack gap-1" style={{ fontSize: 8, color: 'var(--muted)' }}><span className={`dot dot-${member.status}`} /> {member.status}</span>
                  </div>
                </div>
                <h3><Link to={`/app/team/${member.id}`}>{member.name}</Link></h3>
                <div className="role">{member.title}</div>
                {member.invited && <span className="chip chip-warning" style={{ marginTop: 5 }}>Invite pending</span>}
                <div className="member-tags">{member.skills.slice(0, 2).map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
                <div className="member-foot"><span>{openTasks} open tasks</span><span>{member.timezone.split('/')[1]?.replaceAll('_', ' ') ?? member.timezone}</span></div>
              </article>
            )
          })}
        </div>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="Invite a teammate" subtitle="This creates a pending local invitation. No email is sent." footer={<><button className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={invite}><Plus /> Create invitation</button></>}>
        <div className="form-stack">
          <div className="form-grid">
            <div className="field"><label className="field-label" htmlFor="invite-name">Full name</label><input id="invite-name" className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Nadia Omar" /></div>
            <div className="field"><label className="field-label" htmlFor="invite-email">Email</label><input id="invite-email" className="input" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="nadia@company.com" /></div>
          </div>
          <div className="form-grid">
            <div className="field"><label className="field-label" htmlFor="invite-title">Job title</label><input id="invite-title" className="input" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></div>
            <div className="field"><label className="field-label" htmlFor="invite-role">Role</label><select id="invite-role" className="select" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value as typeof form.role })}>{['Admin', 'Manager', 'Member', 'Viewer'].map((item) => <option key={item}>{item}</option>)}</select></div>
          </div>
          <div className="panel-flat" style={{ padding: 12, fontSize: 10, color: 'var(--muted)' }}><ShieldCheck size={12} style={{ display: 'inline', marginRight: 5, color: 'var(--success)' }} /> Roles in this demo change the interface, not real authorization. The invitation is stored in your browser.</div>
        </div>
      </Modal>
    </>
  )
}
