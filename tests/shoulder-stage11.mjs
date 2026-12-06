import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const base=process.argv[2]||'build/runtime-assets';
const source='runtime-overrides/380';
const manifest=JSON.parse(fs.readFileSync('release-inputs/current.json'));
const media=JSON.parse(fs.readFileSync('review/shoulder-stage11-media.json'));
const targets=JSON.parse(fs.readFileSync(source+'/shoulder-mri-anatomy146.json')).guideTargets;
const files=new Set(Object.values(media).map(m=>m.src)),used=new Set(),cases={};
assert.equal(files.size,68);
assert.deepEqual([...files].sort(),fs.readdirSync(source+'/shoulder-stage11').map(x=>'shoulder-stage11/'+x).sort());
const names={cuff:'cuff-stage3',labrum:'labrum267',biceps:'biceps-stage6',joint:'shoulder-stage7',other:'shoulder-stage8',postop:'shoulder-stage9'};
for(const [id,cat] of Object.entries(names)) {
 cases[id]=(await import(pathToFileURL(path.resolve(base,cat+'-data.js')))).cases;
 for(const c of cases[id]) for(const f of c.frames) {
  const p=f.src|| (f.file?.startsWith('../')?f.file.slice(3):'labrum267/'+f.file);
  if(!p?.startsWith('shoulder-stage11/'))continue;
  assert(files.has(p),p);used.add(p);
  assert(f.source&& (f.url||f.sourceUrl) && (f.caption||f.label));assert(f.licenseUrl||f.source.includes('Haddad'));
  if(f.normalTarget){const [s,i,k]=f.normalTarget;assert(targets[k].some(([a,b])=>s===a&&b===i));const prefix={ax:'656-',sag:'657-',cor:'658-'}[f.plane];assert(s.startsWith(prefix))}
  if(f.normal&&f.plane){assert(f.normal.series.startsWith({ax:'656-',sag:'657-',cor:'658-'}[f.plane]),p)}
  if(f.method==='МР-артрография')assert(f.caption.includes('МР-артрография'));
 }
}
assert.deepEqual([...used].sort(),[...files].sort());
for(const m of Object.values(media)){
 assert(fs.existsSync(path.join(base,m.src)),m.src);assert(manifest.overrides.includes(m.src)&&manifest.additions.includes(m.src));
 assert(m.source.includes('CC BY')&&m.url.startsWith('https://doi.org/'));assert(m.size.every(n=>Number.isInteger(n)&&n>=200));
}
assert.deepEqual(Object.entries(cases).flatMap(([k,v])=>v.filter(c=>!c.frames.length).map(c=>k+'/'+c.id)),['postop/tenotomy']);
const find=(k,id)=>cases[k].find(c=>c.id===id);
assert(find('other','on').frames[0].cruessStage===0&&find('other','on').frames[1].cruessStage===1);
assert.deepEqual(find('other','on').frames.filter(f=>f.cruessStage!==undefined).map(f=>f.cruessStage),[0,1]);
assert(find('other','oa').frames[0].src.endsWith('oa-b.jpg'));assert(find('other','osteochondral').frames.some(f=>f.caption.includes('субхондральный перелом')));
assert(find('other','tgct').frames.length===8&&find('other','plexus').frames.length===2);
assert(find('other','septic').frames[0].src.endsWith('septic-pre.jpg'));assert(find('postop','infection').frames[0].method==='МРТ с контрастированием');
assert(find('cuff','mtj').frames.every(f=>f.normalTarget[2]===9316));
assert(find('labrum','buford-pd').frames.slice(0,2).every(f=>f.mode==='mri'&&f.sourceUrl.includes('71281')));
const {patterns}=await import(pathToFileURL(path.resolve(base,'shoulder-navigator-data.js')));
for(const p of patterns)for(const r of p.refs){
 if(!cases[r.key])continue;
 const c=find(r.key,r.id);const u=new URL(r.url,'https://local.invalid/'),fi=Number(u.searchParams.get(r.key==='cuff'?'cuffFrame':'frame'))||0;
 const f=c.frames[fi];if(r.src){
  assert(f,r.url);assert.equal(r.src,f.src||(f.file.startsWith('../')?f.file.slice(3):'labrum267/'+f.file));
 }
}
console.log('PASS: 68 offline files; all sources, exact addressed navigation, clinical and method labels, 11 of 12 formerly empty cases covered, one explicitly missing.');
