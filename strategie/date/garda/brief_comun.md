# Brief comun: articolele despre Lacul Garda (20.12.2026)

Proiect: C:\Users\alexp\apps\totredus-travel (TopLocuri.ro). Folosește skill-ul `toplocuri-writer` (citește SKILL.md și rețeta potrivită: obiective.md). Model de structură: content/posts/ro/obiective-turistice-roma.mdx. Articolele noi merg în content/posts/ro/<slug>.mdx.

## Ce e nou la aceste articole: sunt din călătoria autorilor
Autorii site-ului sunt **Alex și Mariana** (frontmatter `author: "Alex și Mariana"`, `author-link: "alex-si-mariana"`). Au fost la Lacul Garda în **12–15 iulie 2025**, cu copilul lor. Articolul e scris la persoana I plural („am fost”, „am stat”), DAR doar cu faptele de mai jos. Nu inventa impresii, păreri, prețuri plătite, restaurante, cozi sau întâmplări. Nu pomeni copilul pe nume. Unde nu știm, scrii informația verificată din cercetare, la persoana a II-a („poți”, „merită să rezervi”), ca în celelalte ghiduri.

Fapte sigure (din pozele lor și din ce a scris Alex):
- Au zburat la **Bergamo** și au mers cu autobuzul până la lac. Au stat în **Peschiera del Garda** (nu numi cazarea).
- 12.07 seara: plimbare prin Peschiera, pe canale și pe lângă fortificații, apus pe lac, pizza.
- 13.07: dimineața la **Parco Natura Viva** (zoo pe jos + safari cu mașina), după-amiaza la **Sirmione**, în **Castelul Scaligero** (au urcat în turn, pozele de sus sunt din turn, pe la 17:00–18:00).
- 14.07: o zi la **Gardaland**.
- 15.07: au închiriat o mașină electrică în car sharing **E-Vai** ca să facă turul lacului: o plajă lângă **Riva del Garda** (cu iarbă, pietre și munți abrupți în spate; numele plajei nu îl știm, nu-l inventa: scrie „o plajă cu iarbă de lângă Riva”) și **Bardolino** (plaja, faleza, biserica din poze). Seara înapoi în Peschiera.

## Pozele lor (toate în public/images/travel/lacul-garda/noi/, deja WebP, fără GPS)
Folosește-le în `<figure>` cu `<img src=... alt=... width=... height=... loading="lazy">` și `<figcaption>` care spune ce se vede și „Foto: Alex și Mariana, iulie 2025”. NU le pune în `wikimediaPhotos` (acolo intră doar poze Commons). Dimensiuni: orizontale 1600×1200 (unele 1400×1050), verticale 1000×1333 sau 900×1200 (citește dimensiunea reală cu PIL înainte să scrii width/height).
- sirmione-00: Sirmione văzut din turnul castelului, cu peninsula și lacul (vertical)
- sirmione-02: zidurile castelului care intră în lac, văzute de sus (vertical)
- sirmione-06: darsena (portul fortificat) a castelului, cu zidurile în apă (vertical)
- sirmione-22: Mariana la o fereastră a zidului, cu darsena în fundal (DEMONSTRAȚIE, poză cu autorii)
- sirmione-26: darsena castelului, panoramă (orizontal)
- sirmione-29: curtea interioară a castelului (orizontal)
- sirmione-32: intrarea în castel, cu palmieri (vertical)
- sirmione-34: castelul și șanțul cu apă, de pe stradă (vertical)
- sirmione-40: turnurile castelului de pe stradă (vertical)
- sirmione-45: Sirmione văzut de departe, de pe malul cu pietre (vertical)
- peschiera-07: apus pe lac la Peschiera (orizontal)
- peschiera-10, peschiera-11: canalul cu bărci din centrul Peschierei (verticale)
- peschiera-13: pizza (orizontal)
- peschiera-14: piață din centrul vechi, cu biserică (vertical)
- peschiera-18: canalul și zidurile văzute de sus (vertical)
- peschiera-20: Mariana pe zidurile fortificației (DEMONSTRAȚIE)
- peschiera-22: bastion venețian cu apă la bază (vertical)
- peschiera-23: Porta Verona (orizontal)
- peschiera-24: canalul cu flori pe parapet (vertical)
- bardolino-02: plaja și faleza din Bardolino (orizontal)
- bardolino-07: selfie Alex și Mariana pe plaja din Bardolino (DEMONSTRAȚIE)
- bardolino-08: hidrobicicletele și pontonul (orizontal)
- bardolino-10: biserica romanică de lângă drum (vertical; verifică numele în cercetare, probabil San Severo; dacă nu e sigur, nu o numi)
- riva-09: plaja cu iarbă și munții de lângă Riva (orizontal)
- gardaland-00, gardaland-01: aleile parcului, zona cu clădiri tematice (orizontale)
- gardaland-15: zona cu turnul și depozitul de rucsaci (vertical)
- gardaland-16: un montagne russe cu bucle (vertical, 1000×1778)
- naturaviva-03, -04: leii albi (orizontale)
- naturaviva-14: antilope în zona pe jos (vertical)
- naturaviva-17: animale sub un adăpost din lemn (vertical)
- naturaviva-24: antilope gnu (vertical)
- naturaviva-25: savana din safari, cu antilope (orizontal)
- naturaviva-27: girafă (vertical)
- naturaviva-30: girafa și antilopele albe (vertical)
- naturaviva-34: vitele Ankole cu coarne uriașe (orizontal)
Folosește cel mult 2 dintre cele 3 poze DEMONSTRAȚIE în total pe ambele articole: bardolino-07 în articolul despre lac; sirmione-22 sau peschiera-20 doar dacă intră natural.

## Fapte
Toate prețurile, programele și regulile vin din strategie/date/garda/cercetare_garda.md (sursele oficiale sunt marcate acolo). Respectă secțiunea „NEVERIFICAT / LIPSĂ”: ce e acolo nu apare ca fapt. Zborurile directe spre Verona din România nu există acum: spune că zborurile din România aterizează la Bergamo (Orio al Serio) și Milano Malpensa / Treviso, cu formulări care nu se învechesc ușor („în 2026 au zboruri directe spre Bergamo orașele…”).

## Reguli de scriere (Alex, obligatorii)
- Intro evergreen despre loc (ce e Lacul Garda, de ce merită), nu despre cum am lucrat. Nicio frază de metodă („am verificat pe site-urile oficiale”, „consensul ghidurilor”, „la data verificării”). Data prețurilor e deja afișată sus din `preturi-verificate`.
- Nu explica cum se folosește Booking („filtrează după notă”, „compară prețurile”). Butoanele `cta.html` au texte scurte și concrete.
- Română corectă, fără calcuri, diacritice cu virgulă. După scriere: `python C:/Users/alexp/apps/totredus-next/scripts/verifica-romana.py content/posts/ro/<slug>.mdx`.
- Componentele: `afiliere.html` după intro, `raspuns.html` „Pe scurt”, tabele scurte, `cta.html` maxim una pe secțiune, `## Întrebări frecvente` cu `###` întrebări. Includ-urile pe un singur rând, fără ghilimele duble în valori.
- Linkuri spre parteneri: normale (getyourguide.com, booking.com etc.), fără parametri; verifică slug-urile. Booking pentru o zonă: `https://www.booking.com/region/it/lake-garda.ro.html` sau pagini de oraș `https://www.booking.com/city/it/peschiera-del-garda.ro.html` (verifică cu curl/WebSearch că există).
- Poze Commons doar pentru locurile unde n-au fost (Limone, Malcesine, Riva centru, Vittoriale etc.), cu scripts/commons-foto.py (vezi skill) și intrări în `wikimediaPhotos`. Coperta (`image:`) = o poză de-a lor orizontală.
- Frontmatter: date "2026-12-20", preturi-verificate "2026-12-20", plus câmpul nou `calatorie: "iulie 2025"` (marchează articolul ca scris din călătoria autorilor).
- NU face build, deploy sau commit. Doar scrii fișierul și rulezi verifica-romana. La final raportezi slug-ul, numărul de cuvinte, pozele folosite și orice fapt pe care nu l-ai putut susține.
