import Link from 'next/link'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeSwitcher from './ThemeSwitcher'
import MobileMenuWrapper from './MobileMenuWrapper'
import { SavedPlaces } from './SavedPlaces'
import { getTranslations, type Locale } from '@/lib/translations'
import s from './Explore.module.css'

export function Brand({locale}: {locale: Locale}) {
  return <Link className={s.brand} href={locale === 'ro' ? '/' : '/en'} aria-label="TopLocuri">
    <svg viewBox="0 0 52 42" width="46" height="38" fill="none" aria-hidden="true">
      <circle cx="33" cy="12" r="9" fill="#F39B4D"/>
      <path d="M2 32 18 7l9 15 6-7 17 20-19-8-7 4-7-10-8 12Z" fill="currentColor"/>
      <path d="M6 38q18-10 38 0-19-4-38 0Z" fill="currentColor"/>
    </svg>TopLocuri
  </Link>
}

export default function Header({ locale }: { locale: Locale }) {
  const ro = locale === 'ro'
  const prefix = ro ? '' : '/en'
  const t = getTranslations(locale)
  const countries = ro ? [{name:'România',slug:'romania'},{name:'Idei de weekend',slug:'#weekend'},{name:'În Europa',slug:'#europa'}] : []
  return <header className={s.header}>
    <nav className={s.nav} aria-label={ro ? 'Navigare principală' : 'Main navigation'}>
      <Brand locale={locale}/>
      <div className={s.menu}>
        <Link href={prefix + '/destinations'}>{ro ? 'Destinații' : 'Destinations'}</Link>
        {ro && <><Link href="/#weekend">Idei de weekend</Link><Link href="/#europa">În Europa</Link></>}
        <Link href={prefix + '/about'}>{t.nav.about}</Link>
        {!ro && <Link href="/en/contact">Contact</Link>}
      </div>
      <div className={s.actions}>
        <SavedPlaces locale={locale}/>
        <div className={s.desktopSettings}><LanguageSwitcher/><ThemeSwitcher/></div>
        <MobileMenuWrapper locale={locale} countries={countries} t={t}/>
      </div>
    </nav>
  </header>
}
