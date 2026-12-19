"""Test on locally served prepared assets with ATLAS_URL and CHROMIUM."""
from playwright.sync_api import sync_playwright
import os
base=os.getenv('ATLAS_URL','http://127.0.0.1:8153/').rstrip('/')+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 p=b.new_page(viewport=dict(width=320,height=740),has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('response',lambda r: errors.append((r.url,r.status)) if r.status>=400 else None)
 p.set_default_timeout(20000)
 p.goto(base+'index.html')
 pairs={'рак носоглотки':'naso','рак языка':'tongue','боковая киста шеи':'node','опухоль Уортина':'gland','липома супинатора':'arm','АЛО бедра':'leg','денервация переднего межкостного нерва':'forearm','повреждение Мореля — Лавалле':'thigh','повреждение хамстрингов':'thigh','денервация приводящих мышц':'adductor'}
 for q,k in pairs.items():
  p.fill('#areaSearch',q)
  hit=p.locator('#searchList252 a').first.get_attribute('href')
  assert hit.startswith('focus21.html?topic='+k),(q,hit)
 print('Search',len(pairs),flush=True)
 p.fill('#areaSearch','синдром Парсонейджа — Тёрнера')
 link=p.locator('#searchList252 a').first
 assert link.get_attribute('href')=='shoulder-stage8.html?case=plexus',link.get_attribute('href')
 link.click()
 p.locator('img[src*="plexus-198.jpg"]').first.evaluate('img=>img.decode()')
 seen=set()
 for topic in dict.fromkeys(pairs.values()):
  p.goto(base+'focus21.html?topic='+topic,wait_until='domcontentloaded')
  p.wait_for_selector('#choices button')
  p.locator('#focus summary').click()
  assert p.locator('#schema svg').is_visible()
  p.locator('#report summary').click()
  fields=p.locator('textarea')
  fields.first.fill('LOCAL-TEST')
  assert not p.evaluate("JSON.stringify([history.state,localStorage,sessionStorage]).includes('LOCAL-TEST')")
  p.locator('#ref summary').click()
  for button in p.locator('#choices button').all():
   button.click()
   p.locator('#image').evaluate('img=>img.decode()')
   key=button.get_attribute('data-frame')
   assert p.locator('#image').get_attribute('src')=='evidence21/'+key+'.jpg'
   assert 'shot='+key in p.url and button.get_attribute('aria-pressed')=='true'
   assert p.locator('#source a').first.get_attribute('href').startswith('https://doi.org/10.')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),topic
   seen.add(key)
  p.click('[data-z="2"]')
  if p.locator('#pair').is_visible():
   p.click('#pair')
   p.locator('#image').evaluate('img=>img.decode()')
   p.locator('#choices button').last.click()
   p.wait_for_selector('[data-z="2"][aria-pressed=true]')
  assert fields.first.input_value()=='LOCAL-TEST'
  print(topic,len(seen),flush=True)
 assert len(seen)==23
 for page in ['neck-nodes','salivary-glands','neck-spaces','soft-tissue-tumors','tunnel-neuropathies']:
  p.goto(base+page+'.html',wait_until='domcontentloaded')
  link=p.locator('a[href^="focus21.html"]').first
  link.wait_for(state='visible')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),page
  print(page,link.inner_text(),flush=True)
 for query,expected in [('?from=upper-limb&compare256=0','arm'),('?compare256=0','leg')]:
  p.goto(base+'soft-tissue-tumors.html'+query)
  link=p.locator('#compare256-0 a[href^="focus21.html"]').first
  link.wait_for(state='visible')
  assert link.get_attribute('href').endswith('='+expected)
 for area,expected in [('upper-limb','arm'),('lower-limb','leg')]:
  p.goto(base+'region.html?area='+area)
  p.click('.guidePair419 button:last-child')
  assert p.locator('#guide419 a[href="focus21.html?topic='+expected+'"]').count()==1
 assert not errors,errors
 b.close()
