import type { Metadata } from 'next'
import { locales, defaultLocale, type Locale, getTranslations } from '@/lib/translations'
import { notFound } from 'next/navigation'

import { getAllPostSlugs } from '@/lib/posts'
import { cities, countries } from '@/lib/generated/locations'

export async function generateStaticParams() {
  const params: { locale: string }[] = locales.filter((locale) => locale !== 'ro').map((locale) => ({ locale }))

  // Add all post slugs (as if they were locales, to be handled by page.tsx)
  const slugs = getAllPostSlugs('ro')
  slugs.forEach((slug) => {
    params.push({ locale: slug })
  })

  // Add all location slugs
  for (const country of countries) {
    params.push({ locale: country.toLowerCase().replace(/\s+/g, '-') })
  }
  for (const city of cities) {
    params.push({ locale: city.toLowerCase().replace(/\s+/g, '-') })
  }

  return params
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const resolvedParams = await params
  const locale = (resolvedParams.locale || defaultLocale) as Locale

  if (!locales.includes(locale)) {
    // If not a locale, it's likely a slug. 
    // We don't 404 here, we let page.tsx handle it or verify if it's a valid slug.
    // For metadata in layout, if it's a slug, we might defer to page metadata or use default.
    // We just ensure we don't crash here.
  }

  const finalLocale = locales.includes(locale) ? locale : 'ro'
  const translations = getTranslations(finalLocale)

  return {
    title: `Travel NextJS - ${translations.hero.title}`,
    description: translations.hero.subtitle,
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  // We allow non-locales now (semantics: they are root slugs)

  return <>{children}</>
}

