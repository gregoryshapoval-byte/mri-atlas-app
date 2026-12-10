import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');
const root=path.resolve(process.argv[2]||'build/runtime-assets'),origin='https://appassets.androidplatform.net';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage','--disable-setuid-sandbox']});
try{
 for(const width of [320,393,852]){
  const ctx=await browser.newContext({viewport:{width,height:844}}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await ctx.route('**/*',async route=>{const u=new URL(route.request().url());if(u.origin!==origin)return route.abort();const f=path.resolve(root,'.'+decodeURIComponent(u.pathname).replace(/^\/assets/,''));if(!f.startsWith(root+path.sep)||!fs.existsSync(f))return route.fulfill({status:404,body:''});await route.fulfill({status:200,contentType:mime[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});});
  const go=url=>page.goto(origin+'/assets/'+url),fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
  await go('index.html');const tile=page.locator('.areaCard[data-area="orbits"]');await tile.waitFor();assert.equal(await tile.count(),1);assert.ok(await tile.locator('img').evaluate(i=>i.decode().then(()=>i.naturalWidth>0)));assert(await fit());
  await tile.click();await page.waitForSelector('.brainRow');assert.equal(await page.locator('#heading').innerText(),'Орбиты');assert.equal(await page.locator('#cards > *').count(),12);
  await page.locator('#moduleSearch').fill('слезной железы');assert.equal(await page.locator('#cards a[href*="focus254=lacrimal"]').count(),1);await page.locator('#moduleSearch').fill('');
  await page.locator('a.brainRow[href="orbits-anatomy.html"]').click();
  await page.locator('.orbitOverview a').first().waitFor();assert.equal(await page.locator('.orbitOverview a').count(),3);assert(await fit());await page.locator('.orbitOverview a').first().click();
  await page.waitForSelector('.orbitalField');assert.equal(await page.locator('h1').innerText(),'Орбиты · нормальная анатомия');assert(await fit());
  await page.locator('.labelModes button[data-mode=labels]').first().click();await page.locator('.labelModes button[data-mode=points]').first().click();assert.ok(await page.locator('.orbitalField').count());await page.locator('.labelModes button[data-mode=off]').first().click();assert.equal(await page.locator('.orbitalField').count(),0);await page.locator('.labelModes button[data-mode=points]').first().click();assert.ok(await page.locator('.orbitalField').count());
  const old=await page.locator('.panel .pageCount').first().textContent();await page.locator('.panel .next').first().click();await page.waitForFunction(old=>document.querySelector('.panel .pageCount')?.textContent!==old,old);assert(await fit());
  await go('orbits-optic.html?tab254=navigator');await page.waitForSelector('#neck-navigator:not([hidden])');assert.equal(await page.locator('#neckScenario option').count(),5);
  await go('orbits-optic.html?focus254=optic-neuritis');await page.locator('#clinical-feature-optic-neuritis').waitFor({state:'attached'});
  const ref=page.locator('#clinical-feature-optic-neuritis a[href*="returnOrbit=optic-neuritis"]');assert.equal(await ref.count(),1);await go((await ref.getAttribute('href')));
  await page.waitForSelector('.panel .anatomyScene');await page.waitForSelector('nav[aria-label="Орбиты · контрольные плоскости"]');assert.equal(await page.locator('a[href="orbits-optic.html?focus254=optic-neuritis"]').count(),1);assert(await fit());
  assert.deepEqual(errors,[]);await ctx.close();console.log('PASS browser orbit '+width+' px: tile, menu, normal profile, scrolling, navigator and clinical return');
 }
}finally{await browser.close()}
