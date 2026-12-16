# Cercetare: Cum ajungi de la aeroport în Istanbul (Istanbul Airport IST și Sabiha Gökçen SAW)

Fișier de cercetare, nu articol. Toate verificările au fost făcute pe 16.12.2026.
Regulă: fiecare cifră are sursa + „verificat 16.12.2026”. Ce nu apare într-o sursă oficială e marcat **NECONFIRMAT oficial**, cu ce spun alte surse separat.

Surse oficiale principale folosite:
- **IBB, tariful oficial de transport public** („Toplu Ulaşım Ücret Tarifeleri”), PDF de 17 pagini publicat pe site-ul Direcției de Transport Public a Primăriei Istanbul. Fișierul se numește „2027ucretler.pdf”, dar toate secțiunile spun „20.07.2026 tarihinden itibaren geçerli olacaktır” (valabil de la 20.07.2026): https://tuhim.ibb.gov.tr/media/27490/2027ucretler.pdf. Conține: taxi, Havaist (HVL), M11, Marmaray, autobuze IETT, feriboturi, bilete de unică folosință, plata cu card bancar, abonamente turistice.
- **Havaist**: site-ul https://hava.ist și API-ul public pe care îl folosește pagina „Sefer Saatleri” (https://hava.ist/api.php?query=get-from-stations și ...?query=get-to-stations-price). De acolo vin prețul pe linie, peronul, durata medie, lungimea traseului și orarul. Plus pagina de condiții (https://hava.ist/iptal-ve-iade-kosullari.php), pagina de stații (https://hava.ist/duraklar.php) și blogul oficial (https://blog.hava.ist/).
- **Havabus**: https://www.havabus.com și paginile de linie https://www.havabus.com/yolcuservisi/taksim-sabihagokcenhavalimani.aspx, .../kadikoy-sabihagokcenhavalimani.aspx, .../yenikapi-sabihagokcen.aspx.
- **Aeroportul IST (iGA)**: https://www.istairport.com/en/airport/airport-transportation, https://www.istairport.com/havalimani/havalimani-ulasim/sehir-ici/toplu-tasima-ile-ulasim?tab=1, https://www.istairport.com/havalimani/havalimani-ulasim/sehir-ici/diger (taxi).
- **Aeroportul SAW**: https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation și subpaginile (metro-en, havabus-en, public-bus, taxi, easy-access-to-...).

Site-uri care NU s-au putut citi (blocate sau inaccesibile pentru accesul automat, 16.12.2026): **metro.istanbul** (conexiune refuzată / timeout), **istanbulkart.istanbul** (conexiune refuzată). De aceea orarele și frecvențele M4, plus regulile Istanbulkart, vin parțial din alte surse și sunt marcate ca atare.

Notă despre cifre în TL: tariful IBB în vigoare e cel din **20.07.2026** (scumpire de 10%, tam bilet de la 42 TL la 46,20 TL, conform presei: https://www.evrensel.net/haber/5992713/sen-basindan-bu-yana-ikinci-istanbulda-toplu-ulasima-yuzde-10-zam, 17.07.2026). Înainte a fost o scumpire de 20% de la 16.02.2026. **Pentru ianuarie 2027 nu am găsit nicio scumpire anunțată** (nici decizie UKOME, nici a Consiliului IBB) până pe 16.12.2026. În ultimii ani au fost scumpiri în ianuarie–februarie, deci e probabil să apară una la începutul lui 2027. Verificat 16.12.2026.

---

## 1. General

### Istanbul Airport (IST)
- **Un singur terminal** de pasageri (aeroportul îl tratează unitar pe toate paginile de transport). Toate mijloacele de transport public pleacă de la **nivelul -2, „Ulaşım Katı” (etajul de transport)**: Havaist, autobuzele IETT, metroul M11 și autocarele interurbane. Sursa: https://www.istairport.com/havalimani/havalimani-ulasim/sehir-ici/toplu-tasima-ile-ulasim?tab=1, verificat 16.12.2026.
  - Havaist: urcare la -2 (pe hartă „TP5”); coborâre la intrările Plecări 1-2-3-4. Havaist scrie pe site „Gelen Yolcu -2. Kattayız” (Sosiri, etajul -2). Surse: istairport.com (link mai sus) și https://hava.ist, verificat 16.12.2026.
  - IETT: urcare la -2 (pe hartă „BUS2”); coborâre la intrările Plecări. Sursa: istairport.com, verificat 16.12.2026.
  - Metroul M11: stația „İstanbul Havalimanı”. Lângă zona de metrou de la Sosiri sunt Çay Saati, Max Brenner, Caffe Nero. Nivelul exact al stației nu e scris în text. Sursa: istairport.com, verificat 16.12.2026.
  - Taxi: stațiile principale sunt la ieșirile Sosiri interne și internaționale din zona Plaza; la Sosiri, toate cele trei culori iau pasageri la **ieșirile 9 și 13**; mașini așteaptă și la etajul Plecări (etajul 2). Sursa: https://www.istairport.com/havalimani/havalimani-ulasim/sehir-ici/diger, verificat 16.12.2026.
- **Distanța până în centru**: aeroportul nu dă o cifră în paginile citite. Havaist dă lungimea traseului: **48 km** până la Taksim, **50 km** până la Sultanahmet, **45 km** până la Beyazıt, **75 km** până la Kadıköy (câmpul „total_distance” din API-ul hava.ist, verificat 16.12.2026). E distanța pe traseul autobuzului, nu în linie dreaptă.

### Sabiha Gökçen (SAW)
- Pe partea **asiatică**, în Pendik/Kurtköy. Aeroportul: „40 km to Kadıköy, 12 km to downtown Pendik, and 50 km to Taksim”. Sursa: https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation, verificat 16.12.2026.
- **Un singur terminal** (cu zone interne și internaționale). Toate autobuzele și taxiurile sunt „in front of the terminal building at arrivals level”. Sursa: https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation/easy-access-to-taksim, verificat 16.12.2026.
- **Stația de metrou M4** are 3 intrări: nr. 1 Terminal intern, Sala CIP și parcare; nr. 2 Hotelul aeroportului; nr. 3 Terminal. Sursa: https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation/metro-en, verificat 16.12.2026.
- Havabus: autobuzele albe „are parked in front of terminal exits at arrival floor”. Sursa: https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation/havabus-en, verificat 16.12.2026. (Pe havabus.com apare și mențiunea „Sabiha Gökçen kalkış noktası: Sabiha Gökçen Metro İstasyonu 1 Nolu Çıkış”, dar e plasată lângă orarul liniei Sakarya, deci nu e clar dacă se aplică și liniilor Taksim/Kadıköy. Vezi „Contradicții”.)
- Havaist spre IST: pasagerii sunt luați „from open car park level at the airport across terminal arrivals”. Sursa: https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation/easy-access-to-istanbul-airport, verificat 16.12.2026.
- Atenție: paginile SAW „Easy access to Sultanahmet/Taksim” au prețuri foarte vechi (Havabus 15 TL, Kadıköy 10 TL). NU se folosesc.

### Companii din România: unde aterizează (NESIGUR, de verificat)
- **Turkish Airlines și TAROM**: București OTP → **IST**. Kayak: „Poți zbura direct cu Turkish Airlines și TAROM” (https://www.ro.kayak.com/zboruri/Bucuresti-Aeroportul-Henri-Coanda-OTP/Istanbul-IST, verificat 16.12.2026). **NECONFIRMAT pe site-urile companiilor.**
- **Pegasus**: București OTP → **SAW**. Kayak: „doar Pegasus Airlines operează în mod regulat zboruri” pe OTP–SAW (https://www.ro.kayak.com/zboruri/Bucuresti-Aeroportul-Henri-Coanda-OTP/Istanbul-Sabiha-Gokcen-SAW, verificat 16.12.2026). **NECONFIRMAT pe flypgs.com.**
- **AJet**: căutările au găsit doar rute AJet din București spre Ankara, nu spre Istanbul. **NECONFIRMAT**.
- **Wizz Air**: nu am găsit o rută Wizz din România spre Istanbul în 2026 (doar București–Antalya în rezultate). **NECONFIRMAT**; wizzair.com nu a fost verificat.
- **Blue Air**: nu mai operează (din 2022, informație generală, nu verificată azi). De nu menționat ca opțiune.
- Pentru articol: formulare prudentă, de tipul „zborurile Turkish Airlines și TAROM aterizează de obicei pe IST, iar cele Pegasus pe SAW; verifică aeroportul pe bilet”.

---

## 2. IST → oraș

### 2.1 Havaist (autobuze de aeroport, operator oficial iGA)

**Prețuri și date pe linie** (API hava.ist, câmpurile price/peron/travel_time/total_distance; verificat 16.12.2026). Codurile diferă după direcție: site-ul Havaist folosește „HVİST-xx” pentru plecările din aeroport și „HVL-xx” pentru plecările din oraș (vezi „Contradicții”).

| Destinație (stații principale) | Cod din aeroport / din oraș | Peron la IST | Preț | Durată medie | Traseu |
|---|---|---|---|---|---|
| **Taksim** (via Beșiktaș, Zincirlikuyu, 4. Levent sau expres via Piyalepaşa, Nurtepe) | HVİST-16 / HVL-9 | **16** | **470 TL** | **90 min** | 48 km |
| **Sultanahmet** (Çatladıkapı, Sirkeci/Eminönü, Şişhane, Türabi Baba, Hasköy, Miniatürk) | HVİST-11 / HVL-13 | **11** | **420 TL** | **110 min** | 50 km |
| **Beyazıt Meydan** (Beyazıt, İBB, Vefa, Fener, Balat, Alibeyköy Metro...) | HVİST-11B / HVL-12 | 11 | **370 TL** | **135 min** | 45 km |
| **Kadıköy** (Kadıköy, Acıbadem Metro, Yenisahra, Tepeüstü) | HVL-6 | **14** | **515 TL** | **120 min** | 75 km |
| **Aksaray** (Aksaray Metro, Ulubatlı, Ayvansaray) | HVİST-12 / HVL-1 | 12 | **470 TL** | 90 min | 53 km |
| **Sabiha Gökçen (SAW)** | HVİST-13 / HVL-11 | 13 | **515 TL** | 120 min | 85 km |
| Merter / Bakırköy | HVİST-10 / HVL-4 | 10 | 420 TL | 80 min | 50 km |
| Otogar (Esenler) | HVİST-5 / HVL-3 | 5 | 370 TL | 90 min | 50 km |

- **Beșiktaș**: nu e linie separată în datele Havaist. Stația „Beşiktaş Meydan” face parte din linia Taksim (HVL-9) și are același preț, **470 TL**. Din Taksim, cursele marcate „portocaliu” trec pe la Beșiktaș (în 15 min), apoi Zincirlikuyu Metrobüs și 4. Levent; cursele „albastre” merg pe la Piyalepaşa și Nurtepe Viyadük, apoi expres spre aeroport. Sursa: anunțul liniei în API hava.ist, verificat 16.12.2026.
- **Stația din Taksim**: „Taksim meydanında bulunan Point Otel önündeki Havaist durağı” (Abdülhak Hamit Cad.). Sursa: https://hava.ist/duraklar.php, verificat 16.12.2026.
- **Stația din Sultanahmet**: „Çatladıkapı Nikah Salonu karşısındaki otobüs durağı” (vizavi de Sala de cununii Çatladıkapı). Sursa: https://hava.ist/duraklar.php, verificat 16.12.2026.
- **Stația din Kadıköy**: „İETT Peronları Haydarpaşa Yakınındaki Peronları”. Sursa: idem.

**Orar (plecări din aeroport)**, API hava.ist, verificat 16.12.2026:
- **Taksim**: 30 de curse pe zi. 00:30, 01:15, 02:15, 04:30, 05:30, 06:30, 07:30, apoi cam la **40–45 min** (08:15 ... 23:00), ultima **23:45**. Deci circulă și noaptea, cu o pauză între 02:15 și 04:30.
- **Sultanahmet**: 26 de curse, prima **07:15**, ultima **23:45**. La 45 min dimineața, la **30 min** între 13:15 și 19:15, apoi rar seara. **Nu circulă noaptea.**
- **Beyazıt**: 8 curse: 07:00, 09:00, 11:15, 13:00, 15:00, 17:00, 19:00, 21:00.
- **Kadıköy**: 19 curse, la circa **75 min**, inclusiv noaptea (00:00, 01:15, 02:30, 03:45, 05:15 ...), ultima 22:45.
- **SAW**: 22 de curse, de la 00:40 la 23:20, ziua în general la o oră.
- **Aksaray**: 27 de curse, de la 00:15 la 23:30, inclusiv 01:15, 02:30, 04:30 noaptea.
- Havaist avertizează că „Trafik, kaza ve operasyonel ihtiyaç halinde” rutele și orele se pot schimba (anunț în API).

**Orar (plecări din oraș spre IST)**, API hava.ist, verificat 16.12.2026:
- Din **Taksim**: 30 de curse, prima **00:30**, apoi 02:45, 03:45, 04:30, 05:30, 06:15, apoi la ~45 min, ultima **23:30**.
- Din **Sultanahmet**: 26 de curse, prima **05:00**, ultima **22:00**.
- Din **Beyazıt**: 07:00, 09:00, ..., 21:00 (la 2 ore).
- Din **Kadıköy**: 19 curse, 00:15, 01:30, 03:00, 04:15, 05:30 ... ultima 23:00.
- Din **SAW** spre IST: 22 de curse, 00:05 ... 22:50.

**Program 24h?** Parțial. Liniile Taksim, Kadıköy, Aksaray, SAW, Merter/Bakırköy, Avcılar au curse și după miezul nopții. Liniile Sultanahmet și Beyazıt nu. Sursa: orarele de mai sus. Pe site nu există o afirmație generală de tipul „24/7” pentru toate liniile.

**Plata**:
- Havaist (blog oficial, 17.05.2026): bilet pe hava.ist, în aplicația Havaist sau în autobuz cu **Istanbulkart, card de credit, card de debit**. Sursa: https://blog.hava.ist/havaist-sultanahmet-hatti-yeniden-hizmette/, verificat 16.12.2026.
- Pe site: „Otobüslerinde kredi kartı geçerlidir” (Visa, Master, Maestro, American Express, Troy, Diners, Discover, JCB). Sursa: https://hava.ist, verificat 16.12.2026.
- Tariful IBB: la liniile HVL, în afară de vânzarea online, se poate plăti „sadece İstanbulkart / QR / Kredi Kartı / Debit Kart”; **nu** se aplică reducere de transfer, reduceri sau abonamente; biletele de unică folosință nu sunt acceptate. Sursa: PDF IBB, secțiunea 12, verificat 16.12.2026.
- **Cash**: tariful IBB spune că pe sistemele feroviare, autobuze și vapoare e interzisă încasarea în numerar („elden ve nakit ücret toplanması yasaktır”, Esaslar art. 8). Pentru Havaist, regula de plată de mai sus nu include numerarul. Concluzie: **fără cash**.
- Biletul cumpărat pe hava.ist / în aplicație (cod QR) e valabil **3 zile (72 h)**, doar pe linia aleasă; nu se returnează banii dacă nu l-ai folosit. Nu există rezervare pe oră. Sursa: https://hava.ist/genel-duyuru.php (anunț din 13.08.2023, încă afișat), verificat 16.12.2026.

**Bagaje** (https://hava.ist/iptal-ve-iade-kosullari.php, verificat 16.12.2026):
- Gratuit: **maximum 2 bagaje, în total 30 kg**, în cala autobuzului. O piesă nu poate depăși **75 × 55 × 30 cm**.
- Ce depășește se ia doar dacă e loc, contra unei taxe de bagaj în plus. API-ul arată „baggage: 120 TL” la toate liniile verificate. Că 120 TL e taxa pentru un bagaj în plus e **inferență** (câmpul nu e explicat pe site).
- Copiii care călătoresc gratuit nu au bagaj inclus; căruciorul și scaunul auto pentru copil sunt gratuite.
- Powerbank-urile, bateriile cu litiu și țigările electronice nu se pun în cală, ci se țin la tine.
- Bagajul se predă personalului înainte de plecare și primești etichetă.

**Copii**: 0–5 ani gratuit **în brațe**; de la 5 ani se plătește locul. Sursa: FAQ pe https://hava.ist, verificat 16.12.2026.

**Accesibilitate**: midibuze accesibile pentru scaun cu rotile; cererea se face cu cel puțin 1 oră înainte la ghișeele Havaist (din aeroport) și cu cel puțin 6 ore înainte (din oraș). Sursa: istairport.com, verificat 16.12.2026.

### 2.2 Metroul M11 (Gayrettepe – İstanbul Havalimanı – Halkalı)

- **Stații** (15, în ordine): Gayrettepe, Kağıthane, Üniversite-Hasdal, Kemerburgaz, Göktürk, İhsaniye, **İstanbul Havalimanı**, Kargo Terminali, Taşoluk, Arnavutköy, İbn Haldun Üniversitesi, Kayaşehir, Olimpiyatköy, Halkalı Stadı, Halkalı. Sursa: istairport.com (ambele pagini), verificat 16.12.2026.
- **Istoric**: 22.01.2023 Kağıthane–Aeroport; 29.01.2024 legătura cu Gayrettepe; 19.03.2024 Taşoluk și Arnavutköy; **20.06.2026** tronsonul Halkalı–Arnavutköy. Sursa: istairport.com, verificat 16.12.2026.
- **Operator**: TCDD Taşımacılık (nu Metro Istanbul). Tariful IBB îl pune la secțiunea „10. TCDD Taşımacılık A.Ş.”. Sursa: PDF IBB, verificat 16.12.2026.
- **Program și frecvență**: ministrul Transporturilor, A. Uraloğlu, 10.09.2026: „Günlük 145 sefer”, „15 dakikalık aralıklarla”; direcția Halkalı→Gayrettepe de la **06:00** până la **23:45**, direcția Gayrettepe→Halkalı de la **05:55** până la **23:55**. Sursa: Habertürk, 10.09.2026 (https://www.haberturk.com/ekonomi/istanbul-havalimani-metrosunda-rekor-3911507), verificat 16.12.2026. Declarație oficială, dar citită prin presă; nu am găsit-o pe un site TCDD/UAB. Orele sunt pentru capetele de linie; ora exactă la stația aeroportului **NECONFIRMAT**.
- **Noaptea**: M11 **nu** circulă non-stop (orele de mai sus). Nu apare în listele de „gece metrosu” (metroul de noapte de weekend) găsite în presă. **NECONFIRMAT oficial** (metro.istanbul inaccesibil).
- **Durata Gayrettepe → Aeroport**: **NECONFIRMAT oficial**. Presa a citat 30 min la deschiderea legăturii cu Gayrettepe (NTV, 2024, pagina a dat 403); un blog de transferuri (kingsworldtransfer.com, actualizat 11.12.2026) dă „about 30 minutes”. O căutare a sugerat „27 de minute”, dar articolul citat (Milliyet, 29.09.2024) nu conține cifra. Pentru articol: „cam 30 de minute”.
- **Tarif M11 (diferit de restul rețelei!)**: tarif pe distanță, după numărul de stații, valabil de la 20.07.2026 (PDF IBB, secțiunea 10.A, verificat 16.12.2026). Bilet întreg (Tam):
  - 1–3 stații: **37,40 TL**
  - 4–6 stații: **42,34 TL**
  - 7–8 stații: **47,89 TL**
  - 9–10: 53,74 TL; 11–12: 59,90 TL; 13–14: 66,39 TL; 15–16: **73,19 TL**
  - Regulă: „Hattın ilk kullanımında maksimum ücret alınacak olup çıkışta varsa kalan mesafe için ücret iadesi yapılacaktır” = la intrare se ia tariful maxim (73,19 TL), iar la ieșire se returnează diferența. **Trebuie să validezi cardul și la ieșire**, altfel plătești maximul (inferență directă din regulă).
  - „Aktarma almaz/verir” = M11 nu primește reducere de transfer (prima călătorie se plătește întreg), dar dă reducere pentru următorul mijloc.
- **Cât costă Aeroport → Gayrettepe**: aeroportul e a 7-a stație de la Gayrettepe, deci 6 tronsoane. Dacă „istasyon sayısı” înseamnă stații parcurse → **42,34 TL** (4–6); dacă se numără și stația de plecare → 47,89 TL (7–8). Documentul nu explică modul de numărare → **NECONFIRMAT oficial** care din cele două. Blogul kingsworldtransfer dă doar intervalul 37,40–73,19 TL.
- **Plata cu card bancar pe M11**: tariful IBB spune că pentru cardurile „open loop” (card de credit, de debit, preplătit) se aplică tariful biletelor de unică folosință (SKB) după numărul de treceri al liniei. La M11, numărul de treceri SKB e **3**, iar biletul de 3 treceri costă **185 TL**. **Inferență** din PDF-ul IBB (secțiunile 7 și 10.A): plata cu cardul bancar la M11 ar putea costa 185 TL, mult peste Istanbulkart. Nu am găsit confirmare practică; de verificat înainte de publicare.
- **Legătura spre Taksim**: la Gayrettepe schimbi pe **M2** (Yenikapı–Hacıosman), coborî la Taksim. Conexiunea M2 la Gayrettepe: Wikipedia (https://en.wikipedia.org/wiki/M11_(Istanbul_Metro), verificat 16.12.2026); pe istairport.com nu e scrisă explicit.
  - Cost cu Istanbulkart (calcul din PDF IBB): M11 (42,34 sau 47,89 TL) + M2 ca prim transfer (**34,40 TL**) = circa **77–82 TL**.
  - Durata totală până la Taksim: **NECONFIRMAT oficial**. Blogul kingsworldtransfer: 50–65 min cu schimbarea.
- **Spre Sultanahmet**: variante uzuale (din ghiduri, **NECONFIRMAT oficial** ca recomandare): M11 → Gayrettepe → M2 până la Vezneciler (apoi ~15 min pe jos) sau până la Yenikapı/Şişhane și mai departe; sau M2 până la Taksim → funicularul **F1** Taksim–Kabataş → tramvaiul **T1** până la Sultanahmet. Cu Istanbulkart, al doilea transfer costă **26,42 TL**, al treilea 17,18 TL (PDF IBB, secțiunea F.1). Durata: blogul kingsworldtransfer dă 60–80 min. Cu bagaje mari, Havaist direct e mai simplu.

### 2.3 Autobuze IETT din IST
- Aeroportul: 5 linii IETT între aeroport și oraș, urcare la -2. Sursa: istairport.com, verificat 16.12.2026.
- Tariful IBB (secțiunea 11, „Havalimanı Otobüs Hatları”), **92,40 TL** fiecare (= 2 bilete întregi):
  - **H-1** Mahmutbey Metro – İstanbul Havalimanı
  - **H-2** Mecidiyeköy – İstanbul Havalimanı
  - **H-3** Halkalı Marmaray – İstanbul Havalimanı
  - **H-6** Yunus Emre Mahallesi – İstanbul Havalimanı
  - **H-8** Hacıosman Metro – İstanbul Havalimanı
  - verificat 16.12.2026
- Orare și frecvențe: **NECONFIRMAT** (nu am citit iett.istanbul pe linie).

### 2.4 Taxi

**Tarife oficiale** (PDF IBB, secțiunea A, „20.07.2026 tarihinden itibaren geçerli”, verificat 16.12.2026). Tariful e pe segmente de mașină; aeroportul face legătura cu culorile:

| | **C și sub (portocaliu/galben)** | **D și electrice 100% (turcoaz)** | Taxiuri convertite (UKOME 2022/12-19.B) | **Lux (negru)** |
|---|---|---|---|---|
| Pornire | **71,94 TL** | **82,73 TL** | 93,52 TL | **122,30 TL** |
| Pe km | **47,92 TL** | **55,10 TL** | 62,29 TL | **81,46 TL** |
| Pe oră (timp) | 598,90 TL | 688,72 TL | 778,56 TL | 1018,12 TL |
| Minim pe cursă | **230 TL** | **265 TL** | 300 TL | **400 TL** |

- Contorul măsoară la fiecare 100 m (4,80 TL la C) și la fiecare minut (9,98 TL la C). Viteza de trecere de la tariful pe distanță la cel pe timp e **12,50 km/h** (în trafic blocat plătești pe minut). Sursa: PDF IBB, verificat 16.12.2026.
- **Culorile la IST**: aeroportul spune că taxiurile sunt în 3 categorii: **negru „E” (lux), turcoaz „D”, portocaliu „C”**. Turcoazul costă cu **15%** mai mult decât portocaliul, negrul cu **70%** mai mult. Tariful e același zi și noapte. Sursa: https://www.istairport.com/havalimani/havalimani-ulasim/sehir-ici/diger, verificat 16.12.2026. Cifrele IBB confirmă rapoartele (82,73 / 71,94 = 1,15; 122,30 / 71,94 = 1,70).
  - Atenție: aeroportul zice „portocaliu” (turuncu), nu „galben”. În oraș, taxiurile clasice sunt cele galbene; legătura galben = segment C e **NECONFIRMAT oficial** în sursele citite, dar se potrivește cu tariful.
- **Taxe de pod/autostradă/tunel**: la taxiurile de la IST, clientul plătește integral podurile, taxa de ieșire de la autogară și autostrăzile cu taxă. La traversarea Asia–Europa prin **Tunelul Avrasya**, clientul plătește și podul la întoarcere (15 Temmuz sau FSM). Sursa: istairport.com (pagina taxi), verificat 16.12.2026.
- **Estimări IST → oraș** (**calcul propriu**, nu sursă oficială): formula IBB × distanța Havaist, fără așteptare în trafic și fără taxe de drum:
  - IST → **Taksim** (~48 km): portocaliu ≈ **2.370 TL**; turcoaz ≈ 2.730 TL; negru ≈ 4.030 TL.
  - IST → **Sultanahmet** (~50 km): portocaliu ≈ **2.470 TL**; turcoaz ≈ 2.840 TL; negru ≈ 4.200 TL.
  - În trafic, prețul crește (tariful pe minut). Blogul kingsworldtransfer.com (cu aceleași tarife IBB) dă **2.230–2.710 TL** IST–Taksim, pentru 45–55 km.
- **Aplicații**: **NECONFIRMAT oficial**. Presa din 2021 spune că IBB a cerut integrarea taxiurilor de la aeroport cu aplicația **iTaksi** (a primăriei). Cele 2.500 de taxiuri noi aprobate de UKOME pot lua clienți doar prin aplicații. BiTaksi nu apare în nicio sursă oficială găsită. Paginile aeroportului nu menționează aplicații.
- **Avertismente** (din experiență generală, **NECONFIRMAT oficial** în sursele citite): cere pornirea taximetrului; nu accepta „preț fix” negociat la ușă; plata cu cardul nu e garantată. Aeroportul dă un număr de contact pentru taxiuri: +90 850 780 7734 (istairport.com, verificat 16.12.2026).

### 2.5 Transfer privat
- Există transferuri private prestabilite (operatori multipli, inclusiv blogul citit mai sus, kingsworldtransfer.com) și închirieri auto la aeroport (meniu istairport.com). Fără prețuri, conform briefului.

---

## 3. SAW → oraș

### 3.1 Havabus (operator la SAW)
Sursa: https://www.havabus.com/yolcuservisi/taksim-sabihagokcenhavalimani.aspx și .../kadikoy-sabihagokcenhavalimani.aspx, verificat 16.12.2026.

- **SAW ↔ Taksim**:
  - **Preț: 485,00 TL** („Ticket Price: ₺ 485,00”)
  - Durată: „approximately **1.5 hours**”, în funcție de trafic
  - Din SAW: la **30 min**, de la **06:30** până la **01:30**. „There are flights for delayed planes between 01:00 - 04:00” (curse pentru zboruri întârziate între 01:00 și 04:00)
  - Din Taksim: la 30 min, de la **03:00** până la **22:00**
  - Stația din Taksim: „Gezi Parkı Metro Çıkışı” (Gümüşsuyu Mah. Cumhuriyet Cad.). Aeroportul SAW spune „Last stop for Taksim is Divan Hotel” (lângă Gezi Parkı)
  - Traseu: spre aeroport Taksim–Beșiktaș–Podul Bosfor–TEM; spre Taksim pe la Kavacık–Podul FSM–1. Levent–Zincirlikuyu–Dolapdere
- **SAW ↔ Kadıköy**:
  - **Preț: 300,00 TL**
  - Durată: „approximately **60 minutes**”
  - Din SAW: 05:45, 06:30, apoi la ~45 min, ultimele 23:30–00:00, 00:30, 01:00, 01:30
  - Din Kadıköy: 03:15, 04:15, 04:45, 05:15, apoi la ~45 min, ultima **23:15**
  - Stația din Kadıköy: „Kadıköy Rıhtım İETT Bus Stops” (stația IETT Altıntepe, str. Abdülhak Hamit). Traseu prin Yenisahra și TEM
- **Yenikapı → SAW**: există pagină cu 9 plecări (07:00 ... 19:00, la 90 min). Fără preț pe pagină. https://www.havabus.com/yolcuservisi/yenikapi-sabihagokcen.aspx, verificat 16.12.2026. Pagina principală nu mai listează Yenikapı între liniile active → **NECONFIRMAT** că mai funcționează.
- **Confirmare IBB**: tariful IBB are liniile **SG-1** Sabiha Gökçen–Kadıköy **300,30 TL** și **SG-2** Sabiha Gökçen–Taksim **485,10 TL**, fără transfer și fără abonament. Aeroportul SAW listează SG-1 și SG-2 la „Public Bus”. Surse: PDF IBB secțiunea 13 și https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation/public-bus, verificat 16.12.2026. Diferența de 0,10 / 0,30 TL față de havabus.com e probabil rotunjire.
- **Plata la Havabus**: **NECONFIRMAT oficial** (site-ul nu spune). Faptul că SG-1/SG-2 apar în tariful de bilet electronic IBB sugerează plata cu Istanbulkart (inferență). Există și „Online Bilet Al” (https://bilet.havabus.com/bilet.php).

### 3.2 Havaist la SAW
- Havaist are la SAW **doar** linia spre IST (HVİST-13 / HVL-11, **515 TL**, 120 min, vezi 2.1) și linii interurbane (Bursa, Balıkesir, Bandırma). Surse: API hava.ist și https://bus.hava.ist/, verificat 16.12.2026.
- Tariful IBB listează și **HVL-13 Sabiha Gökçen – Sultanahmet (405 TL)** și **HVL-14 Sabiha Gökçen – Beyazıt (420 TL)**. Aceste linii **nu apar** în datele Havaist (unde codul HVL-13 e IST–Sultanahmet) și nici pe pagina de autobuze a SAW. **NECONFIRMAT** că funcționează. A nu se recomanda.

### 3.3 Metroul M4 (Kadıköy – Sabiha Gökçen Havalimanı)
- Linia M4 Kadıköy–Sabiha Gökçen „has launched”; corespondență la Kadıköy cu tramvaiul T3 Kadıköy–Moda, feriboturi și linii maritime; din Pendik, cu autobuz IETT spre gara de tren rapid. Sursa: https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation/metro-en, verificat 16.12.2026.
- **Stații, durată, frecvență**: **NECONFIRMAT oficial** (metro.istanbul inaccesibil). Wikipedia (https://en.wikipedia.org/wiki/M4_(Istanbul_Metro), verificat 16.12.2026):
  - 23 de stații de la Kadıköy la Sabiha Gökçen Havalimanı, 33,5 km
  - „Total travel time of the entire line is around **52 minutes**”
  - la **5 min** la ore de vârf
  - extensia până la aeroport deschisă pe 02.10.2022
- **Program**: **NECONFIRMAT oficial**. Presa (gzt.com, orarul de vară 2026) dă prima cursă 06:00 și ultima 00:00, cu **metrou de noapte de vineri dimineața până duminică la 00:00** pe M4. Altă sursă (eleman.net) listează M4 printre liniile cu metrou de noapte în nopțile vineri→sâmbătă și sâmbătă→duminică. Orarul de iarnă 2026–2027: nu l-am găsit.
- **Tarif**: M4 e în rețeaua cu tarif unic. Istanbulkart, bilet întreg: **46,20 TL** prima urcare; transferuri: 34,40 / 26,42 / 17,18 / 17,18 / 17,18 TL (al 1-lea ... al 5-lea). Sursa: PDF IBB, secțiunea F.1, verificat 16.12.2026. Cu card bancar contactless: tariful biletului de o trecere, **65,00 TL** (PDF IBB, secțiunea 7: cardurile „açık çevrim” se taxează ca biletele SKB).
- **Marmaray** la **Ayrılık Çeşmesi** (a 2-a stație de la Kadıköy): Wikipedia confirmă corespondența (din 29.10.2013). Tarif Marmaray, pe distanță (PDF IBB, secțiunea 10.B, TCDD): **37,40 TL** pentru 1–7 stații, 47,74 TL pentru 8–14 stații; „Aktarma almaz/verir”; la intrare se ia maximul, iar la ieșire se returnează diferența. De la Ayrılık Çeşmesi la Sirkeci (pe partea europeană, lângă Eminönü/Sultanahmet) sunt puține stații (prin Üsküdar), deci tariful de bază de 37,40 TL. Numărul exact de stații și durata: **NECONFIRMAT oficial**.
  - Cu card bancar, Marmaray are 3 treceri SKB → **185 TL** (inferență din PDF IBB). De verificat.
- **Feribot Kadıköy → partea europeană** (Șehir Hatları; tarife din PDF IBB secțiunea 3, verificat 16.12.2026):
  - Kadıköy–**Karaköy**: **65,21 TL** (întreg)
  - Kadıköy–**Eminönü**: **65,21 TL**
  - Kadıköy–Beșiktaș: 65,21 TL; Kadıköy–Kabataș: 62,70 TL
  - Reducerea de 50% la transferul pe/de pe vapor se aplică **doar cardurilor Istanbulkart personalizate** (cu TCKN/YKN); nu se aplică noaptea (00:30–05:30). Sursa: PDF IBB, Esaslar 9.c, 9.f, 9.g. Turiștii cu card anonim plătesc deci tariful de transfer maritim (prim transfer: 41,43 TL, secțiunea 4).
  - Cu card bancar: la Kadıköy–Karaköy, numărul de treceri SKB e 2 → 120 TL (inferență din PDF IBB).
  - Durată: aeroportul SAW spune feribot Kadıköy–Eminönü „about 25 min” și Kadıköy–Kabataș „about 20 minutes” (pagini cu prețuri vechi, deci și duratele pot fi vechi). Orar/frecvență: **NECONFIRMAT** (sehirhatlari.istanbul necitit).
- **Concret, SAW → Sultanahmet cu transport public**: M4 până la Ayrılık Çeșmesi → Marmaray până la Sirkeci → T1 sau pe jos. Sau M4 până la Kadıköy → feribot până la Eminönü → T1 sau pe jos. Aeroportul SAW recomandă varianta cu feribotul. Durata totală: **NECONFIRMAT**.

### 3.4 Autobuze IETT de la SAW
Lista oficială a aeroportului (https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation/public-bus, verificat 16.12.2026): **E3** 4.Levent–SAW; **E10** Kadıköy–Kurtköy–SAW; **16S** SAW–Metrobüs Uzunçayır; **MR60** Pendik YHT–SAW; **130H** Deniz Harp Okulu–SAW; **132H** Pendik YHT–SAW; **122H** 4.Levent–Yenişehir–SAW; **SG-1** Kadıköy–SAW; **SG-2** Taksim–SAW; **UM73** SAW–Necip Fazıl Metro.

Tarife IBB (PDF, secțiunea 13, verificat 16.12.2026):
- **E10** (SAW–Kurtköy–Kadıköy): **92,40 TL**, fără reducere de transfer
- **E3** (SAW–4.Levent Metro): **138,60 TL**, fără reducere de transfer
- 122H: 92,40 TL (cu reducere de transfer)

**E-11**: nu apare nici pe lista aeroportului, nici în PDF-ul IBB → **NECONFIRMAT / probabil inexistent**. 132 simplu: nu apare; există **132H** (Pendik YHT). Orare și frecvențe: **NECONFIRMAT**.

### 3.5 Taxi la SAW
- „Round-the-clock taxi service is available”; telefoane 0 216 588 12 35 / 0 552 552 4 552. Sursa: https://www.sabihagokcen.aero/passengers-and-visitors/transport-and-parking/transportation/taxi, verificat 16.12.2026. Pagina nu dă culori sau tarife.
- Tarifele sunt cele IBB de la 2.4 (toată Istanbulul).
- **Estimări** (**calcul propriu**, tarif C, distanțele aeroportului SAW, fără trafic și fără taxe):
  - SAW → **Kadıköy** (~40 km): ≈ **1.990 TL**
  - SAW → **Taksim** (~50 km): ≈ **2.470 TL** + pod
  - SAW → **Sultanahmet**: distanța oficială nu e dată → **NECONFIRMAT**
- **Pod / tunel** (presă, **NECONFIRMAT oficial**; site-ul KGM necitit):
  - Podurile 15 Temmuz Şehitler și FSM: **59 TL** pe trecere cu autoturismul din 01.01.2026 (NTV, https://www.ntv.com.tr/turkiye/galeri-kopru-ve-otoyol-gecis-ucretleri-belli-oldu-1-ocak-2026dan-itibaren-gecerli-1705447). Surse contradictorii despre taxarea într-o singură direcție sau în ambele.
  - **Tunelul Avrasya**: autoturism **330 TL ziua**, 165 TL noaptea (presă din 2026).
  - Pentru 2027, un site juridic (kadimhukuk) dă 75 TL pe pod; neconfirmat. Taxele de pod se schimbă de obicei pe 1 ianuarie.
  - Regula aeroportului IST (clientul plătește podurile/tunelul, plus podul la întoarcere la Avrasya) e scrisă doar pentru taxiurile IST. Pentru SAW: **NECONFIRMAT**.

---

## 4. Istanbulkart

- **Prețul cardului**: **NECONFIRMAT oficial** (istanbulkart.istanbul inaccesibil; nu e în PDF-ul IBB). Presa și ghidurile 2026: card anonim **165 TL**, personalizat/redus 140 TL (karekod.org, internethaber.com).
- **Unde cumperi la aeroport**: **NECONFIRMAT oficial** pentru IST (istairport.com nu spune). SAW (pagină veche): Istanbulkart „can be purchased from the IETT kiosks near the bus waiting area”. Ghidurile spun automate Biletmatik / ghișee la ieșirea din Sosiri și la metroul M11/M4.
- **Tarife cu Istanbulkart** (bilet întreg, PDF IBB secțiunea F.1, de la 20.07.2026, verificat 16.12.2026):
  - Prima urcare (metrou, tramvai, autobuz IETT, funicular, tunel): **46,20 TL**
  - Transferuri în 120 min: 1. **34,40 TL**; 2. **26,42 TL**; 3.–5. **17,18 TL**
  - Feribot Kadıköy–Karaköy/Eminönü: **65,21 TL**
  - Marmaray: de la **37,40 TL** (pe distanță)
  - M11: **37,40–73,19 TL** (pe distanță)
  - Copiii plătesc de la 7 ani („7 yaşından gün almış ve üzeri çocuklar ücrete tabidir”, Esaslar art. 10)
- **Bilet de unică folosință (SKB: hârtie, SMS, QR)**: 1 trecere **65,00 TL**, 2 treceri 120 TL, 3 treceri 185 TL, 5 treceri 275 TL, 10 treceri 530 TL. Sursa: PDF IBB secțiunea 7, verificat 16.12.2026.
- **Card bancar contactless („açık çevrim”)**: PDF-ul IBB spune că la cardurile de credit, preplătite și de debit se aplică tariful SKB după numărul de treceri al liniei. Pe metrou/tramvai/autobuz normal asta înseamnă **65 TL** pe trecere, fără reducere de transfer (inferență din secțiunea 7). Că sistemul funcționează efectiv cu carduri străine și pe ce linii: **NECONFIRMAT oficial**. Ghidurile din 2026 (turkoloco.com, istanbulnomads.com) spun că Visa/Mastercard contactless merg la majoritatea turnichetelor de metrou și tramvai, la 65 TL.
- **Un card pentru mai multe persoane**: **NECONFIRMAT oficial** în textul citit. Inferență din PDF-ul IBB (Esaslar art. 6): blocarea de 30 de minute la a doua validare în același loc se aplică doar cardurilor „cu privilegii” (reduse, abonament, gratuite), deci un card întreg anonim poate fi validat de mai multe ori la rând. Ghidurile confirmă practica. Dacă reducerea de transfer se aplică pentru fiecare persoană: **NECONFIRMAT**.
- **Abonament turistic Istanbulkart** (PDF IBB secțiunea 18, verificat 16.12.2026):
  - 1 zi (30 de treceri): **615 TL**
  - 3 zile (70 de treceri): 1.380 TL
  - 5 zile (150): 3.080 TL
  - 7 zile (200): 4.000 TL
  - 15 zile (300): 6.160 TL
  - Unde se cumpără și ce linii acoperă: **NECONFIRMAT**
- **Istanbulkart mobil / QR**: PDF-ul IBB pomenește „Dijital İstanbulkart QR” și „İstanbulkart Plus” (art. 13 din Esaslar). Detalii pentru turiști (aplicație, încărcare cu card străin): **NECONFIRMAT oficial**.

---

## 5. Noaptea (după miezul nopții)

- **Tarif dublu noaptea**: pe metrou, autobuz și vapor (fără Metrobüs și Ada Taksi), între **00:30 și 05:30** se aplică **tarif dublu** („çift tarife uygulanacaktır”). Sursa: PDF IBB, Esaslar art. 2, verificat 16.12.2026. Reducerea de 50% la transferul maritim nu se aplică noaptea (art. 9.g).
- **IST**:
  - **Havaist** are curse noaptea pe Taksim (00:30, 01:15, 02:15, 04:30), Kadıköy (00:00, 01:15, 02:30, 03:45), Aksaray, SAW etc. Sultanahmet și Beyazıt nu au. Sursa: API hava.ist, verificat 16.12.2026.
  - **M11** nu circulă noaptea (ultimele trenuri 23:45/23:55, conform ministrului, 10.09.2026).
  - Taxiurile funcționează 24/7, cu același tarif (istairport.com).
- **SAW**:
  - **Havabus** spre Taksim până la **01:30** și spre Kadıköy până la 01:30, plus „flights for delayed planes between 01:00 - 04:00” (havabus.com).
  - **M4**: metrou de noapte în weekend (vineri→sâmbătă, sâmbătă→duminică), conform presei; **NECONFIRMAT oficial**.
  - Taxi 24/24 (sabihagokcen.aero).

---

## 6. Întoarcerea la aeroport

- **Spre IST cu Havaist** (stații și orare: API hava.ist + https://hava.ist/duraklar.php, verificat 16.12.2026):
  - **Taksim**: stația din fața hotelului Point, str. Abdülhak Hamit; prima cursă 00:30, ultima 23:30, ~30 de curse pe zi; 470 TL.
  - **Sultanahmet**: stația Çatladıkapı, vizavi de Sala de cununii; 05:00–22:00; 420 TL; durata medie 110 min.
  - **Beyazıt Meydan**: la 2 ore, 07:00–21:00; 370 TL.
  - **Kadıköy**: peroanele IETT de lângă Haydarpaşa; 00:15–23:00, ~la 75 min; 515 TL.
  - Havaist: fii în stație cu cel puțin **15 minute** înainte de plecare; autobuzul nu așteaptă și pleacă și mai devreme dacă e plin. Cu biletul valid, iei următorul autobuz. Sursa: https://hava.ist/iptal-ve-iade-kosullari.php, verificat 16.12.2026.
  - Havaist recomandă să ajungi la aeroport cu **cel puțin 2 ore** înainte la zborurile interne și **cel puțin 3 ore** la cele internaționale. Sursa: https://hava.ist/genel-duyuru.php, verificat 16.12.2026.
  - Coborâre la IST: intrările Plecări 1-2-3-4 (istairport.com).
- **Spre SAW cu Havabus**: din Taksim (Gezi Parkı Metro Çıkışı) la 30 min, 03:00–22:00, ~1,5 h; din Kadıköy (Rıhtım, stația Altıntepe) 03:15–23:15, ~60 min (havabus.com, verificat 16.12.2026).
- **Bugetul de timp** (calcul orientativ din cifrele oficiale): Taksim→IST 90 min cu Havaist + 3 h înainte de zbor = pleacă din Taksim cu ~4,5–5 h înainte de un zbor internațional. Sultanahmet→IST: 110 min + 3 h. Taksim→SAW: ~1,5 h (Havabus) + 3 h.
- **Controlul de securitate la intrarea în terminal (IST)**: **NECONFIRMAT oficial** pe istairport.com. Pagina ANA despre IST pomenește „Security Check (Terminal Entrance)” (https://ana.co.jp/en/jp/guide/prepare/airport-guide/international/ist.html, rezultat de căutare). Practica generală în aeroporturile turcești e un control cu raze X la intrarea în clădire, apoi încă unul după pașaport; de formulat prudent („la intrarea în terminal e un prim control cu scanner, ține cont de coadă”). Pentru SAW: **NECONFIRMAT**.

---

## 7. Contradicții / incertitudini

1. **Codurile liniilor Havaist nu se potrivesc între surse.** Havaist (API și duraklar.php): Taksim = HVL-9 / HVİST-16, Sultanahmet = **HVL-13** / HVİST-11, Beyazıt = HVL-12 / HVİST-11B, SAW = HVL-11 / HVİST-13, Kadıköy = HVL-6. Tariful IBB: HVL-9 Taksim, **HVL-11 Sultanahmet**, HVL-12 Beyazıt, **HVL-10 IST–SAW**, **HVL-13 SAW–Sultanahmet**, **HVL-14 SAW–Beyazıt**. În articol: numele destinației și numărul peronului, nu codul.
2. **Prețul la Sultanahmet**: blogul Havaist (17.05.2026) dă **470 TL**; tariful IBB (din 20.07.2026) și API-ul Havaist dau **420 TL**. Se folosește 420 TL (sursa cea mai nouă).
3. **IST–SAW**: API Havaist **515 TL**; tariful IBB (HVL-10) **530 TL**. Se folosește prețul de vânzare Havaist, cu mențiunea că poate fi diferit.
4. **Beșiktaș**: IBB are o linie separată „HVL-5 İstanbul Havalimanı–Levent–Beşiktaş” la **405 TL**. Havaist vinde Beșiktaș ca stație pe linia Taksim, cu **470 TL**, și nu are o linie separată în datele de azi.
5. **Linii HVL SAW–Sultanahmet / SAW–Beyazıt**: există în tariful IBB, dar nu apar la Havaist și nici pe lista de autobuze a SAW. Probabil inactive.
6. **Orele în care Havaist Taksim trece pe la Beșiktaș (din IST)**: anunțul liniei dă o listă de ore (00:30, 01:05, 01:35, 02:05, 03:00, ...), iar lista de curse din același răspuns dă alte ore (00:30, 01:15, 02:15, 04:30, ...). Ora exactă se verifică pe hava.ist în ziua respectivă.
7. **Durata M11 Gayrettepe–IST**: nicio sursă oficială directă. Circulă „30 min” (presă 2024, blog) și „27 min” (nesusținut de articolul citat).
8. **Tariful M11 IST–Gayrettepe**: 42,34 TL sau 47,89 TL, după cum se numără stațiile. PDF-ul IBB nu lămurește.
9. **Stația aeroportului pe M11 în Wikipedia**: Wikipedia listează o stație „Terminal 2” și marchează „İstanbul Havalimanı” ca neoperațională. Aeroportul (istairport.com) listează „İstanbul Havalimanı” ca stație activă și nu pomenește „Terminal 2”. Se folosește varianta aeroportului.
10. **Plata cu card bancar pe M11, Marmaray, feribot**: după regula IBB (tarif SKB pe numărul de treceri al liniei), cardul bancar ar costa 185 TL pe M11 și Marmaray și 120 TL pe feribotul Kadıköy–Karaköy, nu 65 TL. E inferența mea din PDF; ghidurile vorbesc doar de „65 TL”. De verificat în practică înainte de publicare.
11. **Havabus: preț site vs IBB**: 485,00 / 300,00 TL pe havabus.com vs 485,10 / 300,30 TL în PDF-ul IBB (SG-2 / SG-1).
12. **Punctul de plecare Havabus la SAW**: aeroportul spune „în fața ieșirilor de la Sosiri”; havabus.com scrie „Sabiha Gökçen Metro İstasyonu 1 Nolu Çıkış”, dar lângă linia Sakarya. Neclar dacă s-a mutat și plecarea spre Taksim/Kadıköy.
13. **Paginile SAW au prețuri vechi** (Havabus 15 TL, Kadıköy 10 TL). Duratele de feribot (20–25 min) vin din aceleași pagini vechi.
14. **Culori taxi**: aeroportul IST spune „portocaliu” pentru categoria C; în presă și în ghiduri apare „galben”. Tarifele IBB sunt pe segmente de mașină, nu pe culori.
15. **Taxe de pod**: presa e contradictorie dacă podurile din Bosfor se plătesc într-un sens sau în ambele; 59 TL pe trecere în 2026, cu o posibilă creștere (75 TL?) în 2027, neconfirmată.
16. **Prețul Istanbulkart (165 TL)** și punctele de vânzare din aeroport: doar presă/ghiduri; site-ul oficial a fost inaccesibil.
17. **Program M4 și metroul de noapte**: doar presă (orar de vară 2026) și Wikipedia; orarul de iarnă 2026–2027 nu e confirmat.
18. **Companii aeriene din România**: doar agregatoare (Kayak), nicio confirmare pe site-urile companiilor.
19. **Scumpire în ianuarie 2027**: nu e anunțată nicio decizie la 16.12.2026. Fișierul IBB se numește „2027ucretler.pdf”, dar conține tarifele de la 20.07.2026. Toate prețurile TL de aici trebuie reverificate după orice anunț UKOME / Consiliul IBB.

---

## 8. Rezumat

### IST (Istanbul Airport, partea europeană)

| Variantă | Preț | Durată | Unde ajungi | Confirmat oficial? |
|---|---|---|---|---|
| Havaist Taksim | **470 TL** | ~90 min | Taksim (hotel Point) / Beșiktaș pe unele curse | Da (hava.ist + IBB) |
| Havaist Sultanahmet | **420 TL** | ~110 min | Çatladıkapı (Sultanahmet), via Sirkeci | Da (API hava.ist + IBB); 07:15–23:45 din IST |
| Havaist Beyazıt | 370 TL | ~135 min | Beyazıt Meydan | Da; doar 8 curse/zi |
| Havaist Kadıköy | 515 TL | ~120 min | Kadıköy (peroane Haydarpaşa) | Da |
| M11 + M2 (Istanbulkart) | ~77–82 TL | ~30 min M11 + transfer (total neconfirmat) | Gayrettepe → Taksim | Tarif da (IBB); durata NU; program 05:55–23:55, la 15 min (ministru, presă) |
| IETT H-1/H-2/H-3/H-6/H-8 | 92,40 TL | neconfirmat | Mahmutbey / Mecidiyeköy / Halkalı / Hacıosman | Tarif da (IBB); orar NU |
| Taxi portocaliu (C) | ~2.370 TL Taksim, ~2.470 TL Sultanahmet + taxe drum | trafic | oriunde | Tarif/km da (IBB); total = calcul propriu |
| Taxi turcoaz (D) / negru (E) | +15% / +70% | | | Da (istairport.com + IBB) |

### SAW (Sabiha Gökçen, partea asiatică)

| Variantă | Preț | Durată | Unde ajungi | Confirmat oficial? |
|---|---|---|---|---|
| Havabus Taksim | **485 TL** | ~1,5 h | Taksim (Gezi Parkı) | Da (havabus.com + IBB SG-2); din SAW 06:30–01:30, la 30 min |
| Havabus Kadıköy | **300 TL** | ~60 min | Kadıköy (Rıhtım) | Da (havabus.com + IBB SG-1) |
| M4 metrou | 46,20 TL (Istanbulkart) / 65 TL (card bancar) | ~52 min până la Kadıköy | Kadıköy, Ayrılık Çeşmesi (Marmaray) | Tarif da (IBB); durata/frecvența doar Wikipedia/presă |
| M4 + feribot Kadıköy–Eminönü/Karaköy | 46,20 + transfer maritim (41,43 TL anonim) | + ~20–25 min feribot | Eminönü / Karaköy (partea europeană) | Tarif feribot da (65,21 TL întreg); durată din pagini SAW vechi |
| M4 + Marmaray (Ayrılık Çeşmesi → Sirkeci) | 46,20 + 37,40 TL | neconfirmat | Sirkeci (lângă Sultanahmet) | Tarif da (IBB); traseul și durata NU |
| IETT E10 | 92,40 TL | neconfirmat | Kadıköy | Linie da (SAW) + tarif da (IBB) |
| Havaist SAW → IST | 515 TL | ~120 min | Istanbul Airport | Da (hava.ist) |
| Taxi (C) | ~1.990 TL Kadıköy, ~2.470 TL Taksim + pod/tunel | trafic | oriunde | Tarif da; total = calcul propriu |

Comune: tarif dublu noaptea 00:30–05:30 pe metrou/autobuz/vapor (IBB); fără cash în transportul public; prețurile TL pot crește la începutul lui 2027 (nicio decizie anunțată la 16.12.2026).
