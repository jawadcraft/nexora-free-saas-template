import {
  Activity, ArrowRight, BarChart3, CheckCircle2, Download, FileText, Filter, LayoutTemplate,
  Pencil, Plus, RotateCcw, Search, Settings2, ShieldCheck, Trash2, Users, WalletCards,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { caseStudies, faqs, features, posts, solutions } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { formatPkr } from '../../utils/currency'
import { ConfirmDialog, Modal } from '../../components/ui/Modal'

const tooltipStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 10, color: 'var(--ink)' }

function downloadCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = filename; anchor.click(); URL.revokeObjectURL(url)
}

export function AdminReportsPage() {
  usePageMeta('Admin reports', 'Platform reports and exports for the NEXORA admin demo.')
  const { adminUsers, adminWorkspaces, transactions } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [generated, setGenerated] = useState<Record<string, string>>({})
  const planRevenue = ['starter', 'professional', 'enterprise'].map((plan) => ({ name: plan[0].toUpperCase() + plan.slice(1), value: transactions.filter((transaction) => transaction.plan === plan && transaction.status === 'Succeeded').reduce((sum, transaction) => sum + transaction.amount, 0) }))
  const reports = [
    { id: 'platform', title: 'Platform summary', desc: 'Users, workspaces, plans and demo revenue in one record.', icon: BarChart3 },
    { id: 'users', title: 'User directory', desc: 'Every admin user with plan, status and workspace count.', icon: Users },
    { id: 'workspaces', title: 'Workspace portfolio', desc: 'Tenants, owners, plans and membership totals.', icon: LayoutTemplate },
    { id: 'revenue', title: 'Demo revenue', desc: 'Simulated transaction records by plan and status.', icon: WalletCards },
  ]
  const exportReport = (id: string, title: string) => {
    if (id === 'users') downloadCsv('nexora-admin-users-report.csv', [['Name', 'Email', 'Plan', 'Status', 'Workspaces'], ...adminUsers.map((user) => [user.name, user.email, user.plan, user.status, user.workspaces])])
    else if (id === 'workspaces') downloadCsv('nexora-admin-workspaces-report.csv', [['Workspace', 'Owner', 'Plan', 'Members', 'Status'], ...adminWorkspaces.map((workspace) => [workspace.name, workspace.owner, workspace.plan, workspace.members, workspace.status])])
    else if (id === 'revenue') downloadCsv('nexora-admin-revenue-report.csv', [['Transaction', 'Customer', 'Plan', 'Amount (PKR)', 'Status', 'Date'], ...transactions.map((transaction) => [transaction.id, transaction.customer, transaction.plan, transaction.amount, transaction.status, transaction.date])])
    else downloadCsv('nexora-admin-platform-summary.csv', [['Metric', 'Value'], ['Users', adminUsers.length], ['Workspaces', adminWorkspaces.length], ['Transactions', transactions.length], ['Demo revenue', transactions.filter((transaction) => transaction.status === 'Succeeded').reduce((sum, transaction) => sum + transaction.amount, 0)]])
    setGenerated({ ...generated, [id]: new Date().toLocaleTimeString() })
    pushToast({ title: 'Report exported', text: `${title} · CSV generated locally.`, tone: 'success' })
  }
  return (
    <>
      <div className="admin-page-head"><div><span className="admin-flag">Admin</span><h1>Reports</h1><p>Admin-side summaries and CSV exports. Values come from the same simulated records as the tables.</p></div><Link to="/admin/overview" className="btn btn-sm">Overview <ArrowRight /></Link></div>
      <div className="admin-grid">
        <div className="admin-main">
          <div className="report-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {reports.map((report) => (
              <article className="report-card" key={report.id}>
                <div className="hstack between"><span className="mono">Platform</span><report.icon size={14} style={{ color: 'var(--muted)' }} /></div>
                <h3>{report.title}</h3><p>{report.desc}</p>
                <div className="report-card-foot"><span>{generated[report.id] ? `Generated ${generated[report.id]}` : 'Not generated yet'}</span><button className="btn btn-ghost btn-sm" onClick={() => exportReport(report.id, report.title)}><Download /> CSV</button></div>
              </article>
            ))}
          </div>
          <div className="card">
            <div className="card-header"><div><div className="card-title">Generated report log</div><div className="card-sub">This session</div></div><FileText size={14} style={{ color: 'var(--muted)' }} /></div>
            <div className="card-body" style={{ paddingTop: 0 }}>
              {Object.keys(generated).length === 0 ? <p style={{ fontSize: 10.5, color: 'var(--muted)', paddingTop: 10 }}>No exports yet. Generate one above.</p> : Object.entries(generated).map(([id, time]) => <div className="export-row" key={id} style={{ marginTop: 6 }}><CheckCircle2 /><span style={{ marginLeft: 0 }}>{reports.find((report) => report.id === id)?.title}</span><span>{time}</span></div>)}
            </div>
          </div>
        </div>
        <div className="admin-side">
          <div className="card card-pad"><div className="card-title">Demo revenue by plan</div><ResponsiveContainer width="100%" height={180}><BarChart data={planRevenue} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} /><Tooltip contentStyle={tooltipStyle} /><Bar dataKey="value" fill="var(--accent)" radius={[4, 4, 0, 0]} barSize={20} /></BarChart></ResponsiveContainer></div>
          <div className="card card-pad"><div className="hstack gap-2"><ShieldCheck size={14} style={{ color: 'var(--success)' }} /><div className="card-title">Reporting boundaries</div></div><p style={{ fontSize: 9.5, color: 'var(--muted)', lineHeight: 1.6, marginTop: 7 }}>All exports are generated in your browser from local demo state. No analytics provider or data warehouse is connected.</p></div>
        </div>
      </div>
    </>
  )
}

type ContentItem = { id: string; title: string; type: string; status: 'Published' | 'Draft' | 'Archived'; summary: string; updatedAt: string }
const initialContent = (): ContentItem[] => [
  ...posts.map((post) => ({ id: `post-${post.slug}`, title: post.title, type: 'Blog post', status: 'Published' as const, summary: post.summary, updatedAt: post.date })),
  ...caseStudies.map((study) => ({ id: `case-${study.slug}`, title: study.title, type: 'Case study', status: 'Published' as const, summary: study.summary, updatedAt: '2026-12-01' })),
  ...features.map((feature) => ({ id: `feature-${feature.slug}`, title: feature.title, type: 'Feature page', status: 'Published' as const, summary: feature.summary, updatedAt: '2026-11-20' })),
  ...solutions.map((solution) => ({ id: `solution-${solution.slug}`, title: solution.title, type: 'Solution page', status: 'Published' as const, summary: solution.summary, updatedAt: '2026-11-18' })),
  ...faqs.slice(0, 4).map((faq, index) => ({ id: `faq-${index}`, title: faq.q, type: 'FAQ', status: 'Published' as const, summary: faq.a, updatedAt: '2026-11-10' })),
]
const loadContent = (): ContentItem[] => { try { const raw = localStorage.getItem('nexora-admin-content'); return raw ? JSON.parse(raw) as ContentItem[] : initialContent() } catch { return initialContent() } }

export function AdminContentPage() {
  usePageMeta('Admin content', 'Marketing content inventory and editorial staging.')
  const pushToast = useToastStore((state) => state.push)
  const [items, setItems] = useState<ContentItem[]>(loadContent)
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')
  const [editing, setEditing] = useState<ContentItem | null>(null)
  const [deleting, setDeleting] = useState<ContentItem | null>(null)
  useEffect(() => { localStorage.setItem('nexora-admin-content', JSON.stringify(items)) }, [items])
  const filtered = useMemo(() => items.filter((item) => (type === 'All' || item.type === type) && (!query.trim() || `${item.title} ${item.summary}`.toLowerCase().includes(query.trim().toLowerCase()))), [items, query, type])
  const save = () => {
    if (!editing) return
    setItems((value) => value.some((item) => item.id === editing.id) ? value.map((item) => item.id === editing.id ? editing : item) : [{ ...editing, id: `content_${Date.now()}` }, ...value])
    pushToast({ title: 'Content staging updated', text: 'Saved locally. Publishing to public pages is simulated.', tone: 'success' })
    setEditing(null)
  }
  return (
    <>
      <div className="admin-page-head"><div><span className="admin-flag">Admin</span><h1>Content</h1><p>An editorial inventory for the marketing surface. Edits are staged locally.</p></div><Link to="/" className="btn btn-sm">View public site <ArrowRight /></Link></div>
      <div className="card">
        <div className="admin-table-toolbar"><div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Search content…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search content" style={{ minHeight: 31, fontSize: 10, paddingLeft: 30 }} /></div><select className="select" value={type} onChange={(event) => setType(event.target.value)} aria-label="Content type"><option value="All">All types</option>{Array.from(new Set(items.map((item) => item.type))).map((item) => <option key={item}>{item}</option>)}</select><span style={{ marginLeft: 'auto', fontSize: 9, color: 'var(--muted)' }}>{filtered.length} items</span><button className="btn btn-sm btn-primary" onClick={() => setEditing({ id: '', title: '', type: 'Blog post', status: 'Draft', summary: '', updatedAt: '2026-12-13' })}><Plus /> New content</button></div>
        <div className="table-wrap"><table className="table"><thead><tr><th>Title</th><th>Type</th><th>Status</th><th>Updated</th><th>Actions</th></tr></thead><tbody>{filtered.slice(0, 12).map((item) => <tr key={item.id}><td><div className="cell-main">{item.title || 'Untitled'}</div><div className="cell-sub">{item.summary.slice(0, 75)}…</div></td><td>{item.type}</td><td><span className={`badge ${item.status === 'Published' ? 'badge-success' : item.status === 'Draft' ? 'badge-warning' : 'badge-outline'}`}>{item.status}</span></td><td style={{ fontFamily: 'var(--font-mono)', fontSize: 9 }}>{item.updatedAt}</td><td><div className="table-actions"><button className="btn btn-ghost btn-icon btn-sm" onClick={() => setEditing(item)} aria-label="Edit content"><Pencil /></button><button className="btn btn-ghost btn-icon btn-sm" onClick={() => setDeleting(item)} aria-label="Delete content"><Trash2 /></button></div></td></tr>)}</tbody></table></div>
        <div className="pagination"><span>Showing {Math.min(filtered.length, 12)} of {filtered.length} staged items</span><span className="badge badge-outline no-dot">Local staging</span></div>
      </div>
      <div className="hstack gap-2" style={{ marginTop: 12, fontSize: 9, color: 'var(--faint)' }}><LayoutTemplate size={10} /> Public marketing pages read their own config. This staging table demonstrates the editorial workflow without rewriting the public site.</div>
      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing?.id ? 'Edit content' : 'Create content'} subtitle="Staged in LocalStorage for the admin demo." footer={<><button className="btn btn-ghost" onClick={() => setEditing(null)}>Cancel</button><button className="btn btn-primary" onClick={save}>Save item</button></>}>
        {editing && <div className="form-stack"><div className="field"><label className="field-label" htmlFor="content-title">Title</label><input id="content-title" className="input" value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} /></div><div className="form-grid"><div className="field"><label className="field-label" htmlFor="content-type">Type</label><select id="content-type" className="select" value={editing.type} onChange={(event) => setEditing({ ...editing, type: event.target.value })}>{['Blog post', 'Case study', 'Feature page', 'Solution page', 'FAQ', 'Testimonial'].map((item) => <option key={item}>{item}</option>)}</select></div><div className="field"><label className="field-label" htmlFor="content-status">Status</label><select id="content-status" className="select" value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value as ContentItem['status'] })}><option>Draft</option><option>Published</option><option>Archived</option></select></div></div><div className="field"><label className="field-label" htmlFor="content-summary">Summary</label><textarea id="content-summary" className="textarea" value={editing.summary} onChange={(event) => setEditing({ ...editing, summary: event.target.value })} /></div></div>}
      </Modal>
      <ConfirmDialog open={Boolean(deleting)} onClose={() => setDeleting(null)} onConfirm={() => { if (deleting) { setItems((value) => value.filter((item) => item.id !== deleting.id)); pushToast({ title: 'Content removed from staging', tone: 'info' }) } }} title="Remove this content item?" body="It will be removed from the local editorial staging list. The public site is unaffected." confirmLabel="Remove" danger />
    </>
  )
}

export function AdminActivityPage() {
  usePageMeta('Admin activity', 'Audit trail and activity for the admin demo.')
  const { activities, teamMembers, adminUsers, adminWorkspaces, transactions } = useAppStore()
  const [type, setType] = useState('All')
  const [query, setQuery] = useState('')
  const audit = [
    ...adminUsers.slice(0, 4).map((user, index) => ({ id: `au-${index}`, text: `Admin user ${user.name} reviewed (${user.status})`, time: `2026-12-${10 + index}` })),
    ...adminWorkspaces.slice(0, 3).map((workspace, index) => ({ id: `aw-${index}`, text: `Workspace ${workspace.name} plan set to ${workspace.plan}`, time: `2026-12-${8 + index}` })),
    ...transactions.slice(0, 3).map((transaction, index) => ({ id: `tx-${index}`, text: `Transaction ${transaction.id.toUpperCase()} ${transaction.status.toLowerCase()} · ${formatPkr(transaction.amount)}`, time: transaction.date })),
  ]
  const filtered = activities.filter((item) => (type === 'All' || item.type === type) && (!query.trim() || `${item.action} ${item.target}`.toLowerCase().includes(query.trim().toLowerCase())))
  return (
    <>
      <div className="admin-page-head"><div><span className="admin-flag">Admin</span><h1>Activity</h1><p>Member actions and a derived admin audit trail. Both are simulated.</p></div><button className="btn btn-sm" onClick={() => { downloadCsv('nexora-admin-audit.csv', [['Event', 'Time'], ...audit.map((item) => [item.text, item.time])]); }}><Download /> Export audit CSV</button></div>
      <div className="admin-grid">
        <div className="admin-main">
          <div className="card">
            <div className="admin-table-toolbar"><div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Search activity…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search activity" style={{ minHeight: 31, fontSize: 10, paddingLeft: 30 }} /></div><select className="select" value={type} onChange={(event) => setType(event.target.value)} aria-label="Activity type"><option value="All">All types</option>{['project', 'task', 'member', 'customer', 'system'].map((item) => <option key={item}>{item}</option>)}</select><span style={{ marginLeft: 'auto', fontSize: 9, color: 'var(--muted)' }}>{filtered.length} events</span></div>
            <div className="card-body" style={{ paddingTop: 3 }}>
              {filtered.map((item) => {
                const actor = teamMembers.find((member) => member.id === item.actorId)
                return <div className="admin-activity-row" key={item.id}><span className="dot dot-accent" /><span><strong>{actor?.name ?? 'Teammate'}</strong> {item.action} <strong>{item.target}</strong></span><time>{new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time></div>
              })}
              {filtered.length === 0 && <p style={{ fontSize: 10.5, color: 'var(--muted)' }}>No events match.</p>}
            </div>
          </div>
        </div>
        <div className="admin-side">
          <div className="card card-pad"><div className="hstack gap-2"><Activity size={14} style={{ color: 'var(--accent)' }} /><div className="card-title">Admin audit</div></div>{audit.map((item) => <div className="admin-activity-row" key={item.id}><span className="dot" style={{ background: 'var(--warning)' }} /><span>{item.text}</span><time>{item.time}</time></div>)}</div>
          <div className="card card-pad"><div className="hstack gap-2"><Filter size={13} style={{ color: 'var(--muted)' }} /><div className="card-title">Why this view exists</div></div><p style={{ fontSize: 9.5, color: 'var(--muted)', lineHeight: 1.6, marginTop: 7 }}>Admin activity is separated from the member workspace so the two contexts do not blur. In a real platform this would be an access-controlled audit log; here it is a frontend demonstration.</p></div>
        </div>
      </div>
    </>
  )
}

type AdminSettings = { platformName: string; supportEmail: string; defaultPlan: string; allowSignups: boolean; maintenanceMode: boolean; demoBanner: boolean; pageSize: number }
const defaults: AdminSettings = { platformName: 'NEXORA Demo', supportEmail: 'hello@nexora.pk', defaultPlan: 'starter', allowSignups: true, maintenanceMode: false, demoBanner: true, pageSize: 6 }
const loadSettings = (): AdminSettings => { try { const raw = localStorage.getItem('nexora-admin-settings'); return raw ? { ...defaults, ...JSON.parse(raw) as Partial<AdminSettings> } : defaults } catch { return defaults } }

export function AdminSettingsPage() {
  usePageMeta('Admin settings', 'Platform configuration for the NEXORA admin demo.')
  const { resetDemoData } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const navigate = useNavigate()
  const [form, setForm] = useState<AdminSettings>(loadSettings)
  const [confirm, setConfirm] = useState(false)
  const save = () => { localStorage.setItem('nexora-admin-settings', JSON.stringify(form)); pushToast({ title: 'Admin settings saved', text: 'Stored in LocalStorage for this demo.', tone: 'success' }) }
  const reset = () => { setForm(defaults); localStorage.removeItem('nexora-admin-settings'); pushToast({ title: 'Admin settings reset', tone: 'info' }) }
  return (
    <>
      <div className="admin-page-head"><div><span className="admin-flag">Admin</span><h1>Platform settings</h1><p>Configuration interfaces for the demo control room. Nothing here changes a production platform.</p></div><div className="hstack gap-1"><button className="btn btn-sm" onClick={reset}><RotateCcw /> Reset</button><button className="btn btn-sm btn-primary" onClick={save}>Save settings</button></div></div>
      <div className="admin-grid">
        <div className="admin-main">
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 12 }}>General</div>
            <div className="form-grid"><div className="field"><label className="field-label" htmlFor="admin-platform">Platform display name</label><input id="admin-platform" className="input" value={form.platformName} onChange={(event) => setForm({ ...form, platformName: event.target.value })} /></div><div className="field"><label className="field-label" htmlFor="admin-support">Support email</label><input id="admin-support" className="input" value={form.supportEmail} onChange={(event) => setForm({ ...form, supportEmail: event.target.value })} /></div></div>
            <div className="form-grid" style={{ marginTop: 13 }}><div className="field"><label className="field-label" htmlFor="admin-default-plan">Default plan</label><select id="admin-default-plan" className="select" value={form.defaultPlan} onChange={(event) => setForm({ ...form, defaultPlan: event.target.value })}><option value="starter">Starter</option><option value="professional">Professional</option><option value="enterprise">Enterprise</option></select></div><div className="field"><label className="field-label" htmlFor="admin-page-size">Admin table page size</label><input id="admin-page-size" type="number" className="input" value={form.pageSize} onChange={(event) => setForm({ ...form, pageSize: Number(event.target.value) })} /></div></div>
          </div>
          <div className="card card-pad">
            <div className="card-title" style={{ marginBottom: 8 }}>Feature flags</div>
            {[[ 'allowSignups', 'Allow new demo signups', 'Show the registration entry points.'], ['maintenanceMode', 'Maintenance mode', 'Display a maintenance state in the admin demo.'], ['demoBanner', 'Show demo environment label', 'Keep the simulated-data reminder visible.']].map(([key, title, text]) => <div className="setting-row" key={key}><div className="setting-row-main"><strong>{title}</strong><span>{text}</span></div><label className="switch"><input type="checkbox" checked={form[key as keyof AdminSettings] as boolean} onChange={(event) => setForm({ ...form, [key]: event.target.checked })} aria-label={title} /><span className="switch-track" /></label></div>)}
          </div>
          <div className="card card-pad danger-zone">
            <div className="card-title" style={{ color: 'var(--danger)' }}>Danger zone</div>
            <p style={{ fontSize: 10, color: 'var(--muted)', margin: '4px 0 10px' }}>Restore every seeded record and end the demo session. Useful before reviewing again.</p>
            <button className="btn btn-danger btn-sm" onClick={() => setConfirm(true)}>Reset all demo data</button>
          </div>
        </div>
        <div className="admin-side">
          <div className="card card-pad"><div className="hstack gap-2"><Settings2 size={14} style={{ color: 'var(--accent)' }} /><div className="card-title">Environment</div></div><div className="side-meta" style={{ marginTop: 10 }}>{[['Mode', 'Frontend demo'], ['Auth', 'Simulated'], ['Storage', 'LocalStorage'], ['API', 'None'], ['Version', '1.4.0-portfolio'], ['Region', 'Browser-local']].map(([label, value]) => <div className="side-meta-row" key={label}><span>{label}</span><strong style={{ fontSize: 10.5 }}>{value}</strong></div>)}</div></div>
          <div className="card card-pad"><div className="hstack gap-2"><ShieldCheck size={14} style={{ color: 'var(--success)' }} /><div className="card-title">Security note</div></div><p style={{ fontSize: 9.5, color: 'var(--muted)', lineHeight: 1.6, marginTop: 7 }}>Admin routes demonstrate role-based navigation in a frontend demo. They are not production authorization. Never treat client-side route protection as secure access control.</p></div>
        </div>
      </div>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={() => { resetDemoData(); navigate('/login') }} title="Reset the entire demo?" body="All local projects, tasks, users, settings and sessions will be restored to the original seed." confirmLabel="Reset demo" danger />
    </>
  )
}
