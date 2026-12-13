import type { Root, RootContent } from 'hast'

const siteOrigin = 'https://toplocuri.ro'
const ownHosts = new Set(['toplocuri.ro', 'www.toplocuri.ro'])
const oldHosts = new Set(['totredus.ro', 'www.totredus.ro'])
const romanianAliases = new Map([
  ['biserica-stavropoleos', 'manastirea-stavropoleos'],
])

export function webUrl(value: unknown): URL | undefined {
  if (typeof value !== 'string' || /[\s<>"'{}\\]/.test(value.trim())) return
  try {
    const url = new URL(value.trim())
    if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) return url
  } catch {
    return
  }
}

export function normalizeLegacyHref(href: string, romanianRoutes: ReadonlySet<string>): string | undefined {
  const value = href.trim()
  if (!value || value === '#' || /[{}\\]/.test(value)) return

  const isRootRelative = value.startsWith('/') && !value.startsWith('//')
  const url = isRootRelative ? new URL(value, siteOrigin) : webUrl(value.startsWith('//') ? `https:${value}` : value)
  if (!url || url.port) return value

  const isCurrentSite = isRootRelative || ownHosts.has(url.hostname)
  const match = isCurrentSite
    ? url.pathname.match(/^\/ro(?:\/(.*))?$/)
    : oldHosts.has(url.hostname) && url.pathname.match(/^\/travel(?:\/(.*))?$/)
  if (!match) return value

  const slug = (match[1] || '').replace(/\/$/, '').replace(/^location\//, '')
  const route = romanianAliases.get(slug) ?? slug
  if (!route || romanianRoutes.has(route)) return `/${route}${url.search}${url.hash}`
  // Keep the text when the Romanian route has no counterpart in the current app.
  return undefined
}

export function linkKey(href: string): string {
  const url = webUrl(href)
  if (!url) return href
  return `${url.hostname.replace(/^www\./, '')}${url.pathname.replace(/\/$/, '')}${url.search}${url.hash}`
}

// Operate on parsed HTML so Markdown links and raw anchors follow the same rules.
export function normalizeLegacyLinks(
  root: Root,
  romanianRoutes: ReadonlySet<string>,
  existingLinks: Set<string>
) {
  function visit(node: RootContent): RootContent[] {
    if (node.type !== 'element') return [node]

    node.children = node.children.flatMap(visit) as typeof node.children
    if (node.tagName !== 'a') return [node]

    const href = node.properties.href
    const normalized = typeof href === 'string' ? normalizeLegacyHref(href, romanianRoutes) : undefined
    if (!normalized) {
      // Older HTML may use a named anchor as a jump target.
      if (node.properties.id || node.properties.name) {
        node.tagName = 'span'
        node.properties.id ??= node.properties.name
        delete node.properties.name
        delete node.properties.href
        return [node]
      }
      return node.children
    }

    node.properties.href = normalized
    existingLinks.add(linkKey(normalized))
    return [node]
  }

  root.children = root.children.flatMap(visit)
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]!)
}
