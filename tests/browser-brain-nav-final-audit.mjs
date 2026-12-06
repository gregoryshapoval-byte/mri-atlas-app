import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');const chromium=pw.chromium||pw.default.chromium;
const browser=await chromium.launch({...(process.env.CHROMIUM_BIN?{executablePath:process.env.CHROMIUM_BIN}:{}),args:['--no-sandbox']});
const base=process.env.ATLAS_TEST_URL||'http://localhost:8765';
try{
 const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 for(const width of [320,360,393,768]){
  await p.setViewportSize({width,height:852});await p.goto(base+'/brain-nav-anatomy.html');
  await p.locator('#region-search').fill('синусы');assert.equal(await p.locator('#regions button:visible').count(),1);
  await p.locator('[data-region="vessels"]').click();assert.equal(await p.locator('#region-picker').getAttribute('open'),null);
  await p.locator('#material-filter').selectOption('compare');assert.ok(await p.locator('[data-compare-key]').count()>=14);
  await p.locator('#material-search').fill('аневризма');assert.ok(await p.locator('#results .case').count()>=1);
  await p.locator('#material-search').fill('zz-no-material-zz');assert.ok(await p.locator('#empty-results').isVisible());
  await p.locator('#material-search').fill('');await p.locator('#material-filter').selectOption('all');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.locator('#reset').click();assert.ok(await p.locator('#region-picker').getAttribute('open')!==null);
 }
 assert.deepEqual(errors,[]);console.log('PASS: narrowed region search, collapse, material filters, empty message, reset, no horizontal overflow.');
}finally{await browser.close();}
