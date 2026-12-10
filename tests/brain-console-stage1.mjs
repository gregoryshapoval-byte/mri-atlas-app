import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=resolve(process.env.ATLAS_RUNTIME||'build/runtime-assets');
const override=resolve('runtime-overrides/380');
const read=(p)=>readFileSync(resolve(override,p),'utf8');
const menu=read('regions.js'),anatomy=read('anatomy-regions.js');
const regions=JSON.parse(anatomy.replace(/^export const regions\s*=/,'').trim().replace(/;$/,''));
const groups=Function('return '+menu.match(/const brainGroups = (\[[\s\S]*?\n\]);/)[1])();
const extras=menu.match(/const menuExtras = \[([\s\S]*?)\n\]/)[1];
const expected=new Set([...regions.find(r=>r.id==='brain').items.map(i=>i.url),...Array.from(extras.matchAll(/'([^']+\.html)'/g),m=>m[1])]);
const actual=groups.flatMap(g=>g.urls);
assert.deepEqual(new Set(actual),expected);assert.equal(actual.length,expected.size);
assert.equal(groups.length,12);assert.equal(new Set(groups.map(g=>g.icon)).size,12);
assert.ok(groups.some(g=>g.direct&&g.urls.includes('region.html?area=orbits')));
assert.ok(groups.slice(0,2).every(g=>g.direct));
for(const u of actual)assert.ok(existsSync(resolve(root,u.split(/[?#]/)[0])),u);
const html=read('brain-oncology247.html'),nav=read('nav327.js');
const starts=Function('return '+nav.match(/const starts=(\{[^\n]+\});/)[1])();
const ids=[...html.matchAll(/data-start="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(new Set(ids),new Set(Object.keys(starts)));assert.equal(ids.length,new Set(ids).size);
const {fields}=await import(pathToFileURL(resolve(root,'nav327-data.js')));
const {evaluate,sanitize}=await import(pathToFileURL(resolve(root,'nav327-engine.js')));
for(const [id,preset] of Object.entries(starts)){
 for(const [key,val] of Object.entries(preset))assert.ok(fields.find(f=>f.id===key)?.options.some(o=>o[0]===val),id+':'+key);
 const state=sanitize(preset);for(const [key,val] of Object.entries(preset))assert.equal(state[key],val,id);
 const result=evaluate(state,new Set());assert.ok(result.mode,id);assert.ok(Array.isArray(result.main),id);
}
const entries=JSON.parse(readFileSync('release-inputs/search-routes.json','utf8')).additions;
const added=entries.filter(e=>e.url.startsWith('brain-oncology247.html?n_'));
assert.equal(added.length,7);
const {searchEntries}=await import(pathToFileURL(resolve(root,'search252-data.js')));
for(const e of added){
 assert.ok(searchEntries.filter(old=>old.id===e.url).length<=1,'Duplicate search entry '+e.url);
 const [k,v]=e.url.split('?')[1].split('=');assert.ok(fields.find(f=>'n_'+f.id===k)?.options.some(opt=>opt[0]===v));
}
console.log('PASS: '+actual.length+' unique menu routes, 12 groups and icons, '+ids.length+' presets, 7 new exact search routes; rule engine runs without error.');
