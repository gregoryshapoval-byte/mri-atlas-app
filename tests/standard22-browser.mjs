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
   const action=browserPage.locator('#clinicalKeys #formLink18');
   await action.waitFor();
   assert.equal(await browserPage.locator('#report274:visible').count(),0);
   assert.equal(await action.textContent(),'Описание и заключение');
   await action.click();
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

 try{await consoleEntryChecks(browserPage,base)}
 catch(e){failures.push('case entry '+browserPage.url()+' '+e.message.slice(0,600))}
 try{
  const areas={
   brain:'brain.html',orbits:'orbits-anatomy.html','temporal-bone':'temporal-bone-fiesta.html',
   spine:'spine-mri.html','face-neck':'face-neck-mri.html',shoulder:'shoulder-mri.html',
   elbow:'elbow-mri.html',wrist:'wrist-mri.html',knee:'knee-mri.html',hip:'hip-mri.html',
   'male-pelvis':'male-pelvis-mri.html','female-pelvis':'female-pelvis-mri.html',
   abdomen:'abdomen-mri.html',breast:'breast-bpe.html',foot:'foot-mri.html',bones:'bone-marrow.html',
   'upper-limb':'upper-limb-mri.html','lower-limb':'lower-limb-mri.html'
  };
  // The return checks above leave several regional searches active in this tab.
  await browserPage.goto(base+'index.html');
  await browserPage.evaluate(ids=>{
   for(const id of ids){
    sessionStorage.removeItem('mriatlas-'+id+'-menu-v1');
    sessionStorage.removeItem('areaQuick:'+id);
    localStorage.removeItem('atlas.'+id+'.findings.v1');
   }
   sessionStorage.removeItem('boneWork');
  },Object.keys(areas));
  await browserPage.locator('#areaSearch').fill('');
  await browserPage.locator('.areaGrid .areaCard').last().waitFor();
  assert.equal(await browserPage.locator('.areaGrid .areaCard').count(),Object.keys(areas).length);
  for(const width of [320,360,390,430]){
   await browserPage.setViewportSize({width,height:704});
   await browserPage.evaluate(()=>{
    window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
    const bottom=[...document.querySelectorAll('.areaCard')].at(-1).getBoundingClientRect().bottom;
    const dock=document.querySelector('.homeDock359').getBoundingClientRect().top;
    if(bottom>dock+1||document.documentElement.scrollWidth>innerWidth+1)throw Error('Home grid clipped');
   });
  }
  for(const [area,target] of Object.entries(areas)){
   await browserPage.goto(base+'region.html?area='+area);
   await browserPage.locator('.qGrid,.boneTasks').first().waitFor();
   for(const width of [320,360,390,430,820]){
    await browserPage.setViewportSize({width,height:width===820?390:760});
    await browserPage.evaluate(screenContract,target);
   }
   await browserPage.setViewportSize({width:320,height:704});
   await browserPage.locator('#openGuide419').click();
   await browserPage.evaluate(guideContract,area);
   await browserPage.locator('#guide419 header button[aria-label="Закрыть"]').first().click();
   await browserPage.locator('.findingPicker21>summary').click();
   await browserPage.evaluate(key=>{
    const panel=document.querySelector('.findingPicker21[open] .advancedRoutes');
    if(panel.scrollWidth>panel.clientWidth+1)throw Error(key+' picker overflow');
    for(const entry of panel.querySelectorAll('summary')){
     if(entry.offsetHeight>90||entry.scrollWidth>entry.clientWidth+1)throw Error(key+' picker label clipped');
    }
    if(key==='foot'){
     const detail=panel.querySelector('[data-ankle-navigator]');
     detail.open=true;
     if(!detail.querySelector('input').checkVisibility()||!detail.querySelector('a[href]'))throw Error('Missing ankle findings');
     detail.open=false;
    }
   },area);
   await browserPage.locator('[data-case-index]').click();
   await browserPage.evaluate(caseIndexContract,area);
   await browserPage.locator('#guide419 header button[aria-label="Закрыть"]').first().click();
  }
  await browserPage.goto(base+'region.html?area=knee');
  await browserPage.locator('#moduleSearch').fill('NME');
  await browserPage.locator('.lookupActions a').click();
  await browserPage.locator('.searchCard252>a').first().waitFor();
  assert.equal(await browserPage.locator('#areaSearch').inputValue(),'NME');
  assert(!browserPage.url().includes('NME'));
  await browserPage.goBack();
  await browserPage.locator('.lookupActions a').waitFor();
  assert.equal(await browserPage.locator('#moduleSearch').inputValue(),'NME');
  await browserPage.locator('.lookupActions button').click();
  await browserPage.locator('.qGrid').waitFor();
  await comparisonContract(browserPage,base);
  await browserPage.setViewportSize({width:430,height:760});
  for(const url of ['endometriosis.html?tab=location','orads-mri.html?cat252=4#ov-guide']){
   await browserPage.goto(base+url);
   await browserPage.locator(url.startsWith('endo')?'.endoMapCard [data-endo-example]':'#ovGuideContent[data-criterion]').first().waitFor({state:'attached'});
   await browserPage.evaluate(screenContract);
  }
 }catch(e){failures.push('screen '+browserPage.url()+' '+e.message.slice(0,600))}
 finally{await browserPage.close()}
 return failures;
}

// Executed in the page, against actual controls, in the return-navigation shard.
async function caseIndexContract(area){
 const {media}=await import(new URL('console-media.js',location.href).href);
 const belongs=id=>id.startsWith(area+'/')||(area.endsWith('-pelvis')&&id.startsWith('pelvis/'));
 const expected=Object.keys(media).filter(belongs).sort();
 const list=document.querySelector('#guide419[open] section');
 const actual=[...list.querySelectorAll('.regionalWork')].map(e=>e.dataset.workId).sort();
 if(!expected.length||JSON.stringify(actual)!==JSON.stringify(expected))throw Error(area+' missing or duplicate cases '+actual);
 if(document.documentElement.scrollWidth>innerWidth+1||list.scrollWidth>list.clientWidth+1)throw Error(area+' case index overflow');
}

async function screenContract(target){
 const q=selector=>document.querySelector(selector);
 const all=selector=>[...document.querySelectorAll(selector)];
 const check=(value,message)=>{if(!value)throw Error(location.href+' '+message)};
 const params=new URLSearchParams(location.search);
 if(location.pathname.endsWith('/region.html')){
  const area=params.get('area');
  const scripts=performance.getEntriesByType('resource').map(e=>new URL(e.name).pathname.split('/').pop());
  const profile=area.endsWith('-pelvis')?'pelvis':area==='orbits'?'orbit':area;
  for(const name of scripts){
   check(!['search252-catalog.js','search252-routes.js','search252-data.js','groups23.js'].includes(name),'eager '+name);
   if(name.endsWith('-quick.js'))check(name===profile+'-quick.js','foreign profile '+name);
   if(name.endsWith('-pelvis-navigation.js'))check(name===area+'-navigation.js','wrong pelvis');
  }
  const ct=['brain','orbits','face-neck','shoulder','elbow','knee','abdomen'].includes(area);
  check(q('.guidePair419 a')?.pathname.endsWith('/'+target),'wrong anatomy target');
  check(!!q('.guidePair419 a.methodCT')===ct,'CT availability');
  const buttons=all('.guidePair419 > *, .areaGuide419 a');
  check(buttons.length===5+Number(area==='breast')+Number(ct),'missing or duplicate shortcut');
  check(buttons.every(b=>b.offsetWidth&&b.getBoundingClientRect().bottom<=innerHeight),'first screen');
  const rows=['#moduleSearch','.guidePair419','.areaGuide419','.findingActions','.qGrid,.boneTasks'];
  const rects=rows.map(s=>q(s).getBoundingClientRect());
  const wide=innerWidth>=650&&innerHeight<=480;
  check(rects.every((r,i)=>{
   if(!r.height)return false;
   if(wide&&i===1)return r.left>=rects[0].right-1;
   return !i||r.top>=rects[i-1].bottom-1;
  }),'order or overlap');
  const first=q('.qGrid>*,.boneTasks>*');
  check(first&&first.getBoundingClientRect().bottom<=innerHeight+1,'first finding offscreen');
  if(area==='bones')check(all('.boneTasks [data-task]').length===6,'bone tasks');
  else{
   check(all('.qGrid>*').length>=4,'findings');
   check(q('#cards>.personalBar')?.getBoundingClientRect().top>=rects.at(-1).bottom-1,'utilities before grid');
   check(q('.personalMenu .areaShortcuts button')&&q('.personalMenu .areaShortcuts button:last-child').textContent==='Настроить','personal settings');
   check(all('.findingActions > button[aria-controls]').length===1,'fold control');
  }
  check(all('.findingActions .findingPicker21').length===1,'single picker');
  check(all('.findingPicker21 [data-case-index]').length===1,'case index');
  check(!q('[data-case-index]').checkVisibility(),'case index outside picker');
  check(all('.personalMenu').length===1,'personal menu');
  if(area==='female-pelvis'){
   check(all('a[href^="female-pelvis-navigator.html"]').filter(n=>!n.hasAttribute('data-repeat21')&&!n.href.includes('school=')).length===1,'duplicate female navigator');
  }
  if(area.endsWith('-limb'))check(all('.jointLinks a').length===3,'direct joints');
  if(area==='abdomen'||area.endsWith('-pelvis'))check(q('.layerLinks [href*="layers=spaces"]'),'spaces');
  if(area==='female-pelvis')check(q('.layerLinks [href*="layers=esur"]'),'compartments');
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

// Exercise actual guide entries. A topic can belong to several tasks, but a
// new entry without a task must be caught before a release.
function guideContract(area){
 const guide=document.getElementById('guide419');
 const [scope,task,organ]=guide.querySelectorAll('.guideFilters select');
 const urls=()=>Array.from(guide.querySelectorAll('section a[href]'),a=>a.getAttribute('href'));
 const check=(ok,message)=>{if(!ok)throw Error(area+' · '+message)};
 const pick=(select,key)=>{
  select.value=key;select.dispatchEvent(new Event('change',{bubbles:true}));
  check(select.value===key&&urls().length,'empty filter '+key);
 };
 const all=urls(),covered=new Set();
 for(const opt of Array.from(task.options).slice(1)){
  pick(task,opt.value);for(const u of urls())covered.add(u);
 }
 check(all.length&&all.every(u=>covered.has(u)), 'missing task');
 guide.querySelector('.guideStatus button').click();
 check(JSON.stringify(all)===JSON.stringify(urls()),'filters lost an entry');
 if(area==='abdomen'){
  const organs=new Set();
  for(const opt of Array.from(organ.options).slice(1)){
   pick(organ,opt.value);for(const u of urls())organs.add(u);
  }
  check(all.every(u=>organs.has(u)),'missing organ');
  pick(organ,'Почки');pick(task,'Измерения');
  check(urls().some(u=>u.includes('roi456')),'renal enhancement');
  guide.querySelector('.guideStatus button').click();
 }
 check(scope.offsetWidth&&guide.scrollWidth<=guide.clientWidth+2,'guide width');
}
async function comparisonContract(page,base){
 await page.setViewportSize({width:360,height:704});
 await page.goto(base+'region.html?area=breast');
 await page.locator('.qGrid button').filter({hasText:'Узел'}).first().click();
 const sheet=page.locator('.qSheet[open]');
 await sheet.locator('.qCompareButton').first().click();
 const choices=sheet.locator('.caseSwitch button');
 const files=new Set();
 for(const button of await choices.all()){
  await button.click();
  const img=sheet.locator('.caseImage img');
  await img.evaluate(el=>el.decode());
  assert.equal(await button.getAttribute('aria-pressed'),'true');
  assert.equal(await sheet.locator('.caseLinks a:visible').count(),1);
  assert((await sheet.locator('.caseCue').textContent()).trim().length>0);
  assert((await img.boundingBox()).width>=200);
  files.add(await img.getAttribute('src'));
 }
 assert(files.size>1);
 await choices.nth(1).click();
 const selected=await sheet.locator('.caseSwitch [aria-pressed=true]').textContent();
 await sheet.locator('.caseLinks a:visible').click();
 await page.waitForURL(/breast-real\.html/);
 await page.goBack();
 await sheet.locator('.caseSwitch [aria-pressed=true]').waitFor();
 assert.equal(await sheet.locator('.caseSwitch [aria-pressed=true]').textContent(),selected);
 await sheet.locator('.qBack').click();
 await sheet.locator('[data-mode=photos]').click();
 await sheet.locator('[data-frame] [data-mag="2"]').click();
 const src=await sheet.locator('.viewport419 img').getAttribute('src');
 await sheet.locator('.caseLink').click();
 await page.waitForURL(/breast-real\.html/);
 await page.goBack();
 await sheet.locator('[data-frame][data-zoom="2"]').waitFor();
 assert.equal(await sheet.locator('.viewport419 img').getAttribute('src'),src);
 await sheet.locator('[data-mode=report]').click();
 assert.equal(await sheet.locator('[data-linked-file]').getAttribute('data-linked-file'),src);
 await sheet.locator('button[aria-label="Закрыть"]').first().click();
}

// The drawer and the case reader are both used while dictating. Selecting a
// reference must remain possible, but it must not replace the first finding.
async function consoleEntryChecks(page,base){
 await page.setViewportSize({width:360,height:740});
 await page.goto(base+'region.html?area=breast');
 await page.locator('.qGrid').waitFor();
 await page.evaluate(async()=>{
  const {media}=await import(new URL('console-media.js',location.href).href);
  const {firstFinding,linkedReport,mountWork,initialPanel}=await import(new URL('console-work.js',location.href).href);
  const check=(v,key)=>{if(!v)throw Error('Case preview '+key)};
  for(const [key,data] of Object.entries(media)){
   const index=firstFinding(data.frames),item=data.frames[index];
   check(item&&linkedReport(item),key);
   if(data.frames.some(f=>!['Норма','Фон'].includes(f.tab)))check(!['Норма','Фон'].includes(item.tab),key);
   const [area,...group]=key.split('/'),host=document.createElement('div');
   const select=mountWork(host,area,{key:group.join('/')},'report');
   check(!!select,key);
   const report=host.querySelector('[data-linked-file]');
   check(report?.dataset.linkedFile===item.file&&Number(report.dataset.linkedPanel)===initialPanel(item),key);
  }
 });
 for(const [label,file] of [['Узел','fibroadenoma-dce.webp'],['Усиление без узла','segmental-dcis-post.webp']]){
  const tile=page.locator('.qGrid button').filter({hasText:label}).first();
  await tile.click();
  const sheet=page.locator('dialog.qSheet[open]'),photo=sheet.locator('[data-mode=photos]'),text=sheet.locator('[data-mode=report]');
  await photo.click();
  const image=sheet.locator('.viewport419 img');
  await image.waitFor();
  const src=await image.getAttribute('src');
  assert(src.endsWith(file),label+' starts at '+src);
  await text.click();
  assert.equal(await sheet.locator('[data-linked-file]').getAttribute('data-linked-file'),src);
  await photo.click();
  await sheet.locator('.work419 .row419').first().getByRole('button',{name:'Фон',exact:true}).click();
  assert.match(await image.getAttribute('src'),/breast-bpe\//);
  await text.click();
  assert.equal(await sheet.locator('[data-linked-file]').getAttribute('data-linked-file'),await image.getAttribute('src'));
  await sheet.locator('button[aria-label="Закрыть"]').first().click();
 }
 for(const [area,terms,fragments] of [
  ['knee','ПКС + Нарушение непрерывности',['cruciate-acl-partial','cruciate-acl-complete']],
  ['foot','Ахиллово сухожилие + Дефект волокон',['achilles-partial','case274=g10']]
 ]){
  await page.goto(base+'index.html');
  await page.locator('#areaSearch').fill(terms);
  const globalChoices=page.locator('.tearChoices .searchCard252>a');
  await globalChoices.first().waitFor();
  const destinations=await globalChoices.evaluateAll(links=>links.map(a=>a.getAttribute('href')));
  assert.equal(destinations.length,2);
  assert(fragments.every(id=>destinations.some(h=>h.includes(id))),terms);
  await page.goto(base+'region.html?area='+area);
  await page.locator('#moduleSearch').fill(terms);
  const links=page.locator('.areaMatches a[data-tear-choice]');
  await links.first().waitFor();
  const hrefs=await links.evaluateAll(els=>els.map(e=>e.getAttribute('href')));
  assert.equal(hrefs.length,2);
  assert(fragments.every(id=>hrefs.some(h=>h.includes(id))),terms);
  assert.equal(await links.locator('.findingCue421').count(),2);
 }
 await page.goto(base+'rectal-post-treatment.html');
 await page.locator('#cases .pcBar').first().waitFor();
 assert.equal(await page.locator('#caseKeys:visible').count(),0);
 await page.locator('#cases .pcBar').getByText('Описание и заключение',{exact:true}).first().click();
 await page.locator('#cases .pcBody .casePair421').first().waitFor();
 await page.goto(base+'adenomyosis.html');
 await page.locator('#formLink18').waitFor();
 await page.waitForFunction(()=>!document.querySelector('#clinicalKeys [data-page-sample]'));
 assert.equal(await page.locator('[data-quick-report]:visible').count(),0);
 await page.setViewportSize({width:320,height:640});
 for(const url of ['cruciate-ligaments.html?guide=acl-complete&frame=0#ligGuide','presacral-masses.html','soft-tissue-tumors.html']){
  await page.goto(base+url);
  if(url.startsWith('cruciate'))await page.locator('#ligGuide select').waitFor();
  const excess=await page.evaluate(async()=>{
   for(const node of document.querySelectorAll('details.caseOriginal,details.essence260-detail'))node.open=true;
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   return document.documentElement.scrollWidth-document.documentElement.clientWidth;
  });
  assert(excess<=2,url+' horizontal scroll '+excess);
 }
}
