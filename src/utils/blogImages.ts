const generatedCovers = import.meta.glob('../assets/blog/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export function blogImageFor(slug: string): string | undefined {
  const match = Object.entries(generatedCovers).find(([path]) => path.endsWith(`/${slug}.png`) || path.endsWith(`/${slug}.jpg`) || path.endsWith(`/${slug}.jpeg`) || path.endsWith(`/${slug}.webp`) || path.endsWith(`/${slug}.svg`))
  return match?.[1]
}
