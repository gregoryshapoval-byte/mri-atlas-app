import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8'));
const {nodalCoverage,maleNodalProfiles,preparePelvicNodes}=await import(pathToFileURL(path.join(root,'pelvic-nodes.js')));
const {series}=read('male-pelvis-mri-data.json');
const labels=read('male-pelvis-mri-labels.json').slices;
const allData=read('pelvic-nodes.json'),data=allData['male-pelvis-mri'];
const groups=new Set();
let anchors=0,fields=0;
for(const s of series){
 const frames=new Map(s.frames.map(f=>[f.sourceFrame,f]));
 for(const [id,side,keys,kind,structure] of data[s.id]){
  groups.add(id);
  if(kind!=='landmark'){fields++;assert.ok(keys.length>1);assert.ok(id!=='obturator'||s.id==='312-contraste_');continue}
  anchors++;assert.equal(keys.length,1);
  const [n,[ring]]=keys[0],f=frames.get(n);
  assert.ok(f);
  const center=ring.reduce(([x,y],[a,b])=>[x+a/ring.length,y+b/ring.length],[0,0]);
  assert.ok(labels[f.annotation].points.some(p=>p.structure===structure&&Math.hypot(p.x-center[0],p.y-center[1])<.15),id+' '+n);
  for(const [x,y] of ring)assert.ok(x>=0&&x<f.width&&y>=0&&y<f.height);
 }
}
assert.equal(groups.size,16);assert.equal(anchors,1058);assert.equal(fields,29);
assert.deepEqual(nodalCoverage(data,series).map(r=>r.frames.length),[53,54,75]);
assert.deepEqual(nodalCoverage(data,series,new Set(['mesorectal'])).map(r=>r.frames.length),[39,19,21]);
for(const [label,ids,note] of Object.values(maleNodalProfiles)){
 assert.ok(label&&note);for(const id of ids)assert.ok(groups.has(id),id);
}
for(const file of ['staging-15.png','staging-10.png','staging-16.png'])assert.ok(fs.existsSync(path.join(root,'rectal-cases',file)));
for(const id of ['lateral','reactive','deposit'])assert.ok(fs.readFileSync(path.join(root,'rectal-cases-data.js'),'utf8').includes("id:'"+id+"'"));
const hash=key=>createHash('sha256').update(JSON.stringify(allData[key])).digest('hex');
const femaleTerritories=Object.fromEntries(Object.entries(allData['female-pelvis-mri']).map(([k,v])=>[k,v.filter(t=>t[3]!=='reference')]));
assert.equal(createHash('sha256').update(JSON.stringify(femaleTerritories)).digest('hex'),'79ef50a15359d5503cb9c5126526dab1af7913102e598b81c2d7cf43867fe5dd');
assert.equal(hash('abdomen-pelvis-ct'),'5b5633cc1bbb67105b5acaa6386bf771772b73fe8765a7ff6d7c5a83ff45fc4e');
// Exercise actual controller without depending on Chromium installation.
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.attrs={};this.listeners={};this.dataset={};this.value='';this.style={setProperty(){}};this.classList={add(){}};}
 append(...nodes){this.children.push(...nodes);if(this.tag==='select'&&this.children.length===nodes.length)this.value=nodes[0]?.value??'';}
 after(node){this.afterNode=node;}
 closest(){return this;}
 setAttribute(k,v){this.attrs[k]=v;}
 addEventListener(k,f){this.listeners[k]=f;}
 querySelectorAll(tag){return this.children.flatMap(n=>[...(n.tag===tag?[n]:[]),...n.querySelectorAll(tag)]);}
 querySelector(tag){return this.querySelectorAll(tag)[0]??null;}
 replaceChildren(...nodes){this.children=nodes;}
 insertBefore(n){this.append(n);}
}
const toolbar=new El(),head=new El();
globalThis.document={querySelector:()=>toolbar,createElement:t=>new El(t),createElementNS:(_,t)=>new El(t),head};
globalThis.location={search:'?nodes=esgar'};
globalThis.fetch=async()=>({ok:true,json:async()=>allData});
const viewer={series:series[0],index:9,ann:{displayedFrame:series[0].frames[9],displayedSeries:series[0]},stage:new El()};
const jumps=[];
const controller=preparePelvicNodes('male-pelvis-mri',()=>[viewer],series,(...args)=>jumps.push(args));
await new Promise(resolve=>setTimeout(resolve,0));
const section=toolbar.afterNode;
const controls=section.querySelectorAll('button'),profile=id=>controls.find(b=>b.dataset.profile===id);
const station=id=>controls.find(b=>b.dataset.group===id);
assert.equal(controls.filter(b=>b.dataset.group).length,16);
assert.equal(profile('rectum').dataset.profile,'rectum');
profile('prostate').listeners.click();
assert.equal(station('obturator').attrs['aria-pressed'],'true');assert.equal(station('sigmoid').attrs['aria-pressed'],'false');
profile('rectum').listeners.click();
assert.equal(station('sigmoid').attrs['aria-pressed'],'true');
const focus=section.querySelectorAll('select').find(s=>s.attrs['aria-label']==='Группа для перехода');
focus.value='common';focus.listeners.change();
const ax=controls.find(b=>b.dataset.plane===series[0].id);
const cor=controls.find(b=>b.dataset.plane===series[2].id);
assert.equal(ax.disabled,true);assert.equal(cor.disabled,false);
cor.listeners.click();assert.equal(jumps[0][0],series[2].id);
assert.ok(nodalCoverage(data,series,new Set(['common']))[2].frames.includes(jumps[0][1]));
controller.render();
assert.ok(section.querySelectorAll('a').some(a=>a.href.includes('case252=lateral')));
console.log('PASS stage 3: 16 groups, 1058 source-bound landmarks, 29 retained fields, coverage and jump/filter behavior, 3 real clinical comparisons, female territories and CT checked');
