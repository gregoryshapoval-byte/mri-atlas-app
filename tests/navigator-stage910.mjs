import assert from 'node:assert/strict';
import {entries} from '../build/runtime-assets/wrist-navigator-index.js';
import {patterns,allSigns} from '../build/runtime-assets/shoulder-navigator-data.js';
import {shoulderScopes,shoulderEvidence,shoulderQuotes,wristFields,wristQuotes,wristEvidence,panelMatches,uniquePanels,scopeShoulder} from '../build/runtime-assets/msk-navigator-console.js';
assert.equal(entries.length,158);assert.equal(patterns.length,34);assert.equal(allSigns.size,33);
const rows=entries.flatMap(t=>t.frames.map((f,index)=>({t,f,index,...wristEvidence(f)})));assert.equal(rows.length,401);
const unique=uniquePanels(rows);assert.equal(unique.reduce((n,r)=>n+1+r.alternatives.length,0),401);
const refs=uniquePanels(patterns.flatMap(p=>p.refs.map(f=>({f,...shoulderEvidence(f)}))));
for(const s of shoulderScopes)assert.ok(s[2].every(id=>patterns.some(p=>p.id===id)));
assert.ok(shoulderScopes.every(([id])=>scopeShoulder(patterns,id).length));
for(const [id,value,quote]of wristQuotes){assert.ok(wristFields.some(f=>f.id===id));assert.ok(rows.some(e=>e.records.some(r=>r.id===id&&r.value===value&&r.quote===quote)));}
for(const [id,value,quote]of shoulderQuotes){assert.ok(allSigns.has(id));assert.ok(refs.some(e=>e.records.some(r=>r.id===id&&r.value===value&&r.quote===quote)));}
for(const row of [...rows,...refs])for(const r of row.records)assert.ok(row.f.caption.includes(r.quote));
const yes=unique.find(r=>r.positive.includes('sl-dorsal')),no=unique.find(r=>r.negative.includes('sl-dorsal')),unknown=unique.find(r=>!r.positive.includes('sl-dorsal')&&!r.negative.includes('sl-dorsal'));
assert.ok(yes&&no&&unknown);assert.deepEqual(panelMatches(yes,['sl-dorsal'],[]).matched,['sl-dorsal']);assert.deepEqual(panelMatches(no,['sl-dorsal'],[]).different,['sl-dorsal']);assert.deepEqual(panelMatches(unknown,['sl-dorsal'],[]).unknown,['sl-dorsal']);assert.deepEqual(panelMatches(no,[],['sl-dorsal']).matched,['sl-dorsal']);
assert.deepEqual(wristEvidence({kind:'other',caption:yes.f.caption}).records,[]);assert.deepEqual(wristEvidence({kind:'mri',caption:yes.f.caption+' · Два разных пациента'}).records,[]);
assert.ok(unique.every(r=>!r.positive.some(id=>r.negative.includes(id))));
console.log('Wrist: '+entries.length+' topics / '+rows.length+' positions / '+unique.length+' unique panels; '+wristFields.length+' fields, '+unique.filter(r=>r.records.length).length+' documented panels, '+unique.reduce((n,r)=>n+r.records.length,0)+' records; shoulder: '+patterns.length+' patterns / '+allSigns.size+' features, '+shoulderScopes.length+' scopes, '+refs.filter(r=>r.records.length).length+' documented panels / '+refs.reduce((n,r)=>n+r.records.length,0)+' records.');
