import type { Metadata, Viewport } from 'next'
import '@fontsource/montserrat/300.css'
import '@fontsource/montserrat/400.css'
import '@fontsource/montserrat/500.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
import '@fontsource/montserrat/800.css'
import './globals.css'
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <head>
        <script data-cfasync="false" data-cmp-ab="2" dangerouslySetInnerHTML={{ __html: travelpayoutsDrive }}/>
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
