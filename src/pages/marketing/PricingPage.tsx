import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { faqs } from '../../config/content'
import { plans } from '../../config/plans'
import { usePageMeta } from '../../hooks/usePageMeta'
import { CtaBand } from '../../components/marketing/CtaBand'
import { FaqAccordion } from '../../components/marketing/FaqAccordion'
import { PricingCards } from '../../components/marketing/PricingCards'

const comparison = [
  ['Projects & tasks', true, true, true],
  ['Team directory', true, true, true],
  ['Customers & files', true, true, true],
  ['Basic analytics', true, true, true],
  ['Advanced reports', false, true, true],
  ['Workload & performance', false, true, true],
  ['Custom roles', false, true, true],
  ['Admin workspace', false, false, true],
  ['Priority support interface', false, false, true],
  ['Extended exports', false, false, true],
]

export function PricingPage() {
  usePageMeta('Pricing', 'Compare NEXORA Starter, Professional and Enterprise plans. Demo pricing only; no payment is processed.')
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / Pricing</div>
            <h1>Simple plans for a workspace that grows.</h1>
            <p>Start with the shape of your team. Move up when the work asks for more surface, not because a timer says so.</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">Demo pricing · PKR</span>All amounts are shown in Pakistani rupees (Rs) using the centralized demo conversion (Rs 100 ≈ $0.36). No payment gateway is connected and no card details are collected.</aside>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <PricingCards />
          <div className="hstack center" style={{ marginTop: 14 }}><Link to="/app/settings/billing/plans" className="section-link">Preview plan management inside the demo</Link></div>
        </div>
      </section>
      <section className="section section-rule">
        <div className="container">
          <div className="section-head"><div><div className="section-index">Compare</div><h2 className="section-title">The details, side by side.</h2><p className="section-desc">A plan is a boundary around capability. Here is where the boundary sits in this demo.</p></div></div>
          <div className="card" style={{ overflow: 'hidden' }}>
            <div className="table-wrap">
              <table className="compare-table">
                <thead><tr><th>Capability</th>{plans.map((plan) => <th key={plan.id}>{plan.name}</th>)}</tr></thead>
                <tbody>
                  {comparison.map(([label, ...values]) => (
                    <tr key={label as string}>
                      <td>{label as string}</td>
                      {values.map((value, index) => <td key={index}>{value ? <span className="check"><Check /></span> : <span className="dash">—</span>}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head"><div><div className="section-index">Questions</div><h2 className="section-title">Before you choose.</h2></div><Link to="/faq" className="section-link">All FAQ</Link></div>
          <FaqAccordion items={faqs.slice(0, 5)} />
        </div>
      </section>
      <CtaBand title="Start with the workspace, not the paperwork." text="Create a demo account and the Professional workspace opens with seeded projects, tasks and team." />
    </>
  )
}
