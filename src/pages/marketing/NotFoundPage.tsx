import { ArrowRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta('Page not found')
  return (
    <div className="error-page">
      <div>
        <div className="code">404</div>
        <h1>This thread goes somewhere else.</h1>
        <p>The page you asked for is not part of the demo. Try the workspace, the feature index or the journal.</p>
        <div className="hstack center gap-2 wrap">
          <Link to="/" className="btn btn-primary">Back home <ArrowRight /></Link>
          <Link to="/features" className="btn"><Compass /> Explore features</Link>
        </div>
      </div>
    </div>
  )
}
