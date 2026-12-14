# TopLocuri.ro · jurnal de implementare

## Stare la 14 decembrie 2026

Versiunea publicată înaintea rescrierilor este 667bd84. [Lotul editorial de 33 de ghiduri în română](RAPORT-GHIDURI.md) și corecțiile din șapte fișe de obiective sunt locale. Aceasta este o lucrare separată, solicitată pentru toate ghidurile existente. Ritmul automatizării zilnice rămâne neschimbat.

Am retras includerea automată a descrierilor din fișele atracțiilor. Păstrează traseele și recomandările în corpul ghidului. La modificarea randării, rulează `npx tsx scripts/test-render.ts` și `npm run build`. Testele verifică și urmele vizibile de Markdown sau șabloane vechi.

Exportul local izolat a trecut verificarea celor 387 de pagini din sitemap, inclusiv 349 de articole, 43 de galerii, 16 pagini cu trimiteri spre cazare și 35 cu bilete. Toate cele 41 de adrese de previzualizare din raport au răspuns cu succes. Modificarea locală preexistentă a fișei Arcul de Triumf este exclusă din acest export.

## Istoric · verificări înainte de lansarea din 13 decembrie 2026

Prima etapă tehnică a trecut validarea locală. Compilarea a generat 394 de pagini Next.js, inclusiv rute auxiliare. Auditul a validat 387 de pagini din sitemap, 349 de articole, 36 de galerii, 17 poziții de cazare pe 16 pagini și 35 pentru bilete. Verificarea HTTP a confirmat cele șase adrese Unicode, redirecționări 308, pagini inexistente 404 și limba EN în HTML. Cele trei teste Worker au trecut. Nicio publicare externă. Niciun cont, bucket R2, serviciu de imagini, flux de încărcare sau migrare D1 activat în producție.

Ritmul editorial local este programat la 06, 11 și 16, câte 5 materiale, plus recuperarea pozițiilor lipsă la 21. Nu depăși 15 poziții într-o zi. Nu include materialele utilizatorului în commituri sau lansări fără acordul său.

## Etapa tehnică

Versiunea de referință din producție este e170e0e. Nu folosi comanda ship, fiindcă include automat în commit orice modificare locală. În acest proiect există o modificare a utilizatorului în content/posts/ro/Romania/bucuresti/arcul-de-triumf.mdx care trebuie păstrată separat. Verifică diferențele înainte de publicare. La pregătirea unui export separat folosește căi UTF-8. Exportul anterior a deteriorat șase nume la extragerea arhivei.

- Interfață nouă pentru prima pagină, navigare, catalog, destinații, ghiduri și atracții. Căutare locală, filtre, preferințe în browser, galerie cu navigare din tastatură și prin gesturi.
- Imagini responsive la compilare. Pentru imagini noi verifică legătura cu locul și dreptul comercial. Păstrează sursa, autorul, licența exactă, modificările și data fotografiei când poate induce în eroare. Folosește lib/commons.ts sau wikimediaPhotos în MDX. O galerie cu imagini din Grecia asociată greșit cu AFI Cotroceni a fost eliminată din randare.
- Verificări de rutare și SEO pentru RO și EN, sitemap, robots, adrese cu diacritice, URL-uri vechi, pagini juridice și codurile HTTP. Limba HTML este setată în export și la navigare. Folosește npm run build, inclusiv postbuild, la fiecare lansare. Verifică separat npm run check:worker, node --import tsx --test scripts/test-worker.mjs și git diff --check. Testele Worker folosesc servicii simulate și SQLite în memorie.
- Un link comercial direct nu este atribuit automat. Linkurile către Booking și Momondo nu conțin markeri de afiliere. Pentru comisioane confirmă programele aprobate în proiectul TopLocuri, apoi folosește linkurile generate de partener și SubID-uri distincte. Nu inventa identificatori. Testează clicul în raport înainte de a declara atribuirea activă.
- Contorizarea locală agregată pe zi UTC este opțională. Activeaz-o după aplicarea migrației migrations/0002_outbound_counts.sql pe D1, cu OUTBOUND_COUNTS=1 în Worker și NEXT_PUBLIC_OUTBOUND_COUNTS=1 la compilare. Endpointul acceptă numai pozițiile din out/media/outbound.json. Nu colectează nume, IP, cookie sau identificator de vizitator în tabel. Numără clicurile, inclusiv repetările. Nu reprezintă un raport de venit.
- Contribuțiile foto sunt dezactivate implicit. Formularul apare când există NEXT_PUBLIC_PHOTO_SITEKEY la compilare. Legăturile necesare în Worker sunt PHOTO_INBOX către un bucket R2 privat fără domeniu public, IMAGES către Cloudflare Images, TURNSTILE_SECRET din secretele Worker și ASSETS. Verifică disponibilitatea produselor și eventualele costuri înainte de activare. Turnstile trebuie să accepte domeniul și acțiunea contribute. Testează pe un domeniu de probă, impune o limită de cereri și o politică de expirare pentru pending/. Nu expune fișierele printr-o rută GET. Nu publica automat. Revizuiește licența acordată, drepturile, conținutul, datele personale, metadatele și corespondența cu locul. La acceptare păstrează evidența acordului și codul de retragere, mută fotografia verificată în circuitul editorial și elimină intrările expirate conform politicii stabilite.

## După validarea tehnică

15 operațiuni editoriale în total pe zi, cu data în Europe/Bucharest. Propunerea de distribuție este 6 actualizări RO, 6 localizări EN și 3 materiale noi comerciale sau de planificare. Adaptează distribuția la oportunitățile reale. O operațiune înseamnă un articol într-o singură limbă. Cercetarea, imaginile, corecturile tehnice și verificările obligatorii nu se numără separat.

Păstrează pentru fiecare zi în editorial/AAAA-LL-ZZ.md o listă de maximum 15 intrări unice, cu tip, limbă, adresă, stare, surse și datele verificării. La reluare continuă de la prima poziție incompletă fără dubluri. Nu forța publicarea în lipsa surselor. Pregătește materialele în proiect și păstrează publicarea externă separată.

Începe cu Râșnov și Timișoara, apoi București și Bicaz. Folosește exporturile GSC din 13 decembrie 2026 pentru prioritizare, fără să aduni ancorele cu adresele principale. Caută intențiile noi, verifică suprapunerile și concurența și păstrează URL-urile care au trafic. Include fotografii cât mai numeroase, distincte, relevante și cu drepturi verificate. Verifică tarifele, restricțiile, accesul și programul pe sursele oficiale la redactare. Include sursa și data. Evită experiențele personale inventate. Pentru EN explică transportul și rezervările pentru cei care vin din străinătate. Verifică linkurile reciproce EN–RO și nu crea al doilea URL pentru aceeași intenție.

Folosește scripturi locale pentru verificările repetitive, Luna pentru inventare, Sol pentru sarcinile de rutină, Astra pentru decizii, revizie, arhitectură și subiecte sensibile. Refă compilarea și verificările înaintea fiecărei livrări.
