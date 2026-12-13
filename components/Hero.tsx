'use client'

import Link from 'next/link'
import { useState, useRef } from 'react'
import { ArrowLeft, ArrowRight, MapPin, Search } from 'lucide-react'
import type { Locale } from '@/lib/translations'
import { mediaPath } from '@/lib/media'
import s from './Explore.module.css'

const covers = [
  { src: '/images/commons/lac-bicaz.webp', name: 'Lacul Izvorul Muntelui, Neamț', href: '/locuri-vizitat-in-bicaz-atractii-obiective-turistice' },
  { src: '/images/travel/cetatea-rasnov/cetatea-rasnov-main.webp', name: 'Râșnov, Brașov', href: '/locuri-vizitat-rasnov' },
  { src: '/images/travel/recJVbbVooSbWU5ak/main-2-image-l-recJVbbVooSbWU5ak.webp', name: 'Český Krumlov, Cehia', href: '/locuri-de-vizitat-in-cesky-krumlov-atractii-obiective-turistice' },
]
const normalize = (v:string) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()
type Row = [string,string,string,string]

export default function Hero({ locale }: { locale: Locale }) {
  const ro = locale === 'ro'
  const [slide, move] = useState(0)
  const [query, change] = useState('')
  const [open, toggle] = useState(false)
  const [articles, setArticles] = useState<Row[]>()
  const [error, setError] = useState(false)
  const request = useRef<Promise<void>>()
  const prefix = ro ? '' : '/en'
  const photo = ro ? covers[slide] : { src: '/images/travel/recxlu2xBrdkwxy7Y/main-2-image-l-recxlu2xBrdkwxy7Y.webp', name:'Bucharest, Romania', href:'/en/bucharest' }
  const load = () => {
    toggle(true)
    if (!request.current) {
      setError(false)
      request.current = fetch('/media/' + locale + '.json').then(r => r.json()).then(setArticles)
        .catch(() => { setError(true); request.current = undefined })
    }
  }
  const q = normalize(query)
  const rank = (row:Row) => Number(normalize(row[1]).startsWith(q)) + 2 * Number(normalize(row[2])===q && row[0].startsWith('locuri-'))
  const matches = articles?.filter(row => {
    const text = normalize(row.join(' ').replace(/-/g,' '))
    return q.split(/\s+/).every(word => text.includes(word))
  }).sort((a,b) => rank(b) - rank(a)).slice(0,6)

  return <section className={s.hero}>
    <picture key={photo.src}>
      <source media="(max-width: 760px)" srcSet={mediaPath(photo.src,960)}/>
      {/* Local static export with responsive variants. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.backdrop} src={photo.src} alt="" fetchPriority="high"/>
    </picture>
    <div className={s.shade}/>
    <div className={s.heroInner}>
      <div className={s.heroText}>
        <p className={s.kicker}>{ro ? 'Ghiduri de călătorie' : 'Travel guides'}</p>
        <h1>{ro ? 'Unde mergem' : 'Discover'}<br/><em>{ro ? 'în weekend?' : 'Bucharest'}</em></h1>
        <div className={s.search} onBlur={e=>{ if (!e.currentTarget.contains(e.relatedTarget)) toggle(false) }}
          onKeyDown={e=>{if(e.key==='Escape') toggle(false)}}>
          <form onSubmit={e=>{e.preventDefault(); load(); if(q && matches?.length) window.location.assign(prefix+'/'+matches[0][0])}}>
            <Search size={22} aria-hidden="true"/>
            <input type="search" value={query} onFocus={load} onChange={e=>{change(e.target.value);load()}}
              placeholder={ro ? 'Caută o destinație' : 'Search places and guides'}
              aria-label={ro ? 'Caută pe TopLocuri' : 'Search TopLocuri'}/>
            <button type="submit">{ro ? 'Caută' : 'Search'}<ArrowRight size={17}/></button>
          </form>
          {open && <div className={s.results}>
            {q && !error && !articles && <p>{ro?'Se caută…':'Searching…'}</p>}
            {q && matches?.map(([slug,title])=><Link key={slug} href={prefix+'/'+slug}>{title}</Link>)}
            {q && matches?.length === 0 && <p>{ro ? 'Nu am găsit acel loc. Încearcă alt nume.' : 'No matches. Try a different name.'}</p>}
            {!q && ro && <>{['Râșnov','București','Timișoara','Bicaz'].map(city=><Link key={city} href={'/'+normalize(city)}><MapPin size={16}/>{city}</Link>)}</>}
            <Link href={prefix+'/destinations'}>{ro ? 'Toate destinațiile' : 'Browse destinations'}<ArrowRight size={16}/></Link>
          </div>}
        </div>
      </div>
      <div className={s.controls}>
        <div className={s.credit}>
          <Link href={photo.href}><MapPin size={16}/>{photo.name}</Link>
          {ro && !slide && <small><a href="https://commons.wikimedia.org/wiki/File:Vedere_spre_Lacul_Izvorul_Muntelui.jpg">Semcreate · Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · decupaj</small>}
        </div>
        {ro && <div className={s.arrows}>
          <button onClick={()=>move((slide+2)%3)} aria-label="Fotografia precedentă"><ArrowLeft size={20}/></button>
          <button onClick={()=>move((slide+1)%3)} aria-label="Fotografia următoare"><ArrowRight size={20}/></button>
        </div>}
      </div>
    </div>
  </section>
}
