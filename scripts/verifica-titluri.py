"""Găsește titlurile făcute după șablon (cerința lui Alex, 23.12.2026: titlurile de cazare erau identice).

  python -X utf8 scripts/verifica-titluri.py                      # toate articolele și ciornele: formulele repetate
  python -X utf8 scripts/verifica-titluri.py <fișier.mdx> [...]   # doar aceste articole, comparate cu restul; cod 1 dacă seamănă

O formulă = 4 cuvinte la rând după două puncte (numerele nu contează), prezente în încă MAX titluri sau mai multe.
`title` = H1; `seo-title` = titlul din Google (dacă lipsește, Google primește `title`).
La ghiduri (content/posts/ro): `title` fără două puncte, max. 60; `seo-title` max. 65, diferit de `title` (Alex, 24.12.2026).
Schelet = titlul cu numele proprii și numerele scoase; semnalat dacă îl mai au deja SCHELET titluri.
Titlul se scrie după prima pagină Google (regula „Titlul” din toplocuri-writer); asta nu se poate verifica aici.
"""
import re, sys, collections
from pathlib import Path
R = Path(__file__).resolve().parent.parent
BAZE = [R / 'content/posts/ro', R / 'strategie/ciorne-obiective']
MAX, LUNG, SCHELET = 2, 75, 4
CHEI = r"(?:locuri de vizitat|obiective(?: turistice)?|atracții(?: turistice)?)"

def titlu(p, camp='title'):
    t = p.read_text(encoding='utf-8')
    m = re.search(rf'^{camp}:[ \t]*(.*?)[ \t]*$', t.split('---', 2)[1] if t.startswith('---') else '', re.M)
    return m[1].strip('"\'') if m else ''

def formule(t):
    c = re.findall(r'\w+', re.sub(r'\d[\d.,]*', ' N ', re.sub(CHEI, ' ', t.split(':', 1)[1].lower()))) if ':' in t else []
    return {' '.join(c[i:i + 4]) for i in range(len(c) - 3)}

def schelet(t):
    c = re.sub(r'\d[\d.,]*', 'N', t).split()
    return ' '.join(w.lower() if i == 0 or not w[0].isupper() or w == 'N' else 'X' for i, w in enumerate(c))

titluri = {}
for b in BAZE:                       # ciorna înlocuiește fișa veche cu același slug
    for p in b.rglob('*.mdx'): titluri[p.stem] = (p, titlu(p))
index, schelete = collections.defaultdict(set), collections.defaultdict(set)
for s, (_, t) in titluri.items():
    schelete[schelet(t)].add(s)
    for f in formule(t): index[f].add(s)

cerute = [Path(a).stem for a in sys.argv[1:]]
if not cerute:
    for f, s in sorted(index.items(), key=lambda x: -len(x[1])):
        if len(s) > MAX: print(f'{len(s):3}  „{f}”  ex.: {", ".join(sorted(s)[:4])}')
    sys.exit()
rau = 0
for s in cerute:
    if s not in titluri: print('NU EXISTĂ', s); rau = 1; continue
    t = titluri[s][1]
    e = [f'„{f}” mai apare la {", ".join(sorted(index[f] - {s})[:4])}' for f in sorted(formule(t)) if len(index[f] - {s}) >= MAX]
    la_fel = schelete[schelet(t)] - {s}
    if len(la_fel) >= SCHELET: e.append(f'aceeași formulare cu alt loc la {", ".join(sorted(la_fel)[:5])}')
    ghid = titluri[s][0].is_relative_to(BAZE[0])
    if ghid and ':' in t: e.append('are două puncte: pagina rupe titlul acolo, iar Google poate afișa doar partea a doua')
    if len(t) > (60 if ghid else LUNG): e.append(f'prea lung: {len(t)} de caractere (max. {60 if ghid else LUNG})')
    seo = titlu(titluri[s][0], 'seo-title')
    if len(seo) > 65: e.append(f'seo-title prea lung: {len(seo)} (max. 65)')
    if seo and seo == t: e.append('seo-title e identic cu title')
    print('SCHIMBĂ' if e else 'OK', s, '|', t); [print('   ', x) for x in e]; rau |= bool(e)
sys.exit(rau)
