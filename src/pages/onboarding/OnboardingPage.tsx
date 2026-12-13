import { motion } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, BarChart3, Check, CheckCircle2, FolderKanban, LayoutDashboard, ListChecks,
  Rocket, SkipForward, Sparkles, Target, Users, Workflow,
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { brand } from '../../config/brand'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'

const steps = [
  { title: 'Welcome', short: 'Welcome' },
  { title: 'Your profile', short: 'Profile' },
  { title: 'Workspace name', short: 'Workspace' },
  { title: 'What it is for', short: 'Purpose' },
  { title: 'Team size', short: 'Team' },
  { title: 'Preferred workflow', short: 'Workflow' },
  { title: 'Dashboard focus', short: 'Dashboard' },
  { title: 'Finish', short: 'Finish' },
]

const purposes = [
  ['Product & operations', 'Projects, delivery and customer context in one place.', Target],
  ['Agency & studio', 'Client work, files and creative delivery.', Sparkles],
  ['Customer success', 'Accounts, relationships and the work in flight.', Users],
  ['Something else', 'Start with the workspace and shape it later.', Workflow],
]
const teamSizes = ['Just me', '2–5 people', '6–15 people', '16–40 people', '40+ people']
const workflows = [
  ['Projects with task boards', 'The full workspace: projects, board, list and calendar.', FolderKanban],
  ['Tasks first', 'Keep it light and move through the task list.', ListChecks],
  ['Analytics-led', 'Start with the dashboard and reports.', BarChart3],
]
const focuses = ['Projects', 'Team workload', 'Delivery analytics', 'Customer health', 'Upcoming deadlines', 'Inbox']

export function OnboardingPage() {
  usePageMeta('Onboarding', 'Shape your NEXORA demo workspace in eight short steps.')
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const completeOnboarding = useAppStore((state) => state.completeOnboarding)
  const session = useAppStore((state) => state.session)
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  const [data, setData] = useState({
    profileName: session?.name ?? 'Ayesha Rahman',
    workspaceName: 'NEXORA Studio',
    purpose: 'Product & operations',
    teamSize: '6–15 people',
    workflow: 'Projects with task boards',
    dashboardFocus: ['Projects', 'Team workload', 'Delivery analytics'] as string[],
  })
  const [error, setError] = useState('')

  const next = () => {
    setError('')
    if (step === 1 && data.profileName.trim().length < 2) { setError('Add a name so the workspace feels like yours.'); return }
    if (step === 2 && data.workspaceName.trim().length < 2) { setError('Give the workspace a name.'); return }
    if (step === 6 && data.dashboardFocus.length === 0) { setError('Choose at least one focus, or skip this step.'); return }
    setDirection(1)
    setStep((value) => Math.min(steps.length - 1, value + 1))
  }
  const back = () => { setError(''); setDirection(-1); setStep((value) => Math.max(0, value - 1)) }
  const finish = () => {
    completeOnboarding(data)
    pushToast({ title: 'Workspace ready', text: 'Your onboarding choices are saved locally.', tone: 'success' })
    navigate('/app/dashboard')
  }
  const skip = () => { setDirection(1); setStep((value) => Math.min(steps.length - 1, value + 1)); setError('') }
  const toggleFocus = (focus: string) => setData((value) => ({ ...value, dashboardFocus: value.dashboardFocus.includes(focus) ? value.dashboardFocus.filter((item) => item !== focus) : [...value.dashboardFocus, focus] }))

  return (
    <div className="onboarding-shell">
      <aside className="onboarding-aside">
        <div className="brand" style={{ marginBottom: 20 }}><span className="brand-mark">NX</span><span className="brand-word">{brand.name}<small>{brand.workspace}</small></span></div>
        <div className="mono" style={{ color: 'var(--accent)' }}>Set up / 08 steps</div>
        <div className="onboarding-progress">
          {steps.map((item, index) => (
            <div key={item.title} className={`onboarding-step ${index === step ? 'active' : index < step ? 'done' : ''}`}>
              <span className="num">{index < step ? <Check size={9} /> : index + 1}</span>{item.short}
            </div>
          ))}
        </div>
        <div className="progress" style={{ marginTop: 'auto' }}><span style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
        <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: 8 }}>{step + 1} of {steps.length} · saved locally</p>
      </aside>
      <main className="onboarding-main">
        <div className="hstack between" style={{ marginBottom: 20 }}>
          <span className="demo-band"><i /> Demo onboarding</span>
          <button className="btn btn-ghost btn-sm" onClick={() => { completeOnboarding(data); navigate('/app/dashboard') }}>Exit to workspace <ArrowRight size={12} /></button>
        </div>
        <div className="onboarding-stage">
          <motion.div key={step} className="onboarding-card" initial={{ opacity: 0, x: direction * 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
            {step === 0 && (
              <>
                <div className="mono" style={{ color: 'var(--accent)', marginBottom: 14 }}>Welcome / 01</div>
                <h1>Let’s make this workspace <span style={{ color: 'var(--accent)' }}>yours.</span></h1>
                <p>Eight short steps, most of them optional. We’ll shape the demo around how you like to work, then drop you into a populated workspace you can explore.</p>
                <div className="grid-3" style={{ marginTop: 24 }}>
                  {[[Target, 'A clear focus', 'Choose what the dashboard should surface first.'], [Users, 'A team shape', 'Size and workflow change the defaults.'], [Rocket, 'Instant workspace', 'Everything saves locally and opens immediately.']].map(([Icon, title, text]) => {
                    const Component = Icon as typeof Target
                    return <div key={title as string} className="panel-flat" style={{ padding: 14 }}><Component size={16} style={{ color: 'var(--accent)' }} /><strong style={{ display: 'block', fontSize: 11, marginTop: 12 }}>{title as string}</strong><span style={{ fontSize: 9.5, color: 'var(--muted)', lineHeight: 1.5, display: 'block', marginTop: 3 }}>{text as string}</span></div>
                  })}
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <div className="mono" style={{ color: 'var(--accent)', marginBottom: 14 }}>Profile / 02</div>
                <h1>Who’s at the desk?</h1>
                <p>This name appears in the sidebar, comments and activity. It stays in your browser.</p>
                <div className="field" style={{ marginTop: 20, maxWidth: 440 }}>
                  <label className="field-label" htmlFor="ob-name">Display name</label>
                  <input id="ob-name" className="input" value={data.profileName} onChange={(event) => setData({ ...data, profileName: event.target.value })} placeholder="Your name" autoFocus />
                  <span className="field-hint">You can change this later in Settings → Profile.</span>
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div className="mono" style={{ color: 'var(--accent)', marginBottom: 14 }}>Workspace / 03</div>
                <h1>Name the place where the work lives.</h1>
                <p>Short and recognizable is better than official and forgettable. You can rename it later.</p>
                <div className="field" style={{ marginTop: 20, maxWidth: 440 }}>
                  <label className="field-label" htmlFor="ob-workspace">Workspace name</label>
                  <input id="ob-workspace" className="input" value={data.workspaceName} onChange={(event) => setData({ ...data, workspaceName: event.target.value })} placeholder="e.g. Northstar Studio" autoFocus />
                  <span className="field-hint">This demo starts with {brand.name} Studio.</span>
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <div className="mono" style={{ color: 'var(--accent)', marginBottom: 14 }}>Purpose / 04</div>
                <h1>What is the workspace for?</h1>
                <p>There is no wrong answer; it changes the language and the starting defaults.</p>
                <div className="choice-grid" style={{ marginTop: 20 }}>
                  {purposes.map(([title, text, Icon]) => (
                    <button key={title as string} className={`choice-card ${data.purpose === title ? 'selected' : ''}`} onClick={() => setData({ ...data, purpose: title as string })}>
                      <strong><Icon size={15} /> {title as string}</strong><span>{text as string}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {step === 4 && (
              <>
                <div className="mono" style={{ color: 'var(--accent)', marginBottom: 14 }}>Team / 05</div>
                <h1>How many people will share it?</h1>
                <p>This is only a preference for the demo; the seeded workspace already has eight members.</p>
                <div className="form-stack" style={{ marginTop: 20 }}>
                  {teamSizes.map((size) => (
                    <button key={size} className={`choice-card ${data.teamSize === size ? 'selected' : ''}`} onClick={() => setData({ ...data, teamSize: size })} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <strong>{size}</strong>{data.teamSize === size && <Check size={15} style={{ color: 'var(--accent)' }} />}
                    </button>
                  ))}
                </div>
              </>
            )}
            {step === 5 && (
              <>
                <div className="mono" style={{ color: 'var(--accent)', marginBottom: 14 }}>Workflow / 06</div>
                <h1>How should work move?</h1>
                <p>Pick the rhythm that feels closest. You can use every view regardless.</p>
                <div className="form-stack" style={{ marginTop: 20 }}>
                  {workflows.map(([title, text, Icon]) => (
                    <button key={title as string} className={`choice-card ${data.workflow === title ? 'selected' : ''}`} onClick={() => setData({ ...data, workflow: title as string })}>
                      <strong><Icon size={15} /> {title as string}</strong><span>{text as string}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {step === 6 && (
              <>
                <div className="mono" style={{ color: 'var(--accent)', marginBottom: 14 }}>Dashboard / 07</div>
                <h1>What should greet you first?</h1>
                <p>Choose any combination. These become your dashboard focus preferences.</p>
                <div className="grid-2" style={{ marginTop: 20 }}>
                  {focuses.map((focus) => (
                    <label key={focus} className={`choice-card ${data.dashboardFocus.includes(focus) ? 'selected' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                      <input type="checkbox" checked={data.dashboardFocus.includes(focus)} onChange={() => toggleFocus(focus)} style={{ accentColor: 'var(--accent)' }} />
                      <strong style={{ display: 'inline' }}>{focus}</strong>
                    </label>
                  ))}
                </div>
              </>
            )}
            {step === 7 && (
              <>
                <div className="mono" style={{ color: 'var(--accent)', marginBottom: 14 }}>Ready / 08</div>
                <h1>The workspace has a shape.</h1>
                <p>Review the choices. Everything can be changed later in Settings.</p>
                <div className="panel" style={{ padding: 18, marginTop: 20 }}>
                  {[
                    ['Profile', data.profileName], ['Workspace', data.workspaceName], ['Purpose', data.purpose], ['Team size', data.teamSize], ['Workflow', data.workflow], ['Dashboard focus', data.dashboardFocus.join(', ')],
                  ].map(([label, value]) => (
                    <div key={label} className="hstack between gap-3" style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 11 }}>
                      <span style={{ color: 'var(--muted)' }}>{label}</span><strong style={{ textAlign: 'right' }}>{value}</strong>
                    </div>
                  ))}
                </div>
                <div className="hstack gap-2" style={{ marginTop: 16, color: 'var(--success)', fontSize: 10 }}><CheckCircle2 size={13} /> Saved to this browser · no account or email required</div>
              </>
            )}
            {error && <div className="field-error" role="alert" style={{ marginTop: 14 }}>{error}</div>}
          </motion.div>
        </div>
        <div className="onboarding-footer">
          <button className="btn btn-ghost" onClick={back} disabled={step === 0}><ArrowLeft /> Back</button>
          <div className="hstack gap-2">
            {[1, 2, 4, 5, 6].includes(step) && <button className="btn btn-ghost btn-sm" onClick={skip}>Skip <SkipForward size={13} /></button>}
            {step < steps.length - 1 ? (
              <button className="btn btn-primary" onClick={next}>{step === 0 ? 'Set up the workspace' : 'Continue'} <ArrowRight /></button>
            ) : (
              <button className="btn btn-primary" onClick={finish}>Open my workspace <Rocket /></button>
            )}
          </div>
        </div>
        <div className="hstack gap-2 center" style={{ marginTop: 10, fontSize: 9, color: 'var(--faint)' }}><LayoutDashboard size={10} /> Your choices persist in LocalStorage</div>
      </main>
    </div>
  )
}
