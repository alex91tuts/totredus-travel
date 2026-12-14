'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowRight, MapPin, Search, SlidersHorizontal } from 'lucide-react'
import { localizedPath } from '@/lib/localizedPaths'
import { createSearch, loadSearchIndex, searchItems, type SearchItem } from '@/lib/search'
import type { Locale } from '@/lib/translations'
import s from './PlaceSearch.module.css'

const suggestions = {
  ro: [['rasnov', 'Râșnov'], ['bucuresti', 'București'], ['timisoara', 'Timișoara'], ['bicaz', 'Bicaz']],
  en: [['bucharest', 'Bucharest'], ['things-to-do-in-rasnov', 'Râșnov'], ['day-trips-from-timisoara', 'Timișoara']],
}

export function ResultRow({ item, locale, active, onNavigate, prefetch, id }: {
  item: SearchItem; locale: Locale; active?: boolean; onNavigate?: () => void; prefetch?: false; id?: string
}) {
  const ro = locale === 'ro'
  const kind = item.kind === 'guide' ? (ro ? 'Ghid' : 'Guide') : (ro ? 'Obiectiv' : 'Attraction')
  const place = [item.city, item.country].filter(Boolean).join(', ')
  return (
    <Link id={id} href={localizedPath(locale, item.slug)} onNavigate={onNavigate} prefetch={prefetch}
      className={s.row} data-active={active ? '' : undefined} role="option" aria-selected={active}>
      {item.image
        ? <img src={item.image} alt="" width={56} height={56} loading="lazy" decoding="async"/>
        : <span className={s.noImage}><MapPin size={20} aria-hidden="true"/></span>}
      <span className={s.rowText}>
        <strong>{item.title}</strong>
        <small><b data-kind={item.kind}>{kind}</b>{place}</small>
      </span>
    </Link>
  )
}

export default function PlaceSearch({ locale, onNavigate }: { locale: Locale; onNavigate?: () => void }) {
  const router = useRouter()
  const sheet = Boolean(onNavigate)
  const ro = locale === 'ro'
  const listId = useId()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [items, setItems] = useState<SearchItem[]>()
  const [failed, setFailed] = useState(false)
  const requested = useRef(false)
  const term = query.trim()

  function load() {
    if (requested.current) return
    requested.current = true
    setFailed(false)
    loadSearchIndex(locale).then(setItems, () => {
      requested.current = false
      setFailed(true)
    })
  }

  const fuse = useMemo(() => items && createSearch(items), [items])
  const all = useMemo(() => (fuse ? searchItems(fuse, term) : undefined), [fuse, term])
  const matches = all?.slice(0, 8)
  const advanced = ro ? `/cauta${term ? '?q=' + encodeURIComponent(term) : ''}` : undefined

  function go(href: string) {
    if (onNavigate) {
      onNavigate()
      router.push(href)
    } else {
      window.location.assign(href)
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    if (!sheet && event.key === 'Escape') setOpen(false)
    if (!matches?.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive(current => (current + step + matches.length) % matches.length)
    }
  }

  return (
    <div className={sheet ? s.sheet : s.hero} onKeyDown={onKeyDown}
      onBlur={event => {
        if (!sheet && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}>
      <form role="search" onSubmit={event => {
        event.preventDefault()
        setOpen(true)
        load()
        const chosen = matches?.[active] ?? matches?.[0]
        if (chosen) go(localizedPath(locale, chosen.slug))
        else if (advanced && term && items) go(advanced)
      }}>
        <Search size={22} aria-hidden="true"/>
        <input type="search" value={query} autoComplete="off" enterKeyHint="search"
          role="combobox" aria-expanded={sheet || open} aria-controls={listId} aria-autocomplete="list"
          aria-activedescendant={matches?.length ? `${listId}-${active}` : undefined}
          onFocus={() => {
            if (!sheet) setOpen(true)
            load()
          }}
          onChange={event => {
            setQuery(event.target.value)
            setActive(0)
            setOpen(true)
            load()
          }}
          placeholder={ro ? 'Caută un oraș, un castel, o cascadă…' : 'Search places and guides'}
          aria-label={ro ? 'Caută pe TopLocuri' : 'Search TopLocuri'}/>
        <button type="submit">{ro ? 'Caută' : 'Search'}<ArrowRight size={17} aria-hidden="true"/></button>
      </form>
      {(sheet || open) && <div className={s.results}>
        {term.length >= 2 && !items && <p role="status">{failed
          ? (ro ? 'Căutarea nu este disponibilă momentan. Încearcă din nou.' : 'Search is temporarily unavailable. Try again.')
          : (ro ? 'Se caută…' : 'Searching…')}</p>}
        {matches && matches.length > 0 && <div id={listId} role="listbox" aria-label={ro ? 'Rezultate' : 'Results'}>
          {matches.map((item, index) => (
            <ResultRow key={item.slug} id={`${listId}-${index}`} item={item} locale={locale} active={index === active}
              onNavigate={onNavigate} prefetch={false}/>
          ))}
        </div>}
        {matches?.length === 0 && <p role="status">{ro
          ? 'Nu am găsit nimic. Încearcă numele orașului sau al obiectivului.'
          : 'No matches. Try the name of a town or a sight.'}</p>}
        {term.length < 2 && <>
          <p className={s.label}>{ro ? 'Destinații populare' : 'Popular destinations'}</p>
          <div className={s.chips}>
            {suggestions[locale].map(([slug, city]) => (
              <Link key={slug} href={localizedPath(locale, slug)} onNavigate={onNavigate} prefetch={false}>
                <MapPin size={15} aria-hidden="true"/>{city}
              </Link>
            ))}
          </div>
        </>}
        <div className={s.footer}>
          {advanced && term.length >= 2 && all && all.length > 0 && (
            <Link href={advanced} onNavigate={onNavigate} prefetch={false}>
              {`Vezi toate cele ${all.length} rezultate`}<ArrowRight size={16} aria-hidden="true"/>
            </Link>
          )}
          {advanced && !(term.length >= 2 && all?.length) && (
            <Link href={advanced} onNavigate={onNavigate} prefetch={false}>
              <SlidersHorizontal size={16} aria-hidden="true"/>Căutare avansată
            </Link>
          )}
          <Link href={localizedPath(locale, 'destinations')} onNavigate={onNavigate} prefetch={false}>
            {ro ? 'Toate destinațiile' : 'Browse destinations'}<ArrowRight size={16} aria-hidden="true"/>
          </Link>
        </div>
      </div>}
    </div>
  )
}
