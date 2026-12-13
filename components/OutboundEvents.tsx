'use client'

import { useEffect } from 'react'
import type { Locale } from '@/lib/translations'

export default function OutboundEvents({ slug, locale }: { slug:string; locale:Locale }) {
  useEffect(()=>{
    function record(event:MouseEvent) {
      if (!event.isTrusted || event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return
      const link = event.target instanceof Element ? event.target.closest('article a[data-click-type], article a[data-link-type]') : null
      if (!(link instanceof HTMLAnchorElement)) return
      const type = link.dataset.clickType || link.dataset.linkType
      if (type !== 'accommodation' && type !== 'tickets') return
      const group = Array.from(document.querySelectorAll('article a[data-click-type="'+type+'"], article a[data-link-type="'+type+'"]'))
      const placement = type + '-' + (group.indexOf(link)+1)
      const payload = JSON.stringify({locale,slug,placement})
      if (process.env.NEXT_PUBLIC_OUTBOUND_COUNTS === '1') {
        navigator.sendBeacon?.('/api/outbound',payload)
      }
    }
    document.addEventListener('click',record)
    document.addEventListener('auxclick',record)
    return ()=>{document.removeEventListener('click',record);document.removeEventListener('auxclick',record)}
  },[locale,slug])
  return null
}
