import type { Metadata } from 'next'
import { faqFromMarkdown } from './commercial-includes'
import type { Post } from './posts'
import { getTranslations, type Locale } from './translations'
import { AUTHORS, authorName, isMainAuthor } from './author'
import { absoluteUrl, localizedPath, SITE_NAME, type LocalizedPaths } from './localizedPaths'

export function languageAlternates(paths: LocalizedPaths) {
  return paths.ro && paths.en ? { ro: absoluteUrl(paths.ro), en: absoluteUrl(paths.en) } : undefined
}

export function localizedAlternates(locale: Locale, paths: LocalizedPaths) {
  const path = paths[locale]
  return { canonical: path && absoluteUrl(path), languages: languageAlternates(paths) }
}

export function parseContentDate(value: unknown): Date | undefined {
  if (!value) return
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? undefined : value
  if (typeof value !== 'string') return

  const text = value.trim()
  const romanianDate = /^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/.exec(text)
  const date = romanianDate
    ? new Date(`${romanianDate[3]}-${romanianDate[2].padStart(2, '0')}-${romanianDate[1].padStart(2, '0')}`)
    : new Date(text)

  if (!Number.isNaN(date.getTime())) return date
}

export function locationMetadata(rawName: string, count: number, locale: Locale, paths: LocalizedPaths, image?: string): Metadata {
  // Numele din frontmatter vin uneori cu majuscule („BICAZ”).
  const name = rawName === rawName.toUpperCase() ? rawName.toLowerCase().replace(/(^|[\s-])\p{L}/gu, m => m.toUpperCase()) : rawName
  const title = pageTitle(locale === 'ro' ? `${name}: locuri de vizitat și ghiduri` : `${name}: places to visit and guides`)
  const description = locale === 'ro'
    ? `Ce să vizitezi în ${name}: ${count} ${count === 1 ? 'ghid' : 'ghiduri și fișe'} cu obiective turistice, program, prețuri și sfaturi pentru o vizită reușită.`
    : `What to see in ${name}: ${count} ${count === 1 ? 'guide' : 'guides'} with attractions, opening hours, prices and practical tips for your visit.`
  const alternates = localizedAlternates(locale, paths)
  const images = image ? [{ url: absoluteUrl(image) }] : undefined

  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: { title, description, url: alternates.canonical, siteName: SITE_NAME, images },
  }
}

// Meta description: prima variantă între 70 și 165 de caractere (description, apoi excerpt), altfel cea mai lungă, tăiată la ~160 pe cuvânt.
function pickDescription(...values: unknown[]) {
  const texts = values.filter((v): v is string => typeof v === 'string' && v.trim().length > 0).map(v => v.replace(/\s+/g, ' ').trim())
  const good = texts.find(t => t.length >= 70 && t.length <= 165)
  const text = good ?? texts.sort((a, b) => b.length - a.length)[0] ?? ''
  if (text.length <= 165) return text
  const cut = text.slice(0, 160)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–-]+$/, '') + '…'
}

// Titlul din <title>: sufixul „| TopLocuri” doar dacă încape în ~65 de caractere.
export function pageTitle(title: string) {
  const suffix = ` | ${SITE_NAME}`
  return title.length + suffix.length <= 65 ? title + suffix : title
}

function articleDetails(post: Post, locale: Locale, slug: string) {
  const { frontmatter } = post
  const publishedTime = parseContentDate(frontmatter.date)?.toISOString()

  return {
    url: absoluteUrl(localizedPath(locale, slug)),
    title: frontmatter.title,
    description: pickDescription(frontmatter.description, frontmatter.excerpt, frontmatter.descriere),
    image: absoluteUrl(frontmatter.featuredImage || '/images/posts/default.jpg'),
    author: authorName(frontmatter.author, locale),
    publishedTime,
    modifiedTime: parseContentDate(frontmatter['date-modified'])?.toISOString() || publishedTime,
    keywords: frontmatter.tags?.join(', ') || frontmatter.keyword || '',
  }
}

export function postMetadata(post: Post, locale: Locale, slug: string, paths: LocalizedPaths): Metadata {
  const { url, title, description, image, author, publishedTime, modifiedTime, keywords } = articleDetails(post, locale, slug)

  return {
    // Google primește `seo-title` (dacă există); H1 și distribuirile rămân pe `title`.
    title: { absolute: pageTitle(post.frontmatter['seo-title'] || title) },
    description,
    keywords,
    authors: [{ name: author }],
    alternates: localizedAlternates(locale, paths),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      locale: locale === 'ro' ? 'ro_RO' : 'en_US',
      type: 'article',
      publishedTime,
      modifiedTime,
      authors: [author],
      tags: post.frontmatter.tags || [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    robots: {
      index: post.frontmatter.noindex !== true,
      follow: true,
      googleBot: {
        index: post.frontmatter.noindex !== true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export function postStructuredData(post: Post, locale: Locale, slug: string) {
  const { frontmatter } = post
  const { url, title, description, image, author, publishedTime, modifiedTime, keywords } = articleDetails(post, locale, slug)
  const city = locale === 'ro' ? frontmatter.oras || frontmatter.city : frontmatter.city || frontmatter.oras
  const { latitudine, longitudine } = frontmatter
  const t = getTranslations(locale)

  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title.length > 110 ? title.slice(0, title.lastIndexOf(' ', 107)) + '…' : title,
    description,
    image,
    datePublished: publishedTime,
    dateModified: modifiedTime,
    author: isMainAuthor(author)
      ? AUTHORS.map(a => ({ '@type': 'Person', name: a.name, url: absoluteUrl(locale === 'ro' ? '/about' : '/en/about'), sameAs: [a.facebook] }))
      : { '@type': 'Person', name: author },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/icon-512.png') },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    articleSection: frontmatter.cat || 'Travel',
    keywords,
    inLanguage: locale === 'ro' ? 'ro-RO' : 'en-US',
    contentLocation: city ? {
      '@type': 'Place',
      name: city,
      geo: latitudine != null && longitudine != null ? {
        '@type': 'GeoCoordinates',
        latitude: latitudine,
        longitude: longitudine,
      } : undefined,
    } : undefined,
  }

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.nav.home, item: absoluteUrl(localizedPath(locale)) },
      { '@type': 'ListItem', position: 2, name: t.nav.destinations, item: absoluteUrl(localizedPath(locale, 'destinations')) },
      { '@type': 'ListItem', position: 3, name: title, item: url },
    ],
  }

  const questions = faqFromMarkdown(post.content)
  const faq = questions.length >= 2 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  } : undefined

  return [article, breadcrumbs, faq].filter(Boolean).map(data => JSON.stringify(data).replace(/</g, '\\u003c'))
}
