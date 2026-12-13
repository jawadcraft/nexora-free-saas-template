import { ArrowRight, Check, Minus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { plans } from '../../config/plans'
import { formatPkr } from '../../utils/currency'

export function PricingCards({ compact = false }: { compact?: boolean }) {
  const [annual, setAnnual] = useState(true)
  return (
    <>
      {!compact && (
        <div className="hstack center" style={{ marginBottom: 24 }}>
          <div className="pricing-toggle" role="group" aria-label="Billing cycle">
            <button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button>
            <button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>Annual <span className="save">Save 17%</span></button>
          </div>
        </div>
      )}
      <div className="pricing-preview-grid">
        {plans.map((plan) => (
          <article className={`price-card ${plan.highlight ? 'highlight' : ''}`} key={plan.id}>
            <div className="price-name">{plan.name} {plan.highlight && <span className="badge badge-accent no-dot">Best fit</span>}</div>
            <p className="price-tagline">{plan.tagline}</p>
            <div className="price-amount">{formatPkr(annual ? plan.annual : plan.monthly)}<small> / member / month</small></div>
            <div className="price-seats">{plan.seats} · billed {annual ? 'annually' : 'monthly'}</div>
            <ul className="price-features">
              {plan.features.map((feature) => (
                <li key={feature.label} className={feature.included ? '' : 'off'}>
                  {feature.included ? <Check /> : <Minus />} {feature.label}
                </li>
              ))}
            </ul>
            <Link to="/register" className={`btn ${plan.highlight ? 'btn-primary' : ''}`}>
              {plan.id === 'enterprise' ? 'Talk to the demo' : 'Start free'} <ArrowRight />
            </Link>
          </article>
        ))}
      </div>
    </>
  )
}
