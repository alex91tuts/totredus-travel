import type { Locale } from './translations'

export const SITE_NAME = 'TopLocuri'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://toplocuri.ro'

export const staticPageSlugs = ['about', 'contact', 'destinations', 'privacy', 'terms']

export type LocalizedPaths = Partial<Record<Locale, string>>

export function localizedPath(locale: Locale, slug?: string): string {
  const prefix = locale === 'ro' ? '' : '/en'
  return slug ? `${prefix}/${encodeURIComponent(slug)}` : prefix || '/'
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href
}

export function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment)
  } catch {
    return segment
  }
}
