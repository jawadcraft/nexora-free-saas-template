import { NavLink, Outlet } from 'react-router-dom'
import { settingsNav } from '../../../config/navigation'
import { useAppStore } from '../../../stores/useAppStore'
import { Avatar } from '../../../components/ui/Avatar'
import { PageHeader } from '../../../components/ui/PagePrimitives'

export function SettingsLayout() {
  const session = useAppStore((state) => state.session)
  const workspace = useAppStore((state) => state.workspaceSettings)
  return (
    <>
      <PageHeader kicker="Workspace / Settings" title="Settings" subtitle={`${workspace.name} · profile, workspace, appearance, security and the demo subscription.`} actions={<span className="demo-band"><i /> Changes save locally</span>} />
      <div className="settings-layout">
        <nav className="settings-nav" aria-label="Settings sections">
          <div className="hstack gap-2" style={{ padding: '0 10px 10px', marginBottom: 4, borderBottom: '1px solid var(--border)' }}>
            <Avatar name={session?.name ?? 'Ayesha Rahman'} size="sm" />
            <div style={{ minWidth: 0 }}><strong style={{ display: 'block', fontSize: 10 }}>{session?.name ?? 'Ayesha Rahman'}</strong><span style={{ display: 'block', fontSize: 8, color: 'var(--muted)' }}>{session?.role ?? 'Owner'} · demo</span></div>
          </div>
          {settingsNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/app/settings'} className={({ isActive }) => isActive ? 'active' : ''}>
              <item.icon /> {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="settings-panel">
          <Outlet />
        </div>
      </div>
    </>
  )
}
