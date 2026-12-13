import { ArrowLeft, Building2, CalendarDays, CheckCircle2, DollarSign, Mail, MessageSquare, Pencil, Phone, Plus, Trash2, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import type { Customer } from '../../types'
import { formatPkr, formatPkrCompact } from '../../utils/currency'
import { Avatar } from '../../components/ui/Avatar'
import { StatusBadge } from '../../components/ui/Badge'
import { ConfirmDialog, Modal } from '../../components/ui/Modal'

export function CustomerDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { customers, teamMembers, projects, updateCustomer, deleteCustomer } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const customer = customers.find((item) => item.id === id)
  const [confirm, setConfirm] = useState(false)
  const [edit, setEdit] = useState(false)
  const [note, setNote] = useState('')
  const [form, setForm] = useState(() => customer ? { ...customer, tagsText: customer.tags.join(', ') } : null)
  usePageMeta(customer?.company ?? 'Customer')

  if (!customer || !form) return <Navigate to="/app/customers" replace />
  const owner = teamMembers.find((member) => member.id === customer.ownerId)
  const relatedProjects = projects.filter((project) => customer.projectIds.includes(project.id))

  const save = () => {
    const { tagsText, ...record } = form
    updateCustomer(customer.id, { ...record, tags: tagsText.split(',').map((tag) => tag.trim()).filter(Boolean) })
    pushToast({ title: 'Customer updated', text: 'The CRM record is saved locally.', tone: 'success' })
    setEdit(false)
  }
  const remove = () => { deleteCustomer(customer.id); pushToast({ title: 'Customer deleted', tone: 'info' }); navigate('/app/customers') }
  const saveNote = () => {
    if (!note.trim()) return
    updateCustomer(customer.id, { notes: `${customer.notes}\n\n${note.trim()}`, lastContact: new Date().toISOString() })
    setNote('')
    pushToast({ title: 'Note added', text: 'The customer record was updated.', tone: 'success' })
  }

  return (
    <>
      <div className="hstack gap-2" style={{ marginBottom: 12, fontSize: 10.5, color: 'var(--muted)' }}><Link to="/app/customers" className="hstack gap-1" style={{ color: 'var(--muted)' }}><ArrowLeft size={12} /> Customers</Link><span>/</span><span style={{ color: 'var(--ink)' }}>{customer.company}</span></div>
      <div className="detail-hero">
        <div className="detail-hero-main">
          <Avatar name={customer.company} size="xl" />
          <div>
            <div className="hstack gap-2 wrap"><h1>{customer.company}</h1><StatusBadge status={customer.status} /></div>
            <p>{customer.name} · {customer.email}</p>
            <div className="detail-meta"><span><UserRound /> {owner?.name ?? 'Unassigned'}</span><span><CalendarDays /> Last contact {new Date(customer.lastContact).toLocaleDateString()}</span><span><DollarSign /> {formatPkr(customer.value)} estimated</span></div>
          </div>
        </div>
        <div className="detail-hero-actions"><button className="btn btn-sm" onClick={() => setEdit(true)}><Pencil /> Edit record</button><button className="btn btn-sm btn-danger" onClick={() => setConfirm(true)}><Trash2 /> Delete</button></div>
      </div>
      <div className="detail-layout">
        <div className="detail-main">
          <div className="detail-stat-row">
            <div className="detail-stat"><span>Status</span><strong style={{ fontSize: 15 }}>{customer.status}</strong><span style={{ fontSize: 8 }}>relationship state</span></div>
            <div className="detail-stat"><span>Value</span><strong>{formatPkrCompact(customer.value)}</strong><span style={{ fontSize: 8 }}>estimated</span></div>
            <div className="detail-stat"><span>Projects</span><strong>{relatedProjects.length}</strong><span style={{ fontSize: 8 }}>linked</span></div>
            <div className="detail-stat"><span>Tags</span><strong style={{ fontSize: 13 }}>{customer.tags.length}</strong><span style={{ fontSize: 8 }}>{customer.tags.join(' · ')}</span></div>
          </div>
          <div className="card card-pad">
            <div className="hstack between" style={{ marginBottom: 8 }}><div className="card-title">Notes</div><span className="mono" style={{ color: 'var(--faint)' }}>Local record</span></div>
            <div className="note-box" style={{ whiteSpace: 'pre-line' }}>{customer.notes}</div>
            <div className="hstack gap-2" style={{ marginTop: 10 }}><input className="input" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Add a note to this relationship…" aria-label="New customer note" /><button className="btn btn-primary btn-sm" onClick={saveNote}><Plus /> Add</button></div>
          </div>
          <div className="card">
            <div className="card-header"><div><div className="card-title">Related projects</div><div className="card-sub">Delivery work connected to this relationship</div></div><Link to="/app/projects" className="section-link" style={{ fontSize: 10 }}>All projects</Link></div>
            <div className="card-body">
              {relatedProjects.length === 0 ? <p style={{ fontSize: 10.5, color: 'var(--muted)' }}>No projects linked yet.</p> : relatedProjects.map((project) => <Link to={`/app/projects/${project.id}`} className="project-progress-row" key={project.id}><span className="project-glyph" style={{ width: 26, height: 26, fontSize: 8, background: project.color }}>{project.name.slice(0, 2).toUpperCase()}</span><div className="pp-main"><strong>{project.name}</strong><span>{project.status}</span></div><div className="progress"><span style={{ width: `${project.progress}%` }} /></div><span className="pp-pct">{project.progress}%</span></Link>)}
            </div>
          </div>
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 6 }}>Recent interactions</div>
            {[
              [MessageSquare, 'Follow-up note', `Last contact recorded ${new Date(customer.lastContact).toLocaleDateString()}.`],
              [Mail, 'Email thread', `A fictional conversation with ${customer.name} about the current project.`],
              [CheckCircle2, 'Record created', `Added to the demo directory on ${new Date(customer.createdAt).toLocaleDateString()}.`],
            ].map(([Icon, title, text]) => { const Component = Icon as typeof Mail; return <div className="interaction-row" key={title as string}><Component /><div><strong style={{ color: 'var(--ink)', fontSize: 10 }}>{title as string}</strong><div>{text as string}</div></div></div> })}
          </div>
        </div>
        <aside className="detail-side">
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 9 }}>Contact</div>
            <div className="side-meta">
              <div className="side-meta-row"><span>Contact</span><strong style={{ fontSize: 11 }}>{customer.name}</strong></div>
              <div className="side-meta-row"><span>Email</span><strong style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><Mail size={10} /> {customer.email}</strong></div>
              <div className="side-meta-row"><span>Phone</span><strong style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><Phone size={10} /> {customer.phone}</strong></div>
              <div className="side-meta-row"><span>Owner</span><div className="hstack gap-1">{owner && <><Avatar name={owner.name} size="sm" /><strong style={{ fontSize: 10 }}>{owner.name}</strong></>}</div></div>
            </div>
          </div>
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 9 }}>Tags</div>
            <div className="hstack gap-1 wrap">{customer.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          </div>
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 9 }}>Health</div>
            <div className={`badge ${customer.status === 'Active' ? 'badge-success' : customer.status === 'At risk' ? 'badge-danger' : customer.status === 'Churned' ? 'badge-outline' : 'badge-warning'}`}>{customer.status}</div>
            <p style={{ fontSize: 9.5, color: 'var(--muted)', marginTop: 8, lineHeight: 1.5 }}>{customer.status === 'Active' ? 'Healthy relationship with active work.' : customer.status === 'At risk' ? 'Needs attention: no recent contact or an unresolved promise.' : customer.status === 'Churned' ? 'Past relationship retained for history.' : 'Early relationship; next step is qualification.'}</p>
          </div>
          <div className="card card-pad">
            <div className="hstack gap-2"><Building2 size={14} style={{ color: 'var(--accent)' }} /><span className="card-title">Demo record</span></div>
            <p style={{ fontSize: 9.5, color: 'var(--muted)', marginTop: 6 }}>This customer is fictional. The CRM state, notes and links are stored in your browser.</p>
          </div>
        </aside>
      </div>
      <Modal open={edit} onClose={() => setEdit(false)} title="Edit customer" subtitle="Update the local CRM record." footer={<><button className="btn btn-ghost" onClick={() => setEdit(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Save changes</button></>}>
        <div className="form-stack">
          <div className="form-grid"><div className="field"><label className="field-label" htmlFor="cd-company">Company</label><input id="cd-company" className="input" value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} /></div><div className="field"><label className="field-label" htmlFor="cd-name">Contact name</label><input id="cd-name" className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div></div>
          <div className="form-grid"><div className="field"><label className="field-label" htmlFor="cd-email">Email</label><input id="cd-email" className="input" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></div><div className="field"><label className="field-label" htmlFor="cd-phone">Phone</label><input id="cd-phone" className="input" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></div></div>
          <div className="form-grid"><div className="field"><label className="field-label" htmlFor="cd-status">Status</label><select id="cd-status" className="select" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as Customer['status'] })}><option>Lead</option><option>Active</option><option>At risk</option><option>Churned</option></select></div><div className="field"><label className="field-label" htmlFor="cd-value">Value (Rs)</label><input id="cd-value" type="number" className="input" value={form.value} onChange={(event) => setForm({ ...form, value: Number(event.target.value) })} /></div></div>
          <div className="field"><label className="field-label" htmlFor="cd-owner">Owner</label><select id="cd-owner" className="select" value={form.ownerId} onChange={(event) => setForm({ ...form, ownerId: event.target.value })}>{teamMembers.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}</select></div>
          <div className="field"><label className="field-label" htmlFor="cd-tags">Tags <span className="field-hint">comma separated</span></label><input id="cd-tags" className="input" value={form.tagsText} onChange={(event) => setForm({ ...form, tagsText: event.target.value })} /></div>
          <div className="field"><label className="field-label" htmlFor="cd-notes">Notes</label><textarea id="cd-notes" className="textarea" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} /></div>
        </div>
      </Modal>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={remove} title="Delete this customer?" body="The CRM record will be removed from the local demo. Linked projects stay in the workspace." confirmLabel="Delete customer" danger />
    </>
  )
}
