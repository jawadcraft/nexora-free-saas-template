import { ChevronDown, ChevronsLeft, ChevronsRight, Crown, LogOut, Settings, Sparkles, UserRound, X } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { appNav, appUtilityNav } from '../../config/navigation'
import { useAppStore } from '../../stores/useAppStore'
import { useUiStore } from '../../stores/useUiStore'
import { Avatar } from '../ui/Avatar'
import { Dropdown } from '../ui/Dropdown'
import { Logo } from '../common/Logo'

function SidebarBody({ mobile = false, close }: { mobile?: boolean; close?: () => void }) {
  const { workspaceSettings, preferences, updatePreferences, session, logout, notifications, conversations } = useAppStore()
  const navigate = useNavigate()
  const collapsed = !mobile && preferences.sidebarCollapsed
  const unreadNotifications = notifications.filter((item) => !item.read).length
  const unreadMessages = conversations.reduce((sum, item) => sum + item.unread, 0)

  return (
    <div className="sidebar-inner">
      <div className="sidebar-brand">
        <Logo />
        {mobile ? (
          <button className="sidebar-collapse" onClick={close} aria-label="Close navigation"><X size={15} /></button>
        ) : (
          <button className="sidebar-collapse" onClick={() => updatePreferences({ sidebarCollapsed: !preferences.sidebarCollapsed })} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            {collapsed ? <ChevronsRight size={14} /> : <ChevronsLeft size={14} />}
          </button>
        )}
      </div>

      <Dropdown
        align="left"
        trigger={({ toggle }) => (
          <button className="workspace-switch" onClick={toggle} aria-label="Switch workspace">
            <span className="avatar avatar-sm" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>NX</span>
            <span className="ws-meta"><strong>{workspaceSettings.name}</strong><span>Professional · 8 seats</span></span>
            <ChevronDown />
          </button>
        )}
      >
        <div className="dropdown-label">Workspaces</div>
        <button className="dropdown-item"><span className="dot dot-accent" /> {workspaceSettings.name} <span className="badge badge-accent no-dot" style={{ marginLeft: 'auto' }}>Current</span></button>
        <button className="dropdown-item"><span className="dot" /> Northstar Labs</button>
        <button className="dropdown-item"><span className="dot" /> Looma Design</button>
        <div className="dropdown-sep" />
        <button className="dropdown-item" onClick={() => navigate('/app/settings/workspace')}><Settings /> Workspace settings</button>
      </Dropdown>

      <nav className="side-nav" aria-label={mobile ? 'Mobile application' : 'Application'}>
        {appNav.map((section) => (
          <div className="side-section" key={section.label}>
            <div className="side-section-label">{section.label}</div>
            {section.items.map((item) => {
              const badge = item.label === 'Notifications' ? unreadNotifications : item.label === 'Inbox' ? unreadMessages : item.badge
              return (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`} onClick={close} title={item.label}>
                  <item.icon />
                  <span>{item.label}</span>
                  {badge ? <span className="side-badge">{badge}</span> : null}
                </NavLink>
              )
            })}
          </div>
        ))}
        <div className="side-section">
          <div className="side-section-label">Utilities</div>
          {appUtilityNav.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`} onClick={close} title={item.label}>
              <item.icon />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="sidebar-bottom">
        {!collapsed && (
          <div className="upgrade-card">
            <strong><Crown /> Professional plan</strong>
            <p>8 of 25 seats used. Unlock advanced reports and custom roles.</p>
            <button className="btn btn-primary" onClick={() => { navigate('/app/settings/billing/plans'); close?.() }}>Manage plan</button>
          </div>
        )}
        <Dropdown
          align="left"
          trigger={({ toggle }) => (
            <button className="sidebar-user" onClick={toggle} aria-label="Open user menu">
              <Avatar name={session?.name ?? 'Ayesha Rahman'} size="sm" />
              <span className="meta"><strong>{session?.name ?? 'Ayesha Rahman'}</strong><span>{session?.role ?? 'Owner'} · NEXORA Studio</span></span>
              <ChevronDown />
            </button>
          )}
        >
          <div className="user-menu-head"><strong>{session?.name ?? 'Ayesha Rahman'}</strong><span>{session?.email ?? 'demo@nexora.app'}</span></div>
          <button className="dropdown-item" onClick={() => navigate('/app/settings/profile')}><UserRound /> Profile</button>
          <button className="dropdown-item" onClick={() => navigate('/app/settings')}><Settings /> Settings</button>
          <button className="dropdown-item" onClick={() => navigate('/app/settings/billing')}><Sparkles /> Billing</button>
          <div className="dropdown-sep" />
          <button className="dropdown-item danger" onClick={() => { logout(); navigate('/') }}><LogOut /> Sign out</button>
        </Dropdown>
      </div>
    </div>
  )
}

export function AppSidebar() {
  return <aside className="sidebar"><SidebarBody /></aside>
}

export function MobileSidebar() {
  const { mobileNavOpen, setMobileNavOpen } = useUiStore()
  if (!mobileNavOpen) return null
  return (
    <>
      <div className="mobile-drawer-backdrop" onClick={() => setMobileNavOpen(false)} />
      <aside className="mobile-drawer" aria-label="Mobile navigation">
        <SidebarBody mobile close={() => setMobileNavOpen(false)} />
      </aside>
    </>
  )
}
