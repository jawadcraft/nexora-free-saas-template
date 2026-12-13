import config from './jobs.json'

/**
 * Reusable client-side description of the NEXORA image generation setup.
 * The actual OpenRouter request runs in scripts/generate-blog-images.mjs so an
 * API key is never shipped to the browser.
 */
export const imageGeneration = {
  requestedModel: config.model,
  apiModelSlug: config.apiModelSlug,
  endpoint: config.endpoint,
  aspectRatio: config.aspectRatio,
  responseFormat: config.responseFormat,
  jobs: config.jobs,
} as const

export type BlogImageJob = (typeof imageGeneration.jobs)[number]
