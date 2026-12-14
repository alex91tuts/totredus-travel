import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FilteredPostsGrid from '@/components/FilteredPostsGrid'
import AttractionArticle from '@/components/AttractionArticle'
import GuideArticle from '@/components/GuideArticle'
import { LanguageRouteProvider } from '@/components/LanguageSwitcher'
import { getPostBySlug, getRelatedPostsByCity, getRelatedPostsGeneral, isAttraction } from '@/lib/posts'
import { getLocationPages, getLocationPaths, getPostPageSlugs, getPostPaths, resolveLocalizedContent } from '@/lib/localizedContent'
import { getTranslations } from '@/lib/translations'
import { locationMetadata, postMetadata, postStructuredData } from '@/lib/localizedMetadata'
import { localizedPath } from '@/lib/localizedPaths'

export const dynamicParams = false

export function generateStaticParams() {
  const slugs = [...getPostPageSlugs('en'), ...getLocationPages('en').map(location => location.slug)]
  return slugs.map(slug => ({ locale: 'en', slug }))
}

type PageProps = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params
  if (locale !== 'en') notFound()
  const content = resolveLocalizedContent(locale, slug)
  if (!content) notFound()

  if (content.type === 'location') {
    const { location } = content
    return locationMetadata(location.name, location.posts.length, locale, getLocationPaths(locale, location), location.posts.find(p => p.frontmatter.featuredImage && !p.frontmatter.featuredImage.includes("default"))?.frontmatter.featuredImage)
  }

  const post = await getPostBySlug(content.slug, locale)
  if (!post) notFound()
  return postMetadata(post, locale, content.slug, getPostPaths(content.slug))
}

export default async function PostPage({ params }: PageProps) {
  const { locale, slug: routeSlug } = await params
  if (locale !== 'en') notFound()

  const content = resolveLocalizedContent(locale, routeSlug)
  if (!content) notFound()

  if (content.type === 'location') {
    const { location } = content
    const t = getTranslations(locale)
    const posts = [...location.posts].sort((a, b) =>
      Number(Boolean(b.frontmatter.anchors?.length)) - Number(Boolean(a.frontmatter.anchors?.length))
    )

    return (
      <LanguageRouteProvider paths={getLocationPaths(locale, location)}>
        <main className="min-h-screen bg-background w-full">
          <Header locale={locale} />
          <section className="py-8 md:py-12 lg:py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="mb-8">
                <nav className="text-sm text-muted-foreground mb-4">
                  <Link href={localizedPath(locale)} className="hover:text-foreground">
                    {t.nav.home}
                  </Link>
                  <span className="mx-2">/</span>
                  <span className="text-foreground">{location.name}</span>
                </nav>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                  {location.name}
                </h1>
              </div>

              <FilteredPostsGrid posts={posts} locale={locale} isCountry={location.kind === 'country'} />
            </div>
          </section>
          <Footer locale={locale} />
        </main>
      </LanguageRouteProvider>
    )
  }

  const { slug } = content
  const post = await getPostBySlug(slug, locale, { separateAttractionContacts: true })
  if (!post) notFound()

  const city = post.frontmatter.oras || post.frontmatter.city
  const relatedPosts = city ? getRelatedPostsByCity(city, post.frontmatter.slug, locale, 12, post.frontmatter.tara || post.frontmatter.country) : getRelatedPostsGeneral(post.frontmatter.slug, locale, 12, post.frontmatter.categorie, post.frontmatter.tara || post.frontmatter.country)
  const jsonLd = postStructuredData(post, locale, slug)

  return (
    <LanguageRouteProvider paths={getPostPaths(slug)}>
      {jsonLd.map((data, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />)}

      <main className="min-h-screen bg-background w-full">
        <Header locale={locale} />
        {isAttraction(post.frontmatter) ? (
          <AttractionArticle post={post} relatedPosts={relatedPosts} locale={locale} />
        ) : (
          <GuideArticle post={post} relatedPosts={relatedPosts} locale={locale} />
        )}
        <Footer locale={locale} />
      </main>
    </LanguageRouteProvider>
  )
}
