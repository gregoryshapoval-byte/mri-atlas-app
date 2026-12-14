"""New atlas links, retaining the selected view and field colours. Run on prepared assets."""
from pathlib import Path
import runpy,os
from console_routes import routes
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
extra=['knee-navigator.html#case=subchondral-sifk','wrist-nerve-atlas','biceps-elbow','prostate-adt',
 'prostate-comparisons','morton-neuroma','dural-av-fistula','knee-tissues','knee-nerves','knee-arthritis',
 'knee-bursae','acl-postop','shoulder-hill-sachs','foot-stress','pelvis-stress','shoulder-arthritis','patellofemoral']
with h['serve']() as base,h['sync_playwright']() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport=dict(width=320,height=740),has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(6500)
 for page in routes[:16]+extra:
  print(page,flush=True)
  p.goto(base+page+('' if '.html' in page else '.html'),wait_until='domcontentloaded')
  rail=p.locator('atlas-structures:visible').first
  rail.wait_for()
  buttons=rail.locator('.row button')
  first=buttons.first
  if page in ('wrist-bone-atlas','shoulder-stage7'):
   p.locator('[data-ref-id="'+first.get_attribute('data-id')+'"]').first.press('Enter')
  else:first.evaluate('b=>b.click()')
  im=rail.locator('svg image')
  im.wait_for()
  assert first.get_attribute('aria-pressed')=='true'
  assert rail.locator('circle').nth(1).get_attribute('stroke')==first.evaluate("n=>n.style.getPropertyValue('--ink')")
  if page=='wrist-bone-atlas':
   rail.locator('nav button').nth(1).click()
   assert rail.locator('svg').evaluate('s=>s.style.transform')=='scaleY(-1)'
   rail.get_by_text('Весь срез',exact=True).click()
   before=im.get_attribute('href')
   buttons.nth(1).click()
   first.click()
   assert im.get_attribute('href')==before and rail.get_by_text('Прицельно',exact=True).is_visible()
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  rail.get_by_text('Скрыть',exact=True).evaluate('n=>n.click()')
  assert not im.count()
 total=0
 for page in [r for r in routes if r.startswith('breast-')]:
  print(page,flush=True)
  p.goto(base+page+'.html')
  bars=p.locator('.bCase atlas-switch')
  bars.first.wait_for()
  for bar in bars.all():
   img=bar.locator('xpath=..').locator('img').first
   before=img.get_attribute('src')
   opts=bar.locator('button')
   opts.first.evaluate('n=>n.click()')
   img.evaluate('n=>{n.loading="eager";return n.decode()}')
   assert img.get_attribute('src').startswith('data:image/svg+xml')
   assert img.evaluate("n=>n.nextElementSibling.querySelectorAll('button').length>=2")
   img.evaluate('n=>n.nextElementSibling.children[1].click()')
   assert img.evaluate("n=>n.nextElementSibling.children[1].getAttribute('aria-pressed')")=='true'
   opts.last.evaluate('n=>n.click()')
   assert img.get_attribute('src')==before
   total+=1
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
 print('Atlas pages',16+len(extra),'Breast diagrams',total,errors)
 assert total>=26 and not errors
 b.close()
