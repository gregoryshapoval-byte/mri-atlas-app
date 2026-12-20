// Run from the repository root with Node 24, Python 3 and Pillow.
// Reads only the explicit data modules below. No Android bridge or network required.
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const root=resolve(process.env.ATLAS_RUNTIME||'build/runtime-assets');
const read=name=>import(pathToFileURL(resolve(root,name)));
const scan=spawnSync('python3',['-c',`
from pathlib import Path
from PIL import Image,ImageSequence
import json,sys,hashlib
root=Path(sys.argv[1])
rows={}
for p in root.rglob('*'):
 if p.suffix.lower() not in {'.png','.jpg','.webp','.jpeg','.gif','.avif'}:continue
 with Image.open(p) as im:
  for frame in ImageSequence.Iterator(im):frame.load()
  rows[p.relative_to(root).as_posix()]=[*im.size,hashlib.sha256(p.read_bytes()).hexdigest()]
print(json.dumps(rows))
`,root],{encoding:'utf8',maxBuffer:16*1024*1024});
assert.equal(scan.status,0,scan.stderr);
const sizes=JSON.parse(scan.stdout);
const sources=[
 'adeno-stage6-data.js',
 'ankle-bone.js',
 'ankle-console-data.js',
 'ankle274-data.js',
 'anomaly-stage11-data.js',
 'bone282-data.js',
 'brain-nav-compare-data.js',
 'brain-nav-external-data.js',
 'brain-stage8-console.js',
 'case-panel-layouts.js',
 'cervical-stage9-data.js',
 'endo-stage5-data.js',
 'endometrial-stage8-data.js',
 'female-post-stage13-data.js',
 'floor-stage12-data.js',
 'hip275-data.js',
 'myoma-stage7-data.js',
 'nav327-diffusion.js',
 'nav327-examples.js',
 'neuro306-data.js',
 'oncology247-cases.js',
 'ovary-stage4-data.js',
 'ovary280-data.js',
 'pancreas283-data.js',
 'pelvis-stage12b-data.js',
 'perianal-panel-layouts.js',
 'perianal-stage8-figures.js',
 'prostate-post-stage5.js',
 'prostate-primary-stage4.js',
 'prostate-real338-data.js',
 'recovery299-images.js',
 'rectal-post-layouts338.js',
 'rectal-post-stage7-media.js',
 'rectal-stage6-media.js',
 'spine246-cases.js',
 'uterine281-data.js',
 'vaginal-stage10-data.js',
 'virads339-data.js',
];
const folders={'spine246-cases.js':'spine246','oncology247-cases.js':'oncology247',
 'virads339-data.js':'virads339','perianal-stage8-figures.js':'perianal-cases'};
const checked=new Set(),problems=[];
let total=0,boxes=0,extracted=0,hashes=0;
function check(name,file,box,label,sha){
 const size=sizes[file],issue=msg=>problems.push([name,file,box,msg]);
 if(!size)return issue('missing');
 checked.add(file);total++;
 if(!label?.trim())issue('missing label');
 const [W,H,digest]=size;
 if(sha){hashes++;if(sha!==digest)issue('hash')}
 if(!box)return;
 const [x,y,w,h]=box;
 if(box.length!==4||!box.every(Number.isFinite)||x<0||y<0||w<=0||h<=0)return issue('invalid');
 // These are already separate files. Coordinates refer to the parent publication.
 if(['recovery299-images.js','pancreas283-data.js'].includes(name)||name==='prostate-post-stage5.js'&&file.startsWith('prostate-stage5/')){
  extracted++;if(w-x!==W||h-y!==H)issue('extracted bounds');return;
 }
 if(file.startsWith('prostate338/')){
  extracted++;if(w!==W||h!==H)issue('extracted size');return;
 }
 boxes++;
 const unit=Math.max(...box)<=1;
 if(x+w>(unit?1:W)+.00001||y+h>(unit?1:H)+.00001)issue('outside image');
}
for(const name of sources){
 const seen=new Set();
 function visit(x,parent){
  if(!x||typeof x!=='object'||seen.has(x))return;
  seen.add(x);
  const own=x.file||x.src||parent;
  if(Array.isArray(x.panels))for(const p of x.panels){
   let file=p.src||p.file||own;
   if(file&&!file.includes('/')&&folders[name])file=folders[name]+'/'+file;
   check(name,file,p.box||p.crop||p.rect,p.label||p.sequence||p.caption||p.title,p.sha256||(!p.src&&!p.file&&x.sha256));
  }
  for(const [key,v] of Object.entries(x))visit(v,sizes[key]?key:own);
 }
 visit(await read(name));
}
const {panels}=await read('clinical-frames.js');
const files=[...readFileSync(resolve(root,'clinical-frames.js'),'utf8').matchAll(/^ "([^"]+)":/gm)].map(m=>m[1]);
assert.equal(new Set(files).size,files.length);
const before=total;
for(const file of files){
 const list=panels(file);
 assert.ok(list.length>=2,file);
 for(const p of list){
  assert.deepEqual(sizes[file]?.slice(0,2),[p.width,p.height],file);
  check('clinical-frames.js',file,[p.x,p.y,p.w,p.h],p.note||'numbered');
 }
}
console.log({rasters:Object.keys(sizes).length,unique:new Set(Object.values(sizes).map(x=>x[2])).size,
 modules:sources.length,records:before,layouts:files.length,panels:total-before,files:checked.size,boxes,extracted,hashes,issues:problems.length});
if(problems.length){console.error(problems.slice(0,12));process.exitCode=1}
