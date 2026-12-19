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
p.context.grant_permissions(['clipboard-read','clipboard-write'])
p.on('dialog',lambda dialog:dialog.accept())
go('region.html?area=spine')
urls=p.locator('.brainRow[href]').evaluate_all('xs=>xs.map(x=>x.getAttribute("href"))')
assert len(urls)==len(set(urls)) and len(urls)>=30
assert urls[0]=='spine-guide.html#root'
for url in urls:assert (root/urlparse(url).path).is_file(),url
for term,key in [('ликворея','postop'),('шаблон','report'),('экструзия','cases'),('миелит','cord'),('арахноидит','tail'),('Modic','infection')]:
 p.fill('#moduleSearch',term)
 p.wait_for_selector('a[href="spine-guide.html#'+key+'"]')
go('spine-guide.html#postop')
options=p.locator('#topic option').evaluate_all('xs=>xs.map(x=>x.value)')
assert set(options)=={url.split('#')[1] for url in urls if url.startswith('spine-guide.html#')}
seen=set()
for i in range(6):
 p.select_option('#postTopic',str(i))
 for j in range(p.locator('#opImage option').count()):
  p.select_option('#opImage',str(j))
  p.wait_for_function('document.querySelector("#opPhoto").complete && document.querySelector("#opPhoto").naturalWidth>0')
  seen.add(p.locator('#opPhoto').get_attribute('src'))
  width()
 p.click('#usual');p.click('#comp')
 p.click('#opPhoto');p.click('[data-z="4"]');p.click('#close')
assert len(seen)==14
p.set_viewport_size({'width':780,'height':360});width()
p.set_viewport_size({'width':360,'height':780})
go('spine-guide.html#stenosis')
p.select_option('#value1','5')
p.click('a[href="#report"]')
p.fill('#detail10','Декомпрессия справа.')
p.fill('#key10','Компрессия L5 справа.')
p.select_option('#level10','4')
p.fill('#detail10','Состояние после дискэктомии.')
p.reload();p.wait_for_selector('#result10')
report=p.input_value('#result10')
assert 'L4–L5' in report and 'L5–S1' in report and 'справа (L5)' in report and 'Заключение' in report and 'L3–L4' not in report,report
p.click('#copy')
p.wait_for_function("document.querySelector('#copy').textContent==='Скопировано'")
assert p.evaluate('navigator.clipboard.readText()')==report
width()
p.click('#erase')
assert 'L4–L5' not in p.input_value('#result10') and 'L5–S1' in p.input_value('#result10')
p.click('#restart')
assert not p.input_value('#result10')
p.click('a[href="#stenosis"]')
assert not p.input_value('textarea')
assert not errors,errors[:8]
b.close()
w.stop()
print('OK')
