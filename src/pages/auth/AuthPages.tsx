import { zodResolver } from '@hookform/resolvers/zod'
import {
  ArrowLeft, ArrowRight, BadgeCheck, Check, Eye, EyeOff, KeyRound, LockKeyhole, Mail, ShieldCheck, Sparkles, UserRound,
} from 'lucide-react'
import { useState } from 'react'
import { useForm, type FieldValues, type Path, type UseFormRegister } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { brand } from '../../config/brand'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'

function AuthHeading({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <>
      <div className="auth-kicker">{kicker}</div>
      <h1 className="auth-title">{title}</h1>
      <p className="auth-sub">{sub}</p>
    </>
  )
}

function PasswordField<T extends FieldValues>({ id, label, register, error, hint }: { id: Path<T>; label: string; register: UseFormRegister<T>; error?: string; hint?: string }) {
  const [show, setShow] = useState(false)
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>{label}{hint && <span className="field-hint">{hint}</span>}</label>
      <div className="input-group">
        <LockKeyhole className="input-icon" />
        <input id={id} className="input" type={show ? 'text' : 'password'} placeholder="••••••••" {...register(id)} aria-invalid={Boolean(error)} />
        <button type="button" className="input-suffix btn btn-ghost btn-icon btn-sm" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff /> : <Eye />}</button>
      </div>
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}

const loginSchema = z.object({ email: z.string().email('Enter a valid email.'), password: z.string().min(6, 'At least 6 characters.') })
type LoginValues = z.infer<typeof loginSchema>

export function LoginPage() {
  usePageMeta('Sign in', 'Open the NEXORA demo workspace with the documented demo account.')
  const login = useAppStore((state) => state.login)
  const onboarding = useAppStore((state) => state.onboarding)
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) })

  const signIn = (email: string, password: string, remember: boolean) => {
    const result = login(email, password, remember)
    if (!result.ok) { pushToast({ title: 'Could not sign in', text: result.message, tone: 'error' }); return false }
    pushToast({ title: 'Demo session opened', text: result.message, tone: 'success' })
    navigate(onboarding.completed ? '/app/dashboard' : '/onboarding')
    return true
  }

  const onSubmit = async (values: LoginValues) => { await new Promise((r) => setTimeout(r, 350)); signIn(values.email, values.password, true) }

  return (
    <div className="auth-form-wrap">
      <AuthHeading kicker="Welcome back" title="Sign in to NEXORA." sub="Open the demo workspace and pick up where the seeded team left off." />
      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label className="field-label" htmlFor="login-email">Email</label>
          <div className="input-group"><Mail className="input-icon" /><input id="login-email" className="input" type="email" placeholder="you@company.com" {...register('email')} aria-invalid={Boolean(errors.email)} /></div>
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>
        <PasswordField id="password" label="Password" register={register} error={errors.password?.message} />
        <div className="hstack between gap-3 wrap">
          <label className="checkbox"><input type="checkbox" defaultChecked /> Remember this demo session</label>
          <Link to="/forgot-password" style={{ fontSize: 11, fontWeight: 650, color: 'var(--accent)' }}>Forgot password?</Link>
        </div>
        <button className="btn btn-primary btn-lg full" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Opening workspace…' : 'Sign in'} <ArrowRight /></button>
      </form>
      <div className="auth-divider">or use the documented demo</div>
      <div className="demo-access">
        <div className="demo-access-head"><span><Sparkles size={11} style={{ display: 'inline', marginRight: 4 }} /> Demo account</span><span className="badge badge-warning no-dot" style={{ fontSize: 7 }}>Simulated auth</span></div>
        <div className="demo-credentials"><span>Email <b>{brand.demoAccount.email}</b></span><span>Password <b>{brand.demoAccount.password}</b></span></div>
        <button className="btn btn-sm full" onClick={() => signIn(brand.demoAccount.email, brand.demoAccount.password, true)}>Enter as Ayesha <ArrowRight /></button>
      </div>
      <p className="auth-switch">New to the workspace? <Link to="/register">Create a demo account</Link></p>
      <p className="auth-note"><ShieldCheck /> Authentication is simulated for this portfolio demo. No password is stored in LocalStorage and no production security is claimed.</p>
    </div>
  )
}

const registerSchema = z.object({
  name: z.string().min(2, 'Tell us your name.'),
  email: z.string().email('Enter a valid email.'),
  password: z.string().min(8, 'Use at least 8 characters.'),
  confirm: z.string(),
  terms: z.literal(true, { message: 'Accept the demo terms to continue.' }),
}).refine((data) => data.password === data.confirm, { path: ['confirm'], message: 'Passwords do not match.' })
type RegisterValues = z.infer<typeof registerSchema>

export function RegisterPage() {
  usePageMeta('Create account', 'Create a local demo account for the NEXORA workspace.')
  const registerUser = useAppStore((state) => state.register)
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) })
  const password = watch('password') ?? ''
  const strength = Math.min(3, Math.floor(password.length / 3) + (/[A-Z]/.test(password) ? 1 : 0) + (/\d/.test(password) ? 1 : 0))
  const onSubmit = async (values: RegisterValues) => {
    await new Promise((r) => setTimeout(r, 400))
    registerUser(values.name, values.email)
    pushToast({ title: 'Demo account created', text: 'Let’s shape your workspace in a few short steps.', tone: 'success' })
    navigate('/onboarding')
  }
  return (
    <div className="auth-form-wrap">
      <AuthHeading kicker="Start a workspace" title="Create your demo account." sub="No credit card, no backend. Just enough identity to make the workspace yours." />
      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label className="field-label" htmlFor="reg-name">Full name</label>
          <div className="input-group"><UserRound className="input-icon" /><input id="reg-name" className="input" placeholder="Your name" {...register('name')} aria-invalid={Boolean(errors.name)} /></div>
          {errors.name && <span className="field-error">{errors.name.message}</span>}
        </div>
        <div className="field">
          <label className="field-label" htmlFor="reg-email">Work email</label>
          <div className="input-group"><Mail className="input-icon" /><input id="reg-email" className="input" type="email" placeholder="you@company.com" {...register('email')} aria-invalid={Boolean(errors.email)} /></div>
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>
        <PasswordField id="password" label="Password" register={register} error={errors.password?.message} hint="8+ characters" />
        <div className="password-meter" aria-label={`Password strength: ${strength} of 3`}>
          {[0, 1, 2].map((i) => <span key={i} className={i < strength ? (strength === 1 ? 'weak' : 'on') : ''} />)}
        </div>
        <PasswordField id="confirm" label="Confirm password" register={register} error={errors.confirm?.message} />
        <label className="checkbox"><input type="checkbox" {...register('terms')} /> I understand this is a frontend portfolio demo and accept the <Link to="/terms" style={{ textDecoration: 'underline' }}>demo terms</Link>.</label>
        {errors.terms && <span className="field-error" style={{ marginTop: -10 }}>{errors.terms.message}</span>}
        <button className="btn btn-primary btn-lg full" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating workspace…' : 'Create demo account'} <ArrowRight /></button>
      </form>
      <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      <p className="auth-note"><ShieldCheck /> This creates a local demo session only. Use the documented demo account to explore the fully seeded workspace.</p>
    </div>
  )
}

const emailSchema = z.object({ email: z.string().email('Enter a valid email.') })
type EmailValues = z.infer<typeof emailSchema>

export function ForgotPasswordPage() {
  usePageMeta('Forgot password', 'Simulated password recovery for the NEXORA demo.')
  const [sent, setSent] = useState<string | null>(null)
  const { register, handleSubmit, formState: { errors } } = useForm<EmailValues>({ resolver: zodResolver(emailSchema) })
  return (
    <div className="auth-form-wrap">
      <AuthHeading kicker="Password reset" title="Find your way back in." sub="Enter the email on your demo account and we’ll show the simulated reset path." />
      {sent ? (
        <div className="panel" style={{ padding: 20 }}>
          <BadgeCheck size={26} style={{ color: 'var(--success)' }} />
          <h2 style={{ fontSize: 18, marginTop: 12 }}>Reset link simulated.</h2>
          <p style={{ fontSize: 11.5, color: 'var(--muted)', margin: '6px 0 16px' }}>No email was sent to {sent}. In a real product you would receive a time-limited link. Continue to the local reset screen.</p>
          <Link to="/reset-password" className="btn btn-primary full">Continue to reset <ArrowRight /></Link>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit((values) => setSent(values.email))} noValidate>
          <div className="field">
            <label className="field-label" htmlFor="forgot-email">Email</label>
            <div className="input-group"><Mail className="input-icon" /><input id="forgot-email" className="input" type="email" placeholder="you@company.com" {...register('email')} aria-invalid={Boolean(errors.email)} /></div>
            {errors.email && <span className="field-error">{errors.email.message}</span>}
          </div>
          <button className="btn btn-primary btn-lg full" type="submit">Simulate reset link <ArrowRight /></button>
        </form>
      )}
      <p className="auth-switch"><Link to="/login"><ArrowLeft size={11} style={{ display: 'inline' }} /> Back to sign in</Link></p>
    </div>
  )
}

const resetSchema = z.object({ password: z.string().min(8, 'Use at least 8 characters.'), confirm: z.string() }).refine((data) => data.password === data.confirm, { path: ['confirm'], message: 'Passwords do not match.' })
type ResetValues = z.infer<typeof resetSchema>

export function ResetPasswordPage() {
  usePageMeta('Reset password', 'Set a new password in the simulated NEXORA recovery flow.')
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  const { register, handleSubmit, formState: { errors } } = useForm<ResetValues>({ resolver: zodResolver(resetSchema) })
  return (
    <div className="auth-form-wrap">
      <AuthHeading kicker="Almost there" title="Set a new password." sub="This updates only the local demo form. Your documented demo credentials never change." />
      <form className="auth-form" onSubmit={handleSubmit(() => { pushToast({ title: 'Password updated locally', text: 'The reset flow is simulated. Sign in with the demo account.', tone: 'success' }); navigate('/login') })} noValidate>
        <PasswordField id="password" label="New password" register={register} error={errors.password?.message} />
        <PasswordField id="confirm" label="Confirm password" register={register} error={errors.confirm?.message} />
        <button className="btn btn-primary btn-lg full" type="submit">Update demo password <Check /></button>
      </form>
      <p className="auth-switch"><Link to="/login">Return to sign in</Link></p>
    </div>
  )
}

export function VerifyEmailPage() {
  usePageMeta('Verify email', 'Simulated email verification for the NEXORA demo.')
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  return (
    <div className="auth-form-wrap">
      <AuthHeading kicker="One small check" title="Verify your email." sub="A verification step normally keeps an account honest. Here it is a deliberate simulation." />
      <div className="panel" style={{ padding: 22 }}>
        <div className="hstack gap-2"><span className="brand-mark">NX</span><div><strong style={{ fontSize: 12 }}>Check your inbox</strong><p style={{ fontSize: 10, color: 'var(--muted)' }}>We would have sent a six-digit code to your email.</p></div></div>
        <div className="hstack gap-2" style={{ margin: '20px 0' }}>
          {[2, 4, 6, 8, 1, 0].map((digit, index) => <span key={index} className="input" style={{ width: 42, height: 45, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 16, padding: 0 }}>{digit}</span>)}
        </div>
        <div className="mono" style={{ color: 'var(--faint)', marginBottom: 10 }}>Demo code shown for convenience</div>
        <button className="btn btn-primary full" onClick={() => { pushToast({ title: 'Email verified', text: 'Simulated verification complete.', tone: 'success' }); navigate('/auth/success') }}>Verify and continue <ArrowRight /></button>
      </div>
      <p className="auth-switch"><Link to="/login">Use a different account</Link></p>
    </div>
  )
}

export function TwoFactorPage() {
  usePageMeta('Two-factor', 'Simulated two-factor verification for the NEXORA demo.')
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  const [code, setCode] = useState('')
  return (
    <div className="auth-form-wrap">
      <AuthHeading kicker="Security check" title="Two-factor verification." sub="The demo code is 246810. Any six digits will pass, but the honest path is the shown one." />
      <div className="panel" style={{ padding: 22 }}>
        <label className="field-label" htmlFor="twofa-code">Authentication code</label>
        <input id="twofa-code" className="input" inputMode="numeric" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))} placeholder="000000" style={{ fontFamily: 'var(--font-mono)', fontSize: 22, letterSpacing: '.3em', textAlign: 'center', height: 54, marginTop: 5 }} />
        <div className="hstack gap-1" style={{ marginTop: 8, fontSize: 9, color: 'var(--muted)' }}><KeyRound size={11} /> Demo code: <b style={{ color: 'var(--ink)' }}>246810</b></div>
        <button className="btn btn-primary full" style={{ marginTop: 18 }} disabled={code.length !== 6} onClick={() => { pushToast({ title: 'Two-factor check passed', text: 'Simulated security step complete.', tone: 'success' }); navigate('/app/dashboard') }}>Verify and open workspace <ArrowRight /></button>
      </div>
      <p className="auth-switch"><Link to="/login"><ArrowLeft size={11} style={{ display: 'inline' }} /> Back to sign in</Link></p>
    </div>
  )
}

export function AuthSuccessPage() {
  usePageMeta('Auth success', 'The NEXORA demo session is ready.')
  return (
    <div className="auth-form-wrap" style={{ textAlign: 'center' }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--success-wash)', color: 'var(--success)', display: 'grid', placeItems: 'center', margin: '0 auto 20px' }}><Check size={30} /></div>
      <div className="auth-kicker">You’re in</div>
      <h1 className="auth-title">The workspace is ready.</h1>
      <p className="auth-sub" style={{ maxWidth: 340, marginInline: 'auto' }}>Your demo session is active. Explore the seeded projects, tasks, team, customers and reports.</p>
      <Link to="/app/dashboard" className="btn btn-primary btn-lg full" style={{ marginTop: 8 }}>Open dashboard <ArrowRight /></Link>
      <Link to="/onboarding" className="btn btn-ghost full" style={{ marginTop: 8 }}>Preview onboarding flow</Link>
    </div>
  )
}
