"""Prepared A/B must leave the manual slots and the selected case intact."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
examples=[
 ('knee-navigator.html#case=meniscus-ramp','Задний корень'),
 ('knee-navigator.html#case=meniscus-zip-lateral','Менискофеморальная'),
 ('knee-navigator.html#case=subchondral-sifk','корональная T2 FS'),
 ('shoulder-labrum.html?labrum267=slap-curve','Подгубная борозда'),
 ('orads-mri.html?ovcase=endo#real','Справа киста, слева дисгерминома'),
 ('liver-lesions.html','метастазы'),
 ('optic-pathway.html','Хиазма'),
 ('ankle-ligaments.html','дельт'),
 ('wrist-bone-atlas.html','ориентир'),
 ('wrist-cartilage-atlas.html','ориентир'),
]
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=320,height=740))
 p.set_default_timeout(10000)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 for path,label in examples:
  p.goto('about:blank')
  p.goto(url+path,wait_until='domcontentloaded')
  row=p.locator('atlas-ab:visible').first
  field=row.locator('.field')
  field.click()
  assert field.get_attribute('aria-expanded')=='true'
  assert '1,5 Тл' in row.locator('aside div').inner_text()
  field.click()
  assert row.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
  if path==examples[0][0]:
   row.get_by_text('Запомнить А').click()
   saved=p.evaluate("sessionStorage.getItem('atlas-pair-v1')")
   assert saved
  initial=p.url
  row.locator('.ref').click()
  modal=p.locator('atlas-pair dialog[open]')
  name=modal.locator('.name')
  assert label in name.inner_text(),(path,name.inner_text())
  def image():
   return modal.locator('img:visible').evaluate('async e=>{await e.decode();return [e.src,e.style.cssText]}')
  ref=image()
  for key in ['+','А','Б','Закрыть']:
   modal.get_by_role('button',name=key,exact=True).click()
   if key=='А':assert image()!=ref
   if key=='Б':assert image()==ref
  modal.wait_for(state='detached')
  assert initial==p.url and saved==p.evaluate("sessionStorage.getItem('atlas-pair-v1')")
  print(path,'OK')
 assert not errors,errors
