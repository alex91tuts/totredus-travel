import json, sys, os
sys.path.insert(0, 'C:/Users/alexp/.claude/scripts')
import dfs
qs = [l.strip() for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
out = {}
tasks = [{'keyword': q, 'location_code': 2642, 'language_code': 'ro', 'device': 'desktop', 'depth': 10} for q in qs]
cost = 0
for q, t in zip(qs, tasks):
    d = dfs.call('POST', 'serp/google/organic/live/advanced', [t])
    cost += d.get('cost') or 0
    res = d['tasks'][0]['result'][0]
    rez = []
    for i in res.get('items') or []:
        if i['type'] != 'organic':
            continue
        dom = (i.get('breadcrumb') or '').split(' ')[0].replace('https://', '').replace('http://', '')
        if '.' not in dom or dom[0].isdigit():
            dom = (i.get('website_name') or i.get('domain') or '?').lower()
        rez.append({'rank': i.get('rank_group'), 'site': dom, 'titlu': (i.get('title') or '')[:90]})
    out[q] = {'tipuri': res.get('item_types'), 'rezultate': rez}
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('cost', round(cost, 3))
