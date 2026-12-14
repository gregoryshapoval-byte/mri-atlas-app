"""Run on the prepared runtime. Exercise references separately from clinical images."""
import json,runpy,subprocess
from pathlib import Path
from PIL import Image
from console_routes import routes
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
root=h['ROOT']
subprocess.run(['node','tools/build-structure-index.mjs','--check'],check=True)
index=json.loads((root/'structure-index.json').read_text())
views=0
for atlas,items in index.items():
 for sid,item in items.items():
  for series,title,n,src,w,height,points in item[2]:
   with Image.open(root/src) as im:assert im.size==(w,height),(atlas,sid,n)
   assert points and all(0<=pt[0]<w and 0<=pt[1]<height for pt in points)
   views+=1
print('Image geometry',views)
paths=[r for r in routes if not r.startswith(('breast-','shoulder-','wrist-')) and r not in ('cuff','biceps-tendon')]+['orads-mri']
targets={'prostate-cancer':9662,'perianal-cases':2848,'orbit-muscles':5014,'orbit-globe':865812,'optic-pathway':6340,'elbow-clinical':8256,'ankle-ligaments':1334,'cervical-cancer':3370,'rectal-cancer':2822}
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=320,height=720));p.set_default_timeout(6200)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 for path in paths:
  print(path,flush=True)
  p.goto(url+path+'.html'+('#simple/17b' if path=='bone-cysts' else ''),wait_until='domcontentloaded')
  rail=p.locator('atlas-structures:visible').first
  rail.wait_for()
  if path in targets:
   selector='[data-ref-id="'+str(targets[path])+'"]:visible'
   p.locator(selector).first.press('Enter')
   rail=p.locator('atlas-structures:visible').filter(has=p.locator('section:visible')).first
  else:rail.locator('.row button').first.click()
  rail.locator('section svg image').wait_for()
  sid=rail.locator('.row [aria-pressed=true]').get_attribute('data-id')
  if path in targets:assert int(sid)==targets[path]
  atlas=rail.get_attribute('data-atlas')
  images=index[atlas][sid][2]
  assert (atlas=='abdomen-ct')==(path=='liver-lesions')
  for i,view in enumerate(images):
   if i:rail.locator('nav button').nth(i).evaluate('n=>n.click()')
   assert rail.locator('image').get_attribute('href')==view[3]
   assert rail.locator('circle').first.get_attribute('cx')==str(view[6][0][0])
  rail.locator('svg').press('Enter')
  assert p.evaluate('document.documentElement.scrollWidth-innerWidth')<3
  rail.locator('nav button').last.evaluate('n=>n.click()')
  if path=='ankle-ligaments':
   p.locator('atlas-switch').get_by_text('Норма',exact=True).first.click()
   p.locator('atlas-targets [data-ref-id="9830"]').first.press('Enter')
   assert rail.locator('image').get_attribute('href')==index['foot-mri']['9830'][2][0][3]
  if path=='bone-cysts':
   p.locator('#frame').select_option('17a')
   p.wait_for_selector('atlas-structures[data-atlas="hip-mri"]')
 assert not errors,errors
 # SVG path bounding boxes include stroke joins. Tap the actual path in screen coordinates.
 touch=b.new_page(viewport=dict(width=393,height=820),has_touch=True,is_mobile=True)
 touch.set_default_timeout(5500)
 for page,id in [('prostate-cancer',9662),('orbit-muscles',5014),('ankle-ligaments',1334),('perianal-cases',2848),('perianal-cases',2135),('cervical-cancer',3370)]:
  touch.goto(url+page+'.html',wait_until='domcontentloaded')
  t=touch.locator('[data-ref-id="'+str(id)+'"]').first
  t.wait_for()
  t.evaluate('n=>n.scrollIntoView({block:"center"})')
  touch.wait_for_timeout(260)
  coords=t.evaluate('''n=>{
   if(n.localName==='path'){
    const p=n.getPointAtLength(n.getTotalLength()*.25).matrixTransform(n.getScreenCTM());
    return [p.x,p.y]
   }
   const r=n.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]
  }''')
  touch.touchscreen.tap(*coords)
  touch.locator('atlas-structures button[data-id="'+str(id)+'"][aria-pressed=true]').first.wait_for()
  print('Touch',page,id)
 print('OK',len(paths))
 b.close()
