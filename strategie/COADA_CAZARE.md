# Coada TopLocuri: cazare + experiențe pe destinațiile existente (decis cu Alex, 14.12.2026)

Rutina `toplocuri-rescriere` ia de aici, de sus în jos, primele două rânduri ☐ (din 28.12.2026: Etapa 4, o destinație pe zi).
Rețete: skill `toplocuri-writer` (cazare.md, obiective.md, excursii.md, inedite.md). Model pentru cazare în România: `content/posts/ro/unde-te-cazezi-in-rasnov.mdx`.
Reguli: URL-urile existente nu se schimbă. Rescriere = același fișier și slug, `date` original păstrat, `date-modified` prin `scripts/data-actualizare.py`. Articol nou = `scripts/data-actualizare.py --nou`.
Stare: ☐ de făcut · ◐ în lucru (cu ora) · ✅ publicat (cu data) · ⚠ blocat (cu motivul)

## Etapa 1: cazare și pagini cu cerere mare

| # | Stare | Tip | Articol | Interogare (vol/lună) | Fișier / slug | Note |
|---|---|---|---|---|---|---|
| 1 | ✅ 14.12 | cazare (rescriere) | Cazare Râșnov și Zărnești | cazare rasnov (2.900) | unde-te-cazezi-in-rasnov | + tururi în locuri-vizitat-rasnov |
| 2 | ✅ 15.12 | obiective (rescriere) | Obiective turistice București | obiective turistice bucuresti (1.000), atractii turistice bucuresti (390), locuri de vizitat in bucuresti | content/posts/ro/Romania/bucuresti/agregate/atractii-turistice-bucuresti.mdx | IMPORTANT (Alex). Rețeta obiective.md: bilete oficiale (Palatul Parlamentului, Ateneu, Muzeul Satului, Palatul Primăverii), tururi GYG/Viator, linkuri spre fișele de obiective din același folder. Nu canibaliza ce-sa-faci-in-bucuresti (acela = activități/experiențe) |
| 3 | ✅ 15.12 | cazare (nou) | Unde să stai în București | cazare bucuresti (9.900), hotel bucuresti (6.600) | cazare-bucuresti | zone: Centrul Vechi, Universitate–Cișmigiu, Piața Romană–Victoriei, Floreasca–Herăstrău, Gara de Nord; transfer Otopeni |
| 4 | ✅ 15.12 | excursii (rescriere) | Excursii de o zi din București | excursii de o zi din bucuresti (720) | excursii-zi-bucuresti | rețeta excursii.md: Peleș/Sinaia, Bran, Brașov, Snagov, Slănic, Mogoșoaia; tururi GYG |
| 5 | ✅ 15.12 | cazare (nou) | Cazare Sovata | cazare sovata (6.600), hoteluri sovata (590) | cazare-sovata | hoteluri cu tratament + pensiuni lângă Lacul Ursu; apoi 2–3 carduri de cazare + link în sovata-obiective-turistice și obiective-turistice-praid |
| 6 | ✅ 15.12 | cazare (nou) | Cazare Durău și Ceahlău | cazare durau (4.400), cazare ceahlau (480) | cazare-durau | link din ghidul Ceahlău |
| 7 | ✅ 15.12 | cazare (nou) | Cazare Lacul Roșu și Cheile Bicazului | cazare lacul rosu (2.400), cazare cheile bicazului (1.600), cazare bicaz (1.600) | cazare-lacul-rosu | link din ghidul Bicaz și din lacul-rosu |
| 8 | ✅ 15.12 | cazare (nou) | Cazare Piatra Neamț | cazare piatra neamt (3.600) | cazare-piatra-neamt | link din ghidul Piatra Neamț |
| 9 | ✅ 15.12 | cazare (nou) | Cazare Timișoara | cazare timisoara (5.400) | cazare-timisoara | |
| 10 | ✅ 15.12 | obiective (rescriere) | Locuri de vizitat lângă Timișoara | locuri de vizitat langa timisoara | locuri-de-vizitat-langa-timisoara | a căzut de pe 3,8 pe 15,8 |
| 11 | ✅ 15.12 | cazare (nou) | Cazare Istanbul | cazare istanbul (5.400), hoteluri istanbul (390) | cazare-istanbul | model Roma |
| 12 | ✅ 15.12 | obiective (rescriere) | Istanbul: obiective turistice | obiective turistice istanbul (480), excursie istanbul (720) | istanbul-in-trei-zile | model obiective-turistice-roma |
| 13 | ✅ 15.12 | cazare (nou) | Cazare Milano | cazare milano (5.400) | cazare-milano | |
| 14 | ✅ 15.12 | obiective (rescriere) | Milano: obiective turistice | obiective turistice milano (480) | milano-city-break | |
| 15 | ✅ 15.12 | cazare (nou) | Cazare Praga | cazare praga (2.400) | cazare-praga | |
| 16 | ✅ 15.12 | obiective (rescriere) | Praga: obiective turistice | praga obiective turistice (880) | content/posts/ro/cehia/praga/agregate/locuri-de-vizitat-in-praga-atractii-obiective-turistice.mdx | |
| 17 | ✅ 15.12 | cazare (nou) | Cazare Lisabona | cazare lisabona (720) | cazare-lisabona | |
| 18 | ✅ 15.12 | obiective (rescriere) | Lisabona: obiective turistice | obiective turistice lisabona (260) | lisabona-obiective-turistice | |

## Etapa 1b: cazări inedite pe tip și pe zonă (decis cu Alex, 14.12.2026)

Rețeta inedite.md (model `content/posts/ro/cazari-inedite-romania.mdx`, fără secțiunea „Cum am ales”). Fiecare articol leagă spre pagina principală `/cazari-inedite-romania` și primește link înapoi din secțiunea de tip corespunzătoare din ea. Cele pe zonă leagă și spre articolul de cazare/ghidul zonei. Volumele: `strategie/date/inedite_vol.json`, `strategie/date/inedite_local_vol.json`. 10–15 locuri pe articol, prag Google ≥ 4,6 sau Booking ≥ 9,0; locurile care nu sunt pe Booking pot apărea doar în „Alte locuri”.

| # | Stare | Tip | Articol | Interogare (vol/lună) | Fișier / slug | Note |
|---|---|---|---|---|---|---|
| 40 | ✅ 15.12 | inedite (nou) | Cabane cu ciubăr în România | cabana cu ciubar (1.600), cazare cu ciubar (720), cabane de inchiriat la munte (1.600) | cabane-cu-ciubar | pe regiuni (Brașov, Bucovina, Maramureș, Apuseni, Sibiu); explică ciubăr inclus vs. plătit la oră |
| 41 | ✅ 15.12 | inedite (nou) | Cazare cu jacuzzi în cameră | cazare cu jacuzzi in camera (1.000), cazare cu jacuzzi brasov (110) | cazare-cu-jacuzzi-in-camera | doar unități cu jacuzzi/cadă spa în cameră (verificat în descrierea Booking), nu spa comun |
| 42 | ✅ 15.12 | inedite (nou) | Glamping în România | glamping romania (590), glamping brasov (170), glamping buzau (140) | glamping-romania | corturi/cupole; sezon (mai–oct) clar la fiecare |
| 43 | ✅ 15.12 | inedite (nou) | Cabane A-frame în România | cazare a frame (590), cabane a frame romania (210) | cabane-a-frame | multe sunt doar pe Airbnb: pe carduri doar ce e pe Booking |
| 44 | ✅ 15.12 | inedite (nou, zonă) | Cabane cu ciubăr în Brașov, Bran și Moeciu | cabane cu ciubar brasov (320), cazare cu ciubar brasov (170), cazare cu ciubar moeciu (140), cazare cu ciubar bran (50) | cabane-cu-ciubar-brasov | link din unde-te-cazezi-in-rasnov și din ghidurile Brașov/Bran |
| 45 | ✅ 15.12 | inedite (nou, zonă) | Cabane A-frame lângă Brașov | cabane a frame brasov (210), cabane a frame bran (30) | cabane-a-frame-brasov | |
| 46 | ✅ 15.12 | inedite (nou, zonă) | Glamping în Bucovina | glamping bucovina (320), cabane a frame bucovina (170) | glamping-bucovina | poate include și A-frame-urile din Bucovina |
| 47 | ✅ 15.12.2026 | inedite (nou, zonă) | Cabane cu ciubăr în Bucovina și Maramureș | cabane cu ciubar bucovina (110), cabane cu ciubar maramures (110), cazare cu ciubar bucovina (70) | cabane-cu-ciubar-bucovina-maramures | |

## Etapa 1c: oportunități din 15.12.2026 (decis cu Alex; analiza în `strategie/OPORTUNITATI_DEC.md`)

SERP verificat pe google.ro în 15.12: la interogările informaționale de mai jos, primele 10 sunt bloguri mici, agenții, tripzaza, chatgpt.com și reddit. Clusterele noi urmează modelul Roma (`obiective-turistice-roma.mdx`, `cazare-roma.mdx`). Articolele de transfer de la aeroport: regulile comune din SKILL.md + rețeta cea mai apropiată (obiective.md pentru prețuri oficiale și datare); prețurile și orarele doar de pe site-urile operatorilor (aeroport, tren, autobuz), datate; transferul privat prin `cta.html` (Welcome Pickups / Kiwitaxi), fără prețuri ghicite. Fiecare articol de transfer primește link din cazarea și obiectivele orașului și le leagă înapoi.

| # | Stare | Tip | Articol | Interogare (vol/lună) | Fișier / slug | Note |
|---|---|---|---|---|---|---|
| 30 | ✅ 15.12.2026 | obiective (rescriere) | Ce să faci în București cu copiii | activitati pentru copii bucuresti, activitati copii bucuresti, atractii copii bucuresti, unde sa mergi cu copii in bucuresti | ce-sa-faci-in-bucuresti-cu-copiii | mutat din Etapa 2 (Alex, 15.12): 5.567 de expuneri în 3 luni, 41 de clicuri, poziția 28,7. Activități pe vârste și pe vreme (în casă / afară), prețuri oficiale datate, bilete Tiqets/GYG unde există, cazare familie prin link spre cazare-bucuresti. Nu canibaliza ce-sa-faci-in-bucuresti |
| 48 | ✅ 16.12.2026 | transfer (nou) | Cum ajungi de la aeroport în Roma (Fiumicino și Ciampino) | aeroport roma fco (1.900), aeroport roma (1.300), fiumicino roma (1.300), roma ciampino airport (1.000), termini roma (1.600) | cum-ajungi-din-aeroport-in-roma | Leonardo Express, trenul FL1, autobuzele (Terravision, SIT, COTRAL etc.), taxi cu tarif fix, transfer privat; tabel cu durata și prețul; din ce terminal pleci. Link din cazare-roma, obiective-turistice-roma, excursii-de-o-zi-din-roma |
| 49 | ✅ 16.12.2026 | obiective (nou) | Obiective turistice Budapesta | obiective turistice budapesta (590), city break budapesta (480), ce sa vizitezi in budapesta | obiective-turistice-budapesta | model obiective-turistice-roma; bilete oficiale (Parlament, băi termale), tururi GYG/Viator, croazieră pe Dunăre |
| 50 | ✅ 16.12.2026 | cazare (nou) | Unde să stai în Budapesta | cazare budapesta (6.600), hoteluri budapesta (260), unde sa stai in budapesta | cazare-budapesta | model cazare-roma; zone: District V, VI, VII, Buda (Castelul), lângă băi |
| 51 | ✅ 16.12.2026 | obiective (nou) | Obiective turistice Barcelona | obiective turistice barcelona (590), city break barcelona (1.600), bilete barcelona (590) | obiective-turistice-barcelona | bilete oficiale Sagrada Família, Park Güell, Casa Batlló; tururi |
| 52 | ✅ 16.12.2026 | cazare (nou) | Unde să stai în Barcelona | cazare barcelona (5.400), unde sa stai in barcelona | cazare-barcelona | zone: Eixample, Gòtic, El Born, Gràcia, Barceloneta, Poble Sec; taxa turistică 2026 |
| 53 | ✅ 16.12.2026 | obiective (nou) | Obiective turistice Viena | obiective turistice viena (390), city break viena (480) | obiective-turistice-viena | bilete oficiale Schönbrunn, Belvedere, Hofburg; Vienna Pass/City Card |
| 54 | ✅ 16.12.2026 | cazare (nou) | Unde să stai în Viena | cazare viena (3.600), hoteluri viena (170) | cazare-viena | zone: Innere Stadt, Leopoldstadt, Neubau, Mariahilf, lângă Westbahnhof/Hauptbahnhof |
| 55 | ✅ 16.12.2026 | transfer (nou) | Cum ajungi de la aeroport în Milano (Malpensa, Bergamo, Linate) | volum de verificat (DataForSEO în ianuarie) | cum-ajungi-din-aeroport-in-milano | Bergamo e aeroportul zborurilor low-cost din România: tratează-l primul; Malpensa Express, autobuze, taxi. Link din cazare-milano și milano-city-break |
| 56 | ✅ 16.12.2026 | transfer (nou) | Cum ajungi de la aeroport în Istanbul (IST și Sabiha Gökçen) | volum de verificat | cum-ajungi-din-aeroport-in-istanbul | Havaist/Havabus, metroul M11, taxi; Istanbulkart. Link din cazare-istanbul și istanbul-in-trei-zile |
| 57 | ✅ 16.12.2026 | transfer (nou) | Cum ajungi de la aeroport în Praga | volum de verificat | cum-ajungi-din-aeroport-in-praga | autobuzele 59/119 + metrou, Airport Express, taxi. Link din cazare-praga și ghidul Praga |
| 58 | ✅ 16.12.2026 | transfer (nou) | Cum ajungi de la aeroport în Lisabona | volum de verificat | cum-ajungi-din-aeroport-in-lisabona | metroul (linia roșie), Aerobus, taxi/Uber. Link din cazare-lisabona și lisabona-obiective-turistice |
| 59 | ✅ 16.12.2026 | transfer (nou) | Cum ajungi de la aeroport în Budapesta | volum de verificat | cum-ajungi-din-aeroport-in-budapesta | autobuzul 100E, 200E + metrou, taxi Főtaxi. Link din cazare-budapesta și obiective-turistice-budapesta |

## Etapa 3: destinații din străinătate, 2 pe zi (decis cu Alex, 19.12.2026; analiza în `strategie/DESTINATII_DEC.md`)

Regula de ritm: **maximum 2 destinații noi pe zi** (coloana „Destinație”). Rutina numără destinațiile din Etapa 3 marcate ◐ sau ✅ cu data de azi; dacă sunt deja 2 și următorul rând ☐ e o destinație nouă, se oprește până a doua zi. Rândurile rămase ale unei destinații începute azi le poate termina. Ordinea rândurilor e ordinea de lucru (o destinație e terminată înainte de următoarea).

Modelele: obiective = `obiective-turistice-roma.mdx` (obiective.md), cazare = `cazare-roma.mdx` (cazare.md), excursii = `excursii-de-o-zi-din-roma.mdx` (excursii.md), transfer = `cum-ajungi-din-aeroport-in-roma.mdx`, plaje = regulile comune + obiective.md (tabel plajă / zonă / tip / pentru cine, poze Commons, cazare aproape). Pe insule și stațiuni volumul e pe „cazare” și pe numele plajelor și satelor, nu pe „obiective turistice”: H2-urile urmează numele căutate. Toate articolele aceleiași destinații se leagă între ele în ambele sensuri (plus `zboruri.html` cu codul Kiwi al orașului). Anti-canibalizare: obiectivele nu dublează plajele sau excursiile, doar le rezumă cu link.

| # | Stare | Zi | Destinație | Tip | Articol | Interogare (vol/lună) | Fișier / slug | Note |
|---|---|---|---|---|---|---|---|---|
| 60 | ✅ 19.12.2026 | 1 | Malta | obiective (nou) | Obiective turistice Malta | obiective turistice malta (320), ce sa vizitezi in malta, malta valletta (5.400), mdina (1.900) | obiective-turistice-malta | SERP foarte slab (tot top 10 = trip.com). Valletta, Mdina, Rabat, Marsaxlokk, Hagar Qim; link spre gozo-si-comino |
| 61 | ✅ 19.12.2026 | 1 | Malta | cazare (nou) | Unde să stai în Malta | cazare malta (2.900), unde sa stai in malta, sliema (2.400), st julians (1.600) | cazare-malta | zone: Valletta, Sliema, St Julian's, Bugibba/St Paul's Bay, Mellieħa, Gozo; SERP = agenții |
| 62 | ✅ 19.12.2026 | 1 | Malta | transfer (nou) | Cum ajungi de la aeroport în Malta | aeroport malta (1.900), aeroport luqa malta, malta international airport | cum-ajungi-din-aeroport-in-malta | autobuzele Malta Public Transport (X1–X4, TD), taxi cu tarif fix, Bolt; model cum-ajungi-din-aeroport-in-roma |
| 63 | ✅ 19.12.2026 | 1 | Malta | excursii (nou) | Gozo, Comino și Laguna Albastră | gozo (1.600), blue lagoon malta (1.600), gozo malta (590), comino (320) | gozo-si-comino | feribotul Gozo Channel și Fast Ferry (prețuri oficiale), bărci spre Comino, tururi GYG/Viator; rețeta excursii.md |
| 64 | ✅ 19.12.2026 | 1 | Thassos | cazare (nou) | Unde să stai în Thassos | cazare thassos (5.400), cazari thassos (5.400), potos (2.400), limenaria (2.400), golden beach (1.900), limenas (1.600) | cazare-thassos | zone pe stațiuni: Limenas, Golden Beach/Skala Potamia, Potos, Limenaria, Skala Prinos, Aliki; feribotul Keramoti–Limenas și Kavala–Prinos |
| 65 | ✅ 19.12.2026 | 1 | Thassos | obiective (nou) | Ce să vezi în Thassos | obiective turistice thassos (70), ce sa vizitezi in thassos, thassos (14.800) | obiective-turistice-thassos | satele de munte (Panagia, Theologos, Kazaviti), Aliki, Mănăstirea Arhanghelul Mihail, Giola; plajele doar pe scurt, cu link spre plaje-thassos (nu canibaliza) |
| 66 | ✅ 20.12.2026 | 1 | Thassos | plaje (nou) | Cele mai frumoase plaje din Thassos | plaje thassos (1.300), golden beach thassos (1.900), aliki beach (1.600), saliara (1.300) | plaje-thassos | tabel plajă / zonă / nisip sau pietriș / pentru familii; link spre cazare-thassos |
| 67 | ✅ 20.12.2026 | 2 | Valencia | obiective (nou) | Obiective turistice Valencia | obiective turistice valencia (320), oceanografic valencia (4.400), bioparc valencia (2.900) | obiective-turistice-valencia | SERP slab (tripadvisor străin). Orașul Artelor și Științelor, Oceanogràfic, Bioparc, La Lonja, Turia, plaja Malvarrosa, Albufera |
| 68 | ✅ 20.12.2026 | 2 | Valencia | cazare (nou) | Unde să stai în Valencia | cazare valencia (1.900), unde sa stai in valencia | cazare-valencia | zone: Ciutat Vella, Ruzafa, El Carmen, plaja (Cabanyal/Malvarrosa), lângă Orașul Artelor |
| 69 | ✅ 20.12.2026 | 2 | Valencia | transfer (nou) | Cum ajungi de la aeroport în Valencia | aeroport valencia (1.900), valencia airport | cum-ajungi-din-aeroport-in-valencia | metroul liniile 3 și 5, autobuzul, taxi |
| 70 | ✅ 20.12.2026 | 2 | Bari | obiective (nou) | Obiective turistice Bari | obiective turistice bari (170), bari vecchia (720), ce sa vizitezi in bari | obiective-turistice-bari | SERP slab (site-uri străine). Bari Vecchia, Bazilica San Nicola, Lungomare; link spre excursii-de-o-zi-din-bari |
| 71 | ✅ 20.12.2026 | 2 | Bari | cazare (nou) | Unde să stai în Bari | cazare bari (1.900), cazari bari (1.900) | cazare-bari | zone: Bari Vecchia, Murat, lângă Bari Centrale, Poggiofranco; și varianta Polignano/Monopoli |
| 72 | ✅ 20.12.2026 | 2 | Bari | excursii (nou) | Excursii de o zi din Bari: Alberobello, Polignano, Matera | alberobello (12.100), matera (9.900), polignano a mare (8.100), monopoli bari (1.300) | excursii-de-o-zi-din-bari | model excursii-de-o-zi-din-roma: trenuri Trenitalia/FSE/FAL cu orare și prețuri oficiale, tururi GYG/Viator |
| 73 | ✅ 21.12.2026 | 3 | Salonic | obiective (nou) | Obiective turistice Salonic | obiective turistice salonic (140), turnul alb (320), ce sa vizitezi in salonic | obiective-turistice-salonic | SERP slab (site-uri străine). Turnul Alb, Rotonda, Ano Poli, Agios Dimitrios, faleza; aproape de România (cu mașina) |
| 74 | ✅ 21.12.2026 | 3 | Salonic | cazare (nou) | Unde să stai în Salonic | cazare salonic (1.600) | cazare-salonic | zone: centru/Aristotelous, Ladadika, Ano Poli, faleza, Kalamaria; parcare pentru cine vine cu mașina |
| 75 | ✅ 21.12.2026 | 3 | Salonic | plaje (nou) | Plaje lângă Salonic | plaje salonic (880), peraia (880), perea beach (720) | plaje-salonic | Perea, Agia Triada, Epanomi; cum ajungi cu autobuzul; link spre halkidiki |
| 76 | ✅ 21.12.2026 | 3 | Halkidiki | cazare (nou) | Unde să stai în Halkidiki: Kassandra sau Sithonia | cazare halkidiki (3.600), cazari halkidiki (3.600), afitos (4.400), vourvourou (4.400), pefkohori (2.400), siviri (1.900), hanioti (1.600) | cazare-halkidiki | pe stațiuni, cu tabel Kassandra vs Sithonia vs Athos (Ouranoupolis); SERP = agenții |
| 77 | ✅ 21.12.2026 | 3 | Halkidiki | obiective (nou) | Ce să vezi în Halkidiki | sithonia (5.400), kassandra (1.000), ouranoupolis (1.900), ammouliani (2.400), obiective turistice halkidiki (40) | obiective-turistice-halkidiki | sate, Athos din barcă, Ammouliani, Peștera Petralona; plajele pe scurt cu link spre plaje-halkidiki |
| 78 | ✅ 21.12.2026 | 3 | Halkidiki | plaje (nou) | Cele mai frumoase plaje din Halkidiki | plaje halkidiki (590), plaje sithonia (590), plaje kassandra (390), karidi beach (1.600) | plaje-halkidiki | tabel pe peninsule |
| 79 | ✅ 22.12.2026 | 4 | Malaga | obiective (nou) | Obiective turistice Málaga | obiective turistice malaga (170), ce sa vizitezi in malaga | obiective-turistice-malaga | SERP slab. Alcazaba, Gibralfaro, Muzeul Picasso, catedrala, Caminito del Rey (bilete oficiale) |
| 80 | ✅ 22.12.2026 | 4 | Malaga | cazare (nou) | Unde să stai în Málaga | cazare malaga (1.300) | cazare-malaga | zone: centrul istoric, Soho, La Malagueta, El Palo, Torremolinos |
| 81 | ✅ 22.12.2026 | 4 | Malaga | transfer (nou) | Cum ajungi de la aeroport în Málaga | aeroport malaga (1.600), malaga airport | cum-ajungi-din-aeroport-in-malaga | trenul C1, autobuzul A Express, taxi; închiriere mașină (DiscoverCars, rent a car malaga 880) |
| 82 | ✅ 22.12.2026 | 4 | Malaga | excursii (nou) | Excursii de o zi din Málaga: Granada, Ronda, Nerja | granada (5.400), ronda (4.400) | excursii-de-o-zi-din-malaga | Alhambra (bilete oficiale, se epuizează), Ronda, Nerja, Caminito del Rey; autobuze ALSA și trenuri Renfe |
| 83 | ✅ 22.12.2026 | 4 | Cracovia | obiective (nou) | Obiective turistice Cracovia | obiective turistice cracovia (260), cracovia de vizitat (480) | obiective-turistice-cracovia | SERP slab. Rynek, Wawel, Kazimierz, Schindler; târgul de Crăciun |
| 84 | ✅ 22.12.2026 | 4 | Cracovia | cazare (nou) | Unde să stai în Cracovia | cazare cracovia (1.000) | cazare-cracovia | zone: Stare Miasto, Kazimierz, Podgórze, lângă gară |
| 85 | ✅ 22.12.2026 | 4 | Cracovia | excursii (nou) | Auschwitz și Salina Wieliczka din Cracovia | auschwitz (14.800), cracovia auschwitz (390), salina wieliczka (260) | auschwitz-si-wieliczka-din-cracovia | rezervare obligatorie pe visit.auschwitz.org (reguli oficiale), tren/autobuz, tururi GYG/Viator; ton sobru |
| 86 | ✅ 23.12.2026 | 5 | Corfu | obiective (nou) | Ce să vezi în Corfu | obiective turistice corfu (70), paleokastritsa (2.900), corfu town (1.300), sidari (1.000) | obiective-turistice-corfu | SERP slab. Orașul vechi, Achilleion, Paleokastritsa, Canal d'Amour; plajele cu link spre plaje-corfu |
| 87 | ✅ 23.12.2026 | 5 | Corfu | cazare (nou) | Unde să stai în Corfu | cazare corfu (1.600), cazari corfu (1.600) | cazare-corfu | zone: Corfu Town, Dassia/Gouvia, Paleokastritsa, Sidari, Kassiopi, sud (Kavos de evitat pentru familii) |
| 88 | ✅ 23.12.2026 | 5 | Corfu | plaje (nou) | Cele mai frumoase plaje din Corfu | plaje corfu (720) | plaje-corfu |  |
| 89 | ✅ 23.12.2026 | 5 | Napoli | obiective (nou) | Obiective turistice Napoli | obiective turistice napoli (260), ce sa vizitezi in napoli | obiective-turistice-napoli | SERP mediu (bloguri RO). Centro Storico, Spaccanapoli, Muzeul Arheologic, Napoli Sotterranea, Capela Sansevero (bilete oficiale) |
| 90 | ✅ 23.12.2026 | 5 | Napoli | cazare (nou) | Unde să stai în Napoli | cazare napoli (1.600) | cazare-napoli | zone: Centro Storico, Chiaia, Toledo/Quartieri Spagnoli, Vomero, lângă Garibaldi (cu prudență) |
| 91 | ✅ 23.12.2026 | 5 | Napoli | excursii (nou) | Excursii de o zi din Napoli: Coasta Amalfi, Capri, Pompei | coasta amalfi (8.100), capri, aeroport napoli (720) | excursii-de-o-zi-din-napoli | Pompei doar pe scurt, cu link spre excursii-de-o-zi-din-roma (nu canibaliza); Circumvesuviana, SITA, feriboturi |
| 92 | ✅ 24.12.2026 | 6 | Florența | obiective (nou) | Obiective turistice Florența | obiective turistice florenta (210), domul din florenta (590), statuia lui david (110) | obiective-turistice-florenta | SERP slab. Duomo, Uffizi, Accademia (bilete oficiale, rezervare), Ponte Vecchio, Pitti; link din excursii-de-o-zi-din-roma |
| 93 | ✅ 24.12.2026 | 6 | Florența | cazare (nou) | Unde să stai în Florența | cazare florenta (720) | cazare-florenta | zone: Duomo, Santa Croce, Oltrarno, Santa Maria Novella, San Lorenzo; taxa de sejur |
| 94 | ✅ 24.12.2026 | 6 | Florența | excursii (nou) | Excursii de o zi din Florența: Pisa, Siena, Cinque Terre | cinque terre (12.100), siena (3.600), tren bologna florenta (480), distanta pisa florenta (210) | excursii-de-o-zi-din-florenta | trenuri regionale cu orare/prețuri Trenitalia, Cinque Terre Card, tururi |
| 95 | ✅ 24.12.2026 | 6 | Dubrovnik | obiective (nou) | Obiective turistice Dubrovnik | obiective turistice dubrovnik (50), game of thrones dubrovnik (320), plaje dubrovnik (590) | obiective-turistice-dubrovnik | SERP slab. Zidurile (bilet oficial), Stradun, telecabina, Lokrum, plaje; legătură cu locuri-de-vizitat-croatia |
| 96 | ✅ 24.12.2026 | 6 | Dubrovnik | cazare (nou) | Unde să stai în Dubrovnik | cazare dubrovnik (1.000) | cazare-dubrovnik | zone: Orașul vechi, Ploče, Lapad, Babin Kuk, Gruž, Cavtat |
| 97 | ✅ 24.12.2026 | 6 | Dubrovnik | transfer (nou) | Cum ajungi de la aeroport în Dubrovnik | aeroport dubrovnik (1.600), zracna luka dubrovnik (1.600) | cum-ajungi-din-aeroport-in-dubrovnik | autobuzul Platanus/Atlas, taxi, transfer |
| 98 | ✅ 25.12.2026 | 7 | Madrid | obiective (nou) | Obiective turistice Madrid | obiective turistice madrid (390), ce sa vizitezi in madrid | obiective-turistice-madrid | SERP slab (site-uri străine). Prado, Reina Sofía, Palatul Regal, Retiro, Bernabéu; ore gratuite oficiale |
| 99 | ✅ 25.12.2026 | 7 | Madrid | cazare (nou) | Unde să stai în Madrid | cazare madrid (1.300) | cazare-madrid | zone: Sol/Centro, Huertas, Malasaña, Salamanca, La Latina, lângă Atocha |
| 100 | ✅ 25.12.2026 | 7 | Bologna | obiective (nou) | Obiective turistice Bologna | obiective turistice bologna (170) | obiective-turistice-bologna | SERP slab. Piazza Maggiore, Due Torri, Archiginnasio, porticuri, San Luca; legătură cu excursii-de-o-zi-din-florenta |
| 101 | ✅ 25.12.2026 | 7 | Bologna | cazare (nou) | Unde să stai în Bologna | cazare bologna (880) | cazare-bologna | zone: centru, Università, lângă gară, Bolognina |

## Etapa 4: o destinație pe zi, două articole (decis cu Alex, 28.12.2026)

Regula de ritm: **o singură destinație nouă pe zi, doar două articole: locuri de vizitat + cazare.** Fără excursii, plaje sau transfer. O rulare le face pe amândouă. Ordinea combină volumul din `strategie/date/destinatii/vol_destinatii.json` cu cât de greu e SERP-ul; SERP-ul se verifică la scriere. Aceleași modele ca în Etapa 3.

| # | Stare | Zi | Destinație | Tip | Articol | Interogare (vol/lună) | Fișier / slug | Note |
|---|---|---|---|---|---|---|---|---|
| 102 | ✅ 28.12.2026 | 1 | Chișinău | obiective (nou) | Obiective turistice Chișinău | obiective turistice chisinau (total obiective 330) | obiective-turistice-chisinau | bloguri RO bune în primele 10; Mileștii Mici, Cricova |
| 103 | ✅ 28.12.2026 | 1 | Chișinău | cazare (nou) | Unde să stai în Chișinău | cazare chisinau (2400) | cazare-chisinau | bloguri RO bune în primele 10; Mileștii Mici, Cricova |
| 104 | ✅ 29.12.2026 | 2 | Veneția | obiective (nou) | Obiective turistice Veneția | obiective turistice venetia (total obiective 260) | obiective-turistice-venetia | taxa de acces 2027 din sursa oficială; Mestre ca zonă de cazare |
| 105 | ✅ 29.12.2026 | 2 | Veneția | cazare (nou) | Unde să stai în Veneția | cazare venetia (1900) | cazare-venetia | taxa de acces 2027 din sursa oficială; Mestre ca zonă de cazare |
| 106 | ✅ 30.12.2026 | 3 | Paris | obiective (nou) | Obiective turistice Paris | obiective turistice paris (total obiective 550) | obiective-turistice-paris | concurență mai mare; bilete oficiale Turnul Eiffel, Luvru |
| 107 | ✅ 30.12.2026 | 3 | Paris | cazare (nou) | Unde să stai în Paris | cazare paris (2900) | cazare-paris | concurență mai mare; bilete oficiale Turnul Eiffel, Luvru |
| 108 | ✅ 31.12.2026 | 4 | Atena | obiective (nou) | Obiective turistice Atena | obiective turistice atena (total obiective 330) | obiective-turistice-atena | Acropola: interval orar obligatoriu, preț oficial; Pireu |
| 109 | ✅ 31.12.2026 | 4 | Atena | cazare (nou) | Unde să stai în Atena | cazare atena (1000) | cazare-atena | Acropola: interval orar obligatoriu, preț oficial; Pireu |
| 110 | ✅ 01.01.2027 | 5 | Londra | obiective (nou) | Obiective turistice Londra | obiective turistice londra (total obiective 390) | obiective-turistice-londra | ETA pentru români, din gov.uk; muzee gratuite |
| 111 | ✅ 01.01.2027 | 5 | Londra | cazare (nou) | Unde să stai în Londra | cazare londra (1600) | cazare-londra | ETA pentru români, din gov.uk; muzee gratuite |
| 112 | ⚠ 02.01.2027: MAE nivel 8 din 9 pentru Emirate, „evitați orice călătorie”; așteaptă decizia lui Alex | 6 | Dubai | obiective (nou) | Obiective turistice Dubai | obiective turistice dubai (total obiective 150) | obiective-turistice-dubai | zone: Marina, Downtown, Deira, JBR |
| 113 | ⚠ 02.01.2027: MAE nivel 8 din 9 pentru Emirate, „evitați orice călătorie”; așteaptă decizia lui Alex | 6 | Dubai | cazare (nou) | Unde să stai în Dubai | cazare dubai (1900) | cazare-dubai | zone: Marina, Downtown, Deira, JBR |
| 114 | ✅ 02.01.2027 | 7 | Belgrad | obiective (nou) | Obiective turistice Belgrad | obiective turistice belgrad (total obiective 200) | obiective-turistice-belgrad | drumul cu mașina din România; transport public gratuit, de verificat |
| 115 | ✅ 02.01.2027 | 7 | Belgrad | cazare (nou) | Unde să stai în Belgrad | cazare belgrad (880) | cazare-belgrad | drumul cu mașina din România; transport public gratuit, de verificat |
| 116 | ☐ | 8 | Tenerife | obiective (nou) | Obiective turistice Tenerife | obiective turistice tenerife (total obiective 130) | obiective-turistice-tenerife | sud sau nord; Teide: permis oficial |
| 117 | ☐ | 8 | Tenerife | cazare (nou) | Unde să stai în Tenerife | cazare tenerife (1600) | cazare-tenerife | sud sau nord; Teide: permis oficial |
| 118 | ☐ | 9 | Amsterdam | obiective (nou) | Obiective turistice Amsterdam | obiective turistice amsterdam (total obiective 170) | obiective-turistice-amsterdam | taxa turistică; Anne Frank se rezervă din timp |
| 119 | ☐ | 9 | Amsterdam | cazare (nou) | Unde să stai în Amsterdam | cazare amsterdam (720) | cazare-amsterdam | taxa turistică; Anne Frank se rezervă din timp |
| 120 | ☐ | 10 | Bruxelles | obiective (nou) | Obiective turistice Bruxelles | obiective turistice bruxelles (total obiective 210) | obiective-turistice-bruxelles | plus Bruges și Gent pe scurt |
| 121 | ☐ | 10 | Bruxelles | cazare (nou) | Unde să stai în Bruxelles | cazare bruxelles (720) | cazare-bruxelles | plus Bruges și Gent pe scurt |
| 122 | ☐ | 11 | Zakynthos | obiective (nou) | Obiective turistice Zakynthos | obiective turistice zakynthos (total obiective 50) | obiective-turistice-zakynthos | Navagio: accesul de verificat din surse oficiale |
| 123 | ☐ | 11 | Zakynthos | cazare (nou) | Unde să stai în Zakynthos | cazare zakynthos (1300) | cazare-zakynthos | Navagio: accesul de verificat din surse oficiale |
| 124 | ☐ | 12 | Lefkada | obiective (nou) | Obiective turistice Lefkada | obiective turistice lefkada (total obiective 40) | obiective-turistice-lefkada | cu mașina din România; Nidri, Agios Nikitas |
| 125 | ☐ | 12 | Lefkada | cazare (nou) | Unde să stai în Lefkada | cazare lefkada (1900) | cazare-lefkada | cu mașina din România; Nidri, Agios Nikitas |
| 126 | ☐ | 13 | Berlin | obiective (nou) | Obiective turistice Berlin | obiective turistice berlin (total obiective 250) | obiective-turistice-berlin | cupola Reichstag: înscriere gratuită |
| 127 | ☐ | 13 | Berlin | cazare (nou) | Unde să stai în Berlin | cazare berlin (480) | cazare-berlin | cupola Reichstag: înscriere gratuită |
| 128 | ☐ | 14 | Varșovia | obiective (nou) | Obiective turistice Varșovia | obiective turistice varsovia (total obiective 220) | obiective-turistice-varsovia |  |
| 129 | ☐ | 14 | Varșovia | cazare (nou) | Unde să stai în Varșovia | cazare varsovia (480) | cazare-varsovia |  |
| 130 | ☐ | 15 | Creta | obiective (nou) | Obiective turistice Creta | obiective turistice creta (total obiective 130) | obiective-turistice-creta | Chania, Rethymno, Heraklion; Elafonissi, Knossos |
| 131 | ☐ | 15 | Creta | cazare (nou) | Unde să stai în Creta | cazare creta (880) | cazare-creta | Chania, Rethymno, Heraklion; Elafonissi, Knossos |
| 132 | ☐ | 16 | Santorini | obiective (nou) | Obiective turistice Santorini | obiective turistice santorini (total obiective 30) | obiective-turistice-santorini | Fira, Oia, Imerovigli, Kamari |
| 133 | ☐ | 16 | Santorini | cazare (nou) | Unde să stai în Santorini | cazare santorini (1000) | cazare-santorini | Fira, Oia, Imerovigli, Kamari |
| 134 | ☐ | 17 | Antalya | obiective (nou) | Obiective turistice Antalya | obiective turistice antalya (total obiective 80) | obiective-turistice-antalya | Kaleiçi, Lara, Konyaaltı |
| 135 | ☐ | 17 | Antalya | cazare (nou) | Unde să stai în Antalya | cazare antalya (720) | cazare-antalya | Kaleiçi, Lara, Konyaaltı |
| 136 | ☐ | 18 | Sardinia | obiective (nou) | Obiective turistice Sardinia | obiective turistice sardinia (total obiective 80) | obiective-turistice-sardinia | Olbia, Alghero, Cagliari |
| 137 | ☐ | 18 | Sardinia | cazare (nou) | Unde să stai în Sardinia | cazare sardinia (1000) | cazare-sardinia | Olbia, Alghero, Cagliari |
| 138 | ☐ | 19 | Nisa | obiective (nou) | Obiective turistice Nisa | obiective turistice nisa (total obiective 90) | obiective-turistice-nisa | plus Monaco și Èze pe scurt |
| 139 | ☐ | 19 | Nisa | cazare (nou) | Unde să stai în Nisa | cazare nisa (720) | cazare-nisa | plus Monaco și Èze pe scurt |
| 140 | ☐ | 20 | München | obiective (nou) | Obiective turistice München | obiective turistice munchen (total obiective 170) | obiective-turistice-munchen |  |
| 141 | ☐ | 20 | München | cazare (nou) | Unde să stai în München | cazare munchen (480) | cazare-munchen |  |
| 142 | ☐ | 21 | Bratislava | obiective (nou) | Obiective turistice Bratislava | obiective turistice bratislava (total obiective 160) | obiective-turistice-bratislava |  |
| 143 | ☐ | 21 | Bratislava | cazare (nou) | Unde să stai în Bratislava | cazare bratislava (480) | cazare-bratislava |  |

## Etapa 2: restul ghidurilor, rescriere completă cu cazare și experiențe

Rețeta obiective.md; la fiecare: carduri de tur/bilet unde există, 2–3 carduri de cazare sau link spre articolul de cazare al zonei, FAQ. În ordinea traficului din GSC (mai 2026).

| # | Stare | Fișier / slug |
|---|---|---|
| 19 | ✅ 16.12.2026 | ce-sa-faci-in-bucuresti |
| 20 | ✅ 16.12.2026 | locuri-vizitat-langa-bucuresti |
| 21 | ✅ 16.12.2026 | locuri-de-vizitat-in-timisoara |
| 22 | ✅ 16.12.2026 | locuri-vizitat-rasnov (doar verificare + cazare, a fost rescris în dec.) |
| 23 | ✅ 16.12.2026 | sovata-obiective-turistice |
| 24 | ✅ 16.12.2026 | obiective-turistice-praid |
| 25 | ✅ 16.12.2026 | Neamț: locuri-vizitat-in-piatra-neamt-atractii-obiective-turistice |
| 26 | ✅ 16.12.2026 | Neamț: locuri-vizitat-in-bicaz-atractii-obiective-turistice |
| 27 | ✅ 16.12.2026 | Neamț: locuri-vizitat-in-ceahlau-atractii-obiective-turistice |
| 28 | ✅ 16.12.2026 | Neamț: locuri-vizitat-in-agapia-atractii-obiective-turistice |
| 29 | ✅ 16.12.2026 | Neamț: locuri-vizitat-in-targu-neamt-atractii-obiective-turistice |
| 31 | ✅ 16.12.2026 | bucuresti-in-weekend |
| 32 | ✅ 16.12.2026 | locuri-istorice-bucuresti |
| 33 | ✅ 16.12.2026 | locuri-de-vizitat-in-cesky-krumlov-atractii-obiective-turistice |
| 34 | ✅ 17.12.2026 | cheile-bicazului |
| 35 | ✅ 17.12.2026 | locuri-relaxare-langa-bucuresti |
| 36 | ✅ 17.12.2026 | duminica-in-bucuresti |
| 37 | ✅ 17.12.2026 | bucuresti-noaptea |
| 38 | ✅ 17.12.2026 | locuri-de-vizitat-in-grecia |
| 39 | ✅ 17.12.2026 | locuri-de-vizitat-croatia |
