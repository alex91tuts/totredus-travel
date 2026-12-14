import { Suspense } from 'react'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SearchPage from '@/components/SearchPage'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toplocuri.ro'

export const metadata: Metadata = {
  title: 'Căutare | TopLocuri',
  description: 'Caută în ghidurile de oraș și în fișele obiectivelor turistice TopLocuri.',
  alternates: { canonical: `${siteUrl}/cauta` },
  // Like totredus.ro/search: crawlable links, but the results page itself stays out of the index.
  robots: { index: false, follow: true },
}

export default function Cauta() {
  return (
    <>
      <Header locale="ro"/>
      <Suspense>
        <SearchPage/>
      </Suspense>
      <Footer locale="ro"/>
    </>
  )
}
