import { ArrowRight, BookOpen, LifeBuoy, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { helpCategories } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'

export function HelpPage() {
  usePageMeta('Help center', 'Guides for exploring projects, tasks, customers, files, analytics, settings and the demo environment.')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return helpCategories
    return helpCategories.filter((category) => `${category.title} ${category.text} ${category.items.join(' ')}`.toLowerCase().includes(term))
  }, [query])
  return (
    <>
      <section className="page-hero">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="breadcrumb-line" style={{ justifyContent: 'center' }}><Link to="/">Home</Link> / Help center</div>
          <h1 style={{ maxWidth: 760, margin: '0 auto' }}>What do you want to understand?</h1>
          <p style={{ margin: '15px auto 22px', maxWidth: 540 }}>A compact guide to the demo: the modules, the data, the simulation and the parts that are deliberately local.</p>
          <div className="help-search">
            <Search className="input-icon" />
            <input className="input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the help center…" aria-label="Search help articles" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="empty-state"><div className="empty-art" aria-hidden="true"><span className="ring" /><span className="dot" /><span className="line" /></div><div className="empty-title">No article matches “{query}”.</div><p className="empty-text">Try a module name like projects, billing, files or demo.</p><button className="btn btn-sm" onClick={() => setQuery('')}>Clear search</button></div>
          ) : (
            <div className="help-grid">
              {filtered.map((category) => (
                <article className="help-card" key={category.title}>
                  <BookOpen />
                  <h3>{category.title}</h3>
                  <p>{category.text}</p>
                  <ul style={{ marginTop: 8 }}>
                    {category.items.map((item) => <li key={item} style={{ fontSize: 9.5, color: 'var(--muted)', padding: '2px 0' }}>· {item}</li>)}
                  </ul>
                  <Link to="/login">Open the workspace</Link>
                </article>
              ))}
            </div>
          )}
          <div className="panel" style={{ padding: 24, marginTop: 24, display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', background: 'var(--surface-2)' }}>
            <LifeBuoy size={24} style={{ color: 'var(--accent)' }} />
            <div style={{ flex: 1 }}><strong style={{ fontSize: 13 }}>Still exploring?</strong><p style={{ fontSize: 11, color: 'var(--muted)' }}>The FAQ covers the demo’s scope and the honest limits of the simulation.</p></div>
            <Link to="/faq" className="btn btn-sm">Read the FAQ <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
