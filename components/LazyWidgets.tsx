'use client'

import { useEffect } from 'react'

// Widgeturile externe (zboruri Travelpayouts / Kiwi) se încarcă după ce pagina s-a încărcat complet,
// în primul moment liber al browserului: nu încetinesc încărcarea articolului, dar sunt gata
// înainte ca cititorul să ajungă la ele (dacă le încărcam abia la vedere, rămânea un gol câteva secunde).
export default function LazyWidgets() {
  useEffect(() => {
    let cancelled = false
    let idleId: number | undefined
    let timer: ReturnType<typeof setTimeout> | undefined

    const inject = () => {
      if (cancelled) return
      document.querySelectorAll<HTMLElement>('[data-widget-src]').forEach(slot => {
        const src = slot.dataset.widgetSrc
        if (!src || slot.dataset.widgetLoaded) return
        slot.dataset.widgetLoaded = '1'
        const script = document.createElement('script')
        script.async = true
        script.charset = 'utf-8'
        script.src = src
        slot.appendChild(script)
        // Placeholderul dispare când widgetul își inserează conținutul.
        const observer = new MutationObserver(() => {
          const frame = slot.querySelector('iframe')
          if (frame) {
            if (!frame.title) frame.title = document.documentElement.lang === 'en' ? 'Cheap flights search' : 'Căutare de zboruri ieftine'
            slot.classList.add('is-ready')
            observer.disconnect()
          }
        })
        observer.observe(slot, { childList: true, subtree: true })
      })
    }

    const schedule = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(inject, { timeout: 2500 })
      else timer = setTimeout(inject, 800)
    }

    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener('load', schedule)
      if (timer) clearTimeout(timer)
      const w = window as Window & { cancelIdleCallback?: (id: number) => void }
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId)
    }
  }, [])
  return null
}
