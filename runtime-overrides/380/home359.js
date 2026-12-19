const button=document.getElementById('homeMore359'),extra=document.getElementById('homeExtra359'),input=document.getElementById('areaSearch');
function close(){extra.hidden=true;button.setAttribute('aria-expanded','false');}
button.addEventListener('click',()=>{extra.hidden=!extra.hidden;button.setAttribute('aria-expanded',String(!extra.hidden));});
extra.querySelectorAll('[data-search-view]').forEach(b=>b.addEventListener('click',close));
input.addEventListener('focus',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();button.focus();}});
document.addEventListener('click',e=>{if(!extra.contains(e.target)&&!button.contains(e.target))close();});

import {mountGuide} from './guide-panel419.js';
mountGuide(document.getElementById('areas'));
