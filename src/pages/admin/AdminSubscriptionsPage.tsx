import { Building2, Pencil, Plus, Trash2, WalletCards } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { plans as basePlans } from '../../config/plans'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import type { AdminWorkspace } from '../../types'
import { AdminTable } from '../../components/admin/AdminTable'
import { Avatar } from '../../components/ui/Avatar'
import { StatusBadge } from '../../components/ui/Badge'
import { ConfirmDialog, Modal } from '../../components/ui/Modal'

type CatalogPlan = { id: string; name: string; monthly: number; annual: number; seats: string; active: boolean }
const initialCatalog = (): CatalogPlan[] => basePlans.map((plan) => ({ id: plan.id, name: plan.name, monthly: plan.monthly, annual: plan.annual, seats: plan.seats, active: true }))
const loadCatalog = (): CatalogPlan[] => {
  try { const raw = localStorage.getItem('nexora-admin-plan-catalog-pkr'); return raw ? JSON.parse(raw) as CatalogPlan[] : initialCatalog() } catch { return initialCatalog() }
}

export function AdminSubscriptionsPage() {
  usePageMeta('Admin subscriptions', 'Plan catalog and workspace subscription management.')
  const { adminWorkspaces, updateAdminWorkspace, createAdminWorkspace } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [catalog, setCatalog] = useState<CatalogPlan[]>(loadCatalog)
  const [editing, setEditing] = useState<CatalogPlan | null>(null)
  const [deleting, setDeleting] = useState<CatalogPlan | null>(null)
  useEffect(() => { localStorage.setItem('nexora-admin-plan-catalog-pkr', JSON.stringify(catalog)) }, [catalog])
  const distribution = catalog.map((plan, index) => ({ name: plan.name, value: adminWorkspaces.filter((workspace) => workspace.plan === plan.id).length, color: ['var(--accent)', 'var(--teal)', 'var(--warning)', 'var(--danger)'][index % 4] }))
  const mrr = adminWorkspaces.reduce((sum, workspace) => sum + (catalog.find((plan) => plan.id === workspace.plan)?.monthly ?? 0) * Math.max(1, Math.round(workspace.members / 5)), 0)
  const savePlan = () => {
    if (!editing) return
    setCatalog((value) => value.some((plan) => plan.id === editing.id) ? value.map((plan) => plan.id === editing.id ? editing : plan) : [...value, editing])
    pushToast({ title: 'Admin plan catalog updated', text: 'Saved locally. Public pricing config is intentionally unchanged.', tone: 'success' })
    setEditing(null)
  }
  return (
    <>
      <div className="admin-page-head"><div><span className="admin-flag">Admin</span><h1>Subscriptions</h1><p>Workspace plans, demo MRR and an editable admin-only plan catalog.</p></div><span className="hstack gap-1" style={{ fontSize: 9, color: 'var(--muted)' }}><WalletCards size={11} /> Rs {mrr.toLocaleString('en-PK')} demo MRR</span></div>
      <div className="admin-grid">
        <div className="admin-main">
          <div className="card card-pad">
            <div className="hstack between gap-2 wrap" style={{ marginBottom: 10 }}><div><div className="card-title">Plan catalog</div><div className="card-sub">Admin preview · edits persist under a separate local key</div></div><button className="btn btn-sm btn-primary" onClick={() => setEditing({ id: `custom_${Date.now()}`, name: 'New plan', monthly: 20, annual: 16, seats: 'Up to 10 members', active: true })}><Plus /> Add plan</button></div>
            <div className="billing-plan-grid">
              {catalog.map((plan) => (
                <article className="billing-plan" key={plan.id}>
                  <h3>{plan.name}<span className={`badge ${plan.active ? 'badge-success' : 'badge-outline'}`}>{plan.active ? 'Active' : 'Archived'}</span></h3>
                  <div className="amount">Rs {plan.monthly.toLocaleString('en-PK')}<small> / member / mo</small></div>
                  <p>Rs {plan.annual.toLocaleString('en-PK')} annual · {plan.seats}</p>
                  <div className="hstack gap-1" style={{ marginTop: 'auto' }}><button className="btn btn-sm" onClick={() => setEditing(plan)}><Pencil /> Edit</button><button className="btn btn-ghost btn-sm" onClick={() => setDeleting(plan)} aria-label={`Delete ${plan.name}`}><Trash2 /></button></div>
                </article>
              ))}
            </div>
          </div>
          <AdminTable
            rows={adminWorkspaces}
            columns={[
              { key: 'name', label: 'Workspace', render: (workspace) => <div className="hstack gap-2"><Avatar name={workspace.name} size="sm" /><div><div className="cell-main">{workspace.name}</div><div className="cell-sub">{workspace.owner}</div></div></div>, csv: (workspace) => workspace.name, sortValue: (workspace) => workspace.name },
              { key: 'plan', label: 'Plan', render: (workspace) => <span className="badge badge-outline no-dot" style={{ textTransform: 'capitalize' }}>{workspace.plan}</span>, csv: (workspace) => workspace.plan },
              { key: 'members', label: 'Members', render: (workspace) => workspace.members, csv: (workspace) => workspace.members },
              { key: 'status', label: 'Status', render: (workspace) => <StatusBadge status={workspace.status} />, csv: (workspace) => workspace.status },
            ]}
            filters={[{ label: 'Plans', key: 'plan', options: ['starter', 'professional', 'enterprise'] }, { label: 'Statuses', key: 'status', options: ['Active', 'Trial', 'Paused'] }]}
            searchText={(workspace) => `${workspace.name} ${workspace.owner} ${workspace.plan} ${workspace.status}`}
            editFields={[{ key: 'plan', label: 'Plan', type: 'select', options: ['starter', 'professional', 'enterprise'] }, { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Trial', 'Paused'] }, { key: 'members', label: 'Members', type: 'number' }]}
            onSave={(workspace) => { if (workspace.id) { updateAdminWorkspace(workspace.id, workspace); pushToast({ title: 'Workspace subscription updated', tone: 'success' }) } else { createAdminWorkspace({ name: workspace.name, owner: workspace.owner, plan: workspace.plan, members: workspace.members, status: workspace.status }); pushToast({ title: 'Workspace subscription created', tone: 'success' }) } }}
            makeNewRow={() => ({ id: '', name: 'New subscription workspace', owner: 'Demo Owner', plan: 'starter', members: 2, status: 'Trial', createdAt: '2026-12-13' } as AdminWorkspace)}
            addLabel="Add subscription"
            exportName="nexora-admin-subscriptions"
            pageSize={5}
          />
        </div>
        <div className="admin-side">
          <div className="card card-pad">
            <div className="card-title">Plan distribution</div>
            <ResponsiveContainer width="100%" height={150}><PieChart><Pie data={distribution} dataKey="value" nameKey="name" innerRadius={38} outerRadius={58} paddingAngle={4} stroke="none">{distribution.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>
            <div className="admin-donut-legend">{distribution.map((item) => <span key={item.name}><span className="hstack gap-1" style={{ color: 'var(--muted)' }}><i style={{ background: item.color }} />{item.name}</span><b>{item.value}</b></span>)}</div>
          </div>
          <div className="card card-pad">
            <div className="hstack gap-2"><Building2 size={14} style={{ color: 'var(--accent)' }} /><div className="card-title">A note on plans</div></div>
            <p style={{ fontSize: 9.5, color: 'var(--muted)', lineHeight: 1.6, marginTop: 7 }}>The admin catalog is a management preview. The public pricing page and billing demo read from the central plan config, so an admin-only edit does not silently change the customer experience.</p>
          </div>
        </div>
      </div>
      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title="Edit admin plan" subtitle="A local catalog preview; no payment configuration changes." footer={<><button className="btn btn-ghost" onClick={() => setEditing(null)}>Cancel</button><button className="btn btn-primary" onClick={savePlan}>Save plan</button></>}>
        {editing && <div className="form-stack">
          <div className="field"><label className="field-label" htmlFor="plan-name">Plan name</label><input id="plan-name" className="input" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} /></div>
          <div className="form-grid"><div className="field"><label className="field-label" htmlFor="plan-monthly">Monthly (Rs)</label><input id="plan-monthly" type="number" className="input" value={editing.monthly} onChange={(event) => setEditing({ ...editing, monthly: Number(event.target.value) })} /></div><div className="field"><label className="field-label" htmlFor="plan-annual">Annual (Rs)</label><input id="plan-annual" type="number" className="input" value={editing.annual} onChange={(event) => setEditing({ ...editing, annual: Number(event.target.value) })} /></div></div>
          <div className="field"><label className="field-label" htmlFor="plan-seats">Seat description</label><input id="plan-seats" className="input" value={editing.seats} onChange={(event) => setEditing({ ...editing, seats: event.target.value })} /></div>
          <label className="checkbox"><input type="checkbox" checked={editing.active} onChange={(event) => setEditing({ ...editing, active: event.target.checked })} /> Plan is active in the admin catalog</label>
        </div>}
      </Modal>
      <ConfirmDialog open={Boolean(deleting)} onClose={() => setDeleting(null)} onConfirm={() => { if (deleting) { setCatalog((value) => value.filter((plan) => plan.id !== deleting.id)); pushToast({ title: 'Admin plan removed', tone: 'info' }) } }} title="Remove this plan from the catalog?" body="This only affects the admin-only local catalog preview. Workspace subscriptions keep their assigned plan id." confirmLabel="Remove plan" danger />
    </>
  )
}
