'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { MapPin, Search, X } from 'lucide-react'
import { localizedPath } from '@/lib/localizedPaths'
import { createSearch, loadSearchIndex, searchItems, type SearchItem } from '@/lib/search'
import s from './SearchPage.module.css'

type Kind = '' | 'guide' | 'attraction'
const PAGE = 24

// Advanced search, the counterpart of totredus.ro/search: the same fuzzy matching plus filters.
export default function SearchPage() {
  const params = useSearchParams()
  const [query, setQuery] = useState(() => params.get('q') ?? '')
  const [kind, setKind] = useState<Kind>('')
  const [country, setCountry] = useState('')
  const [sort, setSort] = useState<'relevance' | 'title'>('relevance')
  const [limit, setLimit] = useState(PAGE)
  const [items, setItems] = useState<SearchItem[]>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    loadSearchIndex('ro').then(setItems, () => setFailed(true))
  }, [])

  // Keep the address shareable without adding history entries for every keystroke.
  useEffect(() => {
    const url = new URL(window.location.href)
    if (query.trim()) url.searchParams.set('q', query.trim())
    else url.searchParams.delete('q')
    window.history.replaceState(window.history.state, '', url)
  }, [query])

  const fuse = useMemo(() => items && createSearch(items), [items])
  const countries = useMemo(() => {
    const counts = new Map<string, number>()
    for (const item of items ?? []) if (item.country) counts.set(item.country, (counts.get(item.country) ?? 0) + 1)
    return [...counts].sort((a, b) => b[1] - a[1])
  }, [items])

  const results = useMemo(() => {
    if (!items || !fuse) return []
    const term = query.trim()
    // Without a query, list the city guides first, then the individual attractions.
    let list = term.length >= 2 ? searchItems(fuse, term)
      : [...items.filter(item => item.kind === 'guide'), ...items.filter(item => item.kind !== 'guide')]
    if (kind) list = list.filter(item => item.kind === kind)
    if (country) list = list.filter(item => item.country === country)
    if (sort === 'title') list = [...list].sort((a, b) => a.title.localeCompare(b.title, 'ro'))
    return list
  }, [items, fuse, query, kind, country, sort])

  useEffect(() => setLimit(PAGE), [query, kind, country, sort])

  const filtered = Boolean(query || kind || country || sort !== 'relevance')

  return (
    <main className={s.page}>
      <nav className={s.crumbs} aria-label="Breadcrumb">
        <Link href="/">Acasă</Link><span aria-hidden="true">›</span><span>Căutare</span>
      </nav>
      <h1>Caută pe TopLocuri</h1>
      <p className={s.lead}>Ghiduri de oraș și fișe de obiective turistice din România și din Europa.</p>

      <form role="search" className={s.field} onSubmit={event => event.preventDefault()}>
        <Search size={20} aria-hidden="true"/>
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} autoFocus enterKeyHint="search"
          placeholder="Ex.: castel, cascadă, Praga, muzeu" aria-label="Caută pe TopLocuri" autoComplete="off"/>
        {query && <button type="button" onClick={() => setQuery('')} aria-label="Șterge căutarea"><X size={18} aria-hidden="true"/></button>}
      </form>

      <div className={s.filters}>
        <div className={s.segment} role="group" aria-label="Tip">
          {([['', 'Toate'], ['guide', 'Ghiduri'], ['attraction', 'Obiective']] as const).map(([value, label]) => (
            <button key={value} type="button" aria-pressed={kind === value} onClick={() => setKind(value)}>{label}</button>
          ))}
        </div>
        <label>
          <span>Țară</span>
          <select value={country} onChange={event => setCountry(event.target.value)}>
            <option value="">Toate țările</option>
            {countries.map(([name, count]) => <option key={name} value={name}>{name} ({count})</option>)}
          </select>
        </label>
        <label>
          <span>Ordine</span>
          <select value={sort} onChange={event => setSort(event.target.value as typeof sort)}>
            <option value="relevance">Relevanță</option>
            <option value="title">Alfabetic</option>
          </select>
        </label>
        {filtered && <button type="button" className={s.reset} onClick={() => {
          setQuery(''); setKind(''); setCountry(''); setSort('relevance')
        }}>Resetează</button>}
      </div>

      <p className={s.count} role="status">
        {failed ? 'Căutarea nu este disponibilă momentan. Reîncarcă pagina.'
          : !items ? 'Se încarcă…'
          : `${results.length} ${results.length === 1 ? 'rezultat' : 'rezultate'}`}
      </p>

      {items && results.length === 0 && (
        <div className={s.empty}>
          <p>Nu am găsit nimic pentru „{query.trim()}”.</p>
          <p>Încearcă numele orașului sau al obiectivului, ori <Link href="/destinations">vezi toate destinațiile</Link>.</p>
        </div>
      )}

      <ul className={s.grid}>
        {results.slice(0, limit).map(item => (
          <li key={item.slug}>
            <Link href={localizedPath('ro', item.slug)} prefetch={false} className={s.card}>
              {item.image
                ? <img src={item.image} alt="" width={480} height={300} loading="lazy" decoding="async"/>
                : <span className={s.noImage}><MapPin size={28} aria-hidden="true"/></span>}
              <span className={s.body}>
                <small><b data-kind={item.kind}>{item.kind === 'guide' ? 'Ghid' : 'Obiectiv'}</b>
                  {[item.city, item.country].filter(Boolean).join(', ')}</small>
                <strong>{item.title}</strong>
                {item.excerpt && <span>{item.excerpt}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {results.length > limit && (
        <button type="button" className={s.more} onClick={() => setLimit(current => current + PAGE)}>
          Arată mai multe ({results.length - limit} rămase)
        </button>
      )}
    </main>
  )
}
