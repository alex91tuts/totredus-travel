import Link from 'next/link'
import { Brand } from './Header'
import type { Locale } from '@/lib/translations'
import s from './Explore.module.css'

const columns: ReadonlyArray<readonly [string, ReadonlyArray<readonly [string, string]>]> = [
  ['România', [['/bucuresti', 'București'], ['/rasnov', 'Râșnov'], ['/timisoara', 'Timișoara'], ['/bicaz', 'Bicaz'], ['/piatra-neamt', 'Piatra Neamț'], ['/sovata', 'Sovata']]],
  ['Europa', [['/roma', 'Roma'], ['/praga', 'Praga'], ['/barcelona', 'Barcelona'], ['/viena', 'Viena'], ['/budapesta', 'Budapesta'], ['/lisabona', 'Lisabona']]],
  ['Planificare', [['/cum-planifici-o-calatorie', 'Cum planifici o călătorie'], ['/cazari-inedite-romania', 'Cazări inedite'], ['/bilete-de-avion-ieftine', 'Bilete de avion ieftine'], ['/asigurare-de-calatorie', 'Asigurare de călătorie'], ['/bagaj-de-mana', 'Bagaj de mână']]],
]

export default function Footer({ locale }: {locale:Locale}) {
  const ro = locale === 'ro'
  const root = ro ? '' : '/en'
  return <footer className={s.footer}><div className={s.wrap}>
    {ro && <div className={s.footerCols}>
      <div className={s.footerAbout}>
        <Brand locale={locale}/>
        <p>Ghiduri de călătorie pentru România și pentru orașele din Europa: ce să vizitezi, unde să stai și cum ajungi.</p>
      </div>
      {columns.map(([title, links]) => <nav key={title} aria-label={title}>
        <h2>{title}</h2>
        {links.map(([href, label]) => <Link key={href} href={href} prefetch={false}>{label}</Link>)}
      </nav>)}
    </div>}
    <div className={s.footerBottom}>
      {!ro && <Brand locale={locale}/>}
      <nav aria-label={ro ? 'Linkuri utile' : 'Useful links'}>
        <Link href={root + '/destinations'}>{ro ? 'Destinații' : 'Destinations'}</Link>
        <Link href={root + '/about'}>{ro ? 'Despre noi' : 'About'}</Link>
        <Link href={root + '/contact'}>Contact</Link>
        <Link href={root + '/privacy'}>{ro ? 'Confidențialitate' : 'Privacy'}</Link>
        <Link href={root + '/terms'}>{ro ? 'Termeni' : 'Terms'}</Link>
      </nav>
      <small>© {new Date().getFullYear()} TopLocuri.ro</small>
    </div>
  </div></footer>
}
