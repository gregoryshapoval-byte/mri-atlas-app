import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');const chromium=pw.chromium||pw.default.chromium;
const browser=await chromium.launch({...(process.env.CHROMIUM_BIN?{executablePath:process.env.CHROMIUM_BIN}:{}),args:['--no-sandbox']});
const base=process.env.ATLAS_TEST_URL||'http://localhost:8765';
try{
const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
for(const width of [320,360,393,768]){
 await p.setViewportSize({width,height:852});await p.goto(base+'/brain-nav-anatomy.html?region=cerebellum');
 const a=p.locator('[data-compare-key="pilocytic/pa-cerebellum"]');const b=p.locator('[data-compare-key="hemangioblastoma/hb"]');
 await a.click();assert.ok(await p.locator('#compare-open').isDisabled());await b.click();
 assert.ok(await p.locator('#compare-open').isEnabled());await p.locator('#compare-open').click();
 assert.ok(await p.locator('#compare-dialog').isVisible());assert.equal(await p.locator('#compare-images article').count(),2);
 await p.locator('#compare-sequence').selectOption('adc');
 assert.equal(await p.locator('#compare-images img').count(),2);
 await p.locator('#compare-images .compare-image-button').first().click();assert.ok(await p.locator('#compare-zoom').isVisible());await p.locator('#compare-zoom-close').click();
 assert.ok(await p.locator('#compare-dialog').evaluate(el=>el.scrollWidth<=el.clientWidth));
 await p.locator('#compare-schemes summary').click();await p.locator('#compare-scheme-grid article').first().waitFor();
 await p.locator('#compare-close').click();
 await p.reload();assert.equal(await p.locator('[data-compare-key][aria-pressed=true]').count(),2);
 await p.locator('#normal a').first().click();await p.getByText('К подбору по локализации',{exact:false}).click();
 assert.equal(await p.locator('[data-compare-key][aria-pressed=true]').count(),2);
 await p.locator('[data-compare-key="brain-metastases/met-2-00"]').click();
 assert.equal(await p.locator('[data-compare-key][aria-pressed=true]').count(),3);
 await p.locator('#compare-open').click();assert.equal(await p.locator('#compare-images article').count(),3);
 await p.locator('#compare-sequence').selectOption('adc');assert.equal(await p.locator('#compare-images img').count(),2);assert.ok(await p.locator('#compare-images').getByText('Нет отдельно подписанной панели', {exact:false}).isVisible());
 await p.locator('#compare-close').click();await p.locator('#compare-clear').click();assert.ok(await p.locator('#compare-tray').isHidden());
}
assert.deepEqual(errors,[]);console.log('PASS: selection, 2/3 columns, sequence/plane, missing panel, enlargement, return, clear, 4 viewport widths.');
}finally{await browser.close();}
