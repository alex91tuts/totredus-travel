import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getLocationPages } from '@/lib/localizedContent'
import { localizedPath } from '@/lib/localizedPaths'
import { localizedAlternates } from '@/lib/localizedMetadata'
import type { Locale } from '@/lib/translations'
import Header from './Header'
import Footer from './Footer'
import { PlaceCard } from './PlaceCard'
import s from './Explore.module.css'

export function directoryMetadata(locale: Locale) {
  return {
    title: locale === 'ro' ? 'Destinații de călătorie | TopLocuri' : 'Travel destinations | TopLocuri',
    description: locale === 'ro' ? 'Găsește ghiduri și atracții turistice după țară și oraș.' : 'Explore travel guides by country and city.',
    alternates: localizedAlternates(locale, {ro:'/destinations',en:'/en/destinations'}),
  }
}

export function Directory({locale}:{locale:Locale}) {
  const ro = locale === 'ro'
  const locations = getLocationPages(locale)
  const countries = locations.filter(p=>p.kind==='country').sort((a,b)=>b.posts.length-a.posts.length)
  return <>
    <Header locale={locale}/>
    <main className={s.wrap + ' ' + s.directory}>
      <h1>{ro?'Destinații':'Destinations'}</h1>
      {countries.map(country=>{
        const cities = locations.filter(p=>p.kind==='city' && country.posts.includes(p.posts[0])).sort((a,b)=>b.posts.length-a.posts.length)
        return <section key={country.slug}>
          <h2><Link className="inline-flex items-center gap-2" href={localizedPath(locale,country.slug)}>
            {country.slug==='romania' && ro ? 'România' : displayName(country.name)} <ArrowUpRight size={22}/>
          </Link></h2>
          <div className={s.grid}>
            {(cities.length?cities:[country]).map(place=>{
              const cover = place.posts.find(p=>p.frontmatter.subcat==='lv') || place.posts[0]
              const n = place.posts.length
              return <PlaceCard key={place.slug} slug={place.slug} locale={locale} title={displayName(place.name)}
                region={String(n) + (ro ? n===1?' articol':n>=20?' de articole':' articole' : n===1?' article':' articles')}
                image={cover.frontmatter.featuredImage}/>
            })}
          </div>
        </section>
      })}
    </main>
    <Footer locale={locale}/>
  </>
}

function displayName(name:string) {
  const places:Record<string,string> = { BUCURESTI:'București', RASNOV:'Râșnov', TIMISOARA:'Timișoara', CEAHLAU:'Ceahlău',
    'TARGU NEAMT':'Târgu Neamț', 'PIATRA NEAMT':'Piatra Neamț', 'CESKY KRUMLOV':'Český Krumlov', CROATIA:'Croația' }
  return places[name.toUpperCase()] || name.toLowerCase().replace(/(^|\s)\S/g, s=>s.toUpperCase())
}
