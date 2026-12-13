import type { Metadata } from 'next'
import { getTranslations } from '@/lib/translations'
import { SITE_NAME, SITE_URL } from '@/lib/localizedPaths'

type LayoutParams = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { locale } = await params
  const t = getTranslations(locale === 'en' ? 'en' : 'ro')

  return {
    metadataBase: new URL(SITE_URL),
    title: `${SITE_NAME} | ${t.hero.title}`,
    description: t.hero.subtitle,
    ...(locale === 'ro' ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutParams & { children: React.ReactNode }) {
  const { locale } = await params
  return locale === 'en' ? <div lang="en" className="contents">{children}</div> : children
}
