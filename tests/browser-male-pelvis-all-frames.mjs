import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=path.resolve('build/runtime-assets');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{const file=path.join(root,new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
let browser;const failures=[],coverage={};
// Regression floor from the reviewed 4.00 runtime; newly added panels may increase coverage.
const minimumPositions={
 "male-pelvis-navigator.html": 419,
 "male-pelvis-mri.html": 220,
 "male-pelvis-mri.html?audit=pair": 440,
 "male-pelvis-mri.html?nodes=all&series=312-contraste_&frame=10": 220,
 "prostate-cancer.html": 66,
 "prostate-comparisons.html": 19,
 "prostate-recurrence.html": 63,
 "prostate-adt.html": 6,
 "rectal-cancer.html?tab252=cases": 79,
 "rectal-post-treatment.html?scenario=neoadjuvant#cases": 64,
 "rectal-post-treatment.html?scenario=surveillance#cases": 43,
 "rectal-post-treatment.html?scenario=postoperative#cases": 85,
 "perianal-mri.html?fistula=parks-1": 82,
 "perianal-mri.html": 88,
 "perianal-mri.html?audit=pair": 176,
 "perianal-cases.html#cases": 83,
 "perianal-cases.html#followup": 15,
 "pilonidal-sinus.html?from=pelvis": 19,
 "bladder-urethra.html": 0,
 "virads.html": 25,
 "male-urethra.html": 19,
 "testis-benign.html": 21,
 "presacral-masses.html": 41,
 "peritoneum-spaces.html?sex262=male": 12,
 "sacroiliitis.html?from=pelvis": 26,
 "bone-marrow.html?from=pelvis": 0,
 "bone-lesions.html?from=pelvis": 72,
 "pelvis-stress.html": 2
};
try{
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu']});
 const page=await browser.newPage();page.setDefaultTimeout(10000);
 async function go(url){await page.goto(base+'/'+url,{waitUntil:'domcontentloaded'});await page.waitForLoadState('load')}
 async function audit(url,mode,width){
  await go(url);
  if(mode==='anatomy'||mode==='anatomy-pair')await page.waitForSelector('.stage canvas.anatomyScene',{state:'attached'});
  if(mode==='training')await page.waitForSelector('.trainingSelect',{state:'attached'});
  const rows=await page.evaluate(async ({mode})=>{
   const out=[],seen=new Set(),visible=e=>!!e?.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
   const all=(sel)=>[...document.querySelectorAll(sel)].filter(visible);
   const choose=(el,value)=>{el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}))};
   const values=(sel)=>[...document.querySelector(sel).options].map(o=>o.value);
   const buttons=sel=>all(sel);
   const frame=()=>new Promise(r=>requestAnimationFrame(()=>r()));
   async function inspect(sel='img'){
    await frame();
    const imgs=all(sel).filter(e=>e.tagName==='IMG'&&e.getAttribute('src')&&!e.closest('dialog')&&!e.src.endsWith('.svg'));
    await Promise.all(imgs.map(async img=>{
     img.loading='eager';let decoded=false;for(let retry=0;retry<3;retry++){try{await img.decode();decoded=true;break}catch{await new Promise(r=>setTimeout(r,75))}}if(!decoded){out.push({key:img.getAttribute('src'),issue:'decode'});return}
     const crop=img.closest('.panelCrop,.reviewFrame338,.rectal6-frame,.fistula8-crop,.crop,.knee-reference-image');
     const e=crop||img,r=e.getBoundingClientRect(),css=getComputedStyle(e),key=[img.getAttribute('src'),img.alt,crop?.style.aspectRatio,img.style.left,img.style.top,e.parentElement.className].join('|');
     if(!r.width||!r.height)return;
     let box={left:r.left,top:r.top,right:r.right,bottom:r.bottom};
     let issue=[];
     if(crop){
      const a=css.aspectRatio.match(/([\d.]+)\s*\/\s*([\d.]+)/);
      if(a&&Math.abs(r.width/r.height-Number(a[1])/Number(a[2]))>0.025)issue.push('virtual panel aspect ratio');
     }else{
      const ratio=img.naturalWidth/img.naturalHeight,actual=r.width/r.height;
      if(css.objectFit==='contain'||css.objectFit==='scale-down'){
       const w=Math.min(r.width,r.height*ratio),h=w/ratio;
       box={left:r.left+(r.width-w)/2,top:r.top+(r.height-h)/2,right:r.left+(r.width+w)/2,bottom:r.top+(r.height+h)/2};
      }else if(css.objectFit==='cover'&&Math.abs(actual/ratio-1)>0.025)issue.push('object-fit cover');
      else if(css.objectFit==='fill'&&Math.abs(actual/ratio-1)>0.025)issue.push('distorted frame');
     }
     for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){
      const s=getComputedStyle(p),b=p.getBoundingClientRect();
      // Scrollable dialog/outer page is not a crop; only inspect non-scrollable clips.
      const dx=Math.max(b.left+p.clientLeft-box.left,box.right-(b.left+p.clientLeft+p.clientWidth));
      const dy=Math.max(b.top+p.clientTop-box.top,box.bottom-(b.top+p.clientTop+p.clientHeight));
      if(dx>1.1&&['hidden','clip'].includes(s.overflowX)||dy>1.1&&['hidden','clip'].includes(s.overflowY)){
       issue.push('clipped by '+p.tagName+'.'+p.className+' ('+dx.toFixed(1)+','+dy.toFixed(1)+')');break;
      }
     }
     // Keep one result for each distinct panel and each distinct issue.
     const id=key+'|'+issue.join(';');if(!seen.has(id)){seen.add(id);out.push({key,issue:issue.join('; '),geometry:[r.width,r.height].map(v=>Math.round(v))})}
    }));
   }
   async function strips(sel,img){const bs=buttons(sel);if(!bs.length){await inspect(img);return}for(const b of bs){b.click();await inspect(img)}}
   async function options(sel,fn){for(const v of values(sel)){choose(document.querySelector(sel),v);await fn()}}
   async function details(sel,img){for(const el of all(sel)){el.open=true;await frame();await inspect(img);el.open=false}}
   if(mode==='navigator'){
    document.querySelector('#reset').click();if(!document.querySelector('#clearCompare').disabled)document.querySelector('#clearCompare').click();
    const only=document.querySelector('#picturesOnly');only.checked=false;only.dispatchEvent(new Event('change',{bubbles:true}));
    await inspect('.card .thumb img');
    const size=document.querySelectorAll('#results .card').length;
    for(let i=0;i<size;i++){
     const card=document.querySelectorAll('#results .card')[i],add=[...card.querySelectorAll('button')].find(b=>b.textContent==='+ Сравнить');
     if(!add||!card.querySelector('img'))continue;
     add.click();
     const pager=()=>document.querySelector('.comparison-card .pager');
     while(pager()&&!pager().querySelector('button').disabled)pager().querySelector('button').click();
     if(pager())for(;;){await inspect('.comparison-card .stage img');const next=pager().querySelector('button:last-child');if(next.disabled)break;next.click()}
     document.querySelector('#clearCompare').click();
    }
   }else if(mode==='primary'||mode==='post'||mode==='adt'){
    for(const g of buttons('.primary4-groups button')){g.click();await options('#real338 select',async()=>{
     await strips('.primary4-panels button','.primary4-viewport img');
     if(mode!=='primary')await strips('.primary4-viewport ~ .primary4-cases button','.primary4-viewport img');
    })}
   }else if(mode==='rectal'){
    await options('#caseGroup',async()=>options('#caseSelect',async()=>strips('.rectal6-strip button','.rectal6-stage img')));
   }else if(mode==='rectal-post'){
    await options('#postScenarioSelect',async()=>{
     await strips('.post7-strip button','.post7-viewport img');
     await details('details.rectal-comparison','details.rectal-comparison img');
    });
   }else if(mode==='fistula'){
    await options('#caseGroup',async()=>options('#caseSelect',async()=>strips('.fistula8-strip button','.fistula8-viewport img')));
   }else if(mode==='followup'){
    await options('#perianalFollowupChoice',async()=>{await inspect('#perianalFollowupExample img');await details('#perianalFollowupExample details','#perianalFollowupExample img')});
   }else if(mode==='training'){
    for(const v of values('.trainingSelect').filter(Boolean)){
     choose(document.querySelector('.trainingSelect'),v);await frame();
     await options('#trainingVariant',async()=>{await frame();await inspect('.trainingWorkspace img, .casePanelGallery img, .caseOriginal img');await details('.trainingWorkspace details','.casePanelGallery img')});
    }
   }else if(mode==='pilonidal'){
    await options('#caseSelect270',async()=>strips('.fistula8-strip button','.fistula8-viewport img'));
   }else if(mode==='urinary'){
    await options('#categoryPicker select',async()=>{await strips('#caseView .u9grid button','.u9stage img');await details('#caseView details','.u9compare img')});
   }else if(mode==='testis'||mode==='presacral'){
    const sel=mode==='testis'?'#real305 .p10-select':'#presacralCaseSelect';
    const allFrames=async()=>{const rows=all('.p10-viewer');for(const v of rows){for(const b of v.querySelectorAll('.p10-controls:last-child button')){b.click();await inspect('.p10-stage img')}}await inspect('.p10-stage img, .caseOriginal img');await details('details.caseOriginal','img')};
    await options(sel,allFrames);await options(mode==='testis'?'#stage10Topics .p10-select':'#stage10PresacralTopics .p10-select',allFrames);
    if(mode==='testis')for(const d of all('details').filter(d=>d.querySelector('.p10-compare'))){d.open=true;await inspect('.p10-compare img');d.open=false}
   }else if(mode==='sij'||mode==='bone'||mode==='marrow'){
    for(const b of buttons('[data-tab]')){b.click();await frame();await inspect();for(const c of buttons('[data-feature]')){c.click();await inspect()}await details('details','img')}
   }else if(mode==='spaces'){
    await options('#level',async()=>{const e=document.querySelector('#current svg');if(e){const r=e.getBoundingClientRect();if(r.width<1||r.height<1)out.push({key:'level '+document.querySelector('#level').value,issue:'empty scheme'});else out.push({key:'level '+document.querySelector('#level').value,issue:''})}});
   }else if(mode==='anatomy'||mode==='anatomy-pair'){
    const compare=document.querySelector('#compare'),wantPair=mode==='anatomy-pair';
    if(compare.checked!==wantPair){compare.checked=wantPair;compare.dispatchEvent(new Event('change',{bubbles:true}));await frame()}
    await frame();const data=await fetch(document.body.dataset.module+'-data.json').then(r=>r.json());
    const panels=all('#viewers .panel');
    if(panels.length!==(wantPair?2:1))throw Error('unexpected number of anatomy panels');
    for(const [pi,panel] of panels.entries())for(const s of data.series){
     const select=panel.querySelector('.panelHead select');if(![...select.options].some(o=>o.value===s.id))continue;
     choose(select,s.id);await frame();
     const range=panel.querySelector('.slice'),stage=panel.querySelector('.stage'),canvas=stage.querySelector('canvas.anatomyScene');
     if(!canvas)throw Error('no annotation canvas');
     for(let n=0;n<s.frames.length;n++){
      range.value=n;range.dispatchEvent(new Event('input',{bubbles:true}));await frame();
      const f=s.frames[n],r=stage.getBoundingClientRect(),c=canvas.getBoundingClientRect(),k=Math.min(c.width/700,c.height/760),w=400*k,h=w*f.height/f.width,x=c.left+c.width/2,y=c.top+c.height/2;
      const issue=x-w/2<r.left-1.1||x+w/2>r.right+1.1||y-h/2<r.top-1.1||y+h/2>r.bottom+1.1?'anatomy image clipped':'';
      out.push({key:'window '+pi+' '+s.id+' / '+n,issue,geometry:[Math.round(w),Math.round(h)],...(issue?{stage:[r.x,r.y,r.width,r.height],canvas:[c.x,c.y,c.width,c.height],transform:canvas.style.transform}: {})});
     }
    }
   }else await inspect();
   return out;
  },{mode});
  const bad=rows.filter(r=>r.issue);
  if(rows.length<(minimumPositions[url]||0))bad.push({key:url,issue:'coverage below reviewed minimum: '+rows.length+' / '+minimumPositions[url]});
  coverage[width+' '+url]={positions:rows.length,failed:bad.length};
  failures.push(...bad.map(r=>({width,url,...r})));
  console.log(width,url,rows.length,'bad',bad.length, bad.slice(0,3).map(r=>r.issue+' '+r.key).join('\n'));
 }
 const routes=[
 ['male-pelvis-navigator.html','navigator'],
 ['male-pelvis-mri.html','anatomy'],['male-pelvis-mri.html?audit=pair','anatomy-pair'],['male-pelvis-mri.html?nodes=all&series=312-contraste_&frame=10','anatomy'],
 ['prostate-cancer.html','primary'],['prostate-comparisons.html','static'],['prostate-recurrence.html','post'],['prostate-adt.html','adt'],
 ['rectal-cancer.html?tab252=cases','rectal'],...['neoadjuvant','surveillance','postoperative'].map(s=>['rectal-post-treatment.html?scenario='+s+'#cases','rectal-post']),
 ['perianal-mri.html?fistula=parks-1','training'],['perianal-mri.html','anatomy'],['perianal-mri.html?audit=pair','anatomy-pair'],['perianal-cases.html#cases','fistula'],['perianal-cases.html#followup','followup'],
 ['pilonidal-sinus.html?from=pelvis','pilonidal'],['bladder-urethra.html','static'],['virads.html','urinary'],['male-urethra.html','urinary'],
 ['testis-benign.html','testis'],['presacral-masses.html','presacral'],['peritoneum-spaces.html?sex262=male','spaces'],
 ['sacroiliitis.html?from=pelvis','sij'],['bone-marrow.html?from=pelvis','marrow'],['bone-lesions.html?from=pelvis','bone'],['pelvis-stress.html','static']
 ];
 for(const width of (process.env.AUDIT_WIDTHS||'320,393,852').split(',').map(Number)){
  await page.setViewportSize({width,height:820});
  for(const [url,mode] of routes){if(process.env.AUDIT_MATCH&&!url.includes(process.env.AUDIT_MATCH))continue;
   try{await audit(url,mode,width)}catch(e){failures.push({width,url,issue:String(e)});console.log('ERROR',width,url,String(e).slice(0,350))}
  }
 }
 fs.writeFileSync(process.env.AUDIT_OUT||'/tmp/male-pelvis-all-frames.json',JSON.stringify({coverage,failures},null,2));
 assert.equal(failures.length,0,JSON.stringify(failures.slice(0,8)));
}finally{await browser?.close();server.close()}
