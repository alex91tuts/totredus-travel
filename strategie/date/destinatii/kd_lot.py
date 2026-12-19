import json, sys
sys.path.insert(0, 'C:/Users/alexp/.claude/scripts')
import dfs
kws = [l.strip() for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
d = dfs.call('POST', 'dataforseo_labs/google/bulk_keyword_difficulty/live', [{'keywords': kws, 'location_code': 2642, 'language_code': 'ro'}])
items = (d['tasks'][0]['result'] or [{}])[0].get('items') or []
json.dump({i['keyword']: i.get('keyword_difficulty') for i in items}, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('kd', len(items), 'cost', d.get('cost'))
