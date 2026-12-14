'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { CalendarDays, ChevronRight, Compass, Globe2, Heart, House, Info, Languages, Mail, MapPin, Menu, Moon, Search, X } from 'lucide-react'
import { localizedPath } from '@/lib/localizedPaths'
import { getTranslations, type Locale } from '@/lib/translations'
import LanguageSwitcher from './LanguageSwitcher'
import PlaceSearch from './PlaceSearch'
import { SavedList, useSaved } from './SavedPlaces'
import { useTheme } from './ThemeProvider'
import ThemeSwitcher from './ThemeSwitcher'
import desktop from './Explore.module.css'
import s from './HeaderNavigation.module.css'

const mobileWidth = '(width < 768px)'
type PanelName = 'search' | 'saved' | 'menu'
type Panel = { name: PanelName; mobile: boolean }

function MenuPanel({ locale, onNavigate }: { locale: Locale; onNavigate: () => void }) {
  const { theme, toggleTheme } = useTheme()
  const ro = locale === 'ro'
  const { nav } = getTranslations(locale)
  const shortcuts = [
    { href: localizedPath(locale), label: nav.home, Icon: House },
    { href: localizedPath(locale, 'destinations'), label: nav.destinations, Icon: Compass },
    ...(ro ? [
      { href: '/romania', label: 'România', Icon: MapPin },
      { href: '/#weekend', label: 'Idei de weekend', Icon: CalendarDays },
      { href: '/#europa', label: 'În Europa', Icon: Globe2 },
    ] : []),
    { href: localizedPath(locale, 'about'), label: nav.about, Icon: Info },
    { href: localizedPath(locale, 'contact'), label: nav.contact, Icon: Mail },
  ]

  return (
    <div className={s.sheetBody}>
      {shortcuts.map(({ href, label, Icon }) => (
        <Link key={href} href={href} prefetch={false} onNavigate={onNavigate} className={s.menuRow}>
          <Icon size={19} aria-hidden="true"/>{label}<ChevronRight size={16} aria-hidden="true"/>
        </Link>
      ))}
      <div className={s.settings}>
        <h3>{ro ? 'Setări' : 'Settings'}</h3>
        <div className={s.menuRow}>
          <Languages size={19} aria-hidden="true"/><span>{ro ? 'Limbă' : 'Language'}</span>
          <div className={s.languageLinks}><LanguageSwitcher onNavigate={onNavigate}/></div>
        </div>
        <button type="button" className={s.menuRow} aria-pressed={theme === 'dark'} onClick={toggleTheme}>
          <Moon size={19} aria-hidden="true"/>{ro ? 'Mod întunecat' : 'Dark mode'}<span className={s.switch} aria-hidden="true"/>
        </button>
      </div>
    </div>
  )
}

export default function HeaderNavigation({ locale, children }: { locale: Locale; children: ReactNode }) {
  const pathname = usePathname()
  const { list, toggle } = useSaved()
  const [panel, setPanel] = useState<Panel | null>(null)
  const [barHidden, setBarHidden] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  const ro = locale === 'ro'
  const { nav } = getTranslations(locale)
  const home = localizedPath(locale)
  const destinations = localizedPath(locale, 'destinations')
  const currentPath = pathname.replace(/\/+$/, '') || '/'
  const savedLabel = ro ? 'Salvate' : 'Saved'
  const savedTitle = ro ? 'Locuri salvate' : 'Saved places'
  const searchLabel = ro ? 'Caută' : 'Search'
  const menuLabel = ro ? 'Meniu' : 'Menu'
  const title = panel?.name === 'search' ? (ro ? 'Caută pe TopLocuri' : 'Search TopLocuri')
    : panel?.name === 'menu' ? menuLabel : savedTitle

  function closePanel() {
    dialog.current?.close()
  }

  function openPanel(event: MouseEvent<HTMLButtonElement>, name: PanelName, mobile: boolean) {
    const element = dialog.current
    if (!element || element.open || window.matchMedia(mobileWidth).matches !== mobile) return

    // Keep focus inside the user gesture so mobile Safari can open the keyboard.
    event.currentTarget.focus({ preventScroll: true })
    flushSync(() => setPanel({ name, mobile }))
    element.showModal()
    if (name === 'search') element.querySelector('input')?.focus({ preventScroll: true })
  }

  useEffect(() => {
    dialog.current?.close()
    setBarHidden(false)
  }, [pathname])

  // Hide the bottom bar while reading downwards, bring it back on any upward scroll.
  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - last
      const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 8
      if (y < 64 || atBottom) setBarHidden(false)
      else if (delta > 6) setBarHidden(true)
      else if (delta < -6) setBarHidden(false)
      if (Math.abs(delta) > 6 || y < 64) last = y
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const breakpoint = window.matchMedia(mobileWidth)
    breakpoint.addEventListener('change', closePanel)
    window.addEventListener('popstate', closePanel)
    window.addEventListener('hashchange', closePanel)
    return () => {
      breakpoint.removeEventListener('change', closePanel)
      window.removeEventListener('popstate', closePanel)
      window.removeEventListener('hashchange', closePanel)
    }
  }, [])

  useEffect(() => {
    const viewport = window.visualViewport
    const element = dialog.current
    if (panel?.name !== 'search' || !element || !viewport) return

    // A mobile keyboard can shrink the visual viewport without moving fixed elements.
    const updateViewport = () => {
      const bottom = document.documentElement.clientHeight - viewport.height - viewport.offsetTop
      element.style.setProperty('--sheet-bottom', `${Math.max(0, bottom)}px`)
      element.style.setProperty('--sheet-viewport', `${viewport.height}px`)
    }
    updateViewport()
    viewport.addEventListener('resize', updateViewport)
    viewport.addEventListener('scroll', updateViewport)
    return () => {
      viewport.removeEventListener('resize', updateViewport)
      viewport.removeEventListener('scroll', updateViewport)
      element.style.removeProperty('--sheet-bottom')
      element.style.removeProperty('--sheet-viewport')
    }
  }, [panel])

  const savedList = <SavedList locale={locale} list={list} onRemove={toggle} onNavigate={closePanel}
    rowClassName={panel?.mobile ? s.savedRow : undefined}/>

  return (
    <>
      <header className={desktop.header}>
        <nav className={desktop.nav} aria-label={ro ? 'Navigare principală' : 'Main navigation'}>
          {children}
          <div className={desktop.actions}>
            <button type="button" className={`${desktop.openSaved} ${s.desktopOnly}`} aria-label={savedTitle}
              aria-haspopup="dialog" aria-controls={id} onClick={event => openPanel(event, 'saved', false)}>
              <Heart size={19} aria-hidden="true"/><span>{savedLabel}</span>{list.length > 0 && <b>{list.length}</b>}
            </button>
            <div className={s.languageLinks}><LanguageSwitcher/></div>
            <div className={s.desktopOnly}><ThemeSwitcher/></div>
          </div>
        </nav>
      </header>

      <nav className={s.bar} data-hidden={barHidden && !panel ? '' : undefined}
        onFocusCapture={() => setBarHidden(false)} aria-label={ro ? 'Navigare rapidă' : 'Quick navigation'}>
        <Link className={s.tab} href={home} prefetch={false} aria-current={currentPath === home ? 'page' : undefined}>
          <span className={s.tabIcon}><House size={20} aria-hidden="true"/></span>{nav.home}
        </Link>
        <Link className={s.tab} href={destinations} prefetch={false} aria-current={currentPath === destinations ? 'page' : undefined}>
          <span className={s.tabIcon}><Compass size={20} aria-hidden="true"/></span>{nav.destinations}
        </Link>
        <button type="button" className={`${s.tab} ${s.searchTab}`} aria-haspopup="dialog" aria-controls={id}
          aria-expanded={panel?.name === 'search'} onClick={event => openPanel(event, 'search', true)}>
          <span className={s.tabIcon}><span className={s.searchButton}><Search size={20} strokeWidth={2.2} aria-hidden="true"/></span></span>
          {searchLabel}
        </button>
        <button type="button" className={s.tab} aria-haspopup="dialog" aria-controls={id}
          aria-label={list.length ? `${savedLabel}, ${list.length}` : undefined}
          aria-expanded={panel?.mobile === true && panel.name === 'saved'} onClick={event => openPanel(event, 'saved', true)}>
          <span className={s.tabIcon}>
            <Heart size={20} aria-hidden="true"/>
            {list.length > 0 && <span className={s.badge} aria-hidden="true">{list.length > 99 ? '99+' : list.length}</span>}
          </span>{savedLabel}
        </button>
        <button type="button" className={s.tab} aria-haspopup="dialog" aria-controls={id}
          aria-expanded={panel?.name === 'menu'} onClick={event => openPanel(event, 'menu', true)}>
          <span className={s.tabIcon}><Menu size={20} aria-hidden="true"/></span>{menuLabel}
        </button>
      </nav>

      <dialog id={id} ref={dialog} className={panel?.mobile ? s.sheet : desktop.dialog} aria-labelledby={`${id}-title`}
        onClose={event => { if (!event.currentTarget.open) setPanel(null) }}
        onClick={event => {
          if (event.target !== event.currentTarget) return
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
          if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) closePanel()
        }}>
        {panel && (panel.mobile ? <>
          <div className={s.sheetHeading}>
            <h2 id={`${id}-title`}>{title}</h2>
            <button type="button" aria-label={ro ? 'Închide' : 'Close'} onClick={closePanel}><X size={21} aria-hidden="true"/></button>
          </div>
          {panel.name === 'menu' && <MenuPanel locale={locale} onNavigate={closePanel}/>}
          {panel.name === 'search' && <PlaceSearch key={locale} locale={locale} onNavigate={closePanel}/>}
          {panel.name === 'saved' && <div className={`${s.sheetBody} ${s.saved}`}>{savedList}</div>}
        </> : <div>
          <div className={desktop.line}>
            <h2 id={`${id}-title`}>{title}</h2>
            <button type="button" aria-label={ro ? 'Închide' : 'Close'} onClick={closePanel}><X aria-hidden="true"/></button>
          </div>
          {savedList}
        </div>)}
      </dialog>
    </>
  )
}
