import { ArrowRight, ArrowUpRight, Check, CircleDot, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { visualImageFor } from '../../utils/visualImages'

export function EditorialHero() {
  const heroImage = visualImageFor('hero-atmosphere')
  return (
    <section className="ref-hero">
      <div className="container">
        <div className="ref-hero-panel">
          <div className="ref-hero-art" aria-hidden="true">
            {heroImage && <img className="ref-hero-atmosphere" src={heroImage} alt="" />}
            <div className="ref-art-glow" />
            {!heroImage && <>
              <div className="ref-art-plane plane-a" />
              <div className="ref-art-plane plane-b" />
              <div className="ref-art-plane plane-c" />
            </>}
            <div className="ref-art-window">
              <div className="ref-art-window-head"><span>Workspace / overview</span><span className="ref-live"><i /> live</span></div>
              <div className="ref-art-greeting">Good morning, Ayesha.</div>
              <div className="ref-art-stats">
                <div><span>Projects</span><strong>08</strong><em>+2</em></div>
                <div><span>Open tasks</span><strong>28</strong><em>8.2%</em></div>
                <div><span>Team</span><strong>08</strong><em>4 online</em></div>
              </div>
              <div className="ref-art-chart">
                <div className="ref-art-chart-head"><span>Delivery signal</span><span>+18.4%</span></div>
                <div className="ref-art-bars">{[34, 52, 41, 67, 58, 82, 71, 90, 76, 94].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
              </div>
              <div className="ref-art-list">
                {[['Atlas Rebrand', '68%'], ['Signal Onboarding', '54%'], ['Orbital Design System', '63%']].map(([name, value]) => (
                  <div key={name}><span className="ref-art-dot" /><strong>{name}</strong><span className="ref-art-bar"><i style={{ width: value }} /></span><em>{value}</em></div>
                ))}
              </div>
            </div>
            <div className="ref-art-float float-a"><Check size={11} /><span><strong>Task completed</strong>Orbital token audit</span></div>
            <div className="ref-art-float float-b"><CircleDot size={11} /><span><strong>8 projects</strong>one connected workspace</span></div>
            <span className="ref-art-index">NX / 01</span>
          </div>
          <div className="ref-hero-content">
            <div className="ref-hero-eyebrow"><span><Sparkles size={11} /> The intelligent workspace</span><span>Est. demo 2026</span></div>
            <h1>Work with the whole picture in view.</h1>
            <p>One workspace. Complete control. Better decisions. Projects, people, customers and the numbers that connect them, finally legible in one place.</p>
            <div className="ref-hero-actions">
              <Link to="/login" className="ref-pill ref-pill-light">Start exploring <ArrowRight size={14} /></Link>
              <Link to="/download" className="ref-text-link ref-text-link-light">Download free <ArrowUpRight size={13} /></Link>
            </div>
          </div>
          <div className="ref-hero-bottom">
            <span>NEXORA · Intelligent Workspace</span>
            <span>Karachi / Remote-first</span>
            <span className="ref-hero-scroll">Scroll to the work <i /></span>
          </div>
        </div>
      </div>
    </section>
  )
}
