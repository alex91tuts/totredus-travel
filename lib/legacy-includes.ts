import { escapeHtml, linkKey, webUrl } from './legacy-links'
import type { Locale } from './translations'

// Match the supplied Momondo destination, then use a verified public listing.
// The Rânca target in the source is unrelated to the waterfalls it accompanies.
const accommodation = new Map([
  ['Bucharest,Romania-c25578', ['BUCURESTI', 'București', 'https://www.momondo.ro/hoteluri/bucuresti']],
  ['Timisoara,Romania-c14912', ['TIMISOARA', 'Timișoara', 'https://www.momondo.ro/hoteluri/timisoara']],
  ['Buşteni,Romania-c66413', ['BUSTENI', 'Bușteni', 'https://www.momondo.ro/hoteluri/busteni']],
  ['Cașoca,Romania-c93405', ['CASOCA', 'Cașoca', 'https://www.booking.com/city/ro/casoca.ro.html']],
  ['Râşnov,Romania-c62565', ['RASNOV', 'Râșnov', 'https://www.booking.com/city/ro/rasnov.ro.html']],
  ['Milan,Lombardy,Italy-c53596', ['MILANO', 'Milano', 'https://www.momondo.ro/hoteluri/milano']],
])

// Keys are the supplied official websites. Values lead directly to admission information.
const ticketPages = new Map([
  ['tnb.ro/ro', 'https://www.tnb.ro/ro/agentia-de-bilete'],
  ['teatrul-odeon.ro', 'https://bilete.teatrul-odeon.ro/'],
  ['operanb.ro', 'https://operanb.ro/pentru-spectatori/bilete/'],
  ['narodni-divadlo.cz/en', 'https://www.narodni-divadlo.cz/en/the-national-theatre-box-offices'],
  ['antipa.ro', 'https://antipa.ro/info-utile/program-si-tarife/'],
  ['bucurestizoo.ro', 'https://bucurestizoo.ro/program-si-tarife/'],
  ['zoopraha.cz', 'https://www.zoopraha.cz/en/before-visit/admission-prices'],
  ['muzeulhartilor.ro', 'https://www.muzeulhartilor.ro/tarife/'],
  ['muzeul-satului.ro/en', 'https://muzeul-satului.ro/en/acces-muzeu/bilete/'],
  ['museumofsenses.ro', 'https://bilete.museumofsenses.ro/'],
  ['casaceausescu.ro', 'https://casaceausescu.ro/ro/detalii-vizitare/'],
  ['hrad.cz/en/prague-castle/prague-castle-tourist-information/visit-of-prague-castle.shtml', 'https://www.hrad.cz/en/prague-castle-for-visitors/tickets'],
  ['hrad.cz/en/prague-castle/guidepost-for-visitors/st-georges-basilica-and-convent.shtml', 'https://www.hrad.cz/en/prague-castle-for-visitors/tickets'],
  ['jewishmuseum.cz/en/e-shop-en/tickets/jewish-museum-in-prague', 'https://www.jewishmuseum.cz/en/info/visit/admission/'],
  ['jewishmuseum.cz/pamatky-a-expozice/pamatky/pinkasova-synagoga', 'https://www.jewishmuseum.cz/en/info/visit/admission/'],
  ['jewishmuseum.cz/pamatky-a-expozice/pamatky/spanelska-synagoga', 'https://www.jewishmuseum.cz/en/info/visit/admission/'],
  ['gradina-botanica.unibuc.ro', 'https://gradina-botanica.unibuc.ro/viziteaza-ne/tarife/'],
  ['astro-urseanu.ro', 'https://astro-urseanu.ro/viziteaza/programul-observatorului/'],
  ['georgeenescu.ro', 'https://www.georgeenescu.ro/vizita-la-muzeu.htm'],
  ['mnir.ro', 'https://www.mnir.ro/tarife-mnir/'],
  ['muzeulbucurestiului.ro', 'https://muzeulbucurestiului.ro/bilete-online.html'],
  ['muzeulbucurestiului.ro/En/bucharest-municipality-museum---sutu-palace.html', 'https://muzeulbucurestiului.ro/bilete-online.html'],
  ['muzeulbucurestiului.ro/muzeul-theodor-aman.html', 'https://muzeulbucurestiului.ro/bilete-online.html'],
  ['muzeulbucurestiului.ro/muzeul-george-severeanu.html', 'https://muzeulbucurestiului.ro/bilete-online.html'],
  ['dox.cz/en', 'https://www.dox.cz/en/visit-us'],
  ['karelzemanmuseum.org', 'https://karelzemanmuseum.org/plan-your-visit/'],
  ['muzeumkomunismu.cz/en', 'https://muzeumkomunismu.cz/visitor-info/'],
  ['ntm.cz', 'https://www.ntm.cz/en/for-visitors/admission-fees-and-opening-hours'],
  ['ngprague.cz', 'https://www.ngprague.cz/en/about/admission'],
  ['ngprague.cz/en/objekt-detail/convent-of-st-agnes-of-bohemia', 'https://www.ngprague.cz/en/about/admission'],
  ['botanicka.cz/hlavni-stranka.html?page_id=95', 'https://www.botanicka.cz/en/for-visitors/basic-info/entrance-fees'],
  ['ghmp.cz/zamek-troja', 'https://www.ghmp.cz/en/buildings/ghmp-zamek-troja/'],
  ['lobkowicz.cz', 'https://www.lobkowicz.cz/en/lobkowicz-palace'],
])

export function includeAttributes(input: string): Map<string, string> {
  const attributes = new Map<string, string>()
  const pairs = input.matchAll(/(?:^|\s)([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)
  for (const [, name, doubleQuoted, singleQuoted] of Array.from(pairs)) {
    if (attributes.has(name)) return new Map()
    attributes.set(name, doubleQuoted ?? singleQuoted)
  }
  return attributes
}

export function renderAccommodation(
  attributes: ReadonlyMap<string, string>,
  slug: string,
  locale: Locale,
  existingLinks: Set<string>
): string {
  const source = webUrl(attributes.get('link'))
  if (!source || source.protocol !== 'https:' || source.port || source.hash ||
    !['momondo.ro', 'www.momondo.ro'].includes(source.hostname) || source.pathname !== '/in') return ''

  const targets = source.searchParams.getAll('url')
  if (targets.length !== 1) return ''
  const destination = targets[0].match(/^\/hotels-dateless\/([^/]+)\/1rooms\/2adults$/)?.[1]
  const listing = destination && accommodation.get(destination)
  const location = attributes.get('locatie')?.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
  if (!listing || location !== listing[0]) return ''

  const [, name, href] = listing
  const key = linkKey(href)
  if (existingLinks.has(key)) return ''
  existingLinks.add(key)

  const label = locale === 'ro' ? `Vezi opțiuni de cazare în ${name}` : `Find accommodation in ${name}`
  const disclosure = locale === 'ro' ? 'Link comercial către un site de rezervări.' : 'Commercial link to a booking site.'
  return `<div class="my-6 rounded-lg border border-primary/20 bg-primary/10 p-4">
    <a href="${escapeHtml(href)}" rel="sponsored" data-click-type="accommodation" data-post-slug="${escapeHtml(slug)}" data-destination="${escapeHtml(name)}">${escapeHtml(label)}</a>
    <p class="text-sm text-muted-foreground">${disclosure}</p>
  </div>`
}

export function renderTickets(website: unknown, locale: Locale, existingLinks: Set<string>): string {
  const source = webUrl(website)
  if (!source) return ''
  const href = ticketPages.get(linkKey(source.href))
  if (!href || existingLinks.has(linkKey(href))) return ''
  existingLinks.add(linkKey(href))

  const label = locale === 'ro' ? 'Informații despre bilete pe site-ul oficial' : 'Ticket information on the official website'
  return `<p><a href="${escapeHtml(href)}" data-link-type="tickets">${label}</a></p>`
}
