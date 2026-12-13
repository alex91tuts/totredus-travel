import Link from 'next/link'
import { MapPin } from 'lucide-react'
import type { Locale } from '@/lib/translations'
import { mediaPath } from '@/lib/media'
import { Save } from './SavedPlaces'
import s from './Explore.module.css'

export function PlaceCard({ locale, slug, title, region, image }: {locale:Locale; slug:string; title:string; region:string; image:string}) {
  const href = (locale === 'ro' ? '/' : '/en/') + slug
  return <div className={s.card}>
    <Link href={href} prefetch={false}>
      <div className={s.frame}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {image && <img loading="lazy" src={mediaPath(image,480)} alt=""/>}
      </div>
      <div className={s.cardCopy}><h3>{title}</h3>{region && <span><MapPin size={14}/>{region}</span>}</div>
    </Link>
    <Save href={href} title={title} locale={locale}/>
  </div>
}
