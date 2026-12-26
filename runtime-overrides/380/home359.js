const button=document.getElementById('homeMore359'),extra=document.getElementById('homeExtra359'),input=document.getElementById('areaSearch');
function close(){extra.hidden=true;button.setAttribute('aria-expanded','false');}
button.addEventListener('click',()=>{extra.hidden=!extra.hidden;button.setAttribute('aria-expanded',String(!extra.hidden));});
extra.querySelectorAll('[data-search-view]').forEach(b=>b.addEventListener('click',close));
input.addEventListener('focus',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();button.focus();}});
document.addEventListener('click',e=>{if(!extra.contains(e.target)&&!button.contains(e.target))close();});

import {mountGuide} from './guide-panel419.js';
mountGuide(document.getElementById('areas'));
const guide=document.getElementById('openGuide419');
const picker=document.querySelector('.findingPicker21');
if(guide&&picker){
 const row=document.createElement('div');row.className='homeActions';
 picker.before(row);row.append(picker,guide);
 picker.querySelector('summary').textContent='По признакам';
 guide.textContent='Шкалы и схемы';
}
const ct=document.createElement('a');
ct.textContent='КТ';
ct.setAttribute('aria-label','КТ · нормальная анатомия');
ct.href='ct6.html';
ct.style.cssText='display:grid;place-items:center;min-width:42px;height:48px;color:#76e3d3;background:#162c35;border:1px solid #35605e;border-radius:11px;font-weight:700;text-decoration:none';
button.before(ct);
