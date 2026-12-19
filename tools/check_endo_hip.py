"""Run against prepared MRIAtlas resources. Requires Python Playwright and Chromium."""
from pathlib import Path
from urllib.parse import urlparse
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'build/runtime-assets'
w=sync_playwright().start()
b=w.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--disable-gpu'])
p=b.new_page(viewport={'width':360,'height':780})
errors=[]
p.on('pageerror',lambda e: errors.append(str(e)))
def handler(r):
    path=(root/urlparse(r.request.url).path.lstrip('/')).resolve()
    if root in path.parents and path.is_file():
        r.fulfill(path=path)
    else:
        errors.append(r.request.url)
        r.fulfill(status=404,body='')
p.route('**/*',handler)
def go(n):
    p.goto('http://127.0.0.1:8112/'+n)
    p.wait_for_timeout(300)

p.set_default_timeout(3900)
for k in ['roots','gluteal','sciatic','obturator','femoral','pudendal']:
 go('endometriosis.html?tab=cases&frame=1&endocase=nerve-'+k)
 p.wait_for_selector('.hipNerveLinks a[data-hip]')
 keys=p.locator('.hipNerveLinks a[data-hip]').evaluate_all('xs=>xs.map(x=>x.dataset.hip)')
 assert keys, k
 print(k,keys)
 for key in keys:
  a=p.locator('[data-hip="'+key+'"]');a.click()
  p.wait_for_selector('#scan img')
  print(key,p.locator('#caption').inner_text()[:62])
  if key in ['s3','s4','plexus']:
   assert p.locator('#planes button').count()==3
   for v in p.locator('#planes button').all():
    v.click();assert p.locator('#open').get_attribute('href').endswith({'s3':'7255','s4':'7256','plexus':'7428'}[key])
  p.get_by_role('link',name='К исходному случаю').click();p.wait_for_selector('.hipNerveLinks a[data-hip]')
  assert 'nerve-'+k in p.url and 'frame=1' in p.url,p.url

b.close()
w.stop()
assert not errors,errors
