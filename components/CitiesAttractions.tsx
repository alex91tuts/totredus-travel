import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getListedPosts } from '@/lib/posts'
import type { Locale } from '@/lib/translations'
import { PlaceCard } from './PlaceCard'
import s from './Explore.module.css'

type Item = readonly [slug: string, name: string, region: string, photo?: string]
type Group = readonly [id: string, title: string, intro: string, more: string, items: ReadonlyArray<Item>]

const collections: ReadonlyArray<Group> = [
  ['europa', 'City break în Europa', 'Ghiduri complete pentru orașele mari: ce să vezi, unde să stai și ce rezervi dinainte.', 'Toate destinațiile din Europa', [
    ['obiective-turistice-roma', 'Roma: ce să vizitezi', 'Italia'],
    ['cazare-roma', 'Roma: unde să stai', 'Italia'],
    ['locuri-de-vizitat-in-praga-atractii-obiective-turistice', 'Praga', 'Cehia'],
    ['milano-city-break', 'Milano', 'Italia'],
    ['lisabona-obiective-turistice', 'Lisabona', 'Portugalia'],
    ['locuri-de-vizitat-croatia', 'Coasta Croației', 'Croația'],
  ]],
  ['romania', 'Descoperă România', 'Orașe și zone de munte bune pentru o vacanță de câteva zile.', 'Toate destinațiile din România', [
    ['locuri-vizitat-rasnov', 'Râșnov', 'Brașov', '/images/travel/cetatea-rasnov/cetatea-rasnov-main.webp'],
    ['locuri-vizitat-in-bicaz-atractii-obiective-turistice', 'Bicaz', 'Neamț'],
    ['atractii-turistice-bucuresti', 'București', 'Muntenia'],
    ['locuri-de-vizitat-in-timisoara', 'Timișoara', 'Timiș'],
  ]],
  ['weekend', 'Idei de weekend', 'Excursii scurte, aproape de casă, pentru două-trei zile libere.', 'Toate ideile de weekend', [
    ['locuri-vizitat-langa-bucuresti', 'Lângă București', 'Excursii'],
    ['cascade-langa-timisoara-banatul-montan', 'Cascadele din Banat', 'Natură'],
    ['locuri-vizitat-in-ceahlau-atractii-obiective-turistice', 'Ceahlău', 'La munte'],
    ['sovata-obiective-turistice', 'Sovata', 'Relaxare'],
  ]],
]

const capital = (value?: string) => value ? value.toLowerCase().replace(/(^|[\s-])\p{L}/gu, m => m.toUpperCase()) : ''

export default function CitiesAttractions({ locale }: { locale: Locale }) {
  const all = getListedPosts(locale)
  const posts = all.map(p => p.frontmatter)
  const ro = locale === 'ro'
  const used = new Set(collections.flatMap(group => group[4].map(item => item[0])))
  // Cele mai noi ghiduri cu poză, altele decât cele din colecții.
  const latest: Item[] = [...posts]
    .filter(p => p.featuredImage && !p.featuredImage.includes('default') && !used.has(p.slug) && p.date)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 6)
    .map(p => [p.slug, String(p.title).split(/[:|–]/)[0].trim(), [capital(p.oras || p.city), capital(p.tara)].filter(Boolean).join(', ')])
  const groups: ReadonlyArray<Group> = ro
    ? [...collections, ['noi', 'Ghiduri noi', 'Ultimele articole publicate pe TopLocuri.', 'Toate destinațiile', latest]]
    : [['guides', 'Explore Bucharest', '', 'All destinations', posts.slice(0, 8).map(p => [p.slug, p.title, p.city] as Item)]]

  return <div className={s.wrap}>
    {ro && <nav className={s.chips} aria-label="Secțiuni">
      {groups.map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
      <Link href="/destinations" prefetch={false}>Toate destinațiile</Link>
    </nav>}
    {groups.map(([id, title, intro, more, items]) => <section className={s.collection} key={id} id={id} aria-labelledby={`titlu-${id}`}>
      <div className={s.sectionTitle}>
        <div>
          <h2 id={`titlu-${id}`}>{title}</h2>
          {intro && <p className={s.sectionIntro}>{intro}</p>}
        </div>
        <Link href={ro ? '/destinations' : '/en/destinations'} prefetch={false}>{more}<ArrowRight size={17} aria-hidden="true"/></Link>
      </div>
      <ul className={`${s.grid} ${s.rail}`}>{items.map(([slug, name, region, photo]) => {
        const item = posts.find(p => p.slug === slug)
        return item && <li key={slug}><PlaceCard locale={locale} title={name} region={region} slug={slug} image={photo || item.featuredImage}/></li>
      })}</ul>
    </section>)}
  </div>
}
