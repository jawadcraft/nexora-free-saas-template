import {
  Bell, CheckCheck, ChevronRight, CircleHelp, FolderPlus, ListPlus, Menu, Moon, Plus, Search,
  Settings, Sun, UserPlus, Users, Building2, LogOut, Shield, UserRound,
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAppStore } from '../../stores/useAppStore'
import { useUiStore } from '../../stores/useUiStore'
import { Avatar } from '../ui/Avatar'
import { Dropdown } from '../ui/Dropdown'

const labelFor = (segment: string) =>
  ({
    app: 'Workspace', admin: 'Admin', dashboard: 'Dashboard', projects: 'Projects', tasks: 'Tasks', boards: 'Boards',
    calendar: 'Calendar', team: 'Team', customers: 'Customers', files: 'Files', analytics: 'Analytics', reports: 'Reports',
    notifications: 'Notifications', activity: 'Activity', inbox: 'Inbox', search: 'Search', settings: 'Settings',
    create: 'Create', profile: 'Profile', account: 'Account', workspace: 'Workspace', appearance: 'Appearance', security: 'Security',
    billing: 'Billing', plans: 'Plans', invoices: 'Invoices', preferences: 'Preferences', overview: 'Overview', users: 'Users',
    workspaces: 'Workspaces', subscriptions: 'Subscriptions', transactions: 'Transactions', content: 'Content', projectsAdmin: 'Projects',
  })[segment] ?? segment.replaceAll('-', ' ')

export function AppTopbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { notifications, markNotificationRead, markAllNotificationsRead, preferences, setTheme, session, logout, projects, tasks } = useAppStore()
  const { setCommandOpen, setMobileNavOpen } = useUiStore()
  const unread = notifications.filter((item) => !item.read)
  const dark = preferences.theme === 'dark'
  const segments = location.pathname.split('/').filter(Boolean)
  const resolved = segments.map((segment) => {
    if (segment.startsWith('p') && projects.some((item) => item.id === segment)) return projects.find((item) => item.id === segment)?.name ?? segment
    if (segment.startsWith('t') && tasks.some((item) => item.id === segment)) return tasks.find((item) => item.id === segment)?.title ?? segment
    return labelFor(segment)
  })

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="topbar-icon mobile-only" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation"><Menu /></button>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/app/dashboard">NEXORA</Link>
          {resolved.map((label, index) => (
            <span key={`${label}-${index}`} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <ChevronRight />
              {index === resolved.length - 1 ? <span>{label}</span> : <Link to={`/${segments.slice(0, index + 1).join('/')}`}>{label}</Link>}
            </span>
          ))}
        </nav>
        <button className="topbar-search" onClick={() => setCommandOpen(true)} aria-label="Open command palette">
          <Search /> Search workspace <span className="kbd">⌘ K</span>
        </button>
        <div className="topbar-actions">
          <Dropdown
            trigger={({ toggle }) => (
              <button className="topbar-icon" onClick={toggle} aria-label="Create new">
                <Plus />
              </button>
            )}
          >
            <div className="dropdown-label">Create</div>
            <button className="dropdown-item" onClick={() => navigate('/app/tasks/create')}><ListPlus /> New task <span className="kbd" style={{ marginLeft: 'auto' }}>T</span></button>
            <button className="dropdown-item" onClick={() => navigate('/app/projects/create')}><FolderPlus /> New project</button>
            <button className="dropdown-item" onClick={() => navigate('/app/team')}><UserPlus /> Invite teammate</button>
            <button className="dropdown-item" onClick={() => navigate('/app/customers')}><Building2 /> Add customer</button>
          </Dropdown>
          <Dropdown
            trigger={({ toggle }) => (
              <button className="topbar-icon" onClick={toggle} aria-label={`Notifications, ${unread.length} unread`}>
                <Bell />{unread.length > 0 && <span className="unread-dot" />}
              </button>
            )}
          >
            <div className="notification-panel">
              <div className="notification-panel-head">
                <strong>Notifications <span className="badge badge-accent no-dot" style={{ marginLeft: 5 }}>{unread.length}</span></strong>
                <button className="btn btn-ghost btn-sm" onClick={markAllNotificationsRead}><CheckCheck size={12} /> Mark all</button>
              </div>
              <div className="notification-panel-list">
                {notifications.slice(0, 5).map((notification) => (
                  <button key={notification.id} className={`notification-mini ${notification.read ? '' : 'unread'}`} onClick={() => { markNotificationRead(notification.id); if (notification.href) navigate(notification.href) }}>
                    <span className="n-icon"><Bell /></span>
                    <span style={{ minWidth: 0 }}>
                      <strong>{notification.title}</strong>
                      <p>{notification.body}</p>
                      <time>{new Date(notification.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time>
                    </span>
                  </button>
                ))}
              </div>
              <div className="notification-panel-foot"><Link to="/app/notifications">Open notification center</Link></div>
            </div>
          </Dropdown>
          <Link to="/help" className="topbar-icon" aria-label="Help center"><CircleHelp /></Link>
          <button className="topbar-icon" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <div className="topbar-divider" />
          <Dropdown
            trigger={({ toggle }) => (
              <button className="topbar-user" onClick={toggle} aria-label="Open account menu">
                <Avatar name={session?.name ?? 'Ayesha Rahman'} size="sm" />
                <ChevronRight style={{ transform: 'rotate(90deg)' }} />
              </button>
            )}
          >
            <div className="user-menu-head"><strong>{session?.name ?? 'Ayesha Rahman'}</strong><span>{session?.email ?? 'demo@nexora.app'}</span></div>
            <button className="dropdown-item" onClick={() => navigate('/app/settings/profile')}><UserRound /> Profile</button>
            <button className="dropdown-item" onClick={() => navigate('/app/settings')}><Settings /> Settings</button>
            <button className="dropdown-item" onClick={() => navigate('/app/team')}><Users /> Team</button>
            <button className="dropdown-item" onClick={() => navigate('/admin/overview')}><Shield /> Admin area</button>
            <div className="dropdown-sep" />
            <button className="dropdown-item danger" onClick={() => { logout(); navigate('/') }}><LogOut /> Sign out</button>
          </Dropdown>
        </div>
      </div>
    </header>
  )
}
