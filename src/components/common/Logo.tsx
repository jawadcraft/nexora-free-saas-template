import { Link } from 'react-router-dom'
import { brand } from '../../config/brand'

export function Logo({ to = '/', compact = false }: { to?: string; compact?: boolean }) {
  return (
    <Link to={to} className="brand" aria-label={`${brand.name} home`}>
      <img src={`${import.meta.env.BASE_URL}nexora-mark.svg`} alt="" className="brand-logo" width={32} height={32} />
      {!compact && (
        <span className="brand-word">
          {brand.name}
          <small>{brand.workspace}</small>
        </span>
      )}
    </Link>
  )
}
