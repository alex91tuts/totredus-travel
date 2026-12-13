import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getAllPosts } from '@/lib/posts'
import type { Locale } from '@/lib/translations'
import { PlaceCard } from './PlaceCard'
import s from './Explore.module.css'

const collections = [
  ['romania','Descoperă România',[
    ['locuri-vizitat-rasnov','Râșnov','Brașov','/images/travel/cetatea-rasnov/cetatea-rasnov-main.webp'],
    ['locuri-vizitat-in-bicaz-atractii-obiective-turistice','Bicaz','Neamț'],
    ['atractii-turistice-bucuresti','București','Muntenia'],
    ['locuri-de-vizitat-in-timisoara','Timișoara','Timiș'],
  ]],
  ['weekend','Idei de weekend',[
    ['locuri-vizitat-langa-bucuresti','Lângă București','Excursii'],
    ['cascade-langa-timisoara-banatul-montan','Cascadele din Banat','Natură'],
    ['locuri-vizitat-in-ceahlau-atractii-obiective-turistice','Ceahlău','La munte'],
    ['sovata-obiective-turistice','Sovata','Relaxare'],
  ]],
  ['europa','În Europa',[
    ['locuri-de-vizitat-in-praga-atractii-obiective-turistice','Praga','Cehia'],
    ['milano-city-break','Milano','Italia'],
    ['locuri-de-vizitat-croatia','Coasta Croației','Croația'],
    ['lisabona-obiective-turistice','Lisabona','Portugalia'],
  ]],
] as const

export default function CitiesAttractions({locale}:{locale:Locale}) {
  const posts = getAllPosts(locale).map(p=>p.frontmatter)
  const ro = locale === 'ro'
  const groups: ReadonlyArray<readonly [string,string,ReadonlyArray<readonly [string,string,string,string?]>]> = ro ? collections :
    [['guides','Explore Bucharest',posts.slice(0,8).map(p=>[p.slug,p.title,p.city])]]
  return <div className={s.wrap}>
    {groups.map(([id,title,items])=><section className={s.collection} key={id} id={id}>
      <div className={s.sectionTitle}><h2>{title}</h2>
        <Link href={ro ? '/destinations' : '/en/destinations'}>{ro ? 'Toate destinațiile' : 'All destinations'}<ArrowRight size={17}/></Link>
      </div>
      <div className={s.grid}>{items.map(([slug,name,region,photo])=>{
        const item = posts.find(p=>p.slug===slug)
        return item && <PlaceCard key={slug} locale={locale} title={name} region={region} slug={slug} image={photo || item.featuredImage}/>
      })}</div>
    </section>)}
  </div>
}
