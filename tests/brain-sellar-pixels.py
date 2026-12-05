"""Independent signal QC of the local T1 pituitary teaching fields."""
import json, math, subprocess
from pathlib import Path
from PIL import Image
import numpy as np
root=Path(__file__).resolve().parents[1]
program="""
import fs from 'node:fs';
import {withSellar} from './build/runtime-assets/sellar-anatomy-menu.js';
const base='./build/runtime-assets/';
const labels=JSON.parse(fs.readFileSync(base+'brain-labels.json'));
const searchSeries=JSON.parse(fs.readFileSync(base+'brain-data.json')).series.filter(s=>s.module==='brain3dmri');
const data=withSellar({...labels,searchSeries});
console.log(JSON.stringify(searchSeries.flatMap(s=>s.frames.map(f=>({src:f.src,fields:data.sellarFields[f.annotation]??[]})))));
"""
frames=json.loads(subprocess.check_output(['node','--input-type=module','-e',program],cwd=root))
checked=0
for f in frames:
    if not f['fields']:continue
    im=np.array(Image.open(root/'build/runtime-assets'/f['src']).convert('L'))
    for e in f['fields']:
        x,y,rx,ry=(e[k] for k in ('x','y','rx','ry'))
        xx,yy=np.meshgrid(np.arange(math.ceil(x-rx),math.floor(x+rx)+1),np.arange(math.ceil(y-ry),math.floor(y+ry)+1))
        pix=im[yy,xx][((xx-x)/rx)**2+((yy-y)/ry)**2<=1]
        posterior=e['filter']==6012
        assert len(pix)>=8 and np.percentile(pix,10)>(110 if posterior else 60) and np.median(pix)>(150 if posterior else 90),(f['src'],e)
        checked+=1
assert checked==44
print('Native pituitary T1 samples verified:',checked,'(signal QC, not segmentation proof)')
