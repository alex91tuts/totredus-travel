# Instrucțiuni pentru agenții care rescriu obiective (TopLocuri.ro)

Repo: `C:\Users\alexp\apps\totredus-travel`. Scrii în română. Primești 1–3 obiective și le faci pe rând, complet, unul după altul.

## Ce citești întâi
1. `C:\Users\alexp\.claude\skills\toplocuri-writer\atractii.md`: rețeta. Are prioritate.
2. `C:\Users\alexp\.claude\skills\toplocuri-writer\SKILL.md`: doar „Pasul 3. Poze”, „Pasul 4. Componente”, „Linkuri spre parteneri” și „Română”.
3. Modelul: `content/posts/ro/cehia/praga/statuia-lui-franz-kafka-praga.mdx`. Copiezi nivelul, NU structura, titlurile sau glumele.
4. Fișa veche (coloana „Fișier”): frontmatter-ul și linkurile interne. Textul ei are greșeli, nu te baza pe el.

## Unde scrii
- Articolul complet (frontmatter + text) în `strategie/ciorne-obiective/<slug>.mdx`. **NU modifici fișierul din `content/`**: articolul se publică în altă zi.
- Pozele în `public/images/travel/<oras>/<slug-scurt>/`.
- La final: `python -X utf8 scripts/data-actualizare.py strategie/ciorne-obiective/<slug>.mdx`. `date` original rămâne neatins.
- Fișiere temporare doar în folderul scratch, cu slug-ul în nume.

## Interzis
- Build, deploy, git (commit, checkout, push), pornit servere. Nu atingi coada, jurnalul, lock-ul, scripturile, componentele sau alte articole.
- Fapte inventate. Ce nu poți confirma nu intră. „Am fost / am stat / nu am fost”, „am verificat”, „conform site-ului oficial”, „în acest articol”, „poze cu licență”.
- Cuvinte de reclamă și tipare de text generat: „o experiență de neuitat”, „o adevărată bijuterie”, „nu e doar X, ci Y”, „fie că… fie că…”, „perlă”, „Descoperă”, concluzii moralizatoare la final de paragraf.
- Formulări care îmbătrânesc repede, dacă nu au dată. Articolul poate ieși și peste două luni: fără „săptămâna aceasta”, „acum câteva zile”, fără evenimente care vor fi trecut. Nu lega textul de ediția din anul acesta a unui eveniment și nici de lucrări „din primăvara lui 2027”: spune ce se întâmplă de obicei.

- **Nicio dată de verificare**: fără `preturi-verificate`, fără „prețuri din 2026”, „verificat în decembrie”, „la data scrierii”. Prețul se scrie simplu. Din cardurile de hotel scoți punctele cu preț pe lună („în jur de 119 € pe noapte în martie 2027”). Anii din istoria locului rămân.

## Tehnic
- Fapte: WebSearch, WebFetch sau curl. Oficial pentru program și prețuri. Wikipedia prin API, cu User-Agent `TopLocuriBot/1.0`.
- Poze: `python -X utf8 scripts/commons-foto.py cauta|cat|ia` (așteaptă singur între cereri; la 429 aștepți un minut). Faci o planșă cu PIL și te uiți la ea cu Read înainte să alegi. Ștergi pozele pe care le-ai descărcat și nu le folosești.
- Pozele: orizontale 1300 px, verticale 800–900 px, sub ~250 KB.
- Oferte: caută întâi cardurile gata făcute în `content/posts/ro` (`grep -rh "tur.html" | grep -i <oras>`, hotelurile din `cazare-<oras>.mdx`). Pagini noi de parteneri: doar dacă locul le cere, prin WebSearch și browserul integrat, o pagină odată. La 429 sau „Just a moment” te oprești; nu ocolești verificarea. Un card fără notă sau poză confirmată rămâne fără ele.
- Linkuri interne: verifică fiecare slug (`find content/posts/ro -name "<slug>.mdx"`). Hoteluri: distanța pe jos calculată din coordonate.

## Limbă
`python C:/Users/alexp/apps/totredus-next/scripts/verifica-romana.py <ciorna>`, apoi recitești tu tot articolul ca un corector străin de text, după `C:\Users\alexp\apps\totredus-next\content-plans\_CORECTOR_LIMBA.md`: propoziții care sună traduse, dezacorduri, repetiții, contradicții între secțiuni, cifre care nu se potrivesc.

## Verificare înainte să termini
- 1.300–1.800 de cuvinte (fără carduri), 8–11 poze (minimum 5), toate în `wikimediaPhotos` și existente pe disc.
- Titlurile H2 sunt ale locului și diferă de la un articol la altul.
- Titlul articolului (`title`) spune ceva propriu locului: fără formule repetate („bilete, program și ce vezi”, „ghid complet pentru…”). Verifici cu `python -X utf8 scripts/verifica-titluri.py strategie/ciorne-obiective/<slug>.mdx`; dacă scrie SCHIMBĂ, îl rescrii.
- Nu scrii în text că lipsesc poze cu locul sau că pozele sunt din altă parte ca explicație generală; legenda spune doar ce se vede și unde.
- `{% include contacte-atractie.html %}` la început; include-urile pe un singur rând; `## Întrebări frecvente` cu `###`.
- YAML valid (`python -c "import yaml"` pe frontmatter).

## Raport (maximum 8 rânduri pe obiectiv)
slug; cuvinte; poze; oferte; greșelile găsite în fișa veche; ce n-ai putut confirma; dacă locul e închis sau dublat de altă pagină (atunci NU scrii, doar raportezi).

## Fișiere temporare

Folderul temporar e comun cu alți agenți care lucrează în același timp. Pune-ți scripturile într-un subfolder propriu, cu numele primului tău obiectiv, ca să nu le suprascrii pe ale altora.

## Fără interogări plătite

Nu folosi DataForSEO (`dfs.py`, `kw.py`): fiecare interogare costă. Păstrezi `keyword` din fișa veche sau îl alegi după cum se numește locul de obicei.

## Hoteluri: nu repeta aceleași două peste tot

Înainte să alegi hotelurile, vezi ce apare deja în ciorne: `grep -ho "hotel.html.*nume=\"[^\"]*" strategie/ciorne-obiective/*.mdx | grep -o "nume=.*" | sort | uniq -c | sort -rn`. Dintre cele potrivite ca distanță, alege-le pe cele mai puțin folosite. Hotel Josef (Praga) apare deja prea des.

Nu suprascrie poze existente în `public/`: dacă numele e ocupat, alegi altul.
