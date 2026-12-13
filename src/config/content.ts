export type MarketingCard = {
  slug: string
  title: string
  summary: string
  kicker: string
  body: string[]
  bullets: string[]
  metric?: string
}

export const features: MarketingCard[] = [
  {
    slug: 'project-command',
    title: 'Project command',
    kicker: 'Projects',
    summary: 'A single, legible view of every project: progress, ownership, milestones and the decisions behind them.',
    body: [
      'NEXORA treats a project as a living record, not a folder of tasks. The overview keeps the description, owner, team, dates, milestones and activity in one place so anyone can understand the state of the work without asking for a status update.',
      'Switch between a visual grid for scanning and a compact list for comparison. Filter by status, priority or owner; sort by due date or momentum. Every change is reflected across the workspace immediately in this demo.',
    ],
    bullets: ['Grid and list views', 'Milestones and progress', 'Owner and member assignment', 'Activity history', 'Project-level files'],
    metric: '68%',
  },
  {
    slug: 'task-orchestration',
    title: 'Task orchestration',
    kicker: 'Tasks',
    summary: 'Move work from a vague idea to done with a task record that carries its own context.',
    body: [
      'A task is more than a title. It has a brief, an owner, a project, dates, labels, a checklist, attachments and a conversation trail. The detail view is designed to be the only tab you need open while doing the work.',
      'The Kanban board makes status changes visible. The list view makes ownership and due dates comparable. The calendar shows the commitment in time. All three read from the same local data model.',
    ],
    bullets: ['List, board and calendar views', 'Checklists and comments', 'Priority and labels', 'Assignment and due dates', 'Drag-and-drop status changes'],
    metric: '35',
  },
  {
    slug: 'customer-context',
    title: 'Customer context',
    kicker: 'CRM',
    summary: 'Keep the commercial relationship next to the work it depends on.',
    body: [
      'The customer directory is a working CRM, not a contact list. Each record holds status, tags, notes, recent interactions, estimated value and the projects that serve the relationship.',
      'Because tasks and projects share the same identifiers, you can move from a customer conversation to the delivery work without losing the thread. In this portfolio demo, all customer records are fictional.',
    ],
    bullets: ['Searchable directory', 'Status and tags', 'Notes and interaction history', 'Related projects', 'Owner and value tracking'],
    metric: '15',
  },
  {
    slug: 'analytics',
    title: 'Analytics that answer',
    kicker: 'Analytics',
    summary: 'Delivery, workload and completion signals that stay connected to the underlying records.',
    body: [
      'The analytics workspace uses the same seeded projects and tasks as every other module. Charts are not decoration: they summarize real completion states, project progress, workload distribution and monthly activity.',
      'Use the date range and team filters to narrow the view. Export a CSV of the filtered task data for a portable record of what you are seeing.',
    ],
    bullets: ['Completion trends', 'Workload distribution', 'Project progress', 'Team performance', 'CSV export'],
    metric: '12',
  },
  {
    slug: 'workspace-control',
    title: 'Workspace control',
    kicker: 'Administration',
    summary: 'One place for workspace identity, members, roles, preferences and subscription state.',
    body: [
      'The settings surface is deliberately ordinary in the best way: you can find profile, workspace, appearance, notifications, security, billing and preferences without hunting through a maze.',
      'Role and permission controls are simulated in this frontend demo. They demonstrate the interface and state changes, not production authorization. The admin area is separated from the member workspace for clarity.',
    ],
    bullets: ['Profile and workspace settings', 'Roles and permissions UI', 'Theme and density', 'Notification preferences', 'Billing and invoices'],
    metric: '8',
  },
  {
    slug: 'files',
    title: 'Files with a home',
    kicker: 'Files',
    summary: 'A local file workspace organized around the projects and people that use the assets.',
    body: [
      'Browse by folder or category, search by name, inspect metadata and simulate an upload from your device. Uploaded files are represented as local metadata in this demo; nothing is sent to cloud storage.',
      'Storage visualization makes the shape of the workspace obvious: designs, documents, data and media each have a place in the total.',
    ],
    bullets: ['Folder structure', 'Category filters', 'Local upload simulation', 'Rename and delete', 'Storage usage'],
    metric: '12',
  },
]

export const solutions: MarketingCard[] = [
  {
    slug: 'product-teams',
    title: 'Product teams',
    kicker: 'For product',
    summary: 'Turn discovery, delivery and the decisions between them into one shared record.',
    body: ['Product work is not a straight line. NEXORA gives product teams a calm home for the research, the roadmap, the design decisions and the small tasks that make a release real.', 'Use projects for outcomes, tasks for commitments, and the activity feed for the story of how the work changed.'],
    bullets: ['Research and delivery in one place', 'Milestones that show the path', 'A shared view for design and engineering', 'Weekly summaries for stakeholders'],
    metric: 'Active',
  },
  {
    slug: 'agencies',
    title: 'Agencies',
    kicker: 'For studios',
    summary: 'Keep client context, creative files and delivery pressure in the same workspace.',
    body: ['Agency work asks you to be deep in the craft and clear with the client at the same time. The project overview gives the client-facing story; the task board gives the internal one.', 'Customer records hold the relationship and the value. Files keep the working assets close. Reports make the month legible.'],
    bullets: ['Client and project records', 'File organization', 'Workload visibility', 'Exportable reports'],
    metric: '68%',
  },
  {
    slug: 'customer-success',
    title: 'Customer success',
    kicker: 'For success',
    summary: 'A relationship view that connects health signals to the work that improves them.',
    body: ['Success teams need to see the account, the people, the open commitments and the next conversation. NEXORA keeps them together without turning the CRM into a second full-time job.', 'Status, tags, notes and linked projects make the handoff from sales to delivery to support visible.'],
    bullets: ['Account health at a glance', 'Linked delivery projects', 'Interaction notes', 'Team assignment'],
    metric: '15',
  },
  {
    slug: 'operations',
    title: 'Operations',
    kicker: 'For operations',
    summary: 'Give recurring work a structure that survives the person who started it.',
    body: ['Operations is where the same questions return with different details. Templates, checklists, clear owners and an activity trail turn tribal knowledge into a working system.', 'The admin workspace adds a second lens: users, workspaces, subscriptions and the health of the platform itself.'],
    bullets: ['Repeatable project structure', 'Checklists and ownership', 'Role-based views', 'Admin oversight'],
    metric: '99.9%',
  },
]

export const testimonials = [
  { quote: 'We stopped using three tools to answer one question. NEXORA made the work and the customer feel like part of the same system.', name: 'Marin Vale', role: 'VP Product, Northstar Labs', avatar: 'MV' },
  { quote: 'The project overview is the first dashboard my designers actually read. It respects the work instead of decorating it.', name: 'Iris Tan', role: 'Studio Director, Looma', avatar: 'IT' },
  { quote: 'Our handoff from success to delivery is finally visible. That alone changed the Monday meeting.', name: 'Owen Price', role: 'COO, Motive Works', avatar: 'OP' },
  { quote: 'It feels like a tool built by people who have had to find the same file twice. Quiet, fast, and specific.', name: 'Rhea Kapoor', role: 'Founder, Cloudline', avatar: 'RK' },
]

export const posts = [
  {
    slug: 'the-cost-of-context-switching',
    title: 'The real cost of context switching',
    category: 'Practice',
    date: '12 Dec 2026',
    read: '6 min',
    author: 'Ayesha Rahman',
    summary: 'Every tool change asks for a small reconstruction of why you were there. The cost is rarely in the click; it is in the rebuild.',
    body: [
      'Most teams do not lose time because a task takes too long. They lose it because the task is interrupted by the need to remember where the task lived, who owned the last decision, and which version of the file was current.',
      'A connected workspace reduces that reconstruction. The project, the customer, the file and the conversation share an address. You do not have to become a human search index between every step.',
      'The practical test is simple: when someone asks “what is happening with this?”, can you answer from one screen without opening a second product? If not, the cost is already there, even if it never appears on a timesheet.',
    ],
  },
  {
    slug: 'dashboards-should-earn-their-pixels',
    title: 'Dashboards should earn their pixels',
    category: 'Design',
    date: '28 Nov 2026',
    read: '5 min',
    author: 'Mira Solberg',
    summary: 'A chart is a sentence. If you cannot say what decision it changes, it is decoration.',
    body: [
      'The default dashboard is a museum of available metrics: six cards, four charts, a table nobody scrolls. It demonstrates that data exists. It does not help anyone decide.',
      'A useful dashboard starts with a question. Are we going to hit the date? Who is carrying too much? Which project needs attention before Friday? Each answer gets the smallest visual that makes the answer obvious.',
      'That is why NEXORA mixes chart types instead of repeating one shape. A completion trend, a workload distribution and a project list are three different sentences. They should not all be a bar chart.',
    ],
  },
  {
    slug: 'a-crm-is-a-memory-system',
    title: 'A CRM is a memory system',
    category: 'Product',
    date: '14 Nov 2026',
    read: '7 min',
    author: 'Samira Okafor',
    summary: 'The value of a customer record is not the fields. It is the chance that the next person can continue the relationship.',
    body: [
      'Customer data becomes useful when it answers the next question: what did we promise, what changed, and what should happen now? A list of contact details does not do that.',
      'The strongest CRM surfaces are quiet: a status that reflects reality, a note that captures the actual conversation, a project link that shows what the relationship is waiting on.',
      'NEXORA treats the customer record as a continuation tool. Every field should help someone pick up the thread without starting over.',
    ],
  },
  {
    slug: 'designing-empty-states-with-respect',
    title: 'Designing empty states with respect',
    category: 'Design',
    date: '30 Oct 2026',
    read: '4 min',
    author: 'Noor Haddad',
    summary: 'An empty state is not a place for a mascot. It is the first honest explanation of what this thing does.',
    body: [
      'The empty state is often the first real product experience: a new workspace, a filter with no matches, an inbox before the team arrives. It should explain the situation and offer the next useful action.',
      'We design them as small editorial pages: a clear title, one sentence of context, and a control that actually works. No fake data, no decorative illustration that hides the absence.',
      'Respect also means distinguishing between “nothing yet” and “nothing matched”. The first invites creation. The second invites a change to the query. They should not look identical.',
    ],
  },
  {
    slug: 'local-first-demos-that-tell-the-truth',
    title: 'Local-first demos that tell the truth',
    category: 'Engineering',
    date: '17 Oct 2026',
    read: '8 min',
    author: 'Daniyal Khan',
    summary: 'A portfolio demo should be honest about what is simulated, and then make the simulation excellent.',
    body: [
      'Frontend demos often blur the line between a product and a picture of one. Buttons that do nothing are worse than missing buttons: they teach the reviewer not to trust the interface.',
      'NEXORA uses a typed local data layer, persisted state and explicit demo labels. Authentication compares known demo credentials and never stores a password. Billing changes local subscription state. Invitations create pending records.',
      'The honesty is part of the design. Once a reviewer knows what is real, they can evaluate the interaction quality instead of guessing.',
    ],
  },
  {
    slug: 'the-weekly-review-that-takes-20-minutes',
    title: 'The weekly review that takes 20 minutes',
    category: 'Practice',
    date: '2 Oct 2026',
    read: '5 min',
    author: 'Ellis Park',
    summary: 'A short, repeatable review beats a heroic monthly cleanup. Here is the structure we use.',
    body: [
      'Start with what changed, not what exists. The activity feed is a better prompt than the full task list: it shows the week as a story.',
      'Then ask three questions: what moved, what is stuck, and what needs a decision before next week? Put the answers where the work lives, not in a separate document that disappears.',
      'Finally, close the loop. Every decision gets an owner and a date. The review is successful when Monday is quieter because of it.',
    ],
  },
]

export const caseStudies = [
  {
    slug: 'northstar-labs',
    client: 'Northstar Labs',
    title: 'One operating view for a 42-person product org',
    summary: 'Northstar replaced a patchwork of project docs and CRM notes with a connected workspace for product, success and delivery.',
    metric: '32%',
    metricLabel: 'less status gathering',
    tags: ['Enterprise', 'Product ops'],
    body: [
      'Northstar Labs had a familiar problem: the work was healthy, but the story of the work was scattered. Product lived in one tool, customer context in another, and the weekly review in a document that was already stale when it was shared.',
      'The team started with a single principle: every project should answer who owns it, what changed, and what the customer is waiting for. They moved the project overview, task trail and customer links into one workspace.',
      'Six weeks later the change was less about software and more about meetings. Status gathering dropped by roughly a third. The Monday review moved from reconstruction to decisions.',
    ],
  },
  {
    slug: 'looma-design',
    client: 'Looma',
    title: 'A studio where the files and the decisions live together',
    summary: 'A design studio organized client relationships, project context and working assets around one shared index.',
    metric: '2.4×',
    metricLabel: 'faster handoff',
    tags: ['Studio', 'Design'],
    body: [
      'Looma is a small studio with a high surface area: many clients, many artifacts, and a constant need to explain the state of the work. Their previous system was excellent at storing files and poor at explaining them.',
      'The studio built a project index where each client, project and asset had a clear address. Design files sat next to the brief, the milestones and the conversation that produced them.',
      'Handoffs became shorter because the next person could read the decision, not just the output. The team measured a 2.4× improvement in the time from “can you take this over?” to “I know what to do”.',
    ],
  },
  {
    slug: 'motive-works',
    client: 'Motive Works',
    title: 'Making the customer handoff visible',
    summary: 'Motive connected customer success notes, delivery projects and team workload without adding a second system of record.',
    metric: '18%',
    metricLabel: 'faster onboarding',
    tags: ['Manufacturing', 'Customer success'],
    body: [
      'Motive Works sells a relationship-heavy product. The handoff from sales to success to delivery was full of goodwill and missing context. Everyone knew the customer; nobody had the same version of the promise.',
      'The team standardized the customer record: status, tags, a living note, linked projects and a named owner. The weekly workload view made capacity visible before a commitment was made.',
      'Onboarding time dropped 18%, but the more important change was trust. The customer heard the same story from every team because every team was reading the same record.',
    ],
  },
  {
    slug: 'cloudline',
    client: 'Cloudline',
    title: 'From a founder dashboard to a team system',
    summary: 'A startup turned a personal spreadsheet habit into a shared operating rhythm that survived its first ten hires.',
    metric: '6 hrs',
    metricLabel: 'saved weekly',
    tags: ['Startup', 'Operations'],
    body: [
      'Cloudline began with a founder who could hold the entire company in her head. That worked until it did not. The first attempt at a system was a beautiful dashboard that only she used.',
      'The rebuild started from the team’s actual week: what needs a decision, what needs a hand, and what can wait? Projects became outcomes, tasks became commitments, and the dashboard answered those three questions.',
      'The team now saves around six hours a week in status overhead. More importantly, the system belongs to the team, not to the founder’s memory.',
    ],
  },
]

export const faqs = [
  { q: 'Is NEXORA a real commercial product?', a: 'No. NEXORA is a fictional SaaS identity created for a professional frontend portfolio project. The data, customers, testimonials and metrics are illustrative demo content.' },
  { q: 'What is actually functional in this demo?', a: 'Navigation, project and task CRUD, Kanban status moves, calendar events, customer records, local file metadata, notifications, inbox replies, search, settings persistence, theme switching, billing state and the admin interfaces all run on local frontend state.' },
  { q: 'Is my data sent anywhere?', a: 'No. This build uses LocalStorage for persistence and does not require a backend, external API, database or payment gateway. Resetting demo data restores the seeded workspace.' },
  { q: 'How does authentication work?', a: 'Authentication is simulated for the demo. The documented demo account is compared in the browser; no password is stored in LocalStorage and no production security is claimed.' },
  { q: 'Can I try the admin dashboard?', a: 'Yes. The demo account has Owner-level navigation, and the admin area is available at /admin. Admin access is a simulated role experience, not secure authorization.' },
  { q: 'Which stack was used?', a: 'React, TypeScript, React Router DOM, custom CSS, Framer Motion, Lucide React, Recharts, React Hook Form, Zod and Zustand, built with Vite.' },
  { q: 'Why are some visuals local SVGs?', a: 'The project is designed to work without external image-generation access. The requested OpenRouter image model is documented in the reusable image service configuration; local temporary visuals are clearly identified.' },
  { q: 'Can I switch back to light mode?', a: 'Yes. Use the theme control in the top navigation or the Appearance settings. Light, dark and system preferences are all persisted locally.' },
]

export const helpCategories = [
  { title: 'Getting started', text: 'Create a workspace, complete onboarding and invite your first teammate.', items: ['Your first project', 'Understanding the dashboard', 'Inviting the team'] },
  { title: 'Projects & tasks', text: 'Organize outcomes, move work across the board and keep the context together.', items: ['Creating a project', 'Using the Kanban board', 'Checklists and comments'] },
  { title: 'Customers & files', text: 'Keep relationships and working assets close to the delivery work.', items: ['Adding a customer', 'Linking projects', 'Local file uploads'] },
  { title: 'Analytics & reports', text: 'Read the charts, change the date range and export a portable record.', items: ['Understanding metrics', 'CSV export', 'Report types'] },
  { title: 'Workspace settings', text: 'Control your profile, appearance, notifications, security and billing demo.', items: ['Theme and density', 'Notification preferences', 'Billing simulation'] },
  { title: 'Demo & data', text: 'Everything you need to know about the simulated environment.', items: ['Demo credentials', 'Reset demo data', 'What is persisted'] },
]

export const featureBySlug = (slug: string) => features.find((item) => item.slug === slug)
export const solutionBySlug = (slug: string) => solutions.find((item) => item.slug === slug)
export const postBySlug = (slug: string) => posts.find((item) => item.slug === slug)
export const caseStudyBySlug = (slug: string) => caseStudies.find((item) => item.slug === slug)
