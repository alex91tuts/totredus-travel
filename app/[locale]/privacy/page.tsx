import { localizedAlternates } from '@/lib/localizedMetadata'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { type Locale, getTranslations } from '@/lib/translations'

export const metadata = { title: 'Privacy policy | TopLocuri', alternates: localizedAlternates('en', { ro: '/privacy', en: '/en/privacy' }) }

export function generateStaticParams() {
    return [{ locale: 'en' }]
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: Locale }> }) {
    const { locale } = await params
    const t = getTranslations(locale)

    return (
        <main className="min-h-screen bg-background w-full flex flex-col">
            <Header locale={locale} />

            <section className="flex-grow py-12 md:py-20">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h1 className="text-4xl md:text-5xl font-bold mb-8 text-foreground text-center">
                        {locale === 'ro' ? 'Politica de Confidențialitate' : 'Privacy Policy'}
                    </h1>

                    <div className="max-w-none space-y-8 text-muted-foreground">
                        <p className="text-xl leading-relaxed">
                            {locale === 'ro'
                                ? 'Confidențialitatea dumneavoastră este importantă pentru noi.'
                                : 'Your privacy is important to us.'}
                        </p>

                        {process.env.NEXT_PUBLIC_PHOTO_SITEKEY && <p>
                          {locale==='ro' ? 'Fotografiile trimise trec prin verificarea anti-spam Cloudflare Turnstile și sunt stocate în Cloudflare R2 pentru moderare, împreună cu acordul de utilizare și pagina aleasă. Pentru retragere, trimite codul primit prin pagina de contact.' : 'Submitted photos use Cloudflare Turnstile for spam prevention and are stored in Cloudflare R2 for moderation with your permission and the selected page. To withdraw a submission, send its reference via the contact form.'}
                        </p>}
                        {process.env.NEXT_PUBLIC_OUTBOUND_COUNTS === '1' && <p>
                          {locale==='ro' ? 'Numărăm zilnic clicurile către paginile de bilete și cazare după articol, limbă și poziția linkului. Tabelul de statistici nu conține identificatori de vizitatori.' : 'We count daily ticket and accommodation clicks by article, language and link position. The counter table contains no visitor identifiers.'}
                        </p>}
                        <div className="space-y-4">
                            <h2 className="text-2xl font-semibold text-foreground">
                                {locale === 'ro' ? '1. Colectarea informațiilor' : '1. Information Collection'}
                            </h2>
                            <p className="leading-relaxed">
                                {locale === 'ro'
                                    ? 'Dacă ne scrii prin formular, primim numele, adresa de e-mail și mesajul, pe care le stocăm în Cloudflare D1 împreună cu data și limba formularului.'
                                    : 'When you contact us we store your name, email address, message, form language and submission date in Cloudflare D1.'}
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-semibold text-foreground">
                                {locale === 'ro' ? '2. Utilizarea informațiilor' : '2. Use of Information'}
                            </h2>
                            <p className="leading-relaxed">
                                {locale === 'ro'
                                    ? 'Folosim mesajele pentru a răspunde solicitărilor și a corecta informațiile despre destinații.'
                                    : 'We use messages to respond to questions and correct information about destinations.'}
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-semibold text-foreground">
                                {locale === 'ro' ? '3. Protecția informațiilor' : '3. Information Protection'}
                            </h2>
                            <p className="leading-relaxed">
                                {locale === 'ro'
                                    ? 'Implementăm o varietate de măsuri de securitate pentru a menține siguranța informațiilor dumneavoastră personale atunci când introduceți, trimiteți sau accesați informațiile dumneavoastră personale.'
                                    : 'We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information.'}
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-semibold text-foreground">
                                {locale === 'ro' ? '4. Preferințe în browser' : '4. Browser preferences'}
                            </h2>
                            <p className="leading-relaxed">
                                {locale === 'ro'
                                    ? 'Tema și lista de locuri salvate sunt păstrate local în browser. Poți elimina locuri din listă sau poți șterge datele site-ului din browser.'
                                    : 'Your theme and saved places are stored in your browser. You can remove places or clear site data in your browser.'}
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-semibold text-foreground">
                                {locale === 'ro' ? '5. Divulgarea către terți' : '5. Third Party Disclosure'}
                            </h2>
                            <p className="leading-relaxed">
                                {locale === 'ro'
                                    ? 'Nu vindem, nu comercializăm și nu transferăm în alt mod către părți externe informațiile dumneavoastră de identificare personală. Acest lucru nu include partenerii de găzduire a site-ului web și alte părți care ne ajută în operarea site-ului nostru web, desfășurarea afacerii noastre sau deservirea dumneavoastră, atâta timp cât aceste părți sunt de acord să păstreze aceste informații confidențiale.'
                                    : 'We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving you, so long as those parties agree to keep this information confidential.'}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer locale={locale} />
        </main>
    )
}
