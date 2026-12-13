'use client'

import { useState } from 'react'
import { getCategoryName } from '@/lib/categoryMap'
import type { Locale } from '@/lib/translations'
import { PlaceCard } from './PlaceCard'
import s from './Explore.module.css'

interface Card { slug:string; title:string; image:string; region:string; categories:string[] }
const norm=(value:string)=>value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()

export default function PlaceFilter({cards,locale,byCity}:{cards:Card[];locale:Locale;byCity:boolean}) {
  const [query, search] = useState('')
  const [city, chooseCity] = useState('')
  const [category, chooseCategory] = useState('')
  const ro=locale==='ro'
  const cities = Array.from(new Map(cards.map(p=>[norm(p.region),p.region])).entries()).sort()
  const categories=Array.from(new Set(cards.flatMap(p=>p.categories))).sort()
  const results=cards.filter(p=>(!city || norm(p.region)===city) && (!category || p.categories.includes(category)) && norm(p.title+' '+p.region).includes(norm(query)))
  const inputStyle='rounded-xl border bg-background p-3 text-base w-full min-w-0 md:w-auto max-w-full'
  const categoryLabel=ro?'Toate categoriile':'All categories'
  const cityLabel=ro?'Toate orașele':'All cities'
  return <>
    <div className="flex flex-wrap gap-3 mb-6 items-center">
      <input type="search" value={query} onChange={e=>search(e.target.value)} aria-label={ro?'Caută un loc':'Search for a place'} className={inputStyle} placeholder={ro?'Caută un loc':'Search for a place'}/>
      {byCity && cities.length>1 && <select aria-label={cityLabel} className={inputStyle} value={city} onChange={e=>chooseCity(e.target.value)}>
        <option value="">{cityLabel}</option>{cities.map(([id,name])=><option key={id} value={id}>{name}</option>)}
      </select>}
      {categories.length>0 && <select aria-label={categoryLabel} className={inputStyle} value={category} onChange={e=>chooseCategory(e.target.value)}>
        <option value="">{categoryLabel}</option>{categories.map(id=><option key={id} value={id}>{getCategoryName(id,locale)}</option>)}
      </select>}
      {(query || city || category) && <button className="text-sm underline underline-offset-4 p-2" onClick={()=>{search('');chooseCity('');chooseCategory('')}}>{ro?'Șterge filtrele':'Reset filters'}</button>}
      <span className="text-muted-foreground text-sm" role="status">{ro?'Rezultate':'Results'} · {results.length}</span>
    </div>
    <div className={s.grid + ' ' + s.filtered}>
      {results.map(p=><PlaceCard key={p.slug} {...p} locale={locale}/>)}
    </div>
  </>
}
