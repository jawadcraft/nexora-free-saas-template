import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { features, posts, solutions } from '../../config/content'
import { marketingNav, resourceLinks } from '../../config/navigation'
import { useAppStore } from '../../stores/useAppStore'
import { Logo } from '../common/Logo'

type MegaId = 'features' | 'solutions' | 'resources' | null

export function MarketingNav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mega, setMega] = useState<MegaId>(null)
  const theme = useAppStore((state) => state.preferences.theme)
  const setTheme = useAppStore((state) => state.setTheme)
  const location = useLocation()
  const dark = theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMega(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const trigger = (id: Exclude<MegaId, null>, label: string) => (
    <button
      className={`nav-link ${mega === id ? 'active' : ''}`}
      onMouseEnter={() => setMega(id)}
      onFocus={() => setMega(id)}
      onClick={() => setMega(mega === id ? null : id)}
      aria-expanded={mega === id}
      aria-haspopup="true"
    >
      {label} <ChevronDown size={12} style={{ transform: mega === id ? 'rotate(180deg)' : undefined, transition: 'transform .2s ease' }} />
    </button>
  )

  const panel = () => {
    if (mega === 'features') return (
      <div className="mega-menu mega-menu-full">
        <div className="mega-menu-main">
          <div className="mega-kicker">Platform / Features · full index</div>
          <div className="mega-links mega-links-full">
            {features.map((feature, index) => (
              <Link to={`/features/${feature.slug}`} className="mega-link" key={feature.slug}>
                <span className="mega-num">0{index + 1}</span>
                <span className="mega-link-copy"><strong>{feature.title}</strong><span>{feature.summary}</span></span>
                <ArrowUpRight />
              </Link>
            ))}
          </div>
        </div>
        <div className="mega-aside">
          <span className="mega-kicker">The complete surface</span>
          <p>One workspace for the record, the relationship and the evidence between them.</p>
          <Link to="/features" className="mega-feature-card">
            <span className="mega-feature-art"><i /><i /><i /></span>
            <span><strong>Explore the platform</strong><span>Every module, honestly documented</span></span>
            <ArrowRight />
          </Link>
          <Link to="/help" className="mega-aside-link">Help center <ArrowUpRight size={11} /></Link>
        </div>
        <div className="mega-foot"><span>8 seeded projects</span><span>35 working tasks</span><span>15 customer records</span><Link to="/pricing">See plans <ArrowRight size={11} /></Link></div>
      </div>
    )
    if (mega === 'solutions') return (
      <div className="mega-menu mega-menu-full">
        <div className="mega-menu-main">
          <div className="mega-kicker">Solutions / By team</div>
          <div className="mega-links mega-links-full mega-links-four">
            {solutions.map((solution, index) => (
              <Link to={`/solutions/${solution.slug}`} className="mega-link" key={solution.slug}>
                <span className="mega-num">0{index + 1}</span>
                <span className="mega-link-copy"><strong>{solution.title}</strong><span>{solution.summary}</span></span>
                <ArrowUpRight />
              </Link>
            ))}
          </div>
        </div>
        <div className="mega-aside mega-aside-quote">
          <span className="mega-kicker">A working principle</span>
          <blockquote>“The interface should make the next decision feel closer.”</blockquote>
          <p>Ayesha Rahman<br /><span>Head of Product · demo voice</span></p>
          <Link to="/solutions" className="mega-aside-link">Compare solutions <ArrowUpRight size={11} /></Link>
        </div>
        <div className="mega-foot"><span>Product teams</span><span>Agencies</span><span>Customer success</span><span>Operations</span></div>
      </div>
    )
    return (
      <div className="mega-menu mega-menu-full mega-menu-resources">
        <div className="mega-menu-main">
          <div className="mega-kicker">Resources / Read & explore</div>
          <div className="mega-resource-links">
            {resourceLinks.map((item) => (
              <Link key={item.to} to={item.to} className="mega-resource-link"><span className="mega-resource-icon"><item.icon /></span><span><strong>{item.label}</strong><span>{item.text}</span></span><ArrowUpRight /></Link>
            ))}
          </div>
        </div>
        <div className="mega-aside">
          <span className="mega-kicker">Latest field notes</span>
          {posts.slice(0, 3).map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="mega-post"><span className="mega-post-meta">{post.category} · {post.read}</span><strong>{post.title}</strong><ArrowRight size={11} /></Link>
          ))}
          <Link to="/blog" className="mega-aside-link">All field notes <ArrowUpRight size={11} /></Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <header className="mkt-header" onMouseLeave={() => setMega(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setMega(null) }}>
        <div className="container nav-inner">
          <Logo />
          <nav className="nav-links" aria-label="Main navigation">
            {trigger('features', 'Features')}
            {trigger('solutions', 'Solutions')}
            {marketingNav.filter((item) => !['Features', 'Solutions'].includes(item.label)).map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive || location.pathname.startsWith(`${item.to}/`) ? 'active' : ''}`}>{item.label}</NavLink>
            ))}
            {trigger('resources', 'Resources')}
          </nav>
          <div className="nav-actions">
            <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
              {dark ? <Sun /> : <Moon />}
            </button>
            <Link to="/login" className="btn btn-ghost btn-sm">Sign in</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Start free <ArrowRight /></Link>
            <button className="btn btn-ghost btn-icon btn-sm nav-mobile-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu /></button>
          </div>
        </div>
        <AnimatePresence>
          {mega && (
            <motion.div className="mega-full" initial={{ opacity: 0, y: -7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}>
              <div className="container">{panel()}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 14 }} transition={{ duration: 0.2 }}>
            <div className="hstack between" style={{ marginBottom: 20 }}>
              <Logo />
              <button className="btn btn-ghost btn-icon" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X /></button>
            </div>
            <nav className="nav-links" aria-label="Mobile navigation">
              {[...marketingNav, ...resourceLinks.map((item) => ({ label: item.label, to: item.to }))].map((item) => (
                <Link key={item.to} to={item.to} className="nav-link" onClick={() => setMobileOpen(false)}>{item.label} <ArrowRight /></Link>
              ))}
            </nav>
            <div className="mobile-menu-actions">
              <Link to="/login" className="btn" onClick={() => setMobileOpen(false)}>Sign in</Link>
              <Link to="/register" className="btn btn-primary" onClick={() => setMobileOpen(false)}>Start free</Link>
            </div>
            <div className="mobile-menu-meta"><span>NEXORA · demo</span><span>Karachi, Pakistan</span></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
