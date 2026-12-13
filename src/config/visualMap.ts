export const featureVisualMap = {
  'project-command': 'projects',
  'task-orchestration': 'reports',
  'customer-context': 'customers',
  analytics: 'analytics',
  'workspace-control': 'team',
  files: 'files',
} as const

export const solutionVisualMap = {
  'product-teams': 'projects',
  agencies: 'files',
  'customer-success': 'customers',
  operations: 'team',
} as const

export const visualForFeature = (slug: string) => featureVisualMap[slug as keyof typeof featureVisualMap] ?? 'projects'
export const visualForSolution = (slug: string) => solutionVisualMap[slug as keyof typeof solutionVisualMap] ?? 'analytics'
