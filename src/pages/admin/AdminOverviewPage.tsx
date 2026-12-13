import { Activity, ArrowRight, Building2, CircleDollarSign, FolderKanban, TrendingUp, UserPlus, Users, WalletCards } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { formatPkrCompact } from '../../utils/currency'
import { Avatar } from '../../components/ui/Avatar'
import { StatusBadge } from '../../components/ui/Badge'

const tooltipStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 10, color: 'var(--ink)' }
const palette = ['var(--accent)', 'var(--teal)', 'var(--warning)', 'var(--danger)']

export function AdminOverviewPage() {
  usePageMeta('Admin overview', 'Platform overview for the NEXORA admin demo.')
  const { adminUsers, adminWorkspaces, transactions, activities, projects, teamMembers } = useAppStore()
  const activeUsers = adminUsers.filter((user) => user.status === 'Active').length
  const activeSubscriptions = adminWorkspaces.filter((workspace) => workspace.status === 'Active').length
  const revenue = transactions.filter((transaction) => transaction.status === 'Succeeded').reduce((sum, transaction) => sum + transaction.amount, 0)
  const planData = ['starter', 'professional', 'enterprise'].map((plan, index) => ({ name: plan, value: adminWorkspaces.filter((workspace) => workspace.plan === plan).length, color: palette[index] }))
  const growth = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(2026, 11 - (5 - index), 1)
    const month = date.getMonth()
    return {
      month: date.toLocaleDateString(undefined, { month: 'short' }),
      users: adminUsers.filter((user) => { const joined = new Date(user.joinedAt); return joined.getMonth() === month && joined.getFullYear() === date.getFullYear() }).length + 3 + index,
      workspaces: adminWorkspaces.filter((workspace) => { const created = new Date(workspace.createdAt); return created.getMonth() === month }).length + 1,
    }
  })
  const planRevenue = ['starter', 'professional', 'enterprise'].map((plan) => ({ name: plan[0].toUpperCase() + plan.slice(1), revenue: transactions.filter((transaction) => transaction.plan === plan && transaction.status === 'Succeeded').reduce((sum, transaction) => sum + transaction.amount, 0) }))
  return (
    <>
      <div className="admin-page-head">
        <div><div className="hstack gap-2"><span className="admin-flag">Admin workspace</span><span className="mono" style={{ color: 'var(--faint)' }}>13 Dec 2026</span></div><h1>Platform overview</h1><p>A simulated control room for the NEXORA SaaS demo. Every number is derived from local seeded records.</p></div>
        <div className="hstack gap-1"><Link to="/app/dashboard" className="btn btn-sm">Member workspace</Link><Link to="/admin/users" className="btn btn-sm btn-primary">Manage users <ArrowRight /></Link></div>
      </div>
      <div className="admin-stat-grid">
        <div className="admin-stat"><span><Users size={10} style={{ display: 'inline', marginRight: 3 }} />Total users</span><strong>{adminUsers.length}</strong><em>+12.4% demo growth</em></div>
        <div className="admin-stat"><span><Activity size={10} style={{ display: 'inline', marginRight: 3 }} />Active users</span><strong>{activeUsers}</strong><em>{Math.round((activeUsers / adminUsers.length) * 100)}% of directory</em></div>
        <div className="admin-stat"><span><Building2 size={10} style={{ display: 'inline', marginRight: 3 }} />Workspaces</span><strong>{adminWorkspaces.length}</strong><em>{activeSubscriptions} active subscriptions</em></div>
        <div className="admin-stat"><span><CircleDollarSign size={10} style={{ display: 'inline', marginRight: 3 }} />Demo revenue</span><strong>{formatPkrCompact(revenue)}</strong><em>settled demo transactions</em></div>
      </div>
      <div className="admin-grid" style={{ marginTop: 12 }}>
        <div className="admin-main">
          <div className="card">
            <div className="card-header"><div><div className="card-title">User & workspace growth</div><div className="card-sub">Six-month demo trend · illustrative aggregation</div></div><TrendingUp size={14} style={{ color: 'var(--success)' }} /></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={growth} margin={{ top: 8, right: 4, left: -26, bottom: 0 }}>
                  <defs><linearGradient id="adminUsers" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={0.3} /><stop offset="100%" stopColor="var(--accent)" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 8 }} allowDecimals={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="users" stroke="var(--accent)" strokeWidth={2} fill="url(#adminUsers)" />
                  <Area type="monotone" dataKey="workspaces" stroke="var(--teal)" strokeWidth={1.6} fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div><div className="card-title">Recent registrations</div><div className="card-sub">Newest demo accounts</div></div><Link to="/admin/users" className="section-link" style={{ fontSize: 9 }}>All users</Link></div>
            <div className="card-body" style={{ padding: 0 }}>
              <div className="table-wrap"><table className="table"><thead><tr><th>User</th><th>Plan</th><th>Status</th><th>Joined</th></tr></thead><tbody>{adminUsers.slice(0, 5).map((user) => <tr key={user.id}><td><div className="hstack gap-2"><Avatar name={user.name} size="sm" /><div><div className="cell-main">{user.name}</div><div className="cell-sub">{user.email}</div></div></div></td><td style={{ textTransform: 'capitalize' }}>{user.plan}</td><td><StatusBadge status={user.status} /></td><td>{new Date(user.joinedAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>
            </div>
          </div>
        </div>
        <div className="admin-side">
          <div className="card card-pad">
            <div className="card-title">Plan distribution</div>
            <ResponsiveContainer width="100%" height={150}><PieChart><Pie data={planData} dataKey="value" nameKey="name" innerRadius={38} outerRadius={58} paddingAngle={4} stroke="none">{planData.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip contentStyle={tooltipStyle} /></PieChart></ResponsiveContainer>
            <div className="admin-donut-legend">{planData.map((item) => <span key={item.name}><span className="hstack gap-1" style={{ color: 'var(--muted)' }}><i style={{ background: item.color }} />{item.name}</span><b>{item.value} workspaces</b></span>)}</div>
          </div>
          <div className="card card-pad">
            <div className="card-title">Subscription revenue by plan</div>
            <ResponsiveContainer width="100%" height={130}><BarChart data={planRevenue} margin={{ top: 8, right: 0, left: -28, bottom: 0 }}><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 7 }} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 7 }} /><Tooltip contentStyle={tooltipStyle} /><Bar dataKey="revenue" fill="var(--accent)" radius={[3, 3, 0, 0]} barSize={16} /></BarChart></ResponsiveContainer>
            <div className="hstack between" style={{ fontSize: 8.5, color: 'var(--muted)', marginTop: 3 }}><span>Demo transactions only</span><span className="badge badge-outline no-dot">PKR</span></div>
          </div>
          <div className="card card-pad">
            <div className="hstack between"><div className="card-title">Workspace activity</div><Activity size={13} style={{ color: 'var(--muted)' }} /></div>
            {activities.slice(0, 5).map((item) => <div className="admin-activity-row" key={item.id}><span className="dot dot-accent" /><span><strong>{teamMembers.find((member) => member.id === item.actorId)?.name.split(' ')[0]}</strong> {item.action} {item.target}</span><time>{new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time></div>)}
          </div>
          <div className="card card-pad">
            <div className="hstack between"><div><div className="card-title">Platform pulse</div><div className="card-sub">Seeded totals</div></div><WalletCards size={14} style={{ color: 'var(--success)' }} /></div>
            <div className="grid-2" style={{ marginTop: 10 }}>{[[FolderKanban, 'Projects', projects.length], [Users, 'Members', teamMembers.length], [Building2, 'Workspaces', adminWorkspaces.length], [UserPlus, 'Admin users', adminUsers.length]].map(([Icon, label, value]) => { const Component = Icon as typeof Users; return <div className="panel-flat" key={label as string} style={{ padding: 10 }}><Component size={12} style={{ color: 'var(--muted)' }} /><div style={{ fontFamily: 'var(--font-display)', fontSize: 19, letterSpacing: '-.04em', marginTop: 5 }}>{value as number}</div><div style={{ fontSize: 8, color: 'var(--muted)' }}>{label as string}</div></div> })}</div>
          </div>
        </div>
      </div>
      <div className="hstack gap-2 wrap" style={{ marginTop: 13, fontSize: 9, color: 'var(--faint)' }}><Activity size={10} /> Admin metrics are simulated from local seed data. No production authorization or real revenue is represented.</div>
    </>
  )
}
