#!/usr/bin/env node
/**
 * Generate the NEXORA blog artwork with OpenRouter's Image API.
 *
 * Usage:
 *   OPENROUTER_API_KEY=... npm run images:generate
 *   npm run images:generate -- --dry-run
 *
 * The requested model is openrouter/recraft/recraft-v4.1-flash-v2. OpenRouter's
 * Image API takes the model slug without the leading "openrouter/" routing
 * prefix, so the shared jobs.json keeps both the requested ID and the API slug.
 * Set OPENROUTER_IMAGE_MODEL only if your account exposes a different slug.
 *
 * Nothing is generated when the key is absent. The website keeps its local CSS
 * cover art fallback and no image is pretended to exist.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const config = JSON.parse(readFileSync(join(root, 'src/services/image-generation/jobs.json'), 'utf8'))
const outputDir = join(root, 'src/assets/blog')
const dryRun = process.argv.includes('--dry-run')
const apiKey = process.env.OPENROUTER_API_KEY
const model = process.env.OPENROUTER_IMAGE_MODEL || config.apiModelSlug

if (dryRun) {
  console.log(`Model requested by the brief: ${config.model}`)
  console.log(`Model sent to the API:       ${model}`)
  console.log(`Endpoint:                   ${config.endpoint}`)
  console.log(`Jobs:                       ${config.jobs.length}`)
  for (const job of config.jobs) console.log(`- ${job.slug}`)
  process.exit(0)
}

if (!apiKey) {
  console.error('OPENROUTER_API_KEY is not set. No images were generated and no fallback was renamed.')
  console.error('Set the key in your shell (never in frontend code) and run: npm run images:generate')
  process.exit(1)
}

mkdirSync(outputDir, { recursive: true })

const extensionFor = (mediaType = 'image/png') => {
  if (mediaType.includes('svg')) return 'svg'
  if (mediaType.includes('jpeg')) return 'jpg'
  if (mediaType.includes('webp')) return 'webp'
  return 'png'
}

for (const job of config.jobs) {
  process.stdout.write(`Generating ${job.slug} … `)
  const response = await fetch(config.endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      prompt: job.prompt,
      aspect_ratio: config.aspectRatio,
      response_format: config.responseFormat,
      n: 1,
    }),
  })

  if (!response.ok) {
    const body = await response.text()
    console.log('failed')
    throw new Error(`OpenRouter image generation failed (HTTP ${response.status}): ${body.slice(0, 500)}`)
  }

  const result = await response.json()
  const image = result.data?.[0]
  if (!image) throw new Error(`No image returned for ${job.slug}`)

  const mediaType = image.media_type || 'image/png'
  const bytes = image.b64_json
    ? Buffer.from(image.b64_json, 'base64')
    : Buffer.from(await (await fetch(image.url)).arrayBuffer())
  const filename = `${job.slug}.${extensionFor(mediaType)}`
  writeFileSync(join(outputDir, filename), bytes)
  console.log(`saved src/assets/blog/${filename}`)
}

console.log(`Done. ${config.jobs.length} blog images generated with ${model}.`)
