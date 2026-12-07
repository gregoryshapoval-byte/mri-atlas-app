import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=path.resolve(process.argv[2]||'build/runtime-assets');
const {malePelvisProfiles,indexMalePelvisStructures,resolveMalePelvisProfiles,applyMalePelvisProfile,prepareMalePelvis,landmarks}=await import(pathToFileURL(path.join(root,'male-pelvis-mri.js')).href);
const read=name=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8'));
const {series}=read('male-pelvis-mri-data.json'),annotations=read('male-pelvis-mri-labels.json');
const original=structuredClone(annotations);
const index=indexMalePelvisStructures(series,annotations);
assert.equal(index.size,433);
assert.deepEqual(series.map(s=>s.frames.length),[65,80,75]);
const frames=new Map(),pointIdsByFrame=new Map();
let points=0;
for(const plane of series)for(const frame of plane.frames){
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,frame.src))).digest('hex'),frame.sha256,frame.src);
  const slice=annotations.slices[frame.annotation];assert.ok(slice);
  assert.equal(slice.points.length,new Set(slice.points.map(p=>p.id)).size,'duplicate IDs on '+frame.annotation);
  for(const p of slice.points){
    points++;
    assert.ok(p.x>=0&&p.x<frame.width&&p.y>=0&&p.y<frame.height,frame.annotation+' '+p.id);
  }
  frames.set(frame.sourceFrame,plane.id);
  pointIdsByFrame.set(frame.sourceFrame,new Set(slice.points.map(p=>p.structure)));
}
assert.equal(frames.size,220);assert.equal(points,19030);
let targets=0;
for(const item of index.values())for(const [plane,entry] of item.planes){
  targets++;
  assert.ok(entry.frames.includes(entry.target));
  assert.equal(frames.get(entry.target),plane);
  for(const fr of entry.frames)assert.ok(pointIdsByFrame.get(fr).has(item.id),item.id+' '+fr);
}
assert.equal(targets,1160);
for(const [,plane,frame,id] of landmarks){assert.equal(frames.get(frame),plane);assert.ok(pointIdsByFrame.get(frame).has(id));}
assert.equal(malePelvisProfiles.length,12);
const ids=new Set(malePelvisProfiles.map(p=>p.id));assert.equal(ids.size,12);
const groups=new Set(annotations.filters['Pelvis-Male-MR'].map(x=>x.id));
for(const p of malePelvisProfiles){
  for(const id of p.structures)assert.ok(index.has(id),p.id+' '+id);
  for(const id of p.groups)assert.ok(groups.has(id),p.id+' '+id);
  const scoped=resolveMalePelvisProfiles(new Set([p.id]),index);
  assert.ok(scoped.visible.size);
  for(const item of index.values()){
    assert.equal(scoped.visible.has(item.id),scoped.filters.has(item.filter)&&!scoped.hidden.has(item.id));
  }
}
const prostate=resolveMalePelvisProfiles(new Set(['prostate']),index),urinary=resolveMalePelvisProfiles(new Set(['urinary']),index);
const union=resolveMalePelvisProfiles(new Set(['prostate','urinary']),index);
assert.deepEqual(union.visible,new Set([...prostate.visible,...urinary.visible]));
for(const id of [3616,9661,9662,9658,9660,9733,9717,9719,9735,9737,3370])assert.ok(union.visible.has(id),id);
assert.ok(!prostate.visible.has(3697));
const floor=resolveMalePelvisProfiles(new Set(['floor','anal']),index);
for(const id of [2130,2124,2135,2848,3683])assert.ok(floor.visible.has(id));
assert.ok(!floor.visible.has(2045));

// Test the actual UI flow through the profile/guide controller with a minimal DOM.
class El{
  constructor(tag='div'){this.tag=tag;this.children=[];this.attrs={};this.listeners={};this.dataset={};this.value='';this.nodes=new Map();}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=nodes;}
  addEventListener(k,f){this.listeners[k]=f;}
  setAttribute(k,v){this.attrs[k]=v;}
  querySelector(key){if(!this.nodes.has(key))this.nodes.set(key,new El());return this.nodes.get(key);}
  showModal(){this.open=true;}
  close(){this.open=false;}
}
const els=new Map(),element=sel=>{if(!els.has(sel))els.set(sel,new El());return els.get(sel);};
globalThis.document={querySelector:element,createElement:t=>new El(t),createDocumentFragment:()=>new El('fragment')};
const makeAnn=(active=[579],hidden=[3617])=>{
  const state=new Set(active);
  return {active:()=>state,hiddenStructures:new Set(hidden),on:true,names:true,masks:true,markers:true,regionOnly:false,selected:3616,syncSwitches(){},filtersUI(){},render(){this.renders=(this.renders??0)+1}};
};
let panels=[{ann:makeAnn()}],jumps=[];
const controller=prepareMalePelvis(series,annotations,(...args)=>jumps.push(args),()=>panels);
const profiles=element('#pelvisProfiles'),buttons=profiles.querySelector('.pelvisProfileButtons').children;
assert.equal(buttons.length,12);assert.equal(buttons[0].dataset.profile,'prostate');
buttons[0].onclick();assert.equal(buttons[0].attrs['aria-pressed'],'true');
assert.deepEqual(panels[0].ann.active(),prostate.filters);assert.deepEqual(panels[0].ann.hiddenStructures,prostate.hidden);
assert.equal(panels[0].ann.names,false);assert.equal(panels[0].ann.markers,true);
buttons[1].onclick();assert.deepEqual(panels[0].ann.active(),union.filters);
assert.deepEqual(panels[0].ann.hiddenStructures,union.hidden);
// A newly built second window receives the same profile; the original selection returns when cleared.
panels.push({ann:makeAnn([])});controller.refresh();
assert.deepEqual(panels[1].ann.active(),union.filters);
assert.deepEqual(panels[1].ann.hiddenStructures,union.hidden);
let guide=element('#pelvisStructureDialog');
guide.querySelector('input[type="search"]').value='губчатая уретра';
profiles.querySelector('.pelvisStructureOpen').onclick();
assert.equal(guide.open,true);
let rows=guide.querySelector('.pelvisStructureResults').children[0].children;
assert.equal(rows.length,1);
const planeButton=rows[0].children[1].children[0];planeButton.onclick();
assert.equal(jumps.at(-1)[2],9737);assert.equal(guide.open,false);
assert.ok(pointIdsByFrame.get(jumps.at(-1)[1]).has(9737));
buttons[0].onclick();assert.deepEqual(panels[0].ann.active(),urinary.filters);
controller.allowFocus(2135);assert.equal(buttons[1].attrs['aria-pressed'],'false');
assert.deepEqual(panels[0].ann.active(),new Set([579]));assert.deepEqual(panels[0].ann.hiddenStructures,new Set([3617]));
assert.equal(panels[0].ann.names,true);
// In-memory, targeted naming changes only; point coordinates, IDs and filters untouched.
for(const [id,slice] of Object.entries(annotations.slices)){
  const before=original.slices[id].points;
  assert.equal(slice.points.length,before.length);
  for(let i=0;i<before.length;i++){
    const p=slice.points[i],q=before[i];
    for(const field of ['id','structure','filter','x','y','color'])assert.equal(p[field],q[field]);
    if([2104,2128,9660].includes(p.structure))assert.equal(p.approximate,true);
    else assert.deepEqual(p,q);
  }
}
assert.ok(annotations.structureNotes[9660].includes('не сегментация'));
const html=fs.readFileSync(path.join(root,'male-pelvis-mri.html'),'utf8');
assert.ok(html.includes('id="pelvisProfiles"'));assert.ok(html.includes('id="pelvisStructureDialog"'));assert.ok(html.includes('id="landmarkDialog"'));
const viewer=fs.readFileSync(path.join(root,'source-mri-viewer.js'),'utf8');
assert.ok(viewer.includes('malePelvisProfileController?.refresh()'));assert.ok(viewer.includes('malePelvisProfileController?.allowFocus(structure)'));
console.log('PASS: 220 SHA-verified frames, 19030 in-bounds points, 433 structures and 1160 valid plane destinations, 12 profiles, union/clear/two-window/guide behavior, exact source coordinates preserved');
