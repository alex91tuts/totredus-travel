import Fuse from 'fuse.js'
import type { Locale } from './translations'

// One row per article, written by scripts/build-media.ts into /media/<locale>.json.
type Row = [slug: string, title: string, city: string, country: string, excerpt?: string, image?: string, kind?: string]

export interface SearchItem {
  slug: string
  title: string
  city: string
  country: string
  excerpt: string
  image: string
  kind: 'guide' | 'attraction'
}

const indexes: Partial<Record<Locale, Promise<SearchItem[]>>> = {}

export const normalize = (value: string) =>
  value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim()

export function loadSearchIndex(locale: Locale) {
  return indexes[locale] ??= fetch(`/media/${locale}.json`).then(response => {
    if (!response.ok) throw new Error('Search index unavailable')
    return response.json() as Promise<Row[]>
  }).then(rows => {
    const city = spelling(rows.map(row => row[2]))
    const country = spelling(rows.map(row => row[3]))
    return rows.map(([slug, title, c, n, excerpt = '', image = '', kind]) => ({
      slug, title, city: city(c), country: country(n), excerpt, image,
      kind: kind === 'a' ? 'attraction' as const : 'guide' as const,
    }))
  }).catch(error => {
    delete indexes[locale]
    throw error
  })
}

// Front matter spells the same place several ways (RASNOV, Râșnov, Rasnov).
// Show every variant as the spelling with the most diacritics, in ordinary capitalisation.
function spelling(values: string[]) {
  const best = new Map<string, string>()
  const marks = (value: string) => value.normalize('NFD').length - value.length
  for (const value of values) {
    const key = normalize(value)
    const current = best.get(key)
    if (key && (!current || marks(value) > marks(current))) best.set(key, value)
  }
  return (value: string) => {
    const chosen = best.get(normalize(value)) ?? value
    return chosen.toLocaleLowerCase('ro').replace(/(^|[\s-])(\p{L})/gu, (_, gap, letter) => gap + letter.toLocaleUpperCase('ro'))
  }
}

// Same approach as totredus.ro: Fuse.js fuzzy matching weighted towards the title, tolerant of typos and
// missing diacritics. Extended search makes every word a separate fuzzy term, so „muzeu tortura” matches
// „Muzeul Torturii” even though the words are not next to each other.
export function createSearch(items: SearchItem[]) {
  return new Fuse(items, {
    keys: [
      { name: 'title', weight: 2 },
      { name: 'city', weight: 1.5 },
      { name: 'excerpt', weight: 1 },
      { name: 'country', weight: 0.5 },
    ],
    threshold: 0.3,
    ignoreLocation: true,
    ignoreDiacritics: true,
    useExtendedSearch: true,
    includeScore: true,
    minMatchCharLength: 2,
  })
}

// A town's main guide ("Locuri de vizitat în Râșnov") should lead when someone types just the town.
const hubGuide = /^(locuri|obiective-turistice|atractii-turistice)|obiective-turistice|atractii/

export function searchItems(fuse: Fuse<SearchItem>, query: string) {
  // Drop extended-search operators so a stray quote or ! is read as text.
  const term = query.replace(/['"!^=$|]/g, ' ').replace(/\s+/g, ' ').trim()
  if (term.length < 2) return []
  const plain = normalize(term)
  return fuse.search(term)
    .map(({ item, score = 1 }) => {
      let weight = 1
      if (item.kind === 'guide') weight *= .75
      if (normalize(item.city) === plain) weight *= .5
      if (normalize(item.city) === plain && item.kind === 'guide' && hubGuide.test(item.slug)) weight *= .3
      return { item, score: (score + .001) * weight }
    })
    .sort((a, b) => a.score - b.score)
    .map(({ item }) => item)
}
