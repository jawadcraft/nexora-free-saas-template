import {
  Activity, Archive, BarChart3, Bell, Blocks, BriefcaseBusiness, Building2, CalendarDays, ChartNoAxesCombined,
  CircleHelp, ClipboardList, CreditCard, FileText, FolderOpen, LayoutDashboard, LifeBuoy,
  ListChecks, Mail, MessagesSquare, ReceiptText, Settings, ShieldCheck, Sparkles, Users, UsersRound, WalletCards, Workflow,
} from 'lucide-react'

export const marketingNav = [
  { label: 'Features', to: '/features' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Download', to: '/download' },
  { label: 'Customers', to: '/customers' },
]

export const resourceLinks = [
  { label: 'Blog & field notes', to: '/blog', icon: FileText, text: 'Thinking on work, design and systems.' },
  { label: 'Case studies', to: '/case-studies', icon: BriefcaseBusiness, text: 'Illustrative stories from fictional teams.' },
  { label: 'FAQ', to: '/faq', icon: CircleHelp, text: 'The honest answers about this demo.' },
  { label: 'Help center', to: '/help', icon: LifeBuoy, text: 'Guides for exploring NEXORA.' },
]

export const footerColumns = [
  { title: 'Platform', links: [['Features', '/features'], ['Solutions', '/solutions'], ['Pricing', '/pricing'], ['Download free', '/download'], ['Product preview', '/#preview']] },
  { title: 'Resources', links: [['Blog', '/blog'], ['Case studies', '/case-studies'], ['Customers', '/customers'], ['Help center', '/help'], ['FAQ', '/faq']] },
  { title: 'Company', links: [['About', '/about'], ['Contact', '/contact'], ['Privacy', '/privacy'], ['Terms', '/terms']] },
  { title: 'Workspace', links: [['Open demo', '/login'], ['Sign in', '/login'], ['Create account', '/register'], ['Admin area', '/admin']] },
]

export const appNav = [
  {
    label: 'Workspace',
    items: [
      { label: 'Dashboard', to: '/app/dashboard', icon: LayoutDashboard },
      { label: 'Projects', to: '/app/projects', icon: FolderOpen },
      { label: 'Tasks', to: '/app/tasks', icon: ListChecks },
      { label: 'Boards', to: '/app/boards', icon: Blocks },
      { label: 'Calendar', to: '/app/calendar', icon: CalendarDays },
    ],
  },
  {
    label: 'Relationships',
    items: [
      { label: 'Team', to: '/app/team', icon: Users },
      { label: 'Customers', to: '/app/customers', icon: Building2 },
      { label: 'Files', to: '/app/files', icon: Archive },
      { label: 'Inbox', to: '/app/inbox', icon: Mail, badge: '3' },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { label: 'Analytics', to: '/app/analytics', icon: BarChart3 },
      { label: 'Reports', to: '/app/reports', icon: ChartNoAxesCombined },
      { label: 'Activity', to: '/app/activity', icon: Activity },
      { label: 'Notifications', to: '/app/notifications', icon: Bell, badge: '6' },
    ],
  },
]

export const appUtilityNav = [
  { label: 'Global search', to: '/app/search', icon: Sparkles },
  { label: 'Settings', to: '/app/settings', icon: Settings },
]

export const adminNav = [
  {
    label: 'Platform',
    items: [
      { label: 'Overview', to: '/admin/overview', icon: LayoutDashboard },
      { label: 'Users', to: '/admin/users', icon: UsersRound },
      { label: 'Workspaces', to: '/admin/workspaces', icon: Building2 },
      { label: 'Projects', to: '/admin/projects', icon: FolderOpen },
    ],
  },
  {
    label: 'Commercial',
    items: [
      { label: 'Subscriptions', to: '/admin/subscriptions', icon: WalletCards },
      { label: 'Transactions', to: '/admin/transactions', icon: ReceiptText },
      { label: 'Reports', to: '/admin/reports', icon: BarChart3 },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Content', to: '/admin/content', icon: FileText },
      { label: 'Activity', to: '/admin/activity', icon: Activity },
      { label: 'Settings', to: '/admin/settings', icon: Settings },
    ],
  },
]

export const settingsNav = [
  { label: 'Overview', to: '/app/settings', icon: LayoutDashboard },
  { label: 'Profile', to: '/app/settings/profile', icon: Users },
  { label: 'Account', to: '/app/settings/account', icon: ShieldCheck },
  { label: 'Workspace', to: '/app/settings/workspace', icon: Building2 },
  { label: 'Team & roles', to: '/app/settings/team', icon: UsersRound },
  { label: 'Notifications', to: '/app/settings/notifications', icon: Bell },
  { label: 'Appearance', to: '/app/settings/appearance', icon: Sparkles },
  { label: 'Security', to: '/app/settings/security', icon: ShieldCheck },
  { label: 'Billing', to: '/app/settings/billing', icon: CreditCard },
  { label: 'Preferences', to: '/app/settings/preferences', icon: Workflow },
]

export const searchCategories = [
  { label: 'Projects', icon: FolderOpen },
  { label: 'Tasks', icon: ClipboardList },
  { label: 'Team', icon: Users },
  { label: 'Customers', icon: Building2 },
  { label: 'Files', icon: Archive },
  { label: 'Reports', icon: BarChart3 },
  { label: 'Messages', icon: MessagesSquare },
  { label: 'Invoices', icon: ReceiptText },
]
