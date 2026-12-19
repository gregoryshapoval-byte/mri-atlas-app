import os,runpy
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
h['serve'].__wrapped__.__globals__['ROOT']=Path(os.getenv('ATLAS_RUNTIME',h['ROOT']))
with h['serve']() as base,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=360,height=800),has_touch=True)
 p.set_default_timeout(5000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)[:110]))
 count=0
 for area in 'brain orbits knee shoulder wrist foot breast female-pelvis male-pelvis bones'.split():
  p.goto(base+'region.html?area='+area)
  p.locator('.brainRow').first.wait_for(state='attached')
  rows=p.evaluate("""async()=>{
   const rows=Array.from(document.querySelectorAll('.brainRow>img'));
   for(const img of rows){img.loading='eager';await img.decode();
    if(!img.naturalWidth||!decodeURIComponent(img.src).includes('viewBox="0 0 48 48"'))throw Error(img.src.slice(0,80))}
   return rows.length;
  }""")
  print(area,rows,flush=True);count+=rows
  assert not p.locator('.consoleRoutes summary:not([data-glyph19])').count(),area
  if area!='bones':
   assert p.locator('.menu19 .qGrid svg').count()==12
   p.locator('.qGrid button').first.click()
   assert p.locator('.qTopics>button:not(:has(svg))').count()==0
   p.keyboard.press('Escape')
 p.goto(base+'region.html?area=elbow')
 p.locator('.menu19 .qGrid').wait_for()
 assert p.locator('.menu19 .qGrid svg').count()==9
 assert not p.locator('.menu19 .qGrid button:not(:has(svg))').count()
 assert not p.locator('.consoleRoutes summary:not([data-glyph19])').count()
 for area in 'spine hip abdomen face-neck temporal-bone lower-limb upper-limb'.split():
  p.goto(base+'region.html?area='+area)
  assert not p.locator('.menu19,[data-glyph19]').count()
 print(count,'rows',errors,flush=True)
 assert count>200 and not errors
 groups=0
 for f in 'foot-mri wrist-mri hand-mri knee-mri shoulder-mri female-pelvis-mri male-pelvis-mri'.split():
  p.goto(base+f+'.html')
  p.locator('.anatomyMenuButton').first.click()
  p.locator('.groupOpen .brainMenuGlyph').first.wait_for()
  n=p.locator('.groupOpen').count()
  assert n==p.locator('.groupOpen .brainMenuGlyph').count(),f
  groups+=n
 p.goto(base+'orbits-anatomy.html')
 assert p.locator('#orbitGroups summary .brainMenuGlyph').count()==6
 print(groups,'groups + 6 orbits',errors)
 assert not errors
