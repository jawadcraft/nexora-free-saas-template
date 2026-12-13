import { Moon, Sun } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { useAppStore } from '../../stores/useAppStore'
import { Logo } from '../common/Logo'

export function AuthLayout() {
  const theme = useAppStore((state) => state.preferences.theme)
  const setTheme = useAppStore((state) => state.setTheme)
  const dark = theme === 'dark'
  return (
    <div className="auth-shell">
      <a href="#auth-main" className="skip-link">Skip to form</a>
      <aside className="auth-aside">
        <Logo />
        <div>
          <div className="mono" style={{ color: 'rgba(244,241,234,.6)', marginBottom: 20 }}>The intelligent workspace</div>
          <p className="auth-quote">One workspace.<br />Complete control.<br /><em>Better decisions.</em></p>
          <div style={{ marginTop: 28, maxWidth: 360, fontSize: 11, lineHeight: 1.7, color: 'rgba(244,241,234,.55)' }}>
            A fictional SaaS environment built to be explored: projects, people, customers and the numbers that connect them.
          </div>
        </div>
        <div className="auth-proof">
          <span><i /> Local-first demo</span>
          <span>No API key required</span>
          <span>React + TypeScript</span>
        </div>
      </aside>
      <main id="auth-main" className="auth-main" style={{ position: 'relative' }}>
        <div className="auth-top">
          <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
        <Outlet />
      </main>
    </div>
  )
}
