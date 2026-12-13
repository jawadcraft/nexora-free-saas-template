import { ArrowLeft, ArrowRight } from 'lucide-react'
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
        <div className="container blog-grid">
          {posts.map((post, index) => (
            <article className="blog-card" key={post.slug}>
              <PostCover slug={post.slug} index={index} category={post.category} />
              <div className="blog-card-body">
                <span className="mono">{post.category} · {post.read}</span>
                <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <p>{post.summary}</p>
                <div className="blog-card-foot"><span>{post.date}</span><span>{post.author}</span></div>
              </div>
            </article>
          ))}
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
