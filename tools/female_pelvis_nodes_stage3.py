"""Extend female nodal search territories with original anatomic landmarks.
These marks are NOT node masks; no contralateral mirroring or invented nodes."""
import json,math
from pathlib import Path
root=Path(__file__).resolve().parents[1]
runtime=root/'build/runtime-assets'
target=root/'runtime-overrides/380/pelvic-nodes.json'
data=json.loads(target.read_text())
labels=json.loads((runtime/'female-pelvis-mri-labels.json').read_text())['slices']
series=json.loads((runtime/'female-pelvis-mri-data.json').read_text())['series']
# Source points: directly named vessel or anatomic region (not lymph node).
ax={4765:'external',5216:'external',4712:'internal',5192:'internal',4720:'obturator',5195:'obturator',4741:'parametrial',5204:'parametrial',5199:'perivesical',4725:'superiorGluteal',5193:'superiorGluteal',4730:'inferiorGluteal',5194:'inferiorGluteal',3476:'parametrial',3826:'mesorectal'}
# Only source regions/foramina on each non-axial plane. No vessel points in these series.
other={3476:'parametrial',1672:'obturator',3826:'mesorectal'}
for s in series:
 sid=s['id']; mapping=ax if sid.startswith('629') else other
 tracks=[t for t in data['female-pelvis-mri'][sid] if (len(t)<4 or t[3]!='reference') and not (sid.startswith('631') and t[0]=='obturator')]
 for f in s['frames']:
  for p in labels[f['annotation']]['points']:
   group=mapping.get(p['structure'])
   if not group: continue
   x,y=p['x'],p['y']; w,h=f['width'],f['height']
   # Sagittal side not assigned without explicit laterality metadata. Midline/unknown is M.
   side='M' if sid.startswith('630') or abs(x-w/2)<12 else ('R' if x<w/2 else 'L')
   r=min(10,x,y,w-1-x,h-1-y)
   if r<1: continue
   ring=[[round(x+r*math.cos(i*math.pi/2),1),round(y+r*math.sin(i*math.pi/2),1)] for i in range(4)]
   tracks.append([group,side,[[f['sourceFrame'],[ring]]],'reference',p['structure']])
 data['female-pelvis-mri'][sid]=tracks
target.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
