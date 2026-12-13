export type ID = string
export type ISODate = string

export type Role = 'Owner' | 'Admin' | 'Manager' | 'Member' | 'Viewer'
export type MemberStatus = 'online' | 'away' | 'offline'
export type ProjectStatus = 'Planning' | 'Active' | 'On hold' | 'Completed'
export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent'
export type TaskStatus = 'Backlog' | 'Todo' | 'In progress' | 'Review' | 'Done'
export type CustomerStatus = 'Lead' | 'Active' | 'At risk' | 'Churned'
export type NotificationType = 'task' | 'project' | 'team' | 'billing' | 'customer' | 'system'

export interface User {
  id: ID
  name: string
  email: string
  role: Role
  avatar: string
  title: string
  bio?: string
  timezone: string
  language: string
  status: MemberStatus
}

export interface Workspace {
  id: ID
  name: string
  description: string
  logo: string
  planId: 'starter' | 'professional' | 'enterprise'
  members: number
  createdAt: ISODate
}

export interface TeamMember extends User {
  joinedAt: ISODate
  skills: string[]
  permissions: string[]
  invited?: boolean
}

export interface Project {
  id: ID
  name: string
  description: string
  status: ProjectStatus
  priority: Priority
  ownerId: ID
  memberIds: ID[]
  progress: number
  startDate: ISODate
  dueDate: ISODate
  createdAt: ISODate
  tags: string[]
  color: string
}

export interface Milestone {
  id: ID
  projectId: ID
  title: string
  dueDate: ISODate
  done: boolean
}

export interface ChecklistItem {
  id: ID
  label: string
  done: boolean
}

export interface Comment {
  id: ID
  authorId: ID
  body: string
  createdAt: ISODate
}

export interface Task {
  id: ID
  title: string
  description: string
  status: TaskStatus
  priority: Priority
  assigneeId: ID
  projectId: ID
  startDate: ISODate
  dueDate: ISODate
  labels: string[]
  comments: Comment[]
  attachments: string[]
  checklist: ChecklistItem[]
  createdAt: ISODate
}

export interface CalendarEvent {
  id: ID
  title: string
  date: ISODate
  endDate?: ISODate
  time?: string
  type: 'task' | 'milestone' | 'meeting' | 'event'
  projectId?: ID
  description: string
}

export interface Customer {
  id: ID
  name: string
  company: string
  email: string
  phone: string
  status: CustomerStatus
  tags: string[]
  notes: string
  projectIds: ID[]
  ownerId: ID
  createdAt: ISODate
  lastContact: ISODate
  value: number
}

export interface FileRecord {
  id: ID
  name: string
  folder: string
  category: 'Design' | 'Document' | 'Data' | 'Brand' | 'Media'
  size: number
  ownerId: ID
  updatedAt: ISODate
  kind: string
}

export interface Notification {
  id: ID
  type: NotificationType
  title: string
  body: string
  read: boolean
  createdAt: ISODate
  href?: string
}

export interface Message {
  id: ID
  senderId: ID
  body: string
  createdAt: ISODate
}

export interface Conversation {
  id: ID
  subject: string
  participantIds: ID[]
  unread: number
  messages: Message[]
}

export interface ActivityLog {
  id: ID
  actorId: ID
  action: string
  target: string
  type: 'project' | 'task' | 'member' | 'customer' | 'system'
  createdAt: ISODate
}

export interface Plan {
  id: 'starter' | 'professional' | 'enterprise'
  name: string
  monthly: number
  annual: number
  features: string[]
}

export interface Subscription {
  planId: Plan['id']
  cycle: 'monthly' | 'annual'
  status: 'active' | 'trialing' | 'canceled'
  renewsAt: ISODate
  seats: number
}

export interface Invoice {
  id: ID
  number: string
  date: ISODate
  amount: number
  status: 'Paid' | 'Open' | 'Void'
  planId: Plan['id']
}

export interface WorkspaceSettings {
  name: string
  description: string
  logo: string
  defaultProjectVisibility: 'Private' | 'Workspace'
  weekStartsOn: 'Monday' | 'Sunday'
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  density: 'comfortable' | 'compact'
  sidebarCollapsed: boolean
  emailDigest: boolean
  projectAlerts: boolean
  taskReminders: boolean
  weeklySummary: boolean
  productUpdates: boolean
}

export interface OnboardingData {
  profileName: string
  workspaceName: string
  purpose: string
  teamSize: string
  workflow: string
  dashboardFocus: string[]
  completed: boolean
}

export interface AdminUser {
  id: ID
  name: string
  email: string
  plan: Plan['id']
  status: 'Active' | 'Invited' | 'Suspended'
  joinedAt: ISODate
  workspaces: number
}

export interface AdminWorkspace {
  id: ID
  name: string
  owner: string
  plan: Plan['id']
  members: number
  status: 'Active' | 'Trial' | 'Paused'
  createdAt: ISODate
}

export interface Transaction {
  id: ID
  customer: string
  amount: number
  plan: Plan['id']
  status: 'Succeeded' | 'Pending' | 'Refunded'
  date: ISODate
}

export interface ReportDefinition {
  id: ID
  title: string
  description: string
  type: string
  updatedAt: ISODate
}
