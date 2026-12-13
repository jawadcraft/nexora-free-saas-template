import { Navigate, useParams } from 'react-router-dom'
import { featureBySlug, solutionBySlug } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import {
  AnalyticsPage, CustomerContextPage, FilesPage, ProjectCommandPage,
  TaskOrchestrationPage, WorkspaceControlPage,
} from './modules/FeaturePages'
import {
  AgenciesPage, CustomerSuccessPage, OperationsPage, ProductTeamsPage,
} from './modules/SolutionPages'

const featurePages = {
  'project-command': ProjectCommandPage,
  'task-orchestration': TaskOrchestrationPage,
  'customer-context': CustomerContextPage,
  analytics: AnalyticsPage,
  'workspace-control': WorkspaceControlPage,
  files: FilesPage,
} as const

const solutionPages = {
  'product-teams': ProductTeamsPage,
  'customer-success': CustomerSuccessPage,
  agencies: AgenciesPage,
  operations: OperationsPage,
} as const

export function FeatureModulePage() {
  const { slug } = useParams()
  const feature = slug ? featureBySlug(slug) : undefined
  usePageMeta(feature?.title ?? 'Features', feature?.summary)
  if (!slug || !feature) return <Navigate to="/features" replace />
  const Page = featurePages[slug as keyof typeof featurePages]
  if (!Page) return <Navigate to="/features" replace />
  return <Page />
}

export function SolutionModulePage() {
  const { slug } = useParams()
  const solution = slug ? solutionBySlug(slug) : undefined
  usePageMeta(solution?.title ?? 'Solutions', solution?.summary)
  if (!slug || !solution) return <Navigate to="/solutions" replace />
  const Page = solutionPages[slug as keyof typeof solutionPages]
  if (!Page) return <Navigate to="/solutions" replace />
  return <Page />
}
