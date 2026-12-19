import Link from 'next/link'
import { ArrowRight, BadgeCheck, Plane, ReceiptText, MapPin, CalendarDays } from 'lucide-react'
import { getHomeData, formatDate, kindLabel, type HomeItem, type HomeLocation } from '@/lib/home'
import { mediaPath } from '@/lib/media'
import { Save } from './SavedPlaces'
import h from './Home.module.css'

const popular: ReadonlyArray<readonly [string, string]> = [
  ['/roma', 'Roma'], ['/praga', 'Praga'], ['/barcelona', 'Barcelona'], ['/bucuresti', 'București'],
  ['/cabane-cu-ciubar', 'Cabane cu ciubăr'], ['/glamping-romania', 'Glamping'], ['/excursii-zi-bucuresti', 'Excursii de o zi'],
]

const sections: ReadonlyArray<readonly [string, string]> = [
  ['recomandate', 'Recomandate'], ['noutati', 'Articole noi'], ['romania', 'România'], ['europa', 'Europa'],
  ['cazare', 'Unde să stai'], ['inedite', 'Cazări inedite'], ['weekend', 'Idei de weekend'], ['sfaturi', 'Sfaturi practice'],
]

function Img({ src, wide = false }: { src: string; wide?: boolean }) {
  if (!src) return null
  // Variante responsive generate la compilare (scripts/build-media.ts).
  // eslint-disable-next-line @next/next/no-img-element
  return <img loading="lazy" src={mediaPath(src, wide ? 960 : 480)} srcSet={`${mediaPath(src, 480)} 480w, ${mediaPath(src, 960)} 960w`} sizes={wide ? '(max-width: 760px) 100vw, 60vw' : '(max-width: 760px) 70vw, 25vw'} alt=""/>
}

function Head({ id, title, intro, href, more }: { id: string; title: string; intro?: string; href?: string; more?: string }) {
  return <div className={h.head}>
    <div>
      <h2 id={`t-${id}`}>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
    {href && <Link href={href} prefetch={false}>{more}<ArrowRight size={16} aria-hidden="true"/></Link>}
  </div>
}

function Card({ item, showDate = false, showExcerpt = false }: { item: HomeItem; showDate?: boolean; showExcerpt?: boolean }) {
  const href = '/' + item.slug
  return <article className={h.card}>
    <Link href={href} prefetch={false}>
      <div className={h.frame}><Img src={item.image}/></div>
      <div className={h.copy}>
        <span className={h.tag}>{kindLabel[item.kind]}</span>
        <h3>{item.title}</h3>
        {showExcerpt && item.excerpt && <p>{item.excerpt}</p>}
        <span className={h.meta}>
          {item.place && <><MapPin size={13} aria-hidden="true"/>{item.place}</>}
          {showDate && item.date && <><CalendarDays size={13} aria-hidden="true"/><time dateTime={item.date}>{formatDate(item.date)}</time></>}
        </span>
      </div>
    </Link>
    <Save href={href} title={item.short} locale="ro"/>
  </article>
}

function Rail({ items, showDate = false }: { items: HomeItem[]; showDate?: boolean }) {
  return <ul className={h.rail}>{items.map(item => <li key={item.slug}><Card item={item} showDate={showDate}/></li>)}</ul>
}

function Place({ place }: { place: HomeLocation }) {
  return <Link className={h.place} href={'/' + place.slug} prefetch={false}>
    <Img src={place.image}/>
    <div>
      <h3>{place.name}</h3>
      <p>{place.note}</p>
      <span>{place.count} {place.count === 1 ? 'articol' : 'articole'}</span>
    </div>
  </Link>
}

export default function HomeRo() {
  const d = getHomeData()
  const [lead, ...side] = d.featured

  return <div className={h.page}>
    <div className={h.wrap}>
      <div className={h.popular}>
        <span>Căutări populare</span>
        <nav aria-label="Căutări populare">{popular.map(([href, label]) => <Link key={href} href={href} prefetch={false}>{label}</Link>)}</nav>
      </div>

      <ul className={h.stats} aria-label="TopLocuri în cifre">
        <li><b>{d.stats.guides}</b> ghiduri de călătorie</li>
        <li><b>{d.stats.attractions}</b> fișe de obiective turistice</li>
        <li><b>{d.stats.places}</b> orașe, zone și țări</li>
        <li><b>RO · EN</b> ghiduri în două limbi</li>
      </ul>

      <nav className={h.jump} aria-label="Secțiunile paginii">
        {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        <Link href="/destinations" prefetch={false}>Toate destinațiile</Link>
      </nav>

      {lead && <section id="recomandate" className={h.section} aria-labelledby="t-recomandate">
        <Head id="recomandate" title="Recomandate de redacție" intro="Ghidurile la care ne întoarcem cel mai des când planificăm o călătorie."/>
        <div className={h.featured}>
          <article className={h.lead}>
            <Link href={'/' + lead.slug} prefetch={false}>
              <Img src={lead.image} wide/>
              <div className={h.leadCopy}>
                <span className={h.tag}>{kindLabel[lead.kind]}</span>
                <h3>{lead.title}</h3>
                {lead.excerpt && <p>{lead.excerpt}</p>}
              </div>
            </Link>
            <Save href={'/' + lead.slug} title={lead.short} locale="ro"/>
          </article>
          <div className={h.side}>{side.map(item => <Card key={item.slug} item={item}/>)}</div>
        </div>
      </section>}

      <section id="noutati" className={h.section} aria-labelledby="t-noutati">
        <Head id="noutati" title="Articole noi" intro="Cele mai recente ghiduri publicate pe TopLocuri, cu data publicării." href="/cauta" more="Caută în toate ghidurile"/>
        <div className={h.newsLayout}>
          <ul className={h.news}>{d.recent.map(item => <li key={item.slug}><Card item={item} showDate showExcerpt/></li>)}</ul>
          {d.updated.length > 0 && <aside className={h.updated} aria-labelledby="t-actualizate">
            <h3 id="t-actualizate">Actualizate recent</h3>
            <p>Ghiduri mai vechi pe care le-am rescris și verificat din nou.</p>
            <ol>{d.updated.map(item => <li key={item.slug}>
              <Link href={'/' + item.slug} prefetch={false}>{item.short}</Link>
              <time dateTime={item.updated}>actualizat {formatDate(item.updated)}</time>
            </li>)}</ol>
          </aside>}
        </div>
      </section>

      <section id="romania" className={h.section} aria-labelledby="t-romania">
        <Head id="romania" title="Locuri de vizitat în România" intro="Orașe și zone cu ghiduri complete și fișe pentru fiecare obiectiv: program, acces, ce să nu ratezi." href="/romania" more="Toată România"/>
        <div className={h.places}>{d.romania.map(place => <Place key={place.slug} place={place}/>)}</div>
      </section>

      <section id="europa" className={h.section} aria-labelledby="t-europa">
        <Head id="europa" title="City break în Europa" intro="Pentru fiecare oraș: ce să vizitezi, în ce zonă să stai, cum ajungi din aeroport și ce rezervi dinainte." href="/destinations" more="Toate destinațiile"/>
        <div className={`${h.places} ${h.compact}`}>{d.europe.map(place => <Place key={place.slug} place={place}/>)}</div>
        {d.transport.length > 0 && <div className={h.transport}>
          <span><Plane size={16} aria-hidden="true"/>Din aeroport în oraș:</span>
          {d.transport.map(item => <Link key={item.slug} href={'/' + item.slug} prefetch={false}>{item.place.split(',')[0] || item.short}</Link>)}
        </div>}
      </section>

      <section id="cazare" className={h.section} aria-labelledby="t-cazare">
        <Head id="cazare" title="Unde să stai" intro="Zonele comparate și hoteluri alese după note reale de la oaspeți, cu prețuri verificate la data scrierii."/>
        <Rail items={d.stay}/>
      </section>

      <section id="inedite" className={`${h.section} ${h.tinted}`} aria-labelledby="t-inedite">
        <Head id="inedite" title="Cazări inedite în România" intro="Cabane cu ciubăr, A-frame, glamping și camere cu jacuzzi, pentru un weekend altfel." href="/cazari-inedite-romania" more="Ghidul complet"/>
        <Rail items={d.unusual}/>
      </section>

      <section id="weekend" className={h.section} aria-labelledby="t-weekend">
        <Head id="weekend" title="Idei de weekend și excursii de o zi" intro="Plecări scurte, aproape de casă, pentru una-trei zile libere."/>
        <Rail items={d.weekend}/>
      </section>

      <section id="sfaturi" className={h.section} aria-labelledby="t-sfaturi">
        <Head id="sfaturi" title="Sfaturi practice înainte de plecare" intro="Acte, bani, bagaje, telefon și drepturile tale ca pasager, explicate pe scurt."/>
        <ul className={h.tips}>{d.practical.map(item => <li key={item.slug}>
          <Link href={'/' + item.slug} prefetch={false}>
            <h3>{item.short}</h3>
            {item.excerpt && <p>{item.excerpt}</p>}
          </Link>
        </li>)}</ul>
      </section>

      <section className={h.trust} aria-labelledby="t-cum">
        <h2 id="t-cum">Cum lucrăm</h2>
        <ul>
          <li><BadgeCheck aria-hidden="true"/><div><h3>Surse verificate</h3><p>Programul, tarifele și accesul le verificăm pe sursele oficiale și scriem data verificării în articol.</p></div></li>
          <li><ReceiptText aria-hidden="true"/><div><h3>Recomandări transparente</h3><p>Hotelurile și activitățile sunt alese după note și recenzii publice. Când un link este de afiliere, îl marcăm ca atare.</p></div></li>
        </ul>
        <Link href="/about" prefetch={false}>Despre TopLocuri<ArrowRight size={16} aria-hidden="true"/></Link>
      </section>
    </div>
  </div>
}
