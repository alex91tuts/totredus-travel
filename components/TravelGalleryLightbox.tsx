'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Images, Info, X, ZoomIn, ZoomOut } from 'lucide-react'
import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import type { Locale } from '@/lib/translations'
import type { TravelPhoto } from '@/lib/travelPhotos'
import styles from './TravelGallery.module.css'

interface Gallery {
  photos: TravelPhoto[]
  locale: Locale
  open: (index: number, trigger: HTMLElement) => void
}

const GalleryContext = createContext<Gallery | null>(null)

function Credit({ photo }: { photo: TravelPhoto }) {
  const { credit } = photo
  if (!credit) return null
  return (
    <div className={styles.credit}>
      <a href={credit.authorUrl} target="_blank" rel="noopener noreferrer">{credit.author}</a>
      <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>
      <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a>
      {credit.changes && <span>{credit.changes}</span>}
    </div>
  )
}

export function GalleryCover({ children }: { children: ReactNode }) {
  const gallery = useContext(GalleryContext)
  if (!gallery) return children
  return (
    <button className={styles.cover} type="button" aria-haspopup="dialog"
      aria-label={gallery.locale === 'ro' ? `${gallery.photos.length} fotografii: deschide galeria` : `${gallery.photos.length} photos: open the gallery`}
      onClick={event => gallery.open(0, event.currentTarget)}>
      {children}
      <span><Images size={17} />{gallery.photos.length} {gallery.locale === 'ro' ? 'fotografii' : 'photos'}</span>
    </button>
  )
}

export function GalleryPreview() {
  const gallery = useContext(GalleryContext)
  const headingId = useId()
  if (!gallery) return null
  const { photos, locale, open } = gallery
  const ro = locale === 'ro'
  const preview = photos.slice(0, 5)
  const credited = photos.filter(photo => photo.credit)

  return (
    <section className={styles.gallery} aria-labelledby={headingId} id="galerie">
      <div className={styles.heading}>
        <h2 id={headingId}>{ro ? 'Galerie foto' : 'Photo gallery'}</h2>
        <button type="button" aria-haspopup="dialog" onClick={event => open(0, event.currentTarget)}>
          <Images size={16} aria-hidden /> {ro ? 'Vezi toate' : 'View all'} ({photos.length})
        </button>
      </div>
      <div className={styles.mosaic} data-count={preview.length}>
        {preview.map((photo, index) => (
          <a key={photo.src} href={photo.src} aria-haspopup="dialog"
            aria-label={ro ? `Deschide fotografia ${index + 1}: ${photo.alt}` : `Open photo ${index + 1}: ${photo.alt}`}
            onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              open(index, event.currentTarget)
            }}>
            <Image src={photo.thumbnailSrc} alt="" fill loading="lazy"
              sizes={index === 0 ? '(max-width: 600px) 100vw, 430px' : '(max-width: 600px) 25vw, 200px'} />
          </a>
        ))}
      </div>
      {credited.length > 0 && (
        <details className={styles.sources}>
          <summary><Info size={14} />{ro ? 'Credite foto' : 'Photo credits'}</summary>
          {credited.map(photo => (
            <div key={photo.src}>
              <strong>{photo.alt}</strong>
              <Credit photo={photo} />
            </div>
          ))}
        </details>
      )}
    </section>
  )
}

type Point = { x: number; y: number }
const center = { x: 0, y: 0 }

export default function TravelGalleryLightbox({ photos, locale, children }: Omit<Gallery, 'open'> & { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const rail = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const drag = useRef<{ id: number; start: Point; origin: Point } | null>(null)
  const [index, setIndex] = useState<number | null>(null)
  const [info, setInfo] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [offset, setOffset] = useState(center)
  const ro = locale === 'ro'
  const active = index === null ? null : photos[index]
  const zoomLabel = zoom ? (ro ? 'Micșorează' : 'Zoom out') : (ro ? 'Mărește' : 'Zoom in')
  const infoLabel = ro ? 'Detalii și sursă' : 'Details and source'

  useEffect(() => {
    if (index === null || !rail.current) return
    const strip = rail.current
    const item = strip.children[index] as HTMLElement
    function centerThumbnail() {
      strip.scrollLeft = item.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2
    }
    function onResize() {
      centerThumbnail()
      setOffset(center)
    }
    centerThumbnail()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [index])

  function show(next: number | null) {
    drag.current = null
    setZoom(false)
    setInfo(false)
    setOffset(center)
    setIndex(next === null ? null : (next + photos.length) % photos.length)
  }

  function open(next: number, source: HTMLElement) {
    if (!dialog.current?.showModal) {
      window.location.assign(photos[next].src)
      return
    }
    trigger.current = source
    show(next)
    dialog.current.showModal()
    closeButton.current?.focus({ preventScroll: true })
  }

  function move(delta: number) {
    if (index !== null) show(index + delta)
  }

  function toggleZoom() {
    setZoom(!zoom)
    setInfo(false)
    setOffset(center)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    switch (event.key) {
      case 'ArrowLeft': move(-1); break
      case 'ArrowRight': move(1); break
      case 'Home': show(0); break
      case 'End': show(photos.length - 1); break
      case 'Escape':
        if (info) setInfo(false)
        else if (zoom) toggleZoom()
        else return
        break
      default: return
    }
    event.preventDefault()
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    drag.current = { id: event.pointerId, start: { x: event.clientX, y: event.clientY }, origin: offset }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function pan(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current
    const img = image.current
    if (!zoom || gesture?.id !== event.pointerId || !img) return
    const clamp = (value: number, max: number) => Math.max(-max, Math.min(value, max))
    const stage = event.currentTarget
    setOffset({
      x: clamp(gesture.origin.x + event.clientX - gesture.start.x, Math.max(0, img.clientWidth - stage.clientWidth / 2)),
      y: clamp(gesture.origin.y + event.clientY - gesture.start.y, Math.max(0, img.clientHeight - stage.clientHeight / 2)),
    })
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current
    if (gesture?.id !== event.pointerId) return
    drag.current = null
    const dx = event.clientX - gesture.start.x
    const dy = event.clientY - gesture.start.y
    if (!zoom && Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx < 0 ? 1 : -1)
    else if (Math.hypot(dx, dy) < 6) {
      const bounds = image.current?.getBoundingClientRect()
      if (info) setInfo(false)
      else if (bounds && event.clientX >= bounds.left && event.clientX <= bounds.right &&
        event.clientY >= bounds.top && event.clientY <= bounds.bottom) toggleZoom()
      else dialog.current?.close()
    }
  }

  return (
    <GalleryContext.Provider value={{ photos, locale, open }}>
      {children}
      <dialog ref={dialog} className={styles.dialog}
        aria-label={ro ? 'Galerie foto' : 'Photo gallery'} onKeyDown={onKeyDown}
        onClose={() => {
          if (dialog.current?.open) return
          show(null)
          trigger.current?.focus({ preventScroll: true })
          trigger.current = null
        }}>
        <div className={styles.toolbar}>
          <div className={styles.position} role="status" aria-atomic="true">
            <Images size={19} aria-hidden />
            <strong>{(index ?? 0) + 1}</strong><span>/</span>{photos.length}
            <span className="sr-only">{active?.alt}</span>
          </div>
          <div className={styles.controls}>
            <button type="button" aria-label={zoomLabel} title={zoomLabel} aria-pressed={zoom} onClick={toggleZoom}>
              {zoom ? <ZoomOut/> : <ZoomIn/>}
            </button>
            <button type="button" aria-label={infoLabel} title={infoLabel} aria-expanded={info} onClick={() => setInfo(!info)}>
              <Info/>
            </button>
            <button ref={closeButton} type="button" aria-label={ro ? 'Închide galeria' : 'Close gallery'} onClick={() => dialog.current?.close()}>
              <X/>
            </button>
          </div>
        </div>
        {active && index !== null && <>
          <div className={styles.stage} data-zoom={zoom}
            onPointerDown={startDrag} onPointerMove={pan} onPointerUp={endDrag} onPointerCancel={() => { drag.current = null }}>
            {/* Intrinsic photo dimensions keep the zoom and pan bounds tied to the visible image. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={active.src} src={active.src} alt={active.alt} ref={image} draggable={false}
              style={{transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom ? 2 : 1})`}} />
          </div>
          <button type="button" className={styles.previous} aria-label={ro ? 'Fotografia anterioară' : 'Previous photo'} onClick={() => move(-1)}>
            <ChevronLeft/>
          </button>
          <button type="button" className={styles.next} aria-label={ro ? 'Fotografia următoare' : 'Next photo'} onClick={() => move(1)}>
            <ChevronRight/>
          </button>
          <div className={styles.rail} ref={rail} aria-label={ro ? 'Miniaturi' : 'Thumbnails'} role="group">
            {photos.map((photo, i) => (
              <button type="button" key={photo.src} aria-current={i === index ? 'true' : undefined}
                aria-label={ro ? `Fotografia ${i + 1}` : `Photo ${i + 1}`} onClick={() => show(i)}>
                <Image src={photo.thumbnailSrc} alt="" fill sizes="68px" loading="lazy" draggable={false}/>
              </button>
            ))}
          </div>
          {info && <aside className={styles.info}>
            <strong>{active.alt}</strong>
            <Credit photo={active} />
          </aside>}
        </>}
      </dialog>
    </GalleryContext.Provider>
  )
}
