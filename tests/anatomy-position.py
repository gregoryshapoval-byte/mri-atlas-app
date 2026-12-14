"""Compare the rendered anatomy including masks before and after a return."""
import runpy,sys
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw)
 p=b.new_page(viewport=dict(width=393,height=820));p.set_default_timeout(9000)
 errors=[]
 p.on('pageerror',lambda e:errors.append((path,str(e)[:115])))
 for path in sys.argv[1:] or ['brain','knee-mri','wrist-mri','foot-mri','shoulder-mri','male-pelvis-mri','female-pelvis-mri','elbow-mri','hip-mri','perianal-mri']:
  try:
   p.goto(url+path+'.html',wait_until='domcontentloaded')
   stage=p.locator('.stage').first
   stage.wait_for()
   p.wait_for_timeout(500)
   if path=='brain':p.locator('#compare').check()
   selector=p.locator('.panelHead select').first
   if selector.locator('option').count()>1:selector.select_option(index=1)
   p.locator('.labelModes button').nth(1).click()
   stage.press('ArrowDown')
   stage.dispatch_event('wheel',dict(ctrlKey=True,deltaY=-100))
   p.wait_for_timeout(740)
   def read():
    return p.evaluate("""()=>[...document.querySelectorAll('#viewers .panel')].map(n=>[n.querySelector('select').value,n.querySelector('.slice').value,n.querySelector('.stage img').style.transform,n.querySelector('.labelModes button[aria-pressed=true]')?.textContent,n.querySelector('.screenLabels').childElementCount])""")
   before=read()
   pixels=lambda:stage.locator("canvas.anatomyScene").evaluate("n=>n.toDataURL()")
   image=pixels()
   assert len(image)>30000, 'empty canvas'
   colors=stage.locator('canvas.anatomyScene').evaluate('''n=>{
    const d=n.getContext('2d').getImageData(0,0,n.width,n.height).data;
    let color=0;
    for(let i=0;i<d.length;i+=16)if(Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])>10)color++;
    return color
   }''')
   if path=='brain':assert colors>0
   overlay=lambda:stage.locator('.screenLabels').evaluate("n=>n.innerHTML")
   shapes=overlay()
   print('color samples',path,colors,'SVG',len(shapes))

   p.goto(url+'region.html?area=knee',wait_until='domcontentloaded')
   p.go_back(wait_until='domcontentloaded')
   stage.wait_for();p.wait_for_timeout(1000)
   after=read()
   same=pixels()==image and shapes==overlay()
   print(path,before,after if before!=after else 'state OK','pixels',same,flush=True)
   if before!=after or not same:errors.append((path,'return'))
  except Exception as e:errors.append((path,str(e)[:95]));print(errors[-1])
 b.close()
 print(errors)
 assert not errors
