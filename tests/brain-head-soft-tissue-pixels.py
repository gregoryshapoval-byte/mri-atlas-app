"""Check the actual persisted soft-tissue samples on native T1 pixels."""
import json,math
from pathlib import Path
import numpy as np
from PIL import Image
root=Path(__file__).resolve().parents[1];runtime=root/'build/runtime-assets'
source=(runtime/'head-soft-tissue-data.js').read_text()
data=json.loads(source.split('=',1)[1].rstrip(';\n'))
count=0
for s in json.loads((runtime/'brain-data.json').read_text())['series']:
    if s['module']!='brain3dmri':continue
    for f in s['frames']:
        im=np.array(Image.open(runtime/f['src']).convert('L'))
        for id,side,x,y,rx,ry in data.get(f['annotation'],[]):
            if not rx:continue
            xx,yy=np.meshgrid(np.arange(math.ceil(x-rx),math.floor(x+rx)+1),np.arange(math.ceil(y-ry),math.floor(y+ry)+1))
            pix=im[yy,xx][((xx-x)/rx)**2+((yy-y)/ry)**2<=1]
            low,median=np.percentile(pix,10),np.median(pix)
            assert len(pix)>=10 and (low>=48 and 75<=median<=220 if id==6130 else low>=105 and median>=145),(f['annotation'],id,side,low,median)
            count+=1
assert count==1245
print('Verified T1 soft-tissue samples:',count,'(signal QC, not diagnostic segmentation)')
