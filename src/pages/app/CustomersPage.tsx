import { Building2, DollarSign, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import type { Customer } from '../../types'
import { formatPkr, formatPkrCompact } from '../../utils/currency'
import { Avatar } from '../../components/ui/Avatar'
import { StatusBadge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { EmptyState, PageHeader } from '../../components/ui/PagePrimitives'

export function CustomersPage() {
  usePageMeta('Customers', 'CRM directory for the NEXORA demo workspace.')
  const { customers, teamMembers, createCustomer } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [sort, setSort] = useState('value')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<{ name: string; company: string; email: string; phone: string; status: Customer['status']; tags: string; notes: string; ownerId: string; value: number }>({ name: '', company: '', email: '', phone: '', status: 'Lead', tags: 'Prospect, SaaS', notes: '', ownerId: 'tm7', value: 0 })

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return customers.filter((customer) => (!term || `${customer.name} ${customer.company} ${customer.email} ${customer.tags.join(' ')}`.toLowerCase().includes(term)) && (status === 'All' || customer.status === status))
      .sort((a, b) => sort === 'value' ? b.value - a.value : sort === 'recent' ? +new Date(b.lastContact) - +new Date(a.lastContact) : a.name.localeCompare(b.name))
  }, [customers, query, status, sort])

  const totalValue = filtered.reduce((sum, customer) => sum + customer.value, 0)

  const add = () => {
    if (form.name.trim().length < 2 || !form.company.trim() || !form.email.includes('@')) { pushToast({ title: 'Check the details', text: 'Name, company and a valid email are required.', tone: 'error' }); return }
    const created = createCustomer({ ...form, tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean), projectIds: [], ownerId: form.ownerId })
    pushToast({ title: 'Customer added', text: `${created.company} is now in the demo directory.`, tone: 'success' })
    setOpen(false)
    setForm({ name: '', company: '', email: '', phone: '', status: 'Lead', tags: 'Prospect, SaaS', notes: '', ownerId: 'tm7', value: 0 })
  }

  return (
    <>
      <PageHeader kicker="Workspace / Customers" title="Customers" subtitle="A working relationship record: status, owner, notes, value and the delivery projects that serve it." actions={<button className="btn btn-primary btn-sm" onClick={() => setOpen(true)}><Plus /> Add customer</button>} />
      <div className="stat-grid" style={{ marginBottom: 14 }}>
        <div className="stat-card" style={{ '--stat-color': 'var(--accent)' } as CSSProperties}><div className="stat-label"><Building2 /> Accounts</div><div className="stat-value">{customers.length}</div><div className="stat-meta">across 4 lifecycle states</div></div>
        <div className="stat-card" style={{ '--stat-color': 'var(--success)' } as CSSProperties}><div className="stat-label"><DollarSign /> Directory value</div><div className="stat-value">{formatPkrCompact(totalValue)}</div><div className="stat-meta"><span className="up">+12.6%</span> vs last period</div></div>
        <div className="stat-card" style={{ '--stat-color': 'var(--warning)' } as CSSProperties}><div className="stat-label"><Building2 /> Active</div><div className="stat-value">{customers.filter((customer) => customer.status === 'Active').length}</div><div className="stat-meta">healthy relationships</div></div>
        <div className="stat-card" style={{ '--stat-color': 'var(--danger)' } as CSSProperties}><div className="stat-label"><Building2 /> At risk</div><div className="stat-value">{customers.filter((customer) => customer.status === 'At risk').length}</div><div className="stat-meta">need a check-in</div></div>
      </div>
      <div className="toolbar">
        <div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Search customers, companies, tags…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search customers" /></div>
        <select className="select" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option>All</option><option>Lead</option><option>Active</option><option>At risk</option><option>Churned</option></select>
        <select className="select" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort customers"><option value="value">Highest value</option><option value="recent">Recently contacted</option><option value="name">Name A–Z</option></select>
        <span className="toolbar-spacer" /><span className="hstack gap-1" style={{ fontSize: 9.5, color: 'var(--muted)' }}><SlidersHorizontal size={10} /> {filtered.length} of {customers.length} records</span>
      </div>
      {filtered.length === 0 ? <div className="card"><EmptyState title="No customer matches." text="Clear the search or try another lifecycle state." action={<button className="btn btn-sm" onClick={() => { setQuery(''); setStatus('All') }}>Clear filters</button>} /></div> : (
        <div className="customer-grid">
          {filtered.map((customer) => {
            const owner = teamMembers.find((member) => member.id === customer.ownerId)
            return (
              <article className="customer-card" key={customer.id}>
                <div className="customer-card-head">
                  <Avatar name={customer.company} size="sm" />
                  <div className="meta"><strong>{customer.company}</strong><span>{customer.name}</span></div>
                  <StatusBadge status={customer.status} />
                </div>
                <h3><Link to={`/app/customers/${customer.id}`}>{customer.company}</Link></h3>
                <div className="customer-contact">{customer.email}</div>
                <div className="customer-tags">{customer.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                <div className="customer-foot"><span className="hstack gap-1" style={{ fontSize: 8.5, color: 'var(--muted)' }}>{owner && <><span className="avatar avatar-sm" style={{ width: 18, height: 18, fontSize: 6 }}>{owner.avatar}</span>{owner.name.split(' ')[0]}</>}</span><span className="customer-value">{formatPkr(customer.value)}</span></div>
              </article>
            )
          })}
        </div>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="Add a customer" subtitle="Creates a local CRM record. No external service is contacted." footer={<><button className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={add}><Plus /> Add customer</button></>}>
        <div className="form-stack">
          <div className="form-grid">
            <div className="field"><label className="field-label" htmlFor="cust-name">Contact name</label><input id="cust-name" className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Marin Vale" /></div>
            <div className="field"><label className="field-label" htmlFor="cust-company">Company</label><input id="cust-company" className="input" value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} placeholder="Northstar Labs" /></div>
          </div>
          <div className="form-grid">
            <div className="field"><label className="field-label" htmlFor="cust-email">Email</label><input id="cust-email" className="input" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="marin@company.com" /></div>
            <div className="field"><label className="field-label" htmlFor="cust-phone">Phone</label><input id="cust-phone" className="input" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="+1 555 0100" /></div>
          </div>
          <div className="form-grid">
            <div className="field"><label className="field-label" htmlFor="cust-status">Status</label><select id="cust-status" className="select" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as typeof form.status })}><option>Lead</option><option>Active</option><option>At risk</option><option>Churned</option></select></div>
            <div className="field"><label className="field-label" htmlFor="cust-owner">Owner</label><select id="cust-owner" className="select" value={form.ownerId} onChange={(event) => setForm({ ...form, ownerId: event.target.value })}>{teamMembers.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}</select></div>
          </div>
          <div className="form-grid">
            <div className="field"><label className="field-label" htmlFor="cust-tags">Tags <span className="field-hint">comma separated</span></label><input id="cust-tags" className="input" value={form.tags} onChange={(event) => setForm({ ...form, tags: event.target.value })} /></div>
            <div className="field"><label className="field-label" htmlFor="cust-value">Estimated value (Rs)</label><input id="cust-value" className="input" type="number" value={form.value} onChange={(event) => setForm({ ...form, value: Number(event.target.value) })} /></div>
          </div>
          <div className="field"><label className="field-label" htmlFor="cust-notes">Notes</label><textarea id="cust-notes" className="textarea" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder="Relationship context, next step, open promises…" /></div>
        </div>
      </Modal>
    </>
  )
}
