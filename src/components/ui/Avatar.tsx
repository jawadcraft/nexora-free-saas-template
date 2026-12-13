import type { CSSProperties } from 'react'

type AvatarProps = {
  name: string
  initials?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const palette = [
  ['#e6e2d9', '#3f3e39'],
  ['#e5ece3', '#4f6b53'],
  ['#f2e9da', '#8a6532'],
  ['#f3e3e0', '#92423d'],
  ['#e5ebef', '#536b80'],
  ['#e8ebe6', '#5e7063'],
  ['#eae5dc', '#6e5f4b'],
  ['#e9e7df', '#55534b'],
]

const initialOf = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

export function Avatar({ name, initials, size = 'md', className = '' }: AvatarProps) {
  const index = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % palette.length
  const [bg, fg] = palette[index]
  return (
    <span
      className={`avatar ${size === 'sm' ? 'avatar-sm' : size === 'lg' ? 'avatar-lg' : size === 'xl' ? 'avatar-xl' : ''} ${className}`}
      style={{ '--avatar-bg': bg, '--avatar-fg': fg } as CSSProperties}
      title={name}
      aria-label={name}
    >
      {initials ?? initialOf(name)}
    </span>
  )
}

export function AvatarStack({ names, max = 3 }: { names: string[]; max?: number }) {
  return (
    <div className="avatar-stack">
      {names.slice(0, max).map((name) => (
        <Avatar key={name} name={name} size="sm" />
      ))}
      {names.length > max && <span className="avatar avatar-sm" style={{ background: 'var(--surface-3)', color: 'var(--muted)' }}>+{names.length - max}</span>}
    </div>
  )
}
