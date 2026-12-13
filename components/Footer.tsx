import Link from 'next/link'
import { Brand } from './Header'
import type { Locale } from '@/lib/translations'
import s from './Explore.module.css'

export default function Footer({ locale }: {locale:Locale}) {
  const ro = locale === 'ro'
  const root = ro ? '' : '/en'
  return <footer className={s.footer}><div className={s.wrap}>
    <Brand locale={locale}/>
    <nav aria-label={ro ? 'Linkuri utile' : 'Useful links'}>
      <Link href={root + '/destinations'}>{ro ? 'Destinații' : 'Destinations'}</Link>
      <Link href={root + '/about'}>{ro ? 'Despre noi' : 'About'}</Link>
      <Link href={root + '/contact'}>Contact</Link>
      <Link href={root + '/privacy'}>{ro ? 'Confidențialitate' : 'Privacy'}</Link>
      <Link href={root + '/terms'}>{ro ? 'Termeni' : 'Terms'}</Link>
    </nav>
    <small>© {new Date().getFullYear()} TopLocuri.ro</small>
  </div></footer>
}
