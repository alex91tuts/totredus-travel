"""Date Google Hotels prin DataForSEO (~0,004 $ pe căutare, plafon comun din dfs.py).

  python -I -X utf8 scripts/hoteluri-google.py zona "hotels in Monti Rome" [check_in] [nopti]
      listează ~20 de hoteluri din zonă: stele, nota Google, nr. recenzii, preț/noapte
  python -I -X utf8 scripts/hoteluri-google.py hotel "Hotel Artemide Rome" ["Nume 2 Oras" ...]
      primul rezultat pentru fiecare nume (verificare candidați)

Căutarea se face ca din România. Prețul este pe noapte, pentru 2 adulți, în EUR, la datele cerute (implicit: o lună de primăvară
peste ~4 luni, 3 nopți). Rezultatele se salvează în strategie/date/hoteluri/<data>-<mod>.json.
"""
import datetime as dt, json, sys
from pathlib import Path

sys.path.insert(0, 'C:/Users/alexp/.claude/scripts')
import dfs  # noqa: E402

OUT = Path(__file__).resolve().parent.parent / 'strategie' / 'date' / 'hoteluri'


def cauta(keyword, check_in, nopti):
    ci = dt.date.fromisoformat(check_in)
    d = dfs.call('POST', 'business_data/google/hotel_searches/live', [{
        'keyword': keyword, 'language_code': 'en', 'location_name': 'Romania',
        'check_in': ci.isoformat(), 'check_out': (ci + dt.timedelta(days=nopti)).isoformat(),
        'currency': 'EUR', 'adults': 2}])
    items = ((d['tasks'][0].get('result') or [{}])[0].get('items')) or []
    return [{'nume': i.get('title'), 'stele': i.get('stars'),
             'nota': (i.get('reviews') or {}).get('value'), 'recenzii': (i.get('reviews') or {}).get('votes_count'),
             'pret_noapte': (i.get('prices') or {}).get('price'),
             'lat': (i.get('location') or {}).get('latitude'), 'lng': (i.get('location') or {}).get('longitude')}
            for i in items]


def implicit():
    azi = dt.date.today()
    luna = azi.month + 4
    an = azi.year + (luna - 1) // 12
    return dt.date(an, (luna - 1) % 12 + 1, 15).isoformat()


if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) < 2 or a[0] not in ('zona', 'hotel'):
        sys.exit(__doc__)
    OUT.mkdir(parents=True, exist_ok=True)
    rezultat = {}
    if a[0] == 'zona':
        check_in = a[2] if len(a) > 2 else implicit()
        nopti = int(a[3]) if len(a) > 3 else 3
        rezultat[a[1]] = cauta(a[1], check_in, nopti)
    else:
        check_in = implicit()
        for nume in a[1:]:
            r = cauta(nume, check_in, 3)
            rezultat[nume] = r[:1]
    for q, lista in rezultat.items():
        print(f'== {q} (check-in {check_in})')
        for h in lista:
            print(f"  {str(h['nume'])[:42]:42} {h['stele'] or '-'}* nota {h['nota']} ({h['recenzii']}) {h['pret_noapte']} €/noapte")
    fis = OUT / f"{dt.date.today().isoformat()}-{a[0]}-{abs(hash(' '.join(a[1:]))) % 10**6}.json"
    fis.write_text(json.dumps(rezultat, ensure_ascii=False, indent=1), encoding='utf-8')
    print('cheltuit luna asta:', dfs.cheltuit(), '$ ->', fis.name)
