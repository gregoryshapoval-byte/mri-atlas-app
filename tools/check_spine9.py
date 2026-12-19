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
total=0
for key,n in [('infection',8),('cord',15),('tail',5)]:
 go('spine-guide.html#'+key)
 print(key,errors[:3],flush=True)
 for i in range(n):
  p.select_option('#case9',str(i))
  p.wait_for_selector('#cut9[data-ready]')
  width()
  p.click('#norm9');p.click('#path9')
  while True:
   total+=1
   assert p.eval_on_selector('#cut9',"""c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x>0)""")
   if p.is_disabled('#next9'):break
   p.click('#next9')
  if p.is_visible('#full9'):
   p.click('#full9');p.click('#full9')
 if key=='cord':
  p.click('main summary')
  for j in range(5):p.select_option('#field'+str(j),'2' if j else '1')
  assert p.locator('#matches button').count()
  p.click('#matches button')
  p.click('#reset9')
assert total==104
p.click("#cut9");p.click("[data-z='4']");p.click("#close");p.click("#cut9")
assert p.locator("#pan img").evaluate("img=>img.style.width")=="400%"
p.click("#close")
go('spine-guide.html?fromCase=nerve-roots&returnFrame=2#tail')
assert 'S3–S4' in p.inner_text('#label9')
p.click('#next9')
p.click('#route9 a[href*="hip-soft"][href$="s3"]')
print(p.url,errors[:5],flush=True)
p.click('a[href*="spine-guide"]')
assert '4 / 4' in p.inner_text('#label9')
p.click('#route9 a[href*="endometriosis"]');p.wait_for_load_state()
print(p.url,errors[:10],flush=True)
p.click('.hipNerveLinks a[href*="spine-guide"]')
assert '4 / 4' in p.inner_text('#label9')
assert not errors,errors[:10]
b.close()
w.stop()
