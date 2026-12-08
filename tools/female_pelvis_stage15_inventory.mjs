import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const root=path.resolve('build/runtime-assets'),{cases,leadingFrame}=await import(path.join(root,'female-pelvis-navigator-data.js'));
const {series}=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-data.json')));
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
const files=new Map();
for(const c of cases)for(const [i,f] of c.frames.entries()){
 const entry=files.get(f.file)||{file:f.file,sha256:sha(f.file),dimensions:f.fullCrop.slice(0,2),positions:[]};
 assert.deepEqual(entry.dimensions,f.fullCrop.slice(0,2));
 entry.positions.push({case:c.id,index:i,leading:leadingFrame(c)===i,method:f.method,credit:f.credit,source:f.source,license:f.licenseUrl,focus:f.crop.map(x=>+x.toFixed(4)),panel:f.fullCrop.map(x=>+x.toFixed(4))});
 files.set(f.file,entry);
}
const normal=series.flatMap(s=>s.frames.map((f,i)=>({series:s.id,index:i,file:f.src,sha256:sha(f.src)})));
const output={schema:1,stage:15,base:'c37d666d56917c9fc03933c34a08ff250fdaf558',clinicalFiles:[...files.values()].sort((a,b)=>a.file.localeCompare(b.file)),normal,missing:cases.filter(c=>!c.frames.length).map(c=>({id:c.id,title:c.title,route:c.dest(0)}))};
const dest='review/female-pelvis-stage15-inventory.json',data=JSON.stringify(output,null,2)+'\n';
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(dest,'utf8'),data,'stale image audit');else fs.writeFileSync(dest,data);
console.log('PASS inventory',files.size,'clinical files',normal.length,'normal positions',cases.flatMap(c=>c.frames).length,'clinical positions',output.missing.length,'without local image');
