import Header from '@/components/Header'
import Hero from '@/components/Hero'
import CitiesAttractions from '@/components/CitiesAttractions'
import Footer from '@/components/Footer'
import { type Locale } from '@/lib/translations'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toplocuri.ro'

  return {
    title: `TopLocuri | Locuri de vizitat în România și în Europa`,
    description: 'Descoperă locuri de vizitat, excursii de o zi și idei de weekend în România și în Europa. Salvează ghidurile pentru următoarea călătorie.',
    alternates: {
      canonical: `${siteUrl}/`,
      languages: {
        'ro': `${siteUrl}/`,
        'en': `${siteUrl}/en`,
      },
    },
  }
}

export default function Home() {
  const locale: Locale = 'ro'

  return (
    <main className="min-h-screen bg-background w-full">
      <Header locale={locale} />
      <Hero locale={locale} />
      <CitiesAttractions locale={locale} />
      <Footer locale={locale} />
    </main>
  )
}
