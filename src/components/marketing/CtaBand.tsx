import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function CtaBand({ title = 'Bring the work into focus.', text = 'Open the demo, change something, and watch the workspace respond. No account, API key or backend required.' }: { title?: string; text?: string }) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band">
          <div><h2>{title}</h2><p>{text}</p></div>
          <div className="cta-actions">
            <Link to="/login" className="btn btn-dark btn-lg">Open the demo <ArrowRight /></Link>
            <Link to="/register" className="btn btn-outline btn-lg">Create a demo account</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
