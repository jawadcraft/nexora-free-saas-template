import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Building2, Clock, Mail, MapPin, MessageSquare, Phone, Send, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { brand } from '../../config/brand'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useToastStore } from '../../stores/useToastStore'

const schema = z.object({
  name: z.string().min(2, 'Tell us your name.'),
  email: z.string().email('Use a valid email address.'),
  company: z.string().optional(),
  topic: z.string().min(1, 'Choose a topic.'),
  message: z.string().min(20, 'A little more context helps (20+ characters).'),
})
type FormValues = z.infer<typeof schema>

export function ContactPage() {
  usePageMeta('Contact', 'Contact the NEXORA demo project. This form is a simulated frontend experience.')
  const [sent, setSent] = useState<FormValues | null>(null)
  const pushToast = useToastStore((state) => state.push)
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { topic: 'Product question' } })

  const onSubmit = async (values: FormValues) => {
    await new Promise((resolve) => window.setTimeout(resolve, 550))
    setSent(values)
    pushToast({ title: 'Message recorded locally', text: 'This demo does not send email. The confirmation is simulated.', tone: 'success' })
    reset()
  }

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / Contact</div>
            <h1>Start a conversation with the demo.</h1>
            <p>Questions about the architecture, the design decisions or the scope? Write a note. It will be validated and acknowledged locally.</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">A real form, a local result</span>React Hook Form and Zod validate the input. No message leaves your browser.</aside>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2 className="section-title" style={{ fontSize: 30 }}>Where to find us.</h2>
            <p className="contact-note" style={{ marginTop: 9 }}>NEXORA is a fictional product. The contact details below are illustrative parts of the demo identity, not a working support desk.</p>
            {[
              [Mail, 'Email', brand.supportEmail],
              [Phone, 'Phone', brand.phone],
              [MapPin, 'Studio', brand.address],
              [Clock, 'Working rhythm', 'Mon–Fri · 9:00–18:00 PKT'],
              [ShieldCheck, 'Privacy', 'No message data is transmitted or stored by this form.'],
              [MessageSquare, 'For the demo', 'Use the in-app Inbox to explore threaded replies.'],
            ].map(([Icon, title, text]) => {
              const Component = Icon as typeof Mail
              return <div className="contact-detail" key={title as string}><Component /><div><strong>{title as string}</strong><span>{text as string}</span></div></div>
            })}
            <div className="panel" style={{ padding: 16, marginTop: 20 }}>
              <div className="mono" style={{ color: 'var(--accent)' }}>Prefer to look around?</div>
              <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>The demo account opens the complete workspace without a conversation.</p>
              <Link to="/login" className="btn btn-sm btn-primary" style={{ marginTop: 10 }}>Open the demo <ArrowRight /></Link>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {sent && (
              <div className="panel" style={{ padding: 13, marginBottom: 18, borderColor: 'var(--success)', background: 'var(--success-wash)' }} role="status">
                <div className="hstack gap-2" style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--success)' }}><ShieldCheck size={14} /> Message acknowledged locally</div>
                <p style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 3 }}>Thanks, {sent.name}. This is a simulated confirmation; no email was sent.</p>
              </div>
            )}
            <div className="form-grid">
              <div className="field">
                <label className="field-label" htmlFor="contact-name">Name</label>
                <input id="contact-name" className="input" placeholder="Your name" {...register('name')} aria-invalid={Boolean(errors.name)} />
                {errors.name && <span className="field-error">{errors.name.message}</span>}
              </div>
              <div className="field">
                <label className="field-label" htmlFor="contact-email">Email</label>
                <input id="contact-email" className="input" type="email" placeholder="you@company.com" {...register('email')} aria-invalid={Boolean(errors.email)} />
                {errors.email && <span className="field-error">{errors.email.message}</span>}
              </div>
            </div>
            <div className="form-grid">
              <div className="field">
                <label className="field-label" htmlFor="contact-company">Company <span className="field-hint">optional</span></label>
                <input id="contact-company" className="input" placeholder="Where you work" {...register('company')} />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="contact-topic">Topic</label>
                <select id="contact-topic" className="select" {...register('topic')}>
                  <option>Product question</option><option>Design feedback</option><option>Engineering</option><option>Portfolio / hiring</option><option>Something else</option>
                </select>
                {errors.topic && <span className="field-error">{errors.topic.message}</span>}
              </div>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="contact-message">Message</label>
              <textarea id="contact-message" className="textarea" placeholder="What are you curious about?" {...register('message')} aria-invalid={Boolean(errors.message)} />
              {errors.message && <span className="field-error">{errors.message.message}</span>}
            </div>
            <div className="hstack between gap-3 wrap">
              <span className="hstack gap-1" style={{ fontSize: 9, color: 'var(--muted)' }}><Building2 size={11} /> Frontend-only · no message sent</span>
              <button className="btn btn-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending locally…' : 'Send message'} <Send /></button>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
