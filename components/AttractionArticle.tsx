import LazyWidgets from './LazyWidgets'
import PhotoContribution from './PhotoContribution'
import OutboundEvents from './OutboundEvents'
import TravelGallery from './TravelGallery'
import { GalleryCover, GalleryPreview } from './TravelGalleryLightbox'
import { Save } from './SavedPlaces'
import { mediaPath } from '@/lib/media'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, BookOpen, ChevronDown, MapPin, Plane } from 'lucide-react'
import AuthorBox from '@/components/AuthorBox'
import Breadcrumb from '@/components/Breadcrumb'
import { getCategoryName } from '@/lib/categoryMap'
import { type Post } from '@/lib/posts'
import { getTranslations, type Locale } from '@/lib/translations'
import styles from './AttractionArticle.module.css'

interface AttractionArticleProps {
  guide?: boolean
  post: Post
  relatedPosts: Post[]
  locale: Locale
}

function getPlace(value: unknown) {
  if (typeof value !== 'string') return

  const name = value.trim()
  const slug = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, '-')
  if (!slug || ['mai-multe', 'altele', 'de-vizitat'].includes(slug)) return

  return {
    name: name === name.toUpperCase()
      ? name.toLowerCase().replace(/(^|[\s-])[^\s-]/g, part => part.toUpperCase())
      : name,
    slug,
  }
}

function getImage(src: string) {
  if (/^https?:\/\//i.test(src)) return src
  if (src.startsWith('/') && existsSync(join(process.cwd(), 'public', src.slice(1)))) return src
}

function getDisplayDate(date: string, locale: Locale) {
  const romanianDate = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(date.trim())
  const value = romanianDate
    ? new Date(Date.UTC(Number(romanianDate[3]), Number(romanianDate[2]) - 1, Number(romanianDate[1])))
    : new Date(date)

  if (Number.isNaN(value.getTime())) return

  return {
    iso: value.toISOString().slice(0, 10),
    label: new Intl.DateTimeFormat(locale === 'ro' ? 'ro-RO' : 'en-GB', {
      dateStyle: 'medium',
      timeZone: 'UTC',
    }).format(value),
  }
}

export default function AttractionArticle({ post, relatedPosts, locale, guide = false }: AttractionArticleProps) {
  const { frontmatter, tableOfContents, attractionContacts } = post
  const t = getTranslations(locale)
  const ro = locale === 'ro'
  const prefix = ro ? '' : '/en'
  const country = getPlace(frontmatter.tara || frontmatter.country)
  const city = getPlace(ro
    ? frontmatter.oras || frontmatter.city
    : frontmatter.city || frontmatter.oras)
  const cityHref = city && `${prefix}/${city.slug}`
  const location = Array.from(new Set([city?.name, country?.name].filter(Boolean))).join(', ')
  const photo = getImage(frontmatter.featuredImage)
  const date = getDisplayDate(frontmatter.date, locale)
  const updated = typeof frontmatter['date-modified'] === 'string'
    ? getDisplayDate(frontmatter['date-modified'], locale)
    : undefined
  const showUpdate = updated && (!date || updated.iso > date.iso)
  // Data la care au fost verificate prețurile din articol (frontmatter `preturi-verificate`).
  // Rutina trimestrială „toplocuri-preturi” o actualizează după reverificare.
  const pricesChecked = typeof frontmatter['preturi-verificate'] === 'string'
    ? getDisplayDate(frontmatter['preturi-verificate'], locale)
    : null
  const categories = Array.from(new Set([
    frontmatter['categorie-generata-1'],
    frontmatter['categorie-generata-2'],
    frontmatter['categorie-generata-3'],
  ].filter(Boolean))).map(code => getCategoryName(String(code), locale))
  const split = frontmatter.title.indexOf(': ')
  const hasSubtitle = split > 0 && split <= 52
  const headline = hasSubtitle ? frontmatter.title.slice(0, split) : frontmatter.title
  const subtitle = hasSubtitle ? frontmatter.title.slice(split + 2) : ''
  const contentsLabel = ro ? 'Cuprins' : 'Contents'
  const firstSection = guide ? 'ghid' : attractionContacts ? 'informatii-vizita' : tableOfContents[0]?.id
  const hasSidebar = Boolean(attractionContacts || tableOfContents.length)

  const contentsLinks = tableOfContents.length > 0 && (
    <nav aria-label={contentsLabel}>
      <ul className={styles.contentsList}>
        {tableOfContents.map(item => (
          <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>
        ))}
      </ul>
    </nav>
  )

  const article = (
    <article className={styles.article} data-guide={guide || undefined}>
      <div className={styles.shell}>
        <div className={styles.trail}>
          <Breadcrumb locale={locale} items={[
            { label: t.breadcrumb.home, href: prefix || '/' },
            ...(country ? [{ label: country.name, href: `${prefix}/${country.slug}` }] : []),
            ...(city ? [{ label: city.name, href: cityHref }] : []),
            { label: headline },
          ]} />
        </div>

        <header className={photo ? styles.hero : `${styles.hero} ${styles.heroWithoutPhoto}`}>
          <div className={styles.heroCopy}>
            {location && (
              <p className={styles.location}><MapPin size={16} aria-hidden="true" />{location}</p>
            )}
            <h1 className={styles.title}>
              {headline}
              {subtitle && <><span className="sr-only">: </span><span className={styles.subtitle}>{subtitle}</span></>}
            </h1>
            {frontmatter.excerpt && <p className={styles.deck}>{frontmatter.excerpt}</p>}

            {(frontmatter.author || date || showUpdate || pricesChecked) && (
              <div className={styles.meta}>
                {frontmatter.author && <span>{frontmatter.author}</span>}
                {showUpdate ? (
                  <time dateTime={updated.iso}>{ro ? 'Actualizat la' : 'Updated'} {updated.label}</time>
                ) : date && <time dateTime={date.iso}>{date.label}</time>}
                {pricesChecked && (
                  <span className={styles.pricesChecked}>
                    {ro ? 'Prețuri verificate la' : 'Prices checked on'} <time dateTime={pricesChecked.iso}>{pricesChecked.label}</time>
                  </span>
                )}
              </div>
            )}

            {firstSection && (
              <a className={styles.heroAction} href={`#${firstSection}`}>
                {guide ? (ro ? 'Citește ghidul' : 'Read guide') : (ro ? 'Planifică vizita' : 'Plan your visit')}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            )}
            {post.htmlContent.includes('id="zboruri"') && (
              <a className={`${styles.heroAction} ${styles.heroFlights}`} href="#zboruri">
                <Plane size={16} aria-hidden="true" />
                {ro ? 'Vezi zboruri' : 'See flights'}
              </a>
            )}
            <Save href={prefix + '/' + frontmatter.slug} title={headline} locale={locale} label />
          </div>
          {photo && (
            <div className={styles.photo}>
              <GalleryCover>
                <Image src={mediaPath(photo, 960)} alt={headline} fill priority sizes="(max-width: 767px) 100vw, (max-width: 1280px) 54vw, 680px" />
              </GalleryCover>
            </div>
          )}
        </header>

        {categories.length > 0 && (
          <ul className={styles.categories} aria-label={ro ? 'Categorii' : 'Categories'}>
            {categories.map(category => <li key={category}>{category}</li>)}
          </ul>
        )}

        <div className={hasSidebar ? styles.layout : `${styles.layout} ${styles.layoutWithoutSidebar}`}>
          {hasSidebar && (
            <aside className={styles.sidebar}>
              {attractionContacts && (
                <section id="informatii-vizita" className={styles.panel} aria-labelledby="titlu-informatii-vizita">
                  <h2 className={styles.panelTitle} id="titlu-informatii-vizita">
                    <MapPin size={18} aria-hidden="true" />
                    {ro ? 'Informații de vizitare' : 'Visitor information'}
                  </h2>
                  <div className={styles.contacts} dangerouslySetInnerHTML={{ __html: attractionContacts }} />
                </section>
              )}
              {contentsLinks && (
                <>
                  <section className={`${styles.panel} ${styles.desktopContents}`}>
                    <h2 className={styles.panelTitle}><BookOpen size={18} aria-hidden="true" />{contentsLabel}</h2>
                    {contentsLinks}
                  </section>
                  <details className={`${styles.panel} ${styles.mobileContents}`}>
                    <summary className={styles.panelTitle}>
                      <BookOpen size={18} aria-hidden="true" />
                      {contentsLabel}
                      <ChevronDown size={18} aria-hidden="true" />
                    </summary>
                    {contentsLinks}
                  </details>
                </>
              )}
            </aside>
          )}

          <div className={styles.readingColumn}>
            <div id={guide ? 'ghid' : undefined} className={styles.prose} dangerouslySetInnerHTML={{ __html: post.htmlContent }} />
            <GalleryPreview />
            {post.htmlContent.includes('data-widget-src') && <LazyWidgets />}
            {process.env.NEXT_PUBLIC_OUTBOUND_COUNTS === '1' && (
              <OutboundEvents slug={frontmatter.slug} locale={locale}/>
            )}
            {process.env.NEXT_PUBLIC_PHOTO_SITEKEY && (
              <PhotoContribution slug={frontmatter.slug} locale={locale} sitekey={process.env.NEXT_PUBLIC_PHOTO_SITEKEY} />
            )}
            {frontmatter.tags.length > 0 && (
              <ul className={`${styles.categories} ${styles.tags}`} aria-label={ro ? 'Etichete' : 'Tags'}>
                {Array.from(new Set(frontmatter.tags)).map(tag => <li key={tag}>{tag}</li>)}
              </ul>
            )}
            {frontmatter.author && <AuthorBox author={frontmatter.author} locale={locale} />}
          </div>
        </div>

        {relatedPosts.length > 0 && (
          <section className={styles.related} aria-labelledby="atractii-apropiere">
            <div className={styles.relatedHeader}>
              <h2 id="atractii-apropiere">{ro ? 'Mai multe locuri de vizitat' : 'More places to visit'}</h2>
              {city && cityHref && (
                <Link href={cityHref}>{city.name}<ArrowRight size={17} aria-hidden="true" /></Link>
              )}
            </div>
            <ul className={styles.relatedGrid}>
              {relatedPosts.slice(0, 3).map(({ frontmatter: item }) => {
                const image = getImage(item.featuredImage)
                return (
                  <li key={item.slug}>
                    <Link href={`${prefix}/${item.slug}`} className={styles.relatedCard}>
                      {image && (
                        <div className={styles.relatedPhoto}>
                          <Image src={mediaPath(image, 480)} alt="" fill sizes="(max-width: 639px) 100vw, (max-width: 959px) 50vw, 400px" />
                        </div>
                      )}
                      <span>{item.title}<ArrowRight size={18} aria-hidden="true" /></span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        )}
      </div>
    </article>
  )

  return <TravelGallery post={post} locale={locale}>{article}</TravelGallery>
}
