import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { WorkspaceCover } from './WorkspaceCover'

const slides = [
  { variant: 'projects' as const, title: 'Projects', sub: '8 seeded projects · outcomes, owners, milestones', to: '/features/project-command', meta: 'Command' },
  { variant: 'customers' as const, title: 'Customer context', sub: '15 relationship records · notes and linked work', to: '/features/customer-context', meta: 'CRM' },
  { variant: 'analytics' as const, title: 'Analytics', sub: '35 tasks summarized · real charts and filters', to: '/features/analytics', meta: 'Evidence' },
  { variant: 'team' as const, title: 'Team', sub: '8 people · roles, workload and permissions', to: '/features/workspace-control', meta: 'People' },
  { variant: 'files' as const, title: 'Files', sub: 'Folders, categories and local upload metadata', to: '/features/files', meta: 'Assets' },
  { variant: 'reports' as const, title: 'Reports', sub: '5 exportable views · CSV from the same records', to: '/features/analytics', meta: 'Output' },
]

export function CatalogCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef(0)
  const [index, setIndex] = useState(0)

  const goTo = (direction: number) => {
    const next = (indexRef.current + direction + slides.length) % slides.length
    indexRef.current = next
    setIndex(next)
    const track = trackRef.current
    const card = track?.children[next] as HTMLElement | undefined
    if (track && card) {
      const left = card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft
      track.scrollTo({ left, behavior: 'smooth' })
    }
  }

  const syncIndex = () => {
    const track = trackRef.current
    const card = track?.children[0] as HTMLElement | undefined
    if (!track || !card) return
    const next = Math.min(slides.length - 1, Math.round(track.scrollLeft / (card.offsetWidth + 14)))
    indexRef.current = next
    setIndex(next)
  }

  return (
    <>
      <div className="ref-catalog-intro">
        <h2>Workspace<br />catalog</h2>
        <p>Six connected surfaces. Each one holds a different view of the same working record, so the context follows you.</p>
        <Link to="/features" className="ref-text-link">All platform features <ArrowUpRight size={13} /></Link>
        <div className="ref-catalog-counter"><span>{String(index + 1).padStart(2, '0')}</span><i /><span>{String(slides.length).padStart(2, '0')}</span></div>
        <div className="ref-catalog-nav">
          <button onClick={() => goTo(-1)} aria-label="Previous catalog slide"><ArrowLeft size={14} /></button>
          <button className="dark" onClick={() => goTo(1)} aria-label="Next catalog slide"><ArrowRight size={14} /></button>
        </div>
      </div>
      <div className="ref-catalog-cards catalog-track" ref={trackRef} onScroll={syncIndex} tabIndex={0} aria-label="Workspace catalog slides">
        {slides.map((item, slideIndex) => (
          <Link to={item.to} className="ref-catalog-card catalog-slide" key={item.title} aria-label={`${item.title}: ${item.sub}`}>
            <WorkspaceCover variant={item.variant} label={`NX / ${String(slideIndex + 1).padStart(2, '0')}`} />
            <div className="ref-catalog-card-foot">
              <div><span className="catalog-slide-meta">{item.meta}</span><h3>{item.title}</h3><p>{item.sub}</p></div>
              <span className="catalog-slide-arrow"><ArrowUpRight size={15} /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
