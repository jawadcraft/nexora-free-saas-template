import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { postBySlug, posts } from '../../config/content'
import { usePageMeta } from '../../hooks/usePageMeta'
import { blogImageFor } from '../../utils/blogImages'
import { Avatar } from '../../components/ui/Avatar'
import { CoverArt } from '../../components/marketing/CoverArt'
import { CtaBand } from '../../components/marketing/CtaBand'

function PostCover({ slug, index, category }: { slug: string; index: number; category: string }) {
  const image = blogImageFor(slug)
  if (image) return <div className="blog-cover"><img className="blog-cover-img" src={image} alt="" loading="lazy" /></div>
  return <CoverArt index={index} label={`NX / ${category.toUpperCase()}`} />
}

export function BlogPage() {
  usePageMeta('Field notes', 'Essays on work, design systems, product decisions and building honest local-first demos.')
  const [lead, ...rest] = posts
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / Field notes</div>
            <h1>Notes from building the workspace.</h1>
            <p>Short essays on context, dashboards, CRM memory, empty states and the engineering choices behind this demo.</p>
          </div>
          <aside className="page-hero-aside"><span className="mono">The journal</span>Written for the NEXORA portfolio narrative. Six entries, no filler feed.</aside>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <article className="blog-lead">
            <div className="blog-lead-media">
              <PostCover slug={lead.slug} index={0} category={lead.category} />
              <div className="blog-lead-label"><span>Featured field note</span><span>{lead.category}</span></div>
            </div>
            <div className="blog-lead-copy">
              <div className="hstack gap-2 wrap" style={{ marginBottom: 16 }}><span className="mono" style={{ color: 'var(--accent)' }}>01 / The argument</span><span className="mono" style={{ color: 'var(--faint)' }}>{lead.read} read</span></div>
              <h2><Link to={`/blog/${lead.slug}`}>{lead.title}</Link></h2>
              <p>{lead.summary}</p>
              <div className="blog-lead-foot">
                <span className="hstack gap-2"><Avatar name={lead.author} size="sm" /><span><strong>{lead.author}</strong><span>{lead.date}</span></span></span>
                <Link to={`/blog/${lead.slug}`} className="ref-text-link">Read the note <ArrowRight size={13} /></Link>
              </div>
            </div>
          </article>

          <div className="blog-index-head"><div><span className="ref-mini-label">Continue reading</span><h2>More field notes.</h2></div><span className="blog-index-count">{rest.length} entries · updated for the template</span></div>
          <div className="blog-grid blog-grid-2">
            {rest.map((post, index) => (
              <article className="blog-card blog-card-rich" key={post.slug}>
                <div className="blog-card-media">
                  <PostCover slug={post.slug} index={index + 1} category={post.category} />
                  <span className="blog-card-cat">{post.category}</span>
                  <Link to={`/blog/${post.slug}`} className="blog-card-hover" aria-label={`Read ${post.title}`}>Read the note <ArrowUpRight size={14} /></Link>
                </div>
                <div className="blog-card-body">
                  <div className="hstack between gap-2" style={{ marginBottom: 7 }}><span className="mono" style={{ color: 'var(--faint)' }}>0{index + 2} / {post.category}</span><span className="hstack gap-1" style={{ fontSize: 8.5, color: 'var(--muted)' }}><Clock3 size={10} /> {post.read}</span></div>
                  <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p>{post.summary}</p>
                  <div className="blog-card-foot"><span className="hstack gap-1"><Avatar name={post.author} size="sm" /> {post.author}</span><span>{post.date}</span></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="The product is the longer essay." text="If the notes are interesting, the demo is where the argument becomes an interface." />
    </>
  )
}

export function BlogDetailPage() {
  const { slug } = useParams()
  const post = slug ? postBySlug(slug) : undefined
  const image = slug ? blogImageFor(slug) : undefined
  usePageMeta(post?.title ?? 'Field notes', post?.summary)
  if (!post) return <Navigate to="/blog" replace />
  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 2)
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <div className="breadcrumb-line"><Link to="/">Home</Link> / <Link to="/blog">Field notes</Link> / {post.category}</div>
            <h1 style={{ maxWidth: 900 }}>{post.title}</h1>
            <p>{post.summary}</p>
            <div className="article-meta" style={{ marginTop: 18, marginBottom: 0 }}>
              <Avatar name={post.author} size="sm" /><span>{post.author}</span><span>·</span><span>{post.date}</span><span>·</span><span>{post.read} read</span>
            </div>
          </div>
          <aside className="page-hero-aside"><span className="mono">{post.category}</span>An entry in the NEXORA field notes, a fictional editorial voice for this portfolio project.</aside>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {image && <div className="blog-hero-cover"><img src={image} alt="" /></div>}
          <div className="article-layout">
          <article className="prose">
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 21, letterSpacing: '-.025em', color: 'var(--ink)', lineHeight: 1.4 }}>{post.summary}</p>
            {post.body.map((paragraph) => <p key={paragraph.slice(0, 20)}>{paragraph}</p>)}
            <blockquote>The useful question is not “what can this screen show?” It is “what can this person do next?”</blockquote>
            <p>That is the test we keep returning to across the product. It shapes the navigation, the empty states, the density of the tables, and the decision to make the demo honest about its own boundaries.</p>
            <div className="hstack gap-2 wrap" style={{ marginTop: 24 }}>
              {['Workspace', 'Product design', 'Local-first'].map((tag) => <span className="tag" key={tag}>{tag}</span>)}
            </div>
          </article>
          <aside className="article-aside">
            <div className="mono">In this note</div>
            <p>Written by {post.author} for the NEXORA demo journal.</p>
            <p>Published {post.date} · {post.read} read</p>
            <div className="divider" style={{ margin: '15px 0' }} />
            <div className="mono">Related</div>
            {related.map((item) => <p key={item.slug}><Link to={`/blog/${item.slug}`} style={{ color: 'var(--ink)', fontWeight: 600 }}>{item.title}</Link></p>)}
            <Link to="/blog" className="btn btn-sm" style={{ marginTop: 12 }}><ArrowLeft /> All notes</Link>
          </aside>
        </div>
        </div>
      </section>
      <section className="section section-rule">
        <div className="container">
          <div className="section-head"><div><div className="section-index">Continue</div><h2 className="section-title">Two more notes.</h2></div><Link to="/blog" className="section-link">All field notes <ArrowRight /></Link></div>
          <div className="blog-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {related.map((item, index) => (
              <article className="blog-card" key={item.slug}>
                <PostCover slug={item.slug} index={index + 2} category={item.category} />
                <div className="blog-card-body"><span className="mono">{item.category}</span><h3><Link to={`/blog/${item.slug}`}>{item.title}</Link></h3><p>{item.summary}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
