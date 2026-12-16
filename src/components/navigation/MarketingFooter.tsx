import { ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { brand } from '../../config/brand'
import { footerColumns } from '../../config/navigation'
import { Logo } from '../common/Logo'

function PakistanClock() {
  const [time, setTime] = useState(() => new Intl.DateTimeFormat('en-PK', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date()))
  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Intl.DateTimeFormat('en-PK', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date())), 30_000)
    return () => window.clearInterval(timer)
  }, [])
  return <span>Karachi, PK · {time}</span>
}

export function MarketingFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-marquee" aria-hidden="true">
        <div>
          {[0, 1].map((group) => (
            <span key={group}>
              Projects <i /> Tasks <i /> Customers <i /> Analytics <i /> Files <i /> Team <i /> Inbox <i /> Reports <i />
            </span>
          ))}
        </div>
      </div>
      <div className="container">
        <div className="footer-statement">
          <div>
            <span className="footer-kicker">NEXORA / Intelligent workspace</span>
            <h2>One workspace.<br />Complete control.</h2>
          </div>
          <div className="footer-statement-side">
            <p>Better decisions, from a work surface that remembers why. This is a fictional SaaS product built as an interactive frontend portfolio project.</p>
            <Link to="/login" className="footer-round-cta" aria-label="Open the NEXORA demo"><ArrowUpRight /></Link>
          </div>
        </div>

        <div className="footer-directory">
          <div className="footer-identity">
            <Logo />
            <p>Projects, people, customers and the numbers that connect them. Built in React and TypeScript, running locally in your browser.</p>
            <address>
              <span><MapPin /> {brand.address}</span>
              <span><Phone /> {brand.phone}</span>
              <span><Mail /> {brand.supportEmail}</span>
            </address>
            <div className="footer-clock"><span className="dot dot-online" /><PakistanClock /></div>
          </div>
          <nav className="footer-index" aria-label="Footer">
            {footerColumns.map((column, columnIndex) => (
              <div className="footer-index-group" key={column.title}>
                <h3><span>0{columnIndex + 1}</span>{column.title}</h3>
                {column.links.map(([label, to], linkIndex) => (
                  <Link to={to} key={`${column.title}-${label}`}>
                    <span>{String(linkIndex + 1).padStart(2, '0')}</span>{label}<ArrowUpRight />
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="footer-signoff">
          <span>© 2026 NEXORA · Fictional product</span>
          <span className="footer-coord">{brand.coordinates}</span>
          <div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/faq">Demo notes</Link></div>
          <span>Visuals © Jawad Iftikhar</span>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">NEXORA</div>
    
                <a href="https://docs.jawadiftikhar.com/docs/nexora.html">Documentation</a></footer>
  )
}
