import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, BarChart3, Bell, CheckCheck, FolderPlus, LayoutDashboard, ListPlus, Moon, Search,
  Settings, Shield, Sun, Users,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../../stores/useAppStore'
import { useUiStore } from '../../stores/useUiStore'
import { useToastStore } from '../../stores/useToastStore'

export function CommandPalette() {
  const { commandOpen, setCommandOpen } = useUiStore()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const theme = useAppStore((state) => state.preferences.theme)
  const setTheme = useAppStore((state) => state.setTheme)
  const markAllRead = useAppStore((state) => state.markAllNotificationsRead)
  const pushToast = useToastStore((state) => state.push)

  const commands = useMemo(() => [
    { id: 'dashboard', group: 'Navigate', label: 'Open dashboard', icon: LayoutDashboard, run: () => navigate('/app/dashboard') },
    { id: 'projects', group: 'Navigate', label: 'Browse projects', icon: FolderPlus, run: () => navigate('/app/projects') },
    { id: 'tasks', group: 'Navigate', label: 'Browse tasks', icon: ListPlus, run: () => navigate('/app/tasks') },
    { id: 'analytics', group: 'Navigate', label: 'Open analytics', icon: BarChart3, run: () => navigate('/app/analytics') },
    { id: 'team', group: 'Navigate', label: 'View team', icon: Users, run: () => navigate('/app/team') },
    { id: 'notifications', group: 'Navigate', label: 'Open notifications', icon: Bell, run: () => navigate('/app/notifications') },
    { id: 'settings', group: 'Navigate', label: 'Open settings', icon: Settings, run: () => navigate('/app/settings') },
    { id: 'admin', group: 'Navigate', label: 'Open admin overview', icon: Shield, run: () => navigate('/admin/overview') },
    { id: 'create-project', group: 'Create', label: 'Create a project', icon: FolderPlus, run: () => navigate('/app/projects/create') },
    { id: 'create-task', group: 'Create', label: 'Create a task', icon: ListPlus, run: () => navigate('/app/tasks/create') },
    { id: 'theme', group: 'Actions', label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`, icon: theme === 'dark' ? Sun : Moon, run: () => setTheme(theme === 'dark' ? 'light' : 'dark') },
    { id: 'read-all', group: 'Actions', label: 'Mark all notifications read', icon: CheckCheck, run: () => { markAllRead(); pushToast({ title: 'Notifications cleared', text: 'All notifications are marked as read.', tone: 'success' }) } },
  ], [navigate, theme, setTheme, markAllRead, pushToast])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    return term ? commands.filter((command) => `${command.label} ${command.group}`.toLowerCase().includes(term)) : commands
  }, [commands, query])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(!commandOpen)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [commandOpen, setCommandOpen])

  useEffect(() => {
    if (commandOpen) {
      setQuery('')
      setActive(0)
      window.setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [commandOpen])

  if (typeof document === 'undefined') return null
  const grouped = results.reduce<Record<string, typeof results>>((acc, item) => {
    acc[item.group] = [...(acc[item.group] ?? []), item]
    return acc
  }, {})
  const flat = Object.values(grouped).flat()

  const run = (index: number) => {
    const command = flat[index]
    if (!command) return
    setCommandOpen(false)
    command.run()
  }

  return createPortal(
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          className="modal-backdrop command-backdrop"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.14 }}
          onMouseDown={(event) => { if (event.target === event.currentTarget) setCommandOpen(false) }}
        >
          <motion.div
            className="command-modal" role="dialog" aria-modal="true" aria-label="Command palette"
            initial={{ opacity: 0, y: -8, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="command-input-wrap">
              <Search />
              <input
                ref={inputRef}
                className="command-input"
                placeholder="Search commands, pages and actions…"
                value={query}
                onChange={(event) => { setQuery(event.target.value); setActive(0) }}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') { event.preventDefault(); setActive((value) => Math.min(value + 1, flat.length - 1)) }
                  if (event.key === 'ArrowUp') { event.preventDefault(); setActive((value) => Math.max(value - 1, 0)) }
                  if (event.key === 'Enter') { event.preventDefault(); run(active) }
                  if (event.key === 'Escape') setCommandOpen(false)
                }}
                aria-label="Command search"
              />
              <span className="kbd">ESC</span>
            </div>
            <div className="command-list">
              {flat.length === 0 && <div className="command-empty">No command matches “{query}”.</div>}
              {Object.entries(grouped).map(([group, items]) => (
                <div key={group}>
                  <div className="command-group-label">{group}</div>
                  {items.map((item) => {
                    const index = flat.indexOf(item)
                    return (
                      <button key={item.id} className={`command-item ${index === active ? 'active' : ''}`} onMouseEnter={() => setActive(index)} onClick={() => run(index)}>
                        <item.icon />
                        {item.label}
                        <ArrowRight style={{ marginLeft: 'auto', width: 12, height: 12 }} />
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
            <div className="command-foot">
              <span><span className="kbd">↑</span><span className="kbd">↓</span> navigate</span>
              <span><span className="kbd">↵</span> run</span>
              <span><span className="kbd">esc</span> close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
