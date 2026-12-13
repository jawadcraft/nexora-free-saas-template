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
  Project,
  ReportDefinition,
  Subscription,
  Task,
  TeamMember,
  Transaction,
  WorkspaceSettings,
} from '../types'
import { usdToPkr } from '../utils/currency'

const today = new Date('2026-12-13T09:30:00.000Z')
const iso = (offsetDays = 0, hour = 10) => {
  const date = new Date(today)
  date.setDate(date.getDate() + offsetDays)
  date.setHours(hour, 0, 0, 0)
  return date.toISOString()
}
const day = (offsetDays = 0) => iso(offsetDays).slice(0, 10)

export const demoUser = {
  id: 'tm1',
  name: 'Ayesha Rahman',
  email: 'demo@nexora.app',
  role: 'Owner' as const,
  avatar: 'AR',
  title: 'Head of Product',
  bio: 'Product leader focused on turning messy operations into calm, useful systems.',
  timezone: 'Asia/Karachi',
  language: 'English (US)',
  status: 'online' as const,
}

export const teamMembers: TeamMember[] = [
  { ...demoUser, joinedAt: day(-420), skills: ['Product strategy', 'Research', 'Operations'], permissions: ['All workspace access', 'Billing', 'Admin'] },
  { id: 'tm2', name: 'Daniyal Khan', email: 'daniyal@nexora.demo', role: 'Admin', avatar: 'DK', title: 'Engineering Lead', timezone: 'Asia/Karachi', language: 'English (US)', status: 'online', joinedAt: day(-380), skills: ['React', 'Architecture', 'Systems'], permissions: ['Admin', 'Projects', 'Team'] },
  { id: 'tm3', name: 'Mira Solberg', email: 'mira@nexora.demo', role: 'Manager', avatar: 'MS', title: 'Design Director', timezone: 'Europe/Oslo', language: 'English (UK)', status: 'away', joinedAt: day(-310), skills: ['Art direction', 'Design systems', 'Brand'], permissions: ['Projects', 'Files', 'Reports'] },
  { id: 'tm4', name: 'Tariq Mahmood', email: 'tariq@nexora.demo', role: 'Member', avatar: 'TM', title: 'Frontend Engineer', timezone: 'Asia/Karachi', language: 'English (US)', status: 'online', joinedAt: day(-250), skills: ['React', 'CSS', 'Accessibility'], permissions: ['Projects', 'Tasks'] },
  { id: 'tm5', name: 'Noor Haddad', email: 'noor@nexora.demo', role: 'Member', avatar: 'NH', title: 'Product Designer', timezone: 'Europe/Lisbon', language: 'English (UK)', status: 'online', joinedAt: day(-220), skills: ['Interaction', 'Prototyping', 'Research'], permissions: ['Projects', 'Tasks', 'Files'] },
  { id: 'tm6', name: 'Ellis Park', email: 'ellis@nexora.demo', role: 'Member', avatar: 'EP', title: 'Data Analyst', timezone: 'America/New_York', language: 'English (US)', status: 'offline', joinedAt: day(-180), skills: ['SQL', 'Visualization', 'Forecasting'], permissions: ['Analytics', 'Reports'] },
  { id: 'tm7', name: 'Samira Okafor', email: 'samira@nexora.demo', role: 'Member', avatar: 'SO', title: 'Customer Success', timezone: 'Africa/Lagos', language: 'English (UK)', status: 'away', joinedAt: day(-150), skills: ['CRM', 'Onboarding', 'Support'], permissions: ['Customers', 'Inbox'] },
  { id: 'tm8', name: 'Leo Chen', email: 'leo@nexora.demo', role: 'Viewer', avatar: 'LC', title: 'Content Strategist', timezone: 'Asia/Singapore', language: 'English (US)', status: 'offline', joinedAt: day(-95), skills: ['Writing', 'Editorial', 'SEO'], permissions: ['View projects', 'View reports'] },
]

export const projects: Project[] = [
  { id: 'p1', name: 'Atlas Rebrand', description: 'A full identity and product-language refresh for Atlas, a B2B logistics platform.', status: 'Active', priority: 'High', ownerId: 'tm3', memberIds: ['tm3', 'tm5', 'tm1'], progress: 68, startDate: day(-42), dueDate: day(36), createdAt: iso(-48), tags: ['Brand', 'Research'], color: '#4f5b50' },
  { id: 'p2', name: 'Signal Onboarding', description: 'Rebuild the first-run journey from account creation to the first useful project.', status: 'Active', priority: 'Urgent', ownerId: 'tm1', memberIds: ['tm1', 'tm2', 'tm4', 'tm5'], progress: 54, startDate: day(-28), dueDate: day(12), createdAt: iso(-31), tags: ['Product', 'Growth'], color: '#687266' },
  { id: 'p3', name: 'Northstar CRM Rollout', description: 'A phased migration of customer records, pipelines and success playbooks.', status: 'Planning', priority: 'Medium', ownerId: 'tm7', memberIds: ['tm7', 'tm6', 'tm1'], progress: 22, startDate: day(4), dueDate: day(74), createdAt: iso(-12), tags: ['CRM', 'Operations'], color: '#a17c4a' },
  { id: 'p4', name: 'Helio Mobile App', description: 'Companion mobile experience for approvals, notifications and field updates.', status: 'Active', priority: 'High', ownerId: 'tm2', memberIds: ['tm2', 'tm4', 'tm6'], progress: 76, startDate: day(-64), dueDate: day(22), createdAt: iso(-70), tags: ['Mobile', 'Engineering'], color: '#596b78' },
  { id: 'p5', name: 'Meridian Analytics', description: 'Unified reporting model for retention, workload and delivery performance.', status: 'On hold', priority: 'Medium', ownerId: 'tm6', memberIds: ['tm6', 'tm2', 'tm8'], progress: 41, startDate: day(-53), dueDate: day(48), createdAt: iso(-60), tags: ['Analytics', 'Data'], color: '#a45b4d' },
  { id: 'p6', name: 'Kestrel Customer Portal', description: 'Self-service portal with account health, invoices and support history.', status: 'Completed', priority: 'Low', ownerId: 'tm4', memberIds: ['tm4', 'tm5', 'tm7'], progress: 100, startDate: day(-110), dueDate: day(-10), createdAt: iso(-118), tags: ['Portal', 'Support'], color: '#6e6252' },
  { id: 'p7', name: 'Orbital Design System', description: 'Shared tokens, primitives and documentation for every NEXORA surface.', status: 'Active', priority: 'High', ownerId: 'tm5', memberIds: ['tm5', 'tm3', 'tm4'], progress: 63, startDate: day(-38), dueDate: day(27), createdAt: iso(-44), tags: ['Design system', 'Frontend'], color: '#8b8578' },
  { id: 'p8', name: 'Lumen Content Engine', description: 'Editorial calendar, lifecycle messaging and a scalable content library.', status: 'Planning', priority: 'Low', ownerId: 'tm8', memberIds: ['tm8', 'tm3', 'tm7'], progress: 15, startDate: day(10), dueDate: day(90), createdAt: iso(-6), tags: ['Content', 'Marketing'], color: '#65776c' },
]

export const milestones: Milestone[] = [
  { id: 'm1', projectId: 'p1', title: 'Research synthesis', dueDate: day(-5), done: true },
  { id: 'm2', projectId: 'p1', title: 'Identity concepts', dueDate: day(9), done: false },
  { id: 'm3', projectId: 'p2', title: 'Flow prototype', dueDate: day(2), done: true },
  { id: 'm4', projectId: 'p2', title: 'Usability round', dueDate: day(8), done: false },
  { id: 'm5', projectId: 'p4', title: 'Beta build', dueDate: day(14), done: false },
  { id: 'm6', projectId: 'p7', title: 'Token audit', dueDate: day(4), done: true },
  { id: 'm7', projectId: 'p7', title: 'Docs release', dueDate: day(20), done: false },
]

type TaskSeed = Pick<Task, 'title' | 'projectId' | 'assigneeId' | 'status' | 'priority' | 'dueDate'> & {
  description?: string
  labels?: string[]
}

const taskSeeds: TaskSeed[] = [
  { title: 'Synthesize stakeholder interviews', projectId: 'p1', assigneeId: 'tm3', status: 'Done', priority: 'High', dueDate: day(-6), labels: ['Research'] },
  { title: 'Define Atlas brand principles', projectId: 'p1', assigneeId: 'tm5', status: 'Done', priority: 'High', dueDate: day(-3), labels: ['Brand'] },
  { title: 'Explore wordmark directions', projectId: 'p1', assigneeId: 'tm5', status: 'In progress', priority: 'High', dueDate: day(4), labels: ['Design'] },
  { title: 'Write voice and tone guide', projectId: 'p1', assigneeId: 'tm1', status: 'Todo', priority: 'Medium', dueDate: day(10), labels: ['Content'] },
  { title: 'Prepare identity presentation', projectId: 'p1', assigneeId: 'tm3', status: 'Backlog', priority: 'Low', dueDate: day(16), labels: ['Presentation'] },
  { title: 'Map first-run journey', projectId: 'p2', assigneeId: 'tm1', status: 'Done', priority: 'Urgent', dueDate: day(-2), labels: ['Research'] },
  { title: 'Prototype workspace setup step', projectId: 'p2', assigneeId: 'tm5', status: 'In progress', priority: 'High', dueDate: day(2), labels: ['Prototype'] },
  { title: 'Instrument onboarding events', projectId: 'p2', assigneeId: 'tm2', status: 'Todo', priority: 'High', dueDate: day(6), labels: ['Engineering'] },
  { title: 'Build invite teammate screen', projectId: 'p2', assigneeId: 'tm4', status: 'In progress', priority: 'Medium', dueDate: day(5), labels: ['Frontend'] },
  { title: 'Run five usability sessions', projectId: 'p2', assigneeId: 'tm1', status: 'Backlog', priority: 'Medium', dueDate: day(11), labels: ['Research'] },
  { title: 'Audit CRM field mapping', projectId: 'p3', assigneeId: 'tm6', status: 'In progress', priority: 'Medium', dueDate: day(8), labels: ['Data'] },
  { title: 'Document migration waves', projectId: 'p3', assigneeId: 'tm7', status: 'Todo', priority: 'Medium', dueDate: day(14), labels: ['Operations'] },
  { title: 'Review customer segments', projectId: 'p3', assigneeId: 'tm1', status: 'Backlog', priority: 'Low', dueDate: day(21), labels: ['CRM'] },
  { title: 'Ship push notification service', projectId: 'p4', assigneeId: 'tm2', status: 'Review', priority: 'Urgent', dueDate: day(1), labels: ['Engineering'] },
  { title: 'Polish approval bottom sheet', projectId: 'p4', assigneeId: 'tm4', status: 'In progress', priority: 'High', dueDate: day(3), labels: ['Mobile'] },
  { title: 'Build offline sync indicator', projectId: 'p4', assigneeId: 'tm4', status: 'Todo', priority: 'High', dueDate: day(7), labels: ['Mobile'] },
  { title: 'Define mobile analytics events', projectId: 'p4', assigneeId: 'tm6', status: 'Done', priority: 'Medium', dueDate: day(-1), labels: ['Analytics'] },
  { title: 'Run beta with field team', projectId: 'p4', assigneeId: 'tm2', status: 'Backlog', priority: 'Medium', dueDate: day(13), labels: ['QA'] },
  { title: 'Model retention cohorts', projectId: 'p5', assigneeId: 'tm6', status: 'In progress', priority: 'Medium', dueDate: day(9), labels: ['Data'] },
  { title: 'Define workload score', projectId: 'p5', assigneeId: 'tm2', status: 'Todo', priority: 'Medium', dueDate: day(17), labels: ['Analytics'] },
  { title: 'Draft insight summary template', projectId: 'p5', assigneeId: 'tm8', status: 'Backlog', priority: 'Low', dueDate: day(24), labels: ['Content'] },
  { title: 'Final accessibility review', projectId: 'p6', assigneeId: 'tm4', status: 'Done', priority: 'High', dueDate: day(-14), labels: ['A11y'] },
  { title: 'Publish support help center', projectId: 'p6', assigneeId: 'tm7', status: 'Done', priority: 'Medium', dueDate: day(-12), labels: ['Support'] },
  { title: 'Archive launch retrospective', projectId: 'p6', assigneeId: 'tm5', status: 'Done', priority: 'Low', dueDate: day(-10), labels: ['Docs'] },
  { title: 'Audit color contrast tokens', projectId: 'p7', assigneeId: 'tm5', status: 'In progress', priority: 'High', dueDate: day(2), labels: ['Tokens', 'A11y'] },
  { title: 'Build command menu primitive', projectId: 'p7', assigneeId: 'tm4', status: 'Review', priority: 'High', dueDate: day(4), labels: ['Frontend'] },
  { title: 'Document spacing scale', projectId: 'p7', assigneeId: 'tm3', status: 'Todo', priority: 'Medium', dueDate: day(8), labels: ['Docs'] },
  { title: 'Create empty state catalog', projectId: 'p7', assigneeId: 'tm5', status: 'Backlog', priority: 'Low', dueDate: day(13), labels: ['Design'] },
  { title: 'Migrate legacy form controls', projectId: 'p7', assigneeId: 'tm4', status: 'In progress', priority: 'Medium', dueDate: day(6), labels: ['Frontend'] },
  { title: 'Build editorial calendar', projectId: 'p8', assigneeId: 'tm8', status: 'In progress', priority: 'Medium', dueDate: day(12), labels: ['Content'] },
  { title: 'Define lifecycle email map', projectId: 'p8', assigneeId: 'tm3', status: 'Todo', priority: 'Low', dueDate: day(18), labels: ['Lifecycle'] },
  { title: 'Interview three customers', projectId: 'p8', assigneeId: 'tm7', status: 'Backlog', priority: 'Medium', dueDate: day(25), labels: ['Research'] },
  { title: 'Draft launch announcement', projectId: 'p8', assigneeId: 'tm8', status: 'Backlog', priority: 'Low', dueDate: day(30), labels: ['Writing'] },
  { title: 'Create team workload legend', projectId: 'p5', assigneeId: 'tm6', status: 'Review', priority: 'Low', dueDate: day(11), labels: ['Analytics'] },
  { title: 'QA mobile empty states', projectId: 'p4', assigneeId: 'tm5', status: 'Todo', priority: 'Medium', dueDate: day(9), labels: ['QA', 'Design'] },
]

export const tasks: Task[] = taskSeeds.map((seed, index) => {
  const id = `t${index + 1}`
  const project = projects.find((item) => item.id === seed.projectId)!
  return {
    id,
    title: seed.title,
    description:
      seed.description ??
      `${seed.title}. This demo task belongs to ${project.name} and includes a short working brief, a checklist, and a conversation trail so the task detail experience can be explored end to end.`,
    status: seed.status,
    priority: seed.priority,
    assigneeId: seed.assigneeId,
    projectId: seed.projectId,
    startDate: day(-Math.max(1, 10 - (index % 7))),
    dueDate: seed.dueDate,
    labels: seed.labels ?? ['General'],
    comments:
      index % 4 === 0
        ? [
            { id: `c-${id}-1`, authorId: 'tm1', body: 'Keep the scope tight here. The demo data should make the next decision obvious.', createdAt: iso(-2, 14) },
            { id: `c-${id}-2`, authorId: seed.assigneeId, body: 'Agreed. I have added the open questions to the checklist.', createdAt: iso(-1, 11) },
          ]
        : [],
    attachments: index % 5 === 0 ? [`${project.name.toLowerCase().replaceAll(' ', '-')}-brief.pdf`] : [],
    checklist: [
      { id: `ch-${id}-1`, label: 'Review the brief and acceptance notes', done: index % 3 !== 0 },
      { id: `ch-${id}-2`, label: 'Complete the working draft', done: index % 4 === 0 },
      { id: `ch-${id}-3`, label: 'Share for review', done: index % 6 === 0 },
    ],
    createdAt: iso(-(14 - (index % 10))),
  }
})

export const customers: Customer[] = [
  ['c1', 'Marin Vale', 'Northstar Labs', 'marin@northstar.demo', 'Active', ['Enterprise', 'Product'], ['p2', 'p5'], 'tm1', 48000],
  ['c2', 'Jon Bell', 'Fieldwork Co.', 'jon@fieldwork.demo', 'Active', ['Mid-market', 'Operations'], ['p3'], 'tm7', 24000],
  ['c3', 'Rhea Kapoor', 'Cloudline', 'rhea@cloudline.demo', 'Lead', ['Startup', 'SaaS'], ['p2'], 'tm7', 12000],
  ['c4', 'Emil Novak', 'Harbor & Pine', 'emil@harborpine.demo', 'At risk', ['Enterprise', 'Retail'], ['p1', 'p7'], 'tm1', 39000],
  ['c5', 'Sana Yusuf', 'Quanta Health', 'sana@quanta.demo', 'Active', ['Enterprise', 'Healthcare'], ['p4', 'p6'], 'tm7', 56000],
  ['c6', 'Owen Price', 'Motive Works', 'owen@motive.demo', 'Active', ['Mid-market', 'Manufacturing'], ['p3', 'p5'], 'tm6', 28000],
  ['c7', 'Iris Tan', 'Looma', 'iris@looma.demo', 'Lead', ['Startup', 'Design'], ['p7'], 'tm5', 9000],
  ['c8', 'Hugo Reyes', 'Meridian Bank', 'hugo@meridian.demo', 'Churned', ['Enterprise', 'Finance'], ['p5'], 'tm1', 0],
  ['c9', 'Nadia Omar', 'Cedar Studio', 'nadia@cedar.demo', 'Active', ['Small business', 'Creative'], ['p1', 'p8'], 'tm3', 15000],
  ['c10', 'Theo Grant', 'Relay Systems', 'theo@relay.demo', 'Active', ['Enterprise', 'Infrastructure'], ['p4'], 'tm2', 42000],
  ['c11', 'Lena Voss', 'Kindred Foods', 'lena@kindred.demo', 'At risk', ['Mid-market', 'Food'], ['p8'], 'tm7', 18000],
  ['c12', 'Amir Sadiq', 'Tandem Legal', 'amir@tandem.demo', 'Lead', ['Professional services', 'Legal'], ['p3'], 'tm7', 21000],
  ['c13', 'Clara Moss', 'Brightline', 'clara@brightline.demo', 'Active', ['Startup', 'Education'], ['p2', 'p7'], 'tm5', 11000],
  ['c14', 'Kenji Mori', 'Aperture AI', 'kenji@aperture.demo', 'Active', ['Enterprise', 'AI'], ['p4', 'p5'], 'tm2', 64000],
  ['c15', 'Priya Shah', 'Common Thread', 'priya@commonthread.demo', 'Lead', ['Small business', 'Retail'], ['p8'], 'tm3', 7000],
].map(([id, name, company, email, status, tags, projectIds, ownerId, value], index) => ({
  id: id as string,
  name: name as string,
  company: company as string,
  email: email as string,
  phone: `+92 21 555 01${String(index + 10).padStart(2, '0')}`,
  status: status as Customer['status'],
  tags: tags as string[],
  notes: `${company} is part of the NEXORA demo pipeline. The relationship is fictional and exists to make CRM states, notes and project links feel coherent.`,
  projectIds: projectIds as ID[],
  ownerId: ownerId as ID,
  createdAt: day(-(120 - index * 5)),
  lastContact: day(-(index % 12)),
  value: usdToPkr(value as number),
}))

export const files: FileRecord[] = [
  ['f1', 'Atlas brand principles.pdf', 'Atlas Rebrand', 'Document', 1840000, 'tm3'],
  ['f2', 'Signal flow v3.fig', 'Signal Onboarding', 'Design', 6200000, 'tm5'],
  ['f3', 'onboarding-events.csv', 'Signal Onboarding', 'Data', 84000, 'tm2'],
  ['f4', 'Orbital tokens.json', 'Design System', 'Design', 210000, 'tm4'],
  ['f5', 'Helio beta notes.md', 'Helio Mobile App', 'Document', 64000, 'tm2'],
  ['f6', 'Northstar CRM map.xlsx', 'Northstar CRM', 'Data', 380000, 'tm6'],
  ['f7', 'Nexora wordmark.svg', 'Brand', 'Brand', 52000, 'tm3'],
  ['f8', 'customer-interviews.zip', 'Research', 'Data', 12400000, 'tm1'],
  ['f9', 'launch-hero.png', 'Lumen Content', 'Media', 2400000, 'tm8'],
  ['f10', 'Kestrel retrospective.pdf', 'Kestrel Portal', 'Document', 920000, 'tm4'],
  ['f11', 'mobile-empty-states.fig', 'Helio Mobile App', 'Design', 4100000, 'tm5'],
  ['f12', 'workspace-usage.json', 'Operations', 'Data', 156000, 'tm6'],
].map(([id, name, folder, category, size, ownerId], index) => ({
  id: id as string,
  name: name as string,
  folder: folder as string,
  category: category as FileRecord['category'],
  size: size as number,
  ownerId: ownerId as string,
  updatedAt: iso(-(index + 1)),
  kind: (name as string).split('.').pop()?.toUpperCase() ?? 'FILE',
}))

export const notifications: Notification[] = [
  ['task', 'Task ready for review', 'Tariq moved “Build command menu primitive” to Review.', false, 't26', -1],
  ['project', 'Milestone approaching', 'Orbital Design System · Docs release is due in 20 days.', false, 'p7', -2],
  ['team', 'New teammate joined', 'Leo Chen accepted the workspace invitation.', true, 'team', -3],
  ['billing', 'Invoice available', 'Your Professional plan invoice for December is ready.', false, 'billing', -4],
  ['task', 'Comment on your task', 'Ayesha mentioned you in “Map first-run journey”.', true, 't6', -5],
  ['project', 'Project status changed', 'Helio Mobile App moved from Planning to Active.', true, 'p4', -6],
  ['system', 'Weekly digest ready', 'Seven project updates and 12 completed tasks.', false, 'dashboard', -7],
  ['customer', 'Customer health alert', 'Harbor & Pine has had no contact for 12 days.', false, 'c4', -8],
  ['task', 'Checklist completed', 'The beta checklist for Helio Mobile App is complete.', true, 't17', -9],
  ['team', 'Permission updated', 'Mira Solberg now has report access.', true, 'team', -10],
  ['project', 'New project created', 'Lumen Content Engine was added to the workspace.', true, 'p8', -11],
  ['billing', 'Plan renewal', 'Your subscription renews on 4 January 2027.', true, 'billing', -12],
  ['task', 'Task overdue', '“Write voice and tone guide” is past due.', false, 't4', -13],
  ['project', 'Files added', 'Three assets were added to Atlas Rebrand.', true, 'p1', -14],
  ['system', 'Security review complete', 'No new sessions were detected this week.', true, 'security', -15],
  ['customer', 'New lead assigned', 'Priya Shah from Common Thread is now in your queue.', false, 'c15', -16],
  ['team', 'Workload warning', 'Noor Haddad has 9 active tasks this week.', false, 'team', -17],
  ['task', 'Task assigned', 'You were assigned “Review customer segments”.', true, 't13', -18],
  ['project', 'Project due soon', 'Signal Onboarding is due in 12 days.', false, 'p2', -19],
  ['system', 'Demo data refreshed', 'The portfolio demo dataset was reset successfully.', true, 'settings', -20],
].map(([type, title, body, read, href, offset], index) => {
  const link = typeof href === 'string' ? href : ''
  return {
    id: `n${index + 1}`,
    type: type as Notification['type'],
    title: title as string,
    body: body as string,
    read: read as boolean,
    createdAt: iso(offset as number, 9 + (index % 8)),
    href: `/app/${link === 'team' ? 'team' : link === 'billing' ? 'settings/billing' : link === 'dashboard' ? 'dashboard' : link === 'settings' ? 'settings' : link === 'security' ? 'settings/security' : link.startsWith('p') ? `projects/${link}` : link.startsWith('t') ? `tasks/${link}` : `customers/${link}`}`,
  }
})

export const conversations: Conversation[] = [
  {
    id: 'cv1', subject: 'Atlas identity review', participantIds: ['tm3', 'tm5', 'tm1'], unread: 2,
    messages: [
      { id: 'msg1', senderId: 'tm3', body: 'I have uploaded the two identity routes for the review. The quieter route feels closer to Atlas, but the mark needs another pass at small sizes.', createdAt: iso(-1, 9) },
      { id: 'msg2', senderId: 'tm5', body: 'Agreed. I will test both at 24px and 16px before the 3pm call and add notes to the file.', createdAt: iso(-1, 10) },
      { id: 'msg3', senderId: 'tm1', body: 'Perfect. Keep the decision record in the project activity so the rationale is not lost in this thread.', createdAt: iso(0, 8) },
    ],
  },
  {
    id: 'cv2', subject: 'Onboarding usability round', participantIds: ['tm1', 'tm5', 'tm4'], unread: 0,
    messages: [
      { id: 'msg4', senderId: 'tm5', body: 'Five sessions are booked for Thursday. The prototype is in the Signal project files.', createdAt: iso(-2, 14) },
      { id: 'msg5', senderId: 'tm4', body: 'I pushed the invite screen fixes. The empty state now explains what happens next.', createdAt: iso(-2, 16) },
    ],
  },
  {
    id: 'cv3', subject: 'Northstar migration questions', participantIds: ['tm7', 'tm6'], unread: 1,
    messages: [
      { id: 'msg6', senderId: 'tm6', body: 'The CRM field export has 14 unmapped columns. I grouped them by confidence in the shared sheet.', createdAt: iso(-1, 13) },
      { id: 'msg7', senderId: 'tm7', body: 'Thank you. I will review the low-confidence group with the customer on Monday.', createdAt: iso(0, 7) },
    ],
  },
  {
    id: 'cv4', subject: 'Design system office hours', participantIds: ['tm4', 'tm5', 'tm3'], unread: 0,
    messages: [
      { id: 'msg8', senderId: 'tm4', body: 'Office hours are Thursday at 11. The topic is migrating legacy form controls without breaking density.', createdAt: iso(-3, 11) },
      { id: 'msg9', senderId: 'tm3', body: 'I added the spacing questions to the agenda doc.', createdAt: iso(-3, 12) },
    ],
  },
  {
    id: 'cv5', subject: 'Q1 planning draft', participantIds: ['tm1', 'tm2', 'tm3', 'tm6'], unread: 3,
    messages: [
      { id: 'msg10', senderId: 'tm2', body: 'The engineering capacity sheet is ready. Helio takes the largest share in January.', createdAt: iso(0, 9) },
      { id: 'msg11', senderId: 'tm6', body: 'I added the delivery trend and the two open questions on analytics scope.', createdAt: iso(0, 9) },
      { id: 'msg12', senderId: 'tm3', body: 'Could we protect one week for design system cleanup? It will pay back across all three product surfaces.', createdAt: iso(0, 10) },
    ],
  },
  {
    id: 'cv6', subject: 'Harbor & Pine check-in', participantIds: ['tm7', 'tm1'], unread: 0,
    messages: [
      { id: 'msg13', senderId: 'tm1', body: 'Can you take the check-in? They flagged the reporting delay, not the product itself.', createdAt: iso(-4, 10) },
      { id: 'msg14', senderId: 'tm7', body: 'Yes. I have sent a note and will share the outcome in the customer record.', createdAt: iso(-4, 15) },
    ],
  },
]

export const activities: ActivityLog[] = [
  ['a1', 'tm4', 'moved a task to Review', 'Build command menu primitive', 'task', -1],
  ['a2', 'tm3', 'updated the project brief', 'Atlas Rebrand', 'project', -2],
  ['a3', 'tm5', 'added 3 design files', 'Orbital Design System', 'project', -3],
  ['a4', 'tm7', 'logged a customer check-in', 'Harbor & Pine', 'customer', -4],
  ['a5', 'tm1', 'completed a milestone', 'Signal Onboarding · Flow prototype', 'project', -5],
  ['a6', 'tm2', 'changed a task priority to Urgent', 'Ship push notification service', 'task', -6],
  ['a7', 'tm6', 'published a report', 'November delivery performance', 'system', -7],
  ['a8', 'tm8', 'joined the workspace', 'Content team', 'member', -8],
  ['a9', 'tm5', 'commented on a task', 'Audit color contrast tokens', 'task', -9],
  ['a10', 'tm1', 'upgraded the demo plan', 'Professional · annual', 'system', -10],
  ['a11', 'tm7', 'created a customer note', 'Northstar Labs', 'customer', -11],
  ['a12', 'tm4', 'resolved two review comments', 'Migrate legacy form controls', 'task', -12],
].map(([id, actorId, action, target, type, offset]) => ({
  id: id as string,
  actorId: actorId as string,
  action: action as string,
  target: target as string,
  type: type as ActivityLog['type'],
  createdAt: iso(offset as number, 8 + (Number((id as string).slice(1)) % 9)),
}))

export const calendarEvents: CalendarEvent[] = [
  { id: 'e1', title: 'Atlas identity review', date: day(1), time: '15:00', type: 'meeting', projectId: 'p1', description: 'Review two identity routes and decide the next direction.' },
  { id: 'e2', title: 'Signal usability round', date: day(3), time: '10:00', type: 'task', projectId: 'p2', description: 'Five first-run sessions; observe setup and first project creation.' },
  { id: 'e3', title: 'Orbital docs release', date: day(7), type: 'milestone', projectId: 'p7', description: 'Publish token and component documentation.' },
  { id: 'e4', title: 'Q1 planning workshop', date: day(9), time: '09:30', type: 'event', description: 'Set the January–March priorities across product, design and engineering.' },
  { id: 'e5', title: 'Helio beta build', date: day(14), type: 'milestone', projectId: 'p4', description: 'Internal beta build for the field team.' },
  { id: 'e6', title: 'Design system office hours', date: day(16), time: '11:00', type: 'meeting', projectId: 'p7', description: 'Open questions on density and form migration.' },
  { id: 'e7', title: 'Northstar kickoff', date: day(20), time: '13:00', type: 'meeting', projectId: 'p3', description: 'Align the migration waves and customer communication plan.' },
  { id: 'e8', title: 'Monthly delivery report', date: day(22), type: 'task', description: 'Close the month and publish the delivery summary.' },
  { id: 'e9', title: 'Lumen editorial planning', date: day(26), time: '14:30', type: 'meeting', projectId: 'p8', description: 'Map the January content calendar.' },
  { id: 'e10', title: 'Workspace town hall', date: day(28), time: '16:00', type: 'event', description: 'Share progress, decisions and the next month.' },
  { id: 'e11', title: 'Atlas concept handoff', date: day(34), type: 'milestone', projectId: 'p1', description: 'Hand off the chosen identity direction.' },
  { id: 'e12', title: 'Customer council', date: day(40), time: '11:00', type: 'event', description: 'Bring three demo customers into a working session.' },
]

export const subscription: Subscription = {
  planId: 'professional',
  cycle: 'annual',
  status: 'active',
  renewsAt: day(22),
  seats: 8,
}

export const invoices: Invoice[] = Array.from({ length: 8 }, (_, index) => {
  const date = new Date(today)
  date.setMonth(date.getMonth() - index)
  return {
    id: `inv${index + 1}`,
    number: `NX-2026-${String(128 - index).padStart(4, '0')}`,
    date: date.toISOString().slice(0, 10),
    amount: usdToPkr(336),
    status: index === 0 ? 'Open' : 'Paid',
    planId: 'professional',
  }
})

export const workspaceSettings: WorkspaceSettings = {
  name: 'NEXORA Studio',
  description: 'The working home for product, design, engineering and customer success.',
  logo: 'NX',
  defaultProjectVisibility: 'Workspace',
  weekStartsOn: 'Monday',
}

export const reports: ReportDefinition[] = [
  { id: 'r1', title: 'Project performance', description: 'Progress, velocity and risk across every active project.', type: 'Project', updatedAt: iso(-1) },
  { id: 'r2', title: 'Task completion', description: 'Completion rate, cycle time and overdue work by team.', type: 'Tasks', updatedAt: iso(-2) },
  { id: 'r3', title: 'Team activity', description: 'Contribution, review load and collaboration patterns.', type: 'Team', updatedAt: iso(-3) },
  { id: 'r4', title: 'Productivity', description: 'Throughput and focus time trends for the last 90 days.', type: 'Analytics', updatedAt: iso(-4) },
  { id: 'r5', title: 'Workload distribution', description: 'Assigned work and capacity by member and project.', type: 'Team', updatedAt: iso(-5) },
]

export const adminUsers: AdminUser[] = [
  ['au1', 'Ayesha Rahman', 'demo@nexora.app', 'professional', 'Active', -420, 2],
  ['au2', 'Daniyal Khan', 'daniyal@nexora.demo', 'professional', 'Active', -380, 1],
  ['au3', 'Mira Solberg', 'mira@nexora.demo', 'enterprise', 'Active', -310, 1],
  ['au4', 'Tariq Mahmood', 'tariq@nexora.demo', 'starter', 'Active', -250, 1],
  ['au5', 'Noor Haddad', 'noor@nexora.demo', 'professional', 'Active', -220, 1],
  ['au6', 'Ellis Park', 'ellis@nexora.demo', 'starter', 'Invited', -180, 1],
  ['au7', 'Samira Okafor', 'samira@nexora.demo', 'professional', 'Active', -150, 1],
  ['au8', 'Leo Chen', 'leo@nexora.demo', 'starter', 'Suspended', -95, 1],
  ['au9', 'Marin Vale', 'marin@northstar.demo', 'enterprise', 'Active', -88, 3],
  ['au10', 'Rhea Kapoor', 'rhea@cloudline.demo', 'professional', 'Active', -60, 2],
  ['au11', 'Owen Price', 'owen@motive.demo', 'starter', 'Active', -32, 1],
  ['au12', 'Iris Tan', 'iris@looma.demo', 'professional', 'Invited', -8, 1],
].map(([id, name, email, plan, status, offset, workspaces]) => ({
  id: id as string,
  name: name as string,
  email: email as string,
  plan: plan as AdminUser['plan'],
  status: status as AdminUser['status'],
  joinedAt: day(offset as number),
  workspaces: workspaces as number,
}))

export const adminWorkspaces: AdminWorkspace[] = [
  ['aw1', 'NEXORA Studio', 'Ayesha Rahman', 'professional', 8, 'Active', -420],
  ['aw2', 'Northstar Labs', 'Marin Vale', 'enterprise', 42, 'Active', -210],
  ['aw3', 'Cloudline', 'Rhea Kapoor', 'professional', 16, 'Trial', -55],
  ['aw4', 'Motive Works', 'Owen Price', 'starter', 5, 'Active', -120],
  ['aw5', 'Looma Design', 'Iris Tan', 'professional', 11, 'Trial', -20],
  ['aw6', 'Meridian Bank', 'Hugo Reyes', 'enterprise', 68, 'Paused', -300],
].map(([id, name, owner, plan, members, status, offset]) => ({
  id: id as string,
  name: name as string,
  owner: owner as string,
  plan: plan as AdminWorkspace['plan'],
  members: members as number,
  status: status as AdminWorkspace['status'],
  createdAt: day(offset as number),
}))

export const transactions: Transaction[] = Array.from({ length: 10 }, (_, index) => {
  const names = ['Northstar Labs', 'NEXORA Studio', 'Cloudline', 'Motive Works', 'Looma Design', 'Harbor & Pine', 'Quanta Health', 'Relay Systems', 'Aperture AI', 'Brightline']
  const planIds: Transaction['plan'][] = ['enterprise', 'professional', 'professional', 'starter', 'professional', 'enterprise', 'enterprise', 'professional', 'enterprise', 'starter']
  return {
    id: `tx${index + 1}`,
    customer: names[index],
    amount: usdToPkr(planIds[index] === 'enterprise' ? 960 : planIds[index] === 'professional' ? 420 : 180),
    plan: planIds[index],
    status: index === 3 ? 'Refunded' : index === 7 ? 'Pending' : 'Succeeded',
    date: day(-(index * 2 + 1)),
  }
})

export const projectMilestones = milestones
export const activitySeed = activities
