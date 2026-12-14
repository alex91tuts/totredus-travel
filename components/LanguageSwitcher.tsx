'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createContext, useContext, type ReactNode } from 'react'
import { locales, type Locale } from '@/lib/translations'
import { decodeSegment, localizedPath, staticPageSlugs, type LocalizedPaths } from '@/lib/localizedPaths'

const LanguageRouteContext = createContext<LocalizedPaths | null>(null)

export function LanguageRouteProvider({ paths, children }: { paths: LocalizedPaths; children: ReactNode }) {
  return <LanguageRouteContext.Provider value={paths}>{children}</LanguageRouteContext.Provider>
}

export default function LanguageSwitcher({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const paths = useContext(LanguageRouteContext)
  const segments = pathname.split('/').filter(Boolean).map(decodeSegment)
  const currentLocale: Locale = segments[0] === 'en' ? 'en' : 'ro'
  const pageSegments = segments[0] === 'en' || segments[0] === 'ro' ? segments.slice(1) : segments
  const staticSlug = pageSegments.length === 1 && staticPageSlugs.includes(pageSegments[0])
    ? pageSegments[0]
    : undefined

  return (
    <div className="flex items-center space-x-2">
      {locales.map(locale => (
        <Link
          key={locale}
          href={paths?.[locale] ?? localizedPath(locale, staticSlug)}
          title={paths && !paths[locale] ? (locale === 'en' ? 'Versiunea în engleză nu există încă. Deschide pagina principală în engleză.' : 'Open the Romanian homepage') : undefined}
          hrefLang={locale}
          lang={locale}
          onNavigate={onNavigate}
          aria-current={currentLocale === locale ? 'page' : undefined}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${currentLocale === locale
            ? 'bg-primary text-primary-foreground'
            : 'text-foreground hover:bg-muted'
          }`}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}
