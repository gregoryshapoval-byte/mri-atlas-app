"""Preserve registered IDs, including the original console inventory."""
import json
import zipfile
import os
from pathlib import Path
from urllib.parse import urlsplit

repo=Path(__file__).resolve().parents[1]
assets=repo/'build/runtime-assets'
routes=(repo/'docs/console-review-routes.tsv').read_text().splitlines()[1:]
for row in routes:
    route=row.split('\t')[-1]
    assert (assets/urlsplit(route).path).is_file(),route

def catalog(source):
    rows=json.loads(source.split('=',1)[1].strip().rstrip(';'))
    result={row['id']:row['url'] for row in rows}
    assert len(result)==len(rows)
    return result

current=catalog((assets/'search252-catalog.js').read_text())
assert current==catalog((assets/'search252-data.js').read_text())
with zipfile.ZipFile(os.getenv('ATLAS_BASE_APK',repo/'build/cache/MRIAtlas-3.80.apk')) as base:
    original=catalog(base.read('assets/search252-catalog.js').decode())
assert original.items()<=current.items()
knee=[v for v in current.values() if v.startswith('knee-navigator.html#case=')]
assert len(knee)>=132
print(len(routes),'menu destinations,',len(original),'legacy IDs,',len(current),'total,',len(knee),'knee cases')
