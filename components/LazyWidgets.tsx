'use client'

import { useEffect } from 'react'

// Încarcă scripturile widgeturilor externe (zboruri Travelpayouts) doar când cititorul ajunge aproape de ele,
// ca să nu încetinească încărcarea articolului.
export default function LazyWidgets() {
  useEffect(() => {
    const slots = Array.from(document.querySelectorAll<HTMLElement>('[data-widget-src]'))
    if (!slots.length) return
    const load = (slot: HTMLElement) => {
      const src = slot.dataset.widgetSrc
      if (!src || slot.dataset.widgetLoaded) return
      slot.dataset.widgetLoaded = '1'
      const script = document.createElement('script')
      script.async = true
      script.charset = 'utf-8'
      script.src = src
      script.addEventListener('load', () => slot.querySelector('.tl-flights-wait')?.remove())
      slot.appendChild(script)
    }
    if (!('IntersectionObserver' in window)) {
      slots.forEach(load)
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        observer.unobserve(entry.target)
        load(entry.target as HTMLElement)
      })
    }, { rootMargin: '600px 0px' })
    slots.forEach(slot => observer.observe(slot))
    return () => observer.disconnect()
  }, [])
  return null
}
