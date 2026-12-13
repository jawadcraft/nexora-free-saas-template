import {
  ArrowRight, Download, Laptop, Monitor, Moon, RotateCcw, Smartphone, Sun, Trash2, UserRound,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { settingsNav } from '../../../config/navigation'
import { useAppStore } from '../../../stores/useAppStore'
import { useToastStore } from '../../../stores/useToastStore'
import { Avatar } from '../../../components/ui/Avatar'
import { ConfirmDialog } from '../../../components/ui/Modal'

function Section({ title, sub, action, children, danger }: { title: string; sub?: string; action?: ReactNode; children: ReactNode; danger?: boolean }) {
  return (
    <section className={`card settings-section ${danger ? 'danger-zone' : ''}`} style={danger ? { borderColor: 'color-mix(in srgb, var(--danger) 30%, var(--border))' } : undefined}>
      <div className="settings-section-head"><div><h2 style={danger ? { color: 'var(--danger)' } : undefined}>{title}</h2>{sub && <p>{sub}</p>}</div>{action}</div>
      {children}
    </section>
  )
}

function ToggleRow({ title, text, checked, onChange }: { title: string; text: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <div className="setting-row">
      <div className="setting-row-main"><strong>{title}</strong><span>{text}</span></div>
      <label className="switch"><input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} aria-label={title} /><span className="switch-track" /></label>
    </div>
  )
}

export function SettingsIndexPage() {
  return (
    <>
      <Section title="Workspace settings" sub="Everything here writes to the local demo store.">
        <div className="grid-2">
          {settingsNav.slice(1).map((item) => (
            <Link to={item.to} key={item.to} className="panel-flat" style={{ padding: 13, display: 'flex', gap: 10, alignItems: 'center' }}>
              <span className="icon-box" style={{ width: 29, height: 29, border: '1px solid var(--border)', borderRadius: 6, display: 'grid', placeItems: 'center', color: 'var(--accent)' }}><item.icon size={14} /></span>
              <span style={{ flex: 1 }}><strong style={{ display: 'block', fontSize: 10.5 }}>{item.label}</strong><span style={{ fontSize: 8.5, color: 'var(--muted)' }}>Open settings</span></span>
              <ArrowRight size={12} style={{ color: 'var(--faint)' }} />
            </Link>
          ))}
        </div>
      </Section>
      <Section title="Demo environment" sub="A quick reminder before you change anything.">
        <div className="hstack gap-2 wrap"><span className="badge badge-warning">Simulated</span><span className="badge badge-outline no-dot">LocalStorage</span><span className="badge badge-outline no-dot">No backend</span></div>
        <p style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 10, lineHeight: 1.6 }}>Authentication, billing, invitations and admin permissions are portfolio simulations. Nothing is charged, emailed or stored on a server. Use Reset demo data in Preferences to restore the seeded workspace.</p>
      </Section>
    </>
  )
}

export function ProfileSettingsPage() {
  const { session, teamMembers, updateProfile } = useAppStore()
  const member = teamMembers.find((item) => item.id === session?.userId) ?? teamMembers[0]
  const pushToast = useToastStore((state) => state.push)
  const [form, setForm] = useState({ name: member.name, title: member.title, bio: member.bio ?? '', timezone: member.timezone, language: member.language })
  const save = () => { updateProfile(form); pushToast({ title: 'Profile updated', text: 'Your name, title and preferences are saved locally.', tone: 'success' }) }
  return (
    <>
      <Section title="Public profile" sub="How you appear in the demo workspace." action={<button className="btn btn-sm btn-primary" onClick={save}>Save profile</button>}>
        <div className="profile-head" style={{ marginBottom: 18 }}>
          <div className="avatar-edit"><Avatar name={form.name} size="xl" /><span className="edit-mark"><UserRound /></span></div>
          <div className="meta"><strong>{form.name}</strong><span>{form.title} · {session?.role ?? member.role}</span><span style={{ display: 'block', fontSize: 9, color: 'var(--faint)', marginTop: 2 }}>Initials avatar · no image upload needed</span></div>
        </div>
        <div className="form-grid">
          <div className="field"><label className="field-label" htmlFor="profile-name">Name</label><input id="profile-name" className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div>
          <div className="field"><label className="field-label" htmlFor="profile-email">Email <span className="field-hint">display only</span></label><input id="profile-email" className="input" value={session?.email ?? member.email} readOnly /></div>
        </div>
        <div className="form-grid" style={{ marginTop: 14 }}>
          <div className="field"><label className="field-label" htmlFor="profile-title">Job title</label><input id="profile-title" className="input" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></div>
          <div className="field"><label className="field-label" htmlFor="profile-timezone">Timezone</label><select id="profile-timezone" className="select" value={form.timezone} onChange={(event) => setForm({ ...form, timezone: event.target.value })}>{['Asia/Karachi', 'Europe/London', 'Europe/Oslo', 'America/New_York', 'Asia/Singapore', 'UTC'].map((item) => <option key={item}>{item}</option>)}</select></div>
        </div>
        <div className="form-grid" style={{ marginTop: 14 }}>
          <div className="field"><label className="field-label" htmlFor="profile-language">Language</label><select id="profile-language" className="select" value={form.language} onChange={(event) => setForm({ ...form, language: event.target.value })}><option>English (US)</option><option>English (UK)</option><option>اردو</option><option>Norsk</option></select></div>
          <div className="field"><label className="field-label">Workspace role</label><div className="panel-flat" style={{ padding: '9px 12px', fontSize: 11 }}>{session?.role ?? member.role} · simulated</div></div>
        </div>
        <div className="field" style={{ marginTop: 14 }}><label className="field-label" htmlFor="profile-bio">Bio</label><textarea id="profile-bio" className="textarea" value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} placeholder="A short note about how you work…" /></div>
      </Section>
      <Section title="Avatar" sub="This demo uses initials and a deterministic color, so it stays fast and needs no image hosting.">
        <div className="hstack gap-3 wrap"><Avatar name={form.name} size="lg" /><Avatar name={form.name} /><Avatar name={form.name} size="sm" /><span style={{ fontSize: 10, color: 'var(--muted)' }}>The same person always gets the same color in this session.</span></div>
      </Section>
    </>
  )
}

export function AccountSettingsPage() {
  const { session, logout } = useAppStore()
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  const [confirmDelete, setConfirmDelete] = useState(false)
  return (
    <>
      <Section title="Account" sub="Identity, sessions and the limits of a simulated sign-in.">
        <div className="setting-row"><div className="setting-row-main"><strong>Sign-in email</strong><span>{session?.email ?? 'demo@nexora.app'}</span></div><button className="btn btn-sm" onClick={() => pushToast({ title: 'Email change simulated', text: 'This demo does not send verification mail.', tone: 'info' })}>Change</button></div>
        <div className="setting-row"><div className="setting-row-main"><strong>Authentication</strong><span>Password sign-in · simulated demo session</span></div><span className="badge badge-warning">Demo</span></div>
        <div className="setting-row"><div className="setting-row-main"><strong>Member since</strong><span>Seeded account · December 2026</span></div><span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--muted)' }}>DEMO-0001</span></div>
      </Section>
      <Section title="Active sessions" sub="A frontend demo cannot revoke real sessions. These controls show the intended interface.">
        {[[Laptop, 'This browser', 'Karachi, PK · current session'], [Smartphone, 'Mobile preview', 'Last active 2 days ago · simulated'], [Monitor, 'Desktop app', 'Last active 8 days ago · simulated']].map(([Icon, title, text], index) => {
          const Component = Icon as typeof Laptop
          return <div className="security-session" key={title as string}><Component /><div className="meta"><strong>{title as string}</strong><span>{text as string}</span></div>{index === 0 ? <span className="badge badge-success">Current</span> : <button className="btn btn-ghost btn-sm" onClick={() => pushToast({ title: 'Session revoked (simulated)', tone: 'success' })}>Revoke</button>}</div>
        })}
      </Section>
      <Section title="Delete account" sub="This demo removes the local session and returns you to the marketing site." danger>
        <button className="btn btn-danger btn-sm" onClick={() => setConfirmDelete(true)}><Trash2 /> Delete demo account</button>
      </Section>
      <ConfirmDialog open={confirmDelete} onClose={() => setConfirmDelete(false)} onConfirm={() => { logout(); navigate('/') }} title="Delete the demo account?" body="This clears the local session. Workspace data remains in LocalStorage until you reset demo data in Preferences." confirmLabel="Delete account" danger />
    </>
  )
}

export function WorkspaceSettingsPage() {
  const { workspaceSettings, updateWorkspaceSettings } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [form, setForm] = useState(workspaceSettings)
  return (
    <Section title="Workspace" sub="The shared identity and defaults for this demo workspace." action={<button className="btn btn-sm btn-primary" onClick={() => { updateWorkspaceSettings(form); pushToast({ title: 'Workspace updated', tone: 'success' }) }}>Save workspace</button>}>
      <div className="hstack gap-3" style={{ marginBottom: 17 }}><span className="brand-mark" style={{ width: 48, height: 48, fontSize: 17, borderRadius: 11 }}>{form.logo}</span><div><strong style={{ fontSize: 13 }}>{form.name}</strong><div style={{ fontSize: 10, color: 'var(--muted)' }}>Workspace logo uses initials</div></div></div>
      <div className="form-grid">
        <div className="field"><label className="field-label" htmlFor="ws-name">Workspace name</label><input id="ws-name" className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div>
        <div className="field"><label className="field-label" htmlFor="ws-logo">Logo initials</label><input id="ws-logo" className="input" maxLength={3} value={form.logo} onChange={(event) => setForm({ ...form, logo: event.target.value.toUpperCase() })} /></div>
      </div>
      <div className="field" style={{ marginTop: 14 }}><label className="field-label" htmlFor="ws-desc">Description</label><textarea id="ws-desc" className="textarea" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></div>
      <div className="form-grid" style={{ marginTop: 14 }}>
        <div className="field"><label className="field-label" htmlFor="ws-visibility">Default project visibility</label><select id="ws-visibility" className="select" value={form.defaultProjectVisibility} onChange={(event) => setForm({ ...form, defaultProjectVisibility: event.target.value as typeof form.defaultProjectVisibility })}><option>Workspace</option><option>Private</option></select></div>
        <div className="field"><label className="field-label" htmlFor="ws-week">Week starts on</label><select id="ws-week" className="select" value={form.weekStartsOn} onChange={(event) => setForm({ ...form, weekStartsOn: event.target.value as typeof form.weekStartsOn })}><option>Monday</option><option>Sunday</option></select></div>
      </div>
    </Section>
  )
}

export function TeamSettingsPage() {
  const { teamMembers } = useAppStore()
  return (
    <>
      <Section title="Team & roles" sub="A simulated permission model for the demo. It changes the interface, not real access." action={<Link to="/app/team" className="btn btn-sm">Open team directory</Link>}>
        <div className="table-wrap"><table className="table"><thead><tr><th>Member</th><th>Role</th><th>Access areas</th><th>Status</th></tr></thead><tbody>{teamMembers.map((member) => <tr key={member.id}><td><div className="hstack gap-2"><Avatar name={member.name} size="sm" /><div><div className="cell-main">{member.name}</div><div className="cell-sub">{member.title}</div></div></div></td><td><span className={`badge ${member.role === 'Owner' ? 'badge-accent' : 'badge-outline'} no-dot`}>{member.role}</span></td><td><div className="hstack gap-1 wrap">{member.permissions.slice(0, 3).map((permission) => <span className="chip" key={permission}>{permission}</span>)}</div></td><td><span className={`badge ${member.invited ? 'badge-warning' : member.status === 'online' ? 'badge-success' : 'badge-outline'}`}>{member.invited ? 'Invited' : member.status}</span></td></tr>)}</tbody></table></div>
      </Section>
      <Section title="Role matrix" sub="What each role is intended to see in this demo.">
        {[['Owner', 'Everything: workspace, billing, admin, team'], ['Admin', 'Projects, team, reports, admin surfaces'], ['Manager', 'Projects, reports, files, team view'], ['Member', 'Projects, tasks, customers, inbox'], ['Viewer', 'Read-only project and report views']].map(([role, text]) => <div className="setting-row" key={role}><div className="setting-row-main"><strong>{role}</strong><span>{text}</span></div><span className="badge badge-outline no-dot">Simulated</span></div>)}
      </Section>
    </>
  )
}

export function NotificationSettingsPage() {
  const { preferences, updatePreferences } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const set = (key: keyof typeof preferences, value: boolean) => { updatePreferences({ [key]: value }); pushToast({ title: 'Preference saved', text: 'Notification settings persist in this browser.', tone: 'success' }) }
  return (
    <>
      <Section title="Notifications" sub="What this demo would tell you about, if it sent anything anywhere.">
        <ToggleRow title="Email digest" text="A daily summary of project and task changes." checked={preferences.emailDigest} onChange={(value) => set('emailDigest', value)} />
        <ToggleRow title="Project alerts" text="Status changes, milestones and project mentions." checked={preferences.projectAlerts} onChange={(value) => set('projectAlerts', value)} />
        <ToggleRow title="Task reminders" text="Due dates, assignments and review requests." checked={preferences.taskReminders} onChange={(value) => set('taskReminders', value)} />
        <ToggleRow title="Weekly summary" text="A Monday digest of delivery and team activity." checked={preferences.weeklySummary} onChange={(value) => set('weeklySummary', value)} />
        <ToggleRow title="Product updates" text="Occasional notes about the fictional product." checked={preferences.productUpdates} onChange={(value) => set('productUpdates', value)} />
      </Section>
      <Section title="In-app notifications" sub="These preferences affect the notification center interface in the demo.">
        <div className="hstack gap-2 wrap"><span className="badge badge-accent no-dot">Tasks</span><span className="badge badge-info no-dot">Projects</span><span className="badge badge-warning no-dot">Team</span><span className="badge badge-success no-dot">Billing</span><span className="badge badge-outline no-dot">System</span></div>
        <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: 9 }}>No email or push service is connected. Toggles persist locally and are shown honestly as preferences.</p>
      </Section>
    </>
  )
}

export function AppearanceSettingsPage() {
  const { preferences, setTheme, updatePreferences } = useAppStore()
  const themes = [
    { id: 'light', label: 'Light', desc: 'Paper surfaces, deep ink', icon: Sun },
    { id: 'dark', label: 'Dark', desc: 'Low-light workspace', icon: Moon },
    { id: 'system', label: 'System', desc: 'Follow the device', icon: Monitor },
  ] as const
  return (
    <>
      <Section title="Appearance" sub="A theme is a designed mode, not an inverted filter. Choose what fits the room.">
        <div className="theme-choice-grid">
          {themes.map((item) => (
            <button key={item.id} className={`theme-choice ${preferences.theme === item.id ? 'active' : ''}`} onClick={() => setTheme(item.id)} aria-pressed={preferences.theme === item.id}>
              <div className={`theme-swatch ${item.id === 'dark' ? 'dark' : ''}`} style={item.id === 'dark' ? { background: '#101218', borderColor: '#303645' } : item.id === 'system' ? { background: 'linear-gradient(90deg,#fff 50%,#101218 50%)' } : undefined}>
                <div className="sw-side" style={item.id === 'dark' ? { background: '#191d27', borderColor: '#303645' } : item.id === 'system' ? { background: '#f2f3f7' } : undefined} />
                <div className="sw-main"><span className="sw-line" /><span className="sw-line accent" /><span className="sw-line" style={{ width: '45%' }} /></div>
              </div>
              <strong><item.icon size={11} style={{ display: 'inline', marginRight: 4 }} />{item.label}</strong><span>{item.desc}</span>
            </button>
          ))}
        </div>
      </Section>
      <Section title="Interface density" sub="Comfortable is the default; compact tightens tables and list rows.">
        <div className="setting-row"><div className="setting-row-main"><strong>Density</strong><span>Affects the workspace shell and data surfaces.</span></div><div className="segmented"><button className={preferences.density === 'comfortable' ? 'active' : ''} onClick={() => updatePreferences({ density: 'comfortable' })}>Comfortable</button><button className={preferences.density === 'compact' ? 'active' : ''} onClick={() => updatePreferences({ density: 'compact' })}>Compact</button></div></div>
        <ToggleRow title="Collapse the sidebar" text="Keep more room for the working surface." checked={preferences.sidebarCollapsed} onChange={(value) => updatePreferences({ sidebarCollapsed: value })} />
      </Section>
    </>
  )
}

export function SecuritySettingsPage() {
  const { session, logout, resetDemoData } = useAppStore()
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  const [twoFactor, setTwoFactor] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '' })
  return (
    <>
      <Section title="Password" sub="Simulated only. The demo credentials never change; no password is stored.">
        <div className="form-grid"><div className="field"><label className="field-label" htmlFor="sec-current">Current password</label><input id="sec-current" type="password" className="input" value={passwordForm.current} onChange={(event) => setPasswordForm({ ...passwordForm, current: event.target.value })} placeholder="••••••••" /></div><div className="field"><label className="field-label" htmlFor="sec-next">New password</label><input id="sec-next" type="password" className="input" value={passwordForm.next} onChange={(event) => setPasswordForm({ ...passwordForm, next: event.target.value })} placeholder="8+ characters" /></div></div>
        <button className="btn btn-sm btn-primary" style={{ marginTop: 13 }} onClick={() => { pushToast({ title: 'Password change simulated', text: 'No credential was stored or changed.', tone: 'info' }); setPasswordForm({ current: '', next: '' }) }}>Update password</button>
      </Section>
      <Section title="Two-factor authentication" sub="The demo 2FA screen exists at /two-factor. This toggle is an interface preference.">
        <ToggleRow title="Require a second factor" text="Show the 2FA step in the demo sign-in flow." checked={twoFactor} onChange={setTwoFactor} />
      </Section>
      <Section title="Session & safety" sub="Useful demo actions, clearly labeled.">
        <div className="setting-row"><div className="setting-row-main"><strong>Current session</strong><span>{session?.email ?? 'demo@nexora.app'} · browser LocalStorage</span></div><span className="badge badge-success">Active</span></div>
        <div className="hstack gap-2 wrap" style={{ marginTop: 12 }}><button className="btn btn-sm" onClick={() => { logout(); navigate('/login') }}>Sign out</button><button className="btn btn-sm btn-danger" onClick={() => { resetDemoData(); navigate('/login') }}>Reset demo data</button></div>
      </Section>
    </>
  )
}

export function PreferencesSettingsPage() {
  const { preferences, updatePreferences, resetDemoData } = useAppStore()
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  const [confirm, setConfirm] = useState(false)
  const exportData = () => {
    const raw = localStorage.getItem('nexora-demo-v2') ?? '{}'
    const url = URL.createObjectURL(new Blob([raw], { type: 'application/json' }))
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'nexora-demo-data.json'; anchor.click(); URL.revokeObjectURL(url)
    pushToast({ title: 'Demo data exported', text: 'A JSON snapshot of local state was downloaded.', tone: 'success' })
  }
  return (
    <>
      <Section title="Preferences" sub="Small choices that change how the demo feels.">
        <div className="setting-row"><div className="setting-row-main"><strong>Sidebar</strong><span>Start collapsed for a wider working area.</span></div><label className="switch"><input type="checkbox" checked={preferences.sidebarCollapsed} onChange={(event) => updatePreferences({ sidebarCollapsed: event.target.checked })} aria-label="Collapse sidebar" /><span className="switch-track" /></label></div>
        <div className="setting-row"><div className="setting-row-main"><strong>Density</strong><span>Comfortable spacing or a tighter data view.</span></div><div className="segmented"><button className={preferences.density === 'comfortable' ? 'active' : ''} onClick={() => updatePreferences({ density: 'comfortable' })}>Comfortable</button><button className={preferences.density === 'compact' ? 'active' : ''} onClick={() => updatePreferences({ density: 'compact' })}>Compact</button></div></div>
        <div className="setting-row"><div className="setting-row-main"><strong>Theme</strong><span>Currently {preferences.theme}.</span></div><Link to="/app/settings/appearance" className="btn btn-sm">Change</Link></div>
      </Section>
      <Section title="Demo data" sub="Everything lives in this browser. Export it, or return to the seeded workspace.">
        <div className="hstack gap-2 wrap"><button className="btn btn-sm" onClick={exportData}><Download /> Export local data</button><button className="btn btn-sm btn-danger" onClick={() => setConfirm(true)}><RotateCcw /> Reset demo data</button></div>
        <p style={{ fontSize: 9.5, color: 'var(--muted)', marginTop: 9 }}>Reset clears the session and restores the original seed: 8 projects, 35 tasks, 8 teammates, 15 customers and the full demo configuration.</p>
      </Section>
      <Section title="About this demo" sub="The honest version.">
        <div className="grid-2">{[['Stack', 'React 19 · TypeScript · Vite'], ['Styling', 'Custom CSS + CSS variables'], ['State', 'Zustand + LocalStorage'], ['Charts', 'Recharts'], ['Motion', 'Framer Motion'], ['Icons', 'Lucide React']].map(([label, value]) => <div className="panel-flat" key={label} style={{ padding: 11 }}><div className="mono" style={{ color: 'var(--faint)' }}>{label}</div><div style={{ fontSize: 10.5, marginTop: 3 }}>{value}</div></div>)}</div>
      </Section>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={() => { resetDemoData(); navigate('/login') }} title="Reset the entire demo?" body="Projects, tasks, customers, files, notifications, conversations, settings and theme will return to the original seed. The demo session will end." confirmLabel="Reset everything" danger />
    </>
  )
}
