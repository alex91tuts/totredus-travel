# Cercetare transport: excursii de o zi din Bari (Alberobello, Polignano, Matera etc.)

Verificat: **20.12.2026**. Zile interogate: **miercuri 20.01.2027** (zi lucrătoare) și **duminică 24.01.2027**.
Doar transport public (tren / autobuz) din Bari. Nu e text de articol.

Legendă: **[OFICIAL]** = site-ul sau motorul operatorului. **[SECUNDAR]** = ghid, Wikipedia, agregator. **neverificat** = nu am găsit o sursă bună.

## Surse principale

- **Motorul Trenitalia (lefrecce.it, același cu trenitalia.com) [OFICIAL].** API-ul `.../website/ticket/solutions`, interogat pe 20.12.2026 pentru 20.01 și 24.01.2027, toată ziua, cu paginare. Motorul arată și trenurile și autobuzele **Ferrovie del Sud Est (FSE)**, inclusiv „Trulli Link”, cu prețuri.
  - Datele brute: `C:\Users\alexp\AppData\Local\Temp\claude\s\572420446755\scratchpad\excursii-de-o-zi-din-bari_lefrecce.json` și `...\excursii-de-o-zi-din-bari_lefrecce2.json`.
  - Orarele sunt cele **vândute pentru ianuarie 2027** (orarul de iarnă Trenitalia 2026–2027). Pot apărea modificări de ultim moment (lucrări sau greve).
- **FAL (Ferrovie Appulo Lucane) [OFICIAL].** Trenurile FAL **nu** apar în motorul Trenitalia: interogarea către stațiile FAL a dat HTTP 400. Am folosit PDF-urile de pe https://ferrovieappulolucane.it/tratta/orari/:
  - Orarul trenurilor „da e per Bari”, **în vigoare din 12.10.2026**, valabil luni–sâmbătă: https://ferrovieappulolucane.it/wp-content/uploads/2026/10/ORARIO-TRENI-DA-E-PER-BA-DAL-12-OTT-2026-1.pdf
  - Autobuzele FAL de duminică și sărbători, „corse festive sostitutive”, **actualizat la 02.11.2026**: https://ferrovieappulolucane.it/wp-content/uploads/2026/11/MANIFESTO-ORARIO-BUS-FESTIVI-E-DOMENICA-02-NOV-2026.pdf
  - Tarifele FAL (PDF din 09.03.2026, tarife **în vigoare din 01.01.2026**): https://ferrovieappulolucane.it/wp-content/uploads/2026/03/TARIFFE-PUGLIA-E-BASILICATA-09-MAR-2026-1.pdf
- **Site-ul FSE.** fseonline.it redirecționează spre fssudest.it, care răspunde (HTTP 200). Pagina e făcută în JavaScript (Salesforce), așa că n-am putut extrage avize sau PDF-uri de orar. N-am găsit nici un PDF de orar FSE pentru iarna 2026–2027. Pagina fsbusitalia.it/…/puglia dă 404. **Pentru FSE, sursa folosită e motorul Trenitalia**, care vinde biletele FSE.

---

## 1. Trenitalia: coasta spre sud (Bari–Lecce) și spre nord (Bari–Barletta)

Toate trenurile pleacă din **Bari Centrale**. „Regional” înseamnă RE/RV, cu preț fix. Prețurile sunt pentru un bilet simplu, un adult. Frecce/IC au preț variabil: „de la X €” e cel mai mic preț afișat pe 20.12.2026. [OFICIAL, lefrecce.it]

| Destinație | Durată regional (min–max) | Preț regional | Trenuri directe pe zi, Bari→dest. (mier. / dum.) | Primul tren din Bari | Ultimele întoarceri spre Bari, miercuri | Ultimele întoarceri spre Bari, duminică |
|---|---|---|---|---|---|---|
| **Polignano a Mare** | 23–45 min | **3,10 €** | ~29 directe + ~15 cu schimbare la Bari Torre a Mare / 19 | mier. 05:02 (sos. 05:30); dum. 05:20 | 20:25→20:58, 21:56→22:30, **22:38→23:12** | 21:23→21:54, 22:46→23:19, **23:15→23:47** |
| **Monopoli** | 23–54 min | **4,00 €** (Apulia Express: 4,80 €) | ~47 / 21 | mier. 05:02; dum. 05:20 | 21:30→21:58, 21:50→22:30, **22:31→23:12** | 21:17→21:54, 22:40→23:19, **23:09→23:47** |
| **Fasano** | 33–65 min | **5,30 €** | ~45 / 19 | mier. 05:02; dum. 05:20 | 21:21→21:58, 21:40→22:30, **22:22→23:12** | 21:09→21:54, 22:30→23:19, **23:01→23:47** |
| **Ostuni** | 40–67 min | **7,00 €** (Apulia Express: 8,40 €) | ~23 / 16 | mier. 05:02 (sos. 05:58); dum. 05:20 | 19:56→20:58, 21:07→21:58, **22:09→23:12** | 19:26→20:29, 20:55→21:54, **22:47→23:47** |
| **Lecce** | regional 1h27–2h03 | **13,20 €** (RV/RE), **15,85 €** (RV „Apulia Express”, 1h27) | regional ~22 / 14 | mier. 05:02 (sos. 06:55); dum. 05:20 | 19:05→20:58, 20:17→21:58, **21:17→23:12** | 18:15→20:08, 20:00→21:54, **21:53→23:47** |
| **Trani** | 29–58 min | **4,00 €** | ~45 / 15 (duminică sunt și multe IC) | mier. 04:15; dum. 06:39 (sau IC 05:55) | 21:01→21:43, 21:22→21:55, **22:57→23:43** | 20:36→21:20, 21:20→22:02, **22:57→23:43** (și IC 22:41→23:16) |
| **Barletta** | 38–67 min | **5,30 €** | ~45 regionale + ~21 FR/IC / 15 regionale + ~23 FR/IC | mier. 04:15; dum. 06:39 (FR 05:20) | regional **22:49→23:43**; FR 22:33→23:07; IC 23:00→23:48 | regional **22:49→23:43**; FR 23:01→23:36; IC 22:32→23:16 |
| **Bisceglie** | 23–52 min | **3,10 €** | ~45 / 15 | mier. 04:15; dum. 06:39 | 21:07→21:43, 21:28→21:55, **23:03→23:43** | 20:41→21:20, 21:26→22:02, **23:03→23:43** |

**Trenuri rapide (preț variabil, interogare din 20.12.2026) [OFICIAL]**

- **Bari–Lecce, Frecciarossa: de la 9,90 €**, 1h21–1h35. Duminică se văd și 10,90 €, 16,90 €, 18 €.
  - Bari→Lecce, miercuri: FR la 10:23, 12:45, 15:04, 18:01, 19:27, 20:07, 20:24, 20:57, 21:53, 22:25, 23:11. Duminică: 10:23, 14:34, 17:31, 19:33, 20:30, 21:34, 22:31.
  - Lecce→Bari: FR mai ales dimineața (05:37–13:02). Miercuri mai e unul seara, **18:10→19:31**. Duminică după-amiaza n-am găsit niciun FR spre Bari în rezultate.
  - **Intercity Bari–Lecce: de la 13,00 €**, 1h33–2h58. IC Notte de seară: 18–19,90 €.
- **Monopoli / Polignano / Fasano / Ostuni, IC: de la 9,00 €** (Fasano 9,50 €, Ostuni 11,00 €). Sunt doar 3–4 IC pe zi. IC 607 face Bari→Polignano în 16–17 min.
- **Bari–Barletta: FR 17,00 €** (31–43 min), **IC de la 9,50 €**.
- **Bari–Trani / Bisceglie: IC 9,00 €**.

**Observații**

- Apulia Express (RV 4447 la 15:45 și 4451 la 17:45 din Bari) e regionalul cel mai rapid, dar mai scump: Bari–Lecce 1h27 la 15,85 €.
- Spre Polignano, unele curse au schimbare la Bari Torre a Mare (RV + RE). Prețul e același, 3,10 €.
- Lecce: ultimul regional direct spre Bari miercuri e la 21:17 (sos. 23:12).

---

## 2. Ferrovie del Sud Est (FSE): Castellana Grotte, Alberobello, Locorotondo, Martina Franca

**Sursa:** motorul Trenitalia, care vinde și curse FSE (trenuri „Regionale FS Sud Est” și autobuze FSE) [OFICIAL]. FSE pleacă tot din **Bari Centrale**, de la peroanele FSE. Autobuzele FSE și „Trulli Link” pleacă din **Bari, via Capruzzi (Terminal bus / Largo Sorrentino)**, în spatele gării; transferul pe jos e de ~7–9 min. Trenitalia, pagina Grotte Link: „fermata del bus … in via Capruzzi, in prossimità di Largo Sorrentino” — https://www.trenitalia.com/it/regionale/collegamenti-regionale/grotte-link.html [OFICIAL].

Pe linia FSE există două rute Bari–Putignano:
- trenurile 921xx, via Conversano / Castellana: până la Putignano 4,00 €;
- trenurile 920xx, via Casamassima: până la Putignano 4,50 €.

### Castellana Grotte (gara din oraș) și „Grotte di Castellana” (oprire separată, una după oraș)

**Castellana Grotte (oraș)**
- Miercuri: **18 trenuri directe** Bari→Castellana Grotte, din oră în oră, de la **05:00** la **21:38**. Durată **1h00–1h09**, **3,60 €**.
- Duminică: **6 trenuri directe**, la 09:22, 12:10, 15:08, 17:23, 18:50 și 21:00. Durată 1h00–1h06, 3,60 €.

**Oprirea „Grotte di Castellana G.”, cea mai apropiată de peșteri**
- Același tren, **4,00 €**, 1h05–1h10.
- Miercuri: 05:00, 06:00, 07:00, 08:00, 09:00, 10:00, 11:00, 11:38, 12:38 … 21:38, din oră în oră.
- Duminică: 09:22, 12:10, 15:08, 17:23, 18:50, 21:00.

**Întoarcere spre Bari**
- Din Castellana Grotte, miercuri: ultimele la 20:15, 21:15 și **22:15→23:16**.
- Din Castellana Grotte, duminică: 08:00, 10:57, 13:58, 16:41, 19:04, **20:34→21:33** (ultimul).
- Din Grotte di Castellana, miercuri: ultimul **22:09→23:16**. Duminică: ultimul **20:28→21:33**.

### Alberobello

**Miercuri 20.01.2027** [OFICIAL, lefrecce]

Pe miercuri motorul arată pe porțiunea Putignano–Alberobello–Locorotondo–Martina Franca **aproape numai autobuze FSE** (curse cu cod „…B”, de ex. 2171B, 2175B). E vorba de tren Bari→Putignano plus autobuz Putignano→Alberobello.
- Bari→Alberobello are **un singur tren direct**, la **10:00 (sos. 11:49, 1h49)**. Spre Bari e la fel un singur tren direct: Alberobello **15:33→17:16**.
- Restul curselor sunt tren + autobuz cu schimbare la **Putignano**: **6,30 €**, **1h50–2h29**. Plecări din Bari la 05:00, 06:00, 07:00, 08:00, 09:21, 11:59, 12:59, 14:59, 15:38, 17:59, 19:38, 21:38.
- **Trulli Link** e un autobuz FSE direct din Bari (via Capruzzi / Terminal bus): **5,20 €**, **1h13–1h32**.
  - Bari→Alberobello: 08:00, 13:00, 14:10, 17:00, 18:00, 19:40 (Bari Viale …).
  - Alberobello→Bari: 05:25, 08:45, 12:55, 16:25, 16:35. Pe lângă ele, cursele FSE de la 06:30.
- Mai e un autobuz FSE direct, „2141B”: Bari Centrale **17:11→Alberobello 19:00**, 6,30 €.
- Ultimele întoarceri: autobuz la **20:18** și **21:18** spre Putignano, apoi tren cu sosire în Bari la **22:16** și **23:16** (6,30 €).
- Faptul că pe linia Putignano–Martina Franca circulă autobuze în zilele lucrătoare și trenuri duminica sugerează **lucrări cu autobuze înlocuitoare**. **N-am găsit avizul oficial FSE** (site-ul fssudest.it nu se poate citi automat, iar căutarea n-a dat niciun aviz pentru 2026–2027). Marcat: **interpretare, neverificat**.

**Duminică 24.01.2027** [OFICIAL, lefrecce]
- **6 trenuri FSE directe** (fără schimbare): Bari **08:20, 09:55, 11:42, 14:29, 17:10, 19:50**. Durată **1h43–1h55**, **6,30 €**.
- Trulli Link (5,20 €, 1h22): din Bari la 07:40 și 13:30. Spre Bari la 06:30 și 11:25.
- Întoarceri spre Bari cu tren direct: 07:48, 09:35, 12:55, 14:30, 17:14, **19:59→21:50** (ultima).

### Locorotondo [OFICIAL, lefrecce]

- **Miercuri:** tren + autobuz via Putignano, **7,10 €**, 2h01–2h45. Un singur tren direct, 10:00→12:01.
  - Autobuze FSE via Monopoli sau Fasano: 6,00 €, ~2h.
  - Ultima întoarcere: autobuz la **21:06**, apoi tren de la Putignano cu sosire în Bari la **23:16**.
- **Duminică:** 6 trenuri directe (aceleași ca la Alberobello), **7,10 €**, ~2h00–2h08. Trulli Link: 6,00 €, 1h37.
  - Ultima întoarcere: **19:45→21:50**.

### Martina Franca [OFICIAL, lefrecce]

- **Miercuri:** tren + autobuz via Putignano, **7,10–8,00 €** (diferă după rută), 2h13–3h. Un singur tren direct, 10:00→12:13.
  - Ultima întoarcere: autobuz la **20:56**, sosire în Bari la **23:16**.
- **Duminică:** 6 trenuri directe, **8,00 €**, 2h11–2h20. Ultimul spre Bari **19:34→21:50**.
  - Trulli Link: 6,00 €, ~2h09 (până la Martina Franca, plus transfer local de ~20 min).

### Putignano, nodul de schimbare [OFICIAL, lefrecce]

- Miercuri: ~45 de opțiuni, 4,00–4,50 €, 1h08–1h29.
- Duminică: ~17 opțiuni.

---

## 3. FAL: Bari → Altamura → Matera

**Stația din Bari:** **Bari Centrale FAL** (Piazza Aldo Moro / Corso Italia, lângă Bari Centrale FS). Nu se vinde prin Trenitalia.

**Orarul de luni–sâmbătă** (PDF „in vigore dal 12 ottobre 2026”, valabil și pentru 20.01.2027 dacă nu apare un orar nou) [OFICIAL]
- Trenurile Bari–Matera au **aproape toate schimbare la Altamura**. Trenul Bari→Altamura are legătură garantată cu trenul Altamura→Matera, marcată cu săgeată în orar. Singurul tren direct e **nr. 47**: Bari **18:55** → Matera C.le **20:18** (1h23).
- Durata tipică Bari C.le → Matera Centrale: **~1h48–2h00** (ex.: 07:49→09:37; 09:59→11:48; 10:48→12:36; 12:44→14:32).
- Plecări din Bari cu legătură spre Matera, de luni până sâmbătă (ora din Bari → sosirea la Matera C.le):
  - 04:14→06:50 (Altamura–Matera cu autobuz, trenul 1)
  - 06:17→08:16
  - 07:49→09:37
  - 09:59→11:48
  - 10:48→12:36
  - 11:39→13:33
  - 12:44→14:32
  - 14:09→15:52
  - 15:18→17:03
  - 16:00→17:50
  - 16:55→18:41
  - 18:09→19:53
  - 18:55→20:18
  - 19:17→21:06
  - 20:03→21:50
  - 21:22→23:08

  În total ~16 legături.
- **Matera C.le → Bari**, ultimele: **20:38** (schimbare la Altamura 21:06/21:13, sosire în Bari **22:24**) și **21:22** (Altamura 21:50/21:55, sosire în Bari **23:10**). Trenul de la 22:07 din Matera nu are legătură spre Bari (merge doar până la Altamura, 22:33).
- Notă în PDF: „Il Servizio Ferroviario è sospeso nei giorni di domenica e festivi” — duminica și de sărbători nu circulă trenuri.

**Duminică și sărbători: doar autobuze FAL „corse festive sostitutive”** (PDF actualizat la 02.11.2026) [OFICIAL]
- Autobuzele pleacă din **Bari, via Capruzzi (Terminal Bus FS)**. Prima oprire e Via Bovio (Mater Dei), cu 10 min înainte.
- **Bari (Capruzzi) → Matera C.le:**
  - 08:10→09:48
  - 10:05→11:53 (două autobuze)
  - 13:00→14:55
  - 16:00→17:48
  - 18:30→20:18
  - 19:15→20:50
  - 21:15→23:03

  Sunt 7 plecări, cu durată **~1h35–1h55**.
- **Matera C.le → Bari (Capruzzi):**
  - 10:25→11:53
  - 13:00→14:41
  - 14:30→16:11
  - 16:15→17:56 (două autobuze)
  - 18:40→20:11 / 20:18 (două autobuze)
  - **21:00→22:27** (ultimul)
- Pe autobuzele de duminică sunt valabile și biletele de tren („sono ammessi … anche i viaggiatori muniti di titolo di viaggio ferroviario”). Orele intermediare sunt „puramente indicativi”.

**Prețuri** (tabelul FAL Puglia, „tariffe al pubblico in vigore dal 01 gennaio 2026”, PDF din 09.03.2026) [OFICIAL]
- **Bari – Matera Centrale: tren, bilet simplu, 6,20 €.** Pe tabelul de distanțe, Bari–Matera C.le e în banda de 70 km, iar banda de 70 km costă 6,20 €.
- **Bari – Altamura: 4,00 €** (banda de 45 km).
- Biletul cumpărat la bord are o suprataxă („maggiorazione per vendita a bordo”). Pentru 51–75 km suprataxa e **9,00 €**, așa că biletul se ia **înainte de urcare** (casă, aplicația FAL sau FAL Tap&Go).

**Avize și înlocuiri cu autobuz** [OFICIAL]
- „Soppressione treni giorni 5 – 12 – 19 dicembre e 2 gennaio 2027”, publicat 07.12.2026. Trenurile **13, 14, 18, 21** pe porțiunea **Matera Sud–Altamura** sunt înlocuite cu autobuz. Trenul 13 pleacă din Altamura la 9:09, 21 la 10:29, 14 din Matera Sud la 8:31 (autobuzul pleacă la 8:16), 18 la 9:57 (autobuzul la 9:42). La Matera Centrale autobuzul oprește în via Aldo Moro. Sunt toate **sâmbete**, deci nu afectează 20 și 24.01.2027. https://ferrovieappulolucane.it/comunic-di-servizio/soppressione-treni-giorni-5-12-19-dicembre-e-2-gennaio-2027_07122026_1247/
- Program de autobuze non-școlare de sărbători, 23.12.2026–05.01.2027 (aviz din 17.12.2026).
- „Presepe vivente nei Sassi”: legături feroviare suplimentare, parcare gratuită la Serra Rifusa și bilete la tarif redus în weekend, 5.12–3.01 (aviz din 04.12.2026). Nu se aplică în ianuarie după 3.01.
- Pentru 20 și 24.01.2027 n-am găsit niciun aviz de înlocuire (verificat 20.12.2026).

**Matera Centrale → Sassi**
- Matera Centrale e stația FAL cea mai apropiată de Sassi [SECUNDAR, Wikipedia: https://en.wikipedia.org/wiki/Matera_Centrale_railway_station]. Matera Sud e prea departe pentru Sassi.
- Distanța în linie dreaptă până în Piazza Vittorio Veneto (marginea Sassi) e de **~400–450 m**. E o estimare din coordonatele de pe Wikivoyage (https://it.wikivoyage.org/wiki/Matera) [SECUNDAR, calcul propriu]. Pe jos asta înseamnă cam **5–10 min** (estimare, **neverificat** dintr-o sursă oficială), plus coborâre în Sassi. Wikivoyage notează că „i saliscendi possano risultare impegnativi”.

---

## 4. Grotte di Castellana: de la gară la peșteri

- **Grotte Link (Trenitalia + FSE) [OFICIAL]**
  - Pagina Trenitalia îl descrie ca tren regional până la Bari plus autobuz FSE din via Capruzzi / Largo Sorrentino. Costul autobuzului e **3,30 €** în plus față de tren. Opririle listate: Bari Centrale, Bari SudEst, Mungivacca, Triggiano, Capurso, Noicattaro, Rutigliano, Conversano, Castellana Grotte, „Grotte di Castellana Grotte”. Pagina nu dă orar și nu spune dacă e sezonier: https://www.trenitalia.com/it/regionale/collegamenti-regionale/grotte-link.html
  - **Neconcordanță:** motorul Trenitalia vinde pentru 20 și 24.01.2027 **tren FSE direct** până la oprirea „GROTTE DI CASTELLANA G.” la **4,00 €** (vezi secțiunea 2), nu autobuz.
  - Site-ul peșterilor: Grotte Link e „servizio combinato treno + bus che collega la stazione di Bari Centrale con il sito turistico”. Cine arată la casă biletul FSE validat în aceeași săptămână primește reducere la intrare: https://www.grottedicastellana.it/partnership/convenzione-aeroporti-di-puglia/grotte-link/
- **Distanța:** peșterile sunt la **~1,5 km de centrul orașului Castellana Grotte** [OFICIAL, grottedicastellana.it].
  - Distanța exactă de la oprirea FSE „Grotte di Castellana” până la intrare nu e dată nicăieri: **neverificat**. Faptul că oprirea poartă numele peșterilor sugerează că e aproape de intrare, dar e doar o deducție.
  - Pagina „Come raggiungerci” nu dă indicații pentru tren sau autobuz: https://www.grottedicastellana.it/informazioni-utili/come-raggiungerci-2/
- **Navetă:** singura navetă menționată oficial pleacă de la **parcarea P3** (centrul comercial Grotte, via Putignano), contra cost. E pentru cine vine cu mașina [OFICIAL, aceeași pagină].
- Pentru o zi în ianuarie: **duminică sunt doar 6 trenuri** spre Grotte (09:22, 12:10, 15:08 …), cu ultima întoarcere la 20:28. Miercuri e un tren pe oră.

---

## 5. Castel del Monte fără mașină

- **Linia urbană ASA nr. 6, Andria → Castel del Monte** [OFICIAL]
  - Pagina Comune di Andria (actualizată 04.08.2026): pleacă de la **Terminal bus, Piazza Marinai d'Italia**. Bilet suburban **1,50 €**, carnet de 12 bilete 15 €, **navetă parcare–castel dus-întors 2 €**. Taxi: +39 380 9062709. https://www.comune.andria.bt.it/it/vivere/navetta-per-castel-del-monte
  - **Orarul de iarnă, 01.12.2026–28.02.2027** (PDF ASA, „escluso il 25 dicembre e il 01 gennaio”) **circulă DOAR sâmbăta și în zilele de sărbătoare** („sabato e festivi”): https://autolineeserviziandriesi.it/wp-content/uploads/2026/12/Linea_6_011226_280227.pdf

    | Sens | Cursa 1 | Cursa 2 |
    |---|---|---|
    | Andria (Terminal p.zza Marinai) → Castel del Monte | 08:30 (stația **Andria Sud** 08:35; parcare 09:00; castel 09:10) | 13:00 (Andria Sud 13:05; castel 13:40) |
    | Castel del Monte → Andria | 13:45 (Andria Sud 14:20; Terminal 14:30) | 18:00 (Andria Sud 18:30; Terminal 18:40) |

    Între parcarea CAT (refreshment point) și castel circulă o navetă cam la fiecare 15 min.
  - **Miercuri 20.01.2027 nu circulă linia 6** (e zi lucrătoare). Rămâne taxiul din Andria.
  - Duminică 24.01.2027: PDF-ul spune „sabato e festivi”. Faptul că duminica intră la „festivi” e o interpretare uzuală, **dar PDF-ul nu scrie explicit „domenica”**. De confirmat cu ASA.
- **Bari → Andria:** Andria e pe linia **Ferrotramviaria (FNB) Bari–Barletta**, nu pe Trenitalia; motorul Trenitalia dă HTTP 400 pentru Andria. Linia 6 oprește la **Andria Sud**. Orarul și prețul Ferrotramviaria **nu sunt verificate**.
  - Varianta prin **Barletta** (Trenitalia 5,30 €, secțiunea 1) cere apoi Barletta→Andria cu FNB: **neverificat**.
- Ghidul [SECUNDAR] videoandria.com (2022) spune că autobuzul circulă zilnic doar 1 aprilie–2 noiembrie, iar în rest doar în weekend. Se potrivește cu PDF-ul oficial de iarnă.

---

## Ce n-a mers sau rămâne deschis

1. **fssudest.it** (unde redirecționează și fseonline.it) se încarcă, dar e o aplicație JS, așa că n-am putut citi avize sau orare PDF. **fsbusitalia.it/…/puglia** dă 404. N-am găsit niciun PDF oficial de orar FSE pentru iarna 2026–2027 și nici tabelul de tarife FSE. Prețurile FSE vin din motorul Trenitalia, care e oficial.
2. Motivul pentru care miercuri circulă autobuze pe Putignano–Martina Franca (lucrări?) **nu e confirmat** de un aviz.
3. Distanța de la oprirea FSE „Grotte di Castellana” la intrarea în peșteri: **neverificat**.
4. Minutele de mers pe jos de la Matera Centrale la Sassi: doar o estimare (~400–450 m în linie dreaptă).
5. Ferrotramviaria Bari–Andria (orar și preț): **neverificat**.
6. Prețurile Frecce/IC se schimbă. Cele de aici sunt valabile pentru interogarea din 20.12.2026.
