export type ModuleLayout =
  | 'command' | 'board' | 'ledger' | 'evidence' | 'console' | 'archive'
  | 'studio' | 'desk' | 'relationship' | 'operations'

export type ModulePageConfig = {
  layout: ModuleLayout
  accent: string
  intro: string
  stats: { value: string; label: string }[]
  sections: { title: string; body: string; points?: string[] }[]
  flow: { title: string; text: string }[]
  quote: { text: string; attribution: string }
  related: string[]
}

export const featurePageConfig: Record<string, ModulePageConfig> = {
  'project-command': {
    layout: 'command',
    accent: '#4f5b50',
    intro: 'A project is not a folder for tasks. It is a working argument: this outcome matters, these people own it, this is what changed, and this is the next decision. The project record is designed to survive being handed to someone else.',
    stats: [{ value: '08', label: 'seeded projects' }, { value: '35', label: 'linked tasks' }, { value: '08', label: 'teammates' }, { value: '04', label: 'project states' }],
    sections: [
      { title: 'The overview is the argument', body: 'Progress, owner, dates, members, milestones and activity share one page. You can read the state of the project without opening a task, and open the task without losing the project.', points: ['Grid and list views', 'Milestones and progress', 'Owner and member assignment'] },
      { title: 'From scan to decision', body: 'The grid is for breadth, the list is for comparison, and the detail is for depth. Filters and sorting are not decoration; they are how a workspace of eight projects becomes a readable queue.', points: ['Status and priority filters', 'Owner-aware rows', 'Settings that update every view'] },
      { title: 'A project that can be handed over', body: 'The record keeps the brief, the file references, the conversation and the decision trail. A teammate joining late should be able to answer “where are we?” without asking a person.', points: ['Activity history', 'Project files', 'Linked customer context'] },
    ],
    flow: [{ title: 'Open the index', text: 'Scan all projects for status, owner and momentum.' }, { title: 'Read the record', text: 'Move into the brief, tasks, team and milestones.' }, { title: 'Leave a decision', text: 'Update the state so the next person starts closer.' }],
    quote: { text: 'The project page should be the last place you need to reconstruct the story.', attribution: 'NEXORA product principle' },
    related: ['task-orchestration', 'analytics'],
  },
  'task-orchestration': {
    layout: 'board',
    accent: '#a17c4a',
    intro: 'A task carries a commitment: a brief, an owner, a date, a conversation and a definition of done. NEXORA gives that commitment three readable views without creating three versions of the truth.',
    stats: [{ value: '35', label: 'working tasks' }, { value: '05', label: 'board columns' }, { value: '03', label: 'views' }, { value: '01', label: 'shared record' }],
    sections: [
      { title: 'A task is a commitment', body: 'The detail view holds the brief, labels, dates, checklist, attachments and comments. It is designed to be the only tab you need open while doing the work.', points: ['Checklists and comments', 'Priority and labels', 'Assignment and due dates'] },
      { title: 'Three views, one truth', body: 'The list shows load, the board shows flow, and the calendar shows time. Moving a card changes the same record that the list and dashboard read.', points: ['List for comparison', 'Board for flow', 'Calendar for commitment'] },
      { title: 'The board is not the system', body: 'A Kanban column is a state, not a home. The card remains connected to its project, its owner and the conversation that explains why it moved.', points: ['Drag between columns', 'Project-aware cards', 'Assignee workload updates'] },
    ],
    flow: [{ title: 'Capture', text: 'Write the brief, owner and date before the task gets expensive.' }, { title: 'Move', text: 'Use the board to make the state change visible.' }, { title: 'Close the loop', text: 'Complete the checklist and leave the next note.' }],
    quote: { text: 'The best task tool is the one you stop noticing while the work moves.', attribution: 'NEXORA product principle' },
    related: ['project-command', 'files'],
  },
  'customer-context': {
    layout: 'ledger',
    accent: '#8a6532',
    intro: 'A customer record is a memory system. Its value is not the number of fields; it is whether the next person can continue the relationship without starting over.',
    stats: [{ value: '15', label: 'customer records' }, { value: '04', label: 'lifecycle states' }, { value: '08', label: 'owners and teammates' }, { value: '12', label: 'recent interactions' }],
    sections: [
      { title: 'The relationship, not the contact list', body: 'Each record holds status, tags, notes, estimated value, owner and the projects that serve the relationship. The CRM is connected to delivery, not parked beside it.', points: ['Searchable directory', 'Status and tags', 'Notes and interaction history'] },
      { title: 'A health signal you can explain', body: '“At risk” is not a color. It is a state you can trace to a missed check-in, an unresolved promise or a project that needs attention. The detail view shows the evidence.', points: ['Owner accountability', 'Linked project context', 'Value and lifecycle status'] },
      { title: 'Handoffs without amnesia', body: 'A note is written for the next person. A project link answers “what are we waiting on?”. The record becomes the continuation tool, not a private notebook.', points: ['Notes that persist', 'Related projects', 'Recent interactions'] },
    ],
    flow: [{ title: 'Find the account', text: 'Search by company, contact, tag or owner.' }, { title: 'Read the state', text: 'Check health, notes and the work in flight.' }, { title: 'Continue the thread', text: 'Add the next note and leave the owner clear.' }],
    quote: { text: 'A CRM should help you remember what the relationship is waiting for.', attribution: 'NEXORA product principle' },
    related: ['project-command', 'analytics'],
  },
  analytics: {
    layout: 'evidence',
    accent: '#536b80',
    intro: 'Analytics earns its place when it changes a decision. The NEXORA evidence workspace summarizes the same projects, tasks, people and activity you just worked in, then gets out of the way.',
    stats: [{ value: '05', label: 'chart types' }, { value: '12', label: 'activity records' }, { value: '100%', label: 'local demo data' }, { value: '03', label: 'working filters' }],
    sections: [
      { title: 'Charts that match the records', body: 'Completion rate, task mix, project momentum and workload come from the seeded records. No number is invented for a screenshot.', points: ['Line and area trends', 'Bar and donut distributions', 'Team workload'] },
      { title: 'Filter first, interpret second', body: 'The date range and team filter narrow the view before you read it. A chart without a question is just a shape; the range control is part of the argument.', points: ['Date range', 'Team filter', 'CSV export of the filtered view'] },
      { title: 'A report you can hand over', body: 'Reports reuse the same data as the dashboard and export as CSV in the browser. The artifact is portable, and the numbers remain traceable to the workspace.', points: ['Project performance', 'Task completion', 'Workload distribution'] },
    ],
    flow: [{ title: 'Ask', text: 'Start with the decision, not the chart type.' }, { title: 'Filter', text: 'Narrow to the team and period that matter.' }, { title: 'Export', text: 'Share the evidence without losing the source.' }],
    quote: { text: 'If you cannot say what decision a chart changes, it is decoration.', attribution: 'NEXORA design principle' },
    related: ['project-command', 'customer-context'],
  },
  'workspace-control': {
    layout: 'console',
    accent: '#5e7063',
    intro: 'A workspace is a small institution. Someone must be able to change its identity, manage people, explain permissions and see the subscription without hunting through a maze.',
    stats: [{ value: '09', label: 'settings areas' }, { value: '05', label: 'demo roles' }, { value: '08', label: 'team members' }, { value: '08', label: 'plan seats' }],
    sections: [
      { title: 'One obvious place to change things', body: 'Profile, account, workspace, team roles, notifications, appearance, security, billing and preferences are grouped by the question a person is asking, not by database table.', points: ['Workspace identity', 'Member roles', 'Theme and density'] },
      { title: 'Permissions as an interface', body: 'The role matrix explains the intended access model. It is clearly a frontend simulation, not a production authorization claim. The honesty is part of the design.', points: ['Owner to viewer', 'Access areas', 'Invitation states'] },
      { title: 'Billing without a payment gateway', body: 'The plan, seats, cycle, usage, invoices and cancellation path are all visible and interactive. Changing a plan updates local state across the demo, with no card details collected.', points: ['Plan comparison', 'Invoice history', 'Cancel and reactivate'] },
    ],
    flow: [{ title: 'Find the question', text: 'Use the settings index instead of guessing a route.' }, { title: 'Change locally', text: 'Every control writes to this browser.' }, { title: 'See it everywhere', text: 'The shell, billing view and admin read the new state.' }],
    quote: { text: 'Administration should feel like clarity, not like a back office.', attribution: 'NEXORA product principle' },
    related: ['project-command', 'analytics'],
  },
  files: {
    layout: 'archive',
    accent: '#92423d',
    intro: 'Files are where the work becomes an artifact. The NEXORA file workspace organizes assets around folders, categories and the people who use them, with an honest local-only storage model.',
    stats: [{ value: '12', label: 'demo assets' }, { value: '05', label: 'categories' }, { value: '25MB', label: 'demo allowance' }, { value: '04', label: 'working folders' }],
    sections: [
      { title: 'A folder structure with a point of view', body: 'Browse by folder, filter by category, search by name and inspect metadata. The structure follows the work: project assets, brand material, research, data and media.', points: ['Folders and categories', 'Search and sort', 'File metadata'] },
      { title: 'Upload as an honest simulation', body: 'Choose a local file and NEXORA records its name, size and type in local state. Nothing is sent to cloud storage, and the interface says so.', points: ['Local file metadata', 'Rename and delete', 'Download simulation'] },
      { title: 'Storage you can read', body: 'The storage bar shows how the workspace is distributed across design, documents, data, brand and media. It is a small map of the workspace, not a mystery quota.', points: ['Usage by category', 'Total size', 'Folder counts'] },
    ],
    flow: [{ title: 'Find', text: 'Search or narrow by folder and category.' }, { title: 'Inspect', text: 'Open the metadata and owner.' }, { title: 'Keep it honest', text: 'Treat the local simulation as the boundary it is.' }],
    quote: { text: 'A file manager is a memory aid for the things you cannot hold in your head.', attribution: 'NEXORA product principle' },
    related: ['project-command', 'task-orchestration'],
  },
}

export const solutionPageConfig: Record<string, ModulePageConfig> = {
  'product-teams': {
    layout: 'studio',
    accent: '#4f5b50',
    intro: 'Product work is not a straight line. A team needs a place where discovery, delivery and the decisions between them remain one readable story instead of a chain of lost links.',
    stats: [{ value: '08', label: 'collaborators' }, { value: '04', label: 'core rituals' }, { value: '35', label: 'working tasks' }, { value: '01', label: 'shared roadmap' }],
    sections: [
      { title: 'Research, roadmap and release in one thread', body: 'A project holds the outcome and the evidence. Tasks hold the commitments. The activity feed remembers how the story changed.', points: ['Discovery to delivery', 'Milestones that show the path', 'Shared design and engineering view'] },
      { title: 'A review that starts with decisions', body: 'The dashboard surfaces momentum, workload and deadlines before the meeting. The weekly review can spend its time on trade-offs instead of reconstruction.', points: ['Weekly summaries', 'Workload visibility', 'Project progress'] },
      { title: 'Built to hand off', body: 'A product record should survive a change of owner. Notes, files and the decision trail stay attached to the work.', points: ['Owner-aware projects', 'Files beside the brief', 'A written activity history'] },
    ],
    flow: [{ title: 'Shape', text: 'Turn a fuzzy problem into a project with a brief.' }, { title: 'Ship', text: 'Move commitments across the board.' }, { title: 'Learn', text: 'Read the evidence and update the next brief.' }],
    quote: { text: 'The interface should make the next decision feel closer, not make the software feel clever.', attribution: 'Ayesha Rahman · demo product voice' },
    related: ['agencies', 'customer-success'],
  },
  agencies: {
    layout: 'desk',
    accent: '#a17c4a',
    intro: 'Agency work asks you to be deep in the craft and clear with the client at the same time. The workspace has to hold the relationship, the delivery and the margin without becoming a second job.',
    stats: [{ value: '15', label: 'client records' }, { value: '08', label: 'live projects' }, { value: '12', label: 'working assets' }, { value: '01', label: 'source of truth' }],
    sections: [
      { title: 'The client and the work share an address', body: 'Customer context links to the projects that serve the relationship. A check-in can start from the account and land in the delivery record.', points: ['Client directory', 'Linked projects', 'Notes and owners'] },
      { title: 'Creative files stay close to the brief', body: 'Design files, brand assets and research live in the same workspace as the project. The file manager is a working index, not an afterthought.', points: ['Folders by client', 'Category filters', 'Local upload metadata'] },
      { title: 'Make the month legible', body: 'Reports, workload and project progress turn a messy month into a story you can share with the team or the client.', points: ['Exportable reports', 'Workload view', 'Project momentum'] },
    ],
    flow: [{ title: 'Win', text: 'Capture the client and the promise.' }, { title: 'Deliver', text: 'Keep files, tasks and decisions together.' }, { title: 'Report', text: 'Turn the record into a shareable month.' }],
    quote: { text: 'The client remembers how the handoff felt, not how many tools you used.', attribution: 'Iris Tan · demo studio director' },
    related: ['product-teams', 'operations'],
  },
  'customer-success': {
    layout: 'relationship',
    accent: '#536b80',
    intro: 'Success teams live in the gap between a promise and an outcome. NEXORA keeps the account, the people, the open commitments and the next conversation in one place.',
    stats: [{ value: '15', label: 'accounts in view' }, { value: '04', label: 'health states' }, { value: '08', label: 'owners' }, { value: '12', label: 'recent interactions' }],
    sections: [
      { title: 'Health is a story, not a score', body: 'Status, tags, notes and linked projects explain why an account is where it is. A check-in can be traced to the work that needs attention.', points: ['Account health states', 'Owner and value', 'Linked delivery projects'] },
      { title: 'The handoff is the product', body: 'Sales to success to delivery only works when everyone reads the same promise. The customer record is the continuation tool.', points: ['Notes that survive', 'Project context', 'Interaction history'] },
      { title: 'Capacity before commitment', body: 'The team workload view makes capacity visible before a new promise is made. That is a success feature, not an operations extra.', points: ['Workload by member', 'Task assignments', 'Trial and plan state'] },
    ],
    flow: [{ title: 'Listen', text: 'Capture the conversation and the open promise.' }, { title: 'Connect', text: 'Link the account to the work that resolves it.' }, { title: 'Follow up', text: 'Leave the next action and a clear owner.' }],
    quote: { text: 'Good success work removes the next surprise, not just the last ticket.', attribution: 'Samira Okafor · demo success lead' },
    related: ['product-teams', 'operations'],
  },
  operations: {
    layout: 'operations',
    accent: '#5e7063',
    intro: 'Operations is where the same questions return with different details. The work needs structure that survives the person who started it, plus a second lens for the health of the platform itself.',
    stats: [{ value: '08', label: 'projects in view' }, { value: '05', label: 'repeatable workflows' }, { value: '08', label: 'team members' }, { value: '01', label: 'admin view' }],
    sections: [
      { title: 'Make the repeatable visible', body: 'Templates, checklists, owners and activity trails turn tribal knowledge into a working system that can be handed over.', points: ['Repeatable projects', 'Checklist discipline', 'Activity history'] },
      { title: 'Two lenses, one platform', body: 'The member workspace manages the work. The admin workspace manages users, workspaces, subscriptions, transactions and content with a deliberately different visual language.', points: ['Admin overview', 'CRUD tables', 'CSV exports'] },
      { title: 'Keep the boundary honest', body: 'Admin routes demonstrate role-based navigation in a frontend demo. They are not production authorization. The interface says so, and the architecture keeps the two contexts separate.', points: ['Separate navigation', 'Simulated permissions', 'Local-only data'] },
    ],
    flow: [{ title: 'Define', text: 'Write the repeatable shape and the owner.' }, { title: 'Run', text: 'Use the checklist and keep the trail.' }, { title: 'Inspect', text: 'Read the admin view for platform health.' }],
    quote: { text: 'A system is mature when it still works after the person who built it moves on.', attribution: 'Daniyal Khan · demo engineering lead' },
    related: ['agencies', 'customer-success'],
  },
}
