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
  // Pozele partenerului (descărcate local în public/images/travel/<oras>/hoteluri), creditate și legate la oferta lui.
  const photos = list(attributes.get('poze')).filter(src => /^\/images\/[\w/.-]+\.webp$/.test(src)).slice(0, 3)
  const gallery = photos.length ? `<a class="tl-hotel-photos tl-photos-${photos.length}" href="${escapeHtml(href)}" target="_blank" rel="sponsored nofollow noopener" data-click-type="${clickType(href)}" data-post-slug="${escapeHtml(slug)}">${photos.map((src, index) => `<img src="${escapeHtml(src)}" width="1024" height="683" loading="lazy" decoding="async" alt="${escapeHtml(index === 0 ? name : `${name}, ${ro ? 'fotografia' : 'photo'} ${index + 1}`)}">`).join('')}<span class="tl-photo-credit">${ro ? 'Foto' : 'Photo'}: ${partnerName(href)}.com</span></a>` : ''

  return `<section class="tl-hotel"${id ? ` id="${escapeHtml(id)}"` : ''}>
  <div class="tl-hotel-head">
    <div>
      ${badge ? `<p class="tl-hotel-badge">${escapeHtml(badge)}</p>` : ''}
      <h3>${escapeHtml(name)}</h3>
      <p class="tl-hotel-meta">${[zone, stars > 0 ? `<span class="tl-nowrap">${'★'.repeat(stars)}<span class="sr-only"> ${stars} stele</span></span>` : '', price ? `<span class="tl-nowrap" title="${ro ? 'Nivel de preț' : 'Price level'}">${escapeHtml(price)}</span>` : ''].filter(Boolean).join('<span aria-hidden="true"> · </span>')}</p>
    </div>
    ${score ? `<p class="tl-hotel-score"><strong>${escapeHtml(score)}</strong><span>${attributes.get('sursa-nota')?.trim() === 'Booking' ? (ro ? 'nota pe Booking' : 'Booking score') : (ro ? 'nota pe Google' : 'Google rating')}${reviews ? `<br>${reviews.toLocaleString(ro ? 'ro-RO' : 'en-US')} ${ro ? 'recenzii' : 'reviews'}` : ''}</span></p>` : ''}
  </div>
  ${gallery}
  ${attributes.get('pentru') ? `<p class="tl-hotel-for"><strong>${ro ? 'Pentru cine:' : 'Best for:'}</strong> ${inline(attributes.get('pentru')!)}</p>` : ''}
  ${pros.length || cons.length ? `<ul class="tl-hotel-points">${pros.map(item => `<li class="tl-plus">${inline(item)}</li>`).join('')}${cons.map(item => `<li class="tl-minus">${inline(item)}</li>`).join('')}</ul>` : ''}
  <div class="tl-hotel-actions">
    <a class="tl-button" href="${escapeHtml(href)}" target="_blank" rel="sponsored nofollow noopener" data-click-type="${clickType(href)}" data-post-slug="${escapeHtml(slug)}">${label}</a>
    ${maps ? `<a class="tl-link" href="${escapeHtml(maps)}" target="_blank" rel="noopener">${escapeHtml(address!)}</a>` : ''}
  </div>
</section>`
}

// Card pentru un bilet sau un tur de la un partener (Tiqets, GetYourGuide, Viator...).
export function renderTour(attributes: ReadonlyMap<string, string>, slug: string, locale: Locale) {
  const name = attributes.get('nume')?.trim()
  const href = partnerUrl(attributes.get('link'))
  if (!name || !href) return ''
  const ro = locale === 'ro'
  const photo = attributes.get('poza')?.trim()
  const price = attributes.get('pret')?.trim()
  const score = attributes.get('nota')?.trim()
  const reviews = Number(attributes.get('recenzii'))
  const duration = attributes.get('durata')?.trim()
  const points = list(attributes.get('puncte')).slice(0, 3)
  const partner = partnerName(href)
  const meta = [
    score ? `★ ${escapeHtml(score)}${reviews ? ` <span>(${reviews.toLocaleString(ro ? 'ro-RO' : 'en-US')})</span>` : ''}` : '',
    duration ? escapeHtml(duration) : '',
  ].filter(Boolean).join('<span aria-hidden="true"> · </span>')
  const link = (inner: string, cls: string) => `<a class="${cls}" href="${escapeHtml(href)}" target="_blank" rel="sponsored nofollow noopener" data-click-type="${clickType(href)}" data-post-slug="${escapeHtml(slug)}">${inner}</a>`
  return `<div class="tl-tour">
  ${photo && /^\/images\/[\w/.-]+\.webp$/.test(photo) ? link(`<img src="${escapeHtml(photo)}" width="600" height="400" loading="lazy" decoding="async" alt="${escapeHtml(name)}"><span class="tl-photo-credit">${ro ? 'Foto' : 'Photo'}: ${partner}</span>`, 'tl-tour-photo') : ''}
  <div class="tl-tour-body">
    <p class="tl-tour-partner">${partner}</p>
    <p class="tl-tour-name">${escapeHtml(name)}</p>
    ${meta ? `<p class="tl-tour-meta">${meta}</p>` : ''}
    ${points.length ? `<ul>${points.map(point => `<li>${inline(point)}</li>`).join('')}</ul>` : ''}
    <div class="tl-tour-actions">${price ? `<p class="tl-tour-price">${ro ? 'de la' : 'from'} <strong>${escapeHtml(price)}</strong></p>` : ''}${link(ro ? `Vezi pe ${partner}` : `See on ${partner}`, 'tl-button')}</div>
  </div>
</div>`
}

// Widget Travelpayouts (Kiwi.com, campania 111) cu zborurile ieftine spre destinație.
// Scriptul extern se încarcă abia când cititorul ajunge aproape de widget (components/LazyWidgets.tsx).
export function renderFlights(attributes: ReadonlyMap<string, string>, locale: Locale) {
  const to = attributes.get('la')?.trim()
  const from = attributes.get('de')?.trim() || 'OTP'
  if (!to || !/^[a-z_]+$/i.test(to) || !/^([A-Z]{3}|[a-z]+_[a-z]{2})$/.test(from)) return ''
  const ro = locale === 'ro'
  const params = new URLSearchParams({
    currency: 'eur', trs: '616730', shmarker: '208457', powered_by: 'true', locale: ro ? 'ro' : 'en',
    from_name: from, to_name: to, show_header: 'true', limit: '3', primary_color: 'FFB81C',
    results_background_color: 'FFFFFF', form_background_color: 'FFFFFF', campaign_id: '111', promo_id: '4478',
  })
  const title = attributes.get('titlu')?.trim()
  return `<div class="tl-flights" id="zboruri">${title ? `<p class="tl-answer-title">${escapeHtml(title)}</p>` : ''}<div class="tl-flights-slot" data-widget-src="https://tpemd.com/content?${escapeHtml(params.toString())}"><div class="tl-flights-wait" aria-hidden="true"><span></span><span></span><span></span></div><noscript><a href="https://www.kiwi.com/ro/" rel="sponsored nofollow noopener">Caută zboruri pe Kiwi.com</a></noscript></div></div>`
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
