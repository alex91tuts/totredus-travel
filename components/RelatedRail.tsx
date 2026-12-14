'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import styles from './AttractionArticle.module.css'

// Carusel orizontal pentru „Mai multe locuri de vizitat”: pe telefon se trage cu degetul,
// pe desktop are săgeți (apar doar când mai e ceva de văzut în direcția respectivă).
export default function RelatedRail({ children, labels }: { children: ReactNode; labels: { prev: string; next: string } }) {
  const rail = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const update = () => setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  const move = (dir: 1 | -1) => {
    const el = rail.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  return (
    <div className={styles.railWrap}>
      <ul ref={rail} className={styles.relatedRail}>{children}</ul>
      <button type="button" className={`${styles.railButton} ${styles.railPrev}`} onClick={() => move(-1)} hidden={edges.start} aria-label={labels.prev}>
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button type="button" className={`${styles.railButton} ${styles.railNext}`} onClick={() => move(1)} hidden={edges.end} aria-label={labels.next}>
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </div>
  )
}
