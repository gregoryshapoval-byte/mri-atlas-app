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
for page,selector,btn,normal in [('hip-findings','#pick','#pat','#norm'),('hip-soft','#topic','#case','#norm')]:
 go(page+'.html')
 opts=p.locator(selector+' option').evaluate_all('xs=>xs.map(x=>x.value)')
 print(page,len(opts))
 for k in opts:
  p.locator(selector).select_option(k);p.wait_for_timeout(55)
  p.click(btn)
  p.wait_for_function("document.querySelector('#pic img,#box img')?.naturalWidth>0")
  p.click('#pic img,#box img');assert p.locator('dialog').is_visible();p.keyboard.press('Escape')
  p.click(normal)
  p.wait_for_function("document.querySelector('#pic img,#scan img')?.naturalWidth>0")
  if page=='hip-soft':
   print(k,p.locator('#caption').inner_text()[:38])
   for v in p.locator('#planes button').all():
    v.click();p.wait_for_timeout(30);assert p.locator('#open').get_attribute('href').find('undefined')<0
   p.click('#mark');p.click('#mark');p.click('#rep')
  else:
   assert p.locator('#pic button').count()==3
   p.get_by_role('button',name='Описание',exact=True).click()
  assert p.locator('textarea').is_visible()
  assert p.evaluate("document.body.scrollWidth <= innerWidth+1"),k
 print('passed',page)
go('region.html?area=hip')
assert p.locator('.sectionCard').count()==0
print('menu',p.locator('.brainRow').count(),p.locator('.sectionCard').count(),p.locator('body').inner_text()[-190:])
for word in ['мералгия','ПВНС','протез','септический','хамстринг','AVN']:
 p.fill('#moduleSearch',word);p.wait_for_timeout(140);assert p.locator('a[href*="hip-findings"],a[href*="hip-soft"]').count()>0,word
p.set_default_timeout(3400)
go('hip-soft.html#med')
for i,id in enumerate([147103,147101,147102,2415]):
 p.locator('#levels button').nth(i).click();p.wait_for_timeout(150)
 assert p.locator('#planes button').count()==3
 for n in p.locator('#planes button').all():
  n.click();assert p.locator('#open').get_attribute('href').endswith('='+str(id))
 print(id,p.locator('#caption').inner_text())
for name in ['sci','obt','glut','lfc','fem']:
 p.select_option('#topic',name);p.wait_for_timeout(100)
 for v in p.locator('#levels button').all():
  v.click();print(name,p.locator('#open').get_attribute('href').split('frame=')[-1])
p.set_viewport_size({'width':780,'height':360})
for name in ['hip-findings.html#tgct','hip-soft.html#sci','region.html?area=hip','region.html?area=elbow']:
 go(name);assert p.evaluate('document.body.scrollWidth <= innerWidth+1');print('landscape',name,p.locator('.sectionCard').count())

b.close()
w.stop()
assert not errors,errors
