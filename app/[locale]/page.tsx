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
import { getTranslations, type Locale } from '@/lib/translations'
import Hero from '@/components/Hero'
import CitiesAttractions from '@/components/CitiesAttractions'
import { localizedAlternates, locationMetadata, postMetadata, postStructuredData } from '@/lib/localizedMetadata'
import { localizedPath, SITE_NAME } from '@/lib/localizedPaths'

export const dynamicParams = false

const postLocale: Locale = 'ro'

export function generateStaticParams() {
  const segments = ['en', ...getPostPageSlugs(postLocale), ...getLocationPages(postLocale).map(location => location.slug)]
  return segments.map(locale => ({ locale }))
}

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params

  if (locale === 'en') {
    const t = getTranslations(locale)
    return {
      title: `${SITE_NAME} | ${t.hero.title}`,
      description: t.hero.subtitle,
      alternates: localizedAlternates(locale, { ro: localizedPath('ro'), en: localizedPath('en') }),
    }
  }

  const content = resolveLocalizedContent(postLocale, locale)
  if (!content) notFound()

  if (content.type === 'location') {
    const { location } = content
    return locationMetadata(location.name, location.posts.length, postLocale, getLocationPaths(postLocale, location), location.posts.find(p => p.frontmatter.featuredImage && !p.frontmatter.featuredImage.includes("default"))?.frontmatter.featuredImage)
  }

  const post = await getPostBySlug(content.slug, postLocale)
  if (!post) notFound()
  return postMetadata(post, postLocale, content.slug, getPostPaths(content.slug))
}

export default async function CombinedPage({ params }: PageProps) {
  const { locale } = await params

  if (locale === 'en') {
    return (
      <main className="min-h-screen bg-background w-full">
        <Header locale={locale as Locale} />
        <Hero locale={locale as Locale} />
        <CitiesAttractions locale={locale as Locale} />
        <Footer locale={locale as Locale} />
      </main>
    )
  }

  const content = resolveLocalizedContent(postLocale, locale)
  if (!content) notFound()

  if (content.type === 'location') {
    const { location } = content
    const t = getTranslations(postLocale)
    const posts = [...location.posts].sort((a, b) =>
      Number(Boolean(b.frontmatter.anchors?.length)) - Number(Boolean(a.frontmatter.anchors?.length))
    )

    return (
      <LanguageRouteProvider paths={getLocationPaths(postLocale, location)}>
        <main className="min-h-screen bg-background w-full">
          <Header locale={postLocale} />
          <section className="py-8 md:py-12 lg:py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="mb-8">
                <nav className="text-sm text-muted-foreground mb-4">
                  <Link href={localizedPath(postLocale)} className="hover:text-foreground">
                    {t.nav.home}
                  </Link>
                  <span className="mx-2">/</span>
                  <span className="text-foreground">{location.name}</span>
                </nav>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                  {location.name}
                </h1>
              </div>

              <FilteredPostsGrid posts={posts} locale={postLocale} isCountry={location.kind === 'country'} />
            </div>
          </section>
          <Footer locale={postLocale} />
        </main>
      </LanguageRouteProvider>
    )
  }

  const { slug } = content
  const post = await getPostBySlug(slug, postLocale, { separateAttractionContacts: true })
  if (!post) notFound()

  const city = post.frontmatter.oras || post.frontmatter.city
  const relatedPosts = city ? getRelatedPostsByCity(city, post.frontmatter.slug, postLocale, 12, post.frontmatter.tara || post.frontmatter.country) : getRelatedPostsGeneral(post.frontmatter.slug, postLocale, 12, post.frontmatter.categorie, post.frontmatter.tara || post.frontmatter.country)
  const jsonLd = postStructuredData(post, postLocale, slug)

  return (
    <LanguageRouteProvider paths={getPostPaths(slug)}>
      {jsonLd.map((data, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />)}

      <main className="min-h-screen bg-background w-full">
        <Header locale={postLocale} />
        {isAttraction(post.frontmatter) ? (
          <AttractionArticle post={post} relatedPosts={relatedPosts} locale={postLocale} />
        ) : (
          <GuideArticle post={post} relatedPosts={relatedPosts} locale={postLocale} />
        )}
        <Footer locale={postLocale} />
      </main>
    </LanguageRouteProvider>
  )
}
