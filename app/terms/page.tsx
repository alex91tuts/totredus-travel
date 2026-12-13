import type { Metadata } from 'next'
import TermsPage from '../[locale]/terms/page'
import { absoluteUrl, localizedPath, SITE_NAME } from '@/lib/localizedPaths'

export const metadata: Metadata = {
  title: `Termeni și Condiții | ${SITE_NAME}`,
  alternates: { canonical: absoluteUrl(localizedPath('ro', 'terms')), languages: { ro: absoluteUrl('/terms'), en: absoluteUrl('/en/terms') } },
}

export default function RomanianTermsPage() {
  return <TermsPage params={Promise.resolve({ locale: 'ro' })} />
}
