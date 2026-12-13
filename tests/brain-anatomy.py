"""Verify reference navigation and the raster layer independently of SVG labels."""
import runpy,json
from pathlib import Path
from PIL import Image
h=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
for m in ['brain','head-ct']:
 for s in json.loads((h['ROOT']/(m+'-data.json')).read_text())['series']:
  for f in s['frames']:
   with Image.open(h['ROOT']/f['src']) as im:im.load()
  print(s['id'],len(s['frames']),flush=True)
with h['serve']() as url,h['sync_playwright']() as pw:
 b=h['launch'](pw);p=b.new_page(viewport=dict(width=393,height=820));errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 for path in ['brain.html?set=multiplanar&series=ax&frame=65','brain.html?series=ax&frame=96&point=7033','head-ct.html']:
  p.goto(url+path);p.wait_for_selector('.anatomyScene')
  for mode in ['labels','points','off','points']:
   p.locator('.labelModes [data-mode="'+mode+'"]').first.click()
   p.wait_for_timeout(650)
   x=p.evaluate("""()=>{const c=document.querySelector('.anatomyScene'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
    let color=0,light=0;for(let i=0;i<d.length;i+=40){if(Math.abs(d[i]-d[i+2])>20)color++;if(d[i]>30)light++}
    return [color,light,document.querySelectorAll('.screenLabels text').length]}""")
   print(path,mode,x,flush=True)
   if path.endswith('65') and mode=='points':assert x[0]>50,x
   assert x[1]>50
 print(errors);assert not errors
