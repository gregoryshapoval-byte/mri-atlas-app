"""Check the profile actually rendered, switching cases, text overflow and the 1.5 T fallback."""
import os,runpy
from pathlib import Path
from console_routes import routes
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
extra=['knee-navigator#case=meniscus-ramp','wrist-nerve-atlas','biceps-elbow','orads-mri','prostate-adt','prostate-comparisons','morton-neuroma','breast-birads','dural-av-fistula','knee-tissues','knee-nerves','knee-arthritis','knee-bursae','acl-postop','shoulder-hill-sachs','foot-stress','pelvis-stress','shoulder-arthritis','patellofemoral']
with h['serve']() as base,h['sync_playwright']() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport=dict(width=320,height=740))
 p.set_default_timeout(10500)
 p.set_default_navigation_timeout(35000)
 errors=[]
 p.on('pageerror',lambda e: errors.append((path,str(e))))
 seen=set()
 for path in routes+extra+['knee-navigator#case=meniscus-zip-lateral','knee-navigator#case=subchondral-sifk']:
  try:
   page,_,anchor=path.partition('#')
   p.goto(base+page+'.html#'+anchor,wait_until='domcontentloaded')
   row=p.locator('atlas-ab:visible').first
   btn=row.locator('.field')
   btn.wait_for()
   btn.click()
   box=row.locator('aside div:visible')
   data=box.inner_text()
   key=box.get_attribute('data-profile')
   assert key and all(x in data for x in ['1,5 Тл','Серия и плоскость','В заключении','Ограничение','PMC']),data[:100]
   assert box.evaluate('n=>n.scrollWidth<=n.clientWidth+1&&n.getBoundingClientRect().right<=innerWidth+2'),box.bounding_box()
   expected={'meniscus-ramp':'ramp','meniscus-zip-lateral':'zip','subchondral-sifk':'sif'}.get(anchor[5:])
   if expected:assert key==expected,key
   seen.add(key)
   btn.click()
   box.wait_for(state='hidden')
   print(path,key,flush=True)
  except Exception as e: errors.append((path,str(e)[:160]))
 print('Routes',len(routes+extra),'Distinct profiles opened',len(seen),'Errors',errors)
 assert not errors,errors
 b.close()
