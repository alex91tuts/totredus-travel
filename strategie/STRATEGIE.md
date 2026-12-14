# TopLocuri.ro · strategie de creștere (14 decembrie 2026)

Date: export GSC 12 luni (13.12.2026), comparație GSC mai vs. noiembrie 2026, volume Google Ads (sursa Keyword Planner) prin DataForSEO pentru 1.770 de cuvinte cheie, 20 de SERP-uri. Fișierele brute sunt în `strategie/date/` (`ro_vol*.json`, `en_vol.json`, `serp/`), scriptul e `strategie/date/kw.py`.

## 1. Unde suntem

- 12 luni: ~39.800 de clicuri, 1,6 mil. afișări, 98% din România, 7 clicuri pe EN.
- Vârf în mai 2026 (6.461 clicuri/lună, poziție medie 8,9). Două căderi: începutul lui iunie (poziție 9 → 13, afișări −50%) și octombrie–noiembrie (poziție → 16–19). Noiembrie: 688 clicuri. Decembrie merge spre ~400.
- Fără acțiune manuală, 364 de pagini indexate, deci nu e o problemă tehnică. Căderea combină sezonalitatea cu o scădere de clasament a ghidurilor (vezi verificarea de mai jos). Ipoteza inițială, că fișele de obiective au tras site-ul în jos, nu s-a confirmat.
- Ghidurile mari au pierdut 90–99%: lângă Timișoara 822 → 35, lângă București 773 → 9, Râșnov 603 → 97 (mai vs. noiembrie).
- Practic nu există trafic comercial: în 1.000 de interogări există o singură interogare de tip „cazare”, iar „zbor” și „tur” lipsesc.

### Verificare (14.12, la cererea lui Alex): sezonalitate, AI și fișele de obiective

Comparație pe aceleași interogări și pagini, mai vs. noiembrie 2026 (GSC), plus volumele lunare Google Ads pentru 533 de interogări ale site-ului (`date/gsc_vol.json`, `date/gsc_mai_nov_interogari.json`):

- **Sezonalitatea e reală.** Cererea Google din noiembrie e 0,61 din cea din mai (ponderat; mediana 0,52). Interogările „locuri de vizitat lângă București/Timișoara” scad la 0,16, „ce să faci în București” la 0,44. Ea explică însă doar o parte din căderea afișărilor, care au ajuns la 0,14 din mai.
- **Fișele de obiective NU au fost retrogradate.** Poziția medie e 8,0 în mai și 9,3 în noiembrie. În noiembrie, 275 de fișe sunt în primele 10 rezultate. Problema lor e alta: aproape nu primesc clicuri nici în sezon. Rata de clic e 0,1% pe locurile 1–3 și 0,7% pe locurile 6–10 în mai, respectiv ~1% în noiembrie. Căutarea după numele unui loc (Agapia, Bellu, Herăstrău, Sala Palatului) e rezolvată direct de Google: caseta cu informații, recenzii, hartă și, în majoritatea cazurilor, rezumatul AI.
- **Ghidurile au pierdut în clasament.** Poziția medie a urcat de la 10,2 la 27,4, iar clicurile au scăzut de la 4.168 la 369 (42 de ghiduri). Numai cu sezonalitatea ar fi rămas ~30–40% din clicuri, nu 9%.
- **AI: nu există dovadă că a crescut efectul între mai și noiembrie.** La interogările cu poziție stabilă, rata de clic a urcat de la 3,3% la 3,7%. Rezumatul AI apare însă pe 9 din 12 SERP-uri verificate, deci plafonul de clicuri e jos pe toate interogările informaționale, de la început. Search Console nu separă clicurile din AI Overview.
- Pozițiile luate punctual din DataForSEO nu sunt stabile între rulări (Râșnov: 1 la o rulare, după locul 27 la alta; GSC îl arată pe 2,5). Pentru poziții se folosește doar GSC.

**Concluzie corectată:** fișele nu trebuie șterse și nu sunt o cauză dovedită a căderii. Ele se clasează bine, dar sunt prin natura lor fără clicuri. Le lăsăm așa, fără investiție, și le adăugăm doar blocuri utile (bilete, tururi, cazare în zonă) unde există intenție. Pierderea reală e pe ghiduri, unde se combină sezonalitatea cu o scădere de clasament. Ghidurile rescrise pe 13–14.12 se evaluează în aprilie–mai 2027, comparat cu mai 2026. Direcția comercială (secțiunile 2–5) rămâne valabilă, pentru că exact acolo AI-ul și casetele Google iau cele mai puține clicuri.

## 2. Ce arată cererea

### Română, destinații externe (lunar, România)

| Tipar | Volum total |
| --- | ---: |
| cazare {destinație} (104 destinații) | 103.660 |
| vremea în {destinație} (30) | 95.040 |
| bilete avion {destinație} | 33.070 |
| vacanță / city break / zboruri {destinație} (30) | ~43.000 |
| obiective turistice {destinație} | 12.780 |
| excursie {destinație} | 7.580 |
| locuri de vizitat / ce să vizitezi în {destinație} | 6.780 |
| {destinație} plaje | 5.680 |

Top destinații după cerere totală: Roma, Istanbul, Budapesta, Barcelona, Milano, Thassos, Viena, Paris, Grecia, Malta, Praga, Dubai, Halkidiki, Bulgaria, Valencia, Londra, Veneția, Tenerife, Madrid, Napoli. Generice: „bilete de avion” 27.100, „city break” 18.100, „Disneyland Paris” 18.100, „rent a car” 8.100, „esim” 5.400, „asigurare de călătorie” 3.600, „last minute Grecia” 2.900, „bilete Colosseum” 880, „bilete Sagrada Familia” 590.

### Engleză, România pentru străini (lunar, mondial, engleză)

- Obiective celebre: Bran Castle / Dracula Castle 135.000, Peleș 110.000, Salina Turda 110.000, Transfăgărășan 90.500, Transalpina 60.500, Palace of the Parliament 60.500, Corvin Castle 27.100. Volumele includ și românii care caută numele în engleză.
- Comerciale: Bran Castle tickets 8.100, Bran Castle tour 2.400, Peleș tickets 3.600, car rental Bucharest 12.100 (+ Romania car rental 3.600), flights to Bucharest 22.200, Bucharest airport transfer 320 (CPC 4,6 $).
- Orașe: things to do in Bucharest 12.100 + Bucharest attractions 12.100, Bucharest hotels 14.800, Brașov ~5.000 informațional, Cluj ~3.200, Sibiu ~1.600, Sighișoara ~700.
- Planificare: Romania itinerary, is Romania safe 5.400, best time to visit, Bucharest to Brașov train 4.400, târgurile de Crăciun (Bucharest 5.400, Sibiu 720, Brașov 590 — sezonier, acum).

## 3. Ce merge și cum (ce am văzut în SERP-uri)

1. **Interogările informaționale în română pentru destinații externe au o concurență slabă.** „obiective turistice Roma”, „ce să vizitezi în Budapesta”, „locuri de vizitat în Grecia”, „unde să stai în Roma” sunt câștigate de Pinterest, site-uri străine, YouTube, forumuri (amfostacolo.ro) și bloguri vechi (prietenulvacantelor, infotour, hi2.ro). E loc pentru un site român bun. Volumele pe pagină sunt mici (de la câteva sute la ~1.000), deci câștigul vine din clustere pe multe destinații, nu din pagini mari.
2. **Interogările comerciale scurte în română sunt închise.** „cazare Thassos”, „city break Istanbul” și „vacanță Grecia” sunt dominate de agenții (pachete), Booking și pachetul de hoteluri Google. „bilete Colosseum” e dominată de vânzătorii de bilete. Nu le țintim direct. Le prindem în coada lungă din pagini de tip „unde să stai în X: zone și hoteluri”.
3. **„vremea în X” e zero-click.** AccuWeather, meteoblue și caseta Google ocupă primele locuri. Singura breșă e intenția de planificare, de exemplu ghidul lunar GetYourGuide pe locul 7. Merită doar o secțiune „când să mergi”, nu pagini separate.
4. **În engleză câștigă blogurile de afiliere cu experiență proprie.** Exemple: yourlastborders, nomadsunveiled, juliasomething („tips from a local”), bestdistricts, easytravel4u. Pe „things to do / day trips / where to stay” acestea stau lângă Viator, GetYourGuide și Tripadvisor. Avantajul nostru real e expertiza locală. Biletele (Bran) și închirierile auto sunt dominate de site-urile oficiale și de OTA-uri.
5. **AI Overview apare aproape peste tot.** Pe interogările informaționale pure rata de clic scade, iar paginile care aduc bani sunt cele cu decizie: unde dorm, ce tur iau, cum ajung.
6. **Tiparul paginilor care fac bani în turism:**
   - „Where to stay / Unde să stai în X”: zone pe profiluri (prima vizită, buget, familie, noapte), 2–3 hoteluri pe zonă, linkuri Booking. E pagina cu cea mai bună conversie.
   - „Day trips from X / Excursii de o zi din X” și „Best tours”: carduri GetYourGuide/Viator.
   - „Things to do / Obiective turistice X”: pillar-ul care trimite spre primele două, cu bilete și tururi pe obiectivele mari.
   - „Cum ajungi / transfer aeroport / închiriere mașină”: Kiwitaxi, Welcome Pickups, DiscoverCars (comision 24–56% din câștigul lor), eSIM (Airalo 12%, Yesim 18%).

## 4. Monetizare (Travelpayouts, deja verificat)

| Nevoie | Program | Comision |
| --- | --- | --- |
| Cazare | Booking.com | 3–5%, cookie pe sesiune |
| | Agoda, Expedia, Trip.com, Hotels.com | 1–6% |
| Tururi și bilete | GetYourGuide | 8%, 31 de zile |
| | Viator | 8%, 30 de zile |
| | Tiqets, Klook | 2–8% |
| Zboruri | Aviasales, Kiwi.com | 1–3% |
| | Trip.com | — |
| Mașini | DiscoverCars | 24–56% din câștigul lor, 365 de zile |
| | Localrent, QEEQ | — |
| Transferuri | Kiwitaxi | 9–11% |
| | Welcome Pickups | 8–9% |
| | intui.travel | 10% |
| eSIM | Airalo | 12% |
| | Yesim | 18% |
| | Saily | 15% |
| Asigurare | VisitorsCoverage | sumă fixă |
| Trenuri | Omio | 6% |

Marker per articol, ca pe celelalte site-uri: `tl-<slug>` ca SubID Travelpayouts. Linkurile directe actuale spre Booking/Momondo nu aduc bani: trebuie înlocuite.

## 5. Plan

### Faza 0 · curățenie (săptămâna 1)
- Fișele de obiective rămân cum sunt (vezi verificarea din 14.12). Primesc doar blocuri comerciale acolo unde există bilete, tururi sau cazare relevante.
- Toate linkurile Booking/Momondo trec pe linkuri Travelpayouts cu SubID.
- Ghidurile care încă aduc trafic (Râșnov, Bicaz, Târgu Neamț, lângă Timișoara/București) primesc blocuri comerciale: cazare pe zone, tururi, transfer.
- Pagina de autor reală și pagina „Cum lucrăm” (surse, verificarea programului și a prețurilor, poze proprii sau cu licență).

### Faza 1 · RO, destinații externe (din săptămâna 2)
Un cluster pe destinație, în ordinea cererii: Roma, Istanbul, Budapesta, Barcelona, Milano, Viena, Paris, Praga, Malta, Thassos, Dubai, Halkidiki, Londra, Veneția, Tenerife…
- Pillar: „Obiective turistice în X” (= locuri de vizitat / ce să vizitezi). Top real, hartă, timp necesar, bilete (GetYourGuide), când să mergi.
- „Unde să stai în X: cele mai bune zone și hoteluri” (Booking), care prinde și coada lungă „cazare X”.
- „Excursii de o zi din X” / „Bilete X” acolo unde există cerere (Colosseum, Sagrada Familia, Disneyland, Cappadocia).
- „Cum ajungi din aeroport în X” (transfer, Kiwitaxi) și o secțiune de zboruri (Aviasales) în pillar.
- Pentru insule și stațiuni (Thassos, Halkidiki, Lefkada, Corfu, Zakynthos, Kefalonia): „Plaje X” + „Unde să stai în X” + „Ce să vizitezi”.

### Faza 2 · EN, România pentru străini (în paralel, ritm mai mic)
Bucharest (things to do, where to stay, day trips, airport transfer, car rental), Bran Castle (tickets, tours, from Bucharest), Peleș, Transfăgărășan, Salina Turda, Brașov, Sibiu, Sighișoara, Cluj, itinerar de 7 și de 10 zile, „is Romania safe”, târgurile de Crăciun (sezonier). Unghiul: un ghid scris de localnici, cu poze proprii.

### Ritm și calitate
- La început 2–3 articole pe zi, nu 10 sau mai multe. Domeniul e deja retrogradat, iar volumul de pagini generate e probabil cauza.
- Fiecare pagină are surse oficiale cu data verificării, poze cu licență sau proprii, hartă, informații practice și un autor real. Fără experiențe inventate.
- Arhitectura pillar → spoke ca pe totredus: titlul general doar pe pillar, URL-urile nu se schimbă.
- Măsurare: clicuri pe linkurile afiliate pe SubID, plus GSC la 28 de zile pe cluster.
