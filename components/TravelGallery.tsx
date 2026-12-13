import { mediaPath } from '@/lib/media'
import type { Post } from '@/lib/posts'
import type { Locale } from '@/lib/translations'
import { getTravelPhotos } from '@/lib/travelPhotos'
import TravelGalleryLightbox from './TravelGalleryLightbox'

interface TravelGalleryProps {
  post: Post
  locale: Locale
}

export default function TravelGallery({ post, locale }: TravelGalleryProps) {
  const photos = getTravelPhotos(post)
  for (const photo of photos) {
    if (photo.credit) photo.thumbnailSrc = mediaPath(photo.src, 480)
  }
  return photos.length > 1 ? <TravelGalleryLightbox photos={photos} locale={locale} /> : null
}
