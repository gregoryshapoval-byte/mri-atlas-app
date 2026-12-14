"""Linked atlas landmarks, image overlays and alternative diagrams in the prepared runtime."""
from pathlib import Path
from playwright.sync_api import TimeoutError as PlaywrightTimeout
import runpy
from console_routes import routes

h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820))
 p.set_default_timeout(6500)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 def visit(path):
  print(path,flush=True)
  p.goto(url+path,wait_until='domcontentloaded')
 def loc(selector):return p.locator(selector).first
 def press(selector):loc(selector).press('Enter')
 def mode(label):p.locator('atlas-switch').get_by_text(label,exact=True).first.click()
 for case,pin,dash in [('ramp',1,'4 3'),('zip-lateral',0,'none')]:
  visit('knee-navigator.html#case=meniscus-'+case)
  marker='#kReader[open] [data-pin="'+str(pin)+'"]'
  press(marker)
  ring=loc('#kReader .ka-reference circle[stroke-dasharray]')
  assert ring.get_attribute('stroke-dasharray')==dash
  assert ring.get_attribute('stroke')==loc(marker+' path').get_attribute('stroke')
  assert loc('#kReader .ka-reference image').get_attribute('href')
  assert loc('#kReader .ka-links a').get_attribute('href').startswith('knee-mri.html?series=653-')
 visit('wrist-nerve-atlas.html#guyon-zone1')
 zone='#scheme path[data-zone=deep]'
 press(zone)
 assert '16' in loc('#sliceName').text_content()
 field='#reference [data-site=deep] polygon'
 assert loc(field).get_attribute('fill')==loc(zone).get_attribute('stroke')
 mode('Только точки')
 assert loc(field).is_visible() and not loc('#reference text').is_visible()
 mode('Без меток')
 assert not loc(field).is_visible() and loc('#reference image').is_visible()
 press('#scheme path[data-zone=trunk]')
 assert '12' in loc('#sliceName').text_content()
 assert loc('#reference polygon').is_visible()
 visit('shoulder-nerves.html?case=proximal')
 tree='.nerveTree [data-corridor=distal]'
 press(tree)
 poly=loc('.nerveWindow polygon')
 assert poly.is_visible() and not loc('.nerveWindow text').is_visible()
 assert poly.get_attribute('fill')==loc(tree+' circle').get_attribute('fill')
 mode('Подписи')
 assert loc('.nerveWindow text').is_visible()
 press('.nerveWindow polygon')
 assert loc('.nerveTree [data-corridor=proximal]').evaluate('n=>n.style.opacity')=='0.3'
 for route,selector in [('shoulder-stage7.html?case=sprain','#diagram svg'),('orads-mri.html','.female-case-scheme svg')]:
  visit(route)
  mode('Патология')
  before=loc(selector).inner_html()
  mode('Норма')
  assert before!=loc(selector).inner_html()
  mode('Патология')
  assert before==loc(selector).inner_html()
 print('Landmarks and modes OK',flush=True)
 missing=[]
 for route in routes:
  p.goto(url+route+'.html',wait_until='domcontentloaded')
  try:loc('atlas-ab:visible button:visible:text("Схема")').wait_for(timeout=2900)
  except PlaywrightTimeout:
   missing.append(route)
 assert not missing,missing
 assert not errors,errors
 print('Image to diagram shortcuts',len(routes))
 b.close()
