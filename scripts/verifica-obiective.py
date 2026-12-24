"""Control automat pentru ciornele de obiective: lungime, poze, linkuri, date interzise, titluri repetate.
  python -X utf8 scripts/verifica-obiective.py [slug …]"""
import re, sys, glob, os, collections, yaml
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
slugs = {os.path.basename(f)[:-4] for f in glob.glob('content/posts/ro/**/*.mdx', recursive=True)}
orase = {re.sub(r'\W+', '-', d) for d in ['praga', 'bucuresti', 'cehia', 'romania', 'cesky-krumlov', 'piatra-neamt', 'about', 'destinations']}
F = sorted(glob.glob('strategie/ciorne-obiective/*.mdx')); slugs |= {os.path.basename(f)[:-4] for f in F}; h2 = collections.defaultdict(list); T = {}
for f in F:
    s = open(f, encoding='utf-8').read(); T[os.path.basename(f)[:-4]] = s
    for h in re.findall(r'^## (.+)$', s, re.M): h2[h.strip()].append(os.path.basename(f)[:-4])
COMUNE = {'Întrebări frecvente', 'Cum ajungi', 'Unde stai aproape'}
RAU = r'verificat[eă]? (?:în|la)|la data scrierii|am verificat|conform site|în acest articol|poze cu licență|de neuitat|bijuteri|Descoper[ăi]\b|am fost|am stat|pe noapte în \w+ 20\d\d|prețuri(?:le)? din 20\d\d'
for sl, s in T.items():
    if sys.argv[1:] and sl not in sys.argv[1:]: continue
    e = []; cap, corp = s[4:].split('\n---', 1)
    try: y = yaml.safe_load(cap)
    except Exception as x: print(sl, 'YAML', x); continue
    n = len(re.findall(r"[^\W_]+(?:-[^\W_]+)*", re.sub(r'\{%.*?%\}|\]\([^)]*\)|<[^>]+>', '', corp)))
    ph = {p['src'] for p in y.get('wikimediaPhotos') or []}; img = set(re.findall(r'<img[^>]*src="([^"]+)"', corp))
    if not (690 if sl.startswith(('statuia-','amfiteatrul-', 'monumentul-lupoaica-', 'gradina-publica-', 'casa-memoriala-alexandru-vlahuta', 'muzeul-vivant-', 'coloana-ciumei', 'fantana-', 'muzeul-ferestroika', 'monumentul-eroilor-aerului', 'memorialul-jan-palach', 'mina-de-grafit', 'moara-', 'hotelul-ruze', 'parcul-mestsky', 'casele-latran', 'casa-echitatiei', 'lavka', 'strada-siroka', 'vitkuv', 'gradina-seminarului', 'centrul-de-informare', 'galeri', 'muzeul-legendelor', 'muzeul-kgb', 'curtea-t', 'centrul-de-arta-contemporana-dox', 'manifesto', 'muzeul-national-al-filmului', 'nov', 'strada-celetn', 'biserica-sfantul-iost', 'muzeul-comertului', 'muzeul-3d', 'muzeul-de-ceara', 'muzeul-torturii', 'muzeul-motocicletelor', 'casa-basmelor', 'zidul-foamei', 'gradina-vrtba')) else 950) <= n <= 1950: e.append(f'{n} cuvinte')
    if len(ph) < 5: e.append(f'{len(ph)} poze')
    if img - ph: e.append(f'poze fără atribuire: {img - ph}')
    for p in ph | img | {y.get('image', '')}:
        if not os.path.isfile('public' + p): e.append('lipsește ' + p)
    if 'preturi-verificate' in cap: e.append('preturi-verificate')
    if y.get('layout') != 'travel-attraction' or y.get('cat') != 'atractie': e.append('layout/cat')
    if not 110 <= len(y.get('description', '')) <= 175: e.append(f"description {len(y.get('description', ''))}")
    for l in set(re.findall(r'\]\(/([^)#?]*)', corp)):
        if l not in slugs and l not in orase: e.append('link /' + l)
    for m in re.findall(RAU, corp, re.I): e.append('expresie: ' + m)
    if 'contacte-atractie.html' not in corp or '## Întrebări frecvente' not in corp: e.append('contacte/FAQ')
    for h in re.findall(r'^## (.+)$', s, re.M):
        if len(h2[h.strip()]) > 1 and h.strip() not in COMUNE: e.append(f'H2 repetat „{h}”')
    print(f'{sl}: {n} cuvinte, {len(ph)} poze,', 'OK' if not e else e)
