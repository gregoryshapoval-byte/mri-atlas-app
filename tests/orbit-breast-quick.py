"""Check orbital and breast quick menus, anatomical selection and clinical image destinations."""
import runpy
from urllib.parse import urlparse,parse_qs
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820),has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(5000)
 viewer=(h['ROOT']/'brain.js').read_text()
 p.route('**/brain.js',lambda route:route.fulfill(content_type='application/javascript',
  body=viewer+'\nwindow.activeStructure=id=>{const p=panels[0], a=p?.ann;  return !!(a?.markers && a.active().has(id) && a.data.slices[p.series.frames[p.index].annotation]?.points.some(pt=>pt.filter===id))};'))
 def close():p.locator('.qSheet [aria-label="Закрыть"]').click()
 for area in ['orbits','breast']:
  home=url+'region.html?area='+area
  p.goto(home)
  tiles=p.locator('.atlasQuick .qGrid > *')
  tiles.first.wait_for()
  assert tiles.count()==12
  for w in (320,852,393):
   p.set_viewport_size(dict(width=w,height=393 if w==852 else 820))
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(area,w)
   assert tiles.evaluate_all('ts=>ts.every(t=>t.clientHeight>=44&&t.scrollWidth<=t.clientWidth)')
   tiles.first.click()
   assert p.locator('.qSheet').evaluate('d=>d.scrollWidth<=d.clientWidth')
   close()
  tiles.first.click()
  if area=='breast':p.locator('.qTopics button').first.click()
  link=p.locator('.qSheet .qRow a').last
  link.scroll_into_view_if_needed()
  p.wait_for_timeout(240)
  y=p.locator('.qSheet').evaluate('d=>d.scrollTop')
  link.click()
  p.wait_for_load_state()
  p.go_back()
  p.wait_for_selector('.qSheet[open] .qLast')
  assert abs(p.locator('.qSheet').evaluate('d=>d.scrollTop')-y)<5
  close()
  if area=='orbits':
   tiles.nth(1).click()
   p.locator('.qSheet .qTool').click()
   p.wait_for_selector('#coneGuide')
   p.go_back()
   p.wait_for_selector('.qSheet[open] .qTool')
   close()
  else:
   p.evaluate("sessionStorage.setItem('breastFrame:fibroadenoma','3')")
  paths={}
  for i in range(13):
   if i==12:
    p.locator('.atlasQuick .qHead button').last.click()
    p.locator('.qSheet .qName').first.click()
    p.locator('.qSheet .qBody button').last.click()
    close()
   tiles.nth(i%12).click()
   if area=='breast':
    topics=p.locator('.qTopics button')
    assert topics.count()>0
    for j in range(topics.count()):
     topics.nth(j).click()
     entries=p.locator('.qSheet .qRow a').evaluate_all("""async links=>Promise.all(links.map(async a=>{
      const img=a.querySelector('img');await img.decode();return [a.href,img.src]}))""")
     assert entries
     for href,src in entries:
      assert paths.setdefault(href,src)==src
     p.locator('.qSheet [aria-label="Назад"]').click()
    close()
    continue
   assert p.locator('.qSheet .qRow').first.evaluate('e=>e.classList.contains("qNormal")')==(area=='orbits' and i not in (7,8,11)),(area,i)
   entries=p.locator('.qSheet .qRow a').evaluate_all("""async links=>Promise.all(links.map(async a=>{
    const img=a.querySelector('img');await img.decode();return [a.href,img.src]}))""")
   for href,src in entries:
    assert paths.setdefault(href,src)==src
   close()
  tiles.first.click()
  if area=='breast':p.locator('.qTopics button').first.click()
  pinned=p.locator('.qRow a').last.get_attribute('href')
  p.locator('.qRow button').last.click()
  p.locator('.qSheet .qBody button').first.click()
  p.reload()
  tiles.first.wait_for()
  assert tiles.first.get_attribute('href')==pinned
  assert len(paths)==(104 if area=='orbits' else 75),len(paths)
  assert sum('orbit=' in path for path in paths)==(26 if area=='orbits' else 0)
  print(area,len(paths))
  for href,src in paths.items():
   p.goto(href,wait_until='domcontentloaded')
   try:
    p.wait_for_function("""src=>document.querySelector("#image[href]") ? new URL(document.querySelector("#image").getAttribute("href"),location.href).href===src && document.querySelector("#viewer").clientWidth>0 : Array.from(document.querySelectorAll(location.hash ? location.hash+' .bViewer img,'+location.hash+' figure.bViewer img' : 'img')).some(i=>i.src===src && i.naturalWidth && i.offsetWidth)""",arg=src,timeout=5200)
    query=parse_qs(urlparse(href).query)
    if 'topic' in query:
     assert p.input_value('#topic')==query['topic'][0],href
     assert p.inner_text('#count').split('/')[0].strip()==query['frame'][0],href
    if 'quickPhoto' in query:
     assert 'quickPhoto=' not in p.url
     if p.url.endswith('#cysts'):
      assert not p.locator('#cysts .case-answer').evaluate('e=>e.open')
    if 'orbit=' in href:
     p.wait_for_function('()=>window.activeStructure?.(Number(new URLSearchParams(location.search).get("orbit")))')
   except Exception as exc:
    print(str(exc)[:155])
    print('Mismatch',href,src,p.evaluate('Array.from(document.images).filter(i=>i.offsetWidth).map(i=>i.src).slice(0,4)'))
    errors.append(href)
 assert not errors,errors
 b.close()
