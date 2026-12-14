import type { Metadata } from 'next'
import { faqFromMarkdown } from './commercial-includes'
import type { Post } from './posts'
import { getTranslations, type Locale } from './translations'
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

export function locationMetadata(name: string, count: number, locale: Locale, paths: LocalizedPaths): Metadata {
  const title = `${name} | ${SITE_NAME}`
  const description = locale === 'ro'
    ? `${count} ${count === 1 ? 'articol' : 'articole'} despre ${name}`
    : `${count} ${count === 1 ? 'article' : 'articles'} about ${name}`
  const alternates = localizedAlternates(locale, paths)

  return {
    title,
    description,
    alternates,
    openGraph: { title, description, url: alternates.canonical, siteName: SITE_NAME },
  }
}

function articleDetails(post: Post, locale: Locale, slug: string) {
  const { frontmatter } = post
  const publishedTime = parseContentDate(frontmatter.date)?.toISOString()

  return {
    url: absoluteUrl(localizedPath(locale, slug)),
    title: frontmatter.title,
    description: frontmatter.excerpt || frontmatter.description || frontmatter.descriere || '',
    image: absoluteUrl(frontmatter.featuredImage || '/images/posts/default.jpg'),
    author: frontmatter.author || SITE_NAME,
    publishedTime,
    modifiedTime: parseContentDate(frontmatter['date-modified'])?.toISOString() || publishedTime,
    keywords: frontmatter.tags?.join(', ') || frontmatter.keyword || '',
  }
}

export function postMetadata(post: Post, locale: Locale, slug: string, paths: LocalizedPaths): Metadata {
  const { url, title, description, image, author, publishedTime, modifiedTime, keywords } = articleDetails(post, locale, slug)

  return {
    title: `${title} | ${SITE_NAME}`,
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
      creator: `@${author.replace(/\s+/g, '').toLowerCase()}`,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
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
    headline: title,
    description,
    image,
    datePublished: publishedTime,
    dateModified: modifiedTime,
    author: { '@type': 'Person', name: author },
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
