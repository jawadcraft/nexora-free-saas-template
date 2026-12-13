import {
  ArrowRight, BarChart3, Building2, FileText, FolderOpen, ListChecks, Mail, ReceiptText,
  Search as SearchIcon, Sparkles, Users, X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { formatPkr } from '../../utils/currency'
import { PageHeader } from '../../components/ui/PagePrimitives'

type SearchItem = { id: string; title: string; subtitle: string; category: string; to: string }

const categories = ['All', 'Projects', 'Tasks', 'Team', 'Customers', 'Files', 'Reports', 'Messages', 'Invoices']
const iconFor = (category: string) => category === 'Projects' ? FolderOpen : category === 'Tasks' ? ListChecks : category === 'Team' ? Users : category === 'Customers' ? Building2 : category === 'Files' ? FileText : category === 'Reports' ? BarChart3 : category === 'Messages' ? Mail : ReceiptText

export function SearchPage() {
  usePageMeta('Search', 'Search across the NEXORA workspace.')
  const { projects, tasks, teamMembers, customers, files, reports, conversations, invoices } = useAppStore()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [recent, setRecent] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('nexora-recent-searches') ?? '["onboarding","Atlas","Ayesha"]') } catch { return [] }
  })

  useEffect(() => {
    try { localStorage.setItem('nexora-recent-searches', JSON.stringify(recent.slice(0, 6))) } catch { /* storage may be unavailable */ }
  }, [recent])

  const items: SearchItem[] = useMemo(() => [
    ...projects.map((item) => ({ id: item.id, title: item.name, subtitle: `${item.status} · ${item.progress}% complete`, category: 'Projects', to: `/app/projects/${item.id}` })),
    ...tasks.map((item) => ({ id: item.id, title: item.title, subtitle: `${item.status} · ${projects.find((project) => project.id === item.projectId)?.name}`, category: 'Tasks', to: `/app/tasks/${item.id}` })),
    ...teamMembers.map((item) => ({ id: item.id, title: item.name, subtitle: `${item.title} · ${item.role}`, category: 'Team', to: `/app/team/${item.id}` })),
    ...customers.map((item) => ({ id: item.id, title: item.company, subtitle: `${item.name} · ${item.status}`, category: 'Customers', to: `/app/customers/${item.id}` })),
    ...files.map((item) => ({ id: item.id, title: item.name, subtitle: `${item.folder} · ${item.category}`, category: 'Files', to: '/app/files' })),
    ...reports.map((item) => ({ id: item.id, title: item.title, subtitle: `${item.type} report · ${item.description}`, category: 'Reports', to: '/app/reports' })),
    ...conversations.map((item) => ({ id: item.id, title: item.subject, subtitle: `${item.messages.length} messages · ${item.unread} unread`, category: 'Messages', to: '/app/inbox' })),
    ...invoices.map((item) => ({ id: item.id, title: item.number, subtitle: `${item.status} · ${formatPkr(item.amount)} · ${item.date}`, category: 'Invoices', to: '/app/settings/billing/invoices' })),
  ], [projects, tasks, teamMembers, customers, files, reports, conversations, invoices])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return items.filter((item) => (category === 'All' || item.category === category) && `${item.title} ${item.subtitle} ${item.category}`.toLowerCase().includes(term))
  }, [items, query, category])

  const grouped = results.reduce<Record<string, SearchItem[]>>((acc, item) => { acc[item.category] = [...(acc[item.category] ?? []), item]; return acc }, {})
  const commitRecent = () => { if (query.trim() && !recent.includes(query.trim())) setRecent([query.trim(), ...recent]) }

  return (
    <>
      <PageHeader kicker="Workspace / Search" title="Find the thread." subtitle="Search projects, tasks, people, customers, files, reports, messages and invoices from one place." />
      <div className="search-page-hero">
        <form className="input-group" onSubmit={(event) => { event.preventDefault(); commitRecent() }} role="search">
          <SearchIcon className="input-icon" />
          <input className="input" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the whole workspace…" aria-label="Search workspace" />
          {query && <button type="button" className="input-suffix btn btn-ghost btn-icon btn-sm" onClick={() => setQuery('')} aria-label="Clear search"><X /></button>}
        </form>
        <div className="search-cats">{categories.map((item) => <button key={item} className={`filter-chip ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}{item !== 'All' && <span style={{ opacity: .5 }}>{items.filter((result) => result.category === item).length}</span>}</button>)}</div>
      </div>
      {!query.trim() ? (
        <div className="grid-2">
          <div className="card card-pad">
            <div className="hstack between"><span className="card-title">Recent searches</span><button className="btn btn-ghost btn-sm" onClick={() => setRecent([])}>Clear</button></div>
            <div className="vstack" style={{ marginTop: 8 }}>{recent.length === 0 ? <p style={{ fontSize: 10.5, color: 'var(--muted)' }}>Nothing yet. Search something above.</p> : recent.map((term) => <button key={term} className="search-result" onClick={() => setQuery(term)} style={{ marginTop: 5 }}><span className="sr-icon"><SearchIcon /></span><span className="sr-main"><strong>{term}</strong><span>Search this term again</span></span><ArrowRight size={12} /></button>)}</div>
          </div>
          <div className="card card-pad">
            <div className="card-title">Jump to a module</div>
            <div className="search-shortcut">{[['Dashboard', '/app/dashboard'], ['Projects', '/app/projects'], ['Tasks', '/app/tasks'], ['Team', '/app/team'], ['Customers', '/app/customers'], ['Analytics', '/app/analytics']].map(([label, to]) => <button key={label} onClick={() => navigate(to)} style={{ textAlign: 'left' }}><span>{label}</span><ArrowRight size={10} style={{ color: 'var(--faint)' }} /></button>)}</div>
            <div className="hstack gap-1" style={{ marginTop: 13, fontSize: 9, color: 'var(--faint)' }}><Sparkles size={10} /> Tip: use ⌘K / Ctrl+K for the command palette.</div>
          </div>
        </div>
      ) : results.length === 0 ? (
        <div className="card"><div className="search-empty"><div className="empty-title">Nothing matched “{query}”.</div><p className="empty-text">Try a shorter term, a different category, or search for a project like Atlas.</p><button className="btn btn-sm" onClick={() => { setQuery(''); setCategory('All') }}>Start over</button></div></div>
      ) : (
        <>
          <div className="hstack between" style={{ marginBottom: 12, fontSize: 10, color: 'var(--muted)' }}><span>{results.length} results for “{query}”</span><span>{Object.keys(grouped).length} categories</span></div>
          {Object.entries(grouped).map(([group, groupItems]) => {
            const Icon = iconFor(group)
            return (
              <section className="search-section" key={group}>
                <div className="search-section-head"><Icon size={11} /> {group} <span style={{ marginLeft: 4 }}>{groupItems.length}</span></div>
                {groupItems.slice(0, 6).map((item) => (
                  <Link to={item.to} className="search-result" key={`${item.category}-${item.id}`} onClick={() => commitRecent()}>
                    <span className="sr-icon"><Icon /></span>
                    <span className="sr-main"><strong>{item.title}</strong><span>{item.subtitle}</span></span>
                    <ArrowRight size={12} style={{ color: 'var(--faint)' }} />
                  </Link>
                ))}
              </section>
            )
          })}
        </>
      )}
    </>
  )
}
