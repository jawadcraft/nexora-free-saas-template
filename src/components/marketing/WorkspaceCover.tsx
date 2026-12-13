import { ArrowUpRight, BarChart3, Check, CircleDot, FileText, Users } from 'lucide-react'
import { visualImageFor } from '../../utils/visualImages'

type CoverVariant = 'projects' | 'customers' | 'analytics' | 'team' | 'files' | 'reports'

export function WorkspaceCover({ variant, label }: { variant: CoverVariant; label: string }) {
  const image = visualImageFor(`catalog-${variant}`)
  return (
    <div className={`ref-cover ref-cover-${variant} ${image ? 'has-image' : ''}`} aria-hidden="true">
      <div className="ref-cover-grid" />
      <div className="ref-cover-label">{label}</div>
      {image && <img className="ref-cover-image" src={image} alt="" loading="lazy" />}
      {!image && variant === 'projects' && (
        <>
          <div className="cover-ui cover-ui-a">
            <div className="cover-ui-bar"><span><i /><i /><i /></span><span>LIVE</span></div>
            <strong>Signal Onboarding</strong>
            <div className="cover-progress"><span style={{ width: '54%' }} /></div>
            <div className="cover-ui-foot"><span className="cover-avatars"><i>AR</i><i>DK</i><i>NH</i></span><span>54%</span></div>
          </div>
          <div className="cover-ui cover-ui-b">
            <CircleDot size={11} />
            <div><strong>Prototype setup step</strong><span>In progress · due Fri</span></div>
            <Check size={11} />
          </div>
          <div className="cover-note">Project<br />command</div>
        </>
      )}
      {!image && variant === 'customers' && (
        <>
          <div className="cover-orbit">
            <span className="cover-orbit-center"><Users size={17} /></span>
            <span className="cover-orbit-node" style={{ top: '2%', left: '43%' }}>NL</span>
            <span className="cover-orbit-node" style={{ top: '36%', right: '-3%' }}>QL</span>
            <span className="cover-orbit-node" style={{ bottom: '4%', left: '47%' }}>MW</span>
            <span className="cover-orbit-node" style={{ top: '38%', left: '-4%' }}>HP</span>
          </div>
          <div className="cover-ui cover-ui-a" style={{ left: 'auto', right: 14, bottom: 14, width: 120 }}>
            <strong>Northstar Labs</strong>
            <div className="cover-ui-foot"><span className="badge badge-success" style={{ fontSize: 6, minHeight: 14 }}>Active</span><span>Rs 1.3cr</span></div>
          </div>
          <div className="cover-note" style={{ left: 16, bottom: 16 }}>Customer<br />context</div>
        </>
      )}
      {!image && variant === 'analytics' && (
        <>
          <div className="cover-bars">
            {[38, 58, 47, 74, 63, 88, 71, 92].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
          </div>
          <div className="cover-line" />
          <div className="cover-ui cover-ui-a" style={{ width: 132, top: 16, right: 16, left: 'auto', bottom: 'auto' }}>
            <span className="cover-eyebrow">Completion rate</span>
            <strong style={{ fontSize: 22, letterSpacing: '-.06em' }}>68%</strong>
            <div className="cover-ui-foot"><span>+9.4%</span><ArrowUpRight size={10} /></div>
          </div>
          <div className="cover-note" style={{ right: 16, bottom: 16, left: 'auto' }}>Evidence<br />& reports</div>
        </>
      )}
      {!image && variant === 'team' && (
        <>
          <div className="cover-orbit" style={{ width: 175, height: 175 }}>
            <span className="cover-orbit-center"><Users size={17} /></span>
            <span className="cover-orbit-node" style={{ top: '0%', left: '25%' }}>AR</span>
            <span className="cover-orbit-node" style={{ top: '28%', right: '-2%' }}>DK</span>
            <span className="cover-orbit-node" style={{ bottom: '1%', left: '44%' }}>NH</span>
            <span className="cover-orbit-node" style={{ top: '44%', left: '-3%' }}>EP</span>
          </div>
          <div className="cover-note" style={{ left: 16, bottom: 16 }}>Team<br />administration</div>
        </>
      )}
      {!image && variant === 'files' && (
        <>
          <div className="cover-ui cover-ui-a">
            <div className="cover-ui-bar"><span><i /><i /><i /></span><span>LOCAL</span></div>
            <strong>Workspace assets</strong>
            <div className="cover-ui-foot"><span>24 files · 8.4 MB</span><span>Synced</span></div>
          </div>
          <div className="cover-ui cover-ui-b">
            <FileText size={11} />
            <div><strong>design-system.fig</strong><span>Design · 4.1 MB</span></div>
            <Check size={11} />
          </div>
          <div className="cover-note" style={{ right: 16, bottom: 16, left: 'auto' }}>Files<br />& folders</div>
        </>
      )}
      {!image && variant === 'reports' && (
        <>
          <div className="cover-bars">{[44, 67, 51, 82, 61, 73, 55, 88].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div>
          <div className="cover-line" />
          <div className="cover-ui cover-ui-a" style={{ width: 130, top: 16, right: 16, left: 'auto', bottom: 'auto' }}>
            <span className="cover-eyebrow">Delivery report</span>
            <strong style={{ fontSize: 21, letterSpacing: '-.06em' }}>+18.4%</strong>
            <div className="cover-ui-foot"><span>6-week trend</span><BarChart3 size={10} /></div>
          </div>
          <div className="cover-note" style={{ right: 16, bottom: 16, left: 'auto' }}>Reports<br />& exports</div>
        </>
      )}
    </div>
  )
}
