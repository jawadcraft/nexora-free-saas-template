export function CoverArt({ index = 0, label = 'NX / FIELD NOTE' }: { index?: number; label?: string }) {
  const accents = ['var(--accent)', 'var(--teal)', 'var(--warning)', 'var(--danger)', 'var(--info)']
  return (
    <div className="blog-cover" style={{ background: 'var(--surface-2)' }} aria-hidden="true">
      <div className="cover-grid" />
      <div className="cover-orb" style={{ background: `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${accents[index % accents.length]} 60%, white), ${accents[index % accents.length]})`, left: `${18 + (index % 3) * 18}%`, right: 'auto' }} />
      <div className="cover-line" style={{ width: `${30 + (index % 4) * 12}%` }} />
      <div className="cover-code">{label}</div>
    </div>
  )
}
