import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');const chromium=pw.chromium||pw.default.chromium;
const browser=await chromium.launch({...(process.env.CHROMIUM_BIN?{executablePath:process.env.CHROMIUM_BIN}:{}),args:['--no-sandbox']});
const base=process.env.ATLAS_TEST_URL||'http://localhost:8765';
try{
 const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 for(const width of [320,360,393,768]){
  await p.setViewportSize({width,height:852});await p.goto(base+'/brain-nav-anatomy.html');
  await p.locator('#regions button').first().waitFor();assert.equal(await p.locator('#regions button').count(),20);
  await p.locator('[data-region="pons"]').click();await p.locator('#results a').first().waitFor();
  const all=await p.locator('#results a').count();
  await p.locator('[data-pattern="flair"]').click();const one=await p.locator('#results a').count();assert.ok(one<all);
  await p.locator('[data-pattern="enhance"]').click();assert.ok(await p.locator('#results a').count()>one);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.reload();assert.equal(await p.locator('#patterns button[aria-pressed="true"]').count(),2);
  const url=await p.locator('#normal a').first().getAttribute('href');assert.ok(url.includes('navRegion=pons'));
  await p.locator('#normal a').first().click();await p.getByText('К подбору по локализации',{exact:false}).waitFor();
  await p.getByText('К подбору по локализации',{exact:false}).click();
  assert.equal(await p.locator('#patterns button[aria-pressed="true"]').count(),2);
  await p.locator('#clear').click();assert.equal(await p.locator('#results a').count(),all);
  await p.locator('#reset').click();assert.ok(await p.locator('#result-panel').isHidden());
 }
 assert.deepEqual(errors,[]);
 console.log('PASS: anatomy navigator at 4 widths, multi-select, reload, 3D T1 return and reset.');
}finally{await browser.close();}
