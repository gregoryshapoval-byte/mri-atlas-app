"""Cross-module case identity, personal lists and origin. Run after prepare_runtime."""
import runpy
from pathlib import Path
from urllib.parse import urlsplit, parse_qs

h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
cases=[
 ('knee','СИФК','#case=subchondral-sifk','.kPhoto img','[aria-label="Следующий кадр"]'),
 ('shoulder','банкарт','labrum267=bankart-conventional','.ls4-frame img',None),
 ('wrist','центральный дефект','#central','.tfcc-frame',None),
 ('male-pelvis','PI-RADS','case338=esur-pz3','.primary4-viewport img','.primary4-paging button:last-child'),
 ('female-pelvis','узел миометрия','caseMyoma=typical','[data-fc="myoma-typical"]',None),
 ('male-pelvis','VI-RADS','urinaryCase=vi3','.pcStrip[data-case=vi3]','.u9bar button:last-child'),
 ('female-pelvis','ВИРАДС','urinaryCase=vi3','.pcStrip[data-case=vi3]','.u9bar button:last-child'),
 ('orbits','неврит','topic=optic-neuritis','#orbitBar','#next'),
 ('brain','ограничение диффузии','case306=series-watershed','.brainBrief',None)
]
with h['serve']() as base,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820))
 p.set_default_timeout(15000)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 for area,term,key,selector,next_button in cases:
  menu='region.html?area='+area
  p.goto(base+menu)
  p.fill('#moduleSearch',term)
  p.locator('.areaMatches a').first.click()
  p.wait_for_selector(selector)
  assert key in p.url,p.url
  if next_button:p.locator(next_button).first.click()
  if area=='knee':p.click('.kReview > summary')
  if area=='orbits':p.click('button.review13')
  if area=='wrist':p.click('.wrist-tools summary')
  fav=p.locator(f'[data-favorite-id*="{key}"]:visible').first
  fav.wait_for()
  entry=fav.get_attribute('data-favorite-id')
  if fav.get_attribute('aria-pressed')!='true':fav.click()
  assert fav.get_attribute('aria-pressed')=='true'
  params=parse_qs(urlsplit(p.url).query)
  photo=p.get_attribute(selector,'src') if selector.endswith('img') else None
  if key=='urinaryCase=vi3':
   p.locator(f'header a[href="{menu}"]').click()
   p.wait_for_url(base+menu)
  else:p.goto(base+menu)
  p.locator('.areaShortcuts button').first.click()
  local=p.locator(f'.areaMatches a[href*="{key}"]').first
  local.wait_for()
  if key=='urinaryCase=vi3':assert 'pelvisOrigin='+area.split('-')[0] in local.get_attribute('href')
  p.goto(base+'index.html')
  for view in ['favorites','recent']:
   p.click('#homeMore359')
   p.click('[data-search-view='+view+']')
   link=p.locator(f'a[data-search-entry="{entry}"]')
   link.wait_for()
   for k in ['frame','panel306','pelvisOrigin']:
    if k in params:assert parse_qs(urlsplit(link.get_attribute('href')).query).get(k)==params[k],(entry,k,link.get_attribute('href'))
  link.click()
  p.wait_for_selector(selector)
  assert key in p.url
  if photo:assert photo==p.get_attribute(selector,'src')
  print(area,key,'PASS',flush=True)
 for area in ['knee','wrist','shoulder']:
  for kind,back in [('marrow','#backRegion'),('lesions','#originBack')]:
   menu='region.html?area='+area
   p.goto(base+menu)
   a=p.locator(f'a[href="bone-{kind}.html?from={area}"]').first
   a.evaluate('a=>{for(let n=a.parentElement;n;n=n.parentElement)if(n.matches("details"))n.open=true}')
   a.click()
   p.click(back)
   p.wait_for_url(base+menu)
   print(area,kind,'PASS',flush=True)
 p.goto(base+'index.html')
 p.click('#homeMore359')
 p.click('[data-search-view=recent]')
 p.click('#clearRecent252')
 assert not p.locator('a[data-search-entry]').count()
 p.click('#homeMore359')
 p.click('[data-search-view=favorites]')
 assert p.locator('a[data-search-entry]').count()==8
 assert not errors,errors
 b.close()
