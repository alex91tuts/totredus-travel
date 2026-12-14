"""Cercetare cuvinte cheie TopLocuri prin clientul DataForSEO comun (plafonul lunar rămâne în vigoare).

  python -I -X utf8 kw.py volume <fisier.txt> <iesire.json> [location_code|world] [language_code]
  python -I -X utf8 kw.py sugestii <cuvant> <iesire.json> [location_code|world] [language_code] [limita]
  python -I -X utf8 kw.py serp <interogare> <iesire.json> [location_code] [language_code]
"""
import json
import sys

sys.path.insert(0, 'C:/Users/alexp/.claude/scripts')
import dfs  # noqa: E402


def where(loc, lang):
    body = {'language_code': lang}
    if loc != 'world':
        body['location_code'] = int(loc)
    return body


def main():
    cmd, arg, out = sys.argv[1:4]
    loc = sys.argv[4] if len(sys.argv) > 4 else '2642'
    lang = sys.argv[5] if len(sys.argv) > 5 else 'ro'
    if cmd == 'volume':
        kws = [k.strip().lower() for k in open(arg, encoding='utf-8') if k.strip()][:1000]
        d = dfs.call('POST', 'keywords_data/google_ads/search_volume/live', [{**where(loc, lang), 'keywords': kws}])
        rows = d['tasks'][0]['result'] or []
        data = {r['keyword']: {'vol': r.get('search_volume'), 'cpc': r.get('cpc'), 'comp': r.get('competition'),
                               'luni': {f"{m['year']}-{m['month']:02}": m['search_volume']
                                        for m in (r.get('monthly_searches') or [])}} for r in rows}
    elif cmd == 'sugestii':
        limit = int(sys.argv[6]) if len(sys.argv) > 6 else 200
        d = dfs.call('POST', 'dataforseo_labs/google/keyword_suggestions/live',
                     [{**where(loc, lang), 'keyword': arg, 'limit': limit, 'include_seed_keyword': True,
                       'order_by': ['keyword_info.search_volume,desc']}])
        items = (d['tasks'][0]['result'] or [{}])[0].get('items') or []
        data = {i['keyword']: {'vol': (i.get('keyword_info') or {}).get('search_volume'),
                               'cpc': (i.get('keyword_info') or {}).get('cpc'),
                               'kd': (i.get('keyword_properties') or {}).get('keyword_difficulty'),
                               'intent': (i.get('search_intent_info') or {}).get('main_intent')} for i in items}
    elif cmd == 'serp':
        d = dfs.call('POST', 'serp/google/organic/live/advanced',
                     [{'keyword': arg, 'location_code': int(loc), 'language_code': lang, 'device': 'desktop', 'depth': 30}])
        res = d['tasks'][0]['result'][0]
        data = {'tipuri': res.get('item_types'), 'rezultate': [
            {'tip': i['type'], 'rank': i.get('rank_group'),
             'site': ((i.get('breadcrumb') or '').split(' ')[0] or i.get('website_name') or i.get('domain') or ''),
             'titlu': (i.get('title') or '')[:90]} for i in res.get('items') or []]}
    else:
        sys.exit(__doc__)
    json.dump(data, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(f'{cmd}: {len(data) if isinstance(data, dict) else "?"} rânduri, cost {d.get("cost")} $ -> {out}')


main()
