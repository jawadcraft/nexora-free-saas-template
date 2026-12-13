import { usdToPkr } from '../utils/currency'

export type PlanId = 'starter' | 'professional' | 'enterprise'

export type PlanFeature = {
  label: string
  included: boolean
  note?: string
}

export type PlanConfig = {
  id: PlanId
  name: string
  tagline: string
  monthly: number
  annual: number
  seats: string
  highlight?: boolean
  features: PlanFeature[]
}

export const plans: PlanConfig[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'A clear starting point for small, focused teams.',
    monthly: usdToPkr(18),
    annual: usdToPkr(15),
    seats: 'Up to 5 members',
    features: [
      { label: 'Workspace & team directory', included: true },
      { label: 'Projects and task boards', included: true },
      { label: 'Calendar and activity feed', included: true },
      { label: 'Basic analytics', included: true },
      { label: 'Advanced reports', included: false },
      { label: 'Admin controls', included: false },
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'The operating layer for growing product teams.',
    monthly: usdToPkr(42),
    annual: usdToPkr(35),
    seats: 'Up to 25 members',
    highlight: true,
    features: [
      { label: 'Everything in Starter', included: true },
      { label: 'Unlimited projects & customers', included: true },
      { label: 'Advanced reporting suite', included: true },
      { label: 'Workload and performance views', included: true },
      { label: 'Custom roles & permissions', included: true },
      { label: 'Priority support interface', included: false },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Extended control for complex, multi-team workspaces.',
    monthly: usdToPkr(96),
    annual: usdToPkr(80),
    seats: 'Unlimited members',
    features: [
      { label: 'Everything in Professional', included: true },
      { label: 'Advanced workspace controls', included: true },
      { label: 'Extended reporting & exports', included: true },
      { label: 'Admin audit workspace', included: true },
      { label: 'Priority-style support interface', included: true },
      { label: 'Custom onboarding path', included: true },
    ],
  },
]

export const planById = (id: PlanId) => plans.find((plan) => plan.id === id) ?? plans[1]
