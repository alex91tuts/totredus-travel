import type { Post } from '@/lib/posts'
import type { Locale } from '@/lib/translations'
import PlaceFilter from './PlaceFilter'

export default function FilteredPostsGrid({posts, locale, isCountry}: {posts:Post[];locale:Locale;isCountry?:boolean}) {
  // Avoid sending raw MDX and unused frontmatter to the browser on every country page.
  const cards = posts.map(({frontmatter:f})=>({
    slug:f.slug, title:f.title, image:f.featuredImage,
    region:String((locale==='ro'?f.oras:f.city) || f.oras || f.city || f.tara || ''),
    categories:[1,2,3].map(i=>String(f['categorie-generata-'+i] || '')).filter(Boolean),
  }))
  return <PlaceFilter cards={cards} locale={locale} byCity={!!isCountry}/>
}
