"""Validate every reviewed orbital gallery position against actual runtime image bytes."""
import json,subprocess
from pathlib import Path
from PIL import Image,ImageStat
root=Path('build/runtime-assets')
code="""const rows=[];for(const name of ['optic-pathway','orbit-muscles','orbit-inflammation','orbit-tumors','orbit-vascular','orbit-lacrimal','orbit-globe','orbit-apex']){const m=await import('./build/runtime-assets/'+name+'-data.js');for(const t of m.topics)for(const [i,f] of t.frames.entries())rows.push({group:name,topic:t.id,i,...f});}console.log(JSON.stringify(rows));"""
rows=json.loads(subprocess.check_output(['node','--input-type=module','-e',code]))
assert len(rows)==265
for r in rows:
    tag=f"{r['group']}:{r['topic']}:{r['i']+1}"
    with Image.open(root/r['src']) as im:
        assert tuple(r['size'])==im.size,(tag,r['size'],im.size)
        for key in ('panel','focus'):
            x,y,w,h=r[key]
            assert x>=0 and y>=0 and w>0 and h>0 and x+w<=1.00001 and y+h<=1.00001,(tag,key)
            crop=im.convert('L').crop((round(x*im.width),round(y*im.height),round((x+w)*im.width),round((y+h)*im.height)))
            assert crop.width>=20 and crop.height>=20 and ImageStat.Stat(crop).stddev[0]>2,(tag,key)
print(f'PASS {len(rows)} positions, {len(set(r["src"] for r in rows))} unique source files: actual dimensions, panel/focus bounds, nonblank pixels.')
