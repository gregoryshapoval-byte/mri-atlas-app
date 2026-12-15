"""Check the legacy entrance, deep links, shared pages and uterine landmarks."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw);p=b.new_page(viewport=dict(width=393,height=820));p.set_default_timeout(10000)
 errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(url+'region.html?area=pelvis')
 p.locator('#cards nav a[href*="female-pelvis"]').first.click()
 assert p.locator('.pelvicStart .qGrid button').first.wait_for() is None
 p.goto(url+'female-pelvis-clinical.html?vagcase=skene#cysts');p.wait_for_selector('[data-fc="vag-skene"]')
 assert not p.locator('#previousStudies').evaluate('e=>e.open')
 assert 'caseMyoma' in p.locator('main nav a[href*="fibroids"]').first.get_attribute('href')
 p.goto(url+'female-pelvis-clinical.html#cervix-fibrosis')
 p.wait_for_selector('#cervix-fibrosis')
 print('old links OK')
 a=p.evaluate("""async()=>{const {withFemalePelvisOrigin:f}=await import('./female-pelvis-navigation.js');const {cases,normalLinks}=await import('./female-pelvis-navigator-data.js');return [...['presacral-masses.html','peritoneum-spaces.html','pelvis-stress.html','bladder-urethra.html','female-pelvis-mri.html?nodes=all&series=629-contraste_&frame=9'].map(f),...normalLinks(cases.find(c=>c.id==='adeno-diffuse'))]}""")
 for i,v in enumerate(a):
  p.goto(url+v)
  if i<5:p.wait_for_selector('a[href*="area=female-pelvis"]')
  if i>=4:p.wait_for_selector('#viewers canvas')
  if i>=5:p.get_by_text('Переходная зона',exact=True).first.wait_for(state='attached')
  print(v)
 assert not errors,errors
