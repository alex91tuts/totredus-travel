import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { getAllPosts, isAttraction, isUnlisted } from '../lib/posts'
import { mediaPath } from '../lib/media'
import { getTravelPhotos } from '../lib/travelPhotos'

async function buildMedia() {
  const sources = new Set<string>()
  const dir = path.join(process.cwd(), 'public', 'media')
  fs.mkdirSync(dir, { recursive: true })
  for (const locale of ['ro', 'en'] as const) {
    const index = getAllPosts(locale).filter(post => {
      // Pozele paginilor fără index se pregătesc și ele, dar paginile nu intră în căutare.
      if (post.frontmatter.layout === 'travel') for (const photo of getTravelPhotos(post)) sources.add(decodeURIComponent(photo.src))
      if (post.frontmatter.featuredImage.startsWith('/')) sources.add(post.frontmatter.featuredImage)
      return !isUnlisted(post.frontmatter)
    }).map(post => {
      const f = post.frontmatter
      if (f.layout === 'travel') {
        for (const photo of getTravelPhotos(post)) sources.add(decodeURIComponent(photo.src))
      }
      if (f.featuredImage.startsWith('/')) sources.add(f.featuredImage)
      // [slug, title, city, country, excerpt, thumbnail, kind]; the first four stay in place for the export checks.
      const excerpt = (f.excerpt || '').replace(/\s+/g, ' ').trim()
      return [f.slug, f.title, (locale === 'ro' ? f.oras : f.city) || f.oras || f.city || '', f.tara || f.country || '',
        excerpt.length > 160 ? excerpt.slice(0, 157).replace(/\s+\S*$/, '') + '…' : excerpt,
        f.featuredImage ? mediaPath(f.featuredImage, 480) : '', isAttraction(f) ? 'a' : 'g']
    })
    fs.writeFileSync(path.join(dir, locale + '.json'), JSON.stringify(index))
  }
  for (const name of fs.readdirSync('public/images/commons')) sources.add('/images/commons/' + name)
  for (const src of Array.from(sources)) {
    const original = path.join('public', src)
    if (!fs.existsSync(original) || !fs.statSync(original).isFile()) continue
    for (const width of [480, 960] as const) {
      const file = path.join('public', mediaPath(src, width))
      if (fs.existsSync(file) && fs.statSync(file).mtimeMs >= fs.statSync(original).mtimeMs) continue
      await sharp(original).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 79 }).toFile(file)
    }
  }
}

buildMedia().catch(err => { console.error(err); process.exitCode = 1 })
