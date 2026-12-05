"""Generate conservative 3D T1 soft-tissue landmarks from the native images.

Coordinates are independently reviewed in each plane (481x636); no foreign
image coordinates or mirrored sagittal hemisphere. Bright local fat patches
are selected from the outer soft-tissue band, not from the underlying bone.
"""
import argparse, json, math, subprocess
from pathlib import Path
from collections import defaultdict
import numpy as np
from PIL import Image
root=Path(__file__).resolve().parents[1]
runtime=root/'build/runtime-assets'
out=root/'runtime-overrides/380/head-soft-tissue-data.js'
series={s['id']:s for s in json.loads((runtime/'brain-data.json').read_text())['series'] if s['module']=='brain3dmri'}
frames={plane:[(f,np.array(Image.open(runtime/f['src']).convert('L'))) for f in s['frames']] for plane,s in series.items()}
records=defaultdict(list)
def append(f,id,side,x,y,rx=0,ry=0):
    if 0<=x<f['width'] and 0<=y<f['height']:
        records[f['annotation']].append([id,side,round(x,2),round(y,2),round(rx,2),round(ry,2)])
def patch(im,x,y,rx,ry,kind):
    if rx<=0 or ry<=0:return 0,0
    for z in [1,.85,.7,.55,.4]:
        a,b=rx*z,ry*z
        xx,yy=np.meshgrid(np.arange(math.ceil(x-a),math.floor(x+a)+1),np.arange(math.ceil(y-b),math.floor(y+b)+1))
        if not xx.size or xx.min()<0 or yy.min()<0 or xx.max()>=im.shape[1] or yy.max()>=im.shape[0]:continue
        vals=im[yy,xx][((xx-x)/a)**2+((yy-y)/b)**2<=1]
        if len(vals)<10:continue
        low,median=np.percentile(vals,10),np.median(vals)
        if kind=='fat' and low>=105 and median>=145 or kind=='gland' and low>=48 and 75<=median<=220:
            return a,b
    return 0,0
def runs(vec,th):
    ids=np.flatnonzero(vec>=th)
    return [(int(g[0]),int(g[-1])) for g in np.split(ids,np.where(np.diff(ids)>1)[0]+1) if len(g)>=5]
# External subcutaneous fat: independent profiles in each native acquisition.
# The first continuous soft tissue surface is determined on that specific image.
# A bright band must lie immediately below it and not cross beyond 27 px.
def surface(plane,indices,id,axis,pos,edge,side,skin=False,galea=False,skin_id=6110):
    for n in indices:
        f,im=frames[plane][n]
        vec=im[:,pos] if axis=='v' else im[pos,:]
        rev=edge=='end'
        v=vec[::-1] if rev else vec
        rs=runs(v,28)
        if not rs:continue
        boundary=rs[0][0]
        if boundary<3 or boundary>160:continue # clipped or implausible surface
        candidates=[(a,b) for a,b in runs(v,125) if a>=boundary and a-boundary<=13 and (a+b)/2-boundary<=23]
        if not candidates:continue
        a,b=max(candidates,key=lambda ab:min(ab[1],boundary+27)-ab[0])
        b=min(b,boundary+27)
        if b-a<5:continue
        center=(a+b)/2
        inward=lambda k:len(v)-1-k if rev else k
        def coord(k):return (pos,inward(k)) if axis=='v' else (inward(k),pos)
        x,y=coord(center)
        small=min(4,(b-a)/2-1)
        rx,ry=(8,small) if axis=='v' else (small,8)
        rx,ry=patch(im,x,y,rx,ry,'fat')
        if not rx:continue
        append(f,id,side,x,y,rx,ry)
        if skin:
            sx,sy=coord(boundary+1)
            append(f,skin_id,side,sx,sy)
        # Aponeurotic plane only where the deep edge is a locally dark interface.
        if galea and n%4==0 and b+3<len(v) and v[b+2]<90:
            gx,gy=coord(b+2);append(f,6114,side,gx,gy)
# Frontal, lateral and occipital scalp; every profile is assessed per frame.
for x,side in [(180,'R'),(300,'L')]:
    surface('ax',range(15,70),6111,'v',x,'start',side,True,True)
    surface('ax',range(18,111),6113,'v',x,'end',side,True,False)
    surface('cor',range(12,48),6111,'v',x,'start',side,True,True)
    surface('cor',range(48,120),6112,'v',x,'start',side,True,False)
    surface('cor',range(120,151),6113,'v',x,'start',side,True,False)
for edge,side in [('start','R'),('end','L')]:
    surface('ax',range(16,77),6112,'h',320,edge,side,True,False)
    surface('ax',range(77,95),6112,'h',200,edge,side,True,False)
    surface('cor',range(15,126),6112,'h',220,edge,side,True,False)
    surface('ax',range(98,132),6120,'h',140,edge,side,True,skin_id=6125)
    surface('cor',range(12,58),6120,'h',470,edge,side,True,skin_id=6125)
surface('sag',range(0,51),6111,'v',100,'start','L',True,True)
surface('sag',range(0,61),6112,'v',240,'start','L',True,False)
surface('sag',range(24,56),6113,'h',200,'end','L',True,False)
surface('sag',range(0,55),6155,'h',450,'end','L')
surface('sag',range(33,59),6120,'h',420,'start','L',True,skin_id=6125)
for x,side in [(180,'R'),(300,'L')]:surface('ax',range(124,132),6155,'v',x,'end',side)
# Manually reviewed short tracks. A paired track lists actual R and L centers,
# not the average or a reflected point. Fields are local samples only.
def pairs(plane,id,keys,kind='point'):
    for side,j in [('R',1),('L',3)]:
        track(plane,id,side,[(r[0],r[j],r[j+1],*r[5:]) for r in keys],kind)
def sag(id,keys,kind='point',side='L'):track('sag',id,side,keys,kind)
def track(plane,id,side,keys,kind='point'):
    for n in range(keys[0][0],keys[-1][0]+1):
        lo=next((k for k in reversed(keys) if k[0]<=n),None);hi=next((k for k in keys if k[0]>=n),None)
        if hi[0]-lo[0]>8:continue
        t=(n-lo[0])/(hi[0]-lo[0]) if hi[0]!=lo[0] else 0
        v=[a+(b-a)*t for a,b in zip(lo[1:],hi[1:])]
        x,y=v[:2];rx,ry=v[2:] if len(v)>2 else (0,0)
        f,im=frames[plane][n]
        if kind!='point':
            rx,ry=patch(im,x,y,rx,ry,kind)
            if not rx:continue
        append(f,id,side,x,y,rx,ry)
# Cheek fat at the superior buccal extension: limited clearly bright regions.
pairs('cor',6121,[(24,96,433,382,435,5,10),(28,102,451,375,451,6,10),(32,107,465,373,466,5,8)],'fat')
sag(6121,[(34,63,408,6,9),(38,67,418,6,10),(42,66,424,5,8)],'fat')
pairs('ax',6121,[(125,124,156,356,157,0,0),(128,123,166,357,166,0,0),(131,124,167,356,168,0,0)])
# Auricle and lids: topographic points only; exact thin cartilage/lid planes not segmented.
pairs('ax',6122,[(100,22,382,454,382),(104,24,385,456,388),(108,28,376,457,389),(112,33,374,459,390)])
pairs('cor',6122,[(82,18,439,453,437),(86,20,447,453,444),(90,15,450,452,445)])
sag(6122,[(59,223,400),(61,229,400),(63,228,405)])
pairs('cor',6123,[(0,137,294,337,296),(4,137,295,337,297),(8,138,296,334,298)])
pairs('cor',6124,[(0,137,370,337,371),(4,137,372,337,373),(8,138,373,334,376)])
pairs('ax',6123,[(72,143,60,330,58),(76,143,59,330,57)])
pairs('ax',6124,[(88,143,62,330,62),(92,145,62,328,62)])
sag(6123,[(27,9,266),(30,10,267),(33,13,269)])
sag(6124,[(27,10,304),(30,11,305),(33,15,305)])
# Upper parotid visible posterior to ramus; point only on low axial boundary.
pairs('ax',6130,[(128,70,306,411,307),(131,72,312,411,313)])
pairs('cor',6130,[(72,48,510,429,509,7,12),(76,52,512,427,512,10,14),(80,48,515,431,517,7,12)],'gland')
sag(6130,[(46,216,479,7,12),(50,218,475,9,14),(54,214,473,10,14),(57,207,470,7,12)],'gland')
pairs('cor',6131,[(72,35,515,443,514),(76,37,520,441,522),(80,34,520,444,522)])
pairs('ax',6131,[(128,56,309,425,311),(131,55,313,425,315)])
sag(6131,[(48,241,486),(51,240,483),(54,235,481)])
# Deep compartments and upper pharynx. Potential fascial planes are landmarks.
pairs('ax',6140,[(112,119,224,362,224),(116,118,231,362,231),(120,116,236,365,236),(124,116,243,366,242),(128,113,244,369,245)])
pairs('cor',6140,[(44,113,489,367,490),(48,113,490,368,491),(52,112,497,369,498),(56,111,500,368,501),(60,112,506,368,505)])
sag(6140,[(36,150,465),(42,147,467),(48,140,476)])
pairs('ax',6141,[(124,184,267,297,268,4,5),(128,183,267,296,269,5,6),(131,184,272,296,273,5,6)],'fat')
pairs('cor',6141,[(48,172,509,307,509,4,10),(52,167,519,312,519,5,11),(56,161,520,318,520,4,9),(60,159,511,320,512,4,7)],'fat')
sag(6141,[(17,153,424,4,7),(21,158,430,4,7),(25,159,434,4,7)],'fat')
# The separate atlas identifies the compartment; native points do not assert a fascial boundary.
pairs('ax',6142,[(125,220,282,260,282),(128,221,284,259,285),(131,221,284,259,284)])
pairs('cor',6142,[(62,228,488,252,489),(66,228,490,252,491)])
sag(6142,[(0,187,411),(3,187,417),(6,185,420)],side='M')
pairs('ax',6143,[(124,158,301,323,301),(128,163,303,317,303),(131,167,300,313,302)])
pairs('cor',6143,[(65,150,500,329,501),(69,151,506,328,506),(73,149,512,330,512)])
sag(6143,[(19,190,448),(23,193,450),(27,197,454)])
pairs('ax',6144,[(126,222,303,258,303),(129,222,306,258,305),(131,222,307,258,307)])
pairs('cor',6144,[(70,218,529,263,530),(74,218,530,262,531)])
sag(6144,[(0,195,444),(3,193,446),(6,193,449)],side='M')
# Nasopharynx upper mucosa and lateral recess landmarks.
pairs('ax',6150,[(124,226,246,253,246),(128,225,247,254,247),(131,225,246,254,246)])
pairs('cor',6150,[(52,219,478,260,478),(56,219,480,260,480),(60,218,479,261,480)])
sag(6150,[(0,166,382),(3,166,384),(6,165,385)],side='M')
pairs('ax',6151,[(126,208,246,273,246),(129,207,247,274,247),(131,207,249,274,249)])
pairs('cor',6151,[(55,202,477,278,478),(58,202,478,278,479)])
sag(6151,[(10,153,381),(13,154,385),(16,156,389)])
sag(6152,[(0,138,420),(3,139,420),(6,139,422)],side='M')
pairs('cor',6152,[(32,228,514,252,514),(36,228,520,252,520)])
sag(6153,[(0,80,470),(3,80,471),(6,82,472)],side='M')
pairs('cor',6153,[(20,218,555,262,555),(24,217,554,263,554),(28,218,550,262,550)])
# Cross-check existing teaching muscle fields using their real runtime geometry.
program="""
import fs from 'node:fs';
import {withHeadMuscles} from './build/runtime-assets/head-muscles.js';
const p='./build/runtime-assets/';
const labels=JSON.parse(fs.readFileSync(p+'brain-labels.json'));
const series=JSON.parse(fs.readFileSync(p+'brain-data.json')).series;
console.log(JSON.stringify(withHeadMuscles(labels,series).headMuscleFields));
"""
muscles=json.loads(subprocess.check_output(['node','--input-type=module','-e',program],cwd=root))
def hits_muscle(item,existing):
    _,_,x,y,rx,ry=item
    if not rx:return False
    xx,yy=np.meshgrid(np.arange(math.ceil(x-rx),math.floor(x+rx)+1),np.arange(math.ceil(y-ry),math.floor(y+ry)+1))
    keep=((xx-x)/rx)**2+((yy-y)/ry)**2<=1
    xx,yy=xx[keep],yy[keep]
    for m in existing:
        if abs(m['x']-x)>max(m['rx'],m['ry'])+rx or abs(m['y']-y)>max(m['rx'],m['ry'])+ry:continue
        angle=math.radians(m['angle']);dx,dy=xx-m['x'],yy-m['y']
        if np.any(((dx*math.cos(angle)+dy*math.sin(angle))/m['rx'])**2+((-dx*math.sin(angle)+dy*math.cos(angle))/m['ry'])**2<=1):return True
    return False
# Exclude overlapping fat patches from different regional filters (prefer the
# deep compartment when both candidates sample the same tissue).
for key,items in records.items():
    fields=[];clean=[]
    for item in sorted(items,key=lambda p:(p[0] not in [6121,6141,6130],p[0])):
        id,side,x,y,rx,ry=item
        if rx:
            if hits_muscle(item,muscles.get(key,[])):continue
            if any(abs(x-a[2])<rx+a[4] and abs(y-a[3])<ry+a[5] for a in fields):continue
            fields.append(item)
        if not any(a[:4]==item[:4] for a in clean):clean.append(item)
    records[key]=clean
output='// Generated by tools/generate_head_soft_tissues.py from native T1.\nexport const headSoftTissueData='+json.dumps(records,separators=(',',':'))+';\n'
parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true');args=parser.parse_args()
if args.check:assert out.read_text()==output,'generated anatomy differs'
else:out.write_text(output)
print('Frames',len(records),'points',sum(len(v) for v in records.values()),'fields',sum(p[4]>0 for v in records.values() for p in v))
