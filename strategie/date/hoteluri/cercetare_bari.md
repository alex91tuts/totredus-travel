# Cercetare: Cazare în Bari (zone + hoteluri) și varianta Polignano / Monopoli

Note de cercetare pentru articolul TopLocuri.ro „Cazare în Bari / Unde să stai în Bari: zonele bune și hoteluri pentru fiecare buget”.
Interogări țintă: „cazare bari”, „unde sa stai in bari”, „cazare bari centru”, „cazare bari vecchia”, „hotel bari italia”, „cazare polignano a mare”, „bari aeroport centru”.
Cercetarea e făcută pe 20.12.2026, cu WebSearch, WebFetch și `curl` pe paginile oficiale (unele site-uri oficiale refuză WebFetch cu 403, dar răspund la `curl`; PDF-urile oficiale au fost citite cu `pdftotext`). Regula fișierului: fiecare fapt are sursa lângă el. Ce nu s-a putut verifica e marcat **[neverificat]**. **[snippet]** = text din rezultatul de căutare (rezumat de motor), pagina nu a fost deschisă. **[calcul]** = dedus de mine din date oficiale (explic cum). Fără prețuri de cameră.

---

## 0. Sursele citite (cu data paginii)

| # | Sursă | URL | Data |
|---|---|---|---|
| S1 | Destinationless Travel – Where to stay in Bari (Dan & Bailey) | https://destinationlesstravel.com/where-to-stay-in-bari-italy/ | actualizat 18.07.2026 |
| S2 | Miss Tourist – Where to Stay in Bari: 5 Areas (Victoria Lupascu) | https://misstourist.com/where-to-stay-in-bari-italy/ | publicat 15.12.2021, actualizat 28.10.2026 (**greșeli interne**: vezi §3) |
| S3 | My Adventures Across The World – Where to Stay in Bari | https://myadventuresacrosstheworld.com/where-to-stay-in-bari-italy/ | 12.05.2023 |
| S4 | The Hotel Guru – Best hotels in Bari (Hugh Graham-Watson) | https://www.thehotelguru.com/en-gb/best-hotels-in/italy/bari | fără dată, „(2026)” în titlu; afiliere Booking |
| S5 | Travel365 – Bari, dove dormire (Biancamaria Fracas; ghid italian) | https://www.travel365.it/bari-dove-dormire.htm | „aggiornato a Ottobre 2026” (**slab** la hoteluri: listă din Booking, unele structuri nu sunt în Bari) |
| S6 | Marco Togni – Dove dormire a Bari (blog italian mare) | https://www.marcotogni.it/dove-dormire-bari/ | fără dată, © 2026 |
| S7 | Voyageurs Intrépides – Dove dormire a Bari (Dam; versiunea IT) | https://voyageursintrepides.com/it/dove-dormire-a-bari | fără dată |
| S8 | Visititaly.eu – Dove dormire a Bari (Massimiliano Antonio Primi) | https://www.visititaly.eu/it/luoghi-e-itinerari/dove-dormire-a-bari | 01.08.2024 (**fără hoteluri numite**, doar zone) |
| S9 | The Independent – Bari city guide (Shilpa Ganatra), republicat pe Yahoo UK | https://uk.news.yahoo.com/bari-city-guide-where-stay-101446179.html | 15.12.2022 |
| S10 | Tara O'Reilly – Where to stay in Bari (călătoare full-time, nu locuiește acolo) | https://taraohreilly.com/best-place-to-stay-in-bari-complete-neighbourhood-guide/ | actualizat august 2026 |
| S11 | We Are Craving Adventure – Where to Stay in Bari (Zineta; a stat lângă Bari Centrale, de Paște) | https://www.wearecravingadventure.com/blog/where-to-stay-in-bari-italy/ | 04.07.2026 |
| S12 | LorenziGo – Where to stay in Bari (Gabriel Lorenzi) | https://lorenzigo.com/where-to-stay-in-bari/ | fără dată clară (titlul zice 2027, poze încărcate iunie 2026) |
| S13 | My Path in the World – Best area to stay in Bari (Or Amir; a stat în Murat, fără mașină) | https://mypathintheworld.com/best-area-to-stay-in-bari-italy/ | publicat 01.07.2025, actualizat 14.08.2026 |
| S14 | Lonely Planet – „Guide to Bari” (Benedetta Geddo) | https://www.lonelyplanet.com/articles/guide-to-bari | publicat 16.06.2025, modificat 26.01.2026 (citit cu `curl`; WebFetch dă 403) |
| S15 | Lonely Planet – „Bari reinvented” (Brett Atkinson) | https://www.lonelyplanet.com/articles/bari-reinvented-why-visit-puglias-underrated-port | 18.03.2019 (**vechi**, doar context) |
| S16 | Along Dusty Roads – Where to stay in Puglia (Emily) | https://www.alongdustyroads.com/posts/where-to-stay-in-puglia-italy | „18 August”, anul nu apare |
| S17 | Wanderlust Chloe – Where to stay in Polignano a Mare (Chloe Gunning) | https://www.wanderlustchloe.com/polignano-a-mare-hotels/ | actualizat 09.12.2026 |
| S18 | The Hotel Guru – Polignano a Mare | https://www.thehotelguru.com/en-ca/best-hotels-in/italy/polignano-a-mare | fără dată, © 2026 |
| S19 | The Hotel Guru – Monopoli | https://www.thehotelguru.com/en-ca/best-hotels-in/italy/monopoli | „(2025)” în titlu, © 2026 |
| FOR1 | Forum Rick Steves – „Puglia trip – Bari” (3 răspunsuri utile) | https://community.ricksteves.com/travel-forum/italy/puglia-trip-bari | fără date vizibile; fir închis pentru inactivitate |
| FOR2 | Forum Rick Steves – „Monopoli, Bari or Polignano” (8 răspunsuri) | https://community.ricksteves.com/travel-forum/italy/monopoli-bari-or-polignano | fără date vizibile; un forumist pomenește o călătorie din feb.–mar. 2022 |
| FOR3 | Forum Rick Steves – „Bari Italy hotel recommendations” | https://community.ricksteves.com/travel-forum/italy/bari-italy-hotel-recommendations | fără date; **vechi** (citează prețuri dintr-un ghid Lonely Planet tipărit) |

**Independența surselor:** S1–S14 sunt editori diferiți. S4, S18, S19 sunt același site (The Hotel Guru), pe orașe diferite. S5 și S2 au multe hoteluri luate din Booking/Airbnb, fără argumente → contează mai slab. S8 nu numește hoteluri. S9 e din 2022, S15 din 2019. Niciun autor nu e local (cel mai aproape: S13 și S11, care au stat acolo și dau observații proprii).

**Nu s-au putut citi / nu există:**
- **Condé Nast Traveller, Telegraph, Guardian, Time Out, Travel Lemming**: niciun ghid „where to stay in Bari” găsit (3 căutări). The Hotel Guru e semnat de Hugh Graham-Watson, care scrie și la Telegraph, dar nu am găsit o listă Telegraph **[snippet]**.
- **Culture Trip** – „The Best Hotels to Book in Bari” (timeout la încărcare). Din snippet: Grande Albergo delle Nazioni („luxury”, acceptă animale și copii, babysitting) și Hotel Bari Oriente apar în listă **[snippet]**.
- **Fodor's** – pagina de hoteluri Bari amestecă hoteluri din Trani și Matera; menționează Dilman Luxury Stay **[snippet]**.
- **Reddit**: nicio discuție în rezultate (2 căutări). **TripAdvisor**: niciun fir de forum în rezultate. **Mumsnet**: nimic. Înlocuitori: 3 fire Rick Steves (citite). Fodor's are fire din 2005 și 2007 („not the safest place at night”) **[snippet, vechi]**.
- **Bounce** (where to stay + is Bari safe): doar snippet (Madonnella „for families”, Quartiere Umbertino „coolest”, Porto → feriboturi spre Albania, Muntenegru, Croația, Grecia; „better to stay a little away from the train station” **[snippet]**).

---

## 1. Consensul pe scurt

- **Prima vizită, totul pe jos → Bari Vecchia (centrul vechi).** S1 („our personal FAVORITE area”), S2, S3, S5, S6, S7, S8, S10, S12, S13 + FOR1 (2 din 3 răspunsuri). Minusuri repetate: fără mașină (ZTL, parcare aproape imposibilă – S3, S10, S11, S12, S13, S16), scări și clădiri fără lift (S11, S16), zgomot de stradă până noaptea târziu (S10), se ocupă repede și doar B&B-uri/pensiuni mici (S1, S11, S12), mai scump (S5, S6, S10), taxiurile nu ajung la ușă (S11, S13).
- **Practic, cu bagaje și excursii cu trenul → Murat (orașul nou, între gară și centrul vechi).** S11 („the best place to stay in Bari for most visitors”), S12 (zona dintre Bari Vecchia și gară = alegerea lui nr. 1), S3 (prima vizită), S7 (prima vizită), S2, S5, S6, S9, S10, S13 + FOR1 (un forumist: „fine”, comod pentru excursii). Minusuri: mai puțină atmosferă (S1, S11, S12), trafic (S10), străzile de lângă gară neplăcute seara (S11, S12, S13).
- **Mare, faleză, familii → Madonnella / Lungomare.** S1, S2, S3 (împreună cu Umbertino), S5, S8, S10, S11, S12, S13. Minusuri: puține restaurante, liniștit seara (S1, S2, S10), sudul Madonnellei e la 25–30 min pe jos de centrul vechi (S11), unele străzi din interior neplăcute noaptea (S13), plaja e plajă de oraș (S11).
- **Zbor devreme/târziu → Palese, lângă aeroport.** S1, S2, S3, S5, S6, S7, S11, S13. Minus: departe de tot (toate).
- **Cu mașina → în afara centrului (Poggiofranco / zona stadionului San Nicola / Torre a Mare).** S6, S7, S12 (Poggiofranco și Torre a Mare), S3 (stadion), S8 (Torre a Mare „luxury”).
- **Alternativa de coastă → Polignano a Mare sau Monopoli** ca bază: FOR1 (un forumist), S16 (Monopoli „difficult to better” pentru prima vizită în Puglia), S2 („beach”), S5 („merita almeno 1 notte”). Contra: S11, S12, S13, FOR2 (un forumist) – stai în Bari și fă excursii de o zi.

---

## 2. Zonele, cu numărul de surse

### Bari Vecchia (centrul vechi, „Borgo Antico”, „San Nicola”): 10 ghiduri (S1, S2, S3, S5, S6, S7, S8, S10, S12, S13) + hoteluri acolo în S4, S9, S11, S14, S16; FOR1
- **Pentru cine:** prima vizită și totul pe jos (S1, S2, S6, S10, S13), cupluri (S8, S10, S12), istorie (S3), atmosferă și seri (S11: „the best place to stay in Bari for atmosphere”), fără mașină (S12). Seara: S5 – movida între Piazza Ferrarese și Piazza Mercantile; S8 – Largo Albicocca.
- **Minusuri:**
  - mașină/ZTL: „do not stay inside Bari Vecchia if you have a car” (S12); parcare greu de găsit (S3, S10, S13); S5: aproape totul pietonal și ZTL, parchezi la Port sau pe Lungomare Imperatore Augusto (strisce blu);
  - acces: scări, clădiri istorice fără lift (S11, S16), pavaj greu cu bagaje (S6, S10), taxiurile și autobuzele nu intră (S11, S13);
  - zgomot: „you'll hear people chatting from the early morning until well into the night” (S10);
  - cazare mică: doar B&B-uri, pensiuni, apartamente, niciun hotel mare de lanț (S12); se ocupă repede (S1); cea mai scumpă zonă, mai ales spre port/vedere la mare (S5, S6);
  - viață de noapte limitată (S1) – contrazis de S5, S8 și italia.it („throbbing heart of Bari's nightlife scene”, vezi §3.6).
- **Distanțe:** gara Bari Centrale → centrul vechi: 15 min pe jos prin Murat (S5), 10–15 min (S11, FOR1), 15–20 min (S13). Murat ↔ Bari Vecchia: 10 min pe jos (S1). S9: tot centrul turistic se traversează în ~30 min pe jos.
- **Transport:** nu există stație de tren în centrul vechi; cea mai apropiată e Bari Centrale (vezi §5.4).

### Murat (Murattiano, cartierul nou: Via Sparano, Corso Vittorio Emanuele, Corso Cavour, Teatro Petruzzelli): 11 ghiduri (S1 – Murat + separat „Teatro Petruzzelli”, S2, S3, S5, S6, S7, S8, S10, S11, S12, S13) + FOR1, FOR2
- **Pentru cine:** cumpărături, restaurante, viață de noapte (S1: „If you're looking for nightlife, Murat is the place to be”; S5: Corso Vittorio Emanuele și Via Argiro; S8 „per gli amici”), excursii cu trenul (S2, S3, S10, S11, S12), bagaje (S11), familii cu cărucior – trotuare largi (S12). S1 tratează separat zona Teatro Petruzzelli: „central, polished base”, puține opțiuni ieftine, aglomerat la spectacole.
- **Minusuri:** mai puțin farmec (S1, S11, S12), „not necessarily the prettiest” (S13), trafic (S10), restaurante generice și puține de văzut (S10), parcare limitată (S11), comercial ziua (S11).
- **Zona gării (sudul Murat):** vezi mai jos.
- **Siguranță:** S5: sigur, „viva ad ogni ora del giorno e della notte”. Restul, la zona gării.

### Lângă gara Bari Centrale (Piazza Aldo Moro, marginea de sud a Murat): 3 ghiduri o tratează separat (S11, S12 – „Near Centrale: Quintino Sella, Brigata Bari”, S6 – „Murat (Bari Centrale)”) + avertismente în S2, S13, Bounce [snippet]
- **Pentru cine:** trenuri devreme, sosiri târzii, legătura cu aeroportul (S11, S12), buget (S12).
- **Reputația zonei noaptea (ce spun sursele, nu statistici):**
  - S11: străzile de-a lungul căii ferate i s-au părut „rougher and less comfortable” decât drumul direct spre nord, în Murat; recomandă să eviți străzile de lângă calea ferată și cele de la sud de linii;
  - S13: străzile de lângă gară „not so pleasant to walk through when it gets dark”;
  - S12: blocurile chiar vizavi de gară sunt mai zgomotoase; ia o stradă-două mai în spate;
  - S2: hoți de buzunare „occasionally” la gară; altfel „totally safe”;
  - Bounce: „better to stay a little away from the train station” **[snippet]**;
  - FOR1: un forumist, primăvara/vara, „I would not have qualms about walking from the train station to old town”.
- **Hoteluri lângă gară:** Il Leon D'Oro, Hotel Excelsior, Palazzo Danisi (S11); Hotel Adria (S12, FOR2: „a block from the station”); Mercure Villa Romanazzi Carducci (S3).

### Madonnella / Lungomare Nazario Sauro (faleza, la est de Murat; uneori cu Quartiere Umbertino): 9 ghiduri (S1, S2, S3, S5, S8, S10, S11, S12, S13)
- **Pentru cine:** familii (S1, S2, S8, S10), cupluri (S5), plajă și faleză (S2, S3, S11), șederi lungi (S11). S8: „strade ampie meno trafficate”, Parco Perotti, plajele Pane e Pomodoro și Torre Quetta.
- **Minusuri:** puține restaurante și atracții, liniștit seara (S1, S2, S10); 20 min pe jos până la obiective (S10); zgomot în weekendurile de vară (S10); partea de sud, lângă Pane e Pomodoro, e la 25–30 min pe jos de centrul vechi: „Do not assume every waterfront property is central” (S11); unele străzi din interior neplăcute noaptea, rămâi pe partea de coastă (S13).
- **Transport:** S5 – stația Bari Parco Sud, ~5 min cu trenul până la Bari Centrale; de la aeroport autobuzul AMTAB 16, apoi 02.
- **Quartiere Umbertino** (între Murat și Madonnella): S2 („nightlife, younger, trendy”), S3 (cu Madonnella, Art Nouveau), Bounce („coolest area”) **[snippet]**.

### Poggiofranco / Carrassi / zona stadionului San Nicola (rezidențial, sud și sud-vest): 5 surse (S3 – stadion, S5 – Carrassi/Poggiofranco, S6 – stadion, S7 – stadion, S12 – Poggiofranco)
- **Pentru cine:** cu mașina, parcare mai ușoară (S6, S12), buget (S5, S7), afaceri (S5), evenimente pe stadion (S3).
- **Minusuri:** obiectivele cer autobuz/taxi (S12); S3: transportul public din centru spre stadion „isn't that straightforward”, dar S6 și S7 zic „ben servita”. Nu e zona cea mai vie (S6).
- **Transport:** S5 – autobuzele AMTAB 4, 21, 22, centrul la 10–15 min.

### Torre a Mare (cartier de coastă, sud) și plaja Pane e Pomodoro: 2 ghiduri ca zonă de cazare (S8 – „alternativa di lusso”, departe de agitație; S12 – „farther-out areas”, prețuri mai mici, parcare ușoară, pentru șoferi)
- **Minus:** seara în oraș înseamnă mașină sau taxi la întoarcere (S12). S8 nu dă legături.
- **Transport (oficial):** Torre a Mare are stație Trenitalia la km 12 de Bari Centrale, ~13 min (primul tren de dimineață: Bari C.le 05.02 → Torre a Mare 05.15), în orarul regional valabil 13.12.2026–12.06.2027 (https://www.trenitalia.com/content/dam/trenitalia/allegati/info/orario-digitale/orari-regionali/Regionale_Basilicata_Puglia.pdf, citit 20.12.2026). Taxi fix aeroport ↔ Torre a Mare: 40 € (vezi §5.3).
- **Pane e Pomodoro** nu e zonă de cazare în sine; hotelurile de acolo sunt la capătul sudic al Madonnellei (S1: Anna Suites; S11: Pane e Pomodoro B&B, „far from the old town”).

### Zona portului (feriboturi spre Grecia, Albania, Croația, Muntenegru): 3 ghiduri (S3 – „Porto, for budget travelers”, S6 – „Porto e lungomare”, S12 – „Molo San Nicola”) + S5
- **Pentru cine:** feribot (S3, S6, S12), vedere la mare (S6, S12).
- **Minusuri:** „slightly more industrial” (S3); camerele cu vedere la mare sunt mai scumpe decât cele de pe strada din spate (S12); S6 nu dă niciun hotel acolo.
- **Destinații feribot:** Grecia, Albania, Croația (S6, S12); + Muntenegru (Bounce) **[snippet]**. Operatorii și liniile pentru 2027 **[neverificat]** (nu am citit site-ul Autorității Portuare).
- **Taxi fix aeroport ↔ Port: 25 €** (sursă oficială, §5.3).

### Lângă aeroport (Palese, Santo Spirito): 8 ghiduri (S1, S2, S3, S5, S6, S7, S11, S13)
- **Pentru cine:** zboruri devreme, sosiri târzii, predarea mașinii (S1, S3, S5, S11); liniștit (S3, S5); familii cu mașină (S5).
- **Minusuri:** departe de centru, puțină viață seara (S1, S5, S11); „not practical for sightseeing” (S11).
- **Distanțe:** aeroportul e la ~8 km nord(-vest) de centru (S6, S7; S5 pentru Palese). Stația Palese → Bari Centrale ~10–11 min cu trenul Ferrotramviaria (S3, S5).
- S2 spune că Palese are „lots of cool beaches and bars” – nesusținut de alte surse.

### Alte zone (pe scurt)
- **Japigia** (sud-est): S2 (buget, local, „not very touristy”; ~30 min pe jos de Bari Vecchia; stația Bari Sud-Est cu „not many” legături). S11 o dă ca prea departe pentru vizitat.
- **Lido San Francesco / zona Fiera** (nord): S10 (plajă cu apă mică, bun pentru copii, ~2 mile de centru; aglomerat în weekend; depinzi de autobuz).
- **De evitat ca bază:** Libertà și San Paolo – „fuori dal centro, senza particolari attrattive” (S5); S11: Libertà exterior. (Motivul dat e distanța și lipsa atracțiilor, nu neapărat siguranța.)

---

## 3. Erori și contradicții găsite în surse (de evitat în articol)

- **S2 (Miss Tourist)** pune Casa Almika Sparano în Bari Vecchia, dar adresa e Via Sparano 82 (Murat) **[snippet adresă]**; listează Bari 102 ca „luxury hotel” deși e B&B; linkul „Hotel Adria” duce la altă proprietate.
- **S5 (Travel365)** listează în secțiunile Bari structuri din Grumo Appula, Cozze, Macchie → nu le folosi.
- **S6 (Marco Togni)** dă pentru Hi Hotel Bari un link spre „Hilton Garden Inn” – e aceeași clădire (Hi Hotel = fost Hilton Garden Inn, adresa Via Don Guanella 15) **[snippet]**. Tot S6 spune că autobuzul nr. 6 merge la aeroport; sursa oficială pentru aeroport e linia **16** (§5.2) → ignoră „6”.
- **S4 (Hotel Guru)** dă Festa di San Nicola „6–8 May”; S14 (Lonely Planet) și majoritatea surselor: **7–9 mai** (§7).
- **Mövenpick Bari:** S6 îl pune în Bari Vecchia (mic-dejun pe terasă cu vedere la mare și la Basilică), S11 în Murat. Site-ul Accor dă „Via Francesco Lombardi 13, 70022” (CP 70022 = alt oraș) și în același timp „direct pe Corso Vittorio Emanuele II” **[snippet]** → adresa **[neverificat]**.
- **S1** pune Hermes 14 „walking distance” de gară și „easy access to airport and beach” în același paragraf (contradicție internă).

---

## 4. Hoteluri citate de ghiduri, pe zone

Legenda: **N surse** = câte ghiduri independente îl numesc (S1–S16; forumurile separat). Adresele sunt din pagini de rezervare prin rezumatul de căutare din 20.12.2026 **[snippet]**, dacă nu scrie altfel; nicio adresă nu e din registru oficial. **Cu bold = 2+ surse.** Minusurile sunt doar ce spun sursele; unde nu e nimic, nu am căutat recenzii.

### Bari Vecchia

| Hotel | Adresă | Surse | Ce spun sursele (plusuri/minusuri) |
|---|---|---|---|
| **Palazzo Calò** | Strada Lamberti 8, 70122 [snippet] | **6**: S1, S2, S3, S4, S6, S7 | clădire restaurată, pereți de piatră, scări în spirală, grinzi (S3); **terasă pe acoperiș** cu vedere peste oraș (S1, S2, S3, S4 – „wonderfully romantic in the evenings”, grădină verticală; S7); camere **izolate fonic** (S1, S6), „tucked away enough to feel peaceful” (S1); studiouri cu intrare separată (S6); Family Studio cu mezanin (S4); „parcare privată” (S2) – de verificat, e în ZTL. 4*, 12 camere, nu acceptă animale (Hotels.com) [snippet] |
| **Al Pescatore B&B** | Via Ruggiero il Normanno 94/A, 70122 [snippet] | **4**: S3, S4, S13, S16 | vizavi de Castello Svevo; casă-turn convertită (S16); 6 camere, unele cu **balcon spre castel și mare**, **terasă pe acoperiș**, mic-dejun comun (S4); restaurant de pește al aceleiași familii la parter (S4, S16, S13); „over a thousand excellent reviews” (S16) |
| **Atipico B&B** | Strada Nuccia Serra 21 (sau 21/22), 70122 [snippet] | **4**: S2, S7, S9, S14 | fundătură în centrul vechi, foarte liniștit pentru centru, 3 camere rustice (S9); **minusuri: trepte abrupte, „mind your head”, spațiu strâmt** (S9); mic-dejun italian (S2, S7); aproape de Basilică și Teatro Margherita (S14) |
| **B&B La Maison del Borgo Antico** | Corte del Dattilo 6, 70122 (la ~100 m de castel) [snippet] | **2** + FOR1: S3 („endlessly helpful” proprietari), S5 (8,4 pe Booking); FOR1 a stat acolo: mic, plăcut | |
| **Le Nicchie** | Strada Lascia Fare a Dio 3, 70122 [snippet] | **1** + FOR1: S1 (buget, terasă mică, curat) | FOR1 a preferat-o față de Maison del Borgo Antico pentru **roof deck** → practic 2 recomandări independente |
| **B&B Murex** | Piazza Federico II di Svevia 75, 70122 [snippet] | **2**: S4, S16 | vizavi de castelul normand și de șanț; 4 camere; castelul și catedrala „within 500 metres” (S4); **mic-dejun pe terasa de pe acoperiș** (S16) |
| **Mövenpick Hotel Bari** | **[neverificat]** (vezi §3) | **2** (+S5 doar în lista rapidă „5 stelle”): S6 (camere spațioase, mic-dejun pe terasă cu vedere la mare și Basilică), S11 (4*, renovat 2025, spa, sală, restaurant, terasă pentru mic-dejun pe acoperiș, **parcare privată**) | stelele diferă: S5 „5 stelle”, S11 „four-star” |
| Mercantile Suites | piață principală din centrul vechi | 1: S4 | 2 apartamente cu terasă și vedere spre port; tenisul e în altă parte, cu plată |
| Il Serafino Holiday Suites | – | 1: S1 | terasă comună |
| Palazzina Gentile, Del Carmine 23, Tizzy Apartment & Rooms, Dei Meravigli B&B | – | 1: S11 | Palazzina Gentile: vizavi de castel, terasă, foarte mică; Del Carmine 23: curte liniștită, fără facilități de hotel; Dei Meravigli: camere de familie, terasă |
| Tresca Charme, Palazzo Le Travi, Gesuiti 25, Porta Piccola Luxury Home | – | 1: S13 | Tresca: la 2 min de Basilică, cvadrupla are terasă; Le Travi: balcoane mici, mic-dejun la o cafenea din apropiere |
| B&B Palazzo San Michele, Arco Meraviglia House | – | 1: S10 | Arco Meraviglia: casă de piatră din 1300; minus: zgomotul zonei |
| Arvian B&B (la ~100 m de catedrală), La Felicia, La Corte Guest House | – | 1: S5 | doar note Booking |
| Onny's Palace | – | 1: S6 | apartamente cu balcon spre catedrală |
| Casa Albicocca | – | 1: S2 | Airbnb |

### Murat / Teatro Petruzzelli / Via Sparano

| Hotel | Adresă | Surse | Ce spun sursele |
|---|---|---|---|
| **Bra Hotel** (5*) | Via Abate Giacinto Gimma 35, 70122 (listat în Ghidul Michelin) [snippet] | **5**: S1, S4, S10, S11, S16 | ~10 camere, șemineu în camere, **piscină și bar pe acoperiș**, spa (saună, hammam, jacuzzi), restaurant gourmet (S4, S11, S16); „Bari's most convincing full-luxury hotel” (S16); minus: traficul din Murat (S10) |
| **JR Hotels Oriente Bari** (fost iH Hotels Oriente) | Corso Cavour 32, 70122 [snippet] | **3**: S1, S6, S9 + Culture Trip [snippet] | vizavi de Teatro Petruzzelli; **terasă pe acoperiș** cu vedere spre oraș și Adriatică (S1, S6, S9); camere izolate fonic (S1); 75 de camere, wifi bun, „leans towards business travellers” (S9). S2 („JR Hotels Bari”, terasă, valet parking) și S7 („iH Hotels Bari”, vedere panoramică) pomenesc probabil același hotel – **[neverificat]**, nu le număr |
| **Bari 102** (B&B) | Via Andrea da Bari 102, 70121 [snippet] | **4**: S2, S7, S11, S13 | camere/suite pentru 2–5 cu balcoane mici, mic-dejun bufet foarte apreciat (S13); aproape de Via Sparano și Piazza Umberto I (S13); pe jos la gară, centrul vechi, faleză (S11) |
| **Dilman Luxury Stay** | Via A. M. Calefati 14, 70121 [snippet] | **3**: S4, S9, S11 (+ Fodor's [snippet]) | între gară și centrul vechi, „bang-on” (S9); minimalist (S9); terase private la unele camere, cameră Relax cu whirlpool și saună (S4); **gândit pentru șederi de 3+ nopți** (S4); fără parcare la proprietate (Hotels.com) [snippet] |
| **Palazzo Gatto Bianco** | Via Roberto da Bari 50, 70122 [snippet, 1 singură sursă pentru număr] | **3**: S1, S6, S10 | camere moderne, unele cu balcon și cadă liberă (S1, S10); la câteva minute de Corso Vittorio Emanuele (S1); osteria pugliese în clădire (S6); mai liniștit decât centrul vechi (S10) |
| **200 Rooms & Terrace** | Via Beata Elia di San Clemente 200 [snippet] | **3**: S2, S4, S7 | **terasă pe acoperiș** (toate trei); 4 camere, gazde foarte prietenoase (S4); Pane e Pomodoro la „just over 2 km” (S4) |
| **Casa Almika Sparano** | Via Sparano 82, etajul 6 [snippet] | **3**: S2, S7, S13 | balcoane, unele cu vedere spre Palazzo Mincuzzi; cafetieră și fierbător în cameră, bucătărie comună (S13) |
| **Hotel Boston** | Via Niccolò Piccinni 155, 70122 [snippet; 3* sau 4* după site] | **3**: S6, S10, S12 | lângă Castello Svevo, transfer la plajă inclus (S6); 3*, camere mici, bar, stația autobuzului de aeroport la 50 m (S10); stradă liniștită, mic-dejun foarte bun (S12); parcare internă cu plată, nu acceptă animale (Hotels.com) [snippet] |
| **Melo 48** | Via Melo da Bari 48, 70121 [snippet] | **2**: S11, S13 | apartament/pensiune modernă, spațioasă, unele balcoane cu vedere spre oraș; self check-in (S13 – preferatul autorului); „not full-service” (S11) |
| **Hotel Adria** | Via Zuppetta 10 [snippet] | **2** + FOR2, FOR3: S2 (Quartiere Umbertino, terasă, camere de familie), S12 (camere mai mari decât arată anunțul, personal care își amintește oaspeții) | FOR2: modern, mic-dejun mic, „a block from the station”; FOR3 îl pomenește dintr-un ghid vechi |
| Mercure Villa Romanazzi Carducci | lângă Bari Centrale | 1: S3 | **piscină exterioară mare**, sală, restaurant |
| Moro 34, Bari Antica Boutique B&B | – | 1: S3 | Moro 34: mic-dejun inclus, biciclete; Bari Antica: unele camere cu terasă proprie |
| Iron Hotel, Executive Business Hotel | – | 1: S6 | Iron: balcon, **parcare internă**; Executive: pe jos la Bari Vecchia și faleză |
| Zodiacus Residence, LAUS Teatro Petruzzelli Suite, Guesthouse City Center | – | 1: S1 | Zodiacus: stradă liniștită, „a little dated”; LAUS: minim 2 nopți; Guesthouse City Center: bucătărie comună (apare și la The Broke Backpacker [snippet]) |
| Viasparano B&B | lângă gară | 1: S10 | cadă cu hidromasaj în cameră |
| B&B Alighieri 97 | – | 1: S13 | simplu, curat, camere single |
| Porta Murat Bari | – | 1: S14 | apartamente noi, vedere bună |
| Secret Garden (loft cu patio, Airbnb) | – | 2: S2, S7 | e anunț Airbnb, nu hotel → nu-l pune în lista scurtă |

### Lângă gara Bari Centrale

| Hotel | Surse | Ce spun sursele |
|---|---|---|
| Il Leon D'Oro (4*, vizavi de gară, 74 camere, rooftop lounge, parcare privată) | 1: S11 | „Best for convenience” |
| Hotel Excelsior Bari (4*, lângă gară, parcare privată) | 1: S11 | bun pentru plecări devreme |
| Palazzo Danisi Rooms & Suites (palat de început de secol XX, ~5 min de gară) | 1: S11 | „better setting than the station hotels” |
| Pensione Giulia | FOR3 (din ghid tipărit vechi) | **[neverificat dacă mai există]** |

### Madonnella / Lungomare

| Hotel | Adresă | Surse | Ce spun sursele |
|---|---|---|---|
| **JR Hotels Bari Grande Albergo delle Nazioni** (5*; nume vechi: iH Hotels, Boscolo) | Lungomare Nazario Sauro 7, 70121 [snippet] | **5**: S1, S2, S3, S10, S11 + Culture Trip [snippet] | pe faleză, multe camere spre mare (S1, S3); **piscină** (S1 sezonieră; S2, S11 încălzită, pe acoperiș; S10 rooftop), spa (S1), restaurant de pește (S1), **parcare privată** (S11); „Book a sea-view room” (S11). Construit 1932, renovat 2012 (Yandex) [snippet] |
| **Casa dei Visionari** | – | **2**: S2 (balcon cu vedere la mare, bucătărie), S13 (doar „highly rated”) | apartament |
| **Vis Urban Suites & Spa** | „city centre” | **2**: S4, S16 | o suită cu piscină privată, terase mobilate, spa în pivnițele de piatră (S16) – zona exactă **[neverificat]** |
| **Bozzi 1910** | lângă faleză | **1** + Lonely Planet (pagină-oglindă) [snippet] | S4: 3 apartamente care se pot uni, chicinetă, faleza „just around the corner” – bun pentru familii |
| Anna Suites, La finestra sul Campanile | – | 1: S1 | Anna Suites: balcoane, Pane e Pomodoro la 2 min, 20 min pe jos la Murat, 25 la Bari Vecchia |
| Biscardi Hotel, Guest House Biscardi | – | 1: S10 | 4* renovat, terasă-bar, shuttle aeroport; GH: pereți izolați fonic |
| Bari Sea View, HOME EXPERIENCE, Pane e Pomodoro B&B | – | 1: S11 | Pane e Pomodoro B&B: „far from the old town” |
| B&B Baciami Ancora, RosAmar | – | 1: S3 | RosAmar: la 100 m de plajă, self check-in |
| Angel House, Scardicchio Maisons | – | 1: S2 | |

### Port

| Hotel | Surse | Ce spun sursele |
|---|---|---|
| Dimore Macrì, DeShome Guest House, Flavì | 1: S3 | Flavì: pensiune mică cu vedere spre port, terasă mică, pentru feribot |

### Palese / aeroport

| Hotel | Adresă | Surse | Ce spun sursele |
|---|---|---|---|
| **Parco dei Principi Hotel Congress & Spa** (4*) | Prolungamento Viale Europa 6, 70128 Palese [snippet] | **4**: S2, S3, S6, S11 | **shuttle gratuit la aeroport 24/24** (S6, S11), ~1,5 km de aeroport (S11), ~20 min pe jos (S2); camere izolate fonic, piscină interioară, spa (S3, S6) |
| **Vittoria Parc Hotel** | Via Nazionale 10F, 70128 Palese [snippet] | **4**: S1, S5, S6, S11 | shuttle gratuit, **parcare gratuită/garaj acoperit**, piscină exterioară, ferestre fonoizolante (S1, S6, S11); la 500 m de mare, 2 km de aeroport (S5) |
| **Villa Nicolaus** | – | **2**: S2, S7 | grădină, terasă, shuttle; ~5 min de aeroport (S7) |
| **Il Civico 2** | lângă stația Palese | **2**: S2, S11 | <1 km de aeroport, camere izolate fonic, mic-dejun |
| **Hotel La Baia** | – | **2**: S5 (7,8 Booking, 1714 recenzii), S6 | mic-dejun și cină pe terasa cu vedere la mare, **parcare privată gratuită** (S6) |
| **Masseria Sant'Anna** | – | **2**: S5, S6 | casă rurală din sec. XVIII, la 50 m de mare, 3 km de aeroport (S5); grădină mare, convenție cu un lido (S6) |
| Hermes 14, GL Rooms and Apartments | – | 1: S1 | |
| B&B La Villa, La Casa Particular | – | 1: S3 | |
| Bed & Breakfast del Faro, B&B La Villetta Palese | – | 1: S7 | |
| Macadà | – | 1: S11 | transferul la aeroport separat |

### Poggiofranco / stadionul San Nicola

| Hotel | Adresă | Surse | Ce spun sursele |
|---|---|---|---|
| **The Nicolaus Hotel** (4*) | Via Cardinale Agostino Ciasca 27, 70124, Poggiofranco [snippet] | **3**: S3, S7, S14 | restaurant la etajul 14, piscină interioară, saună (S3); spa (S7); la 10 min cu mașina de centru, mic-dejun generos (S14) |
| **Hi Hotel Bari** (fost Hilton Garden Inn) | Via Don Guanella 15, 70124, Poggiofranco [snippet] | **2**: S6, S7 | curat, paturi bune, spa care se poate rezerva în exclusivitate (S6); piscină exterioară (S7) |
| B&B Hotel Bari Rondò | – | 1–2: S6 (balcoane, grădină); S12 („B&B Bari Rondò”, simplu, ieftin, „central”) – **[neverificat]** dacă e aceeași structură | |
| Hotel Terranobile Metaresort | – | 1: S6 | piscină între măslini, parcare gratuită |
| Comeacasatua, Villa Franca | – | 1: S3 | parcare gratuită la ambele |
| B&B Villa Pallante | – | 1: S7 | parcare privată |

### Alte zone
- **Lido San Francesco** (S10): Il Gelsomino Suites (acces direct la plajă), B21 Lifestyle Hotel (4*, piscină; puține restaurante aproape), Max B&B Fiera.
- **Japigia** (S2): Patty Maison, La Clessidra B&B, Miki's Home.

### Hosteluri
- Ghidurile citite aproape că nu acoperă hostelurile. S5 listează **C & S Cavour – Central HUB** ca „ostello/low cost” (fără detalii).
- The Broke Backpacker (https://www.thebrokebackpacker.com/best-hostels-in-bari-italy) – doar **[snippet]**: Host Bari Centrale (lângă gară și centrul vechi, pentru solo), Olive Tree („overall best”), Blablabla' Bari (buget), Seven Maze Charming House, Guesthouse City Center (apare și în S1).
- Hostelz avertizează de hoți de buzunare în centrul vechi **[snippet]**.
- **Concluzie:** hostelurile din Bari nu sunt confirmate de 2+ ghiduri citite → în articol, cel mult o mențiune scurtă.

### 5 stele cerute în brief
- **Grande Albergo delle Nazioni** (5*, 5 surse) și **Bra Hotel** (5*, 5 surse): da.
- **Palazzo Calò**: 6 surse, dar Hotels.com îl dă **4*** [snippet], nu 5*.
- **Oriente**: 3 surse; stelele **[neverificat]**.
- **Hi Hotel Bari**: 2 surse (S6, S7), nu e 5*.
- **Palace Hotel Bari**: **nu apare în nicio sursă citită** → nu-l pune fără altă sursă.

### Lista scurtă: hoteluri din 2+ surse independente
| Zonă | Hotel | Surse |
|---|---|---|
| Bari Vecchia | Palazzo Calò | 6 (S1, S2, S3, S4, S6, S7) |
| Bari Vecchia | Al Pescatore B&B | 4 (S3, S4, S13, S16) |
| Bari Vecchia | Atipico B&B | 4 (S2, S7, S9, S14) |
| Bari Vecchia | B&B La Maison del Borgo Antico | 2 + FOR1 (S3, S5) |
| Bari Vecchia | B&B Murex | 2 (S4, S16) |
| Bari Vecchia / Murat (incert) | Mövenpick Hotel Bari | 2 (S6, S11) + S5 doar listă |
| Bari Vecchia | Le Nicchie | 1 ghid + FOR1 |
| Murat | Bra Hotel (5*) | 5 (S1, S4, S10, S11, S16) |
| Murat | Bari 102 | 4 (S2, S7, S11, S13) |
| Murat / Petruzzelli | JR Hotels Oriente | 3 (S1, S6, S9) |
| Murat | Dilman Luxury Stay | 3 (S4, S9, S11) |
| Murat | Palazzo Gatto Bianco | 3 (S1, S6, S10) |
| Murat | 200 Rooms & Terrace | 3 (S2, S4, S7) |
| Murat | Casa Almika Sparano | 3 (S2, S7, S13) |
| Murat | Hotel Boston | 3 (S6, S10, S12) |
| Murat | Melo 48 | 2 (S11, S13) |
| Lângă gară / Umbertino | Hotel Adria | 2 (S2, S12) + FOR2 |
| Madonnella | Grande Albergo delle Nazioni (5*) | 5 (S1, S2, S3, S10, S11) |
| Madonnella | Casa dei Visionari | 2 (S2, S13) |
| Centru (zonă incertă) | Vis Urban Suites & Spa | 2 (S4, S16) |
| Palese | Parco dei Principi | 4 (S2, S3, S6, S11) |
| Palese | Vittoria Parc | 4 (S1, S5, S6, S11) |
| Palese | Villa Nicolaus / Il Civico 2 / Hotel La Baia / Masseria Sant'Anna | câte 2 |
| Poggiofranco | The Nicolaus Hotel | 3 (S3, S7, S14) |
| Poggiofranco | Hi Hotel Bari | 2 (S6, S7) |

**Bine cotate, o singură sursă** (de marcat ca atare dacă intră): Mercantile Suites (S4), Il Serafino (S1), Mercure Villa Romanazzi Carducci (S3, piscină, lângă gară), Il Leon D'Oro (S11), Palazzo Danisi (S11), Bozzi 1910 (S4 + LP [snippet]), Tresca Charme (S13), Biscardi Hotel (S10).

---

## 5. Fapte practice oficiale (verificate 20.12.2026)

### 5.1 Taxa de oraș (imposta di soggiorno)

**Bari** – sursă: Comune di Bari, comunicat „Imposta di soggiorno, giunta comunale approva disciplinare tariffe”, https://www.comune.bari.it/-/imposta-di-soggiorno-giunta-comunale-approva-disciplinare-tariffe (ultima actualizare a paginii 24.08.2023), citit cu `curl`; regulamentul aprobat cu deliberarea C.C. nr. 84 din 25.07.2023, PDF pe portalul PayTourist al comunei: https://static.paytourist.com/media/bari/documents/1/default/30/Regolamento_IDS_PT.pdf-64faed93ee948.pdf.
- Pe persoană, pe noapte, **maxim 4 nopți consecutive** pe an calendaristic (comunicat + art. 6 alin. 3 din regulament).
- Hoteluri 5* lux și 5*: **4,00 €**; 4*: **3,00 €**; 3*: **2,00 €**; 2* și 1*: **1,50 €**. Residenze turistico-alberghiere 4*: 3,00 €; 3*: 2,00 €; 2*: 1,50 €.
- Extra-hoteliere – B&B, affittacamere, case și apartamente de vacanță, **locazioni brevi** (Airbnb etc.), ostelli, case per ferie, agroturism: **2,00 €**. Campinguri/sate turistice 4*: 3,00 €; 3*: 2,00 €; 2*/1*: 1,50 €.
- **Scutiri** (art. 4): rezidenții din Bari; **minorii până la 14 ani** („i minori entro il quattordicesimo anno di età”); șoferi de autocar și un însoțitor la 20 de participanți; bolnavi internați și max. 2 însoțitori; studenți la universități din Bari; persoane cu handicap cu indemnizație de însoțire + un însoțitor; forțe de ordine în serviciu; ș.a. Reducere 50% pentru grupuri școlare, sportivi sub 16 ani, convenții corporate (art. 5).
- Taxa e în vigoare din **1 octombrie 2023** (titlul comunicatului „Entra in vigore dal 1 ottobre l'Imposta di soggiorno”, https://www.comune.bari.it/-/entra-in-vigore-dal-1-ottobre-l-imposta-di-soggiorno) **[snippet]**.
- **Modificări 2026/2027:** nu am găsit nicio deliberare nouă pentru Bari (2 căutări, inclusiv pe comune.bari.it). Pagina oficială în engleză („Tourist Tax”) dă 404. → tarifele de mai sus sunt cele din 2023, **valabilitatea în 2027 [neverificat]**; Legea de buget 2026 permite comunelor majorări (quifinanza.it, Sky TG24) **[snippet]**.

**Polignano a Mare** – sursă: tabelul de tarife al comunei, „Tabella tariffe imposta di soggiorno anno 2023, allegata alla deliberazione di G.C. n. 44 del 13/04/2023”, pe portalul PayTourist al comunei (https://polignanoamare.paytourist.com/modulistica → https://static.paytourist.com/media/polignanoamare/documents/2/default/2420/Polignano-Tariffe-2023.pdf-64465944196a5.pdf); regulamentul 2023 de pe același portal.
- 5*, dimore storiche: **3,00 €**; 4*, 3*, 2*, B&B, affittacamere, case de vacanță, **locazioni brevi**: **2,00 €**; 1*, agroturism, camping: **1,00 €** – pe persoană, pe noapte.
- **Maxim 7 nopți consecutive.** Scutiți: **minorii până la 14 ani și persoanele peste 80 de ani** (regulament art. 4, lit. a).
- Un document mai vechi (2019) dădea plafon de 6 nopți – depășit. Un tabel mai nou decât 2023 nu am găsit → tarifele 2026/2027 **[neverificat]**.

**Monopoli** – sursă: „Monopoli – Tariffe 2026” pe portalul PayTourist al comunei (https://monopoli.paytourist.com/modulistica → https://static.paytourist.com/media/monopoli/documents/2/default/12717/Monopoli---Tariffe-2026.pdf-695e76dd3f69b.pdf); regulamentul ICS „01.01.2025-2026”, modificat cu Deliberarea C.C. nr. 58 din 13.12.2024.
- Se aplică **tot anul**. Structuri clasificate până la 3*: **2 €**; de la 4* în sus: **4 €**; alte structuri (B&B, multiproprietăți etc.): **2 €** – pe persoană, pe noapte.
- Scutiți: **minorii până la împlinirea a 12 ani** (art. 5 lit. a), persoane cu handicap grav (L. 104/1992), angajați ai structurii, forțe de ordine.
- **Plafon de nopți:** nu am găsit în regulament (căutare după „massimo”) → **[neverificat]**.

### 5.2 De la aeroportul Bari Karol Wojtyła (BRI) în oraș

Aeroportul e la ~8 km de centru (S6, S7, S5).

**Tren Ferrotramviaria (Ferrovie del Nord Barese) → Bari Centrale**
- Operator: Ferrotramviaria S.p.A., Piazza A. Moro 50/B, Bari; biletele se vând și la casa de bilete din aeroport, max. 6 pasageri pe tranzacție, bilet nominal (Aeroporti di Puglia, pagina „Treni”, https://bari.airports.aeroportidipuglia.it/da-e-per-gli-aeroporti/type/treni/, citită cu `curl` 20.12.2026).
- **Preț 5,30 €** Bari Centrale ↔ aeroport; bilet integrat vândut și pe canalele Trenitalia; fără reduceri pe partea Ferrotramviaria; „In soli 15 minuti”; „34 collegamenti giornalieri” (Trenitalia, https://www.trenitalia.com/it/regionale/collegamenti-regionale/aeroporto-internazionale-di-bari-palese-karol-wojtyla.html, fără dată, © 2025). Atenție: „34” e probabil numărul de legături vândute integrat de Trenitalia, nu totalul curselor **[neverificat]**.
- **Primul/ultimul tren:** e656.net (orar 2026/2027, neoficial): 114 curse care opresc la aeroport, plecări din aeroport **05:00 → 23:34**, ~20 min de la Bari Centrale FNB (https://www.e656.net/orario/treni-aeroporto-bari-palese.html). ITA Airways: zilnic ~05:00–miezul nopții, până la 3 trenuri pe oră **[snippet]**. Site-ul oficial Ferrotramviaria nu a răspuns (404 pe ferrovienordbarese.it / ferrotramviaria.it) → orele exacte **[neverificat oficial]**.
- Trenul pleacă din stația Ferrotramviaria (Bari Centrale FNB), separată de stația Trenitalia, legată printr-un pasaj subteran **[snippet]**.

**Autobuzul AMTAB 16**
- Ruta: „Piazza Moro Stazione Centrale FS – Aeroporto Terminal ARRIVI” (Aeroporti di Puglia, pagina „Bus”, https://bari.airports.aeroportidipuglia.it/da-e-per-gli-aeroporti/type/bus/, citită cu `curl`).
- **Bilet:** corsă simplă **1,00 €**; cumpărat de la șofer **1,50 €**; bilet 90 min **1,20 €**; bilet de o zi **2,50 €**; carnet 10 bilete 9,00 €; se oblitereză la bord (AMTAB, „Biglietti”, https://www.amtab.it/it/117-prova/servizi-di-trasporti/1038-biglietti01, citit cu `curl` 20.12.2026). Se poate cumpăra și prin SMS sau aplicația MUVT (AMTAB, „Paga con SMS”). S14 confirmă biletul de o zi 2,50 €.
- Durată ~40–50 min, frecvență ~o dată pe oră ziua, 05:25–22:10 **[snippet, neoficial]**.

**Shuttle Autoservizi Tempesta** (orar oficial „dal 1° ottobre” 2025, PDF https://www.autoservizitempesta.it/wp-content/uploads/2025/09/Tempesta-autoservizi-orari-1-ottobre-2025-ITA_ENG.pdf):
- **5,00 €** dus, **~30 min**; bagajele încărcate de șofer.
- Din oraș (Stazione Centrale) aproximativ la oră: **05:10 → 20:30** (05:10, 06:30, 07:30, 08:30, 09:20, 10:15, 11:15, 12:20, 13:20, 14:30, 15:20, 16:30, 17:30, 18:30, 19:30, 20:30); opriri: Via Andrea da Bari colț cu Via Calefati (+3 min), **Via Niccolò Piccinni 103** (+5 min), Piazza Garibaldi 42 (+7 min).
- Din aeroport: **07:30 → 24:10** (ultimele: 21:30, 22:10, 23:10, 24:10); în oraș oprește la Piazza Garibaldi 50, Via Quintino Sella 119/121, Stazione Centrale.
- Pagina aeroportului: 25/30 min, „Orari soggetti a piano voli”. Un orar mai nou de 1.10.2025 nu am găsit → valabil la 20.12.2026 **[neverificat]**.

**Taxi – tarife fixe oficiale aeroport ↔ oraș** (toate suplimentele incluse), Aeroporti di Puglia, pagina „Taxi”, https://bari.airports.aeroportidipuglia.it/da-e-per-gli-aeroporti/type/taxi/ (citită cu `curl` 20.12.2026; fără dată; firme: Apulia Taxi +39 080 534 6666, Nuova Co.Ta.Ba. +39 080 554 3333):
- **20 €**: Palese, San Paolo, Santo Spirito, Enziteto, Catino, Stanic, S. Girolamo, Marconi, Fesca;
- **25 €**: **Murat, Borgo Antico (Bari Vecchia), Libertà**; tot 25 €: **Porto, Stazione Centrale FS, Stadio S. Nicola**;
- **28 €**: **Madonnella**, Picone, **Poggiofranco**, Carrassi, San Pasquale, Mungivacca;
- **30 €**: Carbonara, Ceglie, Japigia; **35 €**: Loseto, S. Anna, S. Giorgio; **40 €**: **Torre a Mare**.
- Pagina nu spune dacă tariful e pe mașină sau pe persoană, nici condiții de noapte/bagaje → presupun pe mașină **[neverificat]**. Comune di Bari nu are o pagină separată de tarife fixe găsită.

**Alte autobuze de la aeroport:** Pugliairbus (COTRAP) – leagă aeroporturile Bari, Brindisi, Foggia, Taranto și orașul Matera; bilet online sau la șofer dacă sunt locuri; tot pe pagina „Bus” apar COTRAB și Autostradale („Collegamenti Aeroportuali”), fără detalii. S5 pomenește Cotrapp/Elios și Miccolis spre centru.

**Legături directe aeroport → Polignano / Monopoli:** nu am găsit niciuna. Pagina „Bus” a aeroportului nu are linie spre Polignano/Monopoli; Pugliairbus merge spre Brindisi/Matera/Taranto/Foggia. Varianta: tren Ferrotramviaria până la Bari Centrale, apoi regional Trenitalia (§6.2) → schimb obligatoriu **[neverificat: dacă Trenitalia vinde bilet unic aeroport→Polignano]**. Hotelurile din S16/S17 nu pomenesc transfer.

### 5.3 Zboruri directe din România spre Bari (iarna 2026–2027)

Sursă: „Voli stagionali” pe site-ul aeroportului, https://bari.airports.aeroportidipuglia.it/volare/type/voli-stagionali/ (citit cu `curl` 20.12.2026). Zborurile Bari → România din orarul de iarnă (25.10.2026 – 27.03.2027):
- **București Otopeni (OTP)** – **Wizz Air** (Wizz Air Hungary): W4 3166 (perioada 25.10.2026–27.03.2027) și W4 3168 (10.12.2026–27.03.2027).
- **București Băneasa (BBU)** – **Ryanair**: FR 9537 (25.10.2026–03.01.2027 și 24.03–27.03.2027 dimineața; 07.02–27.03.2027 la prânz). Băneasa e scris așa în tabelul aeroportului – de verificat pe ryanair.com **[neverificat]**.
- **Craiova (CRA)** – Wizz Air, W4 3774 (25.10.2026–27.03.2027).
- **Timișoara (TSR)** – Wizz Air, W4 3550 (de la 26/29.11.2026 până la 27.03.2027).
- Lista „Le destinazioni” a aeroportului conține aceleași patru: Bucarest Băneasa, Bucharest Otopeni, Craiova, Timișoara. **Cluj, Iași, Suceava, Sibiu: nu apar.** (Iași a existat cu Wizz din 2020, Cluj din 2015 – știri vechi Teleborsa/Mixerplanet **[snippet]**, nu mai sunt în orar.)
- **Zilele din săptămână:** tabelul afișează toate literele L–D, nu se vede care zile sunt active → frecvența **[neverificat]**. Skyscanner: 11 sau 17 zboruri/săptămână București–Bari, cifre contradictorii **[snippet]**.
- **Vara 2027:** orarul de vară nu e încă publicat pe site → **[neverificat]**.
- **Durata din București:** ~1 h 20 min **[calcul]**: FR 9537 pleacă din Bari la 06:25 și ajunge la 08:45 ora României (România = Italia + 1 h). Un comparator dă ~1 h 35 min tipic **[snippet]**. Orele din tabel pentru zborurile Wizz nu sunt coerente cu un zbor de ~1,5 h → nu le folosi pentru durată.

### 5.4 Transport în oraș
- **Pe jos:** gara → Bari Vecchia 10–20 min (S5, S11, S13, FOR1); Murat → Bari Vecchia 10 min (S1); centrul turistic, de la un capăt la altul ~30 min (S9); „mercifully flat” (S9). S14: centrul compact se face pe jos; „avoid the nightmare that can be urban driving”. Orașul „tends to shut daily between 1pm and 4pm” (S9).
- **Autobuz AMTAB:** prețuri la §5.2 (oficial). S10: 33 de linii, 05:00–23:00, bilete prin aplicația MUVT **[neverificat oficial: numărul de linii și orele]**.
- **„Metrou”:** Bari nu are metrou clasic. Are trenuri urbane: „Relazione metropolitana Bari Centrale – Bari Torre a Mare” (Trenitalia, orar regional 2026–2027) și linia Ferrotramviaria spre aeroport (FM2/FR2 după S5). S4 numește trenul de aeroport „metro”. Biletul Trenitalia în zona urbană (Tariffa 14/BA, între Bari S. Spirito, Bari C.le, Torre a Mare, Modugno, Bitritto): **1,30 €** corsă simplă; copii sub 10 ani gratis cu un adult (PDF Trenitalia „Tariffa 14 BA dal 01.01.2026 al 30.09.2026”; versiunea valabilă după 30.09.2026 nu am citit-o → **[neverificat]** dacă s-a schimbat).
- **Plaje în oraș** (S14: amândouă „spiaggia libera”, „more often than not packed”):
  - **Pane e Pomodoro**: la capătul sudic al Madonnellei; „just over 2 km” de 200 Rooms & Terrace din Murat (S4); hotelurile de lângă plajă sunt la 25–30 min pe jos de centrul vechi (S11), Anna Suites la 25 min de Bari Vecchia (S1). AMTAB are o parcare „Pane e Pomodoro” (amtab.it, meniul „Aree di sosta”).
  - **Torre Quetta**: stația Trenitalia **Bari Torre Quetta** e la km 4 de Bari Centrale, ~9–10 min cu trenul (ex. Bari C.le 10.35 → Torre Quetta 10.45; orar regional 2026–2027). S15 (2019): ~4 km cu bicicleta de la tururi.
  - Plajele bune sunt în afara orașului: Monopoli, Polignano a Mare, Cozze (S14).

### 5.5 ZTL (pentru cine vine cu mașina)
- **Bari Vecchia (oficial):** Comune di Bari, „ZTL Bari vecchia, dal 1 luglio in vigore le modifiche”, publicat 30.06.2026, actualizat 02.10.2026 (https://www.comune.bari.it/-/novita/notizie/ztl-bari-vecchia-dal-1-luglio-2026-in-vigore-le-modifiche): **varco Castello** activ (piazza Federico II di Svevia colț cu piazza Massari); în zilele lucrătoare două ferestre de intrare 9–11 și 16–18 „esclusivamente per carico e scarico di mezzi autorizzati”; piazzale Mincuzzi (banchina Santa Chiara) rezervat rezidenților cu permis ZTL/ZSR-D h24; locurile de pe perimetrul piațetei sunt cu plată 8:30–20:30 în zile lucrătoare. Pagina **nu spune nimic despre clienții hotelurilor/B&B-urilor sau permise temporare** → **[neverificat]**; cere-i hotelului să-ți înregistreze numărul.
- O deliberare a Giuntei (dată nevizibilă) spune că varcurile de pe Corso Vittorio Emanuele și din zona Castello vor fi active h24, cu ferestre pentru descărcare **[snippet]**. Zone de parcare Rp1, Rp2, R1, R2, R4: doar cu permis ZTL, 0–24 **[snippet]**.
- **Murat:** nu am găsit sursă oficială pentru o ZTL în Murat. S5 vorbește de „ZTL serale” în Murat și de parcările subterane Park & Ride / Piazza Cesare Battisti → **[neverificat oficial]**. Via Sparano e zonă pietonală (ADAC) **[snippet]**. Parcarea pe stradă în Murat: zona A, 2 €/h (Telepass) **[snippet]**.
- Ghidurile: nu sta în Bari Vecchia cu mașina (S12); returnează mașina la aeroport sau la Stazione Europa înainte să intri în oraș (S11); ZTL la Polignano și Monopoli, centrul istoric (S16); atenție la indicatoarele ZTL (S14); S1: amenzi dacă intri fără permis, întreabă hotelul.
- AMTAB administrează și parcările Park & Ride și ariile de parcare (Vittorio Veneto, Pane e Pomodoro, Largo 2 Giugno, Rossani, Necropoli, Executive Center) – meniul amtab.it, citit 20.12.2026.

### 5.6 Siguranța
- **Reputația veche:** S15 (Lonely Planet, 2019): „Previously overlooked as a gritty, working-class port”; S9 (Independent, 2022): Bari renunță la reputația de „sketchy port city”; un profil de oraș (eunicas.ie) spune că centrul vechi era „a no-go area by many of Bari's residents due to the high levels of petty crime” **[snippet, nedatat]**; Fodor's 2005: „not the safest place at night” **[snippet, vechi]**; FOR3 (vechi): mică infracționalitate noaptea.
- **Reabilitare:** „Bari Vecchia was completely redeveloped in 2005 and is now the throbbing heart of Bari's nightlife scene” (italia.it, portalul oficial de turism, https://www.italia.it/en/puglia/bari/bari-vecchia, fără dată). Un blog local: „Ignore warnings that Bari Vecchia is a gritty 'no-go' area” (gaypugliapodcast.com) **[snippet]**.
- **Ce spun sursele recente:** „Bari is no more dangerous than any other city … paying particular attention to pickpockets” (S14, 2025/2026); S2: „totally safe”, buzunare la gară; S5: Murat sigur fiindcă e animat, nu umbla singur seara în Libertà/San Paolo; S11/S12/S13: străzile de lângă calea ferată/gară neplăcute seara (vezi §2); Hostelz: hoți de buzunare în centrul vechi **[snippet]**.
- Nicio sursă nu dă statistici de criminalitate. Nu am găsit avertismente oficiale (MAE/Viaggiare Sicuri) specifice pentru Bari **[neverificat, nu am căutat]**.

---

## 6. Varianta Polignano a Mare / Monopoli ca bază

### 6.1 Ce spun sursele
- **Pentru:** FOR1 (un forumist): „Actually I recommend staying in Polignano a Mare and taking a train to Bari for the day.” S2: alege Polignano dacă vrei să stai toată vacanța la „beach”, Bari pentru atmosferă „urban”. S5: Polignano „merita davvero almeno 1 notte”, deosebit în afara sezonului, dar nu e ieftin. S16: Monopoli e „difficult to better” pentru o primă călătorie care combină coasta cu orașele din interior.
- **Contra / Bari ca bază:** S11 (stai în Murat/lângă gară și ia trenul spre Polignano, Monopoli, Alberobello), S12 (excursii de o zi dintr-o bază între Bari Vecchia și gară), S13 (Bari ca bază pentru Puglia fără mașină), FOR2 („the easiest solution would be to base in Bari and day trip from there”). S16: Bari nu e bază pentru o vacanță la mare.
- **Polignano – plusuri/minusuri (S16, S17):** gara la câțiva pași de centru, legături directe cu Bari și Monopoli; Lama Monachile și centrul pe jos; dimineața devreme și seara orașul e liniștit, după ce pleacă excursioniștii (S16, S17). Minusuri: aglomerat de la jumătatea dimineții vara – „everyone else has seen the photograph too” (S16); prețuri pe măsura faimei; plaja e un golf mic cu pietriș, greu de stat o zi întreagă (S16); FOR2: coastă foarte stâncoasă, fără loc evident de înot, aglomerat; centrul în ZTL, parchezi afară și cari bagajele (S16); centrul are camere mici, multe fără lift (S17), parcarea poate fi departe (S17).
- **Monopoli – plusuri/minusuri (S16, FOR2):** orașul vechi, portul, restaurantele și mai multe plaje (inclusiv Cala Porta Vecchia) pe jos; legături directe cu Bari și Polignano; FOR2: „very charming”, plajă cu nisip la care s-a înotat în februarie. Minusuri: plajele se umplu repede, parcare grea, centrul în ZTL, foarte aglomerat în iulie–august, prea la nord pentru excursii repetate în Salento (S16). Hotel Guru: multe atracții din Puglia cer mașină (S19).
- **Cine ar trebui să stea acolo (sinteză din S16):** Polignano – ședere scurtă, de 1–2 nopți, pentru peisaj, sosire cu trenul; Monopoli – bază „all-round” de coastă pentru prima vizită, combinată cu mașina pentru Alberobello, Locorotondo, Ostuni.

### 6.2 Trenul regional Bari Centrale → Polignano a Mare / Monopoli (oficial)
- **Orar:** Trenitalia „Orario regionale digitale Basilicata – Puglia”, **valabil 13.12.2026 – 12.06.2027** (PDF citat la §2, tabelul „Bari-Lecce”). Distanțe în tabel: Polignano **km 33**, Monopoli **km 41**.
- **Durata:** regionalele cu toate opririle: Bari C.le → Polignano **~29–31 min**, → Monopoli **~35–37 min** (ex. 05.02 → 05.31 → 05.37; 10.35 → 11.06 → 11.12). Cele mai rapide (puține opriri): Monopoli în **~27 min** (12.32 → 12.59). Omio dă ~23 min pentru un tren de 7:32 spre Polignano **[snippet]**.
- **Frecvența:** ziua, aproximativ **un tren la 30 de minute** (tipar xx.04 / xx.34 la Polignano), cu goluri la prânz; primul sosește la Polignano la **05.31**, ultimele în jur de **23.33–23.41** – **[calcul]** din orele de pe rândul „33 Polignano a Mare” (64 de ore distincte, inclusiv variante doar în anumite zile; unele marcate „C”/bus în anumite perioade de lucrări).
- **Prețul:** Trenitalia „Tariffa n. 39/14/Puglia”, valabilă din 11.02.2026 (https://www.trenitalia.com/content/dam/trenitalia/allegati/info/condizioni-generali-di-trasporto/parte-iii-trasporto-regionale/tariffa-39/Tariffa_39_14_Puglia.pdf): treapta 31–35 km = **3,10 €**, 41–45 km = **4,00 €** (clasa a II-a, adult). → Bari–Polignano **3,10 €**, Bari–Monopoli **4,00 €** **[calcul]** din km-ii din orar; Kombo confirmă 3,10 € pentru Polignano **[snippet]**.
- Reducere „Speciale Puglia Under 30”, 80% de sărbătorile 2026–2027 (Avvenire / Trenitalia) **[snippet]**.
- **Ferrovie del Sud Est** nu deservește Polignano/Monopoli; FSE merge din Bari spre Conversano (S5: ~40 min), Putignano, Alberobello, Martina Franca (harta din orarul Trenitalia). Linia Bari–Polignano–Monopoli e linia adriatică Trenitalia.
- Trenitalia „Salento Line”: regionalele Bari–Lecce opresc la Polignano și Monopoli; bicicleta gratuit la bord pe această linie (https://www.trenitalia.com/it/regionale/collegamenti-regionale/salento-line.html) **[snippet]**.

### 6.3 Hoteluri / B&B-uri în Polignano și Monopoli
**Polignano a Mare** (S16, S17, S18):
| Hotel | Surse | Ce spun sursele |
|---|---|---|
| **Aquamarea** | **2**: S16 (prima alegere pentru o ședere specială în centrul vechi; deasupra Lama Monachile, terasă la mic-dejun), S17 (restaurant și lounge pe acoperiș) | |
| **B&B Casa Dorsi** | **2**: S17 (lângă stâncile Santo Stefano, terase cu vedere la mare), S18 (prima alegere: „extremely affordable”, pe faleză; minus: fără restaurant, camere „small but well designed”) | |
| **B&B Antico Mondo** (Rooms & Suites) | **2**: S17 (multe camere cu vedere, unele cu terasă), S18 (în ziduri, la câteva minute de plajă, „simply furnished”) | |
| **Grotta Palazzese** | 1: S17 (restaurant celebru în peșteră, rezervat repede; „better for special occasions”) + Hotels.com [snippet] | |
| **Covo dei Saraceni** | 1: S17 (deasupra Adriaticii, cere cameră cu balcon/terasă) + [snippet] | |
| **Masseria AuraTerrae** | 1: S18 (spa, piscină infinity; minus: la țară, nu pe coastă) + [snippet] | |
| POSEA (S16: vedere puternică spre Lama Monachile, terasă mare; „decor doesn't justify the price”), Palazzo Maringelli (S16: fără vedere la mare, calm), Marea B&B (S16: parcare privată), Dei Serafini, Palazzo Cerere, Santo Stefano Home & Breakfast, Relais del Senatore, Donnapasqua, Vingt Sept, Borgobianco, Cala Ponte, San Tommaso, San Lorenzo, Masseria Saccente (S17) | câte 1 | |

**Monopoli** (S16, S19):
| Hotel | Surse | Ce spun sursele |
|---|---|---|
| **Don Ferrante** | **2**: S16 (fost fort în zidurile dinspre mare, cel mai luxos din oraș), S19 (10 camere, piscină mică pe acoperiș, terase cu vedere la mare) | |
| **La Peschiera** | 1: S16 (la 15 min sud de oraș, 13 camere, plajă privată, **nu acceptă copii sub 10 ani**) + Expedia [snippet] | |
| Il Melograno (S19: masserie sec. XVI, plajă privată, spa), Bellavista B&B (S19: suite cu cadă spa privată), B&B A C-Caste (S16: casă de pescari lângă catedrală), B&B Portorosso (S16: la ~10 min de Piazza Garibaldi) | câte 1 | |

---

## 7. Sezonul: când e aglomerat și scump
- **Vara (iunie–august):** „the busiest and most expensive”; școlile se închid la începutul lui iunie, multe familii italiene în Puglia; foarte cald printre clădirile de marmură și piatră; rezervă din timp (S14). Monopoli: foarte aglomerat în iulie–august (S16). S4: hotelurile din Puglia sunt „quickly snapped up”.
- **Sezon intermediar recomandat:** aprilie–iunie și septembrie–octombrie (S14); octombrie încă cald, mai puțini turiști (S4).
- **Paștele:** aglomerat (S14).
- **Festa di San Nicola: 7–9 mai** – „A great number of pilgrims descend on the city” (S14). Corteo storico pe 7 mai seara, procesiunea pe mare pe 8 mai **[snippet]** (parkingmycar.it, voloscontato.it); străzile din centru și faleza închise circulației **[snippet]**. S4 dă greșit 6–8 mai. Și **6 decembrie** (ziua Sf. Nicolae) – S4; noaptea de 5–6 decembrie (voloscontato.it) **[snippet]**.
- **Fiera del Levante:** ediția a 89-a, **19–27 septembrie 2026** (calendar Radiocor pe borsaitaliana.it, mai 2026) **[snippet]**. Datele 2027 **[neverificat]**. Efectul asupra prețurilor hotelurilor nu e documentat în sursele citite **[neverificat]**.
- **Cel mai ieftin:** iarna/ianuarie (Hotels.com, trend de prețuri) **[snippet]**.

---

## 8. Ce lipsește la concurenți (articole în română)
- Nu am găsit niciun ghid de cazare „unde să stai în Bari” scris în română (3 căutări: „cazare Bari unde să stai”, variante cu „Bari Vecchia”, „blog”). Rezultatele în română sunt fie traduceri automate, fie listări de platforme. **Nu am verificat pagina de rezultate Google.ro pentru „cazare bari”** (presupunerea că e dominată de Booking/Airbnb rămâne **[neverificat]**).
- Singurul articol în română găsit: **loudavymkrokem.cz/ro** – „Bari, Italia: 26 obiective turistice…” (Monika Havrdová, publicat 25.01.2024, actualizat 27.08.2026, https://loudavymkrokem.cz/ro/bari-italia-obiective-turistice/). E un ghid de obiective tradus (blog ceh în ~20 de limbi). Secțiunea de cazare are doar 2 „zone” (centru / plajă) și 3 unități (Room 56, Room24 R, Casa al Mare) cu widget de rezervare. **Îi lipsesc:** zonele explicate (Murat, Madonnella, gară, Palese), minusurile (ZTL, scări, zgomot, zona gării seara), transferul de la aeroport cu prețuri și ore, taxa de oraș, siguranța, varianta Polignano/Monopoli, zborurile din România.
- **Ce putem avea în plus față de toate sursele (inclusiv cele în engleză):**
  1. tarifele fixe oficiale de taxi aeroport → fiecare cartier (niciun ghid nu le dă);
  2. orarul shuttle-ului Tempesta cu oprirea pe Via Piccinni 103 (bun pentru cine stă în Murat);
  3. taxa de oraș pe categorii, în Bari, Polignano și Monopoli, cu vârstele de scutire diferite (14 / 14 și 80+ / 12 ani);
  4. zborurile directe din București (OTP și BBU), Craiova, Timișoara în iarna 2026–2027;
  5. trenul spre Polignano/Monopoli cu preț oficial (3,10 / 4,00 €) și frecvența din orarul valabil până în 12.06.2027;
  6. avertismentul despre zona gării seara (3 ghiduri independente) și despre ZTL-ul din Bari Vecchia (regula din 01.07.2026);
  7. corecturile: autobuzul de aeroport e 16 (nu 6), San Nicola e 7–9 mai.

---

## 9. Ce rămâne de verificat înainte de publicare
- Orele exacte ale primului/ultimului tren Ferrotramviaria (site oficial inaccesibil).
- Frecvența și durata AMTAB 16 (doar din snippet).
- Dacă Tempesta are orar nou după 01.10.2025.
- Tarifele taxei de oraș Bari pentru 2027 (comunicatul e din 2023) și plafonul de nopți la Monopoli.
- Zilele de operare ale zborurilor din România și orarul de vară 2027; Ryanair din Băneasa sau Otopeni.
- ZTL Murat și procedura pentru clienții hotelurilor din Bari Vecchia.
- Adresa Mövenpick Bari; stelele Palazzo Calò (4* vs. „luxury”) și Hotel Boston (3* vs. 4*).
