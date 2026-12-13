import { ArrowLeft, ChevronRight, Command, LogOut, ShieldAlert, UserRound } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { adminNav } from '../../config/navigation'
import { useAppStore } from '../../stores/useAppStore'
import { useUiStore } from '../../stores/useUiStore'
import { Logo } from '../common/Logo'
import { Avatar } from '../ui/Avatar'
import { Dropdown } from '../ui/Dropdown'
import { CommandPalette } from '../navigation/CommandPalette'

export function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const session = useAppStore((state) => state.session)
  const logout = useAppStore((state) => state.logout)
  const { setCommandOpen } = useUiStore()
  const current = location.pathname.split('/').filter(Boolean).pop() ?? 'overview'

  return (
    <div className="admin-shell">
      <a href="#admin-main" className="skip-link">Skip to admin content</a>
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="sidebar-brand">
          <Logo to="/admin/overview" />
        </div>
        <div className="admin-env"><i /> Platform demo · simulated admin</div>
        <nav>
          {adminNav.map((section) => (
            <div key={section.label}>
              <div className="admin-side-section">{section.label}</div>
              {section.items.map((item) => (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => `admin-side-link ${isActive ? 'active' : ''}`}>
                  <item.icon /> {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div style={{ marginTop: 'auto', paddingTop: 18 }}>
          <Link to="/app/dashboard" className="admin-side-link"><ArrowLeft /> Back to workspace</Link>
          <Dropdown
            align="left"
            trigger={({ toggle }) => (
              <button className="sidebar-user" onClick={toggle} aria-label="Admin account menu">
                <Avatar name={session?.name ?? 'Ayesha Rahman'} size="sm" />
                <span className="meta"><strong>{session?.name ?? 'Ayesha Rahman'}</strong><span>Platform owner</span></span>
              </button>
            )}
          >
            <button className="dropdown-item" onClick={() => navigate('/app/settings/profile')}><UserRound /> Profile</button>
            <button className="dropdown-item" onClick={() => navigate('/admin/settings')}><ShieldAlert /> Admin settings</button>
            <div className="dropdown-sep" />
            <button className="dropdown-item danger" onClick={() => { logout(); navigate('/') }}><LogOut /> Sign out</button>
          </Dropdown>
        </div>
      </aside>
      <div style={{ minWidth: 0 }}>
        <header className="admin-topbar">
          <div className="hstack gap-2" style={{ minWidth: 0 }}>
            <span className="admin-flag">Admin</span>
            <ChevronRight size={12} style={{ color: 'var(--faint)' }} />
            <span style={{ fontSize: 11, fontWeight: 650, textTransform: 'capitalize' }}>{current.replaceAll('-', ' ')}</span>
          </div>
          <div className="topbar-actions" style={{ marginLeft: 'auto' }}>
            <button className="topbar-search" onClick={() => setCommandOpen(true)} style={{ width: 200 }}>
              <Command /> Command <span className="kbd">⌘K</span>
            </button>
            <Link to="/app/dashboard" className="btn btn-sm">Workspace</Link>
            <Avatar name={session?.name ?? 'Ayesha Rahman'} size="sm" />
          </div>
        </header>
        <main id="admin-main" className="admin-content">
          <Outlet />
        </main>
      </div>
      <CommandPalette />
    </div>
  )
}
