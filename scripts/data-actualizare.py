"""Dată de „Actualizat la” pentru un articol rescris (cerința lui Alex, 14.12.2026).

Data originală (`date`) nu se schimbă niciodată. Rescrierea primește `date-modified` = o zi
din trecut, aleasă aleator în luna curentă (între 1 și ieri), ca articolele rescrise în
aceeași zi să nu aibă toate aceeași dată. În primele 3 zile ale lunii se aleg ultimele 10 zile.

    python -X utf8 scripts/data-actualizare.py content/posts/ro/<slug>.mdx          # rescriere
    python -X utf8 scripts/data-actualizare.py --nou content/posts/ro/<slug>.mdx    # articol nou: setează `date`
"""
import datetime as dt, random, re, sys

def zi_trecuta():
    azi = dt.date.today()
    if azi.day > 3:
        return azi.replace(day=random.randint(1, azi.day - 1))
    return azi - dt.timedelta(days=random.randint(1, 10))

def aplica(cale, nou=False):
    text = open(cale, encoding='utf8').read()
    cap, rest = text[4:].split('\n---', 1)
    zi = zi_trecuta().isoformat()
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
    for a in [x for x in args if x != '--nou']:
        aplica(a, nou)
