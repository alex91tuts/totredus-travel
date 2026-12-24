"""Publică 4–5 obiective pe zi din strategie/COADA_OBIECTIVE.md (cerința lui Alex, 23.12.2026).

  python -X utf8 scripts/publica-obiective.py            # ia primele 4–5 rânduri ✍ (scrise), publică
  python -X utf8 scripts/publica-obiective.py --toate    # toată coada odată (acordul lui Alex, 24.12.2026)
  python -X utf8 scripts/publica-obiective.py --test     # doar build și verificări, pe toate ciornele, fără publicare
  python -X utf8 scripts/publica-obiective.py --stare SLUG "✍"   # schimbă starea unui rând
  python -X utf8 scripts/publica-obiective.py --sumar

Ciornele stau în strategie/ciorne-obiective/<slug>.mdx. Stări: ☐ de făcut, ◐ în lucru, ✍ scris, ✅ publicat, ⚠ de hotărât.
"""
import concurrent.futures as cf, datetime as dt, os, random, re, shutil, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
R = Path(__file__).resolve().parent.parent
os.chdir(R)
COADA = R / 'strategie/COADA_OBIECTIVE.md'
CIORNE = R / 'strategie/ciorne-obiective'
LOCK = R / 'strategie/.lock-rescriere'
JURNAL = R / 'strategie/JURNAL_RESCRIERI.md'
AZI = dt.date.today().strftime('%d.%m.%Y')

def randuri():
    for l in COADA.read_text(encoding='utf-8').splitlines():
        c = [x.strip() for x in l.split('|')]
        if len(c) >= 9 and c[1].isdigit():
            yield dict(nr=int(c[1]), stare=c[2], slug=c[3], nume=c[4], oras=c[5], fisier=c[7])

def stare(slug, noua):
    t = COADA.read_text(encoding='utf-8')
    t, n = re.subn(rf'^(\| \d+ \| )[^|]*( \| {re.escape(slug)} \|)', lambda m: m[1] + noua + m[2], t, flags=re.M)
    assert n == 1, slug
    tmp = COADA.with_suffix('.tmp'); tmp.write_text(t, encoding='utf-8', newline='\n'); os.replace(tmp, COADA)

def run(cmd, timeout=1200):
    p = subprocess.run(cmd, shell=True, capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=timeout)
    return p.returncode, (p.stdout or '') + (p.stderr or '')

def arg(cmd, fisiere, bucata=60):
    """Comanda, pe bucăți de fișiere (linia de comandă din Windows are limită)."""
    for i in range(0, len(fisiere), bucata):
        p = subprocess.run(cmd + fisiere[i:i + bucata], capture_output=True, text=True, encoding='utf-8', errors='replace')
        if p.returncode: return p.returncode, p.stdout + p.stderr
    return 0, ''

def live(slug):
    q = urllib.request.Request('https://toplocuri.ro/' + urllib.parse.quote(slug), headers={'User-Agent': 'Mozilla/5.0'})
    for _ in range(3):
        try:
            with urllib.request.urlopen(q, timeout=30) as x: return x.status
        except urllib.error.HTTPError as e: cod = e.code
        except OSError: cod = 0
        time.sleep(3)
    return cod

def probleme(r):
    """Verificări pe pagina construită."""
    f = R / 'out' / f"{r['slug']}.html"
    if not f.exists(): return ['lipsește din out/']
    h = f.read_text(encoding='utf-8'); s = (CIORNE / f"{r['slug']}.mdx").read_text(encoding='utf-8'); e = []
    if '{% include' in h: e.append('include neprocesat')
    if '## Întrebări frecvente' in s and 'FAQPage' not in h: e.append('fără FAQPage')
    for p in set(re.findall(r'/images/travel/[^"\s|)]+\.webp', s)):
        if not (R / 'public' / p.lstrip('/')).exists(): e.append('poză lipsă ' + p)
    return e

def restaureaza(rs):
    for r in rs:
        if run(f'git ls-files --error-unmatch "{r["fisier"]}"')[0] == 0: run(f'git checkout -- "{r["fisier"]}"')
        elif (CIORNE / f"{r['slug']}.mdx").exists(): Path(r['fisier']).unlink(missing_ok=True)  # pagină nouă: originalul e ciorna

def main():
    a = sys.argv[1:]
    if a[:1] == ['--stare']: return stare(a[1], a[2])
    rs = list(randuri())
    if a[:1] == ['--sumar']:
        k = {}
        for r in rs: k[r['stare'][:1]] = k.get(r['stare'][:1], 0) + 1
        return print(k)
    test = a[:1] == ['--test']
    scrise = [r for r in rs if r['stare'].startswith('✍') and (CIORNE / f"{r['slug']}.mdx").exists()]
    if test or a[:1] == ['--toate']: lot = scrise
    else:
        azi = sum(r['stare'] == f'✅ {AZI}' for r in rs)
        lot = scrise[:max(0, random.choice([4, 5]) - azi)]
    if not lot: return print('Nimic de publicat acum.')
    for _ in range(45):
        if not LOCK.exists() or time.time() - LOCK.stat().st_mtime > 180 * 60: break
        time.sleep(60)
    else: sys.exit('Lock ocupat de altă rulare; nu am publicat nimic.')
    LOCK.write_text(str(int(time.time())))
    publicat = False
    try:
        for r in lot:
            c = CIORNE / f"{r['slug']}.mdx"; s = c.read_text(encoding='utf-8')
            c.write_text(re.sub(r'^preturi-verificate:.*\n', '', s, flags=re.M), encoding='utf-8', newline='\n')
            shutil.copy(c, r['fisier'])
        if not test:  # date-modified, doar în datele structurate
            cod, log = arg(['python', '-X', 'utf8', 'scripts/data-actualizare.py'], [r['fisier'] for r in lot])
            if cod: sys.exit('Datele n-au putut fi puse:\n' + log[-2000:])
        cod, log = run('npm run build')
        if cod: sys.exit('Build căzut:\n' + log[-3000:])
        rele = [(r, probleme(r)) for r in lot]; rele = [x for x in rele if x[1]]
        for r, e in rele: print('PROBLEMĂ', r['slug'], e)
        n = sum(len(f) for _, _, f in os.walk('out')); print('fișiere în out:', n, '(limita Cloudflare: 20.000)')
        if test and '--previz' in a:  # copie de citit pe telefon, în afara lui out/
            D = Path(a[a.index('--previz') + 1]); shutil.copytree('out/_next', D / '_next', dirs_exist_ok=True)
            for r in lot:
                h = (R / 'out' / f"{r['slug']}.html").read_text(encoding='utf-8'); (D / f"{r['slug']}.html").write_text(h, encoding='utf-8')
                for u in set(re.findall(r'(/[^"\'\s\\),<>|&]+\.(?:webp|avif|jpe?g|png|svg|woff2|ico))', h)):
                    if (R / 'out' / u.lstrip('/')).is_file():
                        (D / u.lstrip('/')).parent.mkdir(parents=True, exist_ok=True); shutil.copy(R / 'out' / u.lstrip('/'), D / u.lstrip('/'))
        if test: return print(f'Test: {len(lot)} ciorne, {len(rele)} cu probleme.')
        if rele: sys.exit('Nu public până nu se repară.')
        if n > 19800: sys.exit('Prea multe fișiere pentru Cloudflare; nu public.')
        cod, log = run('npx wrangler deploy')
        if cod: sys.exit('Deploy căzut:\n' + log[-2000:])
        publicat = True
        time.sleep(5); fisiere = []
        with cf.ThreadPoolExecutor(8) as ex: coduri = list(ex.map(lambda r: live(r['slug']), lot))
        print('live 200:', coduri.count(200), 'din', len(lot))
        for r, c in zip(lot, coduri):
            if c != 200 or len(lot) < 10: print(c, 'https://toplocuri.ro/' + r['slug'])
        for r in lot:
            stare(r['slug'], f'✅ {AZI}'); c = CIORNE / f"{r['slug']}.mdx"
            s = c.read_text(encoding='utf-8'); c.unlink()
            fisiere += [r['fisier'], str(c.relative_to(R)).replace('\\', '/')]
            fisiere += sorted({'public' + p for p in re.findall(r'/images/travel/[^"\s|)]+\.webp', s)})
        with JURNAL.open('a', encoding='utf-8') as j:
            j.write(f"- {dt.datetime.now():%d.%m.%Y %H:%M} — publicate din coada de obiective: {', '.join(r['slug'] for r in lot)}\n")
        fisiere += ['strategie/COADA_OBIECTIVE.md', 'strategie/JURNAL_RESCRIERI.md']
        cod, log = arg(['git', 'add', '-A', '--'], sorted(set(fisiere)))
        if cod: print('git add:', log[-800:])
        msg = R / '.git/MESAJ_OBIECTIVE'
        msg.write_text(f'Publică {len(lot)} obiective rescrise\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n', encoding='utf-8')
        print(run(f'git commit -q -F "{msg}" && git push -q')[1] or 'commit și push făcute')
    finally:
        if not publicat: restaureaza(lot)
        LOCK.unlink(missing_ok=True)

main()
