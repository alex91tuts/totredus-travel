"""Caută și descarcă fotografii de pe Wikimedia Commons, cu licența și autorul verificate.

  python scripts/commons-foto.py cauta "Trastevere Rome" [n]
      listează candidați (de preferat Quality/Featured images), cu licență, dimensiuni și dată
  python scripts/commons-foto.py ia "File:Nume.jpg" <folder> <nume> "<alt în română>" [latime]
      descarcă la public/images/travel/<folder>/<nume>.webp (lățime implicită 1600)
      și tipărește blocul YAML pentru `wikimediaPhotos` + tagul <img> pentru articol

  python scripts/commons-foto.py plansa <iesire.jpg> "File:A.jpg" "File:B.jpg" …
      planșă de control cu până la 32 de miniaturi numerotate (te uiți la ea înainte de `ia`)

Acceptă doar licențele pe care site-ul le poate afișa (vezi lib/travelPhotos.ts).
"""
import io, json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path
from PIL import Image

API = 'https://commons.wikimedia.org/w/api.php'
UA = {'User-Agent': 'TopLocuriPhotoBot/1.0 (https://toplocuri.ro/contact)'}
ROOT = Path(__file__).resolve().parent.parent
LICENTE = {
    'CC BY-SA 4.0', 'CC BY-SA 3.0', 'CC BY-SA 2.0', 'CC BY 4.0', 'CC BY 3.0', 'CC BY 2.0',
    'CC BY-SA 3.0 RO', 'CC0 1.0',
}
ALIAS = {'CC0': 'CC0 1.0', 'Public domain': None, 'PD': None,
         'CC BY-SA 3.0 ro': 'CC BY-SA 3.0 RO'}


FRANA = ROOT / 'strategie/date/.commons-frana'


def deschide(req, timeout=60):
    """Un singur client Commons pe toată mașina: minimum 1,3 s între cereri, cu reluare la 429."""
    import os, urllib.error
    for incercare in range(6):
        while True:
            try:
                os.close(os.open(str(FRANA) + '.lock', os.O_CREAT | os.O_EXCL)); break
            except (FileExistsError, PermissionError):
                try:
                    if time.time() - os.path.getmtime(str(FRANA) + '.lock') > 30: os.unlink(str(FRANA) + '.lock')
                except OSError: pass
                time.sleep(.2)
        try:
            ultima = FRANA.stat().st_mtime if FRANA.exists() else 0
            time.sleep(max(0, min(1.3, 1.3 - (time.time() - ultima))))
            FRANA.touch()
        finally:
            try: os.unlink(str(FRANA) + '.lock')
            except OSError: pass
        try:
            return urllib.request.urlopen(req, timeout=timeout)
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or incercare == 5: raise
            time.sleep(15 * (incercare + 1))


def plansa(iesire, titluri):
    """Planșă de control: miniaturi numerotate ale fișierelor Commons date."""
    from PIL import ImageDraw
    pag = {}
    for i in range(0, len(titluri), 40):
        for x in info(titluri[i:i + 40], 330): pag[x['title']] = x
    ok = [x for x in pag.values() if x.get('imageinfo') and x['imageinfo'][0].get('thumburl')][:32]
    s = Image.new('RGB', (8 * 300, 360 * ((len(ok) + 7) // 8)), 'white')
    for i, x in enumerate(ok):
        ii = x['imageinfo'][0]
        print(i, x['title'], f"{ii['width']}x{ii['height']}", licenta(ii['extmetadata']) or 'LICENȚĂ NEPERMISĂ')
        try:
            im = Image.open(io.BytesIO(deschide(urllib.request.Request(ii['thumburl'], headers=UA)).read())).convert('RGB')
            im.thumbnail((294, 336)); s.paste(im, (i % 8 * 300, i // 8 * 360 + 20))
        except Exception as e: print('   ', e)
        ImageDraw.Draw(s).text((i % 8 * 300 + 4, i // 8 * 360 + 4), str(i), fill='red')
    s.save(iesire, quality=80)


def api(params):
    params = {**params, 'format': 'json', 'formatversion': '2'}
    req = urllib.request.Request(API + '?' + urllib.parse.urlencode(params), headers=UA)
    for pauza in (2, 5, 10, 20, 0):
        d = json.load(deschide(req, 60))
        if 'error' not in d:
            return d
        if not pauza:
            sys.exit(f"Commons: {d['error'].get('info')}")
        time.sleep(pauza)


def text(html):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', html or '')).strip()


def licenta(meta):
    name = text(meta.get('LicenseShortName', {}).get('value'))
    name = ALIAS.get(name, name)
    return name if name in LICENTE else None


def info(titles, width=1600):
    d = api({'action': 'query', 'titles': '|'.join(titles), 'prop': 'imageinfo',
             'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': width})
    return d['query']['pages']


def cauta(q, n=12):
    out = []
    for extra in (' incategory:Featured_pictures_on_Wikimedia_Commons', ' incategory:Quality_images', ''):
        d = api({'action': 'query', 'list': 'search', 'srsearch': q + extra, 'srnamespace': 6, 'srlimit': n})
        out += [r['title'] for r in d['query']['search'] if r['title'] not in out]
        if len(out) >= n:
            break
    for p in info(out[:n * 2]):
        ii = (p.get('imageinfo') or [{}])[0]
        m = ii.get('extmetadata', {})
        lic = licenta(m)
        if not lic or ii.get('mime') not in ('image/jpeg', 'image/png') or ii.get('width', 0) < 1200:
            continue
        data = text(m.get('DateTimeOriginal', {}).get('value'))[:10]
        print(f"{p['title']}\n    {ii['width']}x{ii['height']} | {lic} | {text(m.get('Artist', {}).get('value'))[:40]} | {data}"
              f" | {text(m.get('ImageDescription', {}).get('value'))[:110]}")


def categorie(cat, n=40):
    """Fișierele dintr-o categorie Commons (nu depinde de motorul de căutare, care e des „too busy”)."""
    d = api({'action': 'query', 'list': 'categorymembers', 'cmtitle': 'Category:' + cat.removeprefix('Category:'),
             'cmtype': 'file|subcat', 'cmlimit': 200})
    membri = d['query']['categorymembers']
    subcat = [m['title'] for m in membri if m['ns'] == 14]
    files = [m['title'] for m in membri if m['ns'] == 6]
    if subcat:
        print('# subcategorii:', ' | '.join(s.removeprefix('Category:') for s in subcat[:25]))
    for i in range(0, min(len(files), n), 40):
        for p in info(files[i:i + 40]):
            ii = (p.get('imageinfo') or [{}])[0]
            m = ii.get('extmetadata', {})
            lic = licenta(m)
            if not lic or ii.get('mime') not in ('image/jpeg', 'image/png') or ii.get('width', 0) < 1200:
                continue
            data = text(m.get('DateTimeOriginal', {}).get('value'))[:10]
            print(f"{p['title']}\n    {ii['width']}x{ii['height']} | {lic} | {text(m.get('Artist', {}).get('value'))[:40]} | {data}")


def ia(title, folder, nume, alt, width=1600):
    p = info([title], width)[0]
    ii = p['imageinfo'][0]
    m = ii['extmetadata']
    lic = licenta(m)
    if not lic:
        sys.exit(f'Licență neacceptată: {m.get("LicenseShortName", {}).get("value")}')
    autor = text(m.get('Artist', {}).get('value')) or 'Autor necunoscut'
    autor = re.sub(r'\s*\(talk\)|\s*/\s*Wikimedia Commons', '', autor)[:80]
    req = urllib.request.Request(ii['thumburl'], headers=UA)
    img = Image.open(io.BytesIO(deschide(req, 120).read())).convert('RGB')
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    dest = ROOT / 'public' / 'images' / 'travel' / folder / f'{nume}.webp'
    dest.parent.mkdir(parents=True, exist_ok=True)
    for q in (80, 74, 68, 60):
        img.save(dest, 'WEBP', quality=q, method=6)
        if dest.stat().st_size < 250_000: break
    page = 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(p['title'].replace(' ', '_'), safe=':()_,-.')
    src = f'/images/travel/{folder}/{nume}.webp'
    an = text(m.get('DateTimeOriginal', {}).get('value'))[:4]
    schimbari = (f'Fotografie din {an}. ' if an.isdigit() else '') + 'Redimensionare și conversie WebP.'
    print(f'''  - src: "{src}"
    alt: "{alt}"
    author: "{autor.replace('"', "'")}"
    authorUrl: "{page}#Summary"
    sourceUrl: "{page}"
    license: "{lic}"
    changes: "{schimbari}"''')
    print(f'<img src="{src}" width="{img.width}" height="{img.height}" loading="lazy" alt="{alt}">')
    print(f'# {dest.stat().st_size // 1024} KB')


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['cauta']:
        cauta(a[1], int(a[2]) if len(a) > 2 else 12)
    elif a[:1] == ['cat']:
        categorie(a[1], int(a[2]) if len(a) > 2 else 40)
    elif a[:1] == ['plansa'] and len(a) > 2:
        plansa(a[1], a[2:])
    elif a[:1] == ['ia'] and len(a) >= 5:
        ia(a[1], a[2], a[3], a[4], int(a[5]) if len(a) > 5 else 1600)
    else:
        sys.exit(__doc__)
