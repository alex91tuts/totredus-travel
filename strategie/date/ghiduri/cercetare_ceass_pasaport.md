# Cercetare: (A) Cardul european de sănătate (CEASS) și (B) Pașaportul în România

Data cercetării: 14–15.12.2026. Format surse: [URL, verificat AAAA-LL-ZZ]. „NEVERIFICAT” = nu am găsit confirmare într-o sursă oficială sau primară.
Completează (nu repetă) `cercetare_asigurare.md` §1 (CEASS) și `cercetare_planificare.md` §1.3–1.4 (pașaport, minori). Ce e deja verificat acolo e doar trimis, nu rescris.

Interogări țintă:
- (A) card european de sanatate (18.1k/lună), solicitare card european de sanatate online (3.6k), card european de sanatate online (1.9k), formular cerere (1.6k), acte necesare (1.3k), eliberare (720), verificare card european de sanatate (320).
- (B) pasaport (4.4k), pasaport temporar (320).

> Notă de metodă: cardeuropean.ro e o aplicație Angular. WebFetch vede doar titlul, deci textele de mai jos (FAQ, pașii formularului, mesajele de validare) le-am extras din pachetul JavaScript al site-ului, `https://www.cardeuropean.ro/main-7QSXFPUL.js` (descărcat pe 2026-12-14). Sunt textele afișate utilizatorului, deci sursă primară, dar numele fișierului se schimbă la fiecare actualizare a site-ului. Paginile CNAS și CASMB (cas.cnas.ro, cnas.ro) au fost citite în browser, după randare.

---

# PARTEA A — CEASS

## A1. Ce e nou față de `cercetare_asigurare.md`

| Subiect | Ce aveam | Ce am aflat acum |
|---|---|---|
| Actul normativ pentru valabilitatea 10 ani / 18 ani | NEVERIFICAT | **Legea nr. 163/2025**, MO nr. 984 din 24.10.2025, aplicabilă din 27.10.2025. Textul art. 330 alin. (2) din Legea 95/2006 e confirmat (vezi A5) |
| Pașii pe cardeuropean.ro | doar din InfoCons | confirmați din textele aplicației (A2) |
| CIP cerut din străinătate | EVZ, NEVERIFICAT | **confirmat oficial**: cerere scrisă prin poștă, fax sau e-mail la casa ta, emis în 24 de ore (A6) |
| Marea Britanie | doar lista EC | confirmat de cardeuropean.ro și GOV.UK (A7) |
| Elveția | — | plătești de obicei integral, apoi ceri rambursarea (A7) |
| Verificare asigurat | — | siui.casan.ro/asigurati/ din 01.03.2025 (A4) |

## A2. Cererea online pe cardeuropean.ro, pas cu pas (din textele aplicației)

Sursa întregii secțiuni: [https://www.cardeuropean.ro/ + pachetul main-7QSXFPUL.js, verificat 2026-12-14]

1. **Contul.** Te înregistrezi cu e-mail, parolă, nume, prenume, CNP și telefon. Un CNP poate avea un singur cont („Pentru acest CNP există deja un cont”). Contul se activează din linkul primit pe e-mail (aplicația spune să verifici și folderul Spam). Parola cerută: 8–30 de caractere, cu literă mare, literă mică, cifră și caracter special.
2. **Casa de asigurări.** O alegi dintr-o listă („Selectare casa de asigurări asigurat”). Textul de pe site: cererea merge la casa „în evidența căreia sunteți înscris/înscrisă”. Dacă alegi greșit, „sistemul redirecționează cererea către casa corespunzătoare” și nu trebuie să faci altă cerere.
3. **Date personale și adresa de livrare.** Completezi județ/sector, localitate, stradă, număr, bloc, scară, etaj, apartament și cod poștal. Câmpurile care nu există se completează cu „-”. Există și un câmp „Interval orar / Observații”, pentru curier sau poștă.
4. **Textul cererii.** E și o declarație pe propria răspundere că nu folosești cardul pentru tratament planificat. Te obligi să plătești serviciile dacă le folosești în perioada în care nu mai ai calitatea de asigurat, inclusiv dacă nu ți-ai plătit contribuția.
5. **Confirmarea.** Introduci un cod de 6 cifre primit pe e-mail și semnezi cu mouse-ul, touchpad-ul sau degetul, într-o zonă de semnătură de pe ecran.
6. **Documentele.** Sunt acceptate JPG, JPEG sau PDF, **maximum 5 MB pe fișier**. Poți încărca un fișier pentru actul de identitate și cel mult două pentru „dovada de asigurat”.
   - Regula din cod: **actul de identitate e obligatoriu pentru toți**. Dovada calității de asigurat e obligatorie **doar** dacă ai ales Casa AOPSNAJ (casa ministerelor cu rețea sanitară proprie): „Pentru Casa AOPSNAJ sunt obligatorii actul de identitate și cel puțin un fișier pentru dovada de asigurat.” La celelalte case, dovada e opțională în formular.
7. **„Depune cererea”.** Mesajul final: „Cererea a fost finalizată cu succes. Documentele au fost încărcate, iar cererea a fost transmisă spre procesare”. Primești și un „Număr intern cerere”.
8. **Cerere neterminată.** Dacă introduci același CNP, apare: „Pentru CNP-ul introdus exista o cerere nefinalizata”. Poți confirma și continua.
- Probleme tehnice: sesizari@intellisoft-systems.ro (adresa afișată pe site; firma care operează aplicația). Site-ul oferă și un „Manual de utilizare” descărcabil (n-am extras linkul).
- **În aplicație nu există o funcție de urmărire a statusului cererii.** N-am găsit în texte nimic de tip „status” sau „verifică cererea”. Pentru „verificare card european de sanatate” vezi A4.

## A3. „Dovada calității de asigurat”: cine are nevoie de ea

**Ce e sigur (oficial):**
- Cardul îl poate cere „orice persoană care face dovada calității de asigurat în sistemul de asigurări sociale de sănătate din România”. [cardeuropean.ro, FAQ, verificat 2026-12-14]
- CASMB, FAQ nr. 9: cardul „se obţine în urma unei cereri adresate casei de asigurări de sănătate de care aparţineţi, însoţită de copia actului de identitate”. Se emite în 7 zile lucrătoare și „este emis și transmis prin servicii poștale la adresa menționată” în cerere. Temeiul: Ord. CNAS 559/2006, cap. II pct. 2.1–2.3. **CASMB nu cere adeverință ca regulă generală.** [https://cas.cnas.ro/casmb/intrebari-frecvente, verificat 2026-12-15]
- Formularul online cere obligatoriu doar actul de identitate, cu excepția Casei AOPSNAJ (A2). [cardeuropean.ro, cod aplicație, verificat 2026-12-14]
- Furnizorii medicali verifică calitatea de asigurat direct în sistem, deci nu e nevoie de adeverință pentru servicii. [CASMB FAQ nr. 5, verificat 2026-12-15]

**Concluzie practică pentru ghid** (deducție din sursele de mai sus, de formulat prudent): dacă figurezi ca asigurat în SIUI (verifici în 30 de secunde, vezi A4), încarci doar buletinul. Adeverința sau alt document doveditor e util când sistemul nu te arată ca asigurat (de exemplu: angajare recentă, student nou peste 18 ani, coasigurat abia declarat) sau când ești la Casa AOPSNAJ.

**Pe categorii** (documentul care dovedește calitatea de asigurat, dacă e nevoie):
- **Salariat:** declarat de angajator prin D112, deci de regulă apare automat în sistem. Ca dovadă suplimentară: adeverință de salariat de la angajator. [D112 la coasigurați: CASMB FAQ nr. 4, verificat 2026-12-15; adeverința de salariat ca document pentru CEASS: Antena 3, 10.2022, presă, NEVERIFICAT oficial]
- **Pensionar:** talonul de pensie din luna anterioară sau o adeverință de la casa de pensii. [Antena 3 2022 / euronews.ro, presă, NEVERIFICAT oficial]
- **Copii sub 18 ani:** asigurați fără contribuție (Legea 95/2006, art. 224). Pentru card se folosește certificatul de naștere sau actul de identitate al copilului. [rezultate de căutare care citează pagini CAS, NEVERIFICAT direct; paginile cas.cnas.ro/casmb/page/... dau „Not Found”]
- **Elevi și studenți 18–26 ani fără venituri:** asigurați fără contribuție. Dovada e un document valabil care arată că ești elev sau student, avizat de instituția de învățământ, plus copia actului de identitate. Absolvenții de liceu sunt acoperiți până la începutul anului universitar, dar cel mult 3 luni de la terminarea studiilor. [CASMB FAQ nr. 11, Legea 95/2006 art. 224 alin. (1) lit. a), Ord. CNAS 1549/2018 art. 11, verificat 2026-12-15]
- **Coasigurați** (soț, soție, părinți fără venituri, în întreținere): salariatul îi declară prin angajator în D112. Dacă asiguratul nu e salariat, depui la CAS acte de identitate, dovada rudeniei sau a căsătoriei și declarații pe propria răspundere. [CASMB FAQ nr. 3–4, verificat 2026-12-15]
- **Șomeri cu indemnizație:** asigurați prin AJOFM. Dovada: decizia sau adeverința de la AJOFM. [NEVERIFICAT oficial pentru CEASS]
- **PFA, independenți, persoane fără venit care plătesc CASS:** dovada depunerii Declarației unice. [rezultat de căutare care citează pagina CASMB, NEVERIFICAT direct]
- **Studenți la studii în alt stat UE:** un rezultat de căutare citează o pagină CAS potrivit căreia primesc CEASS doar dacă au bursă a statului român. **NEVERIFICAT**, nu de publicat fără sursa directă.

## A4. Verificare: ești asigurat? (pentru „verificare card european de sanatate”)

- CNAS: „Începând cu 01.03.2025 verificarea calității de asigurat se face la următoarea adresă: https://siui.casan.ro/asigurati/” [https://cnas.ro/verificare-asigurati/, verificat 2026-12-15]
  - Vechea adresă `http://siui.casan.ro:82/Asigurati/` (încă citată în FAQ-ul CASMB) n-a răspuns la test. Folosim doar adresa nouă.
- Pe portal introduci CNP-ul și un cod de verificare afișat pe ecran. Rezultatul arată dacă ești asigurat, de când ești înscris la medicul de familie și dacă ai card de sănătate emis. [digi24.ro 2026, presă; descrierea câmpurilor e NEVERIFICATĂ direct, pentru că n-am deschis formularul]
- Statusul cererii de CEASS **nu are un instrument public de urmărire** (vezi A2). Pentru întârzieri: casa județeană. Contact CNAS pentru CEASS: relpubl1@cnas.gov.ro, +40 372 309 236 (în `cercetare_asigurare.md`).
- Valabilitatea cardului se vede pe card (câmpul de expirare). Cardul trebuie să fie valabil, dar și calitatea de asigurat trebuie să existe la data îngrijirii. Altfel casa „va recupera de la dvs. contravaloarea” serviciilor. [cardeuropean.ro FAQ, verificat 2026-12-14]

## A5. Valabilitatea: actul normativ (gol închis)

- Legea 95/2006, art. 330 (forma consolidată, actualizată în aprilie 2026):
  - „(1) Perioada de valabilitate a cardului european este de 2 ani de la data emiterii.
  - (2) Prin excepţie de la prevederile alin. (1), pentru unele categorii de asiguraţi, perioada de valabilitate a cardului european emis începând cu data de 1 octombrie 2025 este următoarea: a) 10 ani de la emitere, pentru persoanele fizice care au calitatea de pensionari şi care au împlinit vârsta de 65 de ani; b) de la emitere şi până la data corespunzătoare împlinirii vârstei de 18 ani, pentru copii.”
  - [https://www.cmr.ro/wp-content/uploads/2026/04/Legea-95-2006-actualizare-aprilie-2026.pdf (Colegiul Medicilor, text consolidat), verificat 2026-12-14]
- Actul modificator: **Legea nr. 163/2025** privind modificarea şi completarea unor acte normative şi pentru stabilirea unor măsuri în domeniul sănătăţii, **MO Partea I nr. 984 din 24.10.2025**, aplicabilă din 27.10.2025.
  - [MO 984/24.10.2025: document Ministerul Sănătății citat în rezultatul de căutare https://ms.ro/media/documents/OUG_masuri__sanatate_29.12.2025_ora_14_site_ZS0MxHA.pdf; aplicare din 27.10 și legătura cu cardul european: https://www.avocatnet.ro/articol_70538 (29.10.2025), verificat 2026-12-14]
  - Lista actelor modificatoare din textul consolidat CMR include „L 163/2025”. Nota de lângă art. 330 nu spune explicit care lege a introdus alin. (2). **Atribuirea art. 330 alin. (2) către L 163/2025 e confirmată doar de presa juridică** (avocatnet, capital.ro). Textul de pe legislatie.just.ro nu l-am deschis.
- Atenție: în textul de pe **cardeuropean.ro scrie încă „2 ani”** („Perioada de valabilitate a CEASS este de 2 ani de la data emiterii”). Site-ul nu e actualizat. În ghid folosim legea, cu mențiunea „pentru cardurile emise din 1 octombrie 2025”.
- Capcană: pensionarii sub 65 de ani și pensionarii cu card emis înainte de 01.10.2025 rămân la 2 ani până la următoarea emitere (din textul legii: „emis începând cu data de 1 octombrie 2025”).

## A6. Card pierdut, furat sau uitat acasă: certificatul provizoriu (CIP)

Sursa: [cardeuropean.ro FAQ, verificat 2026-12-14] (reia Ord. CNAS 559/2006)
- Situațiile în care se eliberează CIP:
  - **a)** ești deja în străinătate și nu poți prezenta cardul: nu l-ai cerut înainte de plecare, l-ai pierdut, ți-a fost furat, nu e recunoscut de furnizor „sau în orice altă situaţie similară”. Poate cere CIP-ul:
    - instituția din țara-gazdă, prin formularul E107;
    - **chiar tu**, „prin intermediul unei cereri scrise adresate casei de asigurări de sănătate unde este luată în evidenţă persoana asigurată. Cererea se poate transmite prin poştă, fax sau e-mail”. Certificatul se eliberează **în 24 de ore** de la înregistrarea cererii și se trimite urgent la adresa indicată (în România sau în țara-gazdă), prin poștă, fax sau e-mail.
  - **b)** circumstanțe excepționale împiedică emiterea cardului: CIP în cel mult 3 zile lucrătoare.
  - **c)** urgență care cere cardul în mai puțin de 7 zile lucrătoare: CIP în 24 de ore.
- CIP-ul „conferă asiguratului aceleaşi drepturi ca şi CEASS”.
- GOV.UK confirmă practica pentru Regatul Unit: fără card, ceri un „Provisional Replacement Certificate” de la casa ta. Fără EHIC sau PRC, ți se poate factura **150% din tariful NHS**. [https://www.gov.uk/guidance/healthcare-for-eu-and-efta-citizens-visiting-the-uk, actualizat 24.07.2025, verificat 2026-12-14]
- **Duplicat** (card nou): se cere pentru pierdere, furt, deteriorare, schimbarea datelor personale sau alte situații justificate. Depui cererea tip, copia actului de identitate și dovada plății. Costul (producție și distribuție) e afișat pe site-ul fiecărei case. Se emite tot în 7 zile lucrătoare, cu valabilitate cel mult cât a cardului inițial. [cardeuropean.ro FAQ, verificat 2026-12-14] Suma exactă e NEVERIFICATĂ: rezultatele de căutare dau 8,33 sau 9,77 lei, din pagini CAS mai vechi.
- Adresa de e-mail a fiecărei case: pe https://cnas.ro/case-judetene/ (link dat de CASMB FAQ nr. 6). E-mailul concret al CASMB pentru CIP e NEVERIFICAT.

## A7. Regatul Unit și Elveția

- **Regatul Unit — DA, CEASS-ul românesc funcționează.**
  - cardeuropean.ro, „Care sunt condiţiile de utilizare a CEASS/CIP în UK, în contextul Brexit-ului?”: „Condițiile de utilizare nu se schimbă, fiind prelungite pentru următorii 15 ani prin Acordul privind cooperarea și comerțul între UE și Regatul Unit”. [verificat 2026-12-14]
  - GOV.UK (pentru vizitatori din UE): poți folosi „a valid EHIC issued by your home country” pentru îngrijire necesară în timpul șederii, inclusiv pentru afecțiuni preexistente și sarcină (dacă nu călătorești special ca să naști). Nu acoperă îngrijirea privată, repatrierea sau tratamentul planificat (pentru acesta e nevoie de S2). Accesul poate diferi în Scoția, Țara Galilor și Irlanda de Nord. Doar un clinician decide dacă tratamentul e urgent. [https://www.gov.uk/guidance/healthcare-for-eu-and-efta-citizens-visiting-the-uk, actualizat 24.07.2025, verificat 2026-12-14]
  - Pentru UK e nevoie și de pașaport (buletinul nu e acceptat pentru turiști) și de ETA. Vezi `cercetare_planificare.md` §1.1 și §1.6.
- **Elveția — cardul e valabil, dar „Usually, you have to pay the full cost of treatment and claim a refund later”.**
  - Rambursare la Gemeinsame Einrichtung KVG, Industriestrasse 78, CH-4600 Olten: trimiți factura originală, copia EHIC, actul de identitate și datele bancare. Dacă n-ai cerut rambursarea acolo, te adresezi casei tale după întoarcere.
  - Contribuția pacientului: CHF 92 pe perioadă de 30 de zile pentru adulți, CHF 33 pentru cei sub 18 ani, plus CHF 15 pe zi de spitalizare pentru adulți.
  - Ambulanța: 50% acoperit, maximum CHF 500 pe an. Salvarea aeriană și montană: 50%, maximum CHF 5.000 pe an. Stomatologia, în general, nu e acoperită.
  - [https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/european-health-insurance-card/how-use-card/switzerland-european-health-insurance-card_en, verificat 2026-12-14]

## A8. Țări unde plătești întâi și cum îți recuperezi banii

- **Franța:** la medic și la dentist „You will have to pay the doctor directly”. Rambursarea o ceri la CPAM-ul local, cu feuille de soins, chitanțe, rețete, EHIC sau CIP, IBAN și BIC. Se rambursează 70% pentru îngrijire non-spitalicească și 80% pentru spital. Se rețin 2 € pe consultație, 1 € pe cutia de medicament și 4 € pe transport. La spital se plătește un forfet de 23 € pe zi. [https://employment-social-affairs.ec.europa.eu/.../france-european-health-insurance-card_en, verificat 2026-12-14]
- **Elveția:** vezi A7.
- **Belgia:** InfoCons o dă ca exemplu de plată în avans (în `cercetare_asigurare.md`). Pagina EC pentru Belgia n-am deschis-o: NEVERIFICAT direct.
- **Procedura în România** (dacă n-ai recuperat banii pe loc). Sursa: [cardeuropean.ro FAQ, verificat 2026-12-14]
  - Dacă cardul sau CIP-ul n-au fost acceptate și îngrijirea era necesară: ceri rambursarea fie de la instituția din țara-gazdă (dacă legea ei permite), fie de la casa ta din România. Depui (tu, o rudă de gradul I, soțul/soția sau un împuternicit): **cerere tip, documente medicale, documente de plată** (sumă și dată).
  - Poți alege rambursarea la tarifele statului-gazdă sau la tarifele din România. Dacă statul-gazdă nu are tarife, se aplică automat cele din România.
  - Dacă îngrijirea nu era „necesară” (de exemplu, planificată) sau ai mers la privat, se aplică procedura de **asistență medicală transfrontalieră**: rambursare la tarifele din România, doar pentru servicii din pachetul de bază. Ai nevoie de cerere tip, documente medicale (bilet de internare, rețete, în copie) și documente de plată cu prețul separat pe fiecare serviciu. Procedura e valabilă **doar pentru statele UE**, fără Norvegia, Islanda, Liechtenstein, Elveția și Regatul Unit.
- **Termenul-limită pentru cererea de rambursare: NEVERIFICAT.** Nu apare pe cardeuropean.ro, nici în rezultatele găsite. Formularul (cererea tip) se ia de la casa județeană. În ghid scriem: „cere detaliile la casa ta și depune cât mai repede”.

---

# PARTEA B — PAȘAPORTUL

Din `cercetare_planificare.md` §1.3 sunt deja verificate: tariful de 265 lei din 01.08.2025, valabilitatea (3 ani sub 12 ani / 5 ani între 12 și 18 / 10 ani peste 18; temporarul 12 luni), programarea online. Mai jos completez golurile.

## B1. Cât durează (gol închis: e oficial)

- Pașaportul simplu electronic, termene oficiale. Sursa: [https://pasapoarte.mai.gov.ro/termen-de-eliberare-a-pasaportului-simplu-electronic, actualizat 29.10.2025, verificat 2026-12-14]
  - cerere depusă în țară, ridicare în țară: **până la 5 zile lucrătoare**. Poate fi și mai repede, dar în perioadele foarte aglomerate ajunge la **până la 10 zile lucrătoare**. Pagina trimite la media națională a săptămânii anterioare: https://pasapoarte.mai.gov.ro/informare-2/ (n-am deschis-o);
  - termenul legal general pentru cererile depuse în țară: 15 zile lucrătoare;
  - cerere depusă în țară, ridicare la o misiune din străinătate: 45 sau 60 de zile lucrătoare;
  - cerere la misiuni din UE: 45 de zile lucrătoare; din afara UE: 60 de zile lucrătoare.
- FAQ DGP: „termenul de eliberare a pașapoartelor simple electronice este de până la 5 zile lucrătoare”. [https://pasapoarte.mai.gov.ro/category/intrebari-frecvente/, verificat 2026-12-14]
- Exemplu real de sărbători (comunicat DGP nr. 24/23.12.2025): cerere depusă pe 23.12, pașaport eliberat pe 30.12; cerere pe 31.12, eliberat pe 09.01.2026. [https://pasapoarte.mai.gov.ro/comunicat-de-presa-nr-24-din-23-12-2025/, verificat 2026-12-14]
- Pașaportul temporar: „în termen de cel mult 3 zile lucrătoare de la data depunerii cererii”. [https://pasapoarte.mai.gov.ro/termen-de-eliberare-a-pasaportului-simplu-temporar, actualizat 02.07.2024, verificat 2026-12-14]
- Corectură pentru `cercetare_planificare.md`: termenul nu mai e „NEVERIFICAT”. Formulăm: oficial până la 5 zile lucrătoare (până la 10 în vârf de sezon), plus timpul până găsești programare.

## B2. Programare și unde depui

- Programare: https://hub.mai.gov.ro/epasapoarte/programari/harta. Status: https://hub.mai.gov.ro/epasapoarte/programari/verifica-pasaport/ [pasapoarte.mai.gov.ro, verificat 2026-12-14]
- Cererile „se depun, în țară, preponderent în baza programărilor online”. Fără programare, serviciul „analizează posibilitatea primirii cererii” dacă există intervale libere. [FAQ DGP, verificat 2026-12-14]
- Unde depui: FAQ DGP spune „la oricare serviciu public comunitar de paşapoarte”, deci **indiferent de domiciliu**. [FAQ DGP, verificat 2026-12-14] O pagină mai veche (actualizată 17.03.2021) încă vorbește de serviciul de la domiciliu/reședință „sau cel mai apropiat”. Prevalează FAQ-ul, care e mai nou. [https://pasapoarte.mai.gov.ro/depunerea-cererii-pentru-eliberare-pasaport-simplu-electronic, verificat 2026-12-14]
- Depunerea e personală: adulții vin ei înșiși, iar minorii trebuie să fie prezenți (B3).
- Copil fără CNP sau fără certificat transcris: programarea se poate face online „cu datele unuia dintre părinți”. La ghișeu e nevoie de certificat de naștere cu CNP, eliberat de autoritățile române. [FAQ DGP, verificat 2026-12-14]

## B3. Acte necesare

Sursa: [https://pasapoarte.mai.gov.ro/documente-necesare-pentru-pasaport-simplu-electronic/, actualizat 31.07.2025, verificat 2026-12-14]

- **Poza se face pe loc**: „La depunerea cererii, solicitantului i se preiau impresiunile digitale şi imaginea facială.” Pentru pașaportul electronic nu aduci poze. Copiii sub 12 ani sunt scutiți de amprente.
- **Adult:**
  - CI, CI provizorie sau buletin, valabile, în original. CI provizorie trebuie însoțită de certificatul de naștere în original;
  - dovada plății, în original sau tipărită/electronic, cu numărul tranzacției, numele, CNP-ul și suma;
  - pașaportul anterior, dacă există.
- **Minor sub 14 ani:**
  - certificatul de naștere al copilului, în original;
  - actul de identitate al părintelui sau părinților, în original;
  - dovada plății;
  - pașaportul anterior, dacă există;
  - **minorul trebuie să fie prezent.**
  - Cererea o depun **ambii părinți**, părintele cu custodie prin hotărâre definitivă, părintele supraviețuitor sau reprezentantul legal. **Dacă vine un singur părinte**, aduce, după caz:
    - procura specială sau declarația de acord a celuilalt părinte, autentificate la notar și emise după 01.01.2013;
    - hotărârea judecătorească de custodie sau de exercitare exclusivă a autorității părintești, ori ordonanța președințială;
    - hotărârea care suplinește acordul celuilalt părinte;
    - certificatul de deces al celuilalt părinte.
  - O declarație sau o procură se folosește pentru **un singur** pașaport. Actele din străinătate se apostilează sau se supralegalizează, după caz, și se traduc legalizat.
- **Minor între 14 și 18 ani:**
  - CI a minorului și certificatul de naștere, în original;
  - declarațiile de acord ale părinților, autentificate și emise după 01.01.2013. Pot fi date și în fața funcționarului de la ghișeu, cu actele părinților în original;
  - dovada plății;
  - pașaportul anterior, dacă există;
  - minorul depune **personal**.
  - Minorul căsătorit nu are nevoie de acordul părinților (aduce certificatul de căsătorie).
- **Dacă părinții nu se înțeleg**, pașaportul se eliberează doar după ce decide instanța.
- (Pentru călătoria efectivă a minorului cu un singur părinte sau cu alt adult, vezi `cercetare_planificare.md` §1.4: declarație notarială valabilă maximum 3 ani.)

## B4. Livrare acasă (gol închis)

- **Gratuit, prin curier, la orice adresă din România**, din **1 ianuarie 2025**. Opțiunea o alegi la depunerea cererii. Înainte livrarea costa 15 lei și se făcea doar la domiciliu. Costul pașaportului rămâne același. [comunicat DGP nr. 48 din 31.12.2024: https://pasapoarte.mai.gov.ro/comunicat-de-presa-nr-48-din-31-12-2024/, verificat 2026-12-14; confirmat de g4media 31.12.2024]
- Pagina de ridicare: pașaportul poate fi trimis „prin servicii de curierat, gratis, la orice adresă de pe teritoriul României”. Poți cere livrarea și după depunere, cu o cerere scrisă trimisă pe **e-mailul serviciului de pașapoarte** unde ai depus, cu datele de identificare, adresa și telefonul. Pentru livrare în străinătate: Departamentul Consular MAE, drco@mae.ro. [https://pasapoarte.mai.gov.ro/ridicarea-pasaportului-simplu-electronic, actualizat 03.01.2025, verificat 2026-12-14]
- Ridicare de la ghișeu: titularul, persoana care a depus cererea sau un împuternicit cu procură specială, cu act de identitate valabil (pentru copilul sub 14 ani și certificatul de naștere). Dacă n-ai act valabil, identitatea se stabilește pe baza pașaportului expirat de cel mult 6 luni. Pașapoartele neridicate se păstrează pe toată durata valabilității. FAQ: pașaportul se poate ridica, la cerere, de la **oricare** serviciu de pașapoarte. [aceeași pagină + FAQ DGP, verificat 2026-12-14]
- Pașaportul **temporar** livrat acasă gratuit: titlul profit.ro („De astăzi, pașaportul simplu temporar vine direct acasă, gratuit”) e NEVERIFICAT. Pagina oficială de ridicare a temporarului (din 17.03.2021) nu pomenește livrarea. Nu promitem asta în ghid.

## B5. Pașaportul temporar: lista oficială de situații

Sursa: [https://pasapoarte.mai.gov.ro/documente-necesare-pentru-pasaport-simplu-temporar, actualizat 02.07.2024, verificat 2026-12-14]
- „PAȘAPORTUL SIMPLU TEMPORAR NU SE ELIBEREAZĂ ÎN SCOPURI TURISTICE!”
- Se eliberează doar în trei situații:
  1. minorul pleacă la **studii, concursuri oficiale sau tratament medical urgent** și nu e timp pentru acordul celuilalt părinte (se cer și documente de la instituția de învățământ sau medicală, cu destinația și perioada);
  2. cetățeni români **aflați în străinătate fără document de călătorie valabil**, care declară că trebuie urgent să-și continue călătoria sau să-și regularizeze șederea;
  3. **situații obiective și urgente** care cer prezența persoanei în alt stat, când nu e timp pentru pașaportul electronic sau când acesta e depus pentru viză. Situațiile urgente le exclud explicit pe cele bazate doar pe turism.
- Acte: aceleași ca la electronic, plus **2 fotografii color identice de 3,5 × 4,5 cm, doar dacă titularul nu e prezent** la depunere.
- Termen: cel mult 3 zile lucrătoare (B1). Valabilitate: 12 luni (în `cercetare_planificare.md`). Cost: același, 265 lei.
- **Capcană:** unele țări nu recunosc pașaportul temporar. Exemplu oficial: Emiratele Arabe Unite. MAE: „Pașaportul temporar românesc nu este recunoscut de autoritățile statului”. [https://www.mae.ro/travel-conditions/3693, actualizat 01.02.2024, verificat 2026-12-14] Turcia îl acceptă. [https://www.mae.ro/travel-conditions/3753, verificat 2026-12-14]

## B6. Copiii sub 12 ani

- Valabilitate 3 ani (în `cercetare_planificare.md`). Fără amprente sub 12 ani; poza se face pe loc. Copilul trebuie să fie prezent. [DGP, documente necesare, verificat 2026-12-14]
- Pentru copiii peste 14 ani există și varianta CI în UE (§1.4 din planificare). Certificatul de naștere nu e document de călătorie.

## B7. Pașaport pierdut sau furat

- **În țară:** declari personal pierderea la orice serviciu de pașapoarte sau la DGP. Furtul îl declari întâi la poliție și ceri o adeverință. Pașapoartele declarate pierdute, distruse sau furate sunt „nule de drept” și sunt trecute în SIS. Dacă le găsești, nu mai ai voie să le folosești și le predai. Un pașaport nou se eliberează doar dacă ai declarat pierderea. [https://pasapoarte.mai.gov.ro/pasaport-simplu-electronic-declarat-pierdut/, actualizat 02.07.2024; FAQ DGP nr. 19, verificat 2026-12-14]
- **În străinătate: titlul de călătorie de la ambasadă sau consulat** (exemplu oficial: Consulatul General al României la Londra). Sursa: [https://cglondra.mae.ro/node/271, verificat 2026-12-14]
  - e valabil **30 de zile de la emitere și NUMAI pentru călătoria spre România**. Nu se prelungește și își încetează valabilitatea la intrarea în țară;
  - e **gratuit** și se eliberează **în aceeași zi**. Programarea se face pe econsulat.ro (gratuit). Fără programare, se primește dacă dovedești călătoria spre România în 7 zile (bilet sau rezervare);
  - acte: actele expirate, dacă le ai, sau orice act cu poză (permis, carnet de alegător etc.) ori măcar CNP-ul, plus o declarație de pierdere completată la consulat;
  - minori: certificatul de naștere și **prezența ambilor părinți**, sau hotărâre judecătorească, declarație notarială ori certificat de deces;
  - avertisment: nu apela la intermediari care pretind că lucrează cu consulatul.
  - Variații între consulate: Barcelona și Almería scriu „30 de zile consecutive utilizabile în 6 luni”, iar Washington spune că procedura poate dura până la 30 de zile. [rezultate de căutare pe *.mae.ro/node/271, verificat 2026-12-14] În ghid: „verifică pagina consulatului din țara în care ești”.
- Pașii recomandați (poliția locală mai întâi, apoi consulatul) sunt preluați de presă din recomandările MAE (digi24, alba24). Pagina centrală mae.ro cu acești pași n-am deschis-o, deci formularea exactă e NEVERIFICATĂ.

## B8. Valabilitatea rămasă cerută de țări (pagini oficiale MAE)

| Țară | Valabilitate minimă la intrare | Alte note | Sursa |
|---|---|---|---|
| Egipt | **6 luni** de la intrare | viză obligatorie: la aeroport (30 USD) sau e-Visa, cerută cu minimum 7 zile înainte; buletinul nu e acceptat | https://www.mae.ro/travel-conditions/3691, actualizat iulie 2026 |
| Thailanda | **6 luni** de la intrare | din 15.09.2026: fără viză **până la 30 de zile** (turism sau afaceri), nu 60 | https://www.mae.ro/travel-conditions/3751, actualizat septembrie 2026 |
| Emiratele Arabe Unite | **6 luni** de la intrare | fără viză, 90 de zile în orice perioadă de 180; **pașaportul temporar nu e recunoscut** | https://www.mae.ro/travel-conditions/3693, actualizat 01.02.2024 |
| Turcia | **150 de zile** la intrare și o pagină liberă | intrare și cu CI valabilă (din 21.05.2024); pașaportul temporar e acceptat | https://www.mae.ro/travel-conditions/3753, actualizat noiembrie 2025 |
| SUA | pașaport „valabil” (fără durată precizată) | pagina MAE, actualizată 09.05.2025, spune că intrarea se face „numai în baza unei vize valabile”. Trebuie corelat cu `cercetare_planificare.md` §1.7 (ESTA/VWP) înainte de publicare | https://www.mae.ro/travel-conditions/3749 |

(Toate verificate 2026-12-14. Lista țărilor: https://www.mae.ro/travel-conditions.)
- Regula practică pentru ghid: dacă pașaportul expiră în mai puțin de 6 luni de la data întoarcerii, reînnoiește-l înainte. Exemplele de mai sus arată de ce.

## B9. Cost și plată (completare)

- 265 lei, contravaloare unică din 01.08.2025 (în `cercetare_planificare.md`). Aceeași sumă pentru electronic și temporar. [https://pasapoarte.mai.gov.ro/tarife-2/, actualizat 31.07.2025, verificat 2026-12-14]
- **Unde plătești** (din 07.09.2020): „la casieriile unităţilor CEC Bank, precum şi la staţiile de plată Selfpay ale CEC Bank” și „online, exclusiv prin platforma de plăţi virtuale Ghiseul.ro”. **Plata cu cardul la ghișeul de pașapoarte, la Poștă sau prin transfer bancar nu apare pe pagina oficială.** [aceeași pagină, verificat 2026-12-14]
- Chitanțele emise înainte de 01.08.2025 rămân valabile.
- La misiunile din străinătate se aplică taxele consulare din Legea 198/2008, care sunt altele.

---

## Rămase NEVERIFICAT (de reluat înainte de publicare)

1. Atribuirea exactă a art. 330 alin. (2) din Legea 95/2006 către Legea 163/2025: textul e confirmat, legătura cu legea doar din presa juridică. Ideal: legislatie.just.ro pentru L 163/2025.
2. Lista oficială de documente doveditoare pe categorii (pensionar, șomer, PFA, copil) pentru CEASS: paginile CAS cu această listă dau 404 sau „Not Found”. Ce e sigur: formularul online cere obligatoriu doar actul de identitate (excepție AOPSNAJ).
3. Studenții în alt stat UE și CEASS doar cu bursă de stat: nu de publicat.
4. Termenul-limită și formularul pentru cererea de rambursare la casa din România.
5. Costul duplicatului CEASS (8,33 sau 9,77 lei, surse vechi).
6. Pagina EC pentru Belgia (plata în avans).
7. Livrarea gratuită acasă a pașaportului **temporar**.
8. Media națională actuală a termenului de eliberare (https://pasapoarte.mai.gov.ro/informare-2/, nedeschisă).
9. SUA: pagina MAE (05.2025) spune „doar cu viză”; trebuie corelat cu §1.7 din planificare.
10. Interfața siui.casan.ro/asigurati/ (câmpurile exacte): descrisă doar din presă.
