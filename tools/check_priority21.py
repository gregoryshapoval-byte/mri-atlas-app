"""Run against the prepared atlas served at ATLAS_URL."""
import os
from playwright.sync_api import sync_playwright
base=os.getenv('ATLAS_URL','http://127.0.0.1:8153/').rstrip('/')+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 p=b.new_page(viewport=dict(width=320,height=720))
 p.set_default_timeout(5000)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
 p.goto(base+'index.html')
 pairs={'эпидуральный абсцесс':'post21=abscess','послеоперационный фиброз':'post21=disc','гранулематозный простатит':'case338=focal-prostatitis','перекрут придатков':'acute21','первичный склерозирующий холангит':'duct21=psc','гемохроматоз и R2*':'iron21','холедохолитиаз':'duct21=single','аутоиммунный панкреатит':'pdac-aip','инфаркт яичка':'case10'}
 paths=[]
 for q,key in pairs.items():
  p.fill('#areaSearch',q)
  p.wait_for_function("key=>document.querySelector('#searchList252 a')?.href.includes(key)",arg=key)
  paths.append(p.locator('#searchList252 a').first.get_attribute('href'))
  if key=='post21=disc':assert p.locator('#searchList252 a[href*="rec-02"]').count()
 print(paths,flush=True)
 for i,path in enumerate(paths):
  p.goto(base+path)
  if i<2:
   p.locator('#opPhoto').evaluate('im=>im.decode()')
   assert p.locator('#opPhoto').get_attribute('src').endswith(['op5.jpg','op12.jpg'][i])
   if i==0:p.select_option('#opImage','1')
  if i==2:
   p.locator('#real338 img[src*="prostatitis-focal-a"]').first.evaluate('im=>im.decode()')
   p.get_by_text('Рак · гистология',exact=True).click()
   p.locator('#real338 img[src*="pz-cancer"]').first.evaluate('im=>im.decode()')
   p.evaluate('document.querySelector("#assessment").open=true')
   assert 'Учебный' in p.inner_text('#mode21')
   p.click('#clear21')
   assert 'не рассчитана' in p.inner_text('#calcResult')
   for k,v in [('Zone','PZ'),('T2','3'),('Dwi','3'),('Dce','+')]:p.select_option('#calc'+k,v)
   p.check('#adequate')
   assert p.inner_text('#calcResult')=='PI-RADS 4'
  if i==3:
   assert p.is_visible('#acute21[open] svg') and p.input_value('#ov-context')=='acute'
   assert not p.get_attribute('#ovResult','data-score')
   p.locator('#acute21 a').nth(1).click()
   p.wait_for_function("document.querySelector('#ovCaseSelect').value==='normal-atlas'")
  if i in (4,6):
   assert p.is_visible('#map21[open] svg')
   for j,key in enumerate(['bc-psc','bc-hilar','bc-stone']):
    p.locator('#levels21 button').nth(j).click()
    p.click('#pattern21')
    p.wait_for_selector('[data-feature="'+key+'"][aria-pressed=true]')
  if i==5:assert p.is_visible('#iron21[open] p')
  if i==7:p.wait_for_selector('#pdac-aip')
  if i==8:p.wait_for_selector('#case10')
  print(i,p.evaluate('document.documentElement.scrollWidth'),errors,flush=True)
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 assert not errors,errors
 b.close()
