# Coada TopLocuri: cazare + experiențe pe destinațiile existente (decis cu Alex, 14.12.2026)

Rutina `toplocuri-rescriere` ia de aici, de sus în jos, primul rând ☐ și îl face complet (un rând pe rulare).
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
| 43 | ☐ | inedite (nou) | Cabane A-frame în România | cazare a frame (590), cabane a frame romania (210) | cabane-a-frame | multe sunt doar pe Airbnb: pe carduri doar ce e pe Booking |
| 44 | ☐ | inedite (nou, zonă) | Cabane cu ciubăr în Brașov, Bran și Moeciu | cabane cu ciubar brasov (320), cazare cu ciubar brasov (170), cazare cu ciubar moeciu (140), cazare cu ciubar bran (50) | cabane-cu-ciubar-brasov | link din unde-te-cazezi-in-rasnov și din ghidurile Brașov/Bran |
| 45 | ☐ | inedite (nou, zonă) | Cabane A-frame lângă Brașov | cabane a frame brasov (210), cabane a frame bran (30) | cabane-a-frame-brasov | |
| 46 | ☐ | inedite (nou, zonă) | Glamping în Bucovina | glamping bucovina (320), cabane a frame bucovina (170) | glamping-bucovina | poate include și A-frame-urile din Bucovina |
| 47 | ☐ | inedite (nou, zonă) | Cabane cu ciubăr în Bucovina și Maramureș | cabane cu ciubar bucovina (110), cabane cu ciubar maramures (110), cazare cu ciubar bucovina (70) | cabane-cu-ciubar-bucovina-maramures | |

## Etapa 2: restul ghidurilor, rescriere completă cu cazare și experiențe

Rețeta obiective.md; la fiecare: carduri de tur/bilet unde există, 2–3 carduri de cazare sau link spre articolul de cazare al zonei, FAQ. În ordinea traficului din GSC (mai 2026).

| # | Stare | Fișier / slug |
|---|---|---|
| 19 | ☐ | ce-sa-faci-in-bucuresti |
| 20 | ☐ | locuri-vizitat-langa-bucuresti |
| 21 | ☐ | locuri-de-vizitat-in-timisoara |
| 22 | ☐ | locuri-vizitat-rasnov (doar verificare + cazare, a fost rescris în dec.) |
| 23 | ☐ | sovata-obiective-turistice |
| 24 | ☐ | obiective-turistice-praid |
| 25 | ☐ | Neamț: locuri-vizitat-in-piatra-neamt-atractii-obiective-turistice |
| 26 | ☐ | Neamț: locuri-vizitat-in-bicaz-atractii-obiective-turistice |
| 27 | ☐ | Neamț: locuri-vizitat-in-ceahlau-atractii-obiective-turistice |
| 28 | ☐ | Neamț: locuri-vizitat-in-agapia-atractii-obiective-turistice |
| 29 | ☐ | Neamț: locuri-vizitat-in-targu-neamt-atractii-obiective-turistice |
| 30 | ☐ | ce-sa-faci-in-bucuresti-cu-copiii |
| 31 | ☐ | bucuresti-in-weekend |
| 32 | ☐ | locuri-istorice-bucuresti |
| 33 | ☐ | locuri-de-vizitat-in-cesky-krumlov-atractii-obiective-turistice |
| 34 | ☐ | cheile-bicazului |
| 35 | ☐ | locuri-relaxare-langa-bucuresti |
| 36 | ☐ | duminica-in-bucuresti |
| 37 | ☐ | bucuresti-noaptea |
| 38 | ☐ | locuri-de-vizitat-in-grecia |
| 39 | ☐ | locuri-de-vizitat-croatia |
