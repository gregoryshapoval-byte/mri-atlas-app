import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),u=n=>pathToFileURL(path.join(root,n)).href,hash=n=>createHash('sha256').update(fs.readFileSync(path.join(root,n))).digest('hex');
const {extras12b,pirrLow,complicationCT,complicationMR}=await import(u('pelvis-stage12b-data.js'));
const {postCases}=await import(u('prostate-post-stage5.js'));const {cases,leadingFrame}=await import(u('male-pelvis-navigator-data.js'));
const credits=JSON.parse(fs.readFileSync(path.join(root,'pelvis-stage12b/ATTRIBUTION.json'),'utf8'));
assert.equal(credits.length,10);const all=new Set();
for(const x of credits){assert.equal(hash(x.original),x.sha256);assert.ok(x.license&&x.source&&x.figure);all.add(x.original);for(const p of x.panels){assert.equal(hash(p.file),p.sha256);const [a,b,c,d]=p.box;assert.ok(a>=0&&b>=0&&c>a&&d>b&&c<=x.dimensions[0]&&d<=x.dimensions[1]);all.add(p.file)}}
for(const c of [...Object.values(extras12b),...pirrLow,...Object.values(complicationCT),...Object.values(complicationMR)]){assert.ok(c.source&&c.license);for(const p of c.panels)assert.ok(all.has(p.file)&&p.label&&p.method);for(const p of c.originals)assert.ok(all.has(p))}
assert.equal(pirrLow.length,3);assert.ok(pirrLow.every(c=>c.panels.length===3&&c.pairs.length===0));assert.equal(complicationMR.lymphocele.pairs.length,2);
for(const c of Object.values(complicationCT))assert.ok(c.panels.every(p=>p.method==='КТ'));
for(const [id,count] of [['ext-seminoma',2],['ext-chordoma',5],['ext-fracture',2],['pp-rp-low-1',3],['pp-rp-low-2',3],['pp-rp-low-3',3],['pp-lymphocele',4]]){const c=cases.find(c=>c.id===id);assert.equal(c.frames.length,count);assert.equal(c.frames[leadingFrame(c)].method,'МРТ');for(let i=0;i<count;i++)assert.equal(new URL(c.dest(i),'https://atlas.invalid').searchParams.get('frame'),String(i))}
assert.equal(postCases.filter(c=>c.panels.some(p=>p.method==='КТ')).length,3);
assert.match(extras12b.seminoma.finding,/DWI\/ADC на рисунке не представлены/);
const html=fs.readFileSync(path.join(root,'pelvis-stage10.js'),'utf8');assert.match(html,/viewer=slideFigures/);assert.match(html,/putState\('topic10',id,n/);
assert.match(fs.readFileSync(path.join(root,'male-pelvis-mri.js'),'utf8'),/topic10:case10.slice\(6\),frame/);
console.log('PASS stage12b: '+credits.length+' licensed original files, '+all.size+' preserved original/crop files, new topic and PI-RR routes, MR and CT separated, lymphocele dynamics and attribution hashes');
