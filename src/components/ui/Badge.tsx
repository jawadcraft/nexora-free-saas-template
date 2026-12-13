import type { ReactNode } from 'react'

export function Badge({ children, tone = 'default', dot = true, className = '' }: { children: ReactNode; tone?: 'default' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'outline'; dot?: boolean; className?: string }) {
  return <span className={`badge ${tone === 'default' ? '' : `badge-${tone}`} ${dot ? '' : 'no-dot'} ${className}`}>{children}</span>
}

export function Progress({ value, tone, className = '' }: { value: number; tone?: 'success' | 'warning'; className?: string }) {
  return (
    <div className={`progress ${tone === 'success' ? 'progress-success' : tone === 'warning' ? 'progress-warning' : ''} ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

const statusTone = (status: string): 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'default' => {
  if (['Active', 'Done', 'Paid', 'Succeeded', 'Completed', 'online'].includes(status)) return 'success'
  if (['Planning', 'Todo', 'Lead', 'Open', 'Pending', 'Invited', 'Trial', 'away'].includes(status)) return 'warning'
  if (['Urgent', 'At risk', 'Churned', 'Suspended', 'Void', 'Refunded', 'Paused', 'late'].includes(status)) return 'danger'
  if (['In progress', 'Review', 'High', 'Professional', 'enterprise'].includes(status)) return 'accent'
  if (['On hold', 'Medium', 'Backlog', 'Starter', 'starter', 'offline'].includes(status)) return 'info'
  return 'default'
}

export function StatusBadge({ status }: { status: string }) {
  return <Badge tone={statusTone(status)}>{status}</Badge>
}

export function PriorityBadge({ priority }: { priority: string }) {
  return <Badge tone={statusTone(priority)}>{priority}</Badge>
}
