import { escapeHtml } from './legacy-links'
import type { Locale } from './translations'

// Blocuri comerciale pentru ghidurile de cazare și obiective.
// Linkurile rămân linkuri normale către partener: Travelpayouts Drive le transformă în linkuri de afiliere în pagină.

const partners = new Set([
  'www.booking.com', 'booking.com', 'www.getyourguide.com', 'getyourguide.com', 'www.viator.com',
  'www.tiqets.com', 'www.discovercars.com', 'kiwitaxi.com', 'www.welcomepickups.com', 'www.airalo.com',
  'www.agoda.com', 'www.hostelworld.com', 'www.omio.com', 'www.kiwi.com', 'www.aviasales.com',
])

function partnerUrl(value: string | undefined) {
  if (!value) return
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && partners.has(url.hostname)) return url.href
  } catch {
    return
  }
}

// Permite doar **bold** în textele scurte din atribute.
function inline(value: string) {
  return escapeHtml(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
}

function list(value: string | undefined) {
  return (value ?? '').split('|').map(item => item.trim()).filter(Boolean)
}

const partnerName = (href: string) => {
  const host = new URL(href).hostname.replace(/^www\./, '')
  return ({ 'booking.com': 'Booking', 'getyourguide.com': 'GetYourGuide', 'viator.com': 'Viator', 'tiqets.com': 'Tiqets',
    'discovercars.com': 'DiscoverCars', 'kiwitaxi.com': 'Kiwitaxi', 'welcomepickups.com': 'Welcome Pickups',
    'airalo.com': 'Airalo', 'agoda.com': 'Agoda', 'hostelworld.com': 'Hostelworld' } as Record<string, string>)[host] ?? host
}

const clickType = (href: string) => /booking|agoda|hostelworld/.test(href) ? 'accommodation' : 'tickets'

export function renderAnswer(attributes: ReadonlyMap<string, string>, locale: Locale) {
  const text = attributes.get('text')?.trim()
  if (!text) return ''
  const title = attributes.get('titlu')?.trim() || (locale === 'ro' ? 'Pe scurt' : 'In short')
  const points = list(attributes.get('puncte'))
  return `<aside class="tl-answer" aria-label="${escapeHtml(title)}">
  <p class="tl-answer-title">${escapeHtml(title)}</p>
  <p>${inline(text)}</p>${points.length ? `
  <ul>${points.map(point => `<li>${inline(point)}</li>`).join('')}</ul>` : ''}
</aside>`
}

export function renderHotel(attributes: ReadonlyMap<string, string>, slug: string, locale: Locale) {
  const name = attributes.get('nume')?.trim()
  const href = partnerUrl(attributes.get('link'))
  if (!name || !href) return ''
  const ro = locale === 'ro'
  const stars = Number(attributes.get('stele'))
  const score = attributes.get('nota')?.trim()
  const reviews = Number(attributes.get('recenzii'))
  const zone = attributes.get('zona')?.trim()
  const price = attributes.get('pret')?.trim()
  const address = attributes.get('adresa')?.trim()
  const pros = list(attributes.get('plus'))
  const cons = list(attributes.get('minus'))
  const badge = attributes.get('eticheta')?.trim()
  const id = attributes.get('id')?.trim()
  const maps = address ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${name}, ${address}`) : ''
  const label = ro ? `Vezi prețuri pe ${partnerName(href)}` : `Check prices on ${partnerName(href)}`

  return `<section class="tl-hotel"${id ? ` id="${escapeHtml(id)}"` : ''}>
  <div class="tl-hotel-head">
    <div>
      ${badge ? `<p class="tl-hotel-badge">${escapeHtml(badge)}</p>` : ''}
      <h3>${escapeHtml(name)}</h3>
      <p class="tl-hotel-meta">${[zone, stars > 0 ? `<span class="tl-nowrap">${'★'.repeat(stars)}<span class="sr-only"> ${stars} stele</span></span>` : '', price ? `<span class="tl-nowrap" title="${ro ? 'Nivel de preț' : 'Price level'}">${escapeHtml(price)}</span>` : ''].filter(Boolean).join('<span aria-hidden="true"> · </span>')}</p>
    </div>
    ${score ? `<p class="tl-hotel-score"><strong>${escapeHtml(score)}</strong><span>${ro ? 'nota pe Google' : 'Google rating'}${reviews ? `<br>${reviews.toLocaleString(ro ? 'ro-RO' : 'en-US')} ${ro ? 'recenzii' : 'reviews'}` : ''}</span></p>` : ''}
  </div>
  ${attributes.get('pentru') ? `<p class="tl-hotel-for"><strong>${ro ? 'Pentru cine:' : 'Best for:'}</strong> ${inline(attributes.get('pentru')!)}</p>` : ''}
  ${pros.length || cons.length ? `<ul class="tl-hotel-points">${pros.map(item => `<li class="tl-plus">${inline(item)}</li>`).join('')}${cons.map(item => `<li class="tl-minus">${inline(item)}</li>`).join('')}</ul>` : ''}
  <div class="tl-hotel-actions">
    <a class="tl-button" href="${escapeHtml(href)}" target="_blank" rel="sponsored nofollow noopener" data-click-type="${clickType(href)}" data-post-slug="${escapeHtml(slug)}">${label}</a>
    ${maps ? `<a class="tl-link" href="${escapeHtml(maps)}" target="_blank" rel="noopener">${escapeHtml(address!)}</a>` : ''}
  </div>
</section>`
}

export function renderCta(attributes: ReadonlyMap<string, string>, slug: string, locale: Locale) {
  const href = partnerUrl(attributes.get('link'))
  const text = attributes.get('text')?.trim()
  if (!href || !text) return ''
  const button = attributes.get('buton')?.trim() || (locale === 'ro' ? `Deschide ${partnerName(href)}` : `Open ${partnerName(href)}`)
  return `<aside class="tl-cta">
  <p>${inline(text)}</p>
  <a class="tl-button" href="${escapeHtml(href)}" target="_blank" rel="sponsored nofollow noopener" data-click-type="${clickType(href)}" data-post-slug="${escapeHtml(slug)}">${escapeHtml(button)}</a>
</aside>`
}

export function renderDisclosure(locale: Locale) {
  return `<p class="tl-disclosure">${locale === 'ro'
    ? 'Unele linkuri din articol sunt de afiliere: dacă rezervi prin ele, primim un comision, fără cost în plus pentru tine. Nu influențează ce recomandăm.'
    : 'Some links in this article are affiliate links: if you book through them we earn a commission at no extra cost to you.'}</p>`
}

// Întrebările frecvente scrise ca „### Întrebare?” urmate de răspuns, sub „## Întrebări frecvente”.
export function faqFromMarkdown(content: string) {
  const section = content.split(/^##\s+(?:Întrebări frecvente|Intrebari frecvente|FAQ|Frequently asked questions)\s*$/m)[1]
  if (!section) return []
  const body = section.split(/^##\s/m)[0]
  return body.split(/^###\s+/m).slice(1).map(block => {
    const [question, ...rest] = block.split('\n')
    const answer = rest.join('\n').replace(/\{%[\s\S]*?%\}/g, '').replace(/<[^>]+>/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim()
    return { question: question.trim(), answer }
  }).filter(item => item.question.endsWith('?') && item.answer)
}
