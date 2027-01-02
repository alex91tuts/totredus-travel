"""Găsește fraze despre cum am lucrat sau comparații cu alte site-uri (interzise, Alex 02.01.2027).
Folosire: python -X utf8 scripts/verifica-metoda.py [fișiere .mdx]   (fără argumente = toate articolele)
Iese cu codul 1 dacă găsește ceva."""
import re, sys, glob
RO = r"((alte|multe|unele|majoritatea|celelalte|toate) (articole(le|lor)?|ghiduri(le|lor)?|site-uri(le|lor)?|bloguri(le)?|liste) (?!de pe)|(ghidurile|articolele|ghiduri|articole|paginile|pagini) (mai )?vechi|față de ce găsești|OSRM|OpenStreetMap|am (corectat|verificat|calculat|socotit|comparat|consultat|adunat|rotunjit)\b|nu (l-|le-|o )?am (găsit|putut)|(unele|alte|multe) surse|sursele (nu|dau|spun)|se contrazic|pe internet (circulă|scrie|încă|vei|apar)|vei citi (că|asta)|dacă ai citit (undeva|în ghid|că)|la verificare|verificarea noastră|nepublicat|nu (sunt|e|era|erau) publicat|nu publică|în acest (articol|ghid),? (vom|îți)|acest articol a|după presa|presa locală|ghiduri consultate|cum am ales)"
EN = r"(\b(older|other|many|some|most) (guides?|guidebooks?|articles|websites|blogs)\b|\bwe (checked|compared|verified|researched|consulted)|some sources|sources (say|differ|disagree)|online guides|at the time of writing|not published|(doesn't|does not|don't) publish|in this article,? we|how we (chose|picked))"
PERMIS = ("cumpărate din alte surse", "site-uri neoficiale", "din acest articol", "sursele medicale", "sursele europene", "Alte site-uri cer mai mult", "alte site-uri nu le arată", "tarife fixe", "Asigurătorii")
bad = 0
for f in (sys.argv[1:] or sorted(glob.glob("content/posts/**/*.mdx", recursive=True))):
    f = f.replace("\\", "/")
    t = open(f, encoding="utf8").read()
    for i, l in enumerate(t.split("\n"), 1):
        for m in re.finditer(EN if "/en/" in f else RO, l, re.I):
            c = l[max(0, m.start() - 70):m.end() + 90]
            if any(p in c for p in PERMIS): continue
            bad += 1
            print(f"{f}:{i}: …{c}…")
print(f"{bad} formulări de scos" if bad else "OK: nicio frază despre metodă sau despre alte site-uri")
sys.exit(1 if bad else 0)
