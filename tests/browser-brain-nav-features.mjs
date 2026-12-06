import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');const chromium=pw.chromium||pw.default.chromium;
const browser=await chromium.launch({...(process.env.CHROMIUM_BIN?{executablePath:process.env.CHROMIUM_BIN}:{}),args:['--no-sandbox']});
const base=process.env.ATLAS_TEST_URL||'http://localhost:8765';
try{
 const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 for(const width of [320,360,393,768]){
  await p.setViewportSize({width,height:852});await p.goto(base+'/brain-nav-anatomy.html?region=pons');
  await p.locator('#features summary').click();
  await p.locator('#feature-enhancement').selectOption('present');
  await p.locator('#feature-swan').selectOption('susceptibility');
  const result=p.locator('[data-match-group="all"]');
  await result.waitFor();assert.ok(await result.getByText('Телеангиэктазия моста · AX T2').isVisible());
  assert.ok(await p.locator('[data-match-group="unknown"]').isVisible());
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.reload();assert.equal(await p.locator('#feature-enhancement').inputValue(),'present');
  assert.equal(await p.locator('#feature-swan').inputValue(),'susceptibility');
  await p.locator('#normal a').first().click();await p.getByText('К подбору по локализации',{exact:false}).click();
  assert.equal(await p.locator('#feature-swan').inputValue(),'susceptibility');
  await p.locator('#clear-features').click();assert.ok(await p.locator('#ranked-results').isHidden());
 }
 assert.deepEqual(errors,[]);
 console.log('PASS: feature selector, explicit matching, unknown results, reset and 3D T1 state at 4 widths.');
}finally{await browser.close();}
