'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import type { Locale } from '@/lib/translations'
import { mediaPath } from '@/lib/media'
import PlaceSearch from './PlaceSearch'
import s from './Explore.module.css'

const covers = [
  { src: '/images/commons/lac-bicaz.webp', name: 'Lacul Izvorul Muntelui, Neamț', href: '/locuri-vizitat-in-bicaz-atractii-obiective-turistice' },
  { src: '/images/travel/cetatea-rasnov/cetatea-rasnov-main.webp', name: 'Râșnov, Brașov', href: '/locuri-vizitat-rasnov' },
  { src: '/images/travel/recJVbbVooSbWU5ak/main-2-image-l-recJVbbVooSbWU5ak.webp', name: 'Český Krumlov, Cehia', href: '/locuri-de-vizitat-in-cesky-krumlov-atractii-obiective-turistice' },
]
export default function Hero({ locale }: { locale: Locale }) {
  const ro = locale === 'ro'
  const [slide, move] = useState(0)
  const photo = ro ? covers[slide] : { src: '/images/travel/recxlu2xBrdkwxy7Y/main-2-image-l-recxlu2xBrdkwxy7Y.webp', name:'Bucharest, Romania', href:'/en/bucharest' }

  return <section className={s.hero}>
    <picture key={photo.src}>
      <source media="(max-width: 760px)" srcSet={`${mediaPath(photo.src,480)} 480w, ${mediaPath(photo.src,960)} 960w`} sizes="100vw"/>
      {/* Local static export with responsive variants. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.backdrop} src={photo.src} alt="" fetchPriority="high"/>
    </picture>
    <div className={s.shade}/>
    <div className={s.heroInner}>
      <div className={s.heroText}>
        <p className={s.kicker}>{ro ? 'Ghiduri de călătorie' : 'Travel guides'}</p>
        <h1>{ro ? 'Unde mergem' : 'Discover'}<br/><em>{ro ? 'în weekend?' : 'Bucharest'}</em></h1>
        <PlaceSearch key={locale} locale={locale}/>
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
