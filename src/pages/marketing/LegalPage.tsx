import { Link } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const sections = {
  privacy: [
    ['The short version', 'This demo does not send your data to a server. Workspace state is stored in your browser’s LocalStorage so the experience survives a refresh.'],
    ['What is stored', 'Demo session details (a name, email and role), onboarding answers, projects, tasks, customer records, files metadata, notifications, conversations, preferences, theme and subscription selection.'],
    ['What is not stored', 'Passwords, payment card details, government identifiers or any sensitive personal information. The demo account password is compared in the browser and never written to storage.'],
    ['Files', 'File uploads are represented as local metadata. File contents are not transmitted to cloud storage by this application.'],
    ['Removing your data', 'Use Settings → Preferences → Reset demo data, or clear site data in your browser. Both restore the original seeded workspace or remove it entirely.'],
    ['Contact', 'This is a fictional product. For questions about the portfolio project, use the contact form on this site.'],
  ],
  terms: [
    ['The agreement', 'NEXORA is a portfolio demonstration, not a commercial service. By using the demo you accept that the data, features and interfaces are illustrative.'],
    ['No service guarantee', 'The demo is provided as-is, without uptime, support, accuracy or fitness guarantees. Records may be reset and local state may be lost if browser storage is cleared.'],
    ['Simulated features', 'Authentication, billing, invitations, file uploads and admin permissions are frontend simulations. No payment is processed and no production security is claimed.'],
    ['Fictional content', 'Company names, customer stories, testimonials, metrics and team members are invented for the demonstration. Any resemblance to a real organization is coincidental.'],
    ['Acceptable use', 'Use the demo to explore and evaluate the interface. Do not present the simulated billing or authentication as a production system.'],
    ['Open-source dependencies', 'The project uses open-source libraries under their respective licenses. The NEXORA brand and demo content are original to this portfolio project.'],
  ],
} as const

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const title = kind === 'privacy' ? 'Privacy' : 'Terms'
  usePageMeta(title, `${title} information for the NEXORA frontend demo.`)
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / {title}</div>
            <h1>{kind === 'privacy' ? 'Your data stays in the browser.' : 'A demo, described honestly.'}</h1>
            <p>{kind === 'privacy' ? 'A plain-language account of what this frontend demo stores and what it never does.' : 'The terms of a fictional SaaS environment built for portfolio exploration.'}</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">Last updated</span>13 December 2026 · NEXORA demo</aside>
        </div>
      </section>
      <section className="section">
        <div className="container legal-layout">
          <aside className="legal-toc">
            <div className="mono">On this page</div>
            {sections[kind].map(([heading]) => <a href={`#${heading.toLowerCase().replaceAll(' ', '-')}`} key={heading}>{heading}</a>)}
          </aside>
          <article className="prose">
            {sections[kind].map(([heading, text]) => (
              <section key={heading}>
                <h2 id={heading.toLowerCase().replaceAll(' ', '-')}>{heading}</h2>
                <p>{text}</p>
              </section>
            ))}
            <p style={{ marginTop: 30, fontSize: 11, color: 'var(--faint)' }}>This page is illustrative content for a portfolio project and is not legal advice.</p>
          </article>
        </div>
      </section>
    </>
  )
}
