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
p.set_default_timeout(6000)
def width():
 assert p.evaluate("document.body.scrollWidth <= innerWidth+1"),p.url
def loaded():
 p.wait_for_function("document.querySelector('#slide canvas')?.width>300")
go('region.html?area=spine')
print('menu',p.locator('.brainRow').count(),p.locator('.sectionCard').count(),flush=True)
assert p.locator('.sectionCard').count()==0
import json
raw=(root/'anatomy-regions.js').read_text().split('=',1)[1].strip().rstrip(';')
items=next(x for x in json.loads(raw) if x['id']=='spine')['items']
urls=p.locator('.brainRow[href]').evaluate_all('xs=>xs.map(x=>x.getAttribute("href"))')
assert all(x['url'] in urls for x in items),urls
for q in ['экструзия','корешок','нумерация','грудной']:
 p.fill('#moduleSearch',q);p.wait_for_timeout(240)
 assert p.locator('a[href*="spine-guide"]').count(),q
go('spine-guide.html#root')
loaded();width()
for i in range(5):
 for side in range(2):
  for z in range(5):
   p.evaluate('''([i,s,z])=>{lev.value=i;side.value=s;zone.value=z;zone.dispatchEvent(new Event('change'))}''',[i,side,z])
   text=p.locator('output').inner_text()
   down='L'+str(i+2) if i<4 else 'S1'
   out='L'+str(i+1)
   if z==3:assert 'хвост' in text
   else:
    if z in (0,4):assert down in text
    if z in (1,2,4):assert out in text
    assert ('слева' if side else 'справа') in p.locator('textarea').input_value()
   assert 'undefined' not in text
print('50 choices',flush=True)
p.select_option('#zone','0');loaded()
p.select_option('#grade','4');assert 'компрессия' in p.locator('textarea').input_value()
p.click('#sliceR');u=p.locator('#open').get_attribute('href')
p.click('#open');p.wait_for_timeout(1200);assert p.url.endswith(u)
p.go_back();loaded();assert p.locator('#open').get_attribute('href')==u
for page in ['cerv','thor']:
 go('spine-guide.html#'+page);loaded();width()
 for x in p.locator('#level option').evaluate_all('xs=>xs.map(x=>x.value)'):
  p.select_option('#level',x)
  p.wait_for_function("document.querySelector('#ax').getContext('2d').getImageData(65,60,1,1).data[3]>0")
 print(page,flush=True)
for page in ['lum','cases','count']:
 go('spine-guide.html#'+page);width()
 if page=='lum':loaded()
 if page=='cases':
  for n in range(7):
   p.select_option('#kind',str(n));p.wait_for_function("document.querySelector('#series img')?.naturalWidth>0")
   p.click('#normal');loaded();p.click('#path')
print('7 cases',flush=True)
p.set_viewport_size({'width':780,'height':360})
for page in ['region.html?area=spine','spine-guide.html#cerv','spine-guide.html#root','disc-nerve.html#root2']:
 go(page);width()
assert p.locator('[data-feature="root2"]').get_attribute('aria-pressed')=='true'
b.close()
w.stop()
assert not errors,errors[:10]
print('OK')
