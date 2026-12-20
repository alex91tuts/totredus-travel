// Autorii site-ului (Alex, 20.12.2026): Alex și Mariana. Scriu din călătoriile lor și documentează
// locurile în care urmează să ajungă. Înainte, articolele purtau „Fabrica de amintiri” sau „TOREDUS”:
// toate trec acum pe numele lor.
export const AUTHOR_NAME = 'Alex și Mariana'
export const AUTHOR_NAME_EN = 'Alex and Mariana'

export const AUTHORS = [
  { name: 'Alex', facebook: 'https://www.facebook.com/alexandru.pintea.1/' },
  { name: 'Mariana', facebook: 'https://www.facebook.com/dinu.mariana.50' },
] as const

const OLD_NAMES = /^(to?t?redus|fabrica de amintiri|alex (și|si|and) mariana)$/i

export function authorName(raw: unknown, locale: 'ro' | 'en' = 'ro') {
  const name = typeof raw === 'string' ? raw.trim() : ''
  if (!name || OLD_NAMES.test(name)) return locale === 'en' ? AUTHOR_NAME_EN : AUTHOR_NAME
  return name
}

export const isMainAuthor = (name: string) => [AUTHOR_NAME, AUTHOR_NAME_EN].some(n => n.toLowerCase() === name.toLowerCase())
