"""Clinical filters, single zoom, history and return through an anatomy page."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820));p.set_default_timeout(6200)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def visit(path):
  p.goto(url+path,wait_until='domcontentloaded')
  p.locator('atlas-ab:visible').first.wait_for()
  p.wait_for_timeout(280)
 def history():
  p.locator('atlas-recent:visible').last.get_by_role('button',name='Последние патологии').click()
  return p.locator('atlas-recent dialog[open] a')
 for path,selector in [('ankle-ligaments','#ankle-case'),('elbow-clinical','#elbow-case'),('meningioma','#case306')]:
  visit(path+'.html')
  sel=p.locator(selector)
  if sel.locator('option').count()<2:continue
  if not sel.is_visible():p.locator('.intro14').click()
  sel.select_option(index=1)
  p.wait_for_timeout(130)
  assert not sel.is_visible()
  p.locator('.choice15:visible,.intro14:visible').first.click()
  assert sel.is_visible()
  print(path,'fold OK')
 for path in ['wrist-druj','adenomyosis','prostate-cancer','optic-pathway','liver-lesions','breast-real']:
  visit(path+'.html')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 visit('knee-navigator.html#case=meniscus-ramp')
 pos=lambda:p.locator('.kTools').bounding_box()['y']
 top=pos()
 p.locator('.kTools button').nth(1).click();p.wait_for_timeout(160)
 assert abs(pos()-top)<2
 p.locator('.kTools button').last.click()
 frame=p.locator('.kPhoto img').get_attribute('src')
 row=p.locator('#kReader atlas-ab').first
 row.get_by_text('На весь экран').click()
 dlg=p.locator('atlas-pair dialog')
 dlg.get_by_text('+',exact=True).click()
 dlg.get_by_text('Закрыть').click()
 p.wait_for_timeout(100)
 visit('knee-mri.html')
 links=history()
 assert links.count()==5,links.all_inner_texts()
 print(links.all_inner_texts())
 assert 'менискокапсулярного' in links.first.inner_text()
 links.first.click()
 p.locator('.kPhoto img').wait_for();p.wait_for_timeout(500)
 assert p.locator('.kPhoto img').get_attribute('src')==frame
 assert p.locator('.kTools button').last.inner_text()=='Приблизить'
 row.get_by_text('На весь экран').click()
 assert dlg.locator('.scale button').nth(1).inner_text()=='140%'
 print('return OK')
 b.close()
 assert not errors,errors
