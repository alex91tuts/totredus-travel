# TopLocuri.ro · strategie de creștere (14 decembrie 2026)

Date: export GSC 12 luni (13.12.2026), comparație GSC mai vs. noiembrie 2026, volume Google Ads (sursa Keyword Planner) prin DataForSEO pentru 1.770 de cuvinte cheie, 20 de SERP-uri. Fișierele brute sunt în `strategie/date/` (`ro_vol*.json`, `en_vol.json`, `serp/`), scriptul e `strategie/date/kw.py`.

## 1. Unde suntem

- 12 luni: ~39.800 de clicuri, 1,6 mil. afișări, 98% din România, 7 clicuri pe EN.
- Vârf în mai 2026 (6.461 clicuri/lună, poziție medie 8,9). Două căderi: începutul lui iunie (poziție 9 → 13, afișări −50%) și octombrie–noiembrie (poziție → 16–19). Noiembrie: 688 clicuri. Decembrie merge spre ~400.
- Fără acțiune manuală, 364 de pagini indexate. E o retrogradare algoritmică (core update), nu o problemă tehnică. Tiparul e tipic pentru site-urile cu multe pagini generate în serie: ~300 de fișe de obiective cu titluri „Ghid complet pentru…” și ghiduri vechi de tip listă.
- Ghidurile mari au pierdut 90–99%: lângă Timișoara 822 → 35, lângă București 773 → 9, Râșnov 603 → 97 (mai vs. noiembrie).
- Practic nu există trafic comercial: în 1.000 de interogări există o singură interogare de tip „cazare”, iar „zbor” și „tur” lipsesc.

Concluzie: nu putem doar adăuga pagini noi peste un domeniu retrogradat. Mai întâi curățăm, apoi construim puține pagini foarte bune, cu intenție comercială.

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
- Inventarul celor ~307 fișe de obiective. Păstrăm și îmbunătățim fișele care au avut clicuri sau afișări relevante. Pe celelalte le unim în ghidul orașului (301) sau le scoatem din index. Decizia e a ta: vezi întrebarea din chat.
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
