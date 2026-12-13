import { features, solutions } from '../config/content'
import { visualForFeature, visualForSolution } from '../config/visualMap'
import { visualImageFor } from './visualImages'

export type RelatedLink = {
  to: string
  title: string
  kicker: string
  summary: string
  image?: string
}

export function featureRelated(slugs: string[]): RelatedLink[] {
  return slugs.flatMap((slug) => {
    const item = features.find((entry) => entry.slug === slug)
    if (!item) return []
    return [{
      to: `/features/${item.slug}`,
      title: item.title,
      kicker: item.kicker,
      summary: item.summary,
      image: visualImageFor(`catalog-${visualForFeature(item.slug)}`),
    }]
  })
}

export function solutionRelated(slugs: string[]): RelatedLink[] {
  return slugs.flatMap((slug) => {
    const item = solutions.find((entry) => entry.slug === slug)
    if (!item) return []
    return [{
      to: `/solutions/${item.slug}`,
      title: item.title,
      kicker: item.kicker,
      summary: item.summary,
      image: visualImageFor(`catalog-${visualForSolution(item.slug)}`),
    }]
  })
}
