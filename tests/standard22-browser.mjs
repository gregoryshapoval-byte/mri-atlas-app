import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// Use the same offline origin, request interception and Chromium as the main suite.
export function routeCases(){
 const cases=readFileSync(new URL('./standard22-scenarios.tsv',import.meta.url),'utf8').trim().split('\n').map(line=>line.split('\t'));
 assert.equal(cases.length,100);
 const extra=readFileSync(new URL('./standard221-reports.tsv',import.meta.url),'utf8').trim().split('\n').map(line=>line.split('\t'));
 assert.equal(extra.length,43);
 const viewers=readFileSync(new URL('./standard221-viewers.tsv',import.meta.url),'utf8').trim().split('\n').map(line=>line.split('\t'));
 assert.equal(viewers.length,30);
 return [...cases,...extra,...viewers];
}

export async function scenarios22(context,base,cases=routeCases(),checkReturns=true){
 const failures=[];
 const index=await context.newPage();
 index.setDefaultTimeout(5000);
 index.on('pageerror',err=>failures.push('search '+err.message));
 await index.goto(base+'index.html');
 for(const [area,query,link,id] of cases){
  let page;
  try{
   await index.locator('#areaSearch').fill(query);
   const links=index.locator('.searchCard252 a');
   const hrefs=await links.evaluateAll(nodes=>nodes.slice(0,3).map(n=>n.href));
   const rank=hrefs.findIndex(h=>{
    const u=new URL(h),expected=new URL(link,base);
    if(u.searchParams.get('from')==='bones'&&!expected.searchParams.has('from'))u.searchParams.delete('from');
    return u.href===expected.href;
   });
   assert(rank>=0,'wrong result '+hrefs.map(x=>x.slice(base.length)).join(' '));
   page=await context.newPage();
   page.setDefaultTimeout(5000);
   page.on('pageerror',err=>failures.push(query+' '+err.message));
   await page.goto(hrefs[rank]);
   const split=await page.locator('nav, .kTabs, .tumorShortcuts, .pcBar, .shBar, .wBar, .hepNav, #clinicalKeys, #orbitBar, #reports').evaluateAll(groups=>groups.some(group=>{
    const names=Array.from(group.querySelectorAll(':scope > button, :scope > a, :scope > details > summary'),n=>n.textContent.trim());
    return names.includes('Описание')&&(names.includes('Заключение')||names.includes('Вывод'));
   }));
   assert.equal(split,false,'В одной панели есть отдельные кнопки описания и заключения');
   if(id==='normal:7428'){
    await page.locator('#roots button[aria-pressed=true]').waitFor();
    await page.locator('#scan img').waitFor();
    assert.equal(await page.locator('#report .casePair421').count(),0);
    continue;
   }
   if(id==='normal:7450'){
    await page.locator('[data-structure="7450"]').first().waitFor({state:'attached',timeout:20000});
    assert.equal(await page.locator('dialog.f18[open]').count(),0);
    continue;
   }
   if(id==='diffusion327'){
    for(const answer of ['low','not-low']){
     await page.locator('[data-adc-answer="'+answer+'"]').click();
     const reports=page.locator('[data-diffusion-report]');
     assert.equal(await reports.count(),19);
     const first=page.locator('[data-diffusion-report]:visible').first();
     await first.locator('summary').click();
     for(const key of ['description','conclusion'])assert(await first.locator('[data-section="'+key+'"]').isVisible());
    }
    continue;
   }
   let pair,key=id;
   if(link.startsWith('focus21.')){
    await page.locator('#report > summary').click();
    pair=page.locator('#draft .casePair421').first();
   }else if(link.startsWith('hip-soft.')){
    await page.locator('#rep').click();
    pair=page.locator('#report [data-illustration]');
   }else if(link.startsWith('knee-navigator.html#case=')){
    key=link.split('#case=')[1];
    if(/^cruciate-|^subchondral-|^cartilage-|^collateral-/.test(key)){
     await page.locator('#ligGuide .lgReport23').click();
     pair=page.locator('dialog.f18[open] .casePair421');
    }else{
    const reader=page.locator('#kReader[open]');
    await reader.locator('.kTabs').getByRole('button',{name:'Описание и заключение',exact:true}).click();
    pair=reader.locator('.kBody .casePair421:visible');
    }
   }else{
    if(link.startsWith('breast-mri.html?guide419=texture419')){
     await page.locator('#textureExample22').click();
    }else if(link.startsWith('perianal-mri.')){
     const guide=new URL(link,base).searchParams.get('guide419');
     await page.locator('#perianalGuide[open] [data-guide-example="'+guide+'"]').click();
    }else if(link.endsWith('#criteria274')){
     // The measurements shortcut opens the selected case with criteria expanded.
     await page.locator('dialog.f18[open] .fBody details[open]').first().waitFor();
    }else await page.locator('#formLink18').click();
    pair=page.locator('dialog.f18[open] .casePair421');
   }
   await pair.waitFor();
   if(link.startsWith('hip-soft.'))key='hip22-'+id;
   assert.equal(await pair.locator('[data-differential]').getAttribute('data-differential'),key);
   for(const name of ['description','conclusion']){
    const block=pair.locator('[data-section="'+name+'"]');
    assert(await block.isVisible()&&(await block.innerText()).trim().length>10,name);
   }
   await pair.locator('[data-differential] > summary').click();
   assert(await pair.locator('[data-differential][open] a').isVisible(),'source');
  }catch(e){
   const failure=[area,query,page?.url().slice(base.length),e.message.slice(0,1200)].join(' | ');
   failures.push(failure);console.error('SCENARIO',failure);
  }finally{await page?.close()}
 }
 await index.close();
 if(!checkReturns)return failures;
 // Reload from links, including the return URLs created inside the anatomical viewers.
 const browserPage=await context.newPage();
 browserPage.setDefaultTimeout(6000);
 browserPage.on('pageerror',err=>failures.push('return '+err.message));
 try{
  const open=async url=>browserPage.goto(new URL(url,base).href);
  const follow=async locator=>{
   await locator.waitFor({state:'attached'});
   const href=await locator.getAttribute('href');
   assert(href);await open(href);
  };
  await open('optic-pathway.html?topic=perineuritis&frame=3');
  await follow(browserPage.locator('#normalLink'));
  await follow(browserPage.locator('a[href*="optic-pathway.html?topic=perineuritis"]').first());
  assert.equal(new URL(browserPage.url()).searchParams.get('frame'),'3');
  assert.match(await browserPage.locator('#conclusion').innerText(),/двустороннему/);
  for(const i of [1,4]){
   await open('ankle-impingement.html?case274=common#shot-'+i);
   await follow(browserPage.locator('#shot-'+i+' a[href*="knee-mri.html"]').first());
   await follow(browserPage.locator('#knee-atlas-back'));
   await browserPage.locator('#shot-'+i+':visible').waitFor();
   await browserPage.locator('#report274').click();
   const dlg=browserPage.locator('dialog.f18[open]');
   const text=await dlg.innerText();
   if(i===1)assert.match(text,/не формируется/);
   else assert.match(text,/обеих ветвей/);
  }
  for(const id of ['pirr-3','pirr-6']){
   await open('prostate-recurrence.html?case338='+id+'&frame=4&pair=1#real338');
   await follow(browserPage.locator('#real338 a[href*="returnPostProstate="]').first());
   await follow(browserPage.locator('.viewerTop a[href*="prostate-recurrence.html"]').first());
   const q=new URL(browserPage.url()).searchParams;
   assert.equal(q.get('case338'),id);assert.equal(q.get('pair'),'1');
   assert.equal(await browserPage.locator('#real338 .post5-pair img').count(),2);
  }
 }catch(e){failures.push('return '+browserPage.url()+' '+e.message.slice(0,600))}

 try{
  for(const area of ['female-pelvis','breast','knee','foot']){
   await browserPage.goto(base+'region.html?area='+area);
   for(const width of [320,360,390,430]){
    await browserPage.setViewportSize({width,height:760});
    await browserPage.evaluate(pilotContract);
   }
  }
  for(const url of ['endometriosis.html?tab=location','orads-mri.html?cat252=4#ov-guide']){
   await browserPage.goto(base+url);
   await browserPage.locator(url.startsWith('endo')?'.endoMapCard [data-endo-example]':'#ovGuideContent[data-criterion]').first().waitFor({state:'attached'});
   await browserPage.evaluate(pilotContract);
  }
 }catch(e){failures.push('pilot '+browserPage.url()+' '+e.message.slice(0,600))}
 finally{await browserPage.close()}
 return failures;
}

// Executed in the page, against actual controls, in the return-navigation shard.
async function pilotContract(){
 const q=selector=>document.querySelector(selector);
 const all=selector=>[...document.querySelectorAll(selector)];
 const check=(value,message)=>{if(!value)throw Error(location.href+' '+message)};
 const params=new URLSearchParams(location.search);
 if(location.pathname.endsWith('/region.html')){
  const targets={'female-pelvis':'female-pelvis-mri.html',breast:'breast-bpe.html',knee:'knee-mri.html',foot:'foot-mri.html'};
  const area=params.get('area');
  check(q('.guidePair419 a')?.pathname.endsWith('/'+targets[area]),'wrong anatomy target');
  const buttons=all('.guidePair419 > *, .areaGuide419 a');
  check(buttons.length===(area==='breast'?7:6),'missing or duplicate shortcut');
  check(buttons.every(b=>b.offsetWidth&&b.getBoundingClientRect().bottom<=innerHeight),'first screen');
  check(document.documentElement.scrollWidth<=document.documentElement.clientWidth+1,'horizontal scroll');
  return;
 }
 if(location.pathname.endsWith('/endometriosis.html')){
  const rows=all('.endoMap button').slice(0,9);
  check(rows.length===9,'ESUR map');
  for(const [i,zone] of ['ar','ac','al','mr','mc','ml','pr','pc','pl'].entries()){
   rows[i].click();
   const dest=new URL(q('[data-esur-entry]').href);
   check(dest.searchParams.get('zone')===zone&&dest.searchParams.get('layers')==='esur','map '+zone);
   const examples=all('.endoMapCard [data-endo-example]');
   check(examples.length>0&&!examples[0].textContent.startsWith('Другая сторона'),'order '+zone);
   if(zone==='al')check(examples.some(e=>e.dataset.endoExample==='esur-round'&&e.textContent.startsWith('Другая сторона')),'contralateral example');
  }
  return;
 }
 const pick=(el,value)=>{el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}))};
 const cat=q('#ovCategory'),criterion=q('#ovCriterion');
 let total=0;
 for(const {value:score} of [...cat.options]){
  pick(cat,score);
  for(const {value:id} of [...criterion.options]){
   pick(criterion,id);total++;
   check(q('#categoryChoices [aria-pressed=true]')?.dataset.category===score,'scheme '+id);
   check(q('#ovGuideContent').dataset.criterion===id,'criteria '+id);
   const link=q('[data-ov-example]'),note=q('[data-ov-missing]');
   check(!q('.ovImage')?.getClientRects().length,'unrelated image '+id);
   check(link?!note:note?.dataset.ovMissing===id,'missing state '+id);
   if(link){
    link.click();
    check(new URL(location.href).searchParams.get('ovcase')===link.dataset.ovExample,'case '+id);
    const back=all('#real button').find(b=>b.textContent==='Связанный критерий');
    check(back,'return '+id);back.click();
    check(cat.value===score&&criterion.value===id,'criterion lost '+id);
   }
  }
 }
 check(total===22,'O-RADS MRI coverage');
}
