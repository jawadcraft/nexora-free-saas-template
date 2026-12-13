import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { brand } from '../config/brand'
import {
  activities as activitySeed,
  adminUsers as adminUserSeed,
  adminWorkspaces as adminWorkspaceSeed,
  calendarEvents as calendarSeed,
  conversations as conversationSeed,
  customers as customerSeed,
  demoUser,
  files as fileSeed,
  invoices as invoiceSeed,
  milestones as milestoneSeed,
  notifications as notificationSeed,
  projects as projectSeed,
  reports as reportSeed,
  subscription as subscriptionSeed,
  tasks as taskSeed,
  teamMembers as teamSeed,
  transactions as transactionSeed,
  workspaceSettings as workspaceSeed,
} from '../data/seed'
import type {
  ActivityLog,
  AdminUser,
  AdminWorkspace,
  CalendarEvent,
  Conversation,
  Customer,
  FileRecord,
  ID,
  Invoice,
  Milestone,
  Notification,
  OnboardingData,
  Project,
  ReportDefinition,
  Subscription,
  Task,
  TeamMember,
  Transaction,
  UserPreferences,
  WorkspaceSettings,
} from '../types'

export type Session = {
  userId: ID
  name: string
  email: string
  role: string
  loggedInAt: string
}

type AppState = {
  session: Session | null
  onboarding: OnboardingData
  projects: Project[]
  tasks: Task[]
  teamMembers: TeamMember[]
  customers: Customer[]
  files: FileRecord[]
  notifications: Notification[]
  conversations: Conversation[]
  activities: ActivityLog[]
  events: CalendarEvent[]
  milestones: Milestone[]
  reports: ReportDefinition[]
  subscription: Subscription
  invoices: Invoice[]
  preferences: UserPreferences
  workspaceSettings: WorkspaceSettings
  adminUsers: AdminUser[]
  adminWorkspaces: AdminWorkspace[]
  transactions: Transaction[]
  login: (email: string, password: string, remember: boolean) => { ok: boolean; message: string }
  register: (name: string, email: string) => void
  logout: () => void
  completeOnboarding: (data: Omit<OnboardingData, 'completed'>) => void
  setTheme: (theme: UserPreferences['theme']) => void
  updatePreferences: (patch: Partial<UserPreferences>) => void
  updateWorkspaceSettings: (patch: Partial<WorkspaceSettings>) => void
  updateProfile: (patch: Partial<TeamMember>) => void
  createProject: (project: Omit<Project, 'id' | 'createdAt'>) => Project
  updateProject: (id: ID, patch: Partial<Project>) => void
  deleteProject: (id: ID) => void
  createTask: (task: Omit<Task, 'id' | 'createdAt' | 'comments' | 'attachments' | 'checklist'>) => Task
  updateTask: (id: ID, patch: Partial<Task>) => void
  deleteTask: (id: ID) => void
  addTaskComment: (id: ID, body: string) => void
  toggleChecklistItem: (taskId: ID, itemId: ID) => void
  createCustomer: (customer: Omit<Customer, 'id' | 'createdAt' | 'lastContact'>) => Customer
  updateCustomer: (id: ID, patch: Partial<Customer>) => void
  deleteCustomer: (id: ID) => void
  addMember: (member: Omit<TeamMember, 'id' | 'joinedAt'>) => TeamMember
  updateMember: (id: ID, patch: Partial<TeamMember>) => void
  removeMember: (id: ID) => void
  addFile: (file: Omit<FileRecord, 'id' | 'updatedAt'>) => FileRecord
  renameFile: (id: ID, name: string) => void
  deleteFile: (id: ID) => void
  createEvent: (event: Omit<CalendarEvent, 'id'>) => CalendarEvent
  updateEvent: (id: ID, patch: Partial<CalendarEvent>) => void
  deleteEvent: (id: ID) => void
  markNotificationRead: (id: ID) => void
  markAllNotificationsRead: () => void
  clearNotifications: () => void
  sendMessage: (conversationId: ID, body: string) => void
  updateSubscription: (patch: Partial<Subscription>) => void
  updateAdminUser: (id: ID, patch: Partial<AdminUser>) => void
  createAdminUser: (user: Omit<AdminUser, 'id' | 'joinedAt'>) => AdminUser
  deleteAdminUser: (id: ID) => void
  createAdminWorkspace: (workspace: Omit<AdminWorkspace, 'id' | 'createdAt'>) => AdminWorkspace
  updateAdminWorkspace: (id: ID, patch: Partial<AdminWorkspace>) => void
  createTransaction: (transaction: Omit<Transaction, 'id'>) => Transaction
  updateTransaction: (id: ID, patch: Partial<Transaction>) => void
  deleteTransaction: (id: ID) => void
  resetDemoData: () => void
}

const initialOnboarding: OnboardingData = {
  profileName: 'Ayesha Rahman',
  workspaceName: 'NEXORA Studio',
  purpose: 'Product & operations',
  teamSize: '6–15 people',
  workflow: 'Projects with task boards',
  dashboardFocus: ['Projects', 'Team workload', 'Delivery analytics'],
  completed: true,
}

const initialPreferences: UserPreferences = {
  theme: 'light',
  density: 'comfortable',
  sidebarCollapsed: false,
  emailDigest: true,
  projectAlerts: true,
  taskReminders: true,
  weeklySummary: true,
  productUpdates: false,
}

const idFor = (prefix: string) => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`
const now = () => new Date().toISOString()
const currentUser = () => demoUser

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      session: null,
      onboarding: initialOnboarding,
      projects: projectSeed,
      tasks: taskSeed,
      teamMembers: teamSeed,
      customers: customerSeed,
      files: fileSeed,
      notifications: notificationSeed,
      conversations: conversationSeed,
      activities: activitySeed,
      events: calendarSeed,
      milestones: milestoneSeed,
      reports: reportSeed,
      subscription: subscriptionSeed,
      invoices: invoiceSeed,
      preferences: initialPreferences,
      workspaceSettings: workspaceSeed,
      adminUsers: adminUserSeed,
      adminWorkspaces: adminWorkspaceSeed,
      transactions: transactionSeed,

      login: (email, password, remember) => {
        const normalized = email.trim().toLowerCase()
        const isDemo = normalized === brand.demoAccount.email && password === brand.demoAccount.password
        const member = get().teamMembers.find((item) => item.email.toLowerCase() === normalized)
        if (!isDemo && !(member && password.length >= 6)) {
          return { ok: false, message: 'Use the demo account shown below, or any seeded teammate email with a 6+ character password.' }
        }
        const user = isDemo ? currentUser() : member!
        set({
          session: {
            userId: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            loggedInAt: now(),
          },
        })
        if (!remember) {
          // Session is still persisted by the demo store; the choice is surfaced in the UI.
        }
        return { ok: true, message: `Welcome back, ${user.name.split(' ')[0]}.` }
      },

      register: (name, email) => {
        set({
          session: { userId: idFor('user'), name, email, role: 'Owner', loggedInAt: now() },
          onboarding: { ...get().onboarding, profileName: name, completed: false },
        })
      },

      logout: () => set({ session: null }),

      completeOnboarding: (data) =>
        set((state) => ({
          onboarding: { ...data, completed: true },
          workspaceSettings: { ...state.workspaceSettings, name: data.workspaceName || state.workspaceSettings.name },
        })),

      setTheme: (theme) => set((state) => ({ preferences: { ...state.preferences, theme } })),
      updatePreferences: (patch) => set((state) => ({ preferences: { ...state.preferences, ...patch } })),
      updateWorkspaceSettings: (patch) =>
        set((state) => ({ workspaceSettings: { ...state.workspaceSettings, ...patch } })),
      updateProfile: (patch) =>
        set((state) => ({
          session: state.session
            ? { ...state.session, name: patch.name ?? state.session.name, email: patch.email ?? state.session.email, role: patch.role ?? state.session.role }
            : null,
          teamMembers: state.teamMembers.map((member) => member.id === state.session?.userId ? { ...member, ...patch } : member),
        })),

      createProject: (project) => {
        const created: Project = { ...project, id: idFor('p'), createdAt: now() }
        set((state) => ({
          projects: [created, ...state.projects],
          activities: [
            { id: idFor('a'), actorId: state.session?.userId ?? 'tm1', action: 'created a project', target: created.name, type: 'project', createdAt: now() },
            ...state.activities,
          ],
        }))
        return created
      },
      updateProject: (id, patch) =>
        set((state) => ({
          projects: state.projects.map((item) => (item.id === id ? { ...item, ...patch } : item)),
        })),
      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((item) => item.id !== id),
          tasks: state.tasks.filter((item) => item.projectId !== id),
          milestones: state.milestones.filter((item) => item.projectId !== id),
        })),

      createTask: (task) => {
        const created: Task = {
          ...task,
          id: idFor('t'),
          createdAt: now(),
          comments: [],
          attachments: [],
          checklist: [],
        }
        set((state) => ({
          tasks: [created, ...state.tasks],
          activities: [
            { id: idFor('a'), actorId: state.session?.userId ?? 'tm1', action: 'created a task', target: created.title, type: 'task', createdAt: now() },
            ...state.activities,
          ],
        }))
        return created
      },
      updateTask: (id, patch) =>
        set((state) => ({ tasks: state.tasks.map((item) => (item.id === id ? { ...item, ...patch } : item)) })),
      deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter((item) => item.id !== id) })),
      addTaskComment: (id, body) =>
        set((state) => ({
          tasks: state.tasks.map((item) =>
            item.id === id
              ? {
                  ...item,
                  comments: [
                    ...item.comments,
                    { id: idFor('c'), authorId: state.session?.userId ?? 'tm1', body, createdAt: now() },
                  ],
                }
              : item,
          ),
        })),
      toggleChecklistItem: (taskId, itemId) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId
              ? { ...task, checklist: task.checklist.map((item) => (item.id === itemId ? { ...item, done: !item.done } : item)) }
              : task,
          ),
        })),

      createCustomer: (customer) => {
        const created: Customer = { ...customer, id: idFor('c'), createdAt: now(), lastContact: now() }
        set((state) => ({ customers: [created, ...state.customers] }))
        return created
      },
      updateCustomer: (id, patch) =>
        set((state) => ({ customers: state.customers.map((item) => (item.id === id ? { ...item, ...patch } : item)) })),
      deleteCustomer: (id) => set((state) => ({ customers: state.customers.filter((item) => item.id !== id) })),

      addMember: (member) => {
        const created: TeamMember = { ...member, id: idFor('tm'), joinedAt: now() }
        set((state) => ({ teamMembers: [...state.teamMembers, created] }))
        return created
      },
      updateMember: (id, patch) =>
        set((state) => ({ teamMembers: state.teamMembers.map((item) => (item.id === id ? { ...item, ...patch } : item)) })),
      removeMember: (id) => set((state) => ({ teamMembers: state.teamMembers.filter((item) => item.id !== id) })),

      addFile: (file) => {
        const created: FileRecord = { ...file, id: idFor('f'), updatedAt: now() }
        set((state) => ({ files: [created, ...state.files] }))
        return created
      },
      renameFile: (id, name) =>
        set((state) => ({ files: state.files.map((item) => (item.id === id ? { ...item, name, updatedAt: now() } : item)) })),
      deleteFile: (id) => set((state) => ({ files: state.files.filter((item) => item.id !== id) })),

      createEvent: (event) => {
        const created = { ...event, id: idFor('e') }
        set((state) => ({ events: [...state.events, created] }))
        return created
      },
      updateEvent: (id, patch) =>
        set((state) => ({ events: state.events.map((item) => (item.id === id ? { ...item, ...patch } : item)) })),
      deleteEvent: (id) => set((state) => ({ events: state.events.filter((item) => item.id !== id) })),

      markNotificationRead: (id) =>
        set((state) => ({ notifications: state.notifications.map((item) => (item.id === id ? { ...item, read: true } : item)) })),
      markAllNotificationsRead: () =>
        set((state) => ({ notifications: state.notifications.map((item) => ({ ...item, read: true })) })),
      clearNotifications: () => set({ notifications: [] }),

      sendMessage: (conversationId, body) =>
        set((state) => ({
          conversations: state.conversations.map((conversation) =>
            conversation.id === conversationId
              ? {
                  ...conversation,
                  unread: 0,
                  messages: [
                    ...conversation.messages,
                    { id: idFor('msg'), senderId: state.session?.userId ?? 'tm1', body, createdAt: now() },
                  ],
                }
              : conversation,
          ),
        })),

      updateSubscription: (patch) => set((state) => ({ subscription: { ...state.subscription, ...patch } })),
      updateAdminUser: (id, patch) =>
        set((state) => ({ adminUsers: state.adminUsers.map((item) => (item.id === id ? { ...item, ...patch } : item)) })),
      createAdminUser: (user) => {
        const created: AdminUser = { ...user, id: idFor('au'), joinedAt: now() }
        set((state) => ({ adminUsers: [created, ...state.adminUsers] }))
        return created
      },
      deleteAdminUser: (id) => set((state) => ({ adminUsers: state.adminUsers.filter((item) => item.id !== id) })),
      createAdminWorkspace: (workspace) => {
        const created: AdminWorkspace = { ...workspace, id: idFor('aw'), createdAt: now() }
        set((state) => ({ adminWorkspaces: [created, ...state.adminWorkspaces] }))
        return created
      },
      updateAdminWorkspace: (id, patch) =>
        set((state) => ({ adminWorkspaces: state.adminWorkspaces.map((item) => (item.id === id ? { ...item, ...patch } : item)) })),
      createTransaction: (transaction) => {
        const created: Transaction = { ...transaction, id: idFor('tx') }
        set((state) => ({ transactions: [created, ...state.transactions] }))
        return created
      },
      updateTransaction: (id, patch) =>
        set((state) => ({ transactions: state.transactions.map((item) => (item.id === id ? { ...item, ...patch } : item)) })),
      deleteTransaction: (id) => set((state) => ({ transactions: state.transactions.filter((item) => item.id !== id) })),

      resetDemoData: () =>
        set({
          session: null,
          onboarding: initialOnboarding,
          projects: projectSeed,
          tasks: taskSeed,
          teamMembers: teamSeed,
          customers: customerSeed,
          files: fileSeed,
          notifications: notificationSeed,
          conversations: conversationSeed,
          activities: activitySeed,
          events: calendarSeed,
          milestones: milestoneSeed,
          reports: reportSeed,
          subscription: subscriptionSeed,
          invoices: invoiceSeed,
          preferences: initialPreferences,
          workspaceSettings: workspaceSeed,
          adminUsers: adminUserSeed,
          adminWorkspaces: adminWorkspaceSeed,
          transactions: transactionSeed,
        }),
    }),
    {
      name: 'nexora-demo-v2',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        session: state.session,
        onboarding: state.onboarding,
        projects: state.projects,
        tasks: state.tasks,
        teamMembers: state.teamMembers,
        customers: state.customers,
        files: state.files,
        notifications: state.notifications,
        conversations: state.conversations,
        activities: state.activities,
        events: state.events,
        milestones: state.milestones,
        reports: state.reports,
        subscription: state.subscription,
        invoices: state.invoices,
        preferences: state.preferences,
        workspaceSettings: state.workspaceSettings,
        adminUsers: state.adminUsers,
        adminWorkspaces: state.adminWorkspaces,
        transactions: state.transactions,
      }),
    },
  ),
)
