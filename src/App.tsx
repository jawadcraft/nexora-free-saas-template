import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useAppStore } from './stores/useAppStore'
import { MarketingLayout } from './components/layout/MarketingLayout'
import { AuthLayout } from './components/layout/AuthLayout'
import { AppLayout } from './components/layout/AppLayout'
import { AdminLayout } from './components/layout/AdminLayout'
import { ProtectedRoute } from './components/common/ProtectedRoute'
import { HomePage } from './pages/marketing/HomePage'
import { FeaturesPage } from './pages/marketing/FeaturesPage'
import { SolutionsPage } from './pages/marketing/SolutionsPage'
import { FeatureModulePage, SolutionModulePage } from './pages/marketing/ModuleDetailPage'
import { PricingPage } from './pages/marketing/PricingPage'
import { DownloadPage } from './pages/marketing/DownloadPage'
import { AboutPage } from './pages/marketing/AboutPage'
import { ContactPage } from './pages/marketing/ContactPage'
import { BlogPage, BlogDetailPage } from './pages/marketing/BlogPage'
import { CustomersPage as MarketingCustomersPage } from './pages/marketing/CustomersPage'
import { CaseStudiesPage, CaseStudyDetailPage } from './pages/marketing/CaseStudiesPage'
import { FaqPage } from './pages/marketing/FaqPage'
import { HelpPage } from './pages/marketing/HelpPage'
import { LegalPage } from './pages/marketing/LegalPage'
import { NotFoundPage } from './pages/marketing/NotFoundPage'
import { AuthSuccessPage, ForgotPasswordPage, LoginPage, RegisterPage, ResetPasswordPage, TwoFactorPage, VerifyEmailPage } from './pages/auth/AuthPages'
import { OnboardingPage } from './pages/onboarding/OnboardingPage'
import { DashboardPage } from './pages/app/DashboardPage'
import { ProjectsPage } from './pages/app/ProjectsPage'
import { ProjectCreatePage } from './pages/app/ProjectCreatePage'
import { ProjectDetailPage } from './pages/app/ProjectDetailPage'
import { ProjectSettingsPage } from './pages/app/ProjectSettingsPage'
import { TasksPage } from './pages/app/TasksPage'
import { TaskCreatePage } from './pages/app/TaskCreatePage'
import { TaskDetailPage } from './pages/app/TaskDetailPage'
import { BoardsPage } from './pages/app/BoardsPage'
import { CalendarPage } from './pages/app/CalendarPage'
import { TeamPage } from './pages/app/TeamPage'
import { TeamDetailPage } from './pages/app/TeamDetailPage'
import { CustomersPage as AppCustomersPage } from './pages/app/CustomersPage'
import { CustomerDetailPage } from './pages/app/CustomerDetailPage'
import { FilesPage } from './pages/app/FilesPage'
import { AnalyticsPage } from './pages/app/AnalyticsPage'
import { ReportsPage } from './pages/app/ReportsPage'
import { NotificationsPage } from './pages/app/NotificationsPage'
import { ActivityPage } from './pages/app/ActivityPage'
import { InboxPage } from './pages/app/InboxPage'
import { SearchPage } from './pages/app/SearchPage'
import { SettingsLayout } from './pages/app/settings/SettingsLayout'
import {
  AccountSettingsPage, AppearanceSettingsPage, NotificationSettingsPage, PreferencesSettingsPage,
  ProfileSettingsPage, SecuritySettingsPage, SettingsIndexPage, TeamSettingsPage, WorkspaceSettingsPage,
} from './pages/app/settings/SettingsPages'
import { BillingSettingsPage, InvoicesPage, PlansPage } from './pages/app/settings/BillingPages'
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage'
import { AdminProjectsPage, AdminTransactionsPage, AdminUsersPage, AdminWorkspacesPage } from './pages/admin/AdminResourcePages'
import { AdminSubscriptionsPage } from './pages/admin/AdminSubscriptionsPage'
import { AdminActivityPage, AdminContentPage, AdminReportsPage, AdminSettingsPage } from './pages/admin/AdminMiscPages'

function ThemeSync() {
  const theme = useAppStore((state) => state.preferences.theme)
  const density = useAppStore((state) => state.preferences.density)
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && media.matches)
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    }
    apply()
    document.documentElement.dataset.density = density
    if (theme === 'system') media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [theme, density])
  return null
}

export default function App() {
  return (
    <>
      <ThemeSync />
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/features/:slug" element={<FeatureModulePage />} />
          <Route path="/project-command" element={<Navigate to="/features/project-command" replace />} />
          <Route path="/task-orchestration" element={<Navigate to="/features/task-orchestration" replace />} />
          <Route path="/customer-context" element={<Navigate to="/features/customer-context" replace />} />
          <Route path="/analytics" element={<Navigate to="/features/analytics" replace />} />
          <Route path="/workspace-control" element={<Navigate to="/features/workspace-control" replace />} />
          <Route path="/files" element={<Navigate to="/features/files" replace />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/solutions/:slug" element={<SolutionModulePage />} />
          <Route path="/product-teams" element={<Navigate to="/solutions/product-teams" replace />} />
          <Route path="/customer-success" element={<Navigate to="/solutions/customer-success" replace />} />
          <Route path="/agencies" element={<Navigate to="/solutions/agencies" replace />} />
          <Route path="/operations" element={<Navigate to="/solutions/operations" replace />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/customers" element={<MarketingCustomersPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/privacy" element={<LegalPage kind="privacy" />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/two-factor" element={<TwoFactorPage />} />
          <Route path="/auth/success" element={<AuthSuccessPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route element={<ProtectedRoute requireOnboarding />}>
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Navigate to="/app/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/create" element={<ProjectCreatePage />} />
              <Route path="projects/:id" element={<ProjectDetailPage />} />
              <Route path="projects/:id/settings" element={<ProjectSettingsPage />} />
              <Route path="tasks" element={<TasksPage />} />
              <Route path="tasks/create" element={<TaskCreatePage />} />
              <Route path="tasks/:id" element={<TaskDetailPage />} />
              <Route path="boards" element={<BoardsPage />} />
              <Route path="calendar" element={<CalendarPage />} />
              <Route path="team" element={<TeamPage />} />
              <Route path="team/:id" element={<TeamDetailPage />} />
              <Route path="customers" element={<AppCustomersPage />} />
              <Route path="customers/:id" element={<CustomerDetailPage />} />
              <Route path="files" element={<FilesPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="activity" element={<ActivityPage />} />
              <Route path="inbox" element={<InboxPage />} />
              <Route path="search" element={<SearchPage />} />
              <Route path="settings" element={<SettingsLayout />}>
                <Route index element={<SettingsIndexPage />} />
                <Route path="profile" element={<ProfileSettingsPage />} />
                <Route path="account" element={<AccountSettingsPage />} />
                <Route path="workspace" element={<WorkspaceSettingsPage />} />
                <Route path="team" element={<TeamSettingsPage />} />
                <Route path="notifications" element={<NotificationSettingsPage />} />
                <Route path="appearance" element={<AppearanceSettingsPage />} />
                <Route path="security" element={<SecuritySettingsPage />} />
                <Route path="billing" element={<BillingSettingsPage />} />
                <Route path="billing/plans" element={<PlansPage />} />
                <Route path="billing/invoices" element={<InvoicesPage />} />
                <Route path="preferences" element={<PreferencesSettingsPage />} />
              </Route>
            </Route>

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/overview" replace />} />
              <Route path="overview" element={<AdminOverviewPage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="workspaces" element={<AdminWorkspacesPage />} />
              <Route path="projects" element={<AdminProjectsPage />} />
              <Route path="subscriptions" element={<AdminSubscriptionsPage />} />
              <Route path="transactions" element={<AdminTransactionsPage />} />
              <Route path="reports" element={<AdminReportsPage />} />
              <Route path="content" element={<AdminContentPage />} />
              <Route path="activity" element={<AdminActivityPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </>
  )
}
