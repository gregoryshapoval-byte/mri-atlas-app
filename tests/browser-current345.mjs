import {routeCases,scenarios22} from './standard22-browser.mjs';
import {technicalBrowser} from './technical-browser.mjs';
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT);const repo=path.dirname(path.dirname(fileURLToPath(import.meta.url))),root=path.join(repo,'build/runtime-assets');
const origin='https://appassets.androidplatform.net',mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
// The prepared tree is immutable during this run. Reuse shared scripts and styles
// across contexts, keeping large image buffers out of the cache.
const shared=new Map();
let cachedBytes=0;
function serveOffline(context,errors){
 return context.route('**/*',async route=>{
  const u=new URL(route.request().url());
  if(u.origin!==origin)return route.abort();
  const file=path.resolve(root,'.'+decodeURIComponent(u.pathname).replace(/^\/assets/,''));
  let body=shared.get(file);
  const ext=path.extname(file);
  if(!body){
   if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){
    errors.push('Missing '+u.pathname);
    return route.fulfill({status:404,body:''});
   }
   body=fs.readFileSync(file);
   if(['.js','.css','.html','.json'].includes(ext)&&cachedBytes+body.length<=48*1024*1024){
    shared.set(file,body);
    cachedBytes+=body.length;
   }
  }
  return route.fulfill({status:200,contentType:mime[ext]||'application/octet-stream',body});
 });
}
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH}),results=[];
try{
 const viewports=[{width:360,height:800},{width:393,height:852},{width:852,height:393},{width:1280,height:800}];
 async function checkViewport(viewport){
  const started=Date.now();
  const context=await browser.newContext({viewport}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await serveOffline(context,errors);
  await page.goto(origin+'/assets/endometrial-cancer.html?ucase281=ec-4');
  const expand = async selector => {
   const collapsed=page.locator(selector+'[aria-expanded=false]:visible');
   if(await collapsed.count())await collapsed.click();
  };
  const choices=async()=>{
   await page.locator('.intro14:visible').waitFor();
   await expand('.intro14');
  };
  const review=()=>expand('.review13');
  const selectElbow=async (control,value)=>{
   await choices();
   await control.selectOption(value);
   // work-position.js folds the chooser on the next animation frame.
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>resolve())));
  };
  const endometrialCase = page.locator('#u281-ec-4');
  await endometrialCase.waitFor();
  assert.equal(await page.locator('#ec-case-select').inputValue(),'ec-4');
  const endometrialCaseCount = await page.locator('#ec-case-select option').count();
  assert(endometrialCaseCount >= 16);
  const endometrialViewer=endometrialCase.locator('.ec8-viewer');
  await endometrialViewer.locator('.ec8-stage img').evaluate(img=>img.decode());
  assert(await endometrialViewer.locator('.ec8-choices button').count()>0);
  await endometrialViewer.getByRole('button',{name:'Весь кадр',exact:true}).click();
  assert.equal(await endometrialViewer.getAttribute('data-full'),'true');
  await endometrialViewer.locator('.ec8-stage img').evaluate(img=>img.decode());
  await endometrialViewer.getByRole('button',{name:'Прицельно',exact:true}).click();
  assert.equal(await endometrialViewer.getAttribute('data-full'),'false');
  await endometrialViewer.getByRole('button',{name:'Оригинал',exact:true}).click();
  await page.locator('#ec-zoom[open]').waitFor();
  await page.locator('#ec-zoom-image').evaluate(img=>img.decode());
  await page.locator('#ec-close').click();
  await endometrialCase.locator('.review13').click();
  await endometrialCase.locator('.ec-worked summary').click();
  assert.match(await endometrialCase.locator('.ec-worked textarea').inputValue(),/9 мм.*13 мм/s);
  assert(await endometrialCase.locator('.ec-scheme svg').isVisible());
  await choices();
  await page.locator('#ec-case-query').fill('zzzz');
  await page.locator('#ec-case-select:disabled').waitFor();
  await page.locator('#ec-case-reset').click();
  assert.equal(await page.locator('#ec-case-select option').count(),endometrialCaseCount);

  await page.goto(origin+'/assets/endometrial-cancer.html#ec-stage-IIB');
  await page.locator('#ec-stages:visible').waitFor();
  assert.equal(await page.locator('#ec-stage-select option').count(),17);
  assert.equal(await page.locator('#ec-stage-select').inputValue(),'IIB');
  assert.match(await page.locator('#ec-stage .ec-scheme').innerText(),/Микроскопическая схема/);
  await page.locator('#ec-stage-select').selectOption('IIIB1');
  await page.locator('#ec-stage a[href="#ec-report-parametrium"]').click();
  await page.locator('#ec-reports:visible').waitFor();
  assert.equal(await page.locator('#ec-report-select').inputValue(),'parametrium');
  assert.equal(await page.locator('#ec-report-select option').count(),14);

  const checkEndometrialComparisonImage = async (name) => {
   const figure = page.locator('#ec-comparison img[src="endometrial-lessons/esr-'+name+'.png"]');
   await figure.waitFor({state:'visible'});
   await figure.evaluate(async image => {
    image.loading = 'eager';
    if (!image.complete) await new Promise((resolve,reject) => {
     image.addEventListener('load',resolve,{once:true});
     image.addEventListener('error',()=>reject(new Error('Cannot load '+image.src)),{once:true});
    });
    try { await image.decode(); } catch { throw new Error('Cannot decode '+image.src); }
   });
  };
  await page.goto(origin+'/assets/endometrial-cancer.html#ec-compare-pitfalls');
  await page.locator('#ec-comparisons:visible').waitFor();
  assert.equal(await page.locator('#ec-comparison-select').inputValue(),'pitfalls');
  await checkEndometrialComparisonImage('pitfalls');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'endometrial module overflow '+viewport.width);
  await page.locator('#ec-comparison-select').selectOption('hyperplasia');
  await checkEndometrialComparisonImage('hyperplasia');
  for(const [query,href,anchor]of [['SMART','perianal-cases.html#smart2024','smart2024'],['RIFIL','perianal-cases.html#smart-rifil','smart-rifil'],['HOPE','perianal-cases.html#smart-hope','smart-hope']]){
   await page.goto(origin+'/assets/index.html');await page.locator('#areaSearch').fill(query);const first=page.locator('.searchCard252 a').first();assert.equal(await first.getAttribute('href'),href);await first.click();await page.waitForSelector('#smart2024[open]');assert(await page.locator('#report').isVisible());assert(await page.locator('#'+anchor).isVisible());assert.equal(await page.locator('[data-section="report"]').getAttribute('aria-pressed'),'true');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'overflow '+viewport.width+' '+query);
  }
  await page.goto(origin+'/assets/index.html');
  await page.locator('#areaSearch').fill('подковообразный свищ');
  await page.locator('.searchCard252 a').first().click();
  await page.waitForURL('**/perianal-cases.html?case252=maps-26#cases');
  assert.equal(await page.locator('#caseSelect').inputValue(),'maps-26');
  // The case picker can be inline or behind the compact menu.
  const caseSearch=page.locator('#caseSearch');
  await page.locator('#caseSearch:visible, .intro14:visible').first().waitFor();
  if(!await caseSearch.isVisible())await choices();
  assert.ok(await caseSearch.isVisible(),'Perianal case search must be accessible');
  await caseSearch.fill('подковообразный свищ');
  assert.equal(await page.locator('#caseSelect').inputValue(),'maps-26');
  assert.match(await page.locator('#realCase .perianalScanHint').innerText(),/соединение обеих сторон кпереди/);
  await review();
  await page.getByRole('link',{name:'Условный пример описания и заключения →'}).click();
  await page.waitForURL('**/perianal-cases.html?example=anteriorHorseshoe#report');
  assert.match(await page.locator('#reportImpression').innerText(),/подковообразным распространением/);
  await page.goto(origin+'/assets/perianal-cases.html#fistula-pair-levator');
  const diagnosticPairs = page.locator('.diagnosticPair');
  assert.equal(await diagnosticPairs.count(),3);
  for (const pair of await diagnosticPairs.all()) {
   assert(await pair.isVisible());
   assert.equal(await pair.locator('article').count(),2);
   await pair.locator('.panelCrop img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
  }
  await page.getByRole('link',{name:'Схемы RIFIL в SMART'}).click();
  await page.locator('#smart-rifil').waitFor();
  await page.getByRole('link',{name:/Сравнить на МРТ с распространением/}).click();
  await page.locator('#fistula-pair-levator').waitFor();
  await page.goto(origin+'/assets/index.html');
  await page.locator('#areaSearch').fill('супралеваторный свищ');
  await page.locator('.searchCard252 a').first().click();
  await page.locator('#fistulaLesson[data-variant="pham-1"]').waitFor();
  assert.match(await page.locator('#fistulaExamples h3').textContent(),/Супрасфинктерный свищ/);
  await page.goto(origin+'/assets/region.html?area=female-pelvis');
  const vaginalMenuLink=page.locator('a[href*="perianal-cases.html"][href$="#vaginal"]');
  await vaginalMenuLink.waitFor({state:'attached'});
  if (await vaginalMenuLink.evaluate(a=>a.closest('details')?.open===false)) await page.locator('#cards details').filter({has:vaginalMenuLink}).locator('summary').click();
  await vaginalMenuLink.click();
  const vaginal = page.locator('#vaginal:visible');
  await vaginal.waitFor();
  assert.equal(await vaginal.locator('.vaginalLandmark image').getAttribute('href'),
   'female-pelvis-mri-images/630-contraste_-0034.jpg');
  const normalHref = await vaginal.locator('#vaginalLandmark').getAttribute('href');
  assert.match(normalHref,/frame=34&structure=162110/);
  const femaleChoice = vaginal.getByLabel('Вариант свища');
  for(const [id,count,title] of [['anovaginal',2,'Ановагинальный'],['rectovaginal',3,'Ректовагинальный']]) {
   await femaleChoice.selectOption(id);
   assert.match(await vaginal.locator('#vaginalFistulaExample h3').textContent(),new RegExp(title));
   const photos = vaginal.locator('#vaginalFistulaExample .casePanelGallery img');
   assert.equal(await photos.count(),count);
   await photos.evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
   assert(await vaginal.locator('.vaginalFistulaDiagram').isVisible());
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  }
  await vaginal.locator('#vaginalFistulaExample').getByRole('link',{name:'Пример описания и заключения →'}).click();
  assert.equal(await page.locator('#reportExample:visible').inputValue(),'rectovaginal');

  await page.goto(origin+'/assets/perianal-cases.html?followup=seton#followup');
  const followup = page.locator('#followup:visible');
  const followupChoice = followup.getByLabel('Что сравнить');
  assert.equal(await followupChoice.inputValue(),'seton');
  for(const [id,count,pattern] of [
   ['drainage',3,/через сутки/i],['seton',2,/Срок от установки сетона.*не указан/],
   ['closure',3,/Срок контрольной МРТ после операции.*не указан/],['fibrosis',2,/6 месяцев.*10 месяцев/s],
  ]) {
   await followupChoice.selectOption(id);
   const stages = followup.locator('.fistulaComparisonStages');
   assert.equal(await stages.locator(':scope > section').count(),2);
   assert.match(await followup.innerText(),pattern);
   const photos = stages.locator('.casePanelGallery img');
   assert.equal(await photos.count(),count);
   await photos.evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  }
  await page.goto(origin+'/assets/perianal-cases.html?followup=fibrosis#followup');
  await page.locator('#followup:visible').waitFor();
  assert.equal(await followupChoice.inputValue(),'fibrosis');
  const pairedCaptions = await followup.locator('.fistulaComparisonStages figcaption').allTextContents();
  assert.equal(pairedCaptions.length,2);
  assert(pairedCaptions.every(caption=>caption.includes('Косоаксиальная Т1 с подавлением жира после контраста')));
  await followup.getByText('Т2 в той же плоскости и исходный рисунок',{exact:true}).click();
  const relatedCaptions = await followup.locator('details[open] figcaption').allTextContents();
  assert.equal(relatedCaptions.length,3);
  assert.match(relatedCaptions[0],/Т2, 6 месяцев/);
  assert.match(relatedCaptions[1],/Т2, 10 месяцев/);
  await page.goto(origin+'/assets/index.html');
  for(const q of ['PI-RR','pirr','пи рр']){
   await page.locator('#areaSearch').fill(q);
   assert.equal(await page.locator('.searchCard252 a').first().getAttribute('href'),
     'prostate-recurrence.html?guide419=assessment#assessment');
  }
  await page.locator('.searchCard252 a').first().click();
  await page.locator('#assessment h2').waitFor({state:'visible'});
  assert.match(await page.locator('#assessment h2').innerText(),/категорию одного очага/i);
  for (const pelvis of ['male','female']) {
   await page.goto(origin+'/assets/region.html?area='+pelvis+'-pelvis');
   const direct = page.locator('a.brainRow[href="perianal-mri.html?fistula=parks-1&pelvisOrigin='+pelvis+'"]');
   await direct.waitFor({state:'attached'});
   if (await direct.evaluate(a=>a.closest('details')?.open===false)) await page.locator('#cards details').filter({has:direct}).locator('summary').click();
   assert(await direct.isVisible(), 'Fistula lesson must be reachable from the pelvis menu');
   await direct.click();
   await page.locator('a.viewerBack[href="region.html?area='+pelvis+'-pelvis"]').waitFor();
   const selector = page.locator('.trainingSelect');
   await page.locator('.trainingOverlay[data-case="parks-1"]').waitFor();
   const range = page.locator('#viewers .slice').first();
   const annotatedFrame = Number(await range.inputValue());
   const setFrame = frame => range.evaluate((input, value) => {
    input.value = String(value);
    input.dispatchEvent(new Event('input', {bubbles:true}));
   }, frame);
   const note = page.locator('.trainingFrameNote');
   const annotatedNote = await note.textContent();
   const layout = () => page.evaluate(() => {
    const bounds = selector => {
     const {top, height} = document.querySelector(selector).getBoundingClientRect();
     return [top, height];
    };
    return [scrollY, bounds('.trainingFrameNote'), bounds('#viewers .stage'), bounds('#viewers .slice')];
   });
   await page.locator('#viewers .stage').first().evaluate(stage => stage.scrollIntoView({block:'center'}));
   const annotatedLayout = await layout();
   await setFrame(annotatedFrame + 1);
   assert.match(await note.textContent(), /на этом срезе модель не размечена/i);
   assert.deepEqual(await layout(), annotatedLayout, 'The viewer must stay in place on an unmarked slice');
   await setFrame(annotatedFrame);
   assert.equal(await note.textContent(), annotatedNote);
   assert.deepEqual(await layout(), annotatedLayout, 'The viewer must stay in place when the longer note returns');
   const types = [['inter','aggarwal-1'],['trans','aggarwal-3'],['supra','pham-1'],['extra','zhao-2f'],['levator','aly-5']];
   assert.deepEqual(await selector.locator('option[value]:not([value=""])').evaluateAll(options=>options.map(option=>option.value)),types.map(([type])=>type));
   for (const [type,id] of types) {
    await selector.selectOption(type);
    const overlay = page.locator('.trainingOverlay[data-variant="'+id+'"]');
    await overlay.waitFor();
    assert(await overlay.locator('[data-anatomy=internalSphincter], [data-anatomy=externalSphincter], [data-anatomy=levator]').count()>=2);
    const grades = page.locator('#fistulaDiagram .fistulaClassification');
    assert.deepEqual(await grades.locator('dt').allTextContents(), ['Parks','St James','Garg']);
    for (const value of await grades.locator('dd').allTextContents()) assert(value.trim());
    const report = page.locator('#fistulaWorkedReport');
    assert(await report.isVisible());
    assert.match(await report.locator('dd').first().textContent(), /отверстие|ход/i);
    assert(await report.evaluate(node=>node.previousElementSibling.id==='fistulaDiagram'));
    const example = page.locator('#fistulaExamples .casePanelGallery');
    assert(await example.isVisible());
    assert.match(await page.locator('#fistulaExamples .clinicalFrameSummary').innerText(),/Что видно на кадрах/);
    assert.match(await page.locator('#fistulaExamples .perianalScanHint').innerText(),/Что искать на 1,5 Т/);
    assert(await page.locator('#viewers .stage').first().evaluate(stage=>stage.clientHeight > 160));
    assert(await page.locator('#fistulaDiagram').evaluate(diagram=>diagram.getBoundingClientRect().bottom + scrollY <= document.scrollingElement.scrollHeight));
    await example.locator('.panelCrop img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
    assert(await page.evaluate(()=>document.querySelector('#viewers').compareDocumentPosition(document.querySelector('#fistulaExamples')) & Node.DOCUMENT_POSITION_FOLLOWING));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'Fistula overflow');
   }
   const variant = page.getByLabel('Вариант хода');
   const model = page.locator('.trainingOverlay');
   const example = page.locator('#fistulaExamples h3');
   const diagram = page.locator('#fistulaDiagram');
   await selector.selectOption('trans');
   await page.locator('.trainingNext').click();
   await page.locator('.trainingOverlay[data-annotation="8029"][data-variant="aggarwal-3"]').waitFor();
   assert.match(await example.textContent(), /без осложнений/);
   await variant.selectOption('vo-low');
   const low = await model.locator('.trainingPrimary').getAttribute('d');
   const lowScheme = await diagram.locator('.primaryTract').getAttribute('d');
   const gargGrade = diagram.locator('[data-classification="garg"] dd');
   assert.equal(await gargGrade.textContent(),'I');
   assert.match(await page.locator('#fistulaWorkedDescription').textContent(),/25%/);
   assert.match(await page.locator('#fistulaWorkedReportTitle').textContent(),/Условный учебный пример/);
   assert.match(await page.locator('#fistulaExamples .clinicalFrameSummary').textContent(),/к левой половине мошонки/);
   assert.match(await page.locator('#fistulaExamples .clinicalFrameSummary').textContent(),/12 часах/);
   assert.doesNotMatch(await page.locator('#fistulaExamples .clinicalFrameSummary').textContent(),/25%/);
   assert.match(await example.textContent(), /Низкий/);
   assert.match(await page.locator('#fistulaExamples .perianalScanHint').innerText(),/высоту пересечения/);
   await variant.selectOption('vo-high');
   assert.equal(await gargGrade.textContent(),'IIIA');
   assert.match(await page.locator('#fistulaWorkedDescription').textContent(),/70%/);
   assert.notEqual(await model.locator('.trainingPrimary').getAttribute('d'),low);
   assert.notEqual(await diagram.locator('.primaryTract').getAttribute('d'),lowScheme);
   assert.match(await example.textContent(), /Высокий/);
   assert.match(await page.locator('#fistulaExamples .perianalScanHint').innerText(),/верхнее пересечение/);
   await variant.selectOption('khanduri-5');
   assert.equal(await diagram.locator('.schematicAbscess').getAttribute('data-compartment'),'ischioanal');
   // The original composition is lazy inside collapsed details. Request it explicitly
   // before checking all images so decode() cannot wait forever for a scroll.
   await page.locator('#fistulaExamples img').evaluateAll(images=>Promise.all(images.map(img=>{
    if (img.loading==='lazy') img.loading='eager';
    return img.decode();
   })));
   await variant.selectOption('maps-26');
   assert.match(await diagram.locator('svg').getAttribute('aria-label'),/аксиальная/);
   assert.equal(await diagram.locator('.secondaryTract').count(),1);
   assert.match(await page.locator('#fistulaWorkedImpression').textContent(), /передним подковообразным/);
   await selector.selectOption('supra');
   const supraScheme = await diagram.locator('.primaryTract').getAttribute('d');
   await selector.selectOption('levator');
   assert.equal(await model.getAttribute('data-variant'),'aly-5');
   assert.notEqual(await diagram.locator('.primaryTract').getAttribute('d'),supraScheme);
   assert.equal(await model.locator('.trainingAbscess').getAttribute('data-compartment'),'ischioanal');
   assert.match(await example.textContent(), /через тазовое дно/);
   assert(await page.locator('.trainingNext').isDisabled());
   await page.getByRole('link',{name:'К снимкам',exact:true}).click();
   await page.waitForURL(/#fistulaExamples$/);
   await page.getByRole('link',{name:'К схеме',exact:true}).click();
   await page.waitForURL(/#fistulaDiagram$/);
   assert.equal(await variant.inputValue(),'aly-5');
   await page.getByRole('link',{name:'К описанию',exact:true}).click();
   await page.waitForURL(/#fistulaWorkedReport$/);
   assert.equal(await diagram.locator('[data-classification="parks"] dd').textContent(),'Тип не уточнён');
   assert.equal(await gargGrade.textContent(),'V');
   assert.match(await page.locator('#fistulaWorkedDescription').textContent(),/достоверно не определяется/);
   assert.equal(await page.locator('#fistulaWorkedReport input, #fistulaWorkedReport textarea, #fistulaWorkedReport form').count(),0);
   await page.goto(origin+'/assets/perianal-cases.html?example=translevator&pelvisOrigin='+pelvis+'#report');
   const report = page.locator('#report:visible');
   await report.waitFor();
   assert.equal(await report.locator('textarea,input,form').count(),0);
   const reportSelector = report.getByLabel('Вариант свища или клиническая ситуация');
   assert.equal(await reportSelector.inputValue(),'translevator');
   assert.match(await report.locator('#reportDescription').innerText(),/достоверно не определяется/);
   await reportSelector.selectOption('transHigh');
   assert.match(await report.locator('#reportImpression').innerText(),/Parks II, St James 3/);
   await reportSelector.selectOption('independentTracts');
   assert.match(await report.locator('#reportDescription').innerText(),/Ход 1.*6 часах.*Ход 2.*2 часах/s);
   await reportSelector.selectOption('recurrentDefect');
   assert.match(await report.locator('#reportImpression').innerText(),/рецидива.*послеоперационного дефекта/);
   await page.goBack();
   await page.locator('#fistulaLesson[data-variant="aly-5"]').waitFor();
   await page.locator('#fistulaExamples .panelButton').first().click();
   await page.locator('#caseZoom[open] img').evaluate(img=>img.decode());
   await page.locator('#caseZoom .close').click();
   await page.locator('.trainingClear').click();
   assert.equal(await page.locator('#fistulaLesson').isVisible(),false);
  }
  await page.goto(origin+'/assets/vascular-malformations.html?condition306=cavernoma&zabramski=IV#zabramski-photos');
  const vascularMenu = page.locator('.whiteMatterPatternMenu');
  await vascularMenu.locator('summary').waitFor();
  assert.equal(await page.locator('#condition306').inputValue(),'cavernoma');
  const chooseVascularPattern = async id => {
   const title = await page.locator('#condition306 option[value="'+id+'"]').textContent();
   await vascularMenu.locator('summary').click();
   await vascularMenu.locator('.whiteMatterChoice').filter({has:page.getByText(title.trim(),{exact:true})}).click();
   assert.equal(await page.locator('#condition306').inputValue(),id);
  };
  const zabramski = page.locator('#zabramski-type');
  assert.equal(await zabramski.inputValue(),'IV');
  for (const [type, panels] of [['I',3],['II',3],['III',2],['IV',4]]) {
   await zabramski.selectOption(type);
   const comparison = page.locator('#zabramski-photos article:visible');
   assert.equal(await comparison.count(),1);
   assert.equal(await comparison.getAttribute('data-zabramski-type'),type);
   assert.equal(await comparison.locator('.z284-card:visible img').count(),panels);
   await comparison.locator('.z284-card:visible img').evaluateAll(images=>Promise.all(images.map(async image=>{
    image.loading='eager';
    try { await image.decode(); } catch { throw new Error('Cannot decode '+image.src); }
   })));
   assert.deepEqual(await comparison.locator('h4').allTextContents(),['Реальные МРТ','2D-схема']);
   assert.equal(await comparison.locator('.z284-diagrams svg').count(),3);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  }
  await page.locator('[data-zabramski-type="IV"] .z284-card button').first().click();
  const enlarged = page.locator('#z284-viewer[open]');
  await enlarged.locator('img').evaluate(image=>image.decode());
  await enlarged.locator('#z284-brightness').fill('140');
  assert.equal(await enlarged.locator('img').evaluate(image=>image.style.filter),'brightness(140%)');
  await enlarged.getByRole('button',{name:'Сброс'}).click();
  assert.equal(await enlarged.locator('#z284-brightness').inputValue(),'100');
  await enlarged.getByRole('button',{name:'Закрыть'}).click();
  await chooseVascularPattern('dva');
  assert.equal(await zabramski.isVisible(),false);
  await chooseVascularPattern('cavernoma');
  assert.equal(await zabramski.inputValue(),'IV');

  await page.goto(origin+'/assets/region.html?area=elbow');
  await page.locator('a.brainRow[href="elbow-clinical.html"]').click();
  const elbowGroup = page.getByLabel('Раздел',{exact:true});
  const elbowCase = page.getByLabel('Пример',{exact:true});
  assert.equal(await elbowGroup.inputValue(),'elbow-lateral');
  assert.equal(await elbowCase.inputValue(),'normal');
  assert.equal(await elbowCase.locator('option[value="medial"]').count(),0);
  const elbowGallery = page.locator('.elbow-lateral-gallery');
  const elbowFigure = page.locator('#patternFigure');
  const elbowJumps = page.getByRole('navigation',{name:'Разделы примера'});
  const firstElbowPhoto = elbowGallery.locator('.elbow-lateral-photo').first();
  await page.locator('#clinicalKeys').waitFor({state:'visible'});
  assert(await firstElbowPhoto.evaluate(photo=>photo.getBoundingClientRect().top < innerHeight));
  const decodeElbowPhotos = () => elbowGallery.locator('img').evaluateAll(images=>Promise.all(images.map(async image=>{
   image.loading='eager';
   if (!image.complete) await new Promise((resolve,reject)=>{
    image.addEventListener('load',resolve,{once:true});
    image.addEventListener('error',()=>reject(new Error('Cannot load '+image.src)),{once:true});
   });
   try { await image.decode(); } catch { throw new Error('Cannot decode '+image.src); }
  })));
  for (const [pattern, photos, diagrams] of [['normal',2,1],['lateral',1,2],['lateral-partial',2,2],['lcl',3,2]]) {
   await selectElbow(elbowCase,pattern);
   assert.equal(await elbowCase.inputValue(),pattern);
   assert.equal(await elbowGallery.locator('img').count(),photos);
   await decodeElbowPhotos();
   assert.equal(await elbowFigure.locator('svg').count(),diagrams);
   assert(await elbowGallery.evaluate(gallery=>Boolean(gallery.compareDocumentPosition(document.querySelector('#patternFigure')) & Node.DOCUMENT_POSITION_FOLLOWING)));
   await review();
   assert(await page.getByRole('heading',{name:['lateral','lateral-partial','medial','medial-partial'].includes(pattern)?'Ловушки на 1,5 Т':'На рутинной 1,5 Т'}).isVisible());
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  }
  await elbowGallery.locator('.elbow-lateral-photo').first().click();
  const elbowZoom = page.locator('#elbow-lateral-viewer[open]');
  await elbowZoom.locator('img').evaluate(img=>img.decode());
  await elbowZoom.getByRole('button',{name:'Закрыть'}).click();
  await elbowFigure.getByRole('button',{name:'Увеличить схему'}).last().click();
  await page.locator('#zoom[open] #closeZoom').click();
  await review();
  await page.getByRole('button',{name:'К выбору примера ↑'}).click();
  assert(await elbowGroup.evaluate(select=>document.activeElement===select));
  await selectElbow(elbowGroup,'elbow-medial');
  assert.equal(await elbowCase.inputValue(),'medial-normal');
  assert.equal(await elbowCase.locator('option[value="lateral"]').count(),0);
  for (const [pattern, diagrams] of [['medial-normal',1],['medial',2],['medial-partial',2],['ucl-partial',2]]) {
   await selectElbow(elbowCase,pattern);
   assert.equal(await elbowCase.inputValue(),pattern);
   assert.equal(await elbowGallery.locator('img').count(),2);
   await decodeElbowPhotos();
   assert.equal(await elbowFigure.locator('svg').count(),diagrams);
   assert.doesNotMatch(await elbowFigure.innerText(),/\b(?:UCL|LUCL|RCL|PLRI)\b/);
   await review();
   assert(await page.getByRole('heading',{name:['lateral','lateral-partial','medial','medial-partial'].includes(pattern)?'Ловушки на 1,5 Т':'На рутинной 1,5 Т'}).isVisible());
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  }
  await selectElbow(elbowCase,'medial-normal');
  await review();
  await choices();
  await elbowJumps.locator('a[href*="elbow-mri.html"]').click();
  await page.getByText('Кадр 18 / 32',{exact:true}).waitFor();
  await page.getByRole('link',{name:'Вернуться к клиническому примеру'}).click();
  assert.equal(await elbowCase.inputValue(),'medial-normal');
  assert.equal(await elbowGroup.inputValue(),'elbow-medial');
  await selectElbow(elbowGroup,'elbow-posterior');
  await selectElbow(elbowCase,'triceps-partial');
  const elbowHint = page.locator('.patternView .scan-hint');
  await elbowHint.getByText('Что искать на 1,5 Т',{exact:true}).waitFor();
  assert.match(await elbowHint.innerText(),/поверхностную порцию и глубокие волокна/);
  assert(await elbowHint.evaluate(hint=>hint.parentElement.matches('.elbow-lateral-photo + figcaption, .elbow-lateral-photo + atlas-ab + figcaption')));
  await selectElbow(elbowGroup,'elbow-other');
  await selectElbow(elbowCase,'valgus');
  await choices();
  await review();
  assert.equal(await elbowJumps.getByRole('button',{name:'Снимки'}).count(),1);
  await decodeElbowPhotos();
  assert.match(await elbowGallery.locator('img').first().getAttribute('src'),/valg6\.jpg$/);
  assert.match(await elbowHint.innerText(),/заднемедиальный хрящ/);
  await selectElbow(elbowGroup,'elbow-posterior');
  await selectElbow(elbowCase,'triceps-partial');
  assert.equal(await elbowGallery.locator('img').count(),1);
  await decodeElbowPhotos();
  assert.equal(await elbowFigure.locator('svg').count(),2);
  assert(await elbowFigure.locator('svg:visible').first().isVisible());
  await choices();
  await review();
  await elbowJumps.getByRole('button',{name:'Схема'}).click();
  assert(await elbowFigure.evaluate(figure=>document.activeElement===figure));
  await elbowJumps.getByRole('button',{name:'Описание и заключение',exact:true}).click();
  const tendonExample=page.locator('.elbow-lateral-notes:visible');
  assert(await tendonExample.evaluate(n=>document.activeElement===n));
  assert(await tendonExample.getByText('Учебный пример · размеры условные',{exact:true}).isVisible());
  assert.match(await tendonExample.innerText(),/частичн/i);
  await elbowJumps.getByRole('button',{name:'Норма / Патология'}).click();
  assert.equal(await elbowGallery.locator('.tendonAB img').count(),2);
  await elbowGallery.getByRole('button',{name:'С чем перепутать?'}).click();
  assert.equal(await elbowGallery.getByLabel('Похожая находка').inputValue(),'triceps-full');
  await elbowJumps.getByRole('button',{name:'Норма / Патология'}).click();
  await review();
  await page.getByRole('link',{name:'Сравнить с полным разрывом →'}).click();
  assert.equal(await elbowCase.inputValue(),'triceps-full');
  await review();
  await choices();
  await elbowJumps.locator('a[href*="elbow-mri.html"]').click();
  await page.getByText('Кадр 23 / 33',{exact:true}).waitFor();
  await page.getByRole('link',{name:'Вернуться к клиническому примеру'}).click();
  assert.equal(await elbowCase.inputValue(),'triceps-full');
  await page.locator('#tab3').click();
  assert.equal(await page.locator('#panel3 [data-worksheets22], #panel3 .copy').count(),0);
  await page.locator('#panel3').getByRole('button',{name:'Примеры описаний и заключений'}).click();
  const elbowDialog=page.locator('dialog.f18[open]');
  await elbowDialog.waitFor();
  const elbowText=await elbowDialog.innerText();
  assert(elbowText.includes('Описание')&&elbowText.includes('Заключение')&&elbowText.length>90);
  await page.goto(origin+'/assets/elbow-clinical.html?pattern240=normal#elbow-lateral');
  await review();
  await choices();
  await elbowJumps.locator('a[href*="elbow-mri.html"]').click();
  await page.getByText('Кадр 19 / 32',{exact:true}).waitFor();
  await page.getByRole('link',{name:'Вернуться к клиническому примеру'}).click();
  await elbowGallery.waitFor();
  assert.equal(await elbowCase.inputValue(),'normal');

  await page.goto(origin+'/assets/index.html');
  await page.locator('#areaSearch').fill('частичный разрыв трицепса');
  assert.equal(await page.locator('.searchCard252 a').first().getAttribute('href'),'elbow-clinical.html?pattern252=7');
  await page.locator('.searchCard252 a').first().click();
  assert.equal(await elbowCase.inputValue(),'triceps-partial');
  await page.goBack();
  await page.waitForFunction(()=>document.getElementById('areaSearch')?.value==='частичный разрыв трицепса');

  await page.goto(origin+'/assets/rectal-cancer.html?case252=t4b&tab252=cases');
  const rectalCase = page.locator('#realCase');
  assert.equal(await page.locator('#caseSelect').inputValue(),'t4b');
  assert(await rectalCase.locator('.rectal6-stage img').isVisible());
  assert.match(await rectalCase.locator('.rectal6-example').innerText(),/Условный пример описания и заключения.*cT4b/s);
  await review();
  await rectalCase.getByRole('button',{name:'Открыть критерии →'}).click();
  assert.equal(await page.locator('#stage').inputValue(),'t4b');
  await page.locator('[data-tab=nodes]').click();
  assert.equal(await page.locator('.pelvicNodalLinks a:visible').count(),2);

  await page.goto(origin+'/assets/index.html');
  const rectalQuery = 'фиброз или остаточная опухоль';
  await page.locator('#areaSearch').fill(rectalQuery);
  await page.locator('.searchCard252 a').first().click();
  const rectalComparison = page.locator('.rectal-comparison[open]');
  await rectalComparison.waitFor();
  assert.equal(await page.locator('#postScenarioSelect').inputValue(),'complete');
  assert.match(await rectalComparison.locator(':scope > summary').innerText(),/Полный ответ и остаточная опухоль/);
  await rectalComparison.locator('.rectal-comparison-grid img').last().evaluate(image=>{
   image.loading='eager';
   return image.decode();
  });
  await rectalComparison.getByRole('link',{name:'Открыть случай →'}).click();
  await page.waitForURL(/postCase=residual-dwi/);
  await page.locator('.intro14[aria-expanded=false]').click();
  await page.locator('#postScenarioSelect:visible').waitFor();
  assert.equal(await page.locator('#postScenarioSelect').inputValue(),'residual-dwi');
  await page.goBack();
  await rectalComparison.waitFor();
  await page.goBack();
  await page.waitForFunction(query=>document.getElementById('areaSearch')?.value===query,rectalQuery);

  await page.goto(origin+'/assets/rectal-post-treatment.html?scenario=postoperative&postCase=comp-04');
  assert.equal(await page.locator('#postScenarioSelect').inputValue(),'comp-04');
  assert.match(await page.locator('#case .rectal-worked').innerText(),/Вариант заключения.*несостоятельности/s);
  await page.getByRole('navigation',{name:'Разделы примера'}).getByRole('button',{name:'Сравнить'}).click();
  await rectalComparison.locator('.rectal-comparison-grid figure').first().waitFor();
  assert.equal(await rectalComparison.locator('.rectal-comparison-grid figure').count(),4);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);

  await page.goto(origin+'/assets/orads-mri.html?cat252=4#score');
  const ovScore = page.locator('#ovScore');
  const ovResult = page.locator('#ovResult');
  assert.equal(await page.locator('#ovCategory').inputValue(),'4');
  assert.equal(await ovResult.getAttribute('data-score'),'');
  await ovScore.locator('[name=context]').selectOption('acute');
  assert.equal(await ovResult.getAttribute('data-score'),'');
  assert.equal(await ovScore.locator('[name=adequate]').isVisible(),false);
  for (const [field,value] of Object.entries({context:'routine',adequate:'yes',origin:'adnexal',implants:'no',pattern:'solid',kinetics:'intermediate'})) {
   await ovScore.locator('[name='+field+']').selectOption(value);
  }
  assert.equal(await ovResult.getAttribute('data-score'),'4');
  await page.getByRole('button',{name:'Критерии категории 4'}).click();
  assert.equal(await page.locator('#ovCriterion').inputValue(),'solidIntermediate');
  const ovGuide = page.locator('#ov-guide');
  await ovGuide.getByText('Учебный пример описания и заключения',{exact:true}).click();
  assert.match(await ovGuide.locator('.ovWorked').innerText(),/O-RADS MRI 4/);
  await ovGuide.getByRole('button',{name:'Связанный МР-пример'}).click();
  await page.locator('#ov-clearcell-dce .ovStableStage img').first().evaluate(image=>image.decode());
  await page.locator('#ov-clearcell-dce').getByRole('button',{name:'Связанный критерий'}).click();
  assert.equal(await page.locator('#ovCriterion').inputValue(),'solidIntermediate');
  assert.equal(await ovResult.getAttribute('data-score'),'4');
  await ovScore.locator('[name=kinetics]').selectOption('noUterus');
  assert.equal(await ovResult.getAttribute('data-score'),'');
  await page.getByRole('button',{name:'Сравнить кривые 3–5'}).click();
  const dceCurves=page.locator('#ov-borderline[open] svg:visible');
  await dceCurves.nth(2).waitFor({state:'visible',timeout:5000});
  assert.equal(await dceCurves.count(),3);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);

  await page.goto(origin+'/assets/prostate-cancer.html');
  await choices();
  await page.getByRole('link',{name:'К оценке PI-RADS ↓'}).click();
  await page.locator('#calcZone').selectOption('TZ');
  await page.locator('#calcT2').selectOption('3');
  await page.locator('#calcDwi').selectOption('5');
  await page.getByRole('button',{name:'Типичный МР-пример категории TZ · PI-RADS 4'}).click();
  assert.equal(await page.getByLabel('Реальный пример простаты').inputValue(),'TZ-4');
  await page.getByRole('button',{name:'↑ Вернуться к калькулятору'}).click();
  assert.equal(await page.locator('#calcDwi').inputValue(),'5');
  await page.locator('#adequate').uncheck();
  assert.equal(await page.locator('#calcExample').isVisible(),false);

  await page.goto(origin+'/assets/male-pelvis-navigator.html');
  await page.locator('.card').first().waitFor({state:'visible'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'male pelvis navigator overflow');
  await page.goto(origin+'/assets/prostate-recurrence.html?case338=rp-low-1&frame=1#real338');
  assert.equal(await page.getByLabel('Клинический пример после лечения').inputValue(),'rp-low-1');
  assert.match(await page.locator('#real338 .post5-caption').innerText(),/DWI · PI-RR 1/);
  await page.goto(origin+'/assets/presacral-masses.html?topic10=chordoma&frame=2#stage10PresacralTopics');
  assert.equal(await page.locator('#stage10PresacralTopics .p10-controls output').innerText(),'3 / 5');
  assert.match(await page.locator('#stage10PresacralTopics .p10-caption').innerText(),/T1 FS COR/);
  await page.goto(origin+'/assets/endometrial-cancer.html?ucase281=ec-4');
  await choices();
  await page.getByRole('link',{name:'Критерии FIGO IB'}).click();
  await page.locator('#ec-stages:visible').waitFor();
  assert.equal(await page.locator('#ec-stage-select').inputValue(),'IB');
  await page.getByRole('link',{name:/Сравнить: Без инвазии/}).click();
  await page.locator('#ec-comparisons:visible').waitFor();
  assert.equal(await page.locator('#ec-comparison-select').inputValue(),'depth');

  const wristViewport = viewport.width===360 ? {width:320,height:viewport.height} : viewport;
  await page.setViewportSize(wristViewport);
  await page.goto(origin+'/assets/region.html?area=wrist');
  assert.equal(await page.locator('a[href="wrist-ligament-injuries.html"]').count(),0);
  await page.locator('a[href="wrist-clinical.html"]').click();
  const wristGroup = page.getByLabel('Раздел',{exact:true});
  assert.equal(await wristGroup.inputValue(),'tfcc');
  assert.equal(await page.locator('#wrist-case option[value="ecu"]').count(),0);
  const openWristPicker=async()=>{if(!await wristGroup.isVisible())await page.locator('.wPick > summary').click()};
  await openWristPicker();
  await wristGroup.selectOption('tendons');
  assert(await page.locator('#wrist-case').isVisible());
  await page.locator('#wrist-case').selectOption('ecu');
  assert.equal(await page.locator('#patternTitle').textContent(),'Локтевой разгибатель запястья · разрыв и нестабильность');
  await review();
  await page.getByRole('button',{name:'К выбору примера ↑'}).click();
  assert(await wristGroup.evaluate(select=>select===document.activeElement));

  await page.goto(origin+'/assets/wrist-clinical.html?pattern252=2');
  const wristPhotos = page.locator('#wrist-case-photos .tfcc-frame image');
  const visibleWrist = page.locator('#wrist-case-photos .tfcc-frame:visible');
  const decodeWrist = () => wristPhotos.evaluateAll(images=>Promise.all(images.map(image=>{
   const source=new Image();source.src=image.getAttribute('href');return source.decode();
  })));
  const safeWristLinks=()=>page.locator('#app a[href^="http:"] , #app a[href^="https:"]').evaluateAll(links=>links.every(a=>a.href.startsWith('https://creativecommons.org/licenses/')));
  const allWristMethods=async()=>{const selector=page.locator('#wrist-case-photos > select:visible');if(await selector.count())await selector.selectOption('all');};
  const checkWristViewport=async()=>{
   assert.equal(await visibleWrist.count(),1);
   const toggle=page.locator('.tfcc-gallery-bar button:last-child');
   // In landscape a real click scrolls the last 7 px of the button into view.
   // Compare the exact frame before/after zoom from the same scroll position.
   // The chooser folds and related links mount on the next animation frame.
   await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
   await toggle.scrollIntoViewIfNeeded();
   const frame=await visibleWrist.boundingBox();assert(frame.x>=0&&frame.x+frame.width<=wristViewport.width+1);
   if(await toggle.isEnabled()){
    const before=await visibleWrist.getAttribute('viewBox');
    await toggle.click();assert.notEqual(await visibleWrist.getAttribute('viewBox'),before);
    assert.deepEqual(await visibleWrist.boundingBox(),frame);
    await toggle.click();
   }
  };
  await allWristMethods();
  assert.equal(await wristPhotos.count(),7);
  await decodeWrist();await checkWristViewport();
  assert.equal(await page.locator('#patternFigure svg:visible').count(),1);
  assert(await page.locator('#wrist-case-photos').evaluate(photos=>Boolean(
   photos.compareDocumentPosition(document.getElementById('patternFigure')) & Node.DOCUMENT_POSITION_FOLLOWING
  )));
  await page.goto(origin+'/assets/wrist-ligament-injuries.html#fovea');
  await page.waitForURL('**/wrist-clinical.html#fovea');
  await allWristMethods();
  assert.equal(await wristPhotos.count(),7);
  assert((await wristPhotos.evaluateAll(images=>images.map(i=>i.getAttribute('href')))).includes('wrist316/fovea.webp'));
  assert((await wristPhotos.evaluateAll(images=>images.map(i=>i.getAttribute('href')))).includes('wrist-comparisons/druj-axial.webp'));
  await review();
  await page.getByRole('link',{name:'Сравнить с корональным МР-срезом нормы →'}).click();
  await page.getByText('Кадр 12 / 20',{exact:true}).waitFor();
  const wristFirst = page.locator('#viewers').first();
  const wristOverlay = page.locator('.screenLabels').first();
  await wristOverlay.locator('g[data-structure="912706"] text').waitFor();
  const tfccLabels = new Set(['912703','912704','912706','912707','912701','912702']);
  const namedWristStructures = () => wristOverlay.locator('g[data-structure]:has(> text)').evaluateAll(
   labels => labels.map(label => label.dataset.structure)
  );
  assert((await namedWristStructures()).every(id => tfccLabels.has(id)),
   'The control view displays only the structures from the coronal wrist preset');
  await page.getByRole('button',{name:'Информация',exact:true}).click();
  assert(await page.getByText('Связки и сухожилия',{exact:true}).isVisible());
  assert.equal(await page.getByText('Внутренний сфинктер',{exact:true}).count(),0);
  await page.locator('.viewerInfo').getByRole('button',{name:'Закрыть'}).click();
  await page.getByRole('button',{name:'☰ Анатомия'}).first().click();
  const wristDrawer = page.locator('.anatomyDrawer[open]');
  await wristDrawer.getByRole('checkbox',{name:'Все подписи'}).check();
  assert((await namedWristStructures()).some(id => !tfccLabels.has(id)),
   'All labels restores structures outside the coronal wrist preset');
  await page.getByRole('button',{name:'☰ Анатомия'}).first().click();
  await wristDrawer.getByRole('checkbox',{name:'Все подписи'}).uncheck();
  await page.getByRole('button',{name:'☰ Анатомия'}).first().click();
  const landmark = wristDrawer.getByLabel('Контрольный срез');
  await landmark.selectOption('intercarpal-axial');
  assert.equal(await wristFirst.locator('.panelHead select').first().inputValue(),'667-contraste_dpfs');
  await wristOverlay.locator('g[data-structure="913004"] text').waitFor();
  await page.getByRole('button',{name:'☰ Анатомия'}).first().click();
  await landmark.selectOption('alignment');
  assert.equal(await wristFirst.locator('.panelHead select').first().inputValue(),'669-contraste_dpfs');
  await wristOverlay.locator('g[data-structure="1154"] text').waitFor();
  await page.locator('#compare').check();
  assert.equal(await page.locator('#viewers .panelHead select').last().inputValue(),'669-contraste_');
  await page.locator('#link').check();
  await page.locator('#viewers .next').first().click();
  assert.deepEqual(await page.locator('.pageCount').allTextContents(),['Кадр 13 / 30','Кадр 13 / 30']);
  await page.locator('#viewers .panelHead select').last().selectOption('667-contraste_');
  assert(await page.locator('#link').isDisabled());
  assert.equal(await page.locator('#link').isChecked(),false);
  assert.match(await page.locator('#pairStatus').textContent(),/листаются отдельно/);
  await page.locator('#compare').uncheck();
  await page.getByRole('button',{name:'☰ Анатомия'}).first().click();
  await wristDrawer.getByRole('searchbox').fill('фовеальное');
  const fovealResult = wristDrawer.locator('.searchResults .catalogRow').first();
  assert.match(await fovealResult.locator('summary').textContent(),/учебный ориентир.+PD-SPIR.+кадр/);
  await fovealResult.locator('summary').click();
  await fovealResult.getByRole('button',{name:/Показать/}).click();
  await page.locator('.pointPopup:visible').getByText(/Учебный ориентир ожидаемого хода или прикрепления/).waitFor();
  if (viewport.width===393) {
   for (const [key,label,count,structure] of [
    ['tfcc','Фронтальный','12 / 20',912706],
    ['radioulnar','Аксиальный','6 / 24',913007],
    ['ulnar-sagittal','Сагиттальный','3 / 30',912706],
    ['ulnotriquetral','Сагиттальный','6 / 30',913008],
    ['intercarpal-coronal','Фронтальный','13 / 20',912701],
    ['intercarpal-axial','Аксиальный','9 / 24',913004],
    ['alignment','Сагиттальный','12 / 30',1154],
    ['tendons','Аксиальный','9 / 24',2404],
    ['nerves','Аксиальный','12 / 24',7334]
   ]) {
    await page.getByRole('button',{name:'☰ Анатомия'}).first().click();
    await landmark.selectOption(key);
    assert.match(await wristFirst.locator('.panelHead select option:checked').textContent(),new RegExp(label));
    await page.getByText('Кадр '+count,{exact:true}).waitFor();
    await wristOverlay.locator('g[data-structure="'+structure+'"] circle').first().waitFor();
   }
   await page.locator('#viewers .next').first().click();
   await page.getByText('Кадр 13 / 24',{exact:true}).waitFor();
   await page.getByRole('button',{name:'☰ Анатомия'}).first().click();
   await landmark.selectOption('nerves');
   await page.getByText('Кадр 12 / 24',{exact:true}).waitFor();
  }
  await page.getByRole('link',{name:'Вернуться к клиническому примеру'}).click();
  await page.waitForURL('**/wrist-clinical.html#fovea');
  await page.locator('.wPick > summary').filter({hasText:'Глубокий фовеальный отрыв'}).waitFor();
  if (viewport.width===393) {
   for (const [name,photos,schemes] of [
    ['normal',3,3], ['recess',2,3], ['central',4,3], ['ulnar-attachment',7,4],
    ['palmer-1c',3,2], ['palmer-1d',2,2], ['split',2,2],
    ['palmer-2a',3,2], ['palmer-2b',2,3], ['palmer-2c',4,3], ['palmer-2d',3,3], ['palmer-2e',6,3],
    ['sl-dorsal',3,3], ['sl-disi',2,2], ['lt-visi',2,2]
   ]) {
    await page.goto(origin+'/assets/wrist-clinical.html#'+name);
    assert.equal(await page.locator('#wrist-case').inputValue(),name);
    await allWristMethods();
    assert.equal(await wristPhotos.count(),photos,name);
    assert(await safeWristLinks(),name);
    await decodeWrist();await checkWristViewport();
    assert.equal(await page.locator('#patternFigure svg').count(),schemes,name);
    await review();
    assert(await page.getByRole('heading',{name:'На рутинной 1,5 Т'}).isVisible());
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,name);
   }
   assert.equal(await wristPhotos.first().getAttribute('href'),'wrist-comparisons/volar-tilt-radiographs.jpeg');
   const imageButton = page.locator('#wrist-case-photos .wrist-photo-button:visible').first();
   await imageButton.click();
   const imageDialog = page.locator('#wrist-image-zoom[open]');
   await imageDialog.locator('img').evaluate(image=>image.decode());
   await imageDialog.getByRole('button',{name:'Закрыть'}).click();
   assert(await imageButton.evaluate(button=>button===document.activeElement));
   await page.getByRole('button',{name:'Увеличить схему сравнения'}).last().click();
   await page.locator('#zoom[open] svg').waitFor();
   await page.locator('#closeZoom').click();
   for (const [id,group,photos,schemes] of [
    ['extensor-compartments','tendons',2,2], ['de-quervain','tendons',3,2],
    ['intersection-proximal','tendons',1,2], ['intersection-distal','tendons',1,2], ['tendon-tear','tendons',2,2],
    ['ecu','tendons',4,3], ['carpal-tunnel','nerves',4,3], ['guyon-canal','nerves',4,3],
    ['dorsal-ganglion','ganglia',1,2], ['volar-ganglion','ganglia',1,2], ['intraosseous-ganglion','ganglia',2,2]
   ]) {
    await page.goto(origin+'/assets/wrist-clinical.html#'+id);
    assert.equal(await wristGroup.inputValue(),group,id);
    assert.equal(await wristPhotos.count(),photos,id);
    await decodeWrist();await checkWristViewport();
    assert.equal(await page.locator('#patternFigure svg').count(),schemes,id);
    assert(await safeWristLinks(),id);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,id);
   }
   for (const [pattern,id] of [[12,'de-quervain'],[13,'ecu'],[14,'tendon-tear']]) {
    await page.goto(origin+'/assets/wrist-clinical.html?pattern252='+pattern);
    assert.equal(await page.locator('#wrist-case').inputValue(),id);
   }
   for (const [id,frame,structure] of [['carpal-tunnel','16 / 24',7334],['guyon-canal','16 / 24',9299]]) {
    await page.goto(origin+'/assets/wrist-clinical.html#'+id);
    await review();
    await page.getByRole('link',{name:'Открыть выход канала с метками →'}).click();
    await page.getByText('Кадр '+frame,{exact:true}).waitFor();
    await wristOverlay.locator('g[data-structure="'+structure+'"] circle').first().waitFor();
    const returnToCase=page.getByRole('link',{name:'Вернуться к клиническому примеру'});
    assert.equal(await returnToCase.getAttribute('href'),'wrist-clinical.html#'+id);
    await returnToCase.click();
    await page.waitForURL('**/wrist-clinical.html#'+id);
   }
   await page.goto(origin+'/assets/wrist-mri.html');
   await page.getByRole('button',{name:'☰ Анатомия'}).first().click();
   await wristDrawer.locator('.wristExamples > summary').click();
   await page.getByRole('navigation',{name:'Сравнение с патологией'}).getByRole('link',{name:'Ганглии'}).click();
   await page.waitForURL('**/wrist-clinical.html#dorsal-ganglion');
   await page.goto(origin+'/assets/wrist-clinical.html#sources');
   assert(await page.locator('#sources').isVisible());
   assert(await safeWristLinks());
  }
  await page.goto(origin+'/assets/wrist-clinical.html#scaphoid-occult');
  await review();
  const wristHint = page.locator('#wrist-case-photos ~ .scan-hint');
  await wristHint.getByText('Что искать на 1,5 Т',{exact:true}).waitFor();
  assert.match(await wristHint.innerText(),/линию перелома на Т1/);
  assert(await wristHint.evaluate(hint=>hint.previousElementSibling.matches('.wLinks')&&hint.previousElementSibling.previousElementSibling.id==='wrist-case-photos'));
  const wristBoneCases = [
   ['scaphoid-occult',2],['scaphoid-nonunion',2],['triquetral-fracture',2],['hamate-hook-fracture',2],
   ['kienbock',2],['ulnocarpal-impaction',3],['wrist-cartilage',1],['wrist-slac',2],['wrist-snac',2]
  ];
  for (const [group,entries] of [
   ['bones-cartilage',wristBoneCases],['inflammation',[['wrist-synovitis',2],['wrist-erosions',2]]]
  ]) {
   await openWristPicker();
   await wristGroup.selectOption(group);
   for (const [id,count] of entries) {
    await page.locator('#wrist-case').selectOption(id);
    await page.waitForURL('**/wrist-clinical.html#'+id);
    assert.doesNotMatch(await wristHint.innerText(),/undefined/);
    assert.equal(await wristPhotos.count(),count,id);
    await decodeWrist();await checkWristViewport();
    assert.equal(await page.locator('#patternFigure svg').count(),2,id);
    assert(await page.locator('#wrist-case-photos').evaluate(photos=>
     Boolean(photos.compareDocumentPosition(document.getElementById('patternFigure')) & Node.DOCUMENT_POSITION_FOLLOWING)));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,id);
    assert(await safeWristLinks(),id);
    await review();
    await page.getByRole('button',{name:'К выбору примера ↑'}).click();
   }
  }
  await page.locator('.wrist-comparison-notes a[href="#wrist-synovitis"]').click();
  await page.waitForURL('**/wrist-clinical.html#wrist-synovitis');
  await page.waitForFunction(()=>document.querySelector('#wrist-case')?.value==='wrist-synovitis');
  await review();
  await page.getByRole('link',{name:'Открыть контрольный МР-срез нормы →'}).click();
  await page.getByText('Кадр 6 / 24',{exact:true}).waitFor();
  await wristOverlay.locator('g[data-structure="1126"] circle').first().waitFor();
  await page.getByRole('link',{name:'Вернуться к клиническому примеру'}).click();
  await page.waitForURL('**/wrist-clinical.html#wrist-synovitis');
  await page.goto(origin+'/assets/wrist-clinical.html#ewas');
  assert(await page.locator('#ewas[open]').isVisible());
  await page.locator('#geissler summary').click();
  assert(await page.locator('#geissler[open]').isVisible());
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'Wrist classification overflow');
  if (viewport.width===360) {
   await page.setViewportSize(viewport);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'Wrist classification overflow at 360');
  }
  await page.goto(origin+'/assets/wrist-nerves.html#topic271-guyon');
  assert.match(await page.locator('#topic271-guyon h3').textContent(),/Гийона/);
  assert.equal(await page.locator('#local271 a[href^="https:"]').count(),0);
  await page.locator('#topic271-guyon a[href="wrist-clinical.html#guyon-canal"]').click();
  await page.waitForURL('**/wrist-clinical.html#guyon-canal');

  await page.goto(origin+'/assets/nvc310.html');
  await page.getByText('Сравнить контакт и конфликт на снимках',{exact:true}).click();
  const comparison=page.locator('#nvc-compare');
  assert.equal(await comparison.locator('img:visible').count(),4);
  await comparison.getByText('Сравнить в аксиальной и косой сагиттальной плоскостях').click();
  assert.equal(await comparison.locator('img:visible').count(),8);
  assert(await comparison.locator('img').evaluateAll(images=>images.every(image=>image.complete&&image.naturalWidth>0)));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'NVC overflow '+viewport.width);
  await comparison.getByRole('link',{name:'Три реконструкции одного случая'}).click();
  await page.locator('#n306-case-v-indentation').waitFor();
  await page.goto(origin+'/assets/nvc310.html');
  await page.getByText('Сравнить контакт и конфликт на снимках',{exact:true}).click();
  await comparison.getByRole('link',{name:'Все три плоскости',exact:true}).last().click();
  await page.locator('#n306-case-vii-deformity').waitFor();
  await page.goto(origin+'/assets/brain-oncology247.html');
  const diffusionButton=page.locator('#openDiffusion327');
  const diffusionGroup=page.locator('#quick332 [data-nav-group="diffusion"]');
  await diffusionGroup.locator('summary').waitFor();
  if(!await diffusionButton.isVisible()) await diffusionGroup.locator('summary').click();
  await diffusionButton.click();
  const diffusion=page.getByRole('dialog',{name:'DWI и ADC на реальных снимках'});
  await diffusion.waitFor();
  const cards=diffusion.locator('[data-case-id]');
  assert.equal(await cards.count(),19);
  const ids=await cards.evaluateAll(items=>items.map(card=>card.dataset.caseId));
  assert.equal(new Set(ids).size,19);
  assert.equal(await diffusion.locator('[data-adc-answer=""]').getAttribute('aria-pressed'),'true');
  const pairs=diffusion.locator('.diffusion-pair327');
  for(const pair of await pairs.all()){
   assert.equal(await pair.locator('figure').count(),2);
   assert.match(await pair.locator('figcaption').first().textContent(),/DWI/);
   assert.match(await pair.locator('figcaption').last().textContent(),/ADC|ИКД/);
  }
  await diffusion.locator('img').evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
  assert.equal(await diffusion.evaluate(dialog=>dialog.scrollWidth>dialog.clientWidth+1),false,'DWI/ADC dialog overflow '+viewport.width);
  const abscessPair=cards.filter({hasText:'Абсцесс · жидкостный центр'}).locator('.diffusion-pair327');
  await abscessPair.getByRole('button',{name:/ADC|ИКД/}).click();
  const zoom=page.locator('#zoom327');
  await zoom.waitFor();
  assert.match(await zoom.locator('h2').textContent(),/ADC|ИКД/);
  await zoom.getByRole('button',{name:'Закрыть ×'}).click();
  await zoom.waitFor({state:'hidden'});
  await diffusion.getByRole('button',{name:'Закрыть ×'}).click();
  await diffusion.waitFor({state:'hidden'});
  assert(await diffusionButton.evaluate(button=>button===document.activeElement));

  await page.goto(origin+'/assets/brain-oncology247.html?n_enhance=ring&n_adc=center_low');
  const abscess=page.locator('[data-entity="abscess"], [data-less-entity="abscess"]').first();
  await abscess.getByRole('button',{name:'Снимки и сравнение'}).click();
  const example=page.locator('[data-example="brain-infections--abscess-gd"]');
  await example.waitFor();
  assert.match(await example.textContent(),/Совпадает по разметке случая: .*DWI \/ ИКД/);
  await page.goto(origin+'/assets/region.html?area=brain');
  const nfRoute=page.locator('a[href="neurofibromatosis.html"]').first();
  if(!await nfRoute.isVisible())await page.locator('#cards > details').filter({has: nfRoute}).locator('summary').click();
  await nfRoute.click();
  const nfViewer=page.locator('#neuro306');
  const nfMenu=nfViewer.locator('.whiteMatterPatternMenu');
  await nfMenu.locator('summary').waitFor();
  const chooseNFPattern=async id=>{
   const title=await nfViewer.locator('#condition306 option[value="'+id+'"]').textContent();
   await nfMenu.locator('summary').click();
   await nfMenu.locator('.whiteMatterChoice').filter({has:page.getByText(title.trim(),{exact:true})}).click();
   assert.equal(await nfViewer.locator('#condition306').inputValue(),id);
  };
  await chooseNFPattern('all');
  assert.equal(await nfViewer.locator('#case306 option').count(),7);
  for(const [id,caseId] of [['nf2vest','vestibular-bilateral'],['nf2spine','spinal-schwannoma']]){
   await chooseNFPattern(id);
   assert.equal(await nfViewer.locator('#case306').inputValue(),caseId);
   const shot=nfViewer.locator('#n306-case-'+caseId);
   await shot.waitFor();
   const nfButton=shot.locator('.neuro-view-image').first();
   await nfButton.scrollIntoViewIfNeeded();
   await nfButton.locator('img').first().evaluate(async img=>{
    await img.decode();
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
   });
   await nfButton.click();
   // Split plates use the shared frame viewer, standalone images the NF viewer.
   const nfZoom=page.locator('dialog[open]:is(.neuro-view-zoom,:has([aria-label="Просмотр снимка"]))');
   const expanded=await nfZoom.locator('img').evaluate(async img=>{await img.decode();return img.src});
   assert.equal(expanded,await nfButton.locator('img').first().evaluate(img=>img.src),caseId);
   await nfZoom.getByRole('button',{name:'Закрыть',exact:true}).click();
   await nfZoom.waitFor({state:'hidden'});
  }
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'NF1/NF2 overflow');

  await page.goto(origin+'/assets/region.html?area=knee');
  const patellaRoute=page.locator('a[href="patella-atlas.html"]').first();
  if(!await patellaRoute.isVisible())await page.locator('#cards > details').filter({has:patellaRoute}).locator('summary').first().click();
  await patellaRoute.click();
  await page.locator('#tendon-length').fill('48,0');
  await page.locator('#patellar-length').fill('44');
  await page.getByRole('button',{name:'Рассчитать'}).click();
  assert.match(await page.locator('#insall-result').textContent(),/1,0909/);
  assert.equal(await page.locator('#wiberg article').count(),3);
  assert.equal(await page.locator('#saupe article').count(),3);

  await page.goto(origin+'/assets/region.html?area=hip');
  const hipRoute=page.locator('a[href="hip-impingement.html"]').first();
  if(!await hipRoute.isVisible())await page.locator('#cards > details').filter({has:hipRoute}).locator('summary').first().click();
  await hipRoute.click();
  await page.locator('#extra-articular h2').waitFor();
  assert.equal(await page.locator('#extra-articular .a274-case').count(),3);
  if (viewport.width===360) await technicalBrowser(page,origin+'/assets/');
  assert.deepEqual(errors,[]);results.push({viewport,searchAndDeepLinks:true,nvcComparison:true,diffusionComparison:true,updatedModules:true,noOverflow:true});await context.close();
  console.log('PASS viewport',viewport.width,Math.round((Date.now()-started)/1000),'s');
 }
 const cases=routeCases();
 const midpoint=Math.ceil(cases.length/2);
 let checked=0;
 async function checkRoutes(batch,checkReturns){
  const context=await browser.newContext({viewport:viewports[0]}),errors=[];
  await serveOffline(context,errors);
  errors.push(...await scenarios22(context,origin+'/assets/',batch,checkReturns));
  checked+=batch.length;
  assert.deepEqual(errors,[]);
  await context.close();
 }
 // Two independent search sessions, four screen sizes, at most three active contexts.
 const shard=process.env.ATLAS_BROWSER_SHARD||'all';
 assert.ok(['all','a','b'].includes(shard));
 assert.equal(cases.length,173);
 assert.equal(viewports.length,4);
 const first=cases.slice(0,midpoint),second=cases.slice(midpoint);
 const sizes=viewports.filter((_,i)=>shard==='all'||(i%2===0)===(shard==='a'));
 const queue=sizes.map(v=>()=>checkViewport(v));
 if(shard!=='b')queue.unshift(()=>checkRoutes(first,true));
 if(shard!=='a')queue.push(()=>checkRoutes(second,false));
 async function worker(){while(queue.length)await queue.shift()()}
 const settled=await Promise.allSettled([worker(),worker(),worker()]);
 const failures=settled.filter(r=>r.status==='rejected').map(r=>r.reason);
 if(failures.length)throw new AggregateError(failures,'Browser regression');
 assert.equal(checked,shard==='all'?173:shard==='a'?first.length:second.length);
 console.log('PASS',checked,'search routes and returns');
 results.sort((a,b)=>a.viewport.width-b.viewport.width);
 assert.equal(results.length,sizes.length);
 fs.writeFileSync(path.join(repo,'build/browser-current345.json'),JSON.stringify({pass:true,shard,routes:checked,results},null,2));console.log('PASS browser',shard,'widths',results.map(r=>r.viewport.width));
}finally{await browser.close();}
