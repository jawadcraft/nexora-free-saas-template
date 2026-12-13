import { Activity, ArrowRight, Building2, CircleDollarSign } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { AdminUser, AdminWorkspace, Project, Transaction } from '../../types'
import { formatPkr } from '../../utils/currency'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import { AdminTable } from '../../components/admin/AdminTable'
import { Avatar } from '../../components/ui/Avatar'
import { PriorityBadge, Progress, StatusBadge } from '../../components/ui/Badge'

export function AdminUsersPage() {
  usePageMeta('Admin users', 'Manage demo users in the NEXORA admin area.')
  const { adminUsers, createAdminUser, updateAdminUser, deleteAdminUser } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  return (
    <>
      <div className="admin-page-head"><div><span className="admin-flag">Admin</span><h1>Users</h1><p>A simulated user directory. Create, edit, filter, export and remove local records.</p></div><Link to="/app/team" className="btn btn-sm">Member team view <ArrowRight /></Link></div>
      <AdminTable
        rows={adminUsers}
        columns={[
          { key: 'user', label: 'User', render: (user) => <div className="hstack gap-2"><Avatar name={user.name} size="sm" /><div><div className="cell-main">{user.name}</div><div className="cell-sub">{user.email}</div></div></div>, csv: (user) => user.name, sortValue: (user) => user.name },
          { key: 'plan', label: 'Plan', render: (user) => <span className={`badge ${user.plan === 'enterprise' ? 'badge-accent' : user.plan === 'professional' ? 'badge-info' : 'badge-outline'} no-dot`} style={{ textTransform: 'capitalize' }}>{user.plan}</span>, csv: (user) => user.plan },
          { key: 'status', label: 'Status', render: (user) => <StatusBadge status={user.status} />, csv: (user) => user.status, sortValue: (user) => user.status },
          { key: 'workspaces', label: 'Workspaces', render: (user) => user.workspaces, csv: (user) => user.workspaces },
          { key: 'joinedAt', label: 'Joined', render: (user) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9 }}>{user.joinedAt}</span>, csv: (user) => user.joinedAt, sortValue: (user) => user.joinedAt },
        ]}
        filters={[{ label: 'Plans', key: 'plan', options: ['starter', 'professional', 'enterprise'] }, { label: 'Statuses', key: 'status', options: ['Active', 'Invited', 'Suspended'] }]}
        searchText={(user) => `${user.name} ${user.email} ${user.plan} ${user.status}`}
        editFields={[{ key: 'name', label: 'Full name' }, { key: 'email', label: 'Email' }, { key: 'plan', label: 'Plan', type: 'select', options: ['starter', 'professional', 'enterprise'] }, { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Invited', 'Suspended'] }, { key: 'workspaces', label: 'Workspace count', type: 'number' }]}
        onSave={(user) => {
          if (user.id) { updateAdminUser(user.id, user); pushToast({ title: 'User updated', tone: 'success' }) }
          else { createAdminUser({ name: user.name, email: user.email, plan: user.plan, status: user.status, workspaces: user.workspaces }); pushToast({ title: 'User created', text: 'A new local admin record.', tone: 'success' }) }
        }}
        onDelete={(user) => { deleteAdminUser(user.id); pushToast({ title: 'User removed', tone: 'info' }) }}
        makeNewRow={() => ({ id: '', name: 'New demo user', email: 'new.user@nexora.demo', plan: 'starter', status: 'Invited', joinedAt: '2026-12-13', workspaces: 1 } as AdminUser)}
        addLabel="Add user"
        exportName="nexora-admin-users"
      />
    </>
  )
}

export function AdminWorkspacesPage() {
  usePageMeta('Admin workspaces', 'Manage demo workspaces in the NEXORA admin area.')
  const { adminWorkspaces, createAdminWorkspace, updateAdminWorkspace } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  return (
    <>
      <div className="admin-page-head"><div><span className="admin-flag">Admin</span><h1>Workspaces</h1><p>Every demo tenant, its owner, plan and member count.</p></div><span className="hstack gap-1" style={{ fontSize: 9, color: 'var(--muted)' }}><Building2 size={11} /> {adminWorkspaces.length} workspaces</span></div>
      <AdminTable
        rows={adminWorkspaces}
        columns={[
          { key: 'name', label: 'Workspace', render: (workspace) => <div><div className="cell-main">{workspace.name}</div><div className="cell-sub">Owner: {workspace.owner}</div></div>, csv: (workspace) => workspace.name, sortValue: (workspace) => workspace.name },
          { key: 'plan', label: 'Plan', render: (workspace) => <span className={`badge ${workspace.plan === 'enterprise' ? 'badge-accent' : workspace.plan === 'professional' ? 'badge-info' : 'badge-outline'} no-dot`} style={{ textTransform: 'capitalize' }}>{workspace.plan}</span>, csv: (workspace) => workspace.plan },
          { key: 'members', label: 'Members', render: (workspace) => workspace.members, csv: (workspace) => workspace.members, sortValue: (workspace) => workspace.members },
          { key: 'status', label: 'Status', render: (workspace) => <StatusBadge status={workspace.status} />, csv: (workspace) => workspace.status },
          { key: 'createdAt', label: 'Created', render: (workspace) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9 }}>{workspace.createdAt}</span>, csv: (workspace) => workspace.createdAt },
        ]}
        filters={[{ label: 'Plans', key: 'plan', options: ['starter', 'professional', 'enterprise'] }, { label: 'Statuses', key: 'status', options: ['Active', 'Trial', 'Paused'] }]}
        searchText={(workspace) => `${workspace.name} ${workspace.owner} ${workspace.plan} ${workspace.status}`}
        editFields={[{ key: 'name', label: 'Workspace name' }, { key: 'owner', label: 'Owner' }, { key: 'plan', label: 'Plan', type: 'select', options: ['starter', 'professional', 'enterprise'] }, { key: 'members', label: 'Members', type: 'number' }, { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Trial', 'Paused'] }]}
        onSave={(workspace) => {
          if (workspace.id) { updateAdminWorkspace(workspace.id, workspace); pushToast({ title: 'Workspace updated', tone: 'success' }) }
          else { createAdminWorkspace({ name: workspace.name, owner: workspace.owner, plan: workspace.plan, members: workspace.members, status: workspace.status }); pushToast({ title: 'Workspace created', tone: 'success' }) }
        }}
        makeNewRow={() => ({ id: '', name: 'New demo workspace', owner: 'Ayesha Rahman', plan: 'professional', members: 3, status: 'Trial', createdAt: '2026-12-13' } as AdminWorkspace)}
        addLabel="Add workspace"
        exportName="nexora-admin-workspaces"
      />
    </>
  )
}

export function AdminProjectsPage() {
  usePageMeta('Admin projects', 'Oversight of every project in the demo platform.')
  const { projects, teamMembers, createProject, updateProject, deleteProject } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  return (
    <>
      <div className="admin-page-head"><div><span className="admin-flag">Admin</span><h1>Projects</h1><p>Cross-workspace project oversight. Edits here update the member workspace too.</p></div><Link to="/app/projects/create" className="btn btn-sm">Full project form <ArrowRight /></Link></div>
      <AdminTable
        rows={projects}
        columns={[
          { key: 'project', label: 'Project', render: (project) => <div className="hstack gap-2"><span className="project-glyph" style={{ background: project.color, width: 25, height: 25, fontSize: 8 }}>{project.name.slice(0, 2).toUpperCase()}</span><div><div className="cell-main">{project.name}</div><div className="cell-sub">{project.tags.join(' · ')}</div></div></div>, csv: (project) => project.name, sortValue: (project) => project.name },
          { key: 'owner', label: 'Owner', render: (project) => <span className="hstack gap-1" style={{ fontSize: 10 }}><Avatar name={teamMembers.find((member) => member.id === project.ownerId)?.name ?? 'Unassigned'} size="sm" />{teamMembers.find((member) => member.id === project.ownerId)?.name.split(' ')[0]}</span>, csv: (project) => teamMembers.find((member) => member.id === project.ownerId)?.name ?? '' },
          { key: 'status', label: 'Status', render: (project) => <StatusBadge status={project.status} />, csv: (project) => project.status },
          { key: 'priority', label: 'Priority', render: (project) => <PriorityBadge priority={project.priority} />, csv: (project) => project.priority },
          { key: 'progress', label: 'Progress', render: (project) => <div className="hstack gap-1"><Progress value={project.progress} /><span style={{ fontFamily: 'var(--font-mono)', fontSize: 8 }}>{project.progress}%</span></div>, csv: (project) => `${project.progress}%`, sortValue: (project) => project.progress },
          { key: 'dueDate', label: 'Due', render: (project) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9 }}>{project.dueDate}</span>, csv: (project) => project.dueDate },
        ]}
        filters={[{ label: 'Statuses', key: 'status', options: ['Planning', 'Active', 'On hold', 'Completed'] }, { label: 'Priorities', key: 'priority', options: ['Urgent', 'High', 'Medium', 'Low'] }]}
        searchText={(project) => `${project.name} ${project.description} ${project.tags.join(' ')}`}
        editFields={[{ key: 'name', label: 'Project name' }, { key: 'description', label: 'Description', type: 'textarea' }, { key: 'status', label: 'Status', type: 'select', options: ['Planning', 'Active', 'On hold', 'Completed'] }, { key: 'priority', label: 'Priority', type: 'select', options: ['Urgent', 'High', 'Medium', 'Low'] }, { key: 'progress', label: 'Progress %', type: 'number' }, { key: 'dueDate', label: 'Due date', type: 'date' }]}
        onSave={(project) => {
          if (project.id) { updateProject(project.id, project); pushToast({ title: 'Project updated', tone: 'success' }) }
          else { createProject({ name: project.name, description: project.description, status: project.status, priority: project.priority, ownerId: project.ownerId, memberIds: project.memberIds, progress: project.progress, startDate: project.startDate, dueDate: project.dueDate, tags: project.tags, color: project.color }); pushToast({ title: 'Project created', tone: 'success' }) }
        }}
        onDelete={(project) => { deleteProject(project.id); pushToast({ title: 'Project removed', tone: 'info' }) }}
        makeNewRow={() => ({ id: '', name: 'New admin project', description: 'Created from the admin demo table.', status: 'Planning', priority: 'Medium', ownerId: 'tm1', memberIds: ['tm1'], progress: 0, startDate: '2026-12-13', dueDate: '2027-01-31', createdAt: '2026-12-13', tags: ['Admin'], color: '#4f5b50' } as Project)}
        addLabel="Add project"
        exportName="nexora-admin-projects"
      />
    </>
  )
}

export function AdminTransactionsPage() {
  usePageMeta('Admin transactions', 'Inspect and manage simulated transactions.')
  const { transactions, createTransaction, updateTransaction, deleteTransaction } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  return (
    <>
      <div className="admin-page-head"><div><span className="admin-flag">Admin</span><h1>Transactions</h1><p>Demonstration payment records. Nothing here touched a payment processor.</p></div><span className="hstack gap-1" style={{ fontSize: 9, color: 'var(--muted)' }}><CircleDollarSign size={11} /> {transactions.length} demo records</span></div>
      <AdminTable
        rows={transactions}
        columns={[
          { key: 'id', label: 'Transaction', render: (transaction) => <div><div className="cell-main">{transaction.id.toUpperCase()}</div><div className="cell-sub">{transaction.customer}</div></div>, csv: (transaction) => transaction.id, sortValue: (transaction) => transaction.id },
          { key: 'plan', label: 'Plan', render: (transaction) => <span style={{ textTransform: 'capitalize' }}>{transaction.plan}</span>, csv: (transaction) => transaction.plan },
          { key: 'amount', label: 'Amount', render: (transaction) => formatPkr(transaction.amount), csv: (transaction) => formatPkr(transaction.amount), sortValue: (transaction) => transaction.amount },
          { key: 'status', label: 'Status', render: (transaction) => <StatusBadge status={transaction.status} />, csv: (transaction) => transaction.status },
          { key: 'date', label: 'Date', render: (transaction) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9 }}>{transaction.date}</span>, csv: (transaction) => transaction.date },
        ]}
        filters={[{ label: 'Statuses', key: 'status', options: ['Succeeded', 'Pending', 'Refunded'] }, { label: 'Plans', key: 'plan', options: ['starter', 'professional', 'enterprise'] }]}
        searchText={(transaction) => `${transaction.id} ${transaction.customer} ${transaction.plan} ${transaction.status}`}
        editFields={[{ key: 'customer', label: 'Customer' }, { key: 'amount', label: 'Amount', type: 'number' }, { key: 'plan', label: 'Plan', type: 'select', options: ['starter', 'professional', 'enterprise'] }, { key: 'status', label: 'Status', type: 'select', options: ['Succeeded', 'Pending', 'Refunded'] }, { key: 'date', label: 'Date', type: 'date' }]}
        onSave={(transaction) => {
          if (transaction.id) { updateTransaction(transaction.id, transaction); pushToast({ title: 'Transaction updated', tone: 'success' }) }
          else { createTransaction({ customer: transaction.customer, amount: transaction.amount, plan: transaction.plan, status: transaction.status, date: transaction.date }); pushToast({ title: 'Transaction created', text: 'A simulated record was added.', tone: 'success' }) }
        }}
        onDelete={(transaction) => { deleteTransaction(transaction.id); pushToast({ title: 'Transaction removed', tone: 'info' }) }}
        makeNewRow={() => ({ id: '', customer: 'New demo customer', amount: 420, plan: 'professional', status: 'Pending', date: '2026-12-13' } as Transaction)}
        addLabel="Add transaction"
        exportName="nexora-admin-transactions"
      />
      <div className="hstack gap-2" style={{ marginTop: 12, fontSize: 9, color: 'var(--faint)' }}><Activity size={10} /> All financial values are fictional demo figures.</div>
    </>
  )
}
