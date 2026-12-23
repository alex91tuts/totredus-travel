"""Tipărește pozele locale folosite de ciornele terminate (✍), pentru git add --pathspec-from-file=-"""
import re, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
r = set()
for l in open('strategie/COADA_OBIECTIVE.md', encoding='utf-8'):
    c = [x.strip() for x in l.split('|')]
    f = f'strategie/ciorne-obiective/{c[3]}.mdx' if len(c) > 4 else ''
    if '✍' in l and os.path.isfile(f):
        r |= {'public' + p for p in re.findall(r'/images/travel/[\w/.-]+\.(?:webp|jpe?g|png)', open(f, encoding='utf-8').read())}
print('\n'.join(sorted(p for p in r if os.path.isfile(p))))
