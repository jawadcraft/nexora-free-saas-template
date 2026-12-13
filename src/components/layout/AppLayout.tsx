import { Outlet } from 'react-router-dom'
import { useAppStore } from '../../stores/useAppStore'
import { CommandPalette } from '../navigation/CommandPalette'
import { AppSidebar, MobileSidebar } from '../navigation/AppSidebar'
import { AppTopbar } from '../navigation/AppTopbar'

export function AppLayout() {
  const collapsed = useAppStore((state) => state.preferences.sidebarCollapsed)
  return (
    <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <a href="#app-main" className="skip-link">Skip to workspace</a>
      <AppSidebar />
      <MobileSidebar />
      <div className="app-main">
        <AppTopbar />
        <main id="app-main" className="app-content">
          <Outlet />
        </main>
      </div>
      <CommandPalette />
    </div>
  )
}
