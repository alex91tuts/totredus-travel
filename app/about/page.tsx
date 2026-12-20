import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { ArrowRight, Camera, Facebook, HandCoins, NotebookPen } from 'lucide-react'
import type { Metadata } from 'next'
import { AUTHORS } from '@/lib/author'
import { getHomeData } from '@/lib/home'
import { type Locale } from '@/lib/translations'
import a from '@/components/About.module.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://toplocuri.ro'
const description = 'Suntem Alex și Mariana. Scriem despre locurile prin care am fost și pregătim ghiduri bine documentate pentru locurile în care urmează să ajungem.'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Despre noi: Alex și Mariana | TopLocuri',
    description,
    alternates: {
      canonical: `${siteUrl}/about`,
      languages: { ro: `${siteUrl}/about`, en: `${siteUrl}/en/about` },
    },
  }
}

const photos = [
  { src: '/images/travel/malta/cazare-valletta-balcoane.webp', place: 'Valletta, Malta' },
  { src: '/images/travel/bari/polignano-lama-monachile.webp', place: 'Polignano a Mare' },
  { src: '/images/travel/roma/castel-sant-angelo.webp', place: 'Roma' },
]

export default function AboutPage() {
  const locale: Locale = 'ro'
  const { stats } = getHomeData()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Despre noi',
    url: `${siteUrl}/about`,
    inLanguage: 'ro-RO',
    description,
    mainEntity: {
      '@type': 'Organization',
      name: 'TopLocuri',
      url: `${siteUrl}/`,
      founder: AUTHORS.map(p => ({ '@type': 'Person', name: p.name, sameAs: [p.facebook] })),
    },
  }

  return (
    <main className="min-h-screen bg-background w-full overflow-x-hidden">
      <Header locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className={a.page}>
        <div className={a.wrap}>
          <section className={a.hero}>
            <div>
              <span className={a.eyebrow}>Despre noi</span>
              <h1>Suntem Alex și Mariana</h1>
              <p className={a.lead}>
                TopLocuri e locul în care strângem tot ce aflăm despre călătorii. Scriem despre locurile prin care am fost,
                cu pozele noastre și cu ce am învățat pe drum. Și pregătim, la fel de atent, ghiduri pentru locurile în care
                n-am ajuns încă, dar care sunt pe lista noastră.
              </p>
              <div className={a.people}>
                {AUTHORS.map(p => (
                  <a key={p.name} href={p.facebook} target="_blank" rel="noopener me">
                    <b>{p.name.charAt(0)}</b>{p.name}<Facebook size={16} aria-label="pe Facebook"/>
                  </a>
                ))}
              </div>
            </div>

            <div className={a.collage}>
              {photos.map((p, i) => (
                <figure key={p.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.place} loading={i === 0 ? 'eager' : 'lazy'}/>
                  <figcaption>{p.place}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <ul className={a.facts} aria-label="TopLocuri pe scurt">
            <li><b>{stats.guides}</b>ghiduri de călătorie</li>
            <li><b>{stats.places}</b>orașe, zone și țări</li>
            <li><b>2</b>autori, aceleași reguli pentru fiecare articol</li>
          </ul>

          <section className={a.section} aria-labelledby="t-articole">
            <h2 id="t-articole">Două feluri de articole</h2>
            <p className={a.intro}>
              Nu putem fi peste tot, dar putem pregăti bine fiecare drum. De aceea pe TopLocuri vei găsi două feluri de ghiduri.
            </p>
            <div className={a.kinds}>
              <article className={`${a.kind} ${a.dark}`}>
                <Camera aria-hidden="true"/>
                <h3>Din călătoriile noastre</h3>
                <p>Locuri în care am fost. Le povestim cu pozele noastre și cu detaliile pe care le afli doar acolo.</p>
                <ul>
                  <li>poze făcute de noi, nu luate de pe internet</li>
                  <li>ce ne-a plăcut și ce am face altfel data viitoare</li>
                  <li>traseele, cazările și costurile noastre reale</li>
                </ul>
              </article>
              <article className={a.kind}>
                <NotebookPen aria-hidden="true"/>
                <h3>Documentate înainte de drum</h3>
                <p>Locuri pe care nu le-am vizitat încă, dar urmează. Le pregătim cum ne pregătim și noi o călătorie.</p>
                <ul>
                  <li>programul și prețurile luate din surse oficiale, cu data verificării</li>
                  <li>zonele bune pentru cazare și cum ajungi de la aeroport</li>
                  <li>le completăm cu pozele și impresiile noastre după ce ajungem</li>
                </ul>
              </article>
            </div>
          </section>

          <section className={a.section} aria-labelledby="t-bani">
            <h2 id="t-bani">Cum se ține site-ul</h2>
            <div className={a.money}>
              <HandCoins aria-hidden="true"/>
              <div>
                <p>
                  Unele linkuri spre cazări, tururi și bilete sunt de afiliere: dacă rezervi prin ele, primim un mic comision,
                  iar prețul pentru tine rămâne același. Le marcăm în fiecare articol.
                </p>
                <p>Nu primim bani ca să lăudăm un hotel sau un tur. Recomandăm doar ce am alege și noi.</p>
              </div>
            </div>
          </section>

          <section className={a.end} aria-labelledby="t-final">
            <div>
              <h2 id="t-final">Unde mergi data viitoare?</h2>
              <p>Caută destinația în ghidurile noastre sau scrie-ne dacă vrei să ajungem și noi acolo.</p>
            </div>
            <div className={a.actions}>
              <Link className={a.primary} href="/destinations" prefetch={false}>Toate destinațiile<ArrowRight size={16} aria-hidden="true"/></Link>
              <Link className={a.ghost} href="/contact" prefetch={false}>Scrie-ne</Link>
            </div>
          </section>
        </div>
      </div>

      <Footer locale={locale} />
    </main>
  )
}
