"""Check distal MSK home menus against the prepared runtime and the actual viewers."""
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
  body=viewer+'\nwindow.activeLayer=()=>panels[0]?.ann;'))
 def close():p.locator('.qSheet [aria-label="Закрыть"]').click()
 for area in ['wrist','foot']:
  home=url+'region.html?area='+area
  p.goto(home)
  if area=='wrist':
   p.evaluate("sessionStorage.setItem('tfccStage4:central',JSON.stringify({mode:'1.5',id:'mixed-disc'}))")
  tiles=p.locator('#'+area+'Start .qGrid > *')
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
  p.locator('.qTopics button:not(.atlasCiteBtn)').nth(2 if area=='wrist' else 1).click()
  link=p.locator('.qSheet .qRow a').last
  p.locator('.qSheet').evaluate('d=>d.scrollTop=d.scrollHeight')
  p.wait_for_timeout(240)
  y=p.locator('.qSheet').evaluate('d=>d.scrollTop')
  link.click()
  p.wait_for_selector('.tfcc-frame' if area=='wrist' else '#photos274 img')
  p.go_back()
  p.wait_for_selector('.qSheet[open] .qLast')
  assert abs(p.locator('.qSheet').evaluate('d=>d.scrollTop')-y)<5
  close()
  tiles.nth(1).click()
  p.click('.qTool')
  if area=='wrist':
   p.wait_for_selector('#nav-list article')
   assert p.input_value('#nav-location')=='Локтевая сторона'
  else:
   p.wait_for_selector('.d3 .bands button')
   assert p.locator('.d3 .bands button').count()==6
   p.locator('.d3 .layers button').last.click()
   p.locator('.d3 .bands button').last.click()
   assert p.locator('.d3 .atlas a').count()==3
   p.locator('.d3 .cases button').last.click()
   p.wait_for_selector('#case274-deltoid-deep-partial')
  p.go_back()
  p.wait_for_selector('.qTool')
  close()
  paths={}
  for i in range(13):
   if i==12:
    p.locator('.atlasQuick .qHead button').last.click()
    p.locator('.qSheet .qName').first.click()
    p.locator('.qSheet .qBody button').last.click()
    close()
   tiles.nth(i%12).click()
   topics=p.locator('.qTopics button:not(.atlasCiteBtn)')
   assert topics.count()>=3
   for j in range(topics.count()):
    topics.nth(j).click()
    if j==0:p.wait_for_selector('.qSheet .qRow.qNormal')
    entries=p.locator('.qSheet .qRow a').evaluate_all("""async links=>Promise.all(links.map(async a=>{
     const img=a.querySelector('img');await img.decode();return [a.href,img.src]}))""")
    assert entries
    for href,src in entries:
     assert paths.setdefault(href,src)==src
    p.locator('.qSheet [aria-label="Назад"]').click()
   close()
  tiles.first.click()
  p.locator('.qTopics button:not(.atlasCiteBtn)').nth(1).click()
  pinned=p.locator('.qRow a').last.get_attribute('href')
  p.locator('.qRow button[aria-pressed]').last.click()
  p.locator('.qSheet .qBody button').first.click()
  p.reload()
  tiles.first.wait_for()
  assert tiles.first.get_attribute('href')==pinned

  assert len(paths)==(79 if area=='wrist' else 87)
  print(area,len(paths))
  assert len([href for href in paths if '-mri.html?' in href])==(16 if area=='wrist' else 32)
  for href,src in paths.items():
   p.goto(href,wait_until='domcontentloaded')
   try:
    if '-mri.html?' in href:
     p.wait_for_function('''src=>{
      const l=window.activeLayer?.(),q=new URLSearchParams(location.search);
      if(!l || ![...document.images].some(i=>i.src===src && i.naturalWidth && i.offsetWidth))return false;
      if(q.has('structure'))return l.selected===+q.get('structure');
      const mark=l.wristLandmark,f=l.v.series.frames[l.v.index];
      return mark===q.get('landmark') && l.slice(f,l.v.series).points.some(pt=>
       l.data.wristLandmarks[mark].structures.includes(pt.structure)&&l.active().has(pt.filter)&&!l.hiddenStructures.has(pt.structure))
     }''',arg=src)
    elif area=='wrist':
     p.wait_for_function('''src=>{
      const frame=[...document.querySelectorAll(location.hash==='#guyon-normal'?'#reference image':'#image,.tfcc-frame image')].find(i=>i.getBoundingClientRect().width);
      return document.querySelector('.wBar')?.dataset.case===location.hash.slice(1).split('/')[0] &&
       frame && new URL(frame.getAttribute('href'),location.href).href===src
     }''',arg=src)
    else:
     p.wait_for_function('''src=>{
      const q=new URLSearchParams(location.search),shot=location.hash.slice(1)||'shot-0';
      const img=document.getElementById('case274-'+q.get('case274'))?.querySelector('#photos274 #'+shot+' .a274-frame img');
      return img?.src===src&&img.naturalWidth&&img.offsetWidth
     }''',arg=src)
   except Exception as exc:
    print('Mismatch',href,src,str(exc)[:115])
    errors.append(href)
 assert not errors,errors
 b.close()
