import { getListedPosts, isAttraction, type PostFrontmatter } from './posts'
import { getLocationPages } from './localizedContent'

// Datele din frontmatter vin în mai multe formate: 2026-12-03, "19.04.2023", 01.03.2022.
export function parseDate(value: unknown): string {
  const text = String(value ?? '').trim()
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`
  const ro = text.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/)
  if (ro) return `${ro[3]}-${ro[2].padStart(2, '0')}-${ro[1].padStart(2, '0')}`
  return ''
}

const months = ['ian.', 'feb.', 'mar.', 'apr.', 'mai', 'iun.', 'iul.', 'aug.', 'sept.', 'oct.', 'nov.', 'dec.']
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return y ? `${d} ${months[m - 1]} ${y}` : ''
}

export type Kind = 'cazare' | 'inedite' | 'transport' | 'practic' | 'ghid' | 'atractie'

export const kindLabel: Record<Kind, string> = {
  cazare: 'Unde să stai',
  inedite: 'Cazări inedite',
  transport: 'Transport',
  practic: 'Sfaturi practice',
  ghid: 'Ghid de destinație',
  atractie: 'Obiectiv turistic',
}

export function kindOf(f: PostFrontmatter): Kind {
  const slug = f.slug
  if (isAttraction(f)) return 'atractie'
  if (/^(cabane-|glamping-|cazari-inedite|cazare-cu-jacuzzi)/.test(slug)) return 'inedite'
  if (/^cum-ajungi-/.test(slug)) return 'transport'
  if (!f.tara && !f.country) return 'practic'
  if (/^(cazare-|unde-te-cazezi)/.test(slug)) return 'cazare'
  return 'ghid'
}

export interface HomeItem {
  slug: string
  title: string
  short: string
  excerpt: string
  image: string
  place: string
  kind: Kind
  date: string
  updated: string
}

// Frontmatter-ul vechi are adesea nume fără diacritice.
const spelled: Record<string, string> = {
  romania: 'România', rasnov: 'Râșnov', bucuresti: 'București', timisoara: 'Timișoara', brasov: 'Brașov', durau: 'Durău',
  'piatra neamt': 'Piatra Neamț', 'targu neamt': 'Târgu Neamț', ceahlau: 'Ceahlău', zarnesti: 'Zărnești', croatia: 'Croația',
  'cesky krumlov': 'Český Krumlov',
}
const plain = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const cap = (value?: string) => {
  if (!value) return ''
  const clean = value.trim().replace(/^"|"$/g, '')
  return spelled[plain(clean)] || clean.toLowerCase().replace(/(^|[\s-])\p{L}/gu, m => m.toUpperCase())
}

function toItem(f: PostFrontmatter): HomeItem {
  const date = parseDate(f.date)
  const updated = parseDate(f['date-modified']) || date
  const excerpt = String(f.excerpt || '').replace(/\s+/g, ' ').trim()
  return {
    slug: f.slug,
    title: String(f.title),
    short: String(f.title).split(/[:|–]/)[0].trim(),
    excerpt: excerpt.length > 150 ? excerpt.slice(0, 147).replace(/\s+\S*$/, '') + '…' : excerpt,
    image: f.featuredImage && !f.featuredImage.includes('default') ? f.featuredImage : '',
    place: [cap(f.oras || f.city), cap(f.tara || f.country)].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(', '),
    kind: kindOf(f),
    date,
    updated: updated > date ? updated : date,
  }
}

// Nume afișate corect, cu diacritice; cheia e slug-ul paginii de locație, ultimul câmp e articolul din care luăm poza.
type Spot = readonly [slug: string, name: string, note: string, cover?: string]
const romania: ReadonlyArray<Spot> = [
  ['bucuresti', 'București', 'Capitala, muzee, parcuri și excursii de o zi', 'ce-sa-faci-in-bucuresti'],
  ['rasnov', 'Râșnov', 'Cetatea, peșteri și Piatra Craiului', 'locuri-vizitat-rasnov'],
  ['timisoara', 'Timișoara', 'Piețe istorice și cascadele din Banat', 'locuri-de-vizitat-in-timisoara'],
  ['bicaz', 'Bicaz', 'Cheile Bicazului, Lacul Roșu, barajul', 'cazare-lacul-rosu'],
  ['piatra-neamt', 'Piatra Neamț', 'Telegondola, Cozla, centrul vechi', 'cazare-piatra-neamt'],
  ['targu-neamt', 'Târgu Neamț', 'Cetatea Neamț și mănăstirile din zonă', 'locuri-vizitat-in-targu-neamt-atractii-obiective-turistice'],
  ['ceahlau', 'Ceahlău', 'Trasee montane și cascada Duruitoarea', 'locuri-vizitat-in-ceahlau-atractii-obiective-turistice'],
  ['sovata', 'Sovata', 'Lacul Ursu, băi sărate și tratament', 'cazare-sovata'],
]
const europe: ReadonlyArray<Spot> = [
  ['roma', 'Roma', 'Italia', 'obiective-turistice-roma'],
  ['praga', 'Praga', 'Cehia', 'cazare-praga'],
  ['barcelona', 'Barcelona', 'Spania', 'obiective-turistice-barcelona'],
  ['viena', 'Viena', 'Austria', 'obiective-turistice-viena'],
  ['budapesta', 'Budapesta', 'Ungaria', 'obiective-turistice-budapesta'],
  ['lisabona', 'Lisabona', 'Portugalia', 'lisabona-obiective-turistice'],
  ['milano', 'Milano', 'Italia', 'cazare-milano'],
  ['istanbul', 'Istanbul', 'Turcia', 'cazare-istanbul'],
  ['cesky-krumlov', 'Český Krumlov', 'Cehia', 'locuri-de-vizitat-in-cesky-krumlov-atractii-obiective-turistice'],
]

export interface HomeLocation { slug: string; name: string; note: string; count: number; image: string }

export function getHomeData() {
  const posts = getListedPosts('ro').map(p => p.frontmatter)
  const items = posts.map(toItem)
  const bySlug = new Map(items.map(i => [i.slug, i]))
  const guides = items.filter(i => i.kind !== 'atractie')
  const newest = (list: HomeItem[]) => [...list].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))

  const locations = new Map(getLocationPages('ro').map(l => [l.slug, l]))
  const place = ([slug, name, note, cover]: Spot): HomeLocation | null => {
    const loc = locations.get(slug)
    if (!loc) return null
    const sorted = [...loc.posts].sort((a, b) => Number(isAttraction(a.frontmatter)) - Number(isAttraction(b.frontmatter)))
    const image = (cover && bySlug.get(cover)?.image) || sorted.map(p => p.frontmatter.featuredImage).find(src => src && !src.includes('default')) || ''
    return { slug, name, note, count: loc.posts.length, image }
  }

  const recent = newest(guides).slice(0, 8)
  const pick = (slugs: string[]) => slugs.map(s => bySlug.get(s)).filter((i): i is HomeItem => Boolean(i?.image))

  return {
    stats: {
      guides: guides.length,
      attractions: items.length - guides.length,
      places: locations.size,
    },
    featured: pick(['cazari-inedite-romania', 'obiective-turistice-roma', 'locuri-vizitat-rasnov', 'obiective-turistice-barcelona', 'cabane-cu-ciubar']),
    recent,
    updated: guides.filter(i => i.updated > i.date && !recent.includes(i)).sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 5),
    romania: romania.map(place).filter((l): l is HomeLocation => Boolean(l)),
    europe: europe.map(place).filter((l): l is HomeLocation => Boolean(l)),
    stay: newest(guides.filter(i => i.kind === 'cazare')).slice(0, 8),
    unusual: newest(guides.filter(i => i.kind === 'inedite')).slice(0, 8),
    weekend: pick(['locuri-vizitat-langa-bucuresti', 'excursii-zi-bucuresti', 'locuri-de-vizitat-langa-timisoara', 'cascade-langa-timisoara-banatul-montan', 'locuri-vizitat-in-ceahlau-atractii-obiective-turistice', 'sovata-obiective-turistice', 'obiective-turistice-praid', 'excursii-de-o-zi-din-roma']),
    transport: newest(guides.filter(i => i.kind === 'transport')),
    practical: newest(guides.filter(i => i.kind === 'practic')).slice(0, 12),
  }
}
