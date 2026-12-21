import './atlas-references.js';
import {installPersonal252} from './personal252.js';
import {APP_VERSION} from './app-version-data.js';
for(const n of document.querySelectorAll('header span'))if(/^MRI\s*Atlas\s*[· ]\s*\d/i.test(n.textContent.trim()))n.dataset.appVersion='';
for(const n of document.querySelectorAll('[data-app-version]'))n.textContent='Версия '+APP_VERSION;
if(document.body.hasAttribute('data-report-tools')){const bar=document.createElement('aside');bar.className='atlasTools251';bar.setAttribute('aria-label','Инструменты описания');const v=document.createElement('small');v.textContent='MRIAtlas '+APP_VERSION;bar.append(v);installPersonal252(bar);const slot=document.querySelector('[data-report-tools-slot]');if(slot)slot.append(bar);else (document.querySelector('main')||document.body).prepend(bar);}

import {installClinicalKeys} from './clinical-console.js';
if(document.readyState==='complete')installClinicalKeys();
else document.addEventListener('DOMContentLoaded',installClinicalKeys,{once:true});

if(location.pathname.endsWith('/spinal-cord.html')){
 const a=document.createElement('a');
 a.href='b12-cord.html';
 a.textContent='Фуникулярный миелоз · B12 · МРТ до и после лечения';
 a.style.cssText='display:block;padding:12px 0';
 document.querySelector('main h1')?.after(a);
}
