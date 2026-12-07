import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),u=n=>pathToFileURL(path.join(root,n)).href;
const {searchEntries}=await import(u('search252-data.js'));const {catalog}=await import(u('search252-catalog.js'));
const {prepare,search,searchAreas}=await import(u('search252-core.js'));const {regions}=await import(u('anatomy-regions.js'));const {guides}=await import(u('navigator252-data.js'));
const indexed=prepare(searchEntries),file=url=>url.split(/[?#]/)[0];
assert.equal(new Set(catalog.map(e=>e.id)).size,catalog.length);
assert.deepEqual(catalog.map(e=>e.id),searchEntries.map(e=>e.id));
for(const e of catalog){assert(!e.url.startsWith('http'));assert(fs.existsSync(path.join(root,file(e.url))),e.url);assert.ok(e.id);}
let routes=0;
for(const r of regions)for(const i of r.items??[]){
 if(i.url==='shoulder-visibility.html')continue; // deliberately not a standalone menu/search item; compatibility page retained
 assert(fs.existsSync(path.join(root,file(i.url))),i.url);
 assert(catalog.some(e=>file(e.url)===file(i.url)),i.url);routes++;
}
for(const [q,expected] of [['Уортин','salivary-glands.html'],['warthin','salivary-glands.html'],['Patte','cuff.html'],['Bosniak','renal-bosniak.html'],['Fazekas','small-vessel.html'],['энхондрома','bone-lesions.html'],['MRF','rectal-cancer.html'],['дистальное сухожилие бицепса','biceps-elbow.html'],['семинома','testis-benign.html?topic10=seminoma'],['хордома','presacral-masses.html?topic10=chordoma'],['PI-RR 1','prostate-recurrence.html?case338=rp-low-1']])assert(search(indexed,q).slice(0,5).some(e=>e.url.startsWith(expected)),q);
assert.equal(search(indexed,'___несуществующийтермин9876').length,0);assert.equal(search(indexed,'').length,0);
assert.deepEqual(searchAreas('pelvis'),['Малый таз']);assert.deepEqual(searchAreas('male-pelvis'),['Малый таз']);
assert(search(indexed,'PI-RR 1','case','Малый таз').some(e=>e.url.includes('case338=rp-low-1')));
assert(search(indexed,'T4a','case','Малый таз').some(e=>e.url.includes('case252=t4a-peritoneum')));
let branches=0;for(const [key,g]of Object.entries(guides)){assert.equal(g.patterns.length,4);for(const p of g.patterns){assert.equal(p.branches.length,2);for(const b of p.branches){branches++;assert(b.lead&&b.check&&b.trap&&b.target);if(!b.target.startsWith('#')&&!b.target.startsWith('.')){if(b.target==='management'){assert.equal(b.tab,'management');continue;}const {data}=await import(u(key+'-data.js'));assert(['features','patterns','danger','mimics'].flatMap(k=>data[k]||[]).some(f=>f.id===b.target),key+' '+b.target);}}}assert(fs.readFileSync(path.join(root,key+'.html'),'utf8').includes(key==='orads-mri'?'ovary280.js':'navigator252.js'));}
assert.equal(branches,40);assert.match(guides['bone-lesions'].patterns.at(-1).branches[1].trap,/детей|множественн/);assert.match(guides['liver-lesions'].patterns[1].branches[0].trap,/v2018.*v2024/);assert.match(guides['sacroiliitis'].patterns[0].branches[1].trap,/два среза/);
console.log('PASS search252 (current runtime): '+catalog.length+' unique local destinations, '+routes+' menu routes, clinical search/filters, '+branches+' navigator branches.');
