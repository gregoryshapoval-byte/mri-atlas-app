import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const playwright = await import(process.env.PLAYWRIGHT_IMPORT ?? 'playwright');
const {chromium} = playwright.default ?? playwright;
const assets = fileURLToPath(new URL('../build/runtime-assets/', import.meta.url));
const origin = 'https://appassets.androidplatform.net';
const web = origin + '/assets/';
const types = {
 '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
 '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
 '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml',
};
const browser = await chromium.launch({
 executablePath: process.env.CHROMIUM_PATH,
 args: ['--disable-gpu', '--disable-software-rasterizer', '--use-gl=disabled'],
});
const page = await browser.newPage();
page.setDefaultTimeout(7500);
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await page.route('**/*', async route => {
 const url = new URL(route.request().url());
 if (!url.href.startsWith(web)) return route.abort();
 const file = resolve(assets, decodeURIComponent(url.pathname.slice('/assets/'.length)));
 if (!file.startsWith(resolve(assets) + sep)) return route.abort();
 let body;
 try {
  body = await readFile(file);
 } catch (error) {
  errors.push(url.pathname + ': ' + error.message);
  return route.fulfill({status: 404});
 }
 await route.fulfill({body, contentType: types[extname(file)] ?? 'application/octet-stream'});
});
const open = path => page.goto(web + path);
const params = () => new URL(page.url()).searchParams;
const variant = () => page.locator('#trainingVariant');
const slice = () => page.locator('#viewers .slice').first();
const model = () => page.locator('.trainingOverlay').first();
const selectModel = async (type, choice) => {
 await page.locator('.trainingSelect').selectOption(type);
 if (choice) await variant().selectOption(choice);
 await model().waitFor();
 assert.equal(await model().getAttribute('data-variant'),choice ?? await variant().inputValue());
};
const mark = async (direction = 1) => {
 await slice().evaluate((element,delta) => {
  element.value = String(Number(element.value) + delta);
  element.dispatchEvent(new Event('input',{bubbles:true}));
 },direction);
};
const anchors = [
 ['К снимкам','fistulaExamples'],
 ['К схеме','fistulaDiagram'],
 ['К описанию','fistulaWorkedReport'],
];

try {
 for (const [width,height] of [[320,740],[393,852],[852,393]]) {
  await page.setViewportSize({width,height});
  for (const originSide of ['male','female']) {
   await open('region.html?area='+originSide+'-pelvis');
   const href = prefix => prefix + '&pelvisOrigin=' + originSide;
   const modelLink = page.locator(`#cards a[href="${href('perianal-mri.html?fistula=parks-1')}"]`);
   const casesLink = page.locator(`#cards a[href="perianal-cases.html?pelvisOrigin=${originSide}#cases"]`);
   const followupLink = page.locator(`#cards a[href="perianal-cases.html?pelvisOrigin=${originSide}#followup"]`);
   assert.equal(await casesLink.count(),1);
   assert.equal(await followupLink.count(),1);
   await modelLink.evaluate(n=>{for(let p=n.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true});
   await modelLink.click();
   await model().waitFor();
   const stage = page.locator('#viewers .stage').first();
   const frame = await stage.boundingBox();
   assert(frame.y < height * .6,'first model frame is visible early');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
   const layout = () => page.evaluate(() => {
    const rect=document.querySelector('#viewers .stage').getBoundingClientRect();
    return [window.scrollY,rect.top,rect.height];
   });
   const firstLayout = await layout();
   await mark();
   assert.deepEqual(await layout(), firstLayout,'switching the caption keeps the frame still');
   const untouched = await slice().inputValue();
   await page.locator('.trainingReturn').click();
   assert.notEqual(await slice().inputValue(),untouched);

   await selectModel('trans','vo-low');
   const low = await model().locator('.trainingPrimary').getAttribute('d');
   await selectModel('trans','vo-high');
   assert.notEqual(await model().locator('.trainingPrimary').getAttribute('d'),low);
   await page.locator('.trainingVisibility').click();
   assert.equal(await page.locator('.trainingOverlay').count(),0);
   assert.equal(await variant().inputValue(),'vo-high');
   assert.equal(await page.locator('#fistulaLesson').getAttribute('data-variant'),'vo-high');
   await page.locator('.trainingVisibility').click();
   await model().waitFor();
   await selectModel('trans','maps-26');
   assert.equal(await page.locator('#fistulaDiagram .secondaryTract').count(),1);
   await selectModel('levator');
   assert.equal(await model().getAttribute('data-variant'),'aly-5');
   await selectModel('trans','vo-high');

   for (const [label,id] of anchors) {
    await page.getByRole('link',{name:label,exact:true}).click();
    assert.equal(new URL(page.url()).hash,'#'+id);
    assert(await page.locator('#'+id).isVisible());
    assert.equal(await variant().inputValue(),'vo-high');
   }
   await page.getByRole('link',{name:'К ходу',exact:true}).click();
   assert.equal(new URL(page.url()).hash,'#fistula-model');
   assert((await stage.boundingBox()).y < height*.6);

   await mark();
   const savedFrame = await slice().inputValue();
   const savedSeries = await page.locator('#viewers .panelHead select').first().inputValue();
   await page.locator('.fistulaJumps [data-fistula-followup]').click();
   await page.locator('#followup:visible').waitFor();
   assert.equal(params().get('pelvisOrigin'),originSide);
   await page.locator('#lessonModelLink').click();
   await variant().waitFor();
   await page.waitForFunction(value=>document.querySelector('#viewers .slice')?.value===value,savedFrame);
   assert.equal(await variant().inputValue(),'vo-high');
   assert.equal(await page.locator('#viewers .panelHead select').first().inputValue(),savedSeries);

   await page.locator('.fistulaLinks a[href*="case252=vo-high"]').first().click();
   assert.equal(params().get('case252'),'vo-high');
   await page.waitForFunction(()=>document.querySelector('#caseSelect')?.value==='vo-high');
   assert.match(await page.locator('#realCase .pcHead strong').textContent(),/Высокий/);
   await page.goBack();
   await variant().waitFor();
   await page.waitForFunction(value=>document.querySelector('#viewers .slice')?.value===value,savedFrame);
   assert.equal(await variant().inputValue(),'vo-high');
  }
 }
 await open('index.html');
 await page.locator('#areaSearch').fill('высокий транссфинктерный свищ');
 await page.locator('.searchCard252:visible a').first().click();
 await page.locator('.trainingOverlay[data-variant="vo-high"]').waitFor();
 assert.equal(await variant().inputValue(),'vo-high');
 assert.deepEqual(errors,[]);
 console.log('PASS model-first fistula console, both pelvis entries, variants, context and frame return at 320/393/852 px.');
} finally { await browser.close(); }
