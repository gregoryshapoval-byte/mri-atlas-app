import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_IMPORT||'playwright'); const chromium=pw.chromium||pw.default.chromium;
const base=process.env.ATLAS_TEST_URL||'http://localhost:8765';
const browser=await chromium.launch({...(process.env.CHROMIUM_BIN?{executablePath:process.env.CHROMIUM_BIN}:{}),args:['--no-sandbox']});
try {
 const page=await browser.newPage({viewport:{width:393,height:852}});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(base+'/region.html?area=brain');
 await page.locator('#cards .brainRow').first().waitFor();
 const direct=await page.locator('#cards > a.brainRow').evaluateAll(a=>a.map(x=>x.getAttribute('href')));
 assert.deepEqual(direct.slice(0,2),['brain-oncology247.html','brain.html?set=multiplanar']);
 const urls=await page.locator('#cards a.brainRow').evaluateAll(a=>a.map(x=>x.getAttribute('href')));
 assert.equal(new Set(urls).size,urls.length);assert.ok(urls.includes('neurofibromatosis.html'));
 const rows=await page.locator('#cards > a.brainRow, #cards > details > summary').count();
 assert.equal(rows,12);assert.ok(direct.includes('region.html?area=orbits'));
 const icons=await page.locator('#cards > a.brainRow img, #cards > details > summary img').evaluateAll(a=>a.map(x=>x.src));
 assert.equal(new Set(icons).size,12);assert.ok(icons.every(x=>x.startsWith('data:image/svg+xml,')));
 await page.locator('#moduleSearch').fill('Опухоли');
 assert.ok(await page.locator('#cards a[href="brain-mimics331.html"]').isVisible());
 await page.locator('#moduleSearch').fill('');await page.locator('#cards > a').first().click();
 await page.waitForFunction(()=>document.documentElement.dataset.nav327==='ready');
 assert.equal(await page.locator('#quick332 [data-nav-group]').count(),12);
 for(const width of [320,360,393,768]){
   await page.setViewportSize({width,height:852});
   for(const group of await page.locator('#quick332 [data-nav-group]').all()){
     await group.locator('summary').click();
     assert.equal(await page.locator('#quick332 details[open]').count(),1);
     assert.ok(await group.locator('.navStartChoices').isVisible());
     assert.ok(await page.locator('#quick332').evaluate(el=>el.scrollWidth<=el.clientWidth));
   }
   await page.locator('#quick332 details[open] > summary').click();
 }
 await page.setViewportSize({width:393,height:852});
 const presets={deep:['loc','deep'],uniform:['enhance','uniform'],openring:['enhance','open_ring'],noenhance:['enhance','none'],csf:['structure','csf'],blood:['blood','suspected'],vessels:['vessels','yes']};
 for(const [id,[field,value]] of Object.entries(presets)){
   await page.locator('[data-start="'+id+'"]').locator('xpath=ancestor::details[1]/summary').click();
   await page.locator('[data-start="'+id+'"]').click();
   assert.equal(new URL(page.url()).searchParams.get('n_'+field),value);
   assert.ok(await page.locator('#output327').isVisible());
 }
 await page.goto(base+'/brain-oncology247.html?n_enhance=ring');
 await page.waitForFunction(()=>document.documentElement.dataset.nav327==='ready');
 assert.equal(await page.locator('#field327-enhance').inputValue(),'ring');
 await page.locator('#results327 article').first().waitFor();
 const compare=page.locator('#results327 article').first().getByRole('button',{name:/Снимки и сравнение|Признаки и сравнение/});
 await compare.click();
 assert.ok(await page.locator('#compare327').isVisible());
 await page.locator('#closeCompare327').click();
 await page.locator('#compare327').waitFor({state:'hidden'});
 assert.equal(await page.locator('#field327-enhance').inputValue(),'ring');
 assert.deepEqual(errors,[]);
 console.log('PASS: menu, 12 unique icons, search, 7 presets, direct link, comparison and return; '+urls.length+' menu routes');
} finally{await browser.close();}
