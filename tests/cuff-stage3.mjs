import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const runtime=process.argv[2]||'build/runtime-assets';
const manifest=JSON.parse(fs.readFileSync(process.argv[3]||'release-inputs/current.json','utf8'));
const anatomy=JSON.parse(fs.readFileSync(process.argv[4]||path.join(runtime,'shoulder-mri-anatomy146.json'),'utf8'));
const {cases}=await import(pathToFileURL(path.resolve(runtime,'cuff-stage3-data.js')));
const read=p=>fs.readFileSync(path.join(runtime,p),'utf8');
const html=read('cuff.html'),js=read('cuff-stage3.js');
assert.equal(cases.length,27);assert.equal(new Set(cases.map(c=>c.id)).size,cases.length);assert.equal(new Set(cases.map(c=>c.group)).size,7);
let total=0,missing=0;
for(const c of cases){
 assert(c.description.length>30&&c.conclusion.length>20&&c.tip.length>20);
 assert(!c.description.includes('…'));
 assert(c.visibility&&c.source);
 const [view,i,id]=c.normal;
 assert(anatomy.guideTargets[id]?.some(([v,n])=>v===view&&n===i),c.id+' bad normal');
 if(Number.isInteger(c.scheme))assert(html.includes('data-pattern="'+c.scheme+'"'));
 if(!c.frames.length){missing++;assert(c.source.includes('без клинического кадра'))}
 for(const f of c.frames){assert(fs.existsSync(path.join(runtime,f.src)),f.src);assert(f.caption.length>10);total++}
}
assert.equal(total,32);assert.equal(missing,2);
for(const f of ['cuff-stage3-data.js','cuff-stage3.js','cuff-stage3.css'])assert(manifest.additions.includes(f)&&!manifest.overrides.includes(f));
assert(manifest.overrides.includes('cuff.html'));
for(const id of ['cs3-groups','cs3-cases','cs3-picture','cs3-image','cs3-empty','cs3-prev','cs3-next','cs3-zoom','cs3-title','cs3-normal','cs3-description','cs3-conclusion','cs3-old','legacy279','subscap-partial','panel5'])assert(html.includes('id="'+id+'"'),id);
assert(html.includes('Учебный пример, не измерение показанного снимка'));
assert(html.includes('Lafosse')&&html.includes('Ellman')&&html.includes('Goutallier'));
assert(js.includes('history.replaceState')&&js.includes('structure:String(structure)'));
assert(read('cuff-stage3.css').includes('object-fit:contain'));
assert(!html.includes('Пока в галерее нет подтверждённого снимка подлопаточного'));
console.log('PASS 27 cards; 32 MRI frame paths; 2 clearly marked examples without clinical images; 7 groups; 27 normal targets; manifest, controls and legacy anchors.');
