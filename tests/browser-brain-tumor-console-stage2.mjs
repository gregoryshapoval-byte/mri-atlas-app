import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');
const chromium=pw.chromium||pw.default.chromium;
const base=process.env.ATLAS_TEST_URL||'http://localhost:8765';
const browser=await chromium.launch({...(process.env.CHROMIUM_BIN?{executablePath:process.env.CHROMIUM_BIN}:{}),args:['--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:393,height:852}});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(base+'/glioblastoma.html?case306=gbm-genu');
 await page.locator('.tumorCaseTools').waitFor();
 assert.equal(await page.locator('#case306').inputValue(),'gbm-genu');
 const shot=page.locator('#gbm-scan .gbm-image');
 const box=await shot.evaluate(el=>{const r=el.getBoundingClientRect();return {height:r.height,y:r.top+window.scrollY};});
 await page.locator('.tumorFrameNav button[aria-label="Следующий кадр"]').click();
 assert.equal(new URL(page.url()).searchParams.get('panel306'),'2');
 const after=await shot.evaluate(el=>{const r=el.getBoundingClientRect();return {height:r.height,y:r.top+window.scrollY};});
 assert.equal(after.height,box.height);assert.equal(after.y,box.y);
 await page.locator('.tumorShortcuts a').filter({hasText:'Норма · Колено'}).click();
 await page.locator('.panel .pageCount').first().waitFor();
 assert.equal(new URL(page.url()).searchParams.get('point'),'6641');
 assert.equal(await page.locator('.panel select').first().inputValue(),'sag');
 assert.match(await page.locator('.panel .pageCount').first().innerText(),/10 \/ 64/);
 await page.getByText('‹ К исходному клиническому случаю').click();
 await page.locator('.tumorCaseTools').waitFor();
 assert.equal(await page.locator('#case306').inputValue(),'gbm-genu');
 assert.match(await page.locator('.tumorFrameNav span').innerText(),/Кадр 2/);
 await page.goto(base+'/brain-metastases.html?case306=met-2-series#neuro306');
 await page.locator('.tumorCaseTools').waitFor();
 assert.equal(await page.locator('#case306').inputValue(),'met-2-series');
 assert.match(await page.locator('.tumorFrameNav span').innerText(),/1 \/ 6/);
 await page.locator('.tumorCaseTools button').filter({hasText:'Схема'}).click();
 const posterior=page.locator('.tumorCaseTools details[open] img[src$="met-posterior.svg"]');
 await posterior.waitFor({state:'visible'});
 await posterior.evaluate(img=>img.decode());
 assert.ok(await posterior.evaluate(img=>img.naturalWidth>0));
 await page.goto(base+'/brain-mimics331.html?condition306=abscess');
 await page.locator('.tumorCaseTools').waitFor();
 await page.locator('.tumorShortcuts button').filter({hasText:'Сравнение'}).click();
 await page.locator('#diffusion-comparison .neuro-view-compare-case').first().waitFor();
 assert.ok(await page.locator('#diffusion-comparison').evaluate(d=>d.open));
 // Regression: the portrait lymphoma frame must show the entire lesion, not
 // merely the top portion of a tall image in an implicitly sized grid row.
 async function fitFrame(control) {
   await control.locator('img').evaluate(i=>i.decode());
   const measured=await control.evaluate(el=>{
     const img=el.querySelector('img'), panel=el.querySelector('.neuro-view-crop,.gbm-crop')||img;
     const bounds=el.getBoundingClientRect(), r=panel.getBoundingClientRect();
     const style=getComputedStyle(img);
     return {inside:r.left>=bounds.left-1&&r.right<=bounds.right+1&&r.top>=bounds.top-1&&r.bottom<=bounds.bottom+1,
       fit:style.objectFit, width:r.width,height:r.height,frameHeight:bounds.height,
       loaded:img.naturalWidth>0, cropped:panel!==img};
   });
   assert.ok(measured.loaded&&measured.inside&&measured.width>0&&measured.height>0,JSON.stringify(measured));
   if(!measured.cropped)assert.equal(measured.fit,'contain');
   return measured.frameHeight;
 }
 for(const width of [320,393,700]){
   await page.setViewportSize({width,height:852});
   await page.goto(base+'/cns-lymphoma.html?case306=pcnsl&panel306=2#neuro306');
   const lymphoma=page.locator('.tumorShot .neuro-view-image');
   await lymphoma.waitFor();
   await page.waitForFunction(()=>getComputedStyle(document.querySelector('.tumorShot .neuro-view-image')).display==='flex');
   assert.match(await lymphoma.locator('img').getAttribute('src'),/pcnsl-1.jpg$/);
   const frameHeight=await fitFrame(lymphoma);
   await page.locator('.tumorFrameNav button[aria-label="Следующий кадр"]').click();
   assert.equal(await fitFrame(lymphoma),frameHeight);
   await page.locator('.tumorFrameNav button[aria-label="Предыдущий кадр"]').click();
   assert.equal(await fitFrame(lymphoma),frameHeight);
   await lymphoma.click();
   const zoom=page.locator('.neuro-view-zoom[open] img');
   await zoom.evaluate(i=>i.decode());
   assert.match(await zoom.getAttribute('src'),/pcnsl-1.jpg$/);
   await page.locator('.neuro-view-zoom[open] button').click();
 }
 // Also exercise a cropped figure and SVG overlay in the fixed main and
 // comparison frames using the very same portrait source.
 await page.evaluate(async()=>{
   const {createFigures}=await import('./neuro-viewer.js');
   const {figure}=createFigures();
   const panel={file:'neuro300/pcnsl-1.jpg',label:'Test',box:[0,0,487,595]};
   const overlay='<svg viewBox="0 0 487 595"><rect width="487" height="595"/></svg>';
   const root=document.querySelector('.tumorConsole');
   const probe=document.createElement('div');probe.id='fit-probe';probe.className='tumorShot';
   probe.append(figure(panel),figure({...panel,box:undefined,overlay}));
   const pair=document.createElement('div');pair.className='followupPair';
   pair.append(figure(panel),figure({...panel,box:undefined,overlay}));
   root.append(probe,pair);pair.id='fit-pair';
 });
 for(const control of await page.locator('#fit-probe .neuro-view-image,#fit-pair .neuro-view-image').all()){
   await fitFrame(control);
   const geometry=await control.evaluate(el=>{
     const crop=el.querySelector('.neuro-view-crop'),layer=el.querySelector('.neuro-view-overlay');
     if(crop){const r=crop.getBoundingClientRect();return Math.abs(r.width/r.height-487/595)<0.01;}
     const a=layer.querySelector('img').getBoundingClientRect(),b=layer.querySelector('svg').getBoundingClientRect();
     return Math.abs(a.width-b.width)<1&&Math.abs(a.height-b.height)<1&&Math.abs(a.top-b.top)<1;
   });
   assert.ok(geometry,'crop aspect ratio or SVG alignment changed');
 }
 assert.deepEqual(errors,[]);
 console.log('PASS: stable frame, clinical case, exact norm and panel return, grouped metastases and mimic comparison.');
}finally{await browser.close();}
