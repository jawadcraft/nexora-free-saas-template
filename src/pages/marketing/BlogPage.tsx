import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react'
import { useState } from 'react'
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

function JournalArt({ slug, index, category }: { slug: string; index: number; category: string }) {
  const image = blogImageFor(slug)
  return <div className="journal-art">{image ? <img src={image} alt="" loading="lazy" /> : <CoverArt index={index} label={`NX / ${category.toUpperCase()}`} />}</div>
}

export function BlogPage() {
  usePageMeta('Field notes', 'Essays on work, design systems, product decisions and building honest local-first demos.')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const categories = ['All', ...Array.from(new Set(posts.map((post) => post.category)))]
  const filtered = posts.filter((post) => (category === 'All' || post.category === category) && (!query.trim() || `${post.title} ${post.summary} ${post.author} ${post.category}`.toLowerCase().includes(query.trim().toLowerCase())))
  const [lead, ...rest] = filtered
  return (
    <>
      <section className="journal-hero">
        <div className="container journal-hero-grid">
          <div className="journal-hero-title">
            <span className="journal-kicker">Field notes / Issue 06 / December 2026</span>
            <h1>Ideas worth<br />carrying forward.</h1>
            <p>Essays on work, systems, product decisions and the quiet craft of building a SaaS interface. Written from the NEXORA workspace.</p>
            <div className="journal-hero-meta"><span>{posts.length} essays</span><span>32 min read</span><span>Jawad Iftikhar</span></div>
          </div>
          <div className="journal-cover-collage" aria-hidden="true">
            {posts.slice(0, 3).map((post, index) => (
              <div className={`journal-cover-card cover-${index}`} key={post.slug}><JournalArt slug={post.slug} index={index} category={post.category} /><span>{post.category}</span></div>
            ))}
            <span className="journal-cover-stamp">NX / FIELD NOTES</span>
            <span className="journal-cover-caption">Six notes on making the work legible.</span>
          </div>
        </div>
      </section>

      <div className="journal-toolbar-wrap">
        <div className="container journal-toolbar">
          <div className="journal-filters" role="group" aria-label="Filter journal by category">
            {categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="journal-search"><Search size={14} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the journal…" aria-label="Search the journal" /></div>
        </div>
      </div>

      <section className="journal-body">
        <div className="container journal-layout">
          <aside className="journal-sidebar">
            <span className="ref-mini-label">In this issue</span>
            <ol>{posts.map((post, index) => <li key={post.slug}><Link to={`/blog/${post.slug}`}><span>0{index + 1}</span>{post.title}</Link></li>)}</ol>
            <div className="journal-side-card">
              <span className="mono">From the workspace</span>
              <h3>Read the essay. Then open the product.</h3>
              <p>The notes come from the same demo you can explore: projects, customers, analytics and a full admin surface.</p>
              <div className="hstack gap-1 wrap"><Link to="/login" className="btn btn-sm btn-primary">Open demo</Link><Link to="/download" className="btn btn-sm">Download</Link></div>
            </div>
          </aside>

          <div className="journal-entries">
            {filtered.length === 0 ? (
              <div className="journal-empty"><span className="mono">No results</span><h2>Nothing matches that search.</h2><p>Try a shorter term or another category. The full issue has six essays.</p><button className="btn btn-sm" onClick={() => { setQuery(''); setCategory('All') }}>Clear filters</button></div>
            ) : (
              <>
                <article className="journal-feature">
                  <Link to={`/blog/${lead.slug}`} className="journal-feature-art"><JournalArt slug={lead.slug} index={0} category={lead.category} /><span>Cover story</span></Link>
                  <div className="journal-feature-copy">
                    <span className="mono">01 / {lead.category} / {lead.read}</span>
                    <h2><Link to={`/blog/${lead.slug}`}>{lead.title}</Link></h2>
                    <p>{lead.summary}</p>
                    <div className="journal-feature-foot">
                      <span className="hstack gap-2"><Avatar name={lead.author} size="sm" /><span><strong>{lead.author}</strong><span>{lead.date}</span></span></span>
                      <Link to={`/blog/${lead.slug}`} className="ref-text-link">Read essay <ArrowRight size={13} /></Link>
                    </div>
                  </div>
                </article>

                <div className="journal-list">
                  {rest.map((post, index) => (
                    <article className="journal-entry" key={post.slug}>
                      <span className="journal-entry-num">0{index + 2}</span>
                      <Link to={`/blog/${post.slug}`} className="journal-entry-art"><JournalArt slug={post.slug} index={index + 1} category={post.category} /></Link>
                      <div className="journal-entry-copy">
                        <span className="mono">{post.category} · {post.read}</span>
                        <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
                        <p>{post.summary}</p>
                        <span className="journal-entry-meta">{post.date} · {post.author}</span>
                      </div>
                      <Link to={`/blog/${post.slug}`} className="journal-entry-arrow" aria-label={`Read ${post.title}`}><ArrowUpRight size={15} /></Link>
                    </article>
                  ))}
                </div>
              </>
            )}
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
