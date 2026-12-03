// DOM only. No assertions about visual layout, touch gestures or physical Android.
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL,fileURLToPath} from 'node:url';
const {parseHTML}=await import(process.env.ATLAS_DOM);const repo=path.dirname(path.dirname(fileURLToPath(import.meta.url))),root=path.join(repo,'build/runtime-assets');
const anchor=process.argv[2]||'smart2024';const {window,document}=parseHTML(fs.readFileSync(path.join(root,'perianal-cases.html'),'utf8'));
Object.assign(globalThis,{window,document,location:new URL('https://appassets.androidplatform.net/assets/perianal-cases.html#'+anchor),requestAnimationFrame:f=>f()});
// linkedom lacks native select.value; reproduce the browser option-selection contract.
Object.defineProperty(window.HTMLSelectElement.prototype,'value',{get(){const options=[...this.querySelectorAll('option')];return (options.find(o=>o.hasAttribute('selected'))||options[0])?.getAttribute('value')||''},set(value){for(const o of this.querySelectorAll('option'))o.toggleAttribute('selected',o.getAttribute('value')===String(value))},configurable:true});
window.HTMLElement.prototype.scrollIntoView=function(){this.dataset.scrolled345='true';};
await import(pathToFileURL(path.join(root,'perianal-report.js')));
assert.equal(document.getElementById('report').hidden,false);assert.equal(document.getElementById('cases').hidden,true);assert.equal(document.getElementById('smart2024').open,true);
assert.equal(document.getElementById(anchor).dataset.scrolled345,'true');assert.equal(document.querySelector('[data-section="report"]').getAttribute('aria-pressed'),'true');
const select=document.getElementById('reportExample');
assert.equal(select.querySelectorAll('option').length,25);
assert.equal(document.querySelectorAll('#report input, #report textarea, #report form').length,0);
assert(document.getElementById('reportDescription').textContent.trim());
select.value='horseshoe';
select.dispatchEvent(new window.Event('change'));
assert.match(document.getElementById('reportImpression').textContent,/подковообразным распространением/);
select.value='transHigh';
select.dispatchEvent(new window.Event('change'));
assert.match(document.getElementById('reportImpression').textContent,/Parks II, St James 3/);
select.value='independentTracts';
select.dispatchEvent(new window.Event('change'));
assert.match(document.getElementById('reportDescription').textContent,/Ход 1.*6 часах.*Ход 2.*2 часах/s);
select.value='recurrentDefect';
select.dispatchEvent(new window.Event('change'));
assert.match(document.getElementById('reportDescription').textContent,/на 6–8 часах определяется послеоперационный секторный дефект наружного сфинктера/);
location.hash='#not-a-registered-target';window.dispatchEvent(new window.Event('hashchange'));assert.equal(document.getElementById('report').hidden,false);
console.log('PASS DOM smart direct link, active tab, open details, target, and worked reports:',anchor);
