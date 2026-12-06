import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=process.argv[2]||'build/runtime-assets';
const {cases,normalUrl}=await import(new URL('../'+root+'/shoulder-instability-stage5.js',import.meta.url));
const {track}=await import(new URL('../'+root+'/glenoid239-math.js',import.meta.url));
const anatomy=JSON.parse(fs.readFileSync(root+'/shoulder-mri-anatomy146.json','utf8'));
const data=JSON.parse(fs.readFileSync(root+'/shoulder-mri-data.json','utf8'));
const manifest=JSON.parse(fs.readFileSync('release-inputs/current.json','utf8'));
assert.deepEqual(cases.map(c=>c.id),['normal','hill','age','bony','reverse']);
for(const c of cases){
 assert(c.description&&c.conclusion&&c.sign&&c.visibility);
 assert(anatomy.guideTargets[c.structure].some(([s,n])=>s==='656-contraste_dp'&&n===c.frame));
 const url=new URL(normalUrl(c),'https://example.invalid');
 assert.equal(url.searchParams.get('frame'),String(c.frame));
 const norm=data.series.find(s=>s.id==='656-contraste_dp').frames.find(f=>f.sourceFrame===c.frame);
 assert(fs.existsSync(root+'/'+norm.src));
 for(const f of c.frames){assert(fs.existsSync(root+'/'+f.src),f.src);assert(f.label&&f.note&&f.source[0]);}
}
assert.equal(cases.reduce((n,c)=>n+c.frames.length,0),9);
assert.equal(track(30,4,12).kind,'on-track');
assert(track(30,4,16).delta>0&&track(30,4,16).delta<8);
assert.equal(track(29.1,6.5,21.1).kind,'off-track');
assert.equal(track(0,0,10),null);
assert.equal(track(30,0,24.9).kind,'borderline');
for(const a of ['shoulder-instability-stage5.js','shoulder-instability-stage5.css'])assert(manifest.additions.includes(a));
const html=fs.readFileSync(root+'/shoulder-instability.html','utf8');
assert(html.includes('data-instability-stage5')&&html.includes('id="neuro306"')&&html.includes('id="app"'));
assert(fs.readFileSync(root+'/clinical239.js','utf8').includes('delta < 8'));
assert(fs.readFileSync(root+'/clinical239.js','utf8').includes("nearExample.dataset.trackExample = '30,4,16'"));
console.log('Stage 5: 5 groups, 9 frame entries, 5 point links, calculation and manifest checks passed');
