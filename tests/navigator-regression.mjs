// Run from the repository root after extracting the pinned runtime.
// --available-only skips only tests that require the complete male/female clinical corpus.
import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
const limited=process.argv.includes('--available-only');
const names=['navigator-stage34.mjs','navigator-stage34-adapters.mjs','navigator-stage5.mjs','navigator-stage5-adapters.mjs','navigator-stage6.mjs','navigator-stage6-dom.mjs','navigator-stage910.mjs','navigator-stage910-dom.mjs','navigator-stage11.mjs','navigator-stage11-dom.mjs'];
if(!limited)names.push('navigator-common.mjs','navigator-stage78.mjs','navigator-stage78-dom.mjs');
let passed=0;for(const name of names){console.log('=== '+name);const r=spawnSync(process.execPath,[resolve('tests',name),...(limited?['--available-only']:[])],{stdio:'inherit'});if(r.status!==0)process.exit(r.status||1);passed++;}
console.log('Passed '+passed+' executable regression modules.'+(limited?' Limited mode: full pelvis corpus, actual raster rendering and Android not tested.':' Node/DOM only; screen, mobile geometry, clinical verification and APK installation are separate.'));
