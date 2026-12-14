"""Independent transforms and markers in the two layouts."""
import runpy
from pathlib import Path
from console_routes import routes
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as base,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=852,height=393),has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(5000)
 for page in ['knee-navigator.html#case=meniscus-ramp','shoulder-labrum.html?labrum267=slap-curve','orads-mri.html?ovcase=endo#real','liver-lesions.html','wrist-bone-atlas.html']:
  p.goto(base+page,wait_until='domcontentloaded')
  row=p.locator('atlas-ab:visible').first
  row.locator('.ref').click()
  dlg=p.locator('atlas-pair dialog[open]')
  dlg.wait_for()
  def hit(label):dlg.get_by_role('button',name=label,exact=True).click()
  def check(n):
   assert dlg.locator('.pane:visible').count()==n
   assert dlg.evaluate('e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1')
  check(2)
  panes=dlg.locator('.pane')
  for j in [1,0]:
   hit('Б' if j else 'А')
   hit('Метка')
   panes.nth(j).locator('img').evaluate('n=>n.decode()')
   panes.nth(j).tap()
   assert panes.nth(j).locator('.pin').is_visible()
   hit('+')
  hit('Ориентиры')
  assert dlg.locator('.pin:visible').count()==1
  hit('Ориентиры')
  hit('По одному');check(1)
  hit('Рядом');check(2)
  for w,y,n in [(320,740,1),(640,320,2),(852,393,2)]:
   p.set_viewport_size(dict(width=w,height=y))
   p.wait_for_timeout(140)
   check(n)
   assert dlg.locator('.pin:visible').count()==n
  if page.startswith('knee'):p.screenshot(path='build/landscape-test.png')
  hit('Убрать')
  assert dlg.locator('.pin:visible').count()==1
  hit('Закрыть')
  print(page,'OK',flush=True)
 for page,selector,label in [('wrist-nerve-atlas.html#guyon-zone1','#reference','Запомнить А'),('shoulder-nerves.html?case=proximal','.nerveWindow svg','Выбрать Б')]:
  p.goto(base+page)
  p.locator(selector+' polygon').first.wait_for()
  p.locator(selector+' + atlas-ab').first.get_by_text(label).click()
 dlg.wait_for()
 check(2)
 assert not dlg.locator('polygon:visible').count()
 hit('Ориентиры')
 assert dlg.locator('.selected polygon:visible').count()
 assert not dlg.locator('.pane:not(.selected) polygon:visible').count()
 hit('А');hit('Ориентиры')
 assert dlg.locator('.selected polygon:visible').count()
 hit('Закрыть')
 assert not errors,errors
 b.close()
