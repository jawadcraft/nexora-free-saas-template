import { ArrowRight } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'
import { MarketingFooter } from '../navigation/MarketingFooter'
import { MarketingNav } from '../navigation/MarketingNav'

export function MarketingLayout() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="announcement">
        <span className="ann-tag">Demo</span>
        <span><strong>NEXORA 1.4</strong> · a complete workspace demo that runs locally.</span>
        <Link to="/blog/local-first-demos-that-tell-the-truth">How it works <ArrowRight size={10} style={{ display: 'inline', verticalAlign: 'middle' }} /></Link>
      </div>
      <MarketingNav />
      <main id="main-content" className="mkt-main">
        <Outlet />
      </main>
      <MarketingFooter />
    </>
  )
}
