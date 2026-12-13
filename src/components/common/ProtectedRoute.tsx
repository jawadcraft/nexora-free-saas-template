import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAppStore } from '../../stores/useAppStore'

export function ProtectedRoute({ requireOnboarding = false }: { requireOnboarding?: boolean }) {
  const session = useAppStore((state) => state.session)
  const onboarding = useAppStore((state) => state.onboarding)
  const location = useLocation()
  if (!session) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (requireOnboarding && !onboarding.completed) return <Navigate to="/onboarding" replace />
  return <Outlet />
}
