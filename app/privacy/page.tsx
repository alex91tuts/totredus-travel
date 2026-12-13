import type { Metadata } from 'next'
import PrivacyPage from '../[locale]/privacy/page'
import { absoluteUrl, localizedPath, SITE_NAME } from '@/lib/localizedPaths'

export const metadata: Metadata = {
  title: `Politica de Confidențialitate | ${SITE_NAME}`,
  alternates: { canonical: absoluteUrl(localizedPath('ro', 'privacy')), languages: { ro: absoluteUrl('/privacy'), en: absoluteUrl('/en/privacy') } },
}

export default function RomanianPrivacyPage() {
  return <PrivacyPage params={Promise.resolve({ locale: 'ro' })} />
}
