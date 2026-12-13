import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function SectionHeading({ index, title, desc, action }: { index: string; title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="section-head">
      <div className="section-head-left">
        <div className="section-index">{index}</div>
        <h2 className="section-title">{title}</h2>
        {desc && <p className="section-desc">{desc}</p>}
      </div>
      {action}
    </div>
  )
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className="section-link">{children} <ArrowRight /></Link>
}
