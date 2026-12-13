'use client'

import { useEffect, useRef, useState } from 'react'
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

function useSaved() {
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
    const next = list.some(p => p.href === place.href) ? list.filter(p => p.href !== place.href) : [place, ...list]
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

export function SavedPlaces({ locale }: { locale: Locale }) {
  const { list, toggle } = useSaved()
  const modal = useRef<HTMLDialogElement>(null)
  const ro = locale === 'ro'
  const title = ro ? 'Locuri salvate' : 'Saved places'
  return <>
    <button className={s.openSaved} aria-label={title} onClick={() => modal.current?.showModal()}>
      <Heart size={19}/><span>{ro ? 'Salvate' : 'Saved'}</span>{list.length > 0 && <b>{list.length}</b>}
    </button>
    <dialog ref={modal} className={s.dialog} aria-label={title} onClick={e => { if (e.target === modal.current) modal.current.close() }}>
      <div>
        <div className={s.line}><h2>{title}</h2><button aria-label={ro ? 'Închide' : 'Close'} onClick={() => modal.current?.close()}><X/></button></div>
        {!list.length && <p>{ro ? 'Apasă pe inimă lângă un loc sau un ghid ca să îl păstrezi în acest browser.' : 'Tap the heart on a place or guide to save it in this browser.'}</p>}
        {list.map(p => <div key={p.href} className={s.line}>
          <Link href={p.href} onClick={() => modal.current?.close()}>{p.title}</Link>
          <button aria-label={(ro ? 'Elimină ' : 'Remove ') + p.title} onClick={() => toggle(p)}><X size={18}/></button>
        </div>)}
      </div>
    </dialog>
  </>
}
