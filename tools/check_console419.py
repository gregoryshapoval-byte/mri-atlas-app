"""Run after prepare_runtime.py. Set CHROMIUM to a Playwright-compatible Chromium binary."""
from pathlib import Path
import os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'build/runtime-assets'
base='http://127.0.0.1:8137/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
 p=b.new_page(viewport={'width':360,'height':780})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  path=(root/urlparse(r.request.url).path.lstrip('/')).resolve()
  if root in path.parents and path.is_file():r.fulfill(path=path)
  else:errors.append(r.request.url);r.fulfill(status=404,body='')
 p.route('**/*',serve)
 def go(path):
  p.goto(base+path,timeout=40000)
  p.wait_for_timeout(250)
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),path
 go('index.html')
 for q,key in [('FIGO миома','myomaGuide'),('Parks','parksDiagrams'),('St James','jamesDiagrams'),('Garg','stage8Classification'),('S3','#s3'),('S4','#s4'),('clustered-ring','texture419'),('clumped','texture419'),('Что видно на МРТ плеча','shoulder-visibility'),('Schizas','schizas'),('RAMP','rampClassification335'),('PSAD','primaryVolume'),('BI-RADS','tab-birads'),('Hepple','hepple274')]:
  p.fill('#areaSearch',q)
  p.wait_for_timeout(160)
  href=p.locator('#searchList252 a').first.get_attribute('href',timeout=4000)
  print(q,href,flush=True)
  assert key in href,(q,href)
 p.fill('#areaSearch','')
 p.click('#openGuide419')
 p.fill('#guide419 input','Паркс')
 assert p.locator('#guide419 a').count()==1
 p.click('#guide419 a')
 p.wait_for_selector('#parksDiagrams figure')
 p.go_back()
 p.wait_for_selector('#guide419[open]')
 assert p.input_value('#guide419 input')=='Паркс'
 p.click('#guide419 header button')
 for area in ['face-neck','abdomen','upper-limb','lower-limb']:
  go('region.html?area='+area)
  assert p.locator('.sectionCard').count()==0
  assert p.locator('#openGuide419').is_visible()
  assert p.evaluate("""async id=>{
   const r=(await import('./anatomy-regions.js')).regions.find(r=>r.id===id);
   const urls=[...document.links].map(a=>a.getAttribute('href'));
   return r.items.every(i=>urls.includes(i.url))
  }""",area)
  p.click('#openGuide419')
  assert p.locator('#guide419 a').count()>0
  p.click('#guide419 header button')
  p.fill('#moduleSearch',{'abdomen':'Печень','face-neck':'Лицевой нерв','upper-limb':'костный мозг','lower-limb':'переломы'}[area])
  assert p.locator('#cards a.brainRow:visible').count(),area
 go('prostate-cancer.html?guide419=primaryVolume#primaryVolume')
 p.fill('#pd-volume','40')
 p.select_option('#pd-score','1')
 for psa,band in [('3,99',0),('4',1),('5.999',1),('6',2),('8',2),('8,01',3)]:
  p.fill('#pd-psa',psa)
  assert p.locator('#primaryVolume td.hit').get_attribute('data-col')==str(band),psa
 for invalid in ['','-1','1e9']:
  p.fill('#pd-psa',invalid)
  assert not p.locator('#primaryVolume td.hit').count(),invalid
 p.click('#pd-calc')
 for key,val in [('ap',40),('tr',50),('cc',50),('psa','5,2')]:p.fill('#pd-'+key,str(val))
 assert p.locator('#primaryVolume td.hit').get_attribute('data-col')=='1'
 assert not errors,errors
 print('PASS console, regional navigation and PSAD')
 b.close()
