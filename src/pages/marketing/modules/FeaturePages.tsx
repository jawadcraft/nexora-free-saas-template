import { useState } from 'react'
import {
  ArrowRight, ArrowUpRight, Bell, Check, CheckCircle2, CircleDot,
  CreditCard, FileText, Flag, FolderOpen, Minus, Palette, Search, ShieldCheck,
  Users, UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Avatar } from '../../../components/ui/Avatar'
import { ModuleVisual } from '../../../components/marketing/ModuleVisuals'
import {
  ChapterHead, CheckList, ModuleEnd, ModuleHero, ModulePage,
  PageFaq, QuoteBlock,
} from './ModuleKit'
import { featureRelated } from '../../../utils/moduleLinks'

/* ------------------------------------------------------------------ */
/* Project command                                                     */
/* ------------------------------------------------------------------ */

const projects = [
  { name: 'Atlas Rebrand', owner: 'Ayesha Rahman', progress: 68, state: 'On track', tasks: '12 / 21', due: '18 Jan' },
  { name: 'Signal Onboarding', owner: 'Noor Haddad', progress: 54, state: 'At risk', tasks: '09 / 17', due: '24 Jan' },
  { name: 'Orbital Design System', owner: 'Daniyal Khan', progress: 63, state: 'On track', tasks: '14 / 22', due: '02 Feb' },
  { name: 'Harbor Website', owner: 'Mira Solberg', progress: 41, state: 'Planning', tasks: '06 / 15', due: '11 Feb' },
]

const projectMoments = [
  { time: 'Day 01', title: 'The brief lands', text: 'The outcome, the owner and the first milestone are written before the task list gets long.', tags: ['Brief', 'Owner', 'Due date'] },
  { time: 'Day 12', title: 'The work moves', text: 'Tasks change state, files arrive and the activity trail writes the story as it happens.', tags: ['Tasks', 'Files', 'Activity'] },
  { time: 'Day 40', title: 'The handover', text: 'A new owner reads the record and continues the argument without booking a meeting.', tags: ['Decisions', 'Context', 'Next step'] },
]

function ProjectLens() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  return (
    <div className="pc-lens">
      <div className="pc-lens-copy">
        <ChapterHead
          no="02"
          label="Two readings"
          title={<>Breadth when you scan.<br />Depth when you decide.</>}
          lede="The grid is for the shape of the portfolio. The list is for comparison. Neither is a separate source of truth; they are two distances from the same record."
        />
        <div className="md-seg" role="group" aria-label="Choose a project view">
          <button type="button" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>Grid</button>
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>List</button>
        </div>
        <CheckList
          items={['Status, priority and owner filters', 'Sort by due date or momentum', 'A project opens without losing the index']}
        />
      </div>
      <div className="pc-stage" aria-live="polite">
        <div className="pc-stage-head"><span>All projects · 08</span><span>{view === 'grid' ? 'Sorted by momentum' : 'Sorted by due date'}</span></div>
        {view === 'grid' ? (
          <div className="pc-grid">
            {projects.map((project) => (
              <article className="pc-card" key={project.name}>
                <div className="pc-card-top"><span className={`md-chip ${project.state === 'On track' ? 'success' : project.state === 'At risk' ? 'warning' : ''}`}>{project.state}</span><span className="pc-card-due">{project.due}</span></div>
                <h3>{project.name}</h3>
                <div className="pc-card-bar"><span style={{ width: `${project.progress}%` }} /></div>
                <div className="pc-card-meta"><span>{project.progress}% · {project.tasks} tasks</span><Avatar name={project.owner} size="sm" /></div>
              </article>
            ))}
          </div>
        ) : (
          <div className="pc-list">
            <div className="pc-list-head"><span>Project</span><span>Owner</span><span>Progress</span><span>Due</span></div>
            {projects.map((project) => (
              <div className="pc-list-row" key={project.name}>
                <span className="pc-list-name"><i className={`dot ${project.state === 'At risk' ? 'dot-warning' : 'dot-online'}`} />{project.name}</span>
                <span>{project.owner}</span>
                <span className="pc-list-progress"><span style={{ width: `${project.progress}%` }} /><em>{project.progress}%</em></span>
                <span>{project.due}</span>
              </div>
            ))}
          </div>
        )}
        <div className="pc-stage-foot"><span>Switch views without losing your place.</span><span>Local demo data</span></div>
      </div>
    </div>
  )
}

export function ProjectCommandPage() {
  return (
    <ModulePage accent="#4d5a4e" className="md-page-command">
      <ModuleHero
        kind="feature" code="F-01" name="Project command"
        title={<>Every project,<br /><span>in command.</span></>}
        lede="A project is not a folder for tasks. It is a working argument: this outcome matters, these people own it, this is what changed, and this is the next decision."
        note="One record holds the brief, the owner, the milestones and the trail that explains how the work got here."
        tags={['Grid and list views', 'Milestones and progress', 'Owner and members', 'Activity history']}
        meta={['Free template', 'Local demo state', 'Responsive by default']}
        visual={<ModuleVisual layout="command" />}
        caption="Projects / Atlas Rebrand"
        stats={[
          { value: '08', label: 'seeded projects' },
          { value: '35', label: 'linked tasks' },
          { value: '08', label: 'teammates' },
          { value: '04', label: 'project states' },
        ]}
        primaryLabel="Open the project surface"
      />

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="01" label="The anatomy"
            title={<>A project page that answers<br />before you ask.</>}
            lede="Most status meetings exist because the record cannot explain itself. This one is arranged around the four questions a teammate actually asks."
          />
          <div className="pc-anatomy">
            <div className="pc-record">
              <div className="pc-record-head">
                <div><span className="md-kicker">Project / Atlas Rebrand</span><h3>Atlas Rebrand</h3></div>
                <span className="md-chip success">Active</span>
              </div>
              <div className="pc-record-brief">
                <span className="pc-marker">01</span>
                <div><span className="md-kicker">The outcome</span><p>A new identity for a 40-year-old logistics company, without losing the recognition that took 40 years to build.</p></div>
              </div>
              <div className="pc-record-grid">
                <div><span className="pc-marker">02</span><span className="md-kicker">Owner</span><div className="pc-owner"><Avatar name="Ayesha Rahman" size="sm" /><span><strong>Ayesha Rahman</strong><small>Head of Product</small></span></div></div>
                <div><span className="pc-marker">03</span><span className="md-kicker">The path</span><div className="pc-milestones"><span>Research <Check size={10} /></span><span>Identity concepts <i /></span><span>Docs release</span></div></div>
                <div><span className="pc-marker">04</span><span className="md-kicker">The trail</span><div className="pc-trail"><span><i className="dot dot-online" />Brief approved · 4d</span><span><i className="dot dot-online" />Files linked · 2d</span><span><i className="dot" />Review scheduled · today</span></div></div>
              </div>
              <div className="pc-record-foot"><span>68% complete</span><div className="progress"><span style={{ width: '68%' }} /></div><span>18 Jan</span></div>
            </div>
            <ol className="pc-notes">
              {[
                ['01', 'The outcome', 'Why this project exists, in language a new teammate can use.'],
                ['02', 'The owner', 'One name accountable for the next decision, not a committee.'],
                ['03', 'The path', 'Milestones show the sequence; progress is derived, not guessed.'],
                ['04', 'The trail', 'Decisions and changes keep their date, author and reason.'],
              ].map(([no, title, text]) => (
                <li key={no}><span>{no}</span><div><h3>{title}</h3><p>{text}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ProjectLens />
        </div>
      </section>

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="03" label="The handover test"
            title={<>If the owner changed<br />tomorrow, would the work survive?</>}
            lede="A project record is only as good as the handover it enables. The demo is arranged as three moments in the life of one project."
          />
          <div className="pc-handover">
            <div className="pc-handover-lead">
              <span className="md-kicker">One project, three readers</span>
              <h3>The brief is the first handover.</h3>
              <p>Long before anyone leaves, the record is already being read by someone who was not in the room. The page has to assume that.</p>
              <Link to="/login" className="md-quiet-link">Walk through it in the demo <ArrowUpRight size={13} /></Link>
            </div>
            <ol className="pc-moments">
              {projectMoments.map((moment, index) => (
                <li key={moment.time}>
                  <span className="pc-moment-time">{moment.time}</span>
                  <span className="pc-moment-dot" style={{ opacity: 1 - index * 0.18 }} />
                  <h3>{moment.title}</h3>
                  <p>{moment.text}</p>
                  <div className="pc-moment-tags">{moment.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <div className="pc-outcomes">
            <div className="pc-outcome-head">
              <span className="md-chapter-label">The test we design against</span>
              <h2>Three questions that should not need a meeting.</h2>
            </div>
            {[
              ['What is this project waiting on?', 'The overview shows the open decision, not just a percentage.'],
              ['Who decided that?', 'The activity trail keeps the author, the date and the reason.'],
              ['What happens when the owner changes?', 'The brief, the files and the conversation stay exactly where they were.'],
            ].map(([question, answer], index) => (
              <div className="pc-outcome" key={question}>
                <span>0{index + 1}</span>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteBlock
        text="The project page should be the last place you need to reconstruct the story."
        attribution="NEXORA product principle"
        detail="Project command · design note"
      />

      <PageFaq
        items={[
          { q: 'Can I see projects as a list instead of a grid?', a: 'Yes. The demo includes both readings of the same projects, with filters for status, priority and owner. Switching views never changes the underlying record.' },
          { q: 'Does a project show the tasks that belong to it?', a: 'Every project links to its working tasks, files and customer context. The project overview is the map; the task board is where the work moves.' },
          { q: 'What happens to the record when a teammate leaves?', a: 'Nothing is deleted with a person. Ownership can change, but the brief, milestones and activity trail remain attached to the project.' },
          { q: 'Is any of this connected to a backend?', a: 'No. NEXORA is an honest frontend demo. Projects are seeded local records and every change persists in this browser only.' },
        ]}
      />

      <ModuleEnd
        kind="feature"
        related={featureRelated(['task-orchestration', 'analytics'])}
        backTo="/features" backLabel="Features"
        ctaTitle="Put the next project in command."
        ctaText="Open the demo and read a project the way a teammate would: brief first, decisions second, status last."
      />
    </ModulePage>
  )
}

/* ------------------------------------------------------------------ */
/* Task orchestration                                                  */
/* ------------------------------------------------------------------ */

const taskRows = [
  { title: 'Build invite screen', project: 'Atlas Rebrand', priority: 'High', owner: 'Noor Haddad', due: 'Today', done: false },
  { title: 'Synthesize research notes', project: 'Signal Onboarding', priority: 'Medium', owner: 'Mira Solberg', due: 'Tomorrow', done: true },
  { title: 'Audit contrast tokens', project: 'Orbital Design System', priority: 'Low', owner: 'Daniyal Khan', due: 'Fri', done: false },
  { title: 'Draft release note', project: 'Atlas Rebrand', priority: 'Medium', owner: 'Ayesha Rahman', due: 'Fri', done: false },
]

const boardColumns = [
  { title: 'To do', tone: 'var(--warning)', items: [['Run usability sessions', 'Research'], ['Instrument onboarding events', 'Product']] },
  { title: 'In progress', tone: 'var(--accent)', items: [['Build invite screen', 'Design'], ['Polish approval sheet', 'Design']] },
  { title: 'Review', tone: 'var(--info)', items: [['Audit contrast tokens', 'Frontend']] },
]

const calendarDays = [
  { day: 'Mon', date: '12', items: [['Invite screen', 'Design'], ['Weekly review', 'Team']] },
  { day: 'Tue', date: '13', items: [['Research synthesis', 'Product']] },
  { day: 'Wed', date: '14', items: [['Token audit', 'Frontend'], ['Client check-in', 'Success']] },
  { day: 'Thu', date: '15', items: [['Release note', 'Docs']] },
  { day: 'Fri', date: '16', items: [['Ship review', 'Team']] },
]

function TaskViews() {
  const [view, setView] = useState<'list' | 'board' | 'calendar'>('board')
  return (
    <div className="to-views">
      <div className="to-view-copy">
        <ChapterHead
          no="01" label="Three views"
          title={<>One task.<br />Three distances.</>}
          lede="The list shows load. The board shows flow. The calendar shows the promise in time. All three read the same local record, so a move is a move everywhere."
        />
        <div className="md-seg" role="group" aria-label="Choose a task view">
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>List</button>
          <button type="button" aria-pressed={view === 'board'} onClick={() => setView('board')}>Board</button>
          <button type="button" aria-pressed={view === 'calendar'} onClick={() => setView('calendar')}>Calendar</button>
        </div>
        <CheckList items={['Drag cards between states', 'Filter by owner and priority', 'Open a task without losing the board']} />
      </div>
      <div className="to-demo" aria-live="polite">
        <div className="to-demo-head"><span>Tasks / Delivery</span><span>{view === 'list' ? '35 tasks' : view === 'board' ? 'Board · 5 states' : 'Week of 12 Jan'}</span></div>
        {view === 'list' && (
          <div className="to-list">
            <div className="to-list-head"><span>Task</span><span>Project</span><span>Priority</span><span>Due</span></div>
            {taskRows.map((task) => (
              <div className="to-list-row" key={task.title}>
                <span className="to-list-task"><span className={`task-check ${task.done ? 'done' : ''}`}>{task.done && <Check />}</span>{task.title}</span>
                <span>{task.project}</span>
                <span className={`md-chip ${task.priority === 'High' ? 'warning' : ''}`}>{task.priority}</span>
                <span className="to-list-due"><Avatar name={task.owner} size="sm" />{task.due}</span>
              </div>
            ))}
          </div>
        )}
        {view === 'board' && (
          <div className="to-board">
            {boardColumns.map((column) => (
              <div className="to-board-col" key={column.title}>
                <div className="to-board-head"><span className="dot" style={{ background: column.tone }} /><strong>{column.title}</strong><span>{column.items.length}</span></div>
                {column.items.map(([title, tag]) => (
                  <div className="to-board-card" key={title}>
                    <span className="md-kicker">{tag}</span>
                    <strong>{title}</strong>
                    <div><span className={`md-chip ${tag === 'Frontend' ? 'success' : ''}`}>{tag === 'Frontend' ? 'Review' : 'Medium'}</span><Avatar name={tag === 'Design' ? 'Noor Haddad' : 'Tariq Mahmood'} size="sm" /></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
        {view === 'calendar' && (
          <div className="to-cal">
            {calendarDays.map((day) => (
              <div className="to-cal-col" key={day.day}>
                <div className="to-cal-head"><span>{day.day}</span><strong>{day.date}</strong></div>
                {day.items.map(([title, tag]) => <div className="to-cal-item" key={title}><i /><span>{title}<small>{tag}</small></span></div>)}
              </div>
            ))}
          </div>
        )}
        <div className="to-demo-foot"><span>Same records in every view.</span><span>Seeded with 35 working tasks</span></div>
      </div>
    </div>
  )
}

export function TaskOrchestrationPage() {
  return (
    <ModulePage accent="#a1763f" className="md-page-task">
      <ModuleHero
        kind="feature" code="F-02" name="Task orchestration"
        title={<>Work that keeps<br /><span>its thread.</span></>}
        lede="A task carries a commitment: a brief, an owner, a date, a conversation and a definition of done. NEXORA gives that commitment three readable views without creating three versions of the truth."
        note="Capture the decision while it is cheap. Move the state where everyone can see it. Close with a trail the next person can follow."
        tags={['List, board and calendar', 'Checklists and comments', 'Priority and labels', 'Due dates']}
        visual={<ModuleVisual layout="board" />}
        caption="Tasks / Delivery board"
        variant="stage"
        stats={[
          { value: '35', label: 'working tasks' },
          { value: '05', label: 'board states' },
          { value: '03', label: 'connected views' },
          { value: '01', label: 'shared record' },
        ]}
        primaryLabel="Try the delivery board"
      />

      <section className="md-section">
        <div className="container">
          <TaskViews />
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="02" label="The specimen"
            title={<>A card is a promise<br />with a paper trail.</>}
            lede="The card can be small, but it cannot be thin. Everything needed to finish the work sits one level deeper, attached to the same record."
          />
          <div className="to-specimen">
            <div className="to-task">
              <div className="to-task-head"><span className="md-kicker">Task / T-104</span><span className="md-chip success">In progress</span></div>
              <h3>Build invite screen</h3>
              <p className="to-task-sub">A first-run invitation flow for the workspace onboarding, including empty and pending states.</p>
              <div className="to-task-meta">
                <div><span className="md-kicker">Owner</span><div className="hstack gap-1"><Avatar name="Noor Haddad" size="sm" />Noor Haddad</div></div>
                <div><span className="md-kicker">Project</span><strong>Atlas Rebrand</strong></div>
                <div><span className="md-kicker">Due</span><strong>Today · 17:00</strong></div>
                <div><span className="md-kicker">Priority</span><strong>High</strong></div>
              </div>
              <div className="to-task-section">
                <span className="md-kicker">Definition of done</span>
                {[['Invite copy approved', true], ['Pending state designed', true], ['Accessibility pass', false]].map(([label, done]) => (
                  <div className="to-check-row" key={label as string}><span className={`task-check ${done ? 'done' : ''}`}>{done && <Check />}</span><span>{label as string}</span></div>
                ))}
              </div>
              <div className="to-task-section">
                <span className="md-kicker">The conversation</span>
                <div className="to-comment"><Avatar name="Ayesha Rahman" size="sm" /><div><strong>Ayesha Rahman <span>· 2h</span></strong><p>Keep the invitation visible before the account is created. The pending state is the promise.</p></div></div>
              </div>
              <div className="to-task-foot"><span><FileText size={12} /> invite-flow.fig · 2.4 MB</span><span>Linked to Atlas Rebrand</span></div>
            </div>
            <ol className="to-notes">
              {[
                ['01', 'The brief', 'A title is a label. The brief is the reason the task deserves someone’s afternoon.'],
                ['02', 'The date', 'A due date is a commitment, not a decoration. It stays visible in every view.'],
                ['03', 'The checklist', 'Done is defined before the work starts, not negotiated at the end.'],
                ['04', 'The conversation', 'Decisions stay attached to the task instead of disappearing into a chat app.'],
              ].map(([no, title, text]) => (
                <li key={no}><span>{no}</span><div><h3>{title}</h3><p>{text}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="md-section">
        <div className="container">
          <div className="to-load-grid">
            <div className="to-load-copy">
              <ChapterHead
                no="03" label="The load"
                title={<>Capacity is a decision input,<br />not a monthly report.</>}
                lede="A board that only shows status hides the most important constraint: the people. The workload view makes the cost of the next commitment visible before it is made."
              />
              <div className="to-load-callout"><Flag size={16} /><p><strong>One person at 86%.</strong> That is not a performance problem. It is a scheduling problem the board can show you on Monday.</p></div>
            </div>
            <div className="to-load">
              <div className="to-load-head"><span>Team workload · this week</span><span>35 tasks</span></div>
              {[
                ['Tariq Mahmood', 'Frontend', 86], ['Ayesha Rahman', 'Product', 78], ['Daniyal Khan', 'Engineering', 64],
                ['Noor Haddad', 'Design', 52], ['Mira Solberg', 'Research', 41],
              ].map(([name, role, value]) => (
                <div className="to-load-row" key={name as string}>
                  <Avatar name={name as string} size="sm" />
                  <div className="to-load-person"><strong>{name as string}</strong><span>{role as string}</span></div>
                  <div className="to-load-bar"><span style={{ width: `${value}%` }} className={(value as number) > 80 ? 'high' : (value as number) > 60 ? 'mid' : ''} /></div>
                  <em>{value}%</em>
                </div>
              ))}
              <div className="to-load-foot"><span><CircleDot size={11} /> Above 80% this week</span><Link to="/login">Inspect in the demo <ArrowUpRight size={11} /></Link></div>
            </div>
          </div>
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="04" label="The daily loop"
            title={<>The tool should disappear<br />while the work moves.</>}
            lede="A working day has three honest moments. The interface should be useful at each one and quiet in between."
          />
          <div className="to-day">
            {[
              ['09:10', 'Choose the day', 'Open the board, read the load and pick the one commitment that actually matters.', ['Board', 'Workload']],
              ['13:40', 'Move the state', 'Drag the card, leave the note, attach the file. The record updates where the work lives.', ['Card', 'Comment', 'File']],
              ['17:30', 'Close the loop', 'Finish the checklist and leave the next action for the person who picks it up.', ['Checklist', 'Activity']],
            ].map(([time, title, text, tags]) => (
              <div className="to-day-card" key={time as string}>
                <div className="to-day-time"><span>{time as string}</span><i /></div>
                <h3>{title as string}</h3>
                <p>{text as string}</p>
                <div className="pc-moment-tags">{(tags as string[]).map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteBlock
        text="The best task tool is the one you stop noticing while the work moves."
        attribution="NEXORA product principle"
        detail="Task orchestration · design note"
      />

      <PageFaq
        items={[
          { q: 'Do the three views show the same tasks?', a: 'Yes. The list, board and calendar are readings of the same local task records. A status change on the board is immediately reflected in the list and calendar.' },
          { q: 'Can a task belong to a project and a customer?', a: 'Tasks belong to projects; projects and customer records can be linked. That is how the demo keeps delivery and relationship context in one thread.' },
          { q: 'Is drag and drop the only way to change status?', a: 'No. Status can also be changed from the task detail view, which is useful on touch devices and for keyboard users.' },
          { q: 'What happens to comments and attachments?', a: 'They stay attached to the task record in local state. Uploaded files are represented as metadata only; nothing leaves the browser.' },
        ]}
      />

      <ModuleEnd
        kind="feature"
        related={featureRelated(['project-command', 'files'])}
        backTo="/features" backLabel="Features"
        ctaTitle="Give the next task a thread."
        ctaText="Open the board, move a card and watch the list, calendar and project record agree."
      />
    </ModulePage>
  )
}

/* ------------------------------------------------------------------ */
/* Customer context                                                    */
/* ------------------------------------------------------------------ */

const accounts = [
  { name: 'Northstar Labs', contact: 'Marin Vale', state: 'Active', value: 'Rs 1.33cr' },
  { name: 'Harbor & Pine', contact: 'Iris Tan', state: 'At risk', value: 'Rs 1.08cr' },
  { name: 'Looma Studio', contact: 'Iris Tan', state: 'Active', value: 'Rs 25lac' },
  { name: 'Cloudline', contact: 'Rhea Kapoor', state: 'Lead', value: 'Rs 33lac' },
]

const lifecycle = [
  { key: 'Lead', meaning: 'A real conversation, not yet a commitment.', next: 'Qualify the problem and name an owner.', watch: 'No next step on the record.', artifact: 'Discovery note', progress: 12 },
  { key: 'Active', meaning: 'The promise is live and the work is moving.', next: 'Keep the open loops visible in every check-in.', watch: 'A promise with no linked project.', artifact: 'Linked project', progress: 48 },
  { key: 'At risk', meaning: 'Something the customer is waiting on has slipped.', next: 'Name the evidence, the owner and the repair date.', watch: 'A missed check-in with no note.', artifact: 'Recovery note', progress: 74 },
  { key: 'Renewal', meaning: 'The relationship is being decided again.', next: 'Bring the evidence, not just the relationship.', watch: 'A champion change before the date.', artifact: 'QBR brief', progress: 100 },
]

function LifecycleDemo() {
  const [active, setActive] = useState('Active')
  const stage = lifecycle.find((item) => item.key === active) ?? lifecycle[1]
  return (
    <section className="md-section md-section-tint">
      <div className="container">
        <ChapterHead
          no="02" label="The lifecycle"
          title={<>A state should explain<br />what happens next.</>}
          lede="Status is not a color. Each lifecycle state carries a meaning, a next move, a signal to watch and the artifact that proves the relationship is being tended."
        />
        <div className="cc-lifecycle">
          <div className="cc-stages" role="group" aria-label="Customer lifecycle states">
            {lifecycle.map((item) => (
              <button type="button" key={item.key} aria-pressed={active === item.key} onClick={() => setActive(item.key)} className="cc-stage">
                <span className="cc-stage-dot" /><span className="cc-stage-label">{item.key}</span><span className="cc-stage-line"><i style={{ width: `${item.progress}%` }} /></span>
              </button>
            ))}
          </div>
          <div className="cc-stage-panel" aria-live="polite">
            <div className="cc-stage-panel-head"><span className="md-chip">{stage.key}</span><span>Lifecycle / {stage.artifact}</span></div>
            <div className="cc-stage-panel-grid">
              <div><span className="md-kicker">What it means</span><h3>{stage.meaning}</h3></div>
              <div><span className="md-kicker">The next move</span><p>{stage.next}</p></div>
              <div><span className="md-kicker">Signal to watch</span><p>{stage.watch}</p></div>
            </div>
            <div className="cc-stage-panel-foot"><span><CheckCircle2 size={13} /> The state is traceable to a record, a person and a date.</span><Link to="/login">See the customer record <ArrowUpRight size={12} /></Link></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CustomerContextPage() {
  return (
    <ModulePage accent="#8a6532" className="md-page-customer">
      <ModuleHero
        kind="feature" code="F-03" name="Customer context"
        title={<>The relationship,<br /><span>remembered.</span></>}
        lede="A customer record is a memory system. Its value is not the number of fields; it is whether the next person can continue the relationship without starting over."
        note="The account, the people, the promise and the work in flight share one address."
        tags={['Searchable directory', 'Health and lifecycle', 'Notes and interactions', 'Linked projects']}
        visual={<ModuleVisual layout="ledger" />}
        caption="Customers / Northstar Labs"
        variant="reverse"
        stats={[
          { value: '15', label: 'customer records' },
          { value: '04', label: 'lifecycle states' },
          { value: '08', label: 'owners' },
          { value: '12', label: 'recent interactions' },
        ]}
        primaryLabel="Open the customer ledger"
      />

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="01" label="The record"
            title={<>A customer file built<br />for the next reader.</>}
            lede="The directory is for finding. The record is for continuing. Everything on it is written for the person who will pick up the thread tomorrow."
          />
          <div className="cc-record">
            <aside className="cc-directory">
              <div className="cc-directory-head"><span>Customers</span><span>15 accounts</span></div>
              <div className="cc-directory-search"><Search size={13} /><span>Search name, owner or tag</span></div>
              {accounts.map((account, index) => (
                <div className={`cc-dir-row ${index === 0 ? 'active' : ''}`} key={account.name}>
                  <Avatar name={account.name} size="sm" />
                  <div><strong>{account.name}</strong><span>{account.contact}</span></div>
                  <span className={`md-chip ${account.state === 'At risk' ? 'warning' : account.state === 'Lead' ? '' : 'success'}`}>{account.state}</span>
                </div>
              ))}
              <div className="cc-directory-foot"><span>15 records</span><span>4 lifecycle states</span></div>
            </aside>
            <div className="cc-file">
              <div className="cc-file-head"><div><span className="md-kicker">Customer / Northstar Labs</span><h3>Northstar Labs</h3><p>Marin Vale · Enterprise · Karachi</p></div><span className="md-chip success">Active</span></div>
              <div className="cc-file-meta">
                <div><span className="md-kicker">Estimated value</span><strong>Rs 1.33cr</strong></div>
                <div><span className="md-kicker">Owner</span><div className="hstack gap-1"><Avatar name="Ayesha Rahman" size="sm" />Ayesha Rahman</div></div>
                <div><span className="md-kicker">Last contact</span><strong>2 days ago</strong></div>
                <div><span className="md-kicker">Renewal window</span><strong>January</strong></div>
              </div>
              <div className="cc-file-body">
                <div className="cc-note-card">
                  <span className="md-kicker">The latest note</span>
                  <h4>Renewal conversation moved to January.</h4>
                  <p>Product is healthy. Reporting is the open promise; the fix ships with Signal Onboarding. Marin wants the timeline before the next QBR.</p>
                  <div className="cc-note-tags"><span className="md-chip">Renewal</span><span className="md-chip warning">Reporting</span><span className="md-chip">QBR</span></div>
                  <div className="cc-note-foot"><Avatar name="Ayesha Rahman" size="sm" /><span>Written for the next reader</span><span>2 days ago</span></div>
                </div>
                <div className="cc-file-side">
                  <span className="md-kicker">Linked work</span>
                  <div className="cc-link-row"><FolderOpen size={13} /><div><strong>Signal Onboarding</strong><span>Reporting fix · 68%</span></div><ArrowUpRight size={12} /></div>
                  <div className="cc-link-row"><FolderOpen size={13} /><div><strong>Atlas Rebrand</strong><span>Identity work · on track</span></div><ArrowUpRight size={12} /></div>
                  <span className="md-kicker cc-side-gap">Recent interactions</span>
                  {[['Check-in logged', '2d'], ['Project linked', '5d'], ['Champion update', '9d']].map(([label, time]) => <div className="cc-timeline-row" key={label}><i /><span>{label}</span><em>{time}</em></div>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LifecycleDemo />

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="03" label="The handoff"
            title={<>Write the note<br />you wish you had received.</>}
            lede="Most CRM notes describe what happened. A useful note explains what it means and what should happen next. That is the difference between a diary and a memory system."
          />
          <div className="cc-handoff">
            <div className="cc-handoff-note">
              <div className="cc-handoff-top"><span className="md-kicker">Handoff note / 12 Dec</span><span className="md-chip success">Next step set</span></div>
              <blockquote>“Renewal moved to January. The reporting fix is the only open promise. Marin needs the timeline before the QBR, not a summary of the call.”</blockquote>
              <div className="cc-handoff-fields">
                <div><span className="md-kicker">Open loop</span><strong>Reporting fix timeline</strong></div>
                <div><span className="md-kicker">Owner</span><strong>Ayesha Rahman</strong></div>
                <div><span className="md-kicker">Next date</span><strong>18 Dec</strong></div>
              </div>
              <div className="cc-handoff-foot"><span>Northstar Labs</span><span>Linked to Signal Onboarding</span><span>12 Dec · 16:40</span></div>
            </div>
            <ol className="cc-principles">
              {[
                ['Write for the next reader', 'A note is not a private notebook. It is the briefing for whoever opens the account next.'],
                ['Name the open loop', '“Waiting on reporting” beats “good call”. The promise is the part that needs tracking.'],
                ['Leave a next step', 'A date and an owner turn a good intention into a commitment the workspace can hold.'],
              ].map(([title, text], index) => <li key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="04" label="The evidence"
            title={<>Health is a story<br />you can trace.</>}
            lede="At risk is not a color someone chose in a meeting. It is a conclusion supported by an interaction, a project, an owner and a date."
          />
          <div className="cc-evidence">
            <div className="cc-evidence-head"><span>Signal</span><span>Source</span><span>Owner</span><span>State</span></div>
            {[
              ['QBR notes shared', 'Interaction · 2d ago', 'Samira Okafor', 'Healthy'],
              ['Reporting fix slipped', 'Signal Onboarding · 3d', 'Daniyal Khan', 'At risk'],
              ['Champion changed role', 'Interaction · 9d ago', 'Ayesha Rahman', 'Watch'],
              ['Renewal window opens', 'Account · January', 'Samira Okafor', 'On track'],
            ].map(([signal, source, owner, state]) => (
              <div className="cc-evidence-row" key={signal}>
                <span className="cc-evidence-signal"><i className={`dot ${state === 'At risk' ? 'dot-warning' : state === 'Watch' ? 'dot-online' : 'dot-online'}`} />{signal}</span>
                <span>{source}</span>
                <span>{owner}</span>
                <span><span className={`md-chip ${state === 'At risk' ? 'warning' : state === 'Watch' ? '' : 'success'}`}>{state}</span></span>
              </div>
            ))}
            <div className="cc-evidence-foot"><span>Every state has a source.</span><span>Illustrative demo data · fictional accounts</span></div>
          </div>
        </div>
      </section>

      <QuoteBlock
        text="A CRM should help you remember what the relationship is waiting for."
        attribution="NEXORA product principle"
        detail="Customer context · design note"
      />

      <PageFaq
        items={[
          { q: 'Is this a full CRM?', a: 'It is a working customer-context demo: directory, status, tags, notes, interactions, linked projects and ownership. It is not a sales pipeline or a billing system.' },
          { q: 'Can a customer be linked to more than one project?', a: 'Yes. The record can show every project serving the relationship, which is how success and delivery teams keep the same promise in view.' },
          { q: 'Are the customers real companies?', a: 'No. All customer names, contacts, values and notes are fictional portfolio content created for the demo.' },
          { q: 'Does a status change require a note?', a: 'The demo allows direct changes, but the interface is designed to encourage a note. A state without evidence is exactly the problem this page is trying to solve.' },
        ]}
      />

      <ModuleEnd
        kind="feature"
        related={featureRelated(['project-command', 'analytics'])}
        backTo="/features" backLabel="Features"
        ctaTitle="Leave the next person a better thread."
        ctaText="Open the customer record, read the note and follow the link into the work that keeps the promise."
      />
    </ModulePage>
  )
}

/* ------------------------------------------------------------------ */
/* Analytics                                                           */
/* ------------------------------------------------------------------ */

const analyticsQuestions = [
  {
    id: 'date', label: 'Are we going to hit the date?', metric: '68%', metricLabel: 'Atlas Rebrand progress',
    answer: 'Atlas is on track. Signal Onboarding is the project that needs a decision this week.',
    note: 'Projects · 8 records · filtered to active work',
    chart: 'bars' as const, bars: [42, 55, 48, 61, 58, 72, 68],
  },
  {
    id: 'load', label: 'Who is carrying too much?', metric: '86%', metricLabel: 'Tariq · capacity this week',
    answer: 'One person is above the safe line. Move the contrast audit before promising another frontend task.',
    note: 'Tasks · 35 records · grouped by assignee',
    chart: 'load' as const, bars: [86, 78, 64, 52, 41],
  },
  {
    id: 'slip', label: 'What slipped this month?', metric: '03', metricLabel: 'tasks past their date',
    answer: 'Two slips share the same cause: review capacity, not task size. The third is waiting on a customer decision.',
    note: 'Tasks · overdue · last 30 days',
    chart: 'list' as const, bars: [3, 1, 2],
  },
  {
    id: 'customer', label: 'Is the customer work healthy?', metric: '04', metricLabel: 'accounts need attention',
    answer: 'One account is at risk because reporting slipped. The rest are healthy or waiting on a scheduled check-in.',
    note: 'Customers · 15 records · lifecycle mix',
    chart: 'donut' as const, bars: [62, 23, 15],
  },
]

function QuestionLab() {
  const [active, setActive] = useState(analyticsQuestions[0].id)
  const question = analyticsQuestions.find((item) => item.id === active) ?? analyticsQuestions[0]
  return (
    <div className="an-lab">
      <div className="an-q-list" role="group" aria-label="Choose an analytics question">
        <span className="md-kicker">Start with a question</span>
        {analyticsQuestions.map((item, index) => (
          <button type="button" key={item.id} aria-pressed={active === item.id} onClick={() => setActive(item.id)}>
            <span>0{index + 1}</span><strong>{item.label}</strong><ArrowRight size={14} />
          </button>
        ))}
        <p>Four questions the demo can answer from its own records. No chart exists without one.</p>
      </div>
      <div className="an-answer" aria-live="polite">
        <div className="an-answer-head"><span>{question.metricLabel}</span><span className="md-chip">Source: local demo</span></div>
        <div className="an-answer-metric">{question.metric}</div>
        <p className="an-answer-copy">{question.answer}</p>
        <div className="an-chart">
          {question.chart === 'bars' && <div className="an-bars">{question.bars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>}
          {question.chart === 'load' && <div className="an-load">{['Tariq', 'Ayesha', 'Daniyal', 'Noor', 'Mira'].map((name, index) => <div key={name}><span>{name}</span><span><i className={question.bars[index] > 80 ? 'high' : ''} style={{ width: `${question.bars[index]}%` }} /></span><em>{question.bars[index]}%</em></div>)}</div>}
          {question.chart === 'list' && <div className="an-slip">{['Contrast audit · 4 days late · Review', 'Mobile empty state · 2 days late · Design', 'Renewal report · 1 day late · Waiting on customer'].map((item) => <div key={item}><i /><span>{item}</span></div>)}</div>}
          {question.chart === 'donut' && <div className="an-donut-wrap"><div className="an-donut"><span>15</span></div><div className="an-legend"><span><i />Healthy 62%</span><span><i />Watch 23%</span><span><i />At risk 15%</span></div></div>}
        </div>
        <div className="an-answer-foot"><span>{question.note}</span><span>Last refreshed · just now</span></div>
      </div>
    </div>
  )
}

function exportReport() {
  const rows = [
    ['Project', 'Progress', 'State', 'Owner'],
    ['Atlas Rebrand', '68%', 'On track', 'Ayesha Rahman'],
    ['Signal Onboarding', '54%', 'At risk', 'Noor Haddad'],
    ['Orbital Design System', '63%', 'On track', 'Daniyal Khan'],
    ['Harbor Website', '41%', 'Planning', 'Mira Solberg'],
  ]
  const blob = new Blob([rows.map((row) => row.join(',')).join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'nexora-delivery-report.csv'
  anchor.click()
  URL.revokeObjectURL(url)
}

export function AnalyticsPage() {
  return (
    <ModulePage accent="#6d8aa3" className="md-page-analytics">
      <ModuleHero
        kind="feature" code="F-04" name="Analytics"
        title={<>Evidence that<br /><span>earns its place.</span></>}
        lede="Analytics earns its place when it changes a decision. The NEXORA evidence workspace summarizes the same projects, tasks, people and activity you just worked in, then gets out of the way."
        note="Every chart in the demo is built from seeded local records. Nothing is invented for a screenshot."
        tags={['Completion trends', 'Workload distribution', 'Project progress', 'CSV export']}
        visual={<ModuleVisual layout="evidence" />}
        caption="Analytics / Delivery evidence"
        variant="band"
        tone="dark"
        stats={[
          { value: '05', label: 'chart types' },
          { value: '12', label: 'months of activity' },
          { value: '35', label: 'task records' },
          { value: '100%', label: 'local demo data' },
        ]}
        primaryLabel="Open the evidence workspace"
      />

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="01" label="The question"
            title={<>A chart without a question<br />is decoration.</>}
            lede="The dashboard is arranged as four questions, not four chart types. Choose a question and the smallest visual that answers it appears."
          />
          <QuestionLab />
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="02" label="The trace"
            title={<>Every number keeps<br />its address.</>}
            lede="A report is only trustworthy if you can walk backwards from the number to the record that produced it. The trace is part of the interface."
          />
          <div className="an-trace">
            {[
              ['01', 'Record', '35 tasks · 8 projects', 'The local workspace holds the commitments.'],
              ['02', 'Filter', 'Design · last 30 days', 'The range and team narrow the question.'],
              ['03', 'Read', '68% completion', 'The smallest chart that answers it.'],
              ['04', 'Decide', 'Move one task to Friday', 'The decision leaves the screen.'],
            ].map(([no, title, example, text]) => (
              <div className="an-trace-step" key={no}>
                <span>{no}</span><h3>{title}</h3><strong>{example}</strong><p>{text}</p><ArrowRight size={15} className="an-trace-arrow" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="md-section">
        <div className="container">
          <div className="an-report-grid">
            <div className="an-report-copy">
              <ChapterHead
                no="03" label="The artifact"
                title={<>A report you can<br />defend in the room.</>}
                lede="The report reuses the same records as the dashboard. Export it as CSV in the browser and the numbers stay traceable to the workspace."
              />
              <CheckList items={['Project performance with progress and state', 'Task completion for the filtered range', 'Workload distribution by teammate', 'CSV export with no server round-trip']} />
              <button type="button" className="md-button" onClick={exportReport}>Download the sample CSV <ArrowUpRight size={14} /></button>
              <span className="an-export-note">8 rows · projects and delivery state · generated in your browser</span>
            </div>
            <div className="an-report">
              <div className="an-report-head"><div><span className="md-kicker">Delivery report</span><h3>December · design team</h3></div><span className="md-chip">Last 30 days</span></div>
              <div className="an-report-table">
                <div className="an-report-row an-report-row-head"><span>Project</span><span>Progress</span><span>State</span></div>
                {[
                  ['Atlas Rebrand', '68%', 'On track'], ['Signal Onboarding', '54%', 'At risk'],
                  ['Orbital Design System', '63%', 'On track'], ['Harbor Website', '41%', 'Planning'],
                ].map(([name, progress, state]) => (
                  <div className="an-report-row" key={name}><span>{name}</span><span className="an-report-progress"><i style={{ width: progress }} /><em>{progress}</em></span><span><span className={`md-chip ${state === 'At risk' ? 'warning' : state === 'Planning' ? '' : 'success'}`}>{state}</span></span></div>
                ))}
              </div>
              <div className="an-report-foot"><span>8 projects · 35 tasks · 8 people</span><span>Seeded demo records</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <div className="an-principles">
            <div className="an-principles-head"><span className="md-chapter-label">The discipline</span><h2>What we leave out<br />is part of the design.</h2></div>
            {[
              ['01', 'The smallest visual', 'If a sentence can answer the question, a chart is not invited.'],
              ['02', 'Filters before interpretation', 'Narrow the question before you read the shape of the answer.'],
              ['03', 'A number you can trace', 'Every figure links back to the record, the filter and the date.'],
            ].map(([no, title, text]) => <div className="an-principle" key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>

      <QuoteBlock
        text="If you cannot say what decision a chart changes, it is decoration."
        attribution="NEXORA design principle"
        detail="Analytics · design note"
      />

      <PageFaq
        items={[
          { q: 'Where does the analytics data come from?', a: 'Every chart summarizes the seeded projects, tasks and people in the local demo store. Changing a task or project updates the dashboard and reports.' },
          { q: 'Can I export a report?', a: 'Yes. The demo exports filtered task and project data as CSV directly in the browser. No external service is involved.' },
          { q: 'Does the demo use a charting library?', a: 'The marketing page uses small CSS-built previews. The app workspace uses Recharts for the interactive dashboard and reports.' },
          { q: 'Are the numbers real business metrics?', a: 'No. They are illustrative values derived from fictional demo records. NEXORA makes no claim about real company performance.' },
        ]}
      />

      <ModuleEnd
        kind="feature"
        related={featureRelated(['project-command', 'customer-context'])}
        backTo="/features" backLabel="Features"
        ctaTitle="Ask a better question."
        ctaText="Open the dashboard, change the filter and follow one number back to the record that produced it."
      />
    </ModulePage>
  )
}

/* ------------------------------------------------------------------ */
/* Workspace control                                                   */
/* ------------------------------------------------------------------ */

const settingsAreas = [
  { icon: UserRound, title: 'Profile', text: 'Name, photograph and the public face of your account.' },
  { icon: Users, title: 'Workspace', text: 'Identity, members and the shape of the team.' },
  { icon: Palette, title: 'Appearance', text: 'Theme, density and the texture of the interface.' },
  { icon: Bell, title: 'Notifications', text: 'What deserves attention and what can wait.' },
  { icon: ShieldCheck, title: 'Security', text: 'Sessions, passwords and two-factor state.' },
  { icon: CreditCard, title: 'Billing', text: 'Plan, seats, invoices and cancellation path.' },
]

const roles = ['Owner', 'Admin', 'Manager', 'Member', 'Viewer']
const accessAreas = ['Projects', 'Tasks', 'Customers', 'Files', 'Analytics', 'Team', 'Billing']
const roleAccess: Record<string, boolean[]> = {
  Owner: [true, true, true, true, true, true, true],
  Admin: [true, true, true, true, true, true, true],
  Manager: [true, true, true, true, true, false, false],
  Member: [true, true, true, true, true, false, false],
  Viewer: [true, true, false, true, true, false, false],
}
const roleNotes: Record<string, string> = {
  Owner: 'The account holder. Full access, including billing and the final word on workspace identity.',
  Admin: 'Runs the workspace. Full operational access, including team management and billing.',
  Manager: 'Leads delivery. Can read the relationship and manage the work, but not the workspace or the invoice.',
  Member: 'Does the work. Can manage projects, tasks, files and read customer context. No team or billing access.',
  Viewer: 'Reads the work. Can open projects, tasks, files and analytics, but cannot change access or billing.',
}

function PermissionMatrix() {
  const [role, setRole] = useState('Manager')
  const access = roleAccess[role]
  return (
    <div className="wc-matrix-wrap">
      <div className="wc-role-list" role="group" aria-label="Choose a demo role">
        {roles.map((item) => (
          <button type="button" key={item} aria-pressed={role === item} onClick={() => setRole(item)}>
            <span>{item}</span><ArrowRight size={13} />
          </button>
        ))}
      </div>
      <div className="wc-matrix" aria-live="polite">
        <div className="wc-matrix-head"><span>{role}</span><span>Access model · simulated</span></div>
        <p>{roleNotes[role]}</p>
        <div className="wc-access">
          {accessAreas.map((area, index) => (
            <div className={`wc-access-row ${access[index] ? 'on' : 'off'}`} key={area}>
              <span>{area}</span>
              <span className="wc-access-state">{access[index] ? <><Check size={12} /> Allowed</> : <><Minus size={12} /> Restricted</>}</span>
              <span className="wc-toggle" aria-hidden="true"><i /></span>
            </div>
          ))}
        </div>
        <div className="wc-matrix-foot"><ShieldCheck size={13} /><span>Frontend role demo. Not production authorization.</span></div>
      </div>
    </div>
  )
}

export function WorkspaceControlPage() {
  return (
    <ModulePage accent="#5e7063" className="md-page-control">
      <ModuleHero
        kind="feature" code="F-05" name="Workspace control"
        title={<>Calm at<br /><span>the controls.</span></>}
        lede="A workspace is a small institution. Someone must be able to change its identity, manage people, explain permissions and see the subscription without hunting through a maze."
        note="Settings are grouped by the question a person is asking, not by the database table underneath."
        tags={['Workspace settings', 'Roles and permissions', 'Appearance and density', 'Billing and invoices']}
        visual={<ModuleVisual layout="console" />}
        caption="Settings / Team & roles"
        stats={[
          { value: '09', label: 'settings areas' },
          { value: '05', label: 'demo roles' },
          { value: '08', label: 'team members' },
          { value: '08', label: 'plan seats' },
        ]}
        primaryLabel="Open workspace settings"
      />

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="01" label="The index"
            title={<>Find the question.<br />Skip the maze.</>}
            lede="Six ordinary surfaces, ordered by the thing you are trying to change. The index is the first piece of information architecture, not an afterthought."
          />
          <div className="wc-settings">
            {settingsAreas.map(({ icon: Icon, title, text }, index) => (
              <Link to="/login" className="wc-setting" key={title}>
                <div className="wc-setting-top"><Icon size={18} /><span>0{index + 1}</span></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="wc-setting-link">Open in demo <ArrowUpRight size={12} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <ChapterHead
            no="02" label="The permissions"
            title={<>Access is an interface,<br />not a hidden policy.</>}
            lede="Choose a role and read the model. The demo is explicit about the boundary: this is a frontend simulation of permissions, not a security claim."
          />
          <PermissionMatrix />
        </div>
      </section>

      <section className="md-section">
        <div className="container">
          <div className="wc-seat-grid">
            <ChapterHead
              no="03" label="The seat"
              title={<>A member has<br />a lifecycle too.</>}
              lede="Invitations, role changes and removals are states with consequences. The interface should make each one legible before it happens."
              action={<Link to="/login" className="md-quiet-link">Try team settings <ArrowUpRight size={13} /></Link>}
            />
            <div className="wc-seat-flow">
              {[
                ['Invited', 'Pending', 'An email is recorded, not sent. No access is granted yet.'],
                ['Active', 'Member', 'The seat is claimed and the role determines the first screen.'],
                ['Changed', 'Manager', 'Access updates immediately; the audit note keeps the reason.'],
                ['Removed', 'Archived', 'The person leaves. The work they owned remains assigned and visible.'],
              ].map(([title, state, text], index) => (
                <div className="wc-seat-step" key={title}>
                  <span className="wc-seat-no">0{index + 1}</span>
                  <span className="md-chip">{state}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="wc-billing">
            <div className="wc-billing-copy">
              <span className="md-chapter-label">Billing without a payment gateway</span>
              <h2>The plan, the seats<br />and the exit.</h2>
              <p>The demo shows the whole commercial shape of the workspace: what is paid, who is using a seat, when the next invoice lands and how to leave. No card details are collected.</p>
              <Link to="/login" className="md-quiet-link">Open billing in the demo <ArrowUpRight size={13} /></Link>
            </div>
            <div className="wc-plan">
              <div className="wc-plan-head"><div><span className="md-kicker">Current plan</span><h3>Professional</h3></div><span className="md-chip success">Active</span></div>
              <div className="wc-plan-price"><strong>Rs 18,500</strong><span>/ month · billed monthly</span></div>
              <div className="wc-plan-usage"><div><span>Seats used</span><strong>8 of 10</strong></div><div className="progress"><span style={{ width: '80%' }} /></div></div>
              <div className="wc-plan-meta"><div><span className="md-kicker">Next invoice</span><strong>01 Jan 2027</strong></div><div><span className="md-kicker">Payment method</span><strong>Not collected</strong></div></div>
              <div className="wc-invoices">
                <div className="wc-invoices-head"><span>Invoice</span><span>Date</span><span>Amount</span><span>Status</span></div>
                {[['INV-2026-012', '01 Dec', 'Rs 18,500', 'Paid'], ['INV-2026-011', '01 Nov', 'Rs 18,500', 'Paid'], ['INV-2026-010', '01 Oct', 'Rs 16,200', 'Paid']].map(([id, date, amount, status]) => (
                  <div className="wc-invoice-row" key={id}><span>{id}</span><span>{date}</span><span>{amount}</span><span><span className="md-chip success">{status}</span></span></div>
                ))}
              </div>
              <div className="wc-plan-foot"><span>Frontend billing simulation</span><span>Cancel or change plan in the demo</span></div>
            </div>
          </div>
        </div>
      </section>

      <QuoteBlock
        text="Administration should feel like clarity, not like a back office."
        attribution="NEXORA product principle"
        detail="Workspace control · design note"
      />

      <PageFaq
        items={[
          { q: 'Are the roles enforced by a real backend?', a: 'No. Roles and permissions are a frontend simulation for the demo. The admin area demonstrates role-based navigation, not production authorization.' },
          { q: 'Does changing the plan charge a card?', a: 'No payment gateway is connected. Plan, seat and invoice changes update local state only.' },
          { q: 'Can I change the workspace name and theme?', a: 'Yes. Workspace identity, theme and density are persisted locally in the demo.' },
          { q: 'What happens to a removed member’s work?', a: 'Assignments remain visible so the team can reassign them. Removing a person does not erase the project record or its activity trail.' },
        ]}
      />

      <ModuleEnd
        kind="feature"
        related={featureRelated(['project-command', 'files'])}
        backTo="/features" backLabel="Features"
        ctaTitle="Set the workspace straight."
        ctaText="Open settings, change the identity and see the shell, billing and admin views read the same local state."
      />
    </ModulePage>
  )
}

/* ------------------------------------------------------------------ */
/* Files                                                               */
/* ------------------------------------------------------------------ */

type FileRecord = {
  name: string
  type: string
  category: string
  project: string
  size: string
  updated: string
  owner: string
  tags: string[]
}

const fileRecords: FileRecord[] = [
  { name: 'brand-principles.pdf', type: 'PDF', category: 'Documents', project: 'Atlas Rebrand', size: '1.2 MB', updated: '2 days ago', owner: 'Mira Solberg', tags: ['brand', 'voice'] },
  { name: 'identity-v3.fig', type: 'FIG', category: 'Design', project: 'Atlas Rebrand', size: '4.8 MB', updated: '4 hours ago', owner: 'Noor Haddad', tags: ['identity', 'concept'] },
  { name: 'voice-tone.md', type: 'MD', category: 'Documents', project: 'Atlas Rebrand', size: '18 KB', updated: 'Yesterday', owner: 'Ayesha Rahman', tags: ['voice', 'writing'] },
  { name: 'atlas-hero.webp', type: 'WEBP', category: 'Media', project: 'Atlas Rebrand', size: '860 KB', updated: '3 days ago', owner: 'Tariq Mahmood', tags: ['hero', 'web'] },
  { name: 'research.zip', type: 'ZIP', category: 'Data', project: 'Signal Onboarding', size: '2.1 MB', updated: '1 week ago', owner: 'Mira Solberg', tags: ['research', 'raw'] },
  { name: 'tokens.json', type: 'JSON', category: 'Data', project: 'Orbital Design System', size: '42 KB', updated: '5 days ago', owner: 'Daniyal Khan', tags: ['tokens', 'code'] },
  { name: 'logo-suite.svg', type: 'SVG', category: 'Brand', project: 'Atlas Rebrand', size: '96 KB', updated: '4 days ago', owner: 'Noor Haddad', tags: ['logo', 'vector'] },
  { name: 'launch-stills.webp', type: 'WEBP', category: 'Media', project: 'Atlas Rebrand', size: '1.4 MB', updated: '1 day ago', owner: 'Mira Solberg', tags: ['launch', 'photography'] },
  { name: 'onboarding-flow.fig', type: 'FIG', category: 'Design', project: 'Signal Onboarding', size: '3.6 MB', updated: 'Today', owner: 'Noor Haddad', tags: ['flow', 'onboarding'] },
]

const fileCategories = ['All', 'Design', 'Documents', 'Data', 'Brand', 'Media']

function FileLibrary() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(fileRecords[1])
  const visible = fileRecords.filter((file) => (category === 'All' || file.category === category) && file.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="fl-library">
      <div className="fl-toolbar">
        <div className="fl-filters" role="group" aria-label="Filter files by category">
          {fileCategories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <label className="fl-search"><Search size={14} /><span className="sr-only">Search files</span><input id="file-search" name="file-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search files" /></label>
      </div>
      <div className="fl-layout">
        <div className="fl-grid-wrap">
          <div className="fl-count"><span>{visible.length} {visible.length === 1 ? 'asset' : 'assets'}</span><span>Organized by project</span></div>
          {visible.length > 0 ? (
            <div className="fl-grid">
              {visible.map((file) => (
                <button type="button" className={`fl-card ${selected.name === file.name ? 'active' : ''}`} key={file.name} onClick={() => setSelected(file)} aria-pressed={selected.name === file.name}>
                  <span className={`fl-file-icon type-${file.type.toLowerCase()}`}>{file.type}</span>
                  <strong>{file.name}</strong>
                  <span>{file.project}</span>
                  <em>{file.size} · {file.updated}</em>
                  <ArrowUpRight size={13} className="fl-card-arrow" />
                </button>
              ))}
            </div>
          ) : (
            <div className="fl-empty"><FolderOpen size={22} /><h3>No assets match that reading.</h3><p>Try another category or clear the search. Nothing is missing; the filter is simply doing its job.</p><button type="button" className="md-button" onClick={() => { setCategory('All'); setQuery('') }}>Clear filters</button></div>
          )}
        </div>
        <aside className="fl-inspector" aria-live="polite">
          <div className="fl-inspector-head"><span className="md-kicker">Asset detail</span><span className={`md-chip ${selected.category === 'Design' ? 'success' : ''}`}>{selected.category}</span></div>
          <div className="fl-preview"><span className={`fl-file-icon type-${selected.type.toLowerCase()}`}>{selected.type}</span><strong>{selected.name}</strong><span>Preview placeholder · demo metadata</span></div>
          <div className="fl-meta">
            <div><span>Project</span><strong>{selected.project}</strong></div>
            <div><span>Owner</span><strong>{selected.owner}</strong></div>
            <div><span>Size</span><strong>{selected.size}</strong></div>
            <div><span>Updated</span><strong>{selected.updated}</strong></div>
          </div>
          <div className="fl-tags">{selected.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
          <Link to="/login" className="md-button">Open file actions in the demo <ArrowUpRight size={13} /></Link>
          <p className="fl-inspector-note">Uploads record local metadata only. Nothing is sent to cloud storage.</p>
        </aside>
      </div>
    </div>
  )
}

export function FilesPage() {
  return (
    <ModulePage accent="#92423d" className="md-page-files">
      <ModuleHero
        kind="feature" code="F-06" name="Files"
        title={<>Every asset<br /><span>has an address.</span></>}
        lede="Files are where the work becomes an artifact. The NEXORA file workspace organizes assets around folders, categories and the people who use them, with an honest local-only storage model."
        note="A working library, not a dump. Search, category and project context do the quiet work."
        tags={['Folders and categories', 'Search and sort', 'File metadata', 'Storage map']}
        visual={<ModuleVisual layout="archive" />}
        caption="Files / Atlas Rebrand"
        variant="stage"
        stats={[
          { value: '12', label: 'demo assets' },
          { value: '05', label: 'categories' },
          { value: '25MB', label: 'demo allowance' },
          { value: '04', label: 'working folders' },
        ]}
        primaryLabel="Open the file workspace"
      />

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="01" label="The library"
            title={<>A library,<br />not a junk drawer.</>}
            lede="Search by name, filter by category and inspect the metadata. The library is small enough to read and structured enough to grow."
          />
          <FileLibrary />
        </div>
      </section>

      <section className="md-section md-section-tint">
        <div className="container">
          <div className="fl-storage-grid">
            <div>
              <ChapterHead
                no="02" label="The map"
                title={<>Storage is<br />a shape you can read.</>}
                lede="The total is not a mystery quota. It is a small map of the workspace, divided by the kinds of material the team actually produces."
              />
              <div className="fl-storage">
                <div className="fl-storage-head"><span>Workspace storage</span><span><strong>8.4 MB</strong> of 25 MB</span></div>
                <div className="fl-storage-total"><i style={{ width: '24%' }} /><i style={{ width: '6%' }} /><i style={{ width: '4%' }} /><i style={{ width: '2%' }} /><i style={{ width: '2%' }} /></div>
                {[['Design', '4.1 MB', 49, 'var(--accent)'], ['Documents', '1.6 MB', 19, 'var(--warning)'], ['Media', '1.4 MB', 17, 'var(--info)'], ['Data', '0.9 MB', 11, 'var(--success)'], ['Brand', '0.4 MB', 4, 'var(--faint)']].map(([label, size, share, color]) => (
                  <div className="fl-storage-row" key={label as string}><span>{label as string}</span><span className="fl-storage-bar"><i style={{ width: `${share}%`, background: color as string }} /></span><em>{size as string}</em><small>{share}%</small></div>
                ))}
                <div className="fl-storage-note"><ShieldCheck size={14} /><span>Local-only demo. Files are represented as metadata in this browser.</span></div>
              </div>
            </div>
            <div className="fl-context">
              <div className="fl-context-art"><FolderOpen size={26} /><span>assets / atlas-rebrand / identity</span><strong>8 files · 4.8 MB</strong></div>
              <h3>Files follow the work.</h3>
              <p>The same asset appears where it is useful: beside the project brief, inside the task that needs it, and in the customer record waiting to be shared.</p>
              <div className="fl-context-links">
                <Link to="/features/project-command"><span>Project files</span><strong>Atlas Rebrand</strong><ArrowUpRight size={13} /></Link>
                <Link to="/features/task-orchestration"><span>Task attachment</span><strong>invite-flow.fig</strong><ArrowUpRight size={13} /></Link>
                <Link to="/features/customer-context"><span>Customer handover</span><strong>QBR notes · Northstar</strong><ArrowUpRight size={13} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="md-section">
        <div className="container">
          <ChapterHead
            no="03" label="The boundary"
            title={<>An honest upload,<br />by design.</>}
            lede="The demo does not pretend to be a storage provider. Choose a file and the workspace records its name, size and type in local state. That is the whole promise, and it is enough to evaluate the interaction."
          />
          <div className="fl-boundary">
            {[
              ['01', 'Metadata, not bytes', 'The file picker reads the local file’s name and size. No contents are uploaded.'],
              ['02', 'Rename and remove', 'The demo can update and delete the metadata record, so the library behaves like a real one.'],
              ['03', 'A boundary you can see', 'The interface says “local” where it matters. Reviewers should never have to guess what is real.'],
            ].map(([no, title, text]) => <div className="fl-boundary-card" key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>

      <QuoteBlock
        text="A file manager is a memory aid for the things you cannot hold in your head."
        attribution="NEXORA product principle"
        detail="Files · design note"
      />

      <PageFaq
        items={[
          { q: 'Are my files uploaded?', a: 'No. The demo reads local file metadata and stores it in browser state. File contents are not uploaded to any server or cloud service.' },
          { q: 'Can I rename or delete an asset?', a: 'Yes. The demo supports renaming and deleting the metadata record, along with category and folder filters.' },
          { q: 'How is storage calculated?', a: 'Storage is illustrative, based on the seeded metadata and any files you add in the demo. It never leaves the browser.' },
          { q: 'Can files be linked to projects?', a: 'Yes. Files are organized by project and category, and the same asset can be surfaced from the project or task that needs it.' },
        ]}
      />

      <ModuleEnd
        kind="feature"
        related={featureRelated(['project-command', 'task-orchestration'])}
        backTo="/features" backLabel="Features"
        ctaTitle="Give the next asset a home."
        ctaText="Open the library, filter by category and inspect the metadata that makes an asset findable later."
      />
    </ModulePage>
  )
}
