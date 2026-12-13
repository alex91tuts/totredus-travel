import { getAllPosts, getAllPostSlugs, type Post } from './posts'
import { decodeSegment, localizedPath, staticPageSlugs, type LocalizedPaths } from './localizedPaths'
import type { Locale } from './translations'

interface LocationPage {
  slug: string
  name: string
  kind: 'country' | 'city'
  posts: Post[]
}

function locationSlug(name: string | undefined): string {
  return (name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/\s+/g, '-')
}

const reservedSlugs = new Set([...staticPageSlugs, 'en', 'ro', '404', 'index', '_not-found'])
const ignoredLocations = new Set(['mai-multe', 'altele', 'de-vizitat'])

function country(post: Post): string | undefined {
  return post.frontmatter.tara || post.frontmatter.country
}

function city(post: Post, locale: Locale): string | undefined {
  const { city, oras } = post.frontmatter
  return locale === 'ro' ? oras || city : city || oras
}

function collectLocations(locale: Locale): Map<string, LocationPage> {
  const locations = new Map<string, LocationPage>()

  for (const post of getAllPosts(locale)) {
    const entries = [['country', country(post)], ['city', city(post, locale)]] as const

    for (const [kind, name] of entries) {
      const slug = locationSlug(name)
      if (!name || !slug || reservedSlugs.has(slug) || ignoredLocations.has(slug)) continue

      const location = locations.get(slug)
      if (!location) {
        locations.set(slug, { slug, name, kind, posts: [post] })
      } else {
        if (kind === 'country' && location.kind === 'city') {
          location.kind = kind
          location.name = name
        }
        if (location.posts[location.posts.length - 1] !== post) location.posts.push(post)
      }
    }
  }

  return locations
}

// Static generation shares these indexes across pages in each process.
const locationIndexes: Partial<Record<Locale, Map<string, LocationPage>>> = {}
const postIndexes: Partial<Record<Locale, Set<string>>> = {}

function locationsFor(locale: Locale) {
  return locationIndexes[locale] ??= collectLocations(locale)
}

function postSlugsFor(locale: Locale) {
  return postIndexes[locale] ??= new Set(getAllPostSlugs(locale).filter(slug => !reservedSlugs.has(slug)))
}

export function getLocationPages(locale: Locale) {
  return Array.from(locationsFor(locale).values())
}

export function getPostPageSlugs(locale: Locale) {
  return Array.from(postSlugsFor(locale)).filter(slug => !locationsFor(locale).has(slug))
}

export function resolveLocalizedContent(locale: Locale, routeParam: string) {
  // Next normally supplies decoded params. Check the original value first for literal percent signs.
  for (const slug of [routeParam, decodeSegment(routeParam)]) {
    const location = locationsFor(locale).get(slug)
    if (location) return { type: 'location', location } as const
    if (postSlugsFor(locale).has(slug)) return { type: 'post', slug } as const
  }
}

export function getPostPaths(slug: string): LocalizedPaths {
  const paths: LocalizedPaths = {}

  for (const locale of ['ro', 'en'] as const) {
    if (postSlugsFor(locale).has(slug) && !locationsFor(locale).has(slug)) {
      paths[locale] = localizedPath(locale, slug)
    }
  }

  return paths
}

function romanianLocationFor(englishLocation: LocationPage): LocationPage | undefined {
  const field = englishLocation.kind === 'country' ? country : (post: Post) => city(post, 'ro')
  const slugs = new Set(englishLocation.posts.map(post => locationSlug(field(post))))
  if (slugs.size !== 1) return

  const [slug] = Array.from(slugs)
  const romanianLocation = locationsFor('ro').get(slug)
  if (romanianLocation?.kind !== englishLocation.kind) return

  if (englishLocation.kind === 'city') {
    const englishCountries = new Set(englishLocation.posts.map(post => locationSlug(country(post))))
    const romanianCountries = new Set(romanianLocation.posts.map(post => locationSlug(country(post))))
    const [countrySlug] = Array.from(englishCountries)
    if (!countrySlug || englishCountries.size !== 1 || romanianCountries.size !== 1 || !romanianCountries.has(countrySlug)) return
  }

  return romanianLocation
}

export function getLocationPaths(locale: Locale, location: LocationPage): LocalizedPaths {
  const paths: LocalizedPaths = { [locale]: localizedPath(locale, location.slug) }
  const romanianLocation = locale === 'ro' ? location : romanianLocationFor(location)
  if (!romanianLocation) return paths

  const counterparts = getLocationPages('en').filter(english => romanianLocationFor(english) === romanianLocation)
  if (counterparts.length === 1) {
    return { ro: localizedPath('ro', romanianLocation.slug), en: localizedPath('en', counterparts[0].slug) }
  }

  return paths
}
