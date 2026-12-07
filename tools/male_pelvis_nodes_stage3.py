"""Extend male nodal teaching layer from existing source annotations only.

Do not run the historical geometry generator: this keeps all female and CT
data byte-equivalent as JSON objects and only revises the male atlas.
"""
import json, math
from pathlib import Path
root=Path(__file__).resolve().parents[1]
runtime=root/'build/runtime-assets'
target=root/'runtime-overrides/380/pelvic-nodes.json'
data=json.loads(target.read_text())
labels=json.loads((runtime/'male-pelvis-mri-labels.json').read_text())['slices']
manifest=json.loads((runtime/'male-pelvis-mri-data.json').read_text())['series']
groups={
 5471:'superiorRectal',9725:'external',9713:'external',9715:'external',
 5488:'obturator',5489:'internal',9738:'inferiorGluteal',5493:'presacral',
 9509:'perivesical',9510:'perivesical',9515:'superficialInguinal',
 9730:'external',9513:'perivesical',9712:'external',5501:'mesorectal',
 9521:'superficialInguinal',9724:'external',9503:'deepInguinal',
 9516:'deepInguinal',9523:'superficialInguinal',9522:'deepInguinal',
 5470:'sigmoid',9736:'superiorGluteal',5487:'interiliac',5474:'common',5479:'promontory'
}
paired={'external','internal','obturator','inferiorGluteal','superiorGluteal','deepInguinal','superficialInguinal','common','interiliac'}
for series in manifest:
    sid=series['id']
    # Remove two broad obturator tracks on COR and one on SAG: they extended
    # into the acetabulum/femoral head. Use original annotated points instead.
    tracks=[t for t in data['male-pelvis-mri'][sid] if len(t[2])>1 and not (t[0]=='obturator' and sid!='312-contraste_')]
    for frame in series['frames']:
        for p in labels[frame['annotation']]['points']:
            group=groups.get(p['structure'])
            if not group: continue
            x,y=p['x'],p['y']; w,h=frame['width'],frame['height']
            # Original source annotation is unilateral on the left sagittal series.
            # Central/near-midline marks intentionally don't receive a side.
            side=('L' if sid=='313-contraste_' else ('M' if abs(x-w/2)<12 else ('R' if x<w/2 else 'L'))) if group in paired else 'M'
            r=min(16,x,y,w-1-x,h-1-y)
            if r<1: continue
            ring=[[round(x+r*math.cos(i*math.pi/5),1),round(y+r*math.sin(i*math.pi/5),1)] for i in range(10)]
            tracks.append([group,side,[[frame['sourceFrame'],[ring]]],'landmark',p['structure']])
    data['male-pelvis-mri'][sid]=tracks
target.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
