import { Bell, CheckCheck, CreditCard, FolderKanban, ListChecks, Settings, Trash2, UserRound, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import type { Notification } from '../../types'
import { EmptyState, PageHeader } from '../../components/ui/PagePrimitives'

const iconFor = (type: Notification['type']) => type === 'task' ? ListChecks : type === 'project' ? FolderKanban : type === 'team' ? Users : type === 'billing' ? CreditCard : type === 'customer' ? UserRound : Bell

export function NotificationsPage() {
  usePageMeta('Notifications', 'Notification center for the NEXORA demo.')
  const { notifications, markNotificationRead, markAllNotificationsRead, clearNotifications } = useAppStore()
  const [filter, setFilter] = useState('All')
  const [unreadOnly, setUnreadOnly] = useState(false)
  const filtered = notifications.filter((notification) => (filter === 'All' || notification.type === filter) && (!unreadOnly || !notification.read))
  const unread = notifications.filter((notification) => !notification.read).length
  return (
    <>
      <PageHeader kicker="Workspace / Notifications" title="Notifications" subtitle="A record of what changed and where it might need you. Read state is stored locally." actions={<><Link to="/app/settings/notifications" className="btn btn-sm"><Settings /> Preferences</Link><button className="btn btn-sm" onClick={markAllNotificationsRead}><CheckCheck /> Mark all read</button></>} />
      <div className="toolbar">
        <div className="filter-bar">{[['All'], ['task'], ['project'], ['team'], ['billing'], ['customer'], ['system']].map(([item]) => <button key={item} className={`filter-chip ${filter === item ? 'active' : ''}`} onClick={() => setFilter(item)}>{item === 'All' ? 'All types' : item}</button>)}</div>
        <span className="toolbar-spacer" />
        <label className="checkbox"><input type="checkbox" checked={unreadOnly} onChange={(event) => setUnreadOnly(event.target.checked)} /> Unread only</label>
        <span className="badge badge-accent no-dot">{unread} unread</span>
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        {filtered.length === 0 ? <EmptyState title="No notifications here." text="Change the filter or mark the demo data reset to bring the seeded notifications back." /> : (
          <div className="notification-list">
            {filtered.map((notification) => {
              const Icon = iconFor(notification.type)
              return (
                <div className={`notification-row ${notification.read ? '' : 'unread'}`} key={notification.id}>
                  <span className="n-icon"><Icon /></span>
                  <div className="n-main">
                    <strong>{notification.title}{!notification.read && <i />}</strong>
                    <p>{notification.body}</p>
                    <div className="hstack gap-2" style={{ marginTop: 5 }}>
                      <span className="chip">{notification.type}</span>
                      {notification.href && <Link to={notification.href} className="section-link" style={{ fontSize: 9, border: 0 }} onClick={() => markNotificationRead(notification.id)}>Open context</Link>}
                    </div>
                  </div>
                  <div className="vstack" style={{ alignItems: 'flex-end', gap: 5 }}>
                    <time>{new Date(notification.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time>
                    {!notification.read && <button className="btn btn-ghost btn-sm" onClick={() => markNotificationRead(notification.id)}>Mark read</button>}
                  </div>
                </div>
              )
            })}
          </div>
        )}
        <div className="card-footer"><span style={{ fontSize: 9, color: 'var(--muted)' }}>{filtered.length} shown · {notifications.length} total</span><button className="btn btn-ghost btn-sm" onClick={clearNotifications}><Trash2 /> Clear all</button></div>
      </div>
    </>
  )
}
