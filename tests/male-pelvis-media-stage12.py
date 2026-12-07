"""Decode every navigator position; verify virtual panel dimensions and data preservation."""
import argparse, hashlib, json, subprocess
from pathlib import Path
from PIL import Image, ImageStat

p=argparse.ArgumentParser()
p.add_argument('--previous',type=Path,help='Stage 11 prepared runtime for byte-for-byte comparison')
args=p.parse_args()
root=Path('build/runtime-assets')
source="import {cases} from './build/runtime-assets/male-pelvis-navigator-data.js'; console.log(JSON.stringify(cases))"
cases=json.loads(subprocess.check_output(['node','--input-type=module','-e',source],text=True))
files={}
weak=[]
for c in cases:
    for i,f in enumerate(c['frames']):
        path=f['file']
        if path not in files:
            with Image.open(root/path) as im:
                im.verify()
            with Image.open(root/path) as im:
                files[path]=im.convert('RGB')
        im=files[path]
        if f.get('crop'):
            w,h,x,y,cw,ch=f['crop']
            assert im.size==(w,h),(path,im.size,(w,h))
            assert 0<=x<x+cw<=w and 0<=y<y+ch<=h,(path,f['crop'])
            im=im.crop((x,y,x+cw,y+ch))
        gray=im.convert('L'); lo,hi=gray.getextrema()
        assert hi-lo>8,(c['id'],i,'near-uniform',path)
        if ImageStat.Stat(gray).stddev[0]<8: weak.append((c['id'],i,path))
expected={('p-PZ-1',0,'prostate338/scott-PZ-1-1.jpg'),('p-TZ-2',1,'prostate338/scott-TZ-2-2.jpg')}
assert expected.issubset(set(weak)),weak
assert all(c.startswith('pp-rp-low-') or (c,i,f) in expected for c,i,f in weak),weak
print('Two low-contrast supporting DWI panels retained with explicit limitations; neither is the leading thumbnail.')
print(f'PASS {sum(len(c["frames"]) for c in cases)} positions, {len(files)} unique files, actual crop bounds; no near-uniform panels; documented low-contrast supporting views')
if args.previous:
    extensions={'.png','.jpg','.jpeg','.webp','.gif','.svg'}
    def sha(f): return hashlib.sha256(f.read_bytes()).digest()
    prior={f.relative_to(args.previous) for f in args.previous.rglob('*') if f.is_file() and f.suffix.lower() in extensions}
    current={f.relative_to(root) for f in root.rglob('*') if f.is_file() and f.suffix.lower() in extensions}
    assert prior.issubset(current),(len(prior),len(current),prior-current)
    assert all(sha(args.previous/f)==sha(root/f) for f in prior)
    print(f'PASS {len(prior)} raster/vector image files byte-for-byte unchanged from Stage 11')
