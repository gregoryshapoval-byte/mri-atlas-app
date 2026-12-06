import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=name=>fs.readFileSync(new URL('../runtime-overrides/380/'+name,import.meta.url),'utf8');
const source=read('brain-labels.js');
const mode=source.match(/^ setMode\(mode,showMasks\)\{.*\}$/m)?.[0];
assert.ok(mode);
const setMode=vm.runInNewContext('({'+mode+'}).setMode');
const layer={data:{masksInPoints:true},masks:false,syncSwitches(){},render(){}};
setMode.call(layer,'points');
assert.equal(layer.on,true);
assert.equal(layer.names,false);
assert.equal(layer.markers,true);
assert.equal(layer.masks,true,'toolbar restores color layers in points mode');
setMode.call(layer,'off');
assert.equal(layer.on,false);
assert.equal(layer.markers,false);
setMode.call(layer,'labels');
assert.equal(layer.names,true);
assert.equal(layer.masks,true);
setMode.call(layer,'points',false);
assert.equal(layer.masks,false,'explicit no-fields preset remains possible');
assert.equal(layer.names,false);
setMode.call(layer,'points');
assert.equal(layer.masks,true);
const generic={...layer,data:{},masks:false};
setMode.call(generic,'points');
assert.equal(generic.masks,false,'other anatomy modules retain original behavior');
assert.ok(source.includes('(this.names||this.data.masksInPoints)&&this.masks,maskChoices'));
assert.ok(source.includes('(r.lineMarker?this.markers:(this.names||this.data.masksInPoints)&&this.masks)'));
assert.ok(read('brain.js').includes("ann.setMode('points',false)"));
const context={Math,nerveColor:'#ffff00',muscleColor:'#bc8cff',
 projectPoint:({x,y})=>({sx:x,sy:y}),sellarDetailVisible:()=>true,softTissueDetailVisible:()=>true,
 document:{createElementNS:()=>({classList:{add(){}},dataset:{},setAttribute(){}})}};
function draw(file,name){
 const code=read(file).split('export function '+name+'(')[1];
 assert.ok(code);
 return vm.runInNewContext('(function '+name+'('+code.slice(0,code.lastIndexOf('}')+1)+')',context);
}
const drawNerves=draw('cranial-nerves.js','drawCranialNerveFields');
const drawMuscles=draw('head-muscles.js','drawHeadMuscleFields');
const view={zoom:1};
for(const plane of ['ax','cor','sag']){
 const frame={annotation:plane,width:100,height:100};
 const result=[];
 const fieldLayer={...layer,data:{cranialNerveFields:{[plane]:[{filter:4902,structure:1,segment:1,center:[50,50],radius:2,approximate:true}]},
 headMuscleFields:{[plane]:[{filter:5800,structure:2,x:50,y:50,rx:5,ry:3,angle:0}]}},active:()=>new Set([4902,5800]),hiddenStructures:new Set(),overlay:{append(el){result.push(el);}}};
 for(const names of [true,false]){
  fieldLayer.names=names;fieldLayer.masks=true;result.length=0;
  drawNerves(fieldLayer,frame,view,393,600);drawMuscles(fieldLayer,frame,view,393,600);
  assert.equal(result.length,2,plane+' fields must not depend on labels');
 }
 fieldLayer.masks=false;result.length=0;
 drawNerves(fieldLayer,frame,view,393,600);drawMuscles(fieldLayer,frame,view,393,600);
 assert.equal(result.length,0,plane+' explicit mask disable');
 fieldLayer.masks=true;fieldLayer.hiddenStructures.add(1);result.length=0;
 drawNerves(fieldLayer,frame,view,393,600);drawMuscles(fieldLayer,frame,view,393,600);
 assert.equal(result.length,1,plane+' hidden structure stays hidden');
}
console.log('PASS toolbar mode, explicit point-only presets, raster/region gates, nerve and muscle fields across AX/COR/SAG fixtures; other modules unchanged.');
