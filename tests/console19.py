"""Chromium integration on the prepared runtime, or ATLAS_RUNTIME from the APK."""
import runpy,os
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
root=Path(os.getenv('ATLAS_RUNTIME',h['ROOT']))
h['serve'].__wrapped__.__globals__['ROOT']=root
with h['serve']() as base,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=360,height=800),has_touch=True)
 p.set_default_timeout(4500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)[:100]))
 def results(q):
  p.locator('#areaSearch').fill(q)
  return p.locator('.searchCard252 a').evaluate_all("aa=>aa.map(a=>a.getAttribute('href'))")
 p.goto(base+'index.html')
 for q,target in [('парамедианная грыжа','disc-nerve.html'),('фасеточный синдром','disc-nerve.html'),('триангулярный фиброхрящ','wrist-tfcc-normal.html'),('нет разрыва ПКС','knee-navigator.html#case=cruciate-acl-normal'),('ЗКС без разрыва','knee-navigator.html#case=cruciate-pcl-normal')]:
  r=results(q)
  assert r and r[0]==target,(q,r[:2])
  if 'normal' in target and 'knee' in target:
   assert len(r)==1
   p.locator('.searchCard252 a').first.tap()
   p.wait_for_timeout(350)
   assert target in p.url and 'норм' in p.locator('body').inner_text().lower()
   p.go_back()
 assert 'knee-navigator.html#case=cruciate-acl-normal' not in results('нет разрыва ПКС после операции')
 assert not errors,errors
 print('1 OK',flush=True)
 assert results('неврит')[0].startswith('optic-pathway.html?topic=optic-neuritis')
 assert results('свищ')[0]=='perianal-mri.html'
 assert 'Где проходит свищ?' in p.locator('body').inner_text()
 assert 'rectovaginal' in results('ректовагинальный свищ')[0]
 assert [r.split('=')[-1] for r in results('разрыв ATFL')[:2]]==['partial','lateral-complete']
 assert 'lateral-complete' in results('полный разрыв ATFL')[0]
 p.locator('#searchArea252').select_option(label='Коленный сустав')
 assert all('ankle-' not in a for a in results('ATFL'))
 p.locator('#searchArea252').select_option('')
 print('2 OK',flush=True)
