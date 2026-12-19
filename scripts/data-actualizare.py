"""Dată de „Actualizat la” pentru un articol (cerința lui Alex, 14.12.2026; schimbată pe 19.12.2026).

Data originală (`date`) nu se schimbă niciodată la rescriere. Din 19.12.2026 (cerința lui Alex:
„datele articolelor trebuie să fie cele de la data scrierii”) ziua folosită e AZI, ziua în care
se scrie articolul: `date` pentru articol nou, `date-modified` pentru rescriere, plus
`preturi-verificate` (dacă există). `--zi AAAA-LL-ZZ` o fixează. Vechiul comportament (o zi
trecută aleatoare din luna curentă) rămâne doar cu `--aleator`, NU se mai folosește implicit.

    python -X utf8 scripts/data-actualizare.py content/posts/ro/<slug>.mdx          # rescriere
    python -X utf8 scripts/data-actualizare.py --nou content/posts/ro/<slug>.mdx    # articol nou: setează `date`
"""
import datetime as dt, random, re, sys

def zi_trecuta():
    azi = dt.date.today()
    if azi.day > 3:
        return azi.replace(day=random.randint(1, azi.day - 1))
    return azi - dt.timedelta(days=random.randint(1, 10))

LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august',
        'septembrie', 'octombrie', 'noiembrie', 'decembrie']

def in_cuvinte(d):
    return f'{d.day} {LUNI[d.month - 1]} {d.year}'

def aplica(cale, nou=False, zi_fixa=None, aleator=False):
    text = open(cale, encoding='utf8').read()
    cap, rest = text[4:].split('\n---', 1)
    ziua = zi_fixa or (zi_trecuta() if aleator else dt.date.today())
    zi = ziua.isoformat()
    cap = re.sub(r'^preturi-verificate:.*$', f'preturi-verificate: "{zi}"', cap, flags=re.M)
    rest = rest.replace(in_cuvinte(dt.date.today()), in_cuvinte(ziua))
    if nou:
        cap = re.sub(r'^date:.*$', f'date: "{zi}"', cap, count=1, flags=re.M)
        cap = re.sub(r'^date-modified:.*\n?', '', cap, flags=re.M)
    elif re.search(r'^date-modified:', cap, re.M):
        cap = re.sub(r'^date-modified:.*$', f'date-modified: "{zi}"', cap, count=1, flags=re.M)
    else:
        cap = re.sub(r'^(date:.*)$', rf'\1\ndate-modified: "{zi}"', cap, count=1, flags=re.M)
    open(cale, 'w', encoding='utf8').write('---\n' + cap + '\n---' + rest)
    print(cale, '->', zi)

if __name__ == '__main__':
    args = sys.argv[1:]
    nou = '--nou' in args
    aleator = '--aleator' in args
    zi_fixa = None
    if '--zi' in args:
        i = args.index('--zi'); zi_fixa = dt.date.fromisoformat(args[i + 1]); del args[i:i + 2]
    for a in [x for x in args if x not in ('--nou', '--aleator')]:
        aplica(a, nou, zi_fixa, aleator)
