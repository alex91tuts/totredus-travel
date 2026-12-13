import { commons } from './commons'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Root, RootContent } from 'hast'
import rehypeRaw from 'rehype-raw'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import type { Post } from './posts'

const licenses = {
  'CC BY-SA 3.0 RO': 'https://creativecommons.org/licenses/by-sa/3.0/ro/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
} as const

// Each frontmatter wikimediaPhotos entry describes a verified, locally stored copy.
export interface WikimediaPhoto {
  src: string
  alt: string
  author: string
  authorUrl: string
  sourceUrl: string
  license: keyof typeof licenses
  changes?: string
}

export interface TravelPhoto {
  src: string
  thumbnailSrc: string
  mobileSrc?: string
  alt: string
  credit?: Omit<WikimediaPhoto, 'src' | 'alt'> & { licenseUrl: string }
}

const markdown = remark()
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)

const imageVariables = new Set([
  'featuredImage', 'imagine', 'imagine-big', 'imagine-mobile', 'image', 'meta_image',
  'desktop_main_image', 'mobile_main_image', 'folder', 'keyword', 'title', 'atractie',
])
const placeholderName = /(?:^|[-_])(?:default|placeholder|fallback|generic|no[-_]?image|no[-_]?photo|logo|banner|harta|map)(?=[-_.]|$)/i

function localImagePath(value: unknown, folder: unknown) {
  if (typeof value !== 'string') return

  let pathname: string
  try {
    pathname = decodeURIComponent(value.trim().split(/[?#]/, 1)[0])
  } catch {
    return
  }

  if (!pathname || pathname.startsWith('//')) return
  pathname = pathname.replace(/^\.\//, '').replace(/^\//, '').replace(/^assets\/images\//, 'images/')
  if (!pathname.includes('/') && typeof folder === 'string') {
    pathname = `images/travel/${folder}/${pathname}`
  }

  const segments = pathname.split('/')
  const filename = segments[segments.length - 1]
  if (/[\\:\u0000-\u001f]/.test(pathname) || segments.some(segment => !segment || segment === '.' || segment === '..')) return
  if (!pathname.startsWith('images/') || !/\.(avif|gif|jpe?g|png|webp)$/i.test(filename)) return
  if (segments.some(segment => placeholderName.test(segment))) return

  return pathname
}

function httpsUrl(value: unknown) {
  if (typeof value !== 'string') return
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password) return url
  } catch {
    return
  }
}

export function getTravelPhotos({ content, frontmatter }: Post): TravelPhoto[] {
  const photos: TravelPhoto[] = []
  const photosByHash = new Map<string, TravelPhoto>()
  const sources = new Set<string>()
  const assetCache = new Map<string, { src: string; hash: string } | undefined>()
  const folder: unknown = frontmatter.folder
  const attraction: unknown = frontmatter.atractie
  const title = typeof attraction === 'string' && attraction.trim() ? attraction.trim() : frontmatter.title

  function getAsset(value: unknown) {
    const pathname = localImagePath(value, folder)
    if (!pathname) return
    if (assetCache.has(pathname)) return assetCache.get(pathname)

    try {
      const bytes = readFileSync(join(process.cwd(), 'public', pathname))
      const asset = {
        src: '/' + pathname.split('/').map(encodeURIComponent).join('/'),
        hash: createHash('sha256').update(bytes).digest('hex'),
      }
      assetCache.set(pathname, asset)
      return asset
    } catch {
      assetCache.set(pathname, undefined)
    }
  }

  function addPhoto(hash: string, photo: TravelPhoto, bodyAlt?: string) {
    const existing = photosByHash.get(hash)
    if (existing) {
      if (bodyAlt && !existing.credit && existing.alt === title) existing.alt = bodyAlt
      if (photo.credit) {
        existing.credit = photo.credit
        existing.alt = photo.alt
      }
      return
    }

    photosByHash.set(hash, photo)
    photos.push(photo)
  }

  // These legacy fields describe different sizes of the same cover.
  const cover = getAsset(frontmatter['imagine-big']) ?? getAsset(frontmatter.desktop_main_image)
  const standard = getAsset(frontmatter.imagine)
  const mobile = getAsset(frontmatter['imagine-mobile']) ?? getAsset(frontmatter.mobile_main_image)
  const featured = cover ?? standard ?? getAsset(frontmatter.featuredImage)
    ?? getAsset(frontmatter.image) ?? getAsset(frontmatter.meta_image) ?? mobile

  if (featured) {
    const photo = {
      src: featured.src,
      thumbnailSrc: (standard ?? featured).src,
      mobileSrc: mobile?.src === (standard ?? featured).src ? undefined : mobile?.src,
      alt: title,
    }
    addPhoto(featured.hash, photo)
    for (const variant of [standard, mobile]) {
      if (variant) photosByHash.set(variant.hash, photo)
    }
  }

  for (const field of ['featuredImage', 'image', 'meta_image'] as const) {
    const asset = getAsset(frontmatter[field])
    if (asset) addPhoto(asset.hash, { src: asset.src, thumbnailSrc: asset.src, alt: title })
  }

  // Parse the authored body before the article pipeline expands its legacy includes.
  const body = content.replace(/\{%\s*include\b[\s\S]*?%\}/g, '').replace(
    /\{\{\s*(?:page\.)?([\w-]+)\s*\}\}/g,
    (match, field: string) => {
      const value: unknown = frontmatter[field]
      return imageVariables.has(field) && typeof value === 'string' ? value : match
    },
  )

  function collectImages(node: Root | RootContent) {
    if (node.type === 'element' && node.tagName === 'img') {
      const asset = getAsset(node.properties.src)
      if (asset) {
        const value = node.properties.alt
        const alt = typeof value === 'string' ? value.trim() : ''
        const bodyAlt = alt && !alt.includes('{{') ? alt : undefined
        addPhoto(asset.hash, { src: asset.src, thumbnailSrc: asset.src, alt: bodyAlt || title }, bodyAlt)
      }
    }
    if ('children' in node) node.children.forEach(collectImages)
  }

  collectImages(markdown.runSync(markdown.parse(body)))

  const creditedPhotos = [...(commons[frontmatter.slug] ?? []), ...(Array.isArray(frontmatter.wikimediaPhotos) ? frontmatter.wikimediaPhotos : [])]
  if (Array.isArray(creditedPhotos)) {
    for (const entry of creditedPhotos) {
      if (!entry || typeof entry !== 'object') continue
      const { src, alt, author, authorUrl, sourceUrl, license, changes } = entry as Partial<WikimediaPhoto>
      const source = httpsUrl(sourceUrl)
      const authorLink = httpsUrl(authorUrl)
      if (!source || source.host !== 'commons.wikimedia.org' || !/^\/wiki\/File:.+/i.test(source.pathname)) continue
      if (!authorLink || typeof author !== 'string' || !author.trim() || typeof alt !== 'string' || !alt.trim()) continue
      if (typeof license !== 'string' || !Object.prototype.hasOwnProperty.call(licenses, license)) continue

      const asset = getAsset(src)
      const sourceKey = source.pathname.replace(/%20/g, '_')
      if (!asset || sources.has(sourceKey)) continue

      sources.add(sourceKey)
      addPhoto(asset.hash, {
        src: asset.src,
        thumbnailSrc: asset.src,
        alt: alt.trim(),
        credit: {
          author: author.trim(),
          authorUrl: authorLink.href,
          sourceUrl: source.href,
          license,
          licenseUrl: licenses[license],
          changes: typeof changes === 'string' ? changes.trim() : undefined,
        },
      })
    }
  }

  return photos
}
