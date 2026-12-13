"""Check anatomy files and panel bounds after tools/prepare_runtime.py."""
import json,hashlib,runpy
from pathlib import Path
from PIL import Image
helpers=runpy.run_path(str(Path(__file__).with_name('console-v12.py')))
root=helpers['ROOT']
with helpers['serve']() as url,helpers['sync_playwright']() as pw:
 b=helpers['launch'](pw);p=b.new_page()
 p.goto(url+'female-pelvis-navigator.html',wait_until='domcontentloaded')
 rows=p.evaluate("""async()=>{const {cases}=await import('./female-pelvis-navigator-data.js');return cases.map(c=>({id:c.id,frames:c.frames}))}""")
 b.close()
sizes={};bad=[]
for row in rows:
 for f in row['frames']:
  file=f['file']
  if file not in sizes:
   with Image.open(root/file) as im:im.load();sizes[file]=im.size
  for key in ['crop','fullCrop']:
   if not f.get(key):continue
   w,h,x,y,a,b=f[key]
   if (w,h)!=sizes[file] or min(x,y)<0 or min(a,b)<=0 or x+a>w+1e-6 or y+b>h+1e-6:
    bad.append((row['id'],file,key,sizes[file],f[key]))
print(len(rows),sum(len(x['frames']) for x in rows),len(sizes),len(bad),bad[:4])
for name in ['female-pelvis-mri']:
 frames=[f for s in json.loads((root/(name+'-data.json')).read_text())['series'] for f in s['frames']]
 for f in frames:
  path=root/f['src']
  if 'sha256' in f:assert hashlib.sha256(path.read_bytes()).hexdigest()==f['sha256']
  with Image.open(path) as im:
   im.load()
   x,y,right,bottom=f.get('crop',[0,0,*im.size])
   assert 0<=x<right<=im.width and 0<=y<bottom<=im.height
   assert (right-x,bottom-y)==(f['width'],f['height'])
 print(name,len(frames))
assert not bad
