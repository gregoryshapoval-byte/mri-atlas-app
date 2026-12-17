"""Standard 1.5: old preferences, isolation, normal landmarks, clinical frames and return."""
import runpy
from pathlib import Path
from urllib.parse import urlparse,parse_qs
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw);p=b.new_page(viewport={'width':360,'height':800},has_touch=True)
 errors=[];p.on('pageerror',lambda e: errors.append(str(e)));p.set_default_timeout(6200)
 base=url+'region.html?area=brain'
 def home():
  p.goto(base);p.wait_for_selector('#brainStart')
 def close():p.locator('.qSheet [aria-label="Закрыть"]').click()
 home()
 key='atlas.brain.findings.v1'
 old=dict(order=['small-vessel.html?case306=cmb1','swan','white','mass','ring','enhance','vent','atrophy','tonsil','vessels','nerve','therapy'],size=9,closed=True)
 p.evaluate('([k,s])=>localStorage.setItem(k,JSON.stringify(s))',[key,old])
 home()
 tiles=p.locator('#brainStart .qGrid > *')
 assert not tiles.first.is_visible()
 p.locator('#brainStart .qHead button').first.click()
 assert tiles.count()==9 and tiles.first.get_attribute('href')==old['order'][0]
 p.evaluate("""async()=>{const {mountQuickAccess}=await import('./quick-access.js')
 const host=document.createElement('section');document.body.prepend(host);
 const groups=Array.from({length:6},(_,i)=>({key:'slot'+i,title:'Группа '+i,items:[{title:'Пример',caption:'Тест',url:'small-vessel.html?case306=cmb1',file:'neuro288/cmb1.png'}]}));
 const mount=()=>mountQuickAccess(host,{area:'fixture',groups});
 mount();mount();}""")
 assert p.locator('#fixtureStart .qGrid button').count()==6
 p.locator('#fixtureStart .qHead button').first.click()
 assert p.evaluate('k=>JSON.parse(localStorage[k]).closed',key) is False
 assert p.evaluate("JSON.parse(localStorage['atlas.fixture.findings.v1']).closed")
 p.evaluate("k=>localStorage.removeItem(k)",key)
 home()
 p.set_viewport_size(dict(width=640,height=280))
 tiles.nth(2).click()
 p.locator('.qTopics button:not(.atlasCiteBtn)').first.click()
 link=p.locator('.qSheet .qRow a').last
 link.scroll_into_view_if_needed();p.wait_for_timeout(240)
 y=p.locator('.qSheet').evaluate('d=>d.scrollTop')
 assert y>0
 link.click();p.wait_for_selector('.brainBrief');p.go_back()
 p.wait_for_selector('.qSheet[open]')
 assert abs(p.locator('.qSheet').evaluate('d=>d.scrollTop')-y)<5
 close()
 p.set_viewport_size(dict(width=360,height=800))
 tiles.first.click()
 p.locator('.qTopics button:not(.atlasCiteBtn)').first.click()
 p.locator('.qNormal a').first.click()
 p.wait_for_selector('.pointPopup:visible')
 p.locator('a.viewerBack[href="region.html?area=brain"]').first.click()
 p.wait_for_selector('.qSheet .qNormal.qLast')
 close()
 pairs={};normals={}
 for i in range(13):
  if i==12:
   p.locator('#brainStart .qHead button').last.click()
   p.locator('.qSheet .qName').first.click()
   p.locator('.qSheet .qBody button').last.click()
   close()
  tiles.nth(i%12).click()
  topics=p.locator('.qTopics button:not(.atlasCiteBtn)')
  assert topics.count()>=2
  for j in range(topics.count()):
   topics.nth(j).click()
   assert p.locator('.qSheet .qRow a').count()
   for a,img in p.locator('.qSheet .qRow a').evaluate_all('as=>as.map(a=>[a.href,a.querySelector("img").src])'):
    if a in pairs:assert pairs[a]==img
    if 'brain.html?' in a:normals[a]=img
    else:pairs[a]=img
   p.locator('.qSheet [aria-label="Назад"]').click()
  close()
 assert len(normals)==8 and len(pairs)==68
 points={'6881':'Лучистый венец','6642':'Тело мозолистого тела','6671':'передний рог','6760':'Гиппокамп','6295':'Миндалина мозжечка','4395':'Средняя мозговая артерия','3490527':'Тройничный нерв','3490748':'Лицевой нерв'}
 for a,img in normals.items():
  p.goto(a,wait_until='domcontentloaded')
  p.wait_for_selector('.pointPopup:visible')
  assert points[parse_qs(urlparse(a).query)['point'][0]] in p.locator('.pointPopup:visible').first.inner_text(),a
  assert p.evaluate("src=>[...document.images].some(i=>i.src===src)",img)
 for a,img in pairs.items():
  p.goto(a,wait_until='domcontentloaded')
  p.wait_for_selector('.brainBrief')
  assert p.input_value('#case306')==parse_qs(urlparse(a).query)['case306'][0],a
  image=p.locator('.tumorShot img:visible').first
  image.evaluate('e=>e.decode()')
  assert image.evaluate('e=>e.src')==img,a
 assert not errors,errors
 print('68 cases, 8 anatomical landmarks, area isolation, migration and return verified')
