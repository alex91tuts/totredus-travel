import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Encode_Sans_Condensed, Oxygen } from 'next/font/google'
import ThemeProvider from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'TopLocuri | Ghiduri de călătorie',
  description: 'Destinații, idei de weekend și ghiduri de călătorie din România și Europa.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
}

// Aceleași fonturi ca pe totredus.ro (20.12.2026): Oxygen pentru text, Encode Sans Condensed pentru titluri.
const oxygen = Oxygen({ weight: ['400', '700'], subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-body', fallback: ['system-ui', 'arial'] })
const encodeCondensed = Encode_Sans_Condensed({ weight: ['600', '700'], subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-heading', fallback: ['Arial Narrow', 'system-ui', 'arial'] })

export const viewport: Viewport = { viewportFit: 'cover' }

// Travelpayouts site verification and Drive loader, copied as given in the Travelpayouts account
// (Tools → project → Drive). Must stay in <head> of every page for the ownership check.
// 14.12.2026: același loader, pornit după evenimentul load, în primul moment liber (scriptul bloca ~1 s pe mobil
// și strica LCP/TBT). Linkurile partenerilor sunt convertite tot de el, la câteva sute de ms după afișare.
const travelpayoutsDrive = `(function () {
  function load() {
    var script = document.createElement("script");
    script.async = 1;
    script.setAttribute("data-cmp-ab","2");
    script.src = 'https://emrld.ltd/NjE2NzMw.js?t=616730';
    document.head.appendChild(script);
  }
  function idle() { window.requestIdleCallback ? requestIdleCallback(load, { timeout: 2000 }) : setTimeout(load, 300); }
  if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
})();`

// Clickuri pe linkurile partenerilor, numărate în afiliere-dashboard (pagina, partenerul; fără cookie sau identificator).
// Prinde și linkul original (booking.com…) și pe cel convertit de Drive (emrld.ltd/re?...&u=<destinație>).
const affiliateClicks = `(function () {
  var DEST = 'https://afiliere-dashboard.locuirivizitat.workers.dev/webhook/click';
  var PARTNERS = /(^|\\.)(booking\\.com|getyourguide\\.[a-z.]+|viator\\.com|tiqets\\.com|welcomepickups\\.com|momondo\\.[a-z.]+|kiwi\\.com|klook\\.com|rentalcars\\.com|discovercars\\.com|airalo\\.com|aviasales\\.[a-z.]+)$/;
  var REDIRECTS = /(^|\\.)(emrld\\.ltd|tp\\.media|tpk\\.[a-z]+|tp\\.st|travelpayouts\\.com)$/;
  function host(s) { try { return new URL(s).hostname.toLowerCase().replace(/^www\\./, ''); } catch (e) { return ''; } }
  function store(a) {
    var h = host(a.href);
    if (PARTNERS.test(h)) return h;
    if (!REDIRECTS.test(h)) return null;
    var u; try { u = new URL(a.href).searchParams.get('u'); } catch (e) {}
    var d = u ? host(u) : '';
    return d && PARTNERS.test(d) ? d : '';
  }
  function on(ev) {
    if (ev.type === 'auxclick' && ev.button !== 1) return;
    var a = ev.target instanceof Element ? ev.target.closest('a[href]') : null;
    var s = a ? store(a) : null;
    if (s === null || !navigator.sendBeacon) return;
    try { navigator.sendBeacon(DEST, JSON.stringify({ path: location.pathname, network: 'travelpayouts', store: s })); } catch (e) {}
  }
  addEventListener('click', on, true);
  addEventListener('auxclick', on, true);
})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro" className={`${oxygen.variable} ${encodeCondensed.variable}`} suppressHydrationWarning>
      <head>
        <script data-cfasync="false" data-cmp-ab="2" dangerouslySetInnerHTML={{ __html: travelpayoutsDrive }}/>
        <script dangerouslySetInnerHTML={{ __html: affiliateClicks }}/>
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
