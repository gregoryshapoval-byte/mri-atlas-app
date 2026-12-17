"""Check pelvic quick menus, anatomical selection and clinical image destinations."""
import runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820),has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(5000)
 viewer=(h['ROOT']/'source-mri-viewer.js').read_text()
 p.route('**/source-mri-viewer.js',lambda route:route.fulfill(content_type='application/javascript',
  body=viewer+'\nwindow.activeStructure=()=>panels[0]?.ann?.selected;'))
 def close():p.locator('.qSheet [aria-label="Закрыть"]').click()
 for area in ['male-pelvis','female-pelvis']:
  home=url+'region.html?area='+area
  p.goto(home)
  tiles=p.locator('.pelvicStart .qGrid > *')
  tiles.first.wait_for()
  assert tiles.count()==12
  for w in (320,852,393):
   p.set_viewport_size(dict(width=w,height=393 if w==852 else 820))
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(area,w)
   assert tiles.evaluate_all('ts=>ts.every(t=>t.clientHeight>=44&&t.scrollWidth<=t.clientWidth)')
   tiles.first.click()
   assert p.locator('.qSheet').evaluate('d=>d.scrollWidth<=d.clientWidth')
   close()
  if area=="male-pelvis":
   for slot,selector in [(5,"#primaryVolume[open]"),(9,"#followup"),(11,".viewerTop"),(2,"#results article")]:
    tiles.nth(slot).click()
    p.locator(".qSheet .qTool").click()
    p.wait_for_selector(selector,state="attached")
    if slot==2:assert "ADC" in p.inner_text(".pconsole-active")
    if slot==11:assert "nodes=all" in p.url
    p.go_back()
    p.wait_for_selector(".qSheet[open] .qTool")
    close()
  tiles.first.click()
  if area=='female-pelvis':p.locator('.qTopics button').nth(1).click()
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
  paths={}
  for i in range(13):
   if i==12:
    p.locator('.atlasQuick .qHead button').last.click()
    p.locator('.qSheet .qName').first.click()
    p.locator('.qSheet .qBody button').last.click()
    close()
   tiles.nth(i%12).click()
   if area=='female-pelvis':
    topics=p.locator('.qTopics button')
    assert topics.count()>=3
    for j in range(topics.count()):
     topics.nth(j).click()
     if j==0 and i!=8:p.wait_for_selector('.qSheet .qRow.qNormal')
     entries=p.locator('.qSheet .qRow a').evaluate_all("""async links=>Promise.all(links.map(async a=>{
      const img=a.querySelector('img');await img.decode();return [a.href,img.src]}))""")
     assert entries or p.locator('.qSheet .qTool').count()
     for href,src in entries:
      assert paths.setdefault(href,src)==src
     p.locator('.qSheet [aria-label="Назад"]').click()
    close()
    continue
   assert p.locator('.qSheet .qRow').first.evaluate('e=>e.classList.contains("qNormal")')==(area!='female-pelvis' or i!=8),(area,i)
   entries=p.locator('.qSheet .qRow a').evaluate_all("""async links=>Promise.all(links.map(async a=>{
    const img=a.querySelector('img');await img.decode();return [a.href,img.src]}))""")
   for href,src in entries:
    assert paths.setdefault(href,src)==src
   close()
  tiles.first.click()
  if area=='female-pelvis':p.locator('.qTopics button').nth(1).click()
  pinned=p.locator('.qRow a').last.get_attribute('href')
  p.locator('.qRow button').last.click()
  p.locator('.qSheet .qBody button').first.click()
  p.reload()
  tiles.first.wait_for()
  assert tiles.first.get_attribute('href')==pinned
  assert len(paths)==(95 if area=='male-pelvis' else 100),len(paths)
  assert sum('structure=' in path for path in paths)==(18 if area=='male-pelvis' else 13)
  print(area,len(paths))
  for href,src in paths.items():
   p.goto(href,wait_until='domcontentloaded')
   try:
    p.wait_for_function('src=>Array.from(document.images).some(i=>i.src===src && i.naturalWidth && i.offsetWidth)',arg=src,timeout=5200)
    if 'structure=' in href:
     p.wait_for_function('()=>window.activeStructure?.()===Number(new URLSearchParams(location.search).get("structure"))')
   except Exception as exc:
    print(str(exc)[:155])
    print('Mismatch',href,src,p.evaluate('Array.from(document.images).filter(i=>i.offsetWidth).map(i=>i.src).slice(0,4)'))
    errors.append(href)
 assert not errors,errors
 b.close()
