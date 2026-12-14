'use client'

import { useEffect, useState } from 'react'
import { Heart, X } from 'lucide-react'
import Link from 'next/link'
import type { Locale } from '@/lib/translations'
import s from './Explore.module.css'

interface Place { href: string; title: string }
const key = 'toplocuri:saved'
const event = 'toplocuri:saved-change'
let memory: Place[] | undefined

function read(): Place[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) || '[]')
    if (Array.isArray(data)) return data.filter(item => item && typeof item.title === 'string'
      && typeof item.href === 'string' && /^\/[a-zA-Z0-9_\u00c0-\u024f-]+(?:\/[a-zA-Z0-9_\u00c0-\u024f-]+)?$/.test(item.href))
  } catch { /* Storage may be disabled. */ }
  return []
}

export function useSaved() {
  const [list, set] = useState<Place[]>([])
  useEffect(() => {
    const sync = () => set(memory ?? read())
    const reload = () => { memory = undefined; sync() }
    sync()
    window.addEventListener(event, sync)
    window.addEventListener('storage', reload)
    return () => { window.removeEventListener(event, sync); window.removeEventListener('storage', reload) }
  }, [])
  function toggle(place: Place) {
    const current = memory ?? read()
    const next = current.some(p => p.href === place.href) ? current.filter(p => p.href !== place.href) : [place, ...current]
    memory = next
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* Use session memory. */ }
    window.dispatchEvent(new Event(event))
  }
  return { list, toggle }
}

export function Save({ href, title, locale, label = false }: Place & { locale: Locale; label?: boolean }) {
  const { list, toggle } = useSaved()
  const active = list.some(p => p.href === href)
  const text = locale === 'ro' ? (active ? 'Salvat' : 'Salvează') : (active ? 'Saved' : 'Save')
  return <button type="button" className={label ? s.saveText : s.save} aria-pressed={active}
    aria-label={text + ' · ' + title} title={text} onClick={() => toggle({href,title})}>
    <Heart size={18} fill={active ? 'currentColor' : 'none'} />{label && text}
  </button>
}

export function SavedList({ locale, list, onRemove, onNavigate, rowClassName = s.line }: {
  locale: Locale
  list: Place[]
  onRemove: (place: Place) => void
  onNavigate: () => void
  rowClassName?: string
}) {
  const ro = locale === 'ro'
  return <>
    {!list.length && <p>{ro ? 'Apasă pe inimă lângă un loc sau un ghid ca să îl păstrezi în acest browser.' : 'Tap the heart on a place or guide to save it in this browser.'}</p>}
    {list.map(place => <div key={place.href} className={rowClassName}>
      <Link href={place.href} onNavigate={onNavigate}>{place.title}</Link>
      <button type="button" aria-label={(ro ? 'Elimină ' : 'Remove ') + place.title} onClick={event => {
        const row = event.currentTarget.parentElement
        const neighbor = row?.nextElementSibling ?? row?.previousElementSibling
        const nextButton = neighbor?.querySelector('button') ?? row?.closest('dialog')?.querySelector('button')
        nextButton?.focus({ preventScroll: true })
        onRemove(place)
      }}><X size={18} aria-hidden="true"/></button>
    </div>)}
  </>
}
