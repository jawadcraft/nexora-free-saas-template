const generatedVisuals = import.meta.glob('../assets/visuals/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export function visualImageFor(name: string): string | undefined {
  const match = Object.entries(generatedVisuals).find(([path]) =>
    path.endsWith(`/${name}.png`) || path.endsWith(`/${name}.jpg`) || path.endsWith(`/${name}.jpeg`) || path.endsWith(`/${name}.webp`) || path.endsWith(`/${name}.svg`),
  )
  return match?.[1]
}
