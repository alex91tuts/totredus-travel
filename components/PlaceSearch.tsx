'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useRef, useState } from 'react'
import { ArrowRight, MapPin, Search } from 'lucide-react'
import { localizedPath } from '@/lib/localizedPaths'
import type { Locale } from '@/lib/translations'
import s from './PlaceSearch.module.css'

type SearchRow = [slug: string, title: string, city: string, country: string]

const indexes: Partial<Record<Locale, Promise<SearchRow[]>>> = {}
const suggestions = {
  ro: [['rasnov', 'Râșnov'], ['bucuresti', 'București'], ['timisoara', 'Timișoara'], ['bicaz', 'Bicaz']],
  en: [['bucharest', 'Bucharest'], ['things-to-do-in-rasnov', 'Râșnov'], ['day-trips-from-timisoara', 'Timișoara']],
}

const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()

function searchIndex(locale: Locale) {
  return indexes[locale] ??= fetch(`/media/${locale}.json`).then(response => {
    if (!response.ok) throw new Error('Search index unavailable')
    return response.json() as Promise<SearchRow[]>
  }).catch(error => {
    delete indexes[locale]
    throw error
  })
}

export default function PlaceSearch({ locale, onNavigate }: { locale: Locale; onNavigate?: () => void }) {
  const router = useRouter()
  const sheet = Boolean(onNavigate)
  const ro = locale === 'ro'
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [articles, setArticles] = useState<SearchRow[]>()
  const [failed, setFailed] = useState(false)
  const requested = useRef(false)
  const term = normalize(query)

  function load() {
    if (requested.current) return
    requested.current = true
    setFailed(false)
    searchIndex(locale).then(setArticles, () => {
      requested.current = false
      setFailed(true)
    })
  }

  const matches = useMemo(() => {
    if (!term || !articles) return
    const words = term.split(/\s+/)
    const rank = ([slug, title, city]: SearchRow) => Number(normalize(title).startsWith(term))
      + 2 * Number(normalize(city) === term && slug.startsWith('locuri-'))
    return articles.filter(row => {
      const text = normalize(row.join(' ').replace(/-/g, ' '))
      return words.every(word => text.includes(word))
    }).sort((a, b) => rank(b) - rank(a)).slice(0, 6)
  }, [articles, term])

  return (
    <div className={sheet ? s.sheet : s.hero}
      onBlur={event => {
        if (!sheet && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (!sheet && event.key === 'Escape') setOpen(false)
      }}>
      <form role="search" onSubmit={event => {
        event.preventDefault()
        setOpen(true)
        if (!sheet || term) load()
        const first = matches?.[0]
        if (!first) return
        const href = localizedPath(locale, first[0])
        if (onNavigate) {
          onNavigate()
          router.push(href)
        } else {
          window.location.assign(href)
        }
      }}>
        <Search size={22} aria-hidden="true"/>
        <input type="search" value={query} autoComplete={sheet ? 'off' : undefined} enterKeyHint="search"
          onFocus={() => {
            if (!sheet) {
              setOpen(true)
              load()
            }
          }}
          onChange={event => {
            setQuery(event.target.value)
            setOpen(true)
            if (!sheet || normalize(event.target.value)) load()
          }}
          placeholder={ro ? 'Caută o destinație' : 'Search places and guides'}
          aria-label={ro ? 'Caută pe TopLocuri' : 'Search TopLocuri'}/>
        <button type="submit">{ro ? 'Caută' : 'Search'}<ArrowRight size={17} aria-hidden="true"/></button>
      </form>
      {(sheet || open) && <div className={s.results}>
        {term && !articles && <p role="status">{failed
          ? (ro ? 'Căutarea nu este disponibilă momentan. Încearcă din nou.' : 'Search is temporarily unavailable. Try again.')
          : (ro ? 'Se caută…' : 'Searching…')}</p>}
        {matches?.map(([slug, title]) => (
          <Link key={slug} href={localizedPath(locale, slug)} onNavigate={onNavigate} prefetch={sheet ? false : undefined}>{title}</Link>
        ))}
        {matches?.length === 0 && <p role="status">{ro ? 'Nu am găsit acel loc. Încearcă alt nume.' : 'No matches. Try a different name.'}</p>}
        {!term && (ro || sheet) && suggestions[locale].map(([slug, city]) => (
          <Link key={slug} href={localizedPath(locale, slug)} onNavigate={onNavigate} prefetch={sheet ? false : undefined}>
            <MapPin size={16} aria-hidden="true"/>{city}
          </Link>
        ))}
        <Link href={localizedPath(locale, 'destinations')} onNavigate={onNavigate} prefetch={sheet ? false : undefined}>
          {ro ? 'Toate destinațiile' : 'Browse destinations'}<ArrowRight size={16} aria-hidden="true"/>
        </Link>
      </div>}
    </div>
  )
}
