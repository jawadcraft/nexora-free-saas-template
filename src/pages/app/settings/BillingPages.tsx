import {
  ArrowRight, CalendarClock, Check, CreditCard, Download, FileText, Gauge, Landmark, ReceiptText,
  ShieldCheck, Sparkles, Users, WalletCards, XCircle,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '../../../config/brand'
import { plans, planById } from '../../../config/plans'
import { usePageMeta } from '../../../hooks/usePageMeta'
import { useAppStore } from '../../../stores/useAppStore'
import { useToastStore } from '../../../stores/useToastStore'
import { formatPkr } from '../../../utils/currency'
import { ConfirmDialog } from '../../../components/ui/Modal'

const money = (value: number) => formatPkr(value)

export function BillingSettingsPage() {
  usePageMeta('Billing', 'Subscription, usage and payment method for the NEXORA demo.')
  const { subscription, projects, tasks, teamMembers, updateSubscription } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [confirm, setConfirm] = useState(false)
  const plan = planById(subscription.planId)
  return (
    <>
      <div className="billing-hero">
        <div className="current-plan">
          <div className="hstack between gap-2"><span className="mono" style={{ color: 'var(--accent)' }}>Current plan</span><span className="badge badge-success">{subscription.status}</span></div>
          <h2 style={{ marginTop: 12 }}>{plan.name}</h2>
          <p>{plan.tagline}</p>
          <div className="plan-meta">
            <span><strong>{money(subscription.cycle === 'annual' ? plan.annual : plan.monthly)}</strong> / member / month</span>
            <span><strong>{subscription.seats}</strong> seats</span>
            <span><strong>{new Date(subscription.renewsAt).toLocaleDateString()}</strong> renews</span>
            <span><strong>{subscription.cycle}</strong> billing cycle</span>
          </div>
          <div className="hstack gap-2 wrap" style={{ marginTop: 18 }}><Link to="/app/settings/billing/plans" className="btn btn-sm btn-primary">Change plan <ArrowRight /></Link><Link to="/app/settings/billing/invoices" className="btn btn-sm">Invoices</Link>{subscription.status !== 'canceled' && <button className="btn btn-sm btn-ghost" onClick={() => setConfirm(true)}>Cancel</button>}</div>
        </div>
        <div className="usage-card">
          <div className="hstack between"><span className="card-title">Usage this workspace</span><Gauge size={14} style={{ color: 'var(--muted)' }} /></div>
          {[[Users, 'Seats', teamMembers.length, 25], [FileText, 'Projects', projects.length, 50], [Check, 'Tasks', tasks.length, 500]].map(([Icon, label, value, limit]) => {
            const Component = Icon as typeof Users
            const pct = Math.round((Number(value) / Number(limit)) * 100)
            return <div className="usage-row" key={label as string}><div className="usage-row-head"><span className="hstack gap-1"><Component size={10} /> {label as string}</span><strong>{value as number} / {limit as number}</strong></div><div className="progress"><span style={{ width: `${pct}%` }} /></div></div>
          })}
          <p style={{ fontSize: 8.5, color: 'var(--faint)', marginTop: 12 }}>Demo limits · no overage is charged.</p>
        </div>
      </div>
      <div className="grid-2" style={{ marginTop: 14 }}>
        <div className="card card-pad">
          <div className="hstack between"><div className="card-title">Payment method</div><CreditCard size={14} style={{ color: 'var(--muted)' }} /></div>
          <div className="hstack gap-2" style={{ marginTop: 10 }}><span className="icon-box" style={{ width: 34, height: 24, border: '1px solid var(--border)', borderRadius: 4, display: 'grid', placeItems: 'center', color: 'var(--muted)' }}><CreditCard size={14} /></span><div><strong style={{ fontSize: 10.5 }}>No card stored</strong><div style={{ fontSize: 8.5, color: 'var(--muted)' }}>Payments are simulated in this demo.</div></div></div>
          <button className="btn btn-sm" style={{ marginTop: 12 }} onClick={() => pushToast({ title: 'Payment method simulated', text: 'No card details are collected or stored.', tone: 'info' })}>Add method</button>
        </div>
        <div className="card card-pad">
          <div className="hstack between"><div className="card-title">Billing contact</div><Landmark size={14} style={{ color: 'var(--muted)' }} /></div>
          <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 9, lineHeight: 1.6 }}>NEXORA Studio<br />demo@nexora.app<br />Karachi · PK</div>
          <div className="hstack gap-1" style={{ marginTop: 10, fontSize: 8.5, color: 'var(--faint)' }}><ShieldCheck size={10} /> No receipts are emailed.</div>
        </div>
      </div>
      <div className="card card-pad" style={{ marginTop: 14 }}>
        <div className="hstack between" style={{ marginBottom: 8 }}><div className="card-title">Recent invoices</div><Link to="/app/settings/billing/invoices" className="section-link" style={{ fontSize: 9 }}>All invoices</Link></div>
        <InvoiceRows compact />
      </div>
      <div className="hstack gap-2" style={{ marginTop: 12, fontSize: 9, color: 'var(--faint)' }}><WalletCards size={10} /> Prices shown in {brand.currency}. Changing a plan updates local demo state only.</div>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={() => { updateSubscription({ status: 'canceled' }); pushToast({ title: 'Subscription canceled (demo)', text: 'No payment was affected.', tone: 'info' }) }} title="Cancel the demo subscription?" body="The plan status will change to canceled in local state. You can reactivate it from the plans page. No billing system is involved." confirmLabel="Cancel subscription" danger />
    </>
  )
}

export function PlansPage() {
  usePageMeta('Plans', 'Compare and switch NEXORA demo subscription plans.')
  const { subscription, updateSubscription } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [annual, setAnnual] = useState(subscription.cycle === 'annual')
  const choose = (planId: typeof subscription.planId) => {
    updateSubscription({ planId, cycle: annual ? 'annual' : 'monthly', status: 'active' })
    pushToast({ title: `Switched to ${planById(planId).name}`, text: 'The demo plan state is updated throughout the app.', tone: 'success' })
  }
  return (
    <>
      <div className="hstack between gap-2 wrap" style={{ marginBottom: 12 }}>
        <div><h2 style={{ fontSize: 18 }}>Choose the surface you need.</h2><p style={{ fontSize: 10.5, color: 'var(--muted)' }}>Prices are illustrative and charged nowhere.</p></div>
        <div className="pricing-toggle" role="group" aria-label="Billing cycle"><button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button><button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>Annual <span className="save">Save 17%</span></button></div>
      </div>
      <div className="billing-plan-grid">
        {plans.map((plan) => {
          const current = subscription.planId === plan.id
          return (
            <article className={`billing-plan ${current ? 'current' : ''}`} key={plan.id}>
              <h3>{plan.name} {current && <span className="badge badge-accent no-dot">Current</span>}</h3>
              <div className="amount">{money(annual ? plan.annual : plan.monthly)}<small> / member / month</small></div>
              <p>{plan.tagline}</p>
              <ul>{plan.features.map((feature) => <li key={feature.label} style={{ opacity: feature.included ? 1 : .4 }}>{feature.included ? <Check /> : <XCircle />} {feature.label}</li>)}</ul>
              <button className={`btn btn-sm ${current ? '' : 'btn-primary'}`} disabled={current} onClick={() => choose(plan.id)}>{current ? 'Your current plan' : plan.monthly > planById(subscription.planId).monthly ? 'Upgrade plan' : 'Downgrade plan'}</button>
            </article>
          )
        })}
      </div>
      <div className="card card-pad" style={{ marginTop: 14 }}>
        <div className="hstack gap-2"><Sparkles size={14} style={{ color: 'var(--accent)' }} /><span className="card-title">How switching works in this demo</span></div>
        <p style={{ fontSize: 10, color: 'var(--muted)', lineHeight: 1.6, marginTop: 6 }}>The subscription record updates immediately and the sidebar, billing summary and invoices view read the new state. There is no proration, payment or external subscription service. Use the demo reset to return to Professional / annual.</p>
      </div>
    </>
  )
}

function InvoiceRows({ compact = false }: { compact?: boolean }) {
  const { invoices, subscription } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const rows = compact ? invoices.slice(0, 4) : invoices
  return <>{rows.map((invoice) => <div className="invoice-row" key={invoice.id}><span className="invoice-icon"><ReceiptText /></span><div className="meta"><strong>{invoice.number}</strong><span>{invoice.date} · {planById(invoice.planId).name} · {subscription.cycle}</span></div><span className={`badge ${invoice.status === 'Paid' ? 'badge-success' : invoice.status === 'Open' ? 'badge-warning' : 'badge-outline'}`}>{invoice.status}</span><span className="amount">{money(invoice.amount)}</span><button className="btn btn-ghost btn-icon btn-sm" onClick={() => pushToast({ title: 'Invoice download simulated', text: `${invoice.number} · no real receipt exists.`, tone: 'info' })} aria-label={`Download ${invoice.number}`}><Download /></button></div>)}</>
}

export function InvoicesPage() {
  usePageMeta('Invoices', 'Demo invoice history for the NEXORA workspace.')
  const { invoices } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const filtered = useMemo(() => invoices.filter((invoice) => (status === 'All' || invoice.status === status) && (!query.trim() || invoice.number.toLowerCase().includes(query.trim().toLowerCase()))), [invoices, query, status])
  const total = filtered.reduce((sum, invoice) => sum + invoice.amount, 0)
  const exportInvoices = () => {
    const rows = [['Invoice', 'Date', 'Plan', 'Status', 'Amount (PKR)'], ...filtered.map((invoice) => [invoice.number, invoice.date, invoice.planId, invoice.status, invoice.amount])]
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'nexora-invoices.csv'; anchor.click(); URL.revokeObjectURL(url)
    pushToast({ title: 'Invoice history exported', text: `${filtered.length} rows as CSV.`, tone: 'success' })
  }
  return (
    <>
      <div className="hstack between gap-2 wrap" style={{ marginBottom: 12 }}><div><h2 style={{ fontSize: 18 }}>Invoice history</h2><p style={{ fontSize: 10.5, color: 'var(--muted)' }}>Eight seeded invoice records. No real payment was processed.</p></div><div className="hstack gap-1"><Link to="/app/settings/billing" className="btn btn-sm">Billing overview</Link><button className="btn btn-sm btn-primary" onClick={exportInvoices}><Download /> Export CSV</button></div></div>
      <div className="stat-grid" style={{ marginBottom: 12 }}>
        <div className="stat-card"><div className="stat-label"><ReceiptText /> Invoices</div><div className="stat-value">{invoices.length}</div><div className="stat-meta">all seeded records</div></div>
        <div className="stat-card"><div className="stat-label"><Check /> Paid</div><div className="stat-value">{invoices.filter((invoice) => invoice.status === 'Paid').length}</div><div className="stat-meta">historical demo</div></div>
        <div className="stat-card"><div className="stat-label"><CalendarClock /> Open</div><div className="stat-value">{invoices.filter((invoice) => invoice.status === 'Open').length}</div><div className="stat-meta">awaiting nothing</div></div>
        <div className="stat-card"><div className="stat-label"><WalletCards /> Filtered total</div><div className="stat-value">{money(total)}</div><div className="stat-meta">{filtered.length} rows in view</div></div>
      </div>
      <div className="card">
        <div className="admin-table-toolbar"><div className="input-group"><input className="input" placeholder="Search invoice number…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search invoices" style={{ minHeight: 31, fontSize: 10 }} /></div><select className="select" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Invoice status"><option>All</option><option>Paid</option><option>Open</option><option>Void</option></select><span style={{ marginLeft: 'auto', fontSize: 9, color: 'var(--muted)' }}>{filtered.length} invoices</span></div>
        <div className="table-wrap"><table className="table"><thead><tr><th>Invoice</th><th>Date</th><th>Plan</th><th>Status</th><th>Amount</th><th /></tr></thead><tbody>{filtered.map((invoice) => <tr key={invoice.id}><td><span className="cell-main">{invoice.number}</span></td><td>{invoice.date}</td><td style={{ textTransform: 'capitalize' }}>{invoice.planId}</td><td><span className={`badge ${invoice.status === 'Paid' ? 'badge-success' : invoice.status === 'Open' ? 'badge-warning' : 'badge-outline'}`}>{invoice.status}</span></td><td>{money(invoice.amount)}</td><td><button className="btn btn-ghost btn-icon btn-sm" onClick={() => pushToast({ title: 'Download simulated', text: `${invoice.number} is a demo record.`, tone: 'info' })} aria-label="Download invoice"><Download /></button></td></tr>)}</tbody></table></div>
        <div className="pagination"><span>Showing {filtered.length} of {invoices.length} invoices</span><span className="hstack gap-1"><span className="pagination-btns"><button disabled>‹</button><button className="active">1</button><button disabled>›</button></span></span></div>
      </div>
    </>
  )
}
