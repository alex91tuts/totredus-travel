import type { MetadataRoute } from 'next'
import { getAllPosts, isUnlisted, type Post } from '@/lib/posts'
import { getLocationPages, getLocationPaths, getPostPageSlugs, getPostPaths } from '@/lib/localizedContent'
import { languageAlternates, parseContentDate } from '@/lib/localizedMetadata'
import { absoluteUrl, localizedPath, staticPageSlugs } from '@/lib/localizedPaths'
import { locales } from '@/lib/translations'

export const dynamic = 'force-static'

function lastModified(post: Post | undefined) {
  return parseContentDate(post?.frontmatter['date-modified']) || parseContentDate(post?.frontmatter.date)
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    entries.push({
      url: absoluteUrl(localizedPath(locale)),
      alternates: { languages: languageAlternates({ ro: localizedPath('ro'), en: localizedPath('en') }) },
    })

    for (const slug of staticPageSlugs) {
      entries.push({ url: absoluteUrl(localizedPath(locale, slug)) })
    }

    const posts = new Map(getAllPosts(locale).map(post => [post.frontmatter.slug, post]))
    for (const slug of getPostPageSlugs(locale)) {
      const post = posts.get(slug)
      if (post && isUnlisted(post.frontmatter)) continue
      entries.push({
        url: absoluteUrl(localizedPath(locale, slug)),
        lastModified: lastModified(posts.get(slug)),
        alternates: { languages: languageAlternates(getPostPaths(slug)) },
      })
    }

    for (const location of getLocationPages(locale)) {
      const latest = location.posts.reduce<Date | undefined>((latest, post) => {
        const date = lastModified(post)
        return date && (!latest || date > latest) ? date : latest
      }, undefined)

      entries.push({
        url: absoluteUrl(localizedPath(locale, location.slug)),
        lastModified: latest,
        alternates: { languages: languageAlternates(getLocationPaths(locale, location)) },
      })
    }
  }

  return entries
}
