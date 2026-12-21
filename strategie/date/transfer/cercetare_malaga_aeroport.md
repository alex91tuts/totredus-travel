# Cercetare: Cum ajungi de la aeroportul din Málaga (AGP) în centru, pe Costa del Sol, la gară

Fișier de cercetare, nu articol. Toate verificările au fost făcute pe 22.12.2026.
Regulă: fiecare cifră are sursa oficială + „verificat 22.12.2026”. Ce nu apare pe sursa oficială e marcat **NEGĂSIT pe sursa oficială**. Ce spun alte surse e trecut separat, cu **[ALT]**. Unde sursele oficiale se contrazic, sunt notate ambele.

Surse oficiale principale folosite:
- **Aena, aeroportul Málaga-Costa del Sol**: tren https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html (ES: https://www.aena.es/es/malaga-costa-del-sol/como-llegar/tren.html), autobuz https://www.aena.es/en/malaga-costa-del-sol/getting-there/bus.html, taxi https://www.aena.es/en/malaga-costa-del-sol/getting-there/taxi.html, VTC https://www.aena.es/en/malaga-costa-del-sol/getting-there/vtc.html, mașină https://www.aena.es/en/malaga-costa-del-sol/getting-there/car.html, închirieri https://www.aena.es/en/malaga-costa-del-sol/airport-services/car-hire.html, informații/turism https://www.aena.es/es/malaga-costa-del-sol/servicios-del-aeropuerto/categorias/informacion-y-puntos-de-encuentro.html, prezentare https://www.aena.es/en/malaga-costa-del-sol/get-to-know-us/presentation.html, destinații https://www.aena.es/en/malaga-costa-del-sol/airlines-and-destinations/airport-destinations.html
- **Renfe Cercanías Málaga**: tarife https://www.renfe.com/es/es/cercanias/cercanias-malaga/tarifas/billetes ; copii https://www.renfe.com/es/es/cercanias/cercanias-malaga/tarifas/descuentos/ninos-y-jovenes ; abonamente https://www.renfe.com/es/es/cercanias/cercanias-malaga/tarifas/abonos ; harta cu zone (PDF „mapa_malaga_abril_2025”) https://www.renfe.com/content/dam/renfe-viajeros/cercanias/mapas/pdf/mapa_malaga_abril_2025.pdf
- **Renfe, orarul oficial în format GTFS** (fișierul de date deschise Renfe Cercanías, generat 21.12.2026): https://ssl.renfe.com/ftransit/Fichero_CER_FOMENTO/fomento_transit.zip — descărcat și interogat pe 22.12.2026 pentru zilele 22, 24, 25, 26, 27, 31.12.2026, 01.01.2027, 11, 16, 17.01.2027. Pagina de orare renfe.com e o aplicație JavaScript și nu a putut fi citită automat; GTFS-ul e aceeași bază oficială.
- **EMT Málaga, linia A**: **emtmalaga.es refuză conexiunea** (verificat 22.12.2026, și din browser). Am folosit în schimb **datele deschise ale Primăriei Málaga** (datosabiertos.malaga.eu), publicate de EMT: lista de opriri pe linii (actualizată 21.12.2026) https://datosabiertos.malaga.eu/recursos/transporte/EMT/EMTLineasYParadas/lineasyparadas.csv și orarul GTFS EMT (routes/trips/stop_times/calendar_dates) https://datosabiertos.malaga.eu/recursos/transporte/EMT/lineasYHorarios/ — conține servicii datate până la 31.01.2027, inclusiv zilele de sărbătoare. Linia A = route_id 75, „Paseo del Parque - Aeropuerto (Exprés)”.
- **Ayuntamiento de Málaga, tarife taxi**: https://movilidad.malaga.eu/opencms/export/sites/movilidad/.content/galerias/taxi/3-Tarifas-urbanas-e-interurbanas-actualizado-a-marzo-2026.pdf (PDF descărcat, text extras)
- **Consorcio de Transporte Metropolitano del Área de Málaga (CTMAM)**: orare https://siu.ctmam.ctan.es/es/horarios_lineas_tabla.php?from=1&linea=89 (M-135) și ...&linea=256 (M-169); API-ul oficial CTAN pentru zone și tarife: https://api.ctan.es/v1/Consorcios/4/tarifas_interurbanas , https://api.ctan.es/v1/Consorcios/4/paradas ; BOJA 133/13.07.2026 (tarife consorțiu): https://www.juntadeandalucia.es/boja/2026/133/55
- **Avanza (autobuze lungă distanță, Costa del Sol)**: orar „Largo Recorrido” din 1.12.2026: https://malaga.avanzagrupo.com/archivos/files/Horarios%20LR/Horarios%20Largo%20Recorrido_01122026%20Ed01.pdf ; orar special Crăciun 2026: https://malaga.avanzagrupo.com/archivos/files/Horarios%20especiales/Hoarios%20Especiales%20Navidad%202026.pdf
- **ALSA**: https://www.alsa.es/es/aeropuertos/malaga-costa-del-sol (citit în browser)
- **Ayuntamiento de Málaga, ZBE**: comunicat 27.11.2025 https://www.malaga.eu/visorcontenido/ANUDocumentDisplayer/178598/COMUNICADO.pdf
- **Turismul oficial al orașului (visita.malaga.eu, fost malagaturismo.com)**: **dă 403 (CloudFront) și la curl, și în browser** — nu a putut fi citit direct. Ce apare mai jos din el vine doar din rezumate de căutare și e marcat ca atare.

---

## 1. Aeroportul

- **Nume**: Aena folosește „Aeropuerto de Málaga-Costa del Sol” / „Málaga-Costa del Sol Airport”. Cod IATA **AGP** (pagina ALSA și Aena, verificat 22.12.2026). Un nume oficial mai lung (de ex. „Pablo Ruiz Picasso”): Aena nu îl folosește pe paginile citite. ALSA scrie „Aeropuerto de Málaga-Costa del Sol (Pablo Picasso)”. **[ALT]**, nu e nevoie în articol.
- **Distanța**: **8 km** de centru. Aena: „Málaga-Costa del Sol airport is located 8 kilometres from the city centre.” Sursa: pagina de prezentare Aena, verificat 22.12.2026. ALSA: „a unos 8 km del centro”.
- **Trafic 2025**: Aena scrie „26,760.639 passengers in 2025” (≈26,76 milioane). Detaliu, nu e nevoie.
- **Terminale**:
  - Paginile Aena citite pomenesc doar **T2** și **T3**: închirierile auto sunt la „Basement. Terminal 2” (pagina car hire), VTC-urile Uber la „Priority park T3. Floor 0” (pagina VTC), obiectele pierdute „en la zona de salidas de la Terminal T3”. **T1 nu apare** pe nicio pagină citită. Care terminal e folosit pentru ce sosiri (Schengen / non-Schengen) azi: **NEGĂSIT pe sursa oficială**.
  - **Sosirile**: Aena (pagina informații): oficiile de turism și un punct de informații Aena sunt la „**Planta 0. Vestíbulo de llegadas**”; încă un punct Aena la „Planta 0. Sala de recogida de equipajes”. Verificat 22.12.2026.
  - ALSA: autobuzele interurbane opresc la „Intercambiador de Transportes”, „en el exterior de la planta de llegadas (Nivel 0), justo al salir, se camina recto por el patio hasta la carretera”. ALSA mai scrie că linia A are oprirea „en la planta 0 de la T3”. Verificat 22.12.2026.
  - **[ALT]** malagacar.com: sala principală de sosiri și banda de bagaje sunt la Planta 0 a T3, și pentru zborurile din T2. Rezumatul căutării Google spune că T2 și T3 formează o singură zonă (nu e nevoie de navetă între ele).
- **Stația de tren (Cercanías „Aeropuerto”)**: Aena (pagina tren) o listează doar ca „Access to RENFE local trains” / „Acceso estación de Cercanías RENFE”, fără terminal sau etaj. Nota de presă Aena din 2010 (la deschidere): stația e „a escasos **30 metros de la Terminal 3**” (https://www.aena.es/doc/detalleprensa/agp-puesta-en-servicio-estacion-cercanias-100910.pdf, citată din rezultatul căutării; PDF-ul nu a fost deschis). Calcul propriu din coordonatele oficiale (GTFS Renfe vs. GTFS EMT): stația Renfe „Málaga-Aeropuerto” e la ~80 m de oprirea EMT „Aeropuerto - Llegadas”.
- **Stația de autobuz**: Aena: aproape toate liniile opresc la „**Floor 0, Arrivals**”; excepție **M-135**, cu oprire „at the Cargo Terminal” (pagina autobuz Aena). EMT (date deschise): oprirea liniei A se numește „Aeropuerto - Llegadas”, adresa „AV COMANDANTE MORATO 75”.
- **Taxi**: Aena: stația „Arrivals”, fără alte detalii. Companiile listate: Taxi Unión (taxi-union.es) și Unitaxi (unitaxi.es). Verificat 22.12.2026.
- **Închirieri**: vezi secțiunea 7.
- **Oficii de turism în aeroport** (Aena, pagina informații, verificat 22.12.2026):
  - Oficina de información turística del **Ayuntamiento de Málaga**: „Planta 0. Vestíbulo de llegadas”, e-mail info@malagaturismo.com.
  - Oficina de información turística de la **Junta de Andalucía**: „Planta 0. Vestíbulo de llegadas”, tel. (+34) 951 294 003 / 951 294 004, otaemalaga@andalucia.org.
  - **Programul: NEGĂSIT pe sursa oficială** (Aena nu îl dă; visita.malaga.eu și andalucia.org nu s-au putut citi: 403 / 404).
- **Aeroportul e deschis 24 h**: Aena, pagina de contact (din rezultatul căutării), verificat 22.12.2026. Telefon informații Aena: +34 913 211 000.

---

## 2. Trenul Cercanías C1 (Málaga Centro-Alameda – Fuengirola)

### Stații și zone
Sursa ordinii stațiilor: GTFS Renfe (21.12.2026), verificat 22.12.2026. Zonele: harta oficială Renfe (PDF aprilie 2025), citite vizual de pe hartă (benzi colorate, fără text pe stație) — **interpretare a hărții**, de reconfirmat.

| Stație | Zonă (hartă Renfe) | Din aeroport (GTFS) | Observații |
|---|---|---|---|
| **Málaga-Centro Alameda** (capăt) | 0 | **12 min** | lângă Alameda Principal |
| **Málaga María Zambrano** („Málaga M.Z. Cercanías”) | 0 | **8 min** | gara AVE + metrou (pictograme pe hartă) |
| **Victoria Kent** | 0 | **5 min** | |
| Guadalhorce | 1 | | |
| **Aeropuerto** | **1** | — | pictograma avion |
| Plaza Mayor | 2 | | centru comercial |
| Los Álamos, La Colina | 2 | | |
| **Torremolinos** | 2 | **9–11 min** | |
| Montemar Alto, El Pinillo | 2 | | |
| **Benalmádena-Arroyo de la Miel** | 3 | **17–19 min** | |
| Torremuelle, Carvajal, Torreblanca | 3 | | |
| Los Boliches | 4 | | |
| **Fuengirola** (capăt) | **4** | **34 min** | |

- Aena (pagina tren) dă aceleași durate: „Fuengirola: 34 minutes; Benalmádena: 18 minutes; Málaga María Zambrano (connection with Renfe's AVE high-speed trains): 8 minutes; Málaga centre: 12 minutes”. Verificat 22.12.2026.
- **[ALT]** rezumat căutare visita.malaga.eu: „15 minutes” până în centru/María Zambrano, primul tren din Málaga „5:45”, ultimul din aeroport „11:45 p.m.”, stația „at Terminal 2”. **Nu corespunde** orarului oficial Renfe (vezi mai jos). Pagina nu s-a putut citi direct.

### Prețuri (bilet simplu, dus-întors)
Sursa: https://www.renfe.com/es/es/cercanias/cercanias-malaga/tarifas/billetes, verificat 22.12.2026.
- **Bilet simplu**: 1/2 zone **1,80 €**; 3 zone **2,05 €**; 4 zone **2,70 €**; 5 zone **3,60 €**.
- **Dus-întors** (aceeași zi): 1/2 zone **3,60 €**; 3 zone 4,10 €; 4 zone 5,40 €; 5 zone 7,20 €.
- Biletul simplu: maximum 2 ore de la cumpărare ca să începi călătoria.
- **Aplicat pe traseele din articol** (calcul din tarif + zonele de pe hartă, nu tabel oficial stație–stație):
  - Aeroport (zona 1) → Centro-Alameda / María Zambrano / Victoria Kent (zona 0): 2 zone → **1,80 €**.
  - Aeroport → Torremolinos (zona 2): 2 zone → **1,80 €**.
  - Aeroport → Benalmádena (zona 3): 3 zone → **2,05 €**.
  - Aeroport → Fuengirola (zona 4): 4 zone → **2,70 €**.
  - **[ALT]** wise.com (2022) dă exact aceleași prețuri: centru 1,80, Torremolinos 1,80, Benalmádena 2,05, Fuengirola 2,70 — confirmă citirea hărții.
- Un tabel oficial cu prețul exact „Aeropuerto → Centro-Alameda”: **NEGĂSIT pe sursa oficială** (calculatorul de preț renfe.com e JavaScript).

### Suport / card / plata cu cardul bancar
- **Plata contactless direct la turnichet**: DA. Renfe: „Paga en los tornos directamente con tu tarjeta bancaria o con tu móvil con Cronos”; „podrás pagar tu billete sencillo con tu tarjeta de crédito o débito, siempre que sean sin contacto (contactless) o el sistema de pago de tu móvil”. Se taxează tariful după numărul de zone. **„Es IMPRESCINDIBLE validar en la estación de entrada y DE SALIDA... la no validación implicará el cargo del IMPORTE MÁXIMO de todas las zonas del núcleo.”** Sursa: pagina tarife Renfe Málaga, verificat 22.12.2026.
- **Reducere de la a 5-a călătorie**: „A partir del quinto viaje, se aplica un 40% de descuento sobre el precio del billete sencillo”, cu același card, calculat pe lună calendaristică, contorizat în toate nucleele Cercanías. Sursa: idem.
- Bilete simple și dus-întors se cumpără și la casele de bilete și la automatele Cercanías. Sursa: idem.
- **Cardul +Renfe & Tú**: reutilizabil, reîncărcabil, fără expirare, „tiempo de emisión de la tarjeta hasta 2 semanas”. Prețul cardului: **NEGĂSIT pe sursa oficială**.
- **„Card reîncărcabil 0,50 €”**: **NEGĂSIT pe sursa oficială**. Apare doar la **[ALT]** malagacar.com („1,80 € + 0,50 € de tarjeta recargable”). Nu da în articol.
- Plata cu cardul bancar **la automate**: pagina Renfe nu o spune explicit (spune doar plata la turnichet). **NEGĂSIT explicit.**

### Abonamente 2026 / gratuități
- Renfe Málaga: abonamentele bonificate „a partir del 1 de enero de 2026”, „unipersonales, personalizados e intransferibles”, „deben ser cargados en una Tarjeta +Renfe&Tú Personalizada”. Prețuri și condiții de rezidență: **NEGĂSIT** pe pagina citită. Concluzie practică: cer card personalizat (emitere până la 2 săptămâni), deci **nu sunt pentru turiștii de câteva zile**. Sursa: https://www.renfe.com/es/es/cercanias/cercanias-malaga/tarifas/abonos, verificat 22.12.2026.
- **Cardul Consorțiului (CTMAM)** se poate folosi și pe Cercanías: BOJA 133 din 13.07.2026 publică tarife Renfe Cercanías pe „saltos” (vigență din 15.07.2026): 0 saltos 1,04 €; 1 salto 1,18 €; 2 saltos 1,58 €; ... transbordo 0,65 €. Aeroportul și Málaga sunt în **zona A** a consorțiului (API CTAN, opririle „Aeropuerto (Estación Ferrocarril)”, „Aeropuerto De Málaga”: idZona „A”). Tabelul din BOJA e extras parțial (pagina avertizează că lipsesc tabele); nu e clar dacă 1,04 € e prețul cu cardul consorțiului. **Nu da în articol** fără verificare.

### Copii și bagaje
- **Copii sub 6 ani gratuit**, maximum doi copii per bilet de adult: „los niños menores de 6 años viajan gratis... hasta un máximo de dos niños por billete de adulto”. Sursa: https://www.renfe.com/es/es/cercanias/cercanias-malaga/tarifas/descuentos/ninos-y-jovenes, verificat 22.12.2026.
  - **[ALT]** raport CNMC (rezultat căutare): din iulie 2025 gratuitatea generalizată în abonamentele Cercanías s-ar fi limitat la copiii până la 4 ani. Se referă la abonamente, nu la biletul simplu. Pagina Renfe Málaga spune 6 ani.
- Tineri 14–25 ani: Tarjeta Más Renfe Joven 50 (50 €/an, −25%). Irelevant pentru turiști.
- **Bagaje**: reguli de dimensiuni/număr de valize pe Cercanías Málaga: **NEGĂSIT pe sursa oficială** (pagina „viajar-con” nu a fost citită).

### Frecvență și orar (GTFS Renfe, verificat 22.12.2026)
**Aeroport → Málaga (Victoria Kent, María Zambrano, Centro-Alameda):**
- Zi lucrătoare (22.12.2026; identic 11.01.2027): plecări la **06:44, 07:19, 07:54**, apoi **la fiecare 20 min** (:14, :34, :54) de la 07:54 până la **22:54**, apoi **23:24, 23:54, 00:24**. Plus un tren de noapte la **00:54** (sosește la Alameda la 01:06).
  - Deci: **primul tren spre centru 06:44**; **ultimul 00:24** (+00:54, durată 12/17 min).
- Sâmbătă și duminică (26–27.12.2026; 16–17.01.2027): 06:44, 07:19, 07:54, 08:34, 09:14, apoi la 20 min de la 09:14 până la 22:54, apoi 23:24, 23:54, 00:24 (+00:54).
- Notă: trenul de 00:54 apare în calendarul zilei respective (noaptea dinainte). Nu circulă în dimineața de 25.12, 31.12 și 1.01 (vezi sărbători).

**Aeroport → Torremolinos / Benalmádena / Fuengirola:**
- Zi lucrătoare: **primul 05:32**, apoi 06:07, 06:42, 07:02, apoi la 20 min (:02, :22, :42) până la 21:42, apoi 22:12, 22:42, 23:12, **ultimul 23:42** (Fuengirola 00:16).
- Weekend: primul 05:32, 06:07, 06:42, 07:22, 08:02, 08:42, apoi la 20 min de la 08:42, ultimul 23:42.

**Centro-Alameda → Aeroport:**
- Zi lucrătoare: **primul 05:20** (aeroport 05:31), 05:55, 06:30, 06:50, apoi la 20 min (:10, :30, :50) până la 21:30, apoi 22:00, 22:30, 23:00, **ultimul 23:30** (aeroport 23:41). Durată **11 min**.
- Weekend: 05:20, 05:55, 06:30, 07:10, 07:50, 08:30, apoi la 20 min, ultimul 23:30.
- **María Zambrano → Aeroport**: primul 05:23, ultimul 23:33, **8 min**.
- **Fuengirola → Aeroport**: 33 min; ultimul 23:50 (aeroport 00:23); există și unul la 00:20 (aeroport 00:53). Torremolinos → Aeroport: 10 min.

**Sărbători (GTFS Renfe):**
| Zi | Aeroport → Málaga | Aeroport → Fuengirola | Alameda → Aeroport |
|---|---|---|---|
| **24.12.2026** | 00:54, apoi 06:44 – **ultimul 22:14** | 05:32 – **ultimul 21:02** | 05:20 – **ultimul 20:50** |
| **25.12.2026** | **primul 09:14** – ultimul 00:24 | **primul 08:02** – ultimul 23:42 | **primul 07:50** – ultimul 23:30 |
| **31.12.2026** | 06:44 – **ultimul 22:14** | 05:32 – **ultimul 21:02** | 05:20 – **ultimul 20:50** |
| **01.01.2027** | **primul 09:14** – ultimul 00:24 | **primul 08:02** – ultimul 23:42 | **primul 07:50** – ultimul 23:30 |
- Orarul special nu e publicat ca anunț pe renfe.com (pagina nu s-a putut citi); vine din GTFS. Formulare pentru articol: „pe 24 și 31 decembrie ultimul tren spre centru pleacă pe la 22:15; pe 25 decembrie și 1 ianuarie primul pleacă abia pe la 9:15”.

---

## 3. Autobuzul EMT linia A „Exprés al Aeropuerto” (Paseo del Parque – Aeropuerto)

### Preț și plată
- **Aena**: „Single ticket **€4**, luggage free. Pay by Visa/Mastercard or cash on board.” (pagina autobuz Aena, verificat 22.12.2026; formularea redată de cititor: bilet 4 €, bagaje gratuite, plata cu Visa/Mastercard sau numerar la bord).
- Site-ul EMT (prețul oficial al operatorului): **NEGĂSIT** (emtmalaga.es inaccesibil pe 22.12.2026).
- **[ALT]** ALSA: „Precio aproximado: 4 €”; redtransporte.com: „billete ordinario Aeropuerto: 4,00 €”; wise.com și wego.com: 4 €.
- Dacă linia A acceptă cardurile EMT obișnuite (tarjeta transbordo etc.) sau cardul consorțiului: **NEGĂSIT pe sursa oficială**.
- Gratuitatea cardului EMT pentru copii până la 14 ani (comunicat Primărie 11.01.2026) se referă la cardurile EMT (rezidenți); nu e confirmat că se aplică pe linia A. Nu da în articol.

### Traseu și opriri (date deschise EMT, actualizate 21.12.2026)
**Spre aeroport** (sentido 1): Parque - Torrijos (Pl. General Torrijos 6) → Parque - Pl. Marina (Paseo del Parque 1) → **Alameda Principal - Norte** → Av. Andalucía - Guadalmedina → **Estación de Autobuses (Andén 39)** → **Héroe de Sostoa - Estación** → Héroe de Sostoa - Obras Públicas → Héroe de Sostoa - Girón → Velázquez (La Luz/La Paz, Puerta Blanca, Azucarera, Villa Rosa) → **Aeropuerto - Llegadas**.
**Din aeroport** (sentido 2): **Aeropuerto - Llegadas** → Aeropuerto - AENA → Aeroclub → Velázquez (Villa Rosa, Azucarera, Puerta Blanca, La Luz/La Paz) → Paloma - Girón → La Hoz - Mercado de Huelin → Ayala - Los Arcos → **Estación Autobuses (Andén 39)** → Av. Andalucía - Guadalmedina → **Alameda Principal - Sur** → **Parque - Pl. Marina** → **Parque - Torrijos** (capăt).
- Sursa: https://datosabiertos.malaga.eu/recursos/transporte/EMT/EMTLineasYParadas/lineasyparadas.csv, verificat 22.12.2026.
- **Muelle Heredia NU e pe traseu.** María Zambrano nu e o oprire numită ca atare; oprirea „Héroe de Sostoa - Estación” (doar în sensul spre aeroport) e la ~130 m de stația Renfe María Zambrano (calcul propriu din coordonatele oficiale EMT și Renfe). Spre centru, autobuzul trece pe la autogară (Andén 39), lângă gară.

### Orar (GTFS EMT, verificat 22.12.2026)
| Tip zi (cod serviciu) | Din aeroport (Aeropuerto - Llegadas) | Din centru (Parque - Torrijos) |
|---|---|---|
| Zile lucrătoare decembrie–ianuarie (G2611L_H51, ex. 22–23.12, 28–30.12, 7–8.01; G2701L_A10 de la 11.01.2027) | **primul 07:00**, ultimul **00:00**, plus **01:15** | **primul 06:25**, ultimul **23:20**, plus **00:35** |
| Sâmbete (19.12, 26.12, 2.01) și duminici (20.12, 27.12, 3.01) | primul 07:00, ultimul 23:50, plus **01:10** | primul 06:25, ultimul 23:00, plus **00:26** |
| **24 și 31.12** (G2611L_H67) | 07:00 – **ultimul 21:00** | 06:25 – **ultimul 21:00** |
| **25.12 și 1.01** (G2606F_D2) | 07:00 – 23:50, plus 01:10 | **primul 07:10** – 23:00, plus 00:26 |
| 6.01.2027 (G2610F_D5) | ca duminica | ca duminica |

- **Frecvență** (calculată din orar): ziua, la **~20–25 min** (zi lucrătoare: 07:00, 07:25, 07:45, 08:10, 08:30, 08:55...). Seara: 22:15, 22:40, 23:10, 23:35, 00:00, apoi pauză până la 01:15.
- **Nu circulă non-stop.** Între ~01:15 și 07:00 nu există autobuz A din aeroport.
- **Durată** (din orar): aeroport → Parque - Torrijos **~26–30 min** (07:00 → 07:26/07:30; 22:40 → 23:10); aeroport → Estación Autobuses ~21 min (22:40 → 23:01); Parque - Torrijos → aeroport ~25–30 min (06:25 → 06:50/06:54; 21:50 → 22:19).
- **[ALT]** ALSA: „en 15-20 minutos”; wego.com (13.07.2026): primul din aeroport 07:00, ultimul „23:10 Monday, 23:59 Tuesday to Saturday, 23:50 Sunday” — **nu corespunde** GTFS-ului EMT actual (01:15 / 01:10). aeropuertosdelmundo.net: „6:20 – 0:45” din aeroport. Rezumatul căutării visita.malaga.eu: „about every 15 minutes”, „15 minutes” — mai optimist decât orarul.
- **Stația în aeroport**: Aena: „Floor 0, Arrivals”; ALSA: „planta 0 de la T3”; EMT: „Aeropuerto - Llegadas”, Av. Comandante Morato 75.

---

## 4. Taxi

### Tarifele oficiale 2026 (orașul Málaga)
Sursa: PDF Ayuntamiento de Málaga „Tarifas urbanas e interurbanas (actualizado a 11 de marzo 2026)”: https://movilidad.malaga.eu/opencms/export/sites/movilidad/.content/galerias/taxi/3-Tarifas-urbanas-e-interurbanas-actualizado-a-marzo-2026.pdf, verificat 22.12.2026. Pagina 2: „TARIFAS URBANAS 2026 (actualizado el 11/03/2026)”, „RESOLUCIÓN de 09/02/2026, de la Dirección General de Tributos... por la que se autoriza las tarifas de autotaxis del municipio de Málaga”, IVA inclus.
- **Contradicție în același PDF**: coperta spune „Incluye las tarifas urbanas de 6/3/2025 y las interurbanas de 11/02/2026”, iar pagina 2 spune „Resolución de 09/02/2026” (cu o „propuesta de resolución... con fecha 6 de marzo de 2025”). Iar tarifele interurbane tipărite sunt cele „2025” (BOJA 26.02.2025). Sumele urbane de mai jos sunt cele tipărite în PDF.

| | Tarifa 1 | **Tarifa 4** (din aeroport) | Tarifa 2 | **Tarifa 5** (din aeroport) | Tarifa 3 | **Tarifa 9** (din aeroport) |
|---|---|---|---|---|---|---|
| **Cursă minimă** | 4,61 € | **18,24 €** | 5,61 € | **22,48 €** | 6,40 € | **25,80 €** |
| Pornire (bajada de bandera) | 1,88 € | (idem T1) | 2,27 € | (idem T2) | 2,59 € | (idem T3) |
| Pe km | 1,05 € | | 1,25 € | | 1,43 € | |
| Oră de așteptare | 24,15 € | | 28,98 € | | 31,05 € | |

- Notă: tabelul PDF are 6 coloane la „carrera mínima” și doar 3 valori la pornire/km/oră; firesc, T4/T5/T9 au aceleași valori ca T1/T2/T3 („Tarifa 4: Con el mismo horario que la tarifa 1, pero con origen en aeropuerto”). Asocierea 1,88/2,27/2,59 la perechile T1-T4 / T2-T5 / T3-T9 e citirea tabelului, nu text explicit.
- **Când se aplică**:
  - **T1 / T4**: luni–vineri lucrătoare, **06:00–22:00**.
  - **T2 / T5**: zile lucrătoare 00:00–06:00; zile lucrătoare 22:00–24:00 (exceptând vineri și ajun de sărbătoare); sâmbătă, duminică și sărbători 06:00–22:00; Feria de agosto și Semana Santa 06:00–20:00; **24 și 31 decembrie și 5 ianuarie 00:00–22:00**.
  - **T3 / T9**: vineri și ajun de sărbătoare 22:00–24:00; sâmbătă, duminică, sărbători 00:00–06:00 și 22:00–24:00; **24 și 31 decembrie și 5 ianuarie 22:00–24:00**; Feria și Semana Santa 20:00–06:00.
- **Suplimente**: **valiză în portbagaj 0,58 €/bucată**; „Servicios con origen o destino aeropuerto (no origen)” **6,49 €** (adică doar cursele **spre** aeroport; din aeroport se aplică direct T4/T5/T9); nocturn 00:00–06:00 (pe T2, T3, T5, T9) **2,23 €**; recinto ferial (Feria) 4,43 €; vehicul adaptat de la a 5-a persoană 2,79 €. Minim din/spre Estación Marítima de Levante 9,45 €; din Palacio FYCMA 10,35 €.
- **Interurban** (din Málaga în alte localități; PDF, „Tarifas interurbanas 2025”, BOJA nr. 39 din 26.02.2025): Tarifa 7 (L–V lucrătoare 6–22): pornire 3,66 €, 0,71 €/km, minim 3,83 €; Tarifa 8 (weekend, sărbători, noapte 22–6): pornire 3,60 €, 0,82 €/km, minim 4,51 €. „La bajada de bandera operará únicamente en los servicios con una distancia entre origen y destino inferior a 12 kilómetros.” Bagaj gratuit (50 kg la 4 locuri). Tarifele interurbane 2026: **NEGĂSIT** (PDF-ul are încă 2025, deși coperta pomenește „interurbanas de 11/02/2026”).

### Contradicție: Aena are tarifele vechi
- Pagina taxi Aena (verificat 22.12.2026): cursă minimă din aeroport **17,37 € / 21,72 € / 24,93 €** (Fare 4/5/9), pornire 1,79/2,19/2,50 €, km 1,00/1,21/1,38 €, bagaj **0,56 €**, supliment spre aeroport **6,27 €**, nocturn 2,15 €. Sunt **sub** valorile PDF-ului Primăriei 2026 → **Aena e depășit**. În articol: cifrele Primăriei.
- **[ALT]** wego.com (13.07.2026) și spain.info copiază cifrele vechi de pe Aena (17,37 €, 0,56 €, 6,27 €).

### Cât costă până în centru
- Estimare oficială de preț aeroport → centru: **NEGĂSIT pe sursa oficială** (Aena nu dă; visita.malaga.eu inaccesibil).
- **Calcul propriu, NU oficial**: cu T4 (zi lucrătoare 6–22), care are pornirea și km-ul T1 (1,88 € + 1,05 €/km): pentru ~10 km rutieri, 1,88 + 1,05 × 10 ≈ 12,40 € → **sub minimul de 18,24 €**, deci în practică plătești **minimul 18,24 €** (+ 0,58 €/valiză). Seara/weekend (T5): minim 22,48 €; noaptea/ajun (T9): minim 25,80 € (+2,23 € între 00:00 și 06:00). Taximetrul trece de minim abia după ~15 km (calcul), Pentru curse spre alte localități (Torremolinos, Benalmádena, Marbella) PDF-ul are tarifele interurbane 7/8; cum se combină ele cu minimul din aeroport: **NEGĂSIT pe sursa oficială**.
  - Chiar dacă tabelul s-ar citi altfel (km 1,25 € pe T4), concluzia rămâne pentru centru (1,88 + 12,50 = 14,38 < 18,24).
  - Distanța rutieră aeroport–centru: **NEGĂSIT pe sursa oficială** (Aena dă 8 km, fără să spună dacă e pe drum).
- **[ALT]** rezumat căutare: „€25 to €30”; wise.com (2022): ~25 € „including a €5.50 airport supplement” (supliment care nu mai există pe cursele din aeroport).

### Stația și companiile
- Aena: stația „Arrivals”; companii: Taxi Unión, Unitaxi. Telefoane taxi pe Aena: **NEGĂSIT**.
- **[ALT]** rezumat căutare visita.malaga.eu: „Taxi ranks are on the arrivals level of Terminal 3”.

### VTC: Uber, Bolt, Cabify
Sursa: https://www.aena.es/en/malaga-costa-del-sol/getting-there/vtc.html, verificat 22.12.2026.
- **Uber**: preluare la „**Priority park T3. Floor 0**”; „request the ride on arrival and go to the exclusive parking area in each terminal to meet the chauffeur”.
- **Bolt**: preluare la „Arrivals Car Park”, Floor 0.
- **Cabify**: Aena nu îl pomenește. Existența Cabify în Málaga: **NEGĂSIT pe sursa oficială** (nu a fost căutat pe site-ul Cabify).
- Prețuri VTC: **NEGĂSIT** (ascunse în meniuri JavaScript pe Aena).

---

## 5. Autobuze interurbane din aeroport

### Lista Aena (pagina autobuz, verificat 22.12.2026)
| Linie | Operator | Destinații | Oprire în aeroport |
|---|---|---|---|
| Airport–Málaga centro (Express) | EMT | centrul Málaga | Floor 0, Arrivals |
| M-169 | (Autocares Vázquez Olmedo, după CTMAM) | Alhaurín de la Torre | Floor 0, Arrivals |
| Marbella–Airport | Avanzabús | autogara Marbella | Floor 0, Arrivals |
| Estepona–Airport | Avanzabús | Estepona | Floor 0, Arrivals |
| Nerja–Airport | Alsa | Nerja | Floor 0, Arrivals |
| M-135 | (Autocares Vázquez Olmedo) | Málaga (autogară), Alhaurín de la Torre, Santa Amalia | **Cargo Terminal** |
| Flixbus N1795 / N1796 | Flixbus | Córdoba, Évora, Lisabona / Lagos | Floor 0, Arrivals |
| Avanzabús (Cádiz) | Avanzabús | Algeciras, La Línea de la Concepción | Floor 0, Arrivals |
| Alsa lungă distanță | Alsa | Motril, Sevilla, Granada | Floor 0, Arrivals |

### Avanza: Marbella, Estepona, Algeciras, La Línea (orar oficial din 1.12.2026)
Sursa: https://malaga.avanzagrupo.com/archivos/files/Horarios%20LR/Horarios%20Largo%20Recorrido_01122026%20Ed01.pdf („Horario de lunes a domingo a partir del 1 de DICIEMBRE 2026 - Ed.01”), verificat 22.12.2026. (*) = doar L–V lucrătoare; (**) = doar sâmbătă, duminică și sărbători.
- **Aeroport → Marbella**: plecări din aeroport la 08:45, 09:05*, 09:25, 10:00, 10:10, 10:20, 10:45, 11:20, 11:40, 12:10*, 12:15, 12:35, 12:50, 13:05, 13:20, 13:25, 13:45, 14:15, 15:05, 15:20, 15:40, 16:20, 16:40, 17:00, 17:20, 17:35, 17:45, 17:50, 18:30, 19:00, 19:20, 19:50, 20:20, 20:35, 21:05, 21:25, **22:05** (ultimul). **Primul: 08:45**. Durată **35–40 min** (ex.: 08:45 → 09:20; 09:25 → 10:05; 22:05 → 22:45).
  - Cursele de dimineață devreme Málaga → Marbella (05:05, 05:45, 06:30, 06:45, 07:05, 07:30, 07:50, 08:00) **nu opresc la aeroport** (săgeată „→” în coloana Aeropuerto).
- **Aeroport → Estepona**: 08:45 → 09:55; 09:05* → 10:15*; 10:00 → 11:10; 12:15 → 13:25; 12:50 → 14:15; 13:20 → 14:40; 13:25 → 14:35; 13:45 → 14:55; 15:40 → 16:50; 16:40 → 17:50; 17:20 → 18:30; 17:45 → 18:55; 17:50 → 19:15; 19:20 → 20:30; 19:50 → 21:00; 21:05 → 22:15; 21:25 → 22:40; 22:05 → 23:15. Durată ~1 h 10 – 1 h 25.
- **Aeroport → La Línea (Gibraltar)**: 08:45 → 10:40; 13:20 → 15:35; 16:40 → 18:35; 17:50 → 20:00; 21:25 → 23:25.
- **Aeroport → Algeciras**: 08:45 → 11:20; 10:10 → 12:20; 13:20 → 16:00; 16:40 → 19:20; 17:50 → 20:45; 21:25 → 00:05.
- **Ronda**: nicio cursă din tabel nu leagă aeroportul de Ronda (cursele cu Ronda pleacă din Málaga fără oprire la aeroport). Direct aeroport → Ronda: **NEGĂSIT** (nu există în orarul Avanza din 1.12.2026).
- **Fuengirola, Torremolinos, Benalmădena**: cursele Avanza din aeroport trec fără oprire („→”) prin aceste localități. Pentru ele, **trenul C1** e varianta.
- **Spre aeroport din Marbella**: de la 06:00* / 06:40 până la 21:25 (aeroport 22:05) și 22:55 → 23:35 (602, din Algeciras 21:40). Durata 40 min.
- **Preț Avanza**: **NEGĂSIT pe sursa oficială** (biletele: „Venta anticipada o comprar en www.avanzabus.com”). **[ALT]** Omio: „de la 8 €”, „25 de autobuze pe zi”, ~40 min.
- **Crăciun 2026** (PDF „Horarios Especiales Navidad 2026”, verificat 22.12.2026):
  - **24 și 31.12**: ultimul aeroport → Marbella **20:30** (sosire 21:10); ultimul Marbella → aeroport 21:00 (sosire 21:40).
  - **25.12 și 1.01**: primul aeroport → Marbella **10:20**, ultimul 22:05.

### ALSA: Granada, Nerja, Sevilla, Motril
- ALSA confirmă opriri la aeroport („Intercambiador de Transportes”, nivel 0, la ieșirea din sosiri) și „Conexiones directas desde el aeropuerto a destinos como Marbella, Granada, Sevilla o Almería”. Orare și prețuri: doar în motorul de căutare ALSA. Sursa: https://www.alsa.es/es/aeropuertos/malaga-costa-del-sol (citit în browser), verificat 22.12.2026.
- Plata la ALSA: card, PayPal (web/app), numerar „sólo en puntos de venta Alsa, máquinas autoventa y compra en el propio bus”. Sursa: idem.
- **Orar și preț Aeroport → Granada / Nerja: NEGĂSIT pe sursa oficială.**
  - **[ALT]** Omio: Aeroport → Granada 17–18 autobuze directe/zi, ~1 h 50 – 1 h 56, de la 11 € (anticipat) / ~14 €. Sursele [ALT] se contrazic la primul/ultimul autobuz.
- Pagina ALSA conține și text generic despre „servicios de la estación” (consignă de la 3,50 €/zi, restaurant etc.) care pare șablon. **Nu-l folosi.**

### Autobuze metropolitane (Consorțiu)
- **M-135 Málaga – Aeropuerto – Santa Amalia** (valabil 01.08.2025 – 31.12.2030): leagă **autogara Málaga („Estación Bus Málaga”) de aeroport**. Spre aeroport/Alhaurín: din „Cercanías Aeropuerto” la 07:15, 08:00*, 08:45, 09:30, 10:15, 11:00*, 11:45, 12:30, 13:15, 14:00*, 14:45, 15:30, 16:15, 17:00*, 17:45, 18:30, 19:15, 20:00*, 20:45, 21:30, 22:15. Spre Málaga (autogară), din „Aeropuerto de Málaga”: L–S lucrătoare 06:42, 07:42, 08:27, 09:12, 09:57, 10:42 ... 21:57, 22:42; duminică/sărbători 07:42, 09:12, 10:42, 12:12, 13:42, 15:12, 16:42, 18:12, 19:42, 21:12. Sursa: https://siu.ctmam.ctan.es/es/horarios_lineas_tabla.php?from=1&linea=89, verificat 22.12.2026. (* = autobuz cu podea joasă.) Aena: M-135 oprește la „Cargo Terminal” — contradicție cu numele „Cercanías Aeropuerto” din CTMAM; probabil sensuri diferite. De verificat.
  - **Preț**: aeroportul și Málaga sunt în **zona A** (API CTAN); tariful consorțiului pentru **0 salturi**: **bilet simplu 1,60 €, cu cardul consorțiului 0,62 €** (https://api.ctan.es/v1/Consorcios/4/tarifas_interurbanas, verificat 22.12.2026). E deducție zonă + tabel, nu un preț afișat pe linie.
- **M-169 Alhaurín de la Torre – Cercanías Aeropuerto – Puerta Blanca**: CTMAM: „No hay ningún horario establecido para esta línea”. Nu e utilă turiștilor.
- **Torremolinos / Benalmádena**: liniile Avanza ale consorțiului (M-110 Málaga–Torremolinos–Benalmádena Costa, M-120, M-123 etc.) **nu opresc la aeroport** (singura linie CTMAM cu „Aeropuerto” în nume e M-135; opririle CTMAM din aeroport sunt „Aeropuerto De Málaga”, „Aeropuerto (Estación Ferrocarril)”, „Aeropuerto (Tren)”). Sursa: API CTAN, verificat 22.12.2026. Pentru Torremolinos/Benalmádena: trenul C1.

---

## 6. Distanțe și durate
- Aeroport – centru Málaga: **8 km** (Aena).
- Aeroport – Torremolinos / Fuengirola / Marbella **în km**: **NEGĂSIT pe sursa oficială**. Durate oficiale în schimb:
  - Torremolinos: **9–11 min** cu trenul (GTFS Renfe).
  - Benalmádena-Arroyo de la Miel: **18 min** (Aena) / 17–19 min (GTFS).
  - Fuengirola: **34 min** cu trenul (Aena + GTFS).
  - Marbella: **35–40 min** cu autobuzul Avanza (orar 1.12.2026).
  - Estepona: ~1 h 10 – 1 h 25 (Avanza).

---

## 7. Mașină închiriată, acces rutier, ZBE

### Birouri
- Aena listează 8 firme, toate cu locația „**Basement. Terminal 2**”: Avis (+Budget), Europcar, Proa Rent a Car, Goldcar, Hertz (+Firefly), Record Go, Sixt, OK Rent a Car. Unde se ridică mașinile, parcarea (P?), navete off-airport, program: **NEGĂSIT pe sursa oficială**. Sursa: https://www.aena.es/en/malaga-costa-del-sol/airport-services/car-hire.html, verificat 22.12.2026.
- Firmele off-airport cu navetă: **NEGĂSIT pe sursa oficială** (Aena nu le listează).
- Parcări Aena (coordonate): General, Express, Long-stay, Arrivals, VIP. Sursa: pagina „car” Aena.

### Acces rutier
- Aena (pagina car) **nu numește drumurile** (secțiunea „Access points” e goală). ALSA: „accesible por la autovía E-15 y la Avenida de Velázquez”. Numele MA-20 / A-7: **NEGĂSIT pe sursa oficială**.
- **AP-7 cu taxă (Autopista del Sol, Ausol)**: tarifele oficiale Ausol: **NEGĂSIT** (site-ul concesionarului nu a fost citit).
  - **[ALT]** El Independiente (02.06.2026): tarif ordinar 2026 Málaga–Estepona 9,55 € (autoturism), Estepona–Guadiaro 2,45 €; vara (1.06–30.09) +62,91%. The Olive Press / Euro Weekly News: Calahonda 5,70 € (9,25 € vara), San Pedro 3,85 € (6,25 € vara). Euro Weekly News (15.12.2026): taxele cresc din ianuarie 2027 (fără cifre).

### Zona cu emisii reduse (ZBE) Málaga
- Comunicatul Primăriei din 27.11.2025: ZBE are **437 ha** în centru, controlată cu camere de citire a numerelor („no será obligatorio que la ciudadanía disponga de la etiqueta medioambiental expedida por la DGT”). Din al doilea an (30.11.2025) se restricționează vehiculele **fără etichetă** nedomiciliate în Málaga; **din 30.11.2026** și cele cu etichetă **„B”** nedomiciliate în Málaga. CERO, ECO, C pot circula. Sursa: https://www.malaga.eu/visorcontenido/ANUDocumentDisplayer/178598/COMUNICADO.pdf, verificat 22.12.2026.
- **[ALT] Contradicție / stare incertă**: El Español (19.10.2026): TSJA a considerat ZBE discriminatorie (criteriul domiciliului); Primăria a oprit amenzile, va returna ~13.600 amenzi (~1,38 milioane €) și va face o nouă reglementare; sentința nu era încă definitivă. Motorpasión: Primăria nu va amenda mașinile „B”. Un comunicat oficial al Primăriei despre regimul în vigoare la 22.12.2026: **NEGĂSIT**.
- Cum se aplică mașinilor închiriate / cu numere străine: **NEGĂSIT pe sursa oficială**.
- Formulare sigură: „centrul Málagăi are zonă cu emisii reduse; mașinile de închiriat noi au de obicei etichetă C sau ECO — verifică la firmă; parcarea în centrul istoric e scumpă și multe străzi sunt pietonale.” (Ultima parte nu e verificată; scoate-o dacă nu se confirmă.)
- Garanții / asigurări la închiriere: **NEGĂSIT pe sursa oficială** (Aena nu dă).

---

## 8. Noaptea și sărbătorile
- **După ultimul tren** (00:24 / 00:54 spre centru): **linia A** pleacă din aeroport până la **01:10–01:15**. Între ~01:15 și 06:44 (primul tren) / 07:00 (primul A): **doar taxi/VTC**. Linie de noapte EMT spre aeroport: **NEGĂSIT** (GTFS-ul EMT nu arată alte linii la „Aeropuerto - Llegadas” noaptea; n-a fost verificat sistematic).
- **24 și 31.12**: tren aeroport → centru ultimul **22:14**; linia A ultima **21:00** din ambele capete; Avanza spre Marbella ultimul **20:30**. Taxi: de la 00:00 la 22:00 se aplică T5 (minim 22,48 € din aeroport), de la 22:00 T9 (25,80 €).
- **25.12 și 1.01**: primul tren aeroport → centru **09:14** (spre Fuengirola 08:02); linia A din aeroport de la 07:00; Avanza din aeroport de la 10:20. Taxi: tarif de sărbătoare (T5 ziua, T9 noaptea).
- 6.01.2027: linia A ca duminica (GTFS EMT).

---

## 9. Gara María Zambrano și autogara
- **Gara María Zambrano**: **C1, 8 min** din aeroport (Aena: „Málaga María Zambrano (connection with Renfe's AVE high-speed trains): 8 minutes”). Pe harta Renfe stația are pictograme „conexiune cu alte trenuri”, autobuz, parcare, **metrou**. Destinațiile AVE (Madrid, Sevilla, Córdoba, Granada) și orarele lor: **NEGĂSIT** în această cercetare (renfe.com e JavaScript; nu au fost căutate separat). Nu da frecvențe AVE fără verificare.
  - Cu linia A: oprirea „Héroe de Sostoa - Estación” (~130 m de gară, doar spre aeroport); spre centru autobuzul oprește la autogară (Andén 39), alăturată.
- **Autogara (Estación de Autobuses de Málaga)**: linia A oprește la „**Estación de Autobuses (Andén 39)**” în ambele sensuri (EMT, date deschise). Și M-135 merge aeroport ↔ „Estación Bus Málaga”. Din aeroport cu linia A ~21 min (orar).
- **[ALT]** malagaturismo.com are pagini „Estación de tren de Málaga María Zambrano” (http://www.malagaturismo.com/es/paginas/tren/253) și „Malaga bus station” (/en/pages/bus/254) — necitite.

---

## 10. Drumul înapoi spre aeroport
- **Tren C1**: din **Centro-Alameda** (11 min) sau **María Zambrano** (8 min), Victoria Kent (5 min). Primul din Alameda **05:20**, ultimul **23:30**; la 20 min ziua (:10, :30, :50). 24 și 31.12: ultimul 20:50. 25.12 și 1.01: primul 07:50. Bilet 1,80 € sau card contactless la turnichet (validare și la ieșire!). Din Torremolinos 10 min, din Fuengirola 33 min (ultimul 23:50 / 00:20).
- **Linia A**: din **Parque - Torrijos / Paseo del Parque**, Alameda Principal - Norte, Av. Andalucía, Estación de Autobuses, Héroe de Sostoa - Estación. Zile lucrătoare: primul 06:25, ultimul 23:20 + 00:35; weekend: 06:25 – 23:00 + 00:26. Durată ~25–30 min. 24 și 31.12: ultimul 21:00.
- **Avanza din Marbella**: primul 06:00* (L–V) / 06:40, ultimul ~21:25 (aeroport 22:05) și 22:55 (aeroport 23:35).
- **Taxi spre aeroport**: tarif normal (T1/T2/T3) + **supliment 6,49 €** pentru destinația aeroport (PDF Primărie 2026).
- Cât timp înainte de zbor: **NEGĂSIT pe sursa oficială** (Aena Málaga nu dă o recomandare pe paginile citite).

---

## 11. Zboruri directe din România spre AGP (iarna 2026–2027)
- **Aena** (pagina destinații AGP, verificat 22.12.2026): **București (OTP) — Wizz Air Malta (WMT) și Ryanair (RYR)**; **Cluj-Napoca (CLJ) — Wizz Air Malta (WMT)**. Alte orașe din România: niciunul pe listă. Pagina **nu dă frecvențe și nici sezon**.
- **[ALT]** agregatoare (Kayak, Skyscanner, FlightsFrom în rezultatele de căutare): București–Málaga 9–13 zboruri/săptămână (date din 2026, nu neapărat iarnă). Cluj–Málaga: marți și sâmbătă, ~4 h 10 (Cluj → Málaga), ~3 h 50 – 3 h 55 (invers).
- Durata zborului București–Málaga: **NEGĂSIT pe sursa oficială**; [ALT] flightsfrom.com dă 403.
- **[ALT]** Wizz Air lansează în iarna 2026–2027 București–Almería și Brașov–Valencia (nu Málaga).
- Programul oficial al aeroportului Cluj pentru decembrie 2026: **NEGĂSIT** (ultimele PDF-uri indexate sunt din mai 2026).
- Formulare sigură: „din România există zboruri directe spre Málaga din București (Wizz Air și Ryanair) și din Cluj (Wizz Air); verifică zilele pe site-ul companiei”.

---

## 12. Ce scriu primele rezultate pentru „aeroport malaga” / „malaga airport to city centre”
Notă: WebSearch e un motor din SUA, nu Google.ro; ordinea reală pe Google în România poate diferi.
- **„aeroport malaga”**: Wikipedia (EN), spain.info, Aena (contact). Nicio pagină în română în primele rezultate. Rezumatul spune doar că există C1, taxi și autobuz, fără prețuri sau orare. **Lipsesc**: orarele, prețurile, linia A.
- **„malaga airport to city centre”**: **uma.es** (Universitatea Málaga), **wise.com** (2022), **blog.wego.com** (13.07.2026).
  - **wise.com** (verificat 22.12.2026, „Sources last checked: 12-09-2022”): autobuz „every 30-45 minutes” și ~30 min; taxi ~25 € „including a €5.50 airport supplement” — **depășit** (azi nu mai există supliment pe cursele din aeroport; există minim de 18,24 €). Prețurile la tren (1,80 / 2,05 / 2,70 €) sunt încă valabile.
  - **wego.com**: taxi cu tarifele vechi de pe Aena (minim **17,37 €**, bagaj 0,56 €; actual: 18,24 € și 0,58 €); ultimul A din aeroport „23:10 Monday, 23:59 Tuesday to Saturday, 23:50 Sunday” — **greșit** față de orarul EMT actual (până la 01:10–01:15).
  - **Ce le lipsește tuturor**: plata contactless direct la turnichet Cercanías (și obligația de a valida la ieșire), orarul redus de pe 24/31.12 și de pe 25.12/1.01, faptul că autobuzele Avanza spre Marbella nu pleacă din aeroport înainte de 08:45, că linia A nu oprește la Muelle Heredia, și că pe distanța până în centru taxiul plătește practic doar minimul.

---

## 13. Rezumat pentru articol (cifre sigure, verificat 22.12.2026)
- Aeroportul Málaga-Costa del Sol (**AGP**) e la **8 km** de centru (Aena). Sosirile: **Planta 0, Vestíbulo de llegadas**; acolo sunt și **două oficii de turism** (Primăria Málaga și Junta de Andalucía) — programul nu e publicat pe Aena.
- **Tren C1** (Renfe Cercanías), stația „Aeropuerto”, lângă T3 (~30 m, Aena 2010):
  - **12 min** până la Centro-Alameda, **8 min** la María Zambrano, 5 min la Victoria Kent; **9–11 min** Torremolinos, **18 min** Benalmádena, **34 min** Fuengirola.
  - **La 20 de minute** ziua; spre centru primul **06:44**, ultimul **00:24** (+00:54); spre Fuengirola **05:32–23:42**; din Alameda spre aeroport **05:20–23:30**.
  - **1,80 €** (aeroport–centru și aeroport–Torremolinos, 2 zone), **2,05 €** Benalmádena, **2,70 €** Fuengirola; dus-întors 3,60 € (centru).
  - Se poate plăti **contactless direct la turnichet** (card bancar sau mobil); **validează și la ieșire**, altfel se taxează maximul. De la a 5-a călătorie pe lună cu același card, −40%.
  - **Copii sub 6 ani gratuit** (max. 2 per adult).
  - 24 și 31.12: ultimul spre centru **22:14**; 25.12 și 1.01: primul **09:14**.
- **Autobuz EMT linia A** (Exprés, „Aeropuerto - Llegadas”, Planta 0): **4 €** (Aena), card Visa/Mastercard sau numerar la bord, bagaje gratuite. Până la Paseo del Parque **~26–30 min**. Din aeroport **07:00 – 00:00 (+01:15)** în zilele lucrătoare, **07:00 – 23:50 (+01:10)** în weekend, la ~20–25 min. Din centru (Parque - Torrijos) de la **06:25**. Oprește la Alameda Principal și la autogară; **nu circulă toată noaptea**. 24 și 31.12: ultimul la 21:00.
- **Taxi** (Primăria Málaga, 2026): din aeroport se aplică tarifele 4/5/9 cu **cursă minimă 18,24 €** (L–V 6–22), **22,48 €** (seara, weekend, sărbători, 24/31.12 ziua), **25,80 €** (noaptea în weekend/ajun, 24/31.12 după 22:00); **0,58 €/valiză**; **+2,23 €** între 00:00 și 06:00 (T5/T9). Spre aeroport: **supliment 6,49 €**. Până în centru plătești practic minimul (calcul propriu). Tarifele de pe Aena (17,37 €) sunt vechi.
- **VTC**: Uber la „Priority park T3, Floor 0”, Bolt în „Arrivals Car Park, Floor 0” (Aena).
- **Avanza spre Marbella** din aeroport: **08:45 – 22:05**, ~35–40 de plecări/zi, **35–40 min**; spre Estepona ~1 h 10 – 1 h 25; spre Algeciras și La Línea (Gibraltar) câteva pe zi. Bilet pe avanzabus.com (preț nepublicat în orar).
- **M-135** aeroport ↔ autogara Málaga, ~la 45 min, **1,60 €** (zona A, 0 salturi; tarif consorțiu).
- **Închirieri**: 8 firme la „Basement, Terminal 2” (Aena).
- **Zboruri din România**: București (Wizz Air, Ryanair), Cluj (Wizz Air) — Aena.

### De NU dat în articol (neconfirmat sau contradictoriu)
- „Card reîncărcabil 0,50 €” la tren (doar malagacar.com).
- Tarifele taxi de pe Aena (17,37 / 21,72 / 24,93 €; 0,56 €; 6,27 €) — vechi.
- „Supliment de aeroport 5,50 €” pe cursa din aeroport (wise.com 2022) — nu mai există ca supliment; e inclus în minimul T4/T5/T9.
- Linia A „la 15 minute”, „15–20 minute”, „non-stop” sau „ultimul la 23:10/23:59” — orarul EMT spune altceva.
- Linia A pe la Muelle Heredia sau „oprire la gara María Zambrano” ca nume de stație.
- Prețuri ALSA/Avanza (8 €, 11–14 €) — doar agregatoare.
- Autobuz direct aeroport → Ronda (nu există în orarul Avanza din 1.12.2026).
- Programul oficiilor de turism din aeroport.
- Starea ZBE la 22.12.2026 (sentința TSJA vs. ordonanța) și tarifele AP-7 2027.
- Distanțe în km aeroport → Torremolinos / Fuengirola / Marbella.
- Durata zborului din România (doar agregatoare).
- Abonamentele gratuite / reduse Renfe 2026 pentru turiști (cer card personalizat).
- Ce terminal (T2/T3) primește zborurile din România.
