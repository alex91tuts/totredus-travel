'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import type { Locale } from '@/lib/translations'
import type { TravelPhoto } from '@/lib/travelPhotos'
import styles from './TravelGallery.module.css'

interface TravelGalleryLightboxProps {
  photos: TravelPhoto[]
  locale: Locale
}

function PhotoCredit({ credit }: { credit: NonNullable<TravelPhoto['credit']> }) {
  return (
    <div className={styles.credit}>
      <a href={credit.authorUrl}>{credit.author}</a>
      <a href={credit.licenseUrl}>{credit.license}</a>
      <a href={credit.sourceUrl}>Wikimedia Commons</a>
      {credit.changes && <span>{credit.changes}</span>}
    </div>
  )
}

export default function TravelGalleryLightbox({ photos, locale }: TravelGalleryLightboxProps) {
  const headingId = useId()
  const dialogTitleId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const trigger = useRef<HTMLAnchorElement | null>(null)
  const backdropPress = useRef(false)
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const ro = locale === 'ro'
  const heading = ro ? 'Galerie foto' : 'Photo gallery'
  const multiple = photos.length > 1
  const active = activeIndex === null ? undefined : photos[activeIndex]

  useEffect(() => {
    const modal = dialog.current
    // The attribution link that had focus may have disappeared on a slide change.
    if (modal?.open && !modal.contains(document.activeElement)) closeButton.current?.focus()
  }, [activeIndex])

  function open(event: MouseEvent<HTMLAnchorElement>, index: number) {
    const modal = dialog.current
    if (!modal?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    trigger.current = event.currentTarget
    setActiveIndex(index)
    modal.showModal()
    closeButton.current?.focus()
  }

  function move(delta: number) {
    setActiveIndex(index => index === null ? null : (index + delta + photos.length) % photos.length)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (!multiple || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

    switch (event.key) {
      case 'ArrowLeft':
        move(-1)
        break
      case 'ArrowRight':
        move(1)
        break
      case 'Home':
        setActiveIndex(0)
        break
      case 'End':
        setActiveIndex(photos.length - 1)
        break
      default:
        return
    }

    event.preventDefault()
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (!multiple || event.pointerType !== 'touch' || !event.isPrimary) return
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = swipe.current
    if (start?.id !== event.pointerId) return

    swipe.current = null
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1)
  }

  return (
    <section className={styles.gallery} aria-labelledby={headingId}>
      <h2 className={styles.heading} id={headingId}>{heading}</h2>
      <ul className={styles.grid} role="list">
        {photos.map((photo, index) => (
          <li key={photo.src}>
            <a
              className={styles.thumbnail}
              href={photo.src}
              aria-haspopup="dialog"
              aria-label={ro ? `Deschide fotografia ${index + 1}: ${photo.alt}` : `Open photo ${index + 1}: ${photo.alt}`}
              onClick={event => open(event, index)}
            >
              <picture>
                {photo.mobileSrc && <source media="(max-width: 480px)" srcSet={photo.mobileSrc} />}
                <Image src={photo.thumbnailSrc} alt="" fill loading="lazy" sizes="(max-width: 480px) 50vw, 260px" />
              </picture>
              <span className={styles.expand} aria-hidden="true"><Maximize2 size={15} /></span>
            </a>
            {photo.credit && <PhotoCredit credit={photo.credit} />}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={dialogTitleId}
        onKeyDown={onKeyDown}
        onPointerDown={event => { backdropPress.current = event.target === event.currentTarget }}
        onClick={event => {
          if (backdropPress.current && event.target === event.currentTarget) event.currentTarget.close()
          backdropPress.current = false
        }}
        onClose={() => {
          if (dialog.current?.open) return
          setActiveIndex(null)
          swipe.current = null
          backdropPress.current = false
          trigger.current?.focus()
          trigger.current = null
        }}
      >
        <div>
          <div className={styles.toolbar}>
            <h2 className={styles.dialogTitle} id={dialogTitleId}>{heading}</h2>
            <div className={styles.controls}>
              {multiple && (
                <>
                  <button type="button" className={styles.control} aria-label={ro ? 'Fotografia anterioară' : 'Previous photo'} onClick={() => move(-1)}>
                    <ChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button type="button" className={styles.control} aria-label={ro ? 'Fotografia următoare' : 'Next photo'} onClick={() => move(1)}>
                    <ChevronRight size={22} aria-hidden="true" />
                  </button>
                </>
              )}
              <button ref={closeButton} type="button" className={styles.control} aria-label={ro ? 'Închide galeria' : 'Close gallery'} onClick={() => dialog.current?.close()}>
                <X size={22} aria-hidden="true" />
              </button>
            </div>
          </div>
          {active && activeIndex !== null && (
            <figure className={styles.figure}>
              <div
                className={styles.stage}
                onPointerDown={startSwipe}
                onPointerUp={endSwipe}
                onPointerCancel={() => { swipe.current = null }}
              >
                <Image key={active.src} src={active.src} alt={active.alt} fill sizes="(max-width: 72rem) 100vw, 72rem" loading="eager" draggable={false} />
              </div>
              <figcaption className={styles.caption}>
                <div role="status" aria-atomic="true">
                  {multiple && <span className={styles.count}>{activeIndex + 1} / {photos.length}</span>}
                  <span>{active.alt}</span>
                </div>
                {active.credit && <PhotoCredit credit={active.credit} />}
              </figcaption>
            </figure>
          )}
        </div>
      </dialog>
    </section>
  )
}
