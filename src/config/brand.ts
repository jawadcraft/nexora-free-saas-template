/**
 * Single source of truth for the fictional NEXORA identity.
 * Swap these values to rebrand the demo without touching page components.
 */
export const brand = {
  name: 'NEXORA',
  shortName: 'Nexora',
  workspace: 'Intelligent Workspace',
  tagline: 'One workspace. Complete control. Better decisions.',
  description:
    'NEXORA is a connected workspace for projects, people, customers and the numbers that keep them moving.',
  supportEmail: 'hello@nexora.pk',
  salesEmail: 'studio@nexora.pk',
  phone: '+92 21 555 0148',
  address: 'Studio 04, Clifton Block 5, Karachi 75600, Pakistan',
  location: 'Karachi, Pakistan · Remote-first',
  coordinates: '24.8607° N · 67.0011° E',
  timezone: 'Asia/Karachi',
  demoLabel: 'Demo environment · simulated data',
  demoAccount: {
    email: 'demo@nexora.app',
    password: 'demo1234',
  },
  currency: 'PKR',
  currencySymbol: 'Rs',
  locale: 'en-PK',
} as const

export type Brand = typeof brand
