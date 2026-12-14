// Autorul site-ului: Fabrica de amintiri (Damian și Simina), cu canal de YouTube.
// Articolele vechi poartă „TOREDUS” (rămășiță de la brandul vechi) sau nimic: toate sunt ale lor.
export const AUTHOR_NAME = 'Fabrica de amintiri'
export const AUTHOR_YOUTUBE = 'https://www.youtube.com/c/FabricaDeAmintiri'

export function authorName(raw: unknown) {
  const name = typeof raw === 'string' ? raw.trim() : ''
  return !name || /^to?t?redus$/i.test(name) ? AUTHOR_NAME : name
}

export const isMainAuthor = (name: string) => name.toLowerCase() === AUTHOR_NAME.toLowerCase()
