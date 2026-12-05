import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {performance} from 'node:perf_hooks';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const read=name=>JSON.parse(fs.readFileSync(path.join(root,name)));
const local=n=>import(new URL(n,'file://'+root));
const {withRegionalMasks}=await local('brain-anatomy-data.js');
const {setFieldOrientation,composeFields}=await local('field-interaction.js');
const {brainRasterPlan,brainRasterOpacity}=await local('brain-raster-plan.js');
const {drawMaskSubset}=await local('brain-mask-palette.js');
const manifest=read('brain-data.json');manifest.series.forEach(setFieldOrientation);
const data=await withRegionalMasks(read('brain-labels.json'),manifest.series,read);
const filters=data.filters.brain3dmri, ids=new Set(filters.map(f=>f.id));
assert.equal(ids.size,filters.length);
const familyKeys=['headMuscleFields','cranialNerveFields','skullSpaceFields','meningealLines','boneFields','orbitalFields','sinonasalFields','sellarFields','headSoftTissueFields'];
const frames=new Map(data.searchSeries.flatMap(s=>s.frames.map((f,i)=>[f.annotation,{frame:f,plane:s.id,index:i}])));
let points=0,maskRefs=0,pointAliases=0,alternateMasks=0;const files=new Set(),geometry={};
const sourceReferenceIds=new Set();
for(const original of Object.values(read('brain-labels.json').slices))for(const p of original.points)sourceReferenceIds.add(p.id);
for(const s of data.searchSeries)for(const f of s.frames){
 const a=data.slices[f.annotation];assert.ok(a,'missing annotation '+f.annotation);
 const markerIds=new Set(),seenMasks=new Map();
 assert.ok(fs.existsSync(path.join(root,f.src)));points+=a.points.length;maskRefs+=a.masks.length;
 for(const p of a.points){
  assert.ok(ids.has(p.filter),'unknown filter '+p.filter+' at '+f.annotation);
  assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.y>=0&&p.x<f.width&&p.y<f.height,'bad point '+p.id);
  assert.ok(!markerIds.has(p.id),'duplicate marker '+p.id);markerIds.add(p.id);
  if(p.sourcePointId){assert.ok(sourceReferenceIds.has(p.sourcePointId));pointAliases++;}
 }
 for(const m of a.masks){
  assert.ok(ids.has(m.filter)||data.maskParts[m.filter],'unavailable mask filter '+m.filter);
  assert.ok(fs.existsSync(path.join(root,m.src)),'missing mask '+m.src);files.add(m.src);
  if(seenMasks.has(m.src)){assert.ok(m.alternateFilter===seenMasks.get(m.src),'unexplained duplicate mask '+m.src);alternateMasks++;}
  seenMasks.set(m.src,m.filter);
 }
 assert.ok(!a.points.some(p=>[4201,4401,4402,4403].includes(p.filter)));
}
for(const key of familyKeys){
 geometry[key]=0;
 for(const [ann,fields]of Object.entries(data[key]??{})){
  const f=frames.get(ann)?.frame;assert.ok(f,'non-T1 geometry '+ann);
  for(const e of fields){
   geometry[key]++;assert.ok(ids.has(e.filter),key+' '+e.filter);
   const coords=e.points??e.polygon??e.path??e.coordinates??(e.center?[e.center]:Number.isFinite(e.x)?[[e.x,e.y]]:[]);
   for(const p of coords){assert.ok(Array.isArray(p)&&p.length===2&&Number.isFinite(p[0]+p[1])&&p[0]>=0&&p[1]>=0&&p[0]<f.width&&p[1]<f.height,key+' bounds '+ann);}
   const [x,y]=e.center??[e.x,e.y],rx=e.rx??e.radius,ry=e.ry??e.radius;
   if(Number.isFinite(x+y+rx+ry)){
    const angle=(e.angle??0)*Math.PI/180,hx=Math.hypot(rx*Math.cos(angle),ry*Math.sin(angle)),hy=Math.hypot(rx*Math.sin(angle),ry*Math.cos(angle));
    assert.ok(rx>0&&ry>0&&x-hx>=0&&x+hx<f.width&&y-hy>=0&&y+hy<f.height,key+' extent '+ann);
   }
   if(frames.get(ann).plane==='sag'&&e.side!==undefined)assert.notEqual(e.side,'R','invented right sagittal field');
  }
 }
}
// Verify every addressable source link from the assembled data without opening
// remote sites. Structure references must be present on the intended source frame.
let links=0;const targets=new Map();
for(const list of Object.values(data.structureLinks??{}))for(const link of list){
 const q=new URL(link.url,'https://local.test/'),base=q.pathname.slice(1);assert.ok(fs.existsSync(path.join(root,base))||q.origin!=='https://local.test','missing linked page '+link.url);
 if(!['head-ct.html','face-neck-mri.html'].includes(base)||!q.searchParams.has('structure')||!q.searchParams.has('frame'))continue;
 const module=base.replace('.html','');
 if(!targets.has(module))targets.set(module,[read(module+'-data.json'),read(module+'-labels.json')]);
 const [m,l]=targets.get(module),series=m.series.find(s=>s.id===q.searchParams.get('series')),f=series?.frames.find(f=>f.sourceFrame===Number(q.searchParams.get('frame')));
 assert.ok(f&&l.slices[f.annotation]?.points.some(p=>p.structure===Number(q.searchParams.get('structure'))),'invalid link '+link.url);links++;
}
const result={frames:frames.size,points,maskRefs,uniqueMasks:files.size,pointAliases,alternateMasks,geometry,links,filters:ids.size};
console.log('Structural audit',JSON.stringify(result));
if(!process.argv.includes('--render'))process.exit(0);
// Optional exact raster pass. The N-API canvas is a test backend, not an Android timing claim.
const require=createRequire(import.meta.url);const {createCanvas,loadImage}=require(process.env.ATLAS_CANVAS_MODULE||'@napi-rs/canvas');
globalThis.document={createElement(tag){assert.equal(tag,'canvas');return createCanvas(1,1)}};
const out=process.env.ATLAS_AUDIT_OUT??path.resolve('build/brain-audit');
fs.mkdirSync(out,{recursive:true});
const times={primary:[],vessels:[],base:[]},unusual=[],emptyMasks=[],dims=[],coverageCounts={};
const sets={
 primary:new Set(data.primaryAnatomyFilters),
 vessels:new Set([1004]),
 base:new Set([1001,1000,1011,4111,4112,4113,4114,4115,4116,4117,4301,4302,4303,4304,4305,4306,4307,4308,4309,4310,4311,4312,4313,4314,4315,4316,4317,4318])
};
const palette={headMuscleFields:'#C89BFF',cranialNerveFields:'#FFE34B',skullSpaceFields:'#6DD8AC',meningealLines:'#F4B66C',boneFields:'#E9D5AB',orbitalFields:'#7AD8F0',sinonasalFields:'#5CCCB9',sellarFields:'#F6A9C3',headSoftTissueFields:'#F0CD8D'};
function drawGeometry(ctx,key,fields){
 for(const e of fields??[]){
  ctx.beginPath();ctx.strokeStyle=e.color??palette[key];ctx.fillStyle=e.color??palette[key];ctx.lineWidth=1.1;
  const poly=e.points??e.polygon??e.path??e.coordinates;
  if(poly){poly.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));const filled=!!e.polygon;if(filled){ctx.closePath();ctx.globalAlpha=.12;ctx.fill();}ctx.globalAlpha=.85;ctx.stroke();continue;}
  const [x,y]=e.center??[e.x,e.y],rx=e.rx??e.radius,ry=e.ry??e.radius;
  if(!Number.isFinite(x+y+rx+ry))continue;
  ctx.ellipse(x,y,rx,ry,(e.angle??0)*Math.PI/180,0,Math.PI*2);ctx.globalAlpha=.28;ctx.fill();ctx.globalAlpha=.95;ctx.stroke();
 }
 ctx.globalAlpha=1;
}
const maskCanvas=createCanvas(481,636),maskCtx=maskCanvas.getContext('2d'),imageCanvas=createCanvas(481,636),imageCtx=imageCanvas.getContext('2d');
const checked=new Set();
for(const s of data.searchSeries){
 for(const [index,f]of s.frames.entries()){
  const a=data.slices[f.annotation],image=await loadImage(path.join(root,f.src)),images=new Map();
  assert.equal(image.width,f.width);assert.equal(image.height,f.height);
  imageCtx.drawImage(image,0,0);const mr=imageCtx.getImageData(0,0,f.width,f.height).data;
  for(const m of a.masks){
   if(images.has(m.src))continue;
   const im=await loadImage(path.join(root,m.src));images.set(m.src,im);
   if(im.width!==f.width||im.height!==f.height)dims.push([m.src,im.width,im.height,f.width,f.height]);
   if(!checked.has(m.src)){
    checked.add(m.src);maskCtx.clearRect(0,0,f.width,f.height);maskCtx.drawImage(im,0,0);
    const rgba=maskCtx.getImageData(0,0,f.width,f.height).data;
    let alpha=false;for(let p=3;p<rgba.length;p+=4){if(rgba[p]>0){alpha=true;break}}
    if(!alpha)emptyMasks.push(m.src);
   }
  }
  for(const [mode,selection]of Object.entries(sets)){
   const start=performance.now(),compare=mode==='primary';
   const {active,forSlice}=brainRasterPlan(data,selection,{interactive:true,compare,showMasks:true});
   const masks=forSlice(a);
   const layers=masks.map(mask=>({mask,opacity:brainRasterOpacity(mask,data),image:mask.parts?drawMaskSubset(images.get(mask.src),{...mask,asPixels:true,strictPalette:mask.filter===976}):images.get(mask.src)}));
   const fields=layers.length?composeFields(layers,data,f,compare,active,filters,a.points):null;
   times[mode].push(performance.now()-start);
   const canvas=createCanvas(f.width,f.height),ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
   if(fields){
    ctx.drawImage(fields.canvas,0,0);
    if(mode==='primary'){
     let total=0,dark=0;const byId={};
     for(let p=0;p<fields.labels.length;p++){const label=fields.labels[p];if(!label)continue;total++;const id=fields.metadata[label]?.structure;byId[id]??=[0,0];byId[id][0]++;if(mr[p*4]<12){dark++;byId[id][1]++;}}
     if(total&&dark/total>.10)unusual.push([s.id,index,Math.round(dark/total*1000)/10,Object.entries(byId).filter(([,v])=>v[0]>80&&v[1]/v[0]>.15).sort((a,b)=>b[1][1]-a[1][1]).slice(0,6)]);
     for(const id of Object.keys(byId))coverageCounts[id]=(coverageCounts[id]??0)+1;
    }
   }
   // New non-raster overlays are shown on a separate sheet, rather than
   // obscuring the major cerebral fields or the vascular territories.
   if(mode==='base')for(const key of familyKeys)drawGeometry(ctx,key,data[key]?.[f.annotation]);
   ctx.fillStyle='#fff';ctx.font='16px sans-serif';ctx.fillText(s.id.toUpperCase()+' '+String(index+1),7,19);
   // Store review thumbnails, not source images or generated masks.
   const thumb=createCanvas(180,238),tx=thumb.getContext('2d');tx.drawImage(canvas,0,0,180,238);
   fs.writeFileSync(path.join(out,mode+'-'+s.id+'-'+String(index).padStart(3,'0')+'.jpg'),thumb.toBuffer('image/jpeg',.84));
  }
 }
 console.log('Rendered',s.id,s.frames.length);
}
function timing(a){const b=[...a].sort((a,b)=>a-b);return {medianMs:+b[Math.floor(b.length/2)].toFixed(1),p95Ms:+b[Math.floor(b.length*.95)].toFixed(1),maxMs:+b.at(-1).toFixed(1)}}
const renderResult={...result,checkedMasks:checked.size,emptyMasks,dims,unusual,coverageCounts,timing:Object.fromEntries(Object.entries(times).map(([k,v])=>[k,timing(v)]))};
fs.writeFileSync(path.join(out,'audit.json'),JSON.stringify(renderResult,null,2));
console.log('Raster audit',JSON.stringify({checkedMasks:checked.size,emptyMasks:emptyMasks.length,dims: dims.length,unusual:unusual.length,timing:renderResult.timing}));
assert.deepEqual(dims,[]);
assert.deepEqual(emptyMasks,[]);
