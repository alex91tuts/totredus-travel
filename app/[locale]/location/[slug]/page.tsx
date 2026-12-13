import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { getLocationPages, resolveLocalizedContent } from '@/lib/localizedContent'
import { absoluteUrl, localizedPath } from '@/lib/localizedPaths'

export const dynamicParams = false

export function generateStaticParams() {
  return getLocationPages('en').map(({ slug }) => ({ locale: 'en', slug }))
}

type PageProps = { params: Promise<{ locale: string; slug: string }> }

async function locationTarget({ params }: PageProps) {
  const { locale, slug } = await params
  if (locale !== 'ro' && locale !== 'en') notFound()

  const content = resolveLocalizedContent(locale, slug)
  if (content?.type !== 'location') notFound()

  return localizedPath(locale, content.location.slug)
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  return {
    alternates: { canonical: absoluteUrl(await locationTarget(props)) },
    robots: { index: false, follow: true },
  }
}

export default async function LocationPage(props: PageProps) {
  permanentRedirect(await locationTarget(props))
}
