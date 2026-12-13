import type { ReactNode } from 'react'
import { mediaPath } from '@/lib/media'
import type { Post } from '@/lib/posts'
import type { Locale } from '@/lib/translations'
import { getTravelPhotos } from '@/lib/travelPhotos'
import TravelGalleryLightbox from './TravelGalleryLightbox'

interface TravelGalleryProps {
  post: Post
  locale: Locale
  children: ReactNode
}

export default function TravelGallery({ post, locale, children }: TravelGalleryProps) {
  const photos = getTravelPhotos(post)
  if (photos.length < 2) return children

  for (const photo of photos) {
    if (photo.credit) photo.thumbnailSrc = mediaPath(photo.src, 480)
    photo.alt = photo.alt.trim().replace(/;+$/, '')
  }

  return (
    <TravelGalleryLightbox photos={photos} locale={locale}>
      {children}
    </TravelGalleryLightbox>
  )
}
