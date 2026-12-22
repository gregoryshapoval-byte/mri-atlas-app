import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const repo=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const root=path.join(repo,'build/runtime-assets');
const asset=name=>path.join(root,name);
const json=name=>JSON.parse(fs.readFileSync(asset(name),'utf8'));
const {femaleLandmarks,femaleLandmarkUrl}=await import(asset('female-pelvis-landmarks.js'));
const {assessOvary}=await import(asset('ovary280-score.js'));
const {searchEntries}=await import(asset('search252-data.js'));
const {prepare,search}=await import(asset('search252-core.js'));
const {ovarianCases}=await import(asset('ovary280-data.js'));
const {uterineCases}=await import(asset('uterine281-data.js'));
const {cases:endometriosisCases}=await import(asset('endometriosis-cases-data.js'));
const {cysts,tracks}=await import(asset('female-pelvis-clinical-data.js'));
const {media}=await import(asset('female-pelvis-clinical-media.js'));
const clinicalIds=Object.entries(tracks).flatMap(([id, section])=>section.cases.map(([caseId])=>id+'-'+caseId));
assert.deepEqual(Object.keys(media).sort(), [...cysts.map(c=>c.id), ...clinicalIds].sort());
for(const [id, example] of Object.entries(media)){
  assert(fs.statSync(asset(example.image)).size > 0, id);
  assert.equal(new URL(example.licenseUrl).hostname, 'creativecommons.org', id);
  assert.equal(example.kind, id==='mullerian' ? 'US' : 'MRI', id);
}

const ovary={context:'routine',adequate:'yes',origin:'adnexal',implants:'yes'};
assert.equal(assessOvary({...ovary,pattern:'phys'}).score,null);
assert.equal(assessOvary({...ovary,pattern:'solid'}).score,5);
assert.equal(assessOvary({...ovary,pattern:'phys',implants:'no',menopause:'pre',size:'le3'}).score,1);
assert.equal(assessOvary({...ovary,pattern:'simple',origin:'other'}).score,null);
assert.equal(assessOvary({...ovary,pattern:'simple',adequate:'no'}).score,0);
assert.equal(assessOvary({...ovary,pattern:'solid',implants:'no',kinetics:'earlyLow'}).score,4);

const {series}=json('female-pelvis-mri-data.json');
const labels=json('female-pelvis-mri-labels.json').slices;
const extras=json('female-pelvis-mri-anatomy162.json').seriesSlices;
const index=prepare(searchEntries);
for(const c of ovarianCases)assert(index.some(row=>row.url==='orads-mri.html?ovcase='+c.id),c.id);
for(const c of uterineCases){
  const file=c.organ==='cervical'?'cervical-cancer':'endometrial-cancer';
  assert(index.some(row=>row.url===file+'.html?ucase281='+c.id),c.id);
}
for(const [key,[,id,sourceFrame,structure]] of Object.entries(femaleLandmarks)){
  const frame=series.find(s=>s.id===id).frames.find(f=>f.sourceFrame===sourceFrame);
  const extra=extras[id]?.[frame.annotation];
  const points=[...labels[frame.annotation].points.filter(p=>!extra?.suppress?.includes(p.structure)),...extra?.points??[]];
  assert(points.some(p=>p.structure===structure),key);
  assert(index.some(row=>row.url===femaleLandmarkUrl(key)),key);
}
for(const [query,url] of [
  ['КМС',femaleLandmarkUrl('usl')],
  ['яичники',femaleLandmarkUrl('ovaries')],
  ['параметрий',femaleLandmarkUrl('parametrium')],
  ['миома','fibroids.html'],
  ['миомы','fibroids.html'],
  ['пролапс','pelvic-prolapse.html'],
  ['синдром MRKH','mullerian-anomalies.html'],
  ['FIGO 2023','endometrial-cancer.html'],
  ['O-RADS','orads-mri.html'],
]){
  assert.equal(search(index,query)[0]?.url,url,query);
}
console.log('PASS O-RADS guard, 19 anatomy destinations and search aliases');

if(!process.env.PLAYWRIGHT_IMPORT)process.exit(0);
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT);
const origin='https://appassets.androidplatform.net';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});

try {
  for(const width of [320,393,1280]){
    const context=await browser.newContext({viewport:{width,height:852}});
    await context.route('**/*',async route=>{
      const url=new URL(route.request().url());
      if(url.origin!==origin)return route.abort();
      const file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
      if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404,body:''});
      await route.fulfill({contentType:mime[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});
    });
    const page=await context.newPage();
    page.setDefaultTimeout(7000);
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    const open=url=>page.goto(origin+'/'+url,{waitUntil:'domcontentloaded'});
    await open('region.html?area=female-pelvis');
    const menuLink=page.locator('a.brainRow');
    await menuLink.first().waitFor({state:'visible'});
    assert.equal(await menuLink.count(),29);
    assert.equal(await page.locator('a.brainRow[href="female-pelvis-clinical.html?pelvisOrigin=female#cysts"]').count(),1);
    await page.locator('summary').getByText('Влагалище, тазовое дно и промежность',{exact:true}).click();
    assert(await page.getByText('Перианальная анатомия · мужская серия для сравнения',{exact:true}).isVisible());
    await page.locator("summary").getByText("Свищи",{exact:true}).click();
    await page.locator('a[href="perianal-mri.html?fistula=parks-1&pelvisOrigin=female"]').click();
    await page.locator('a[href="region.html?area=female-pelvis"]').first().waitFor();
    await open('perianal-cases.html?pelvisOrigin=female&case252=vo-low#cases');
    await page.locator('#realCase a[href*="clinicalCase=vo-low"][href*="pelvisOrigin=female"]').waitFor();
    await open('rectal-post-treatment.html?pelvisOrigin=female&scenario=postoperative');
    await page.getByText('С чего начать оценку',{exact:true}).click();
    await page.locator('.rectal-scenario-note a[href="presacral-masses.html?pelvisOrigin=female#presacralCases"]').waitFor();
    await open('female-pelvis-mri.html');
    const seriesSelect=page.getByLabel('Выбор серии',{exact:true});
    const slider=page.getByLabel('Номер кадра',{exact:true});
    await seriesSelect.waitFor();
    assert.equal(await seriesSelect.inputValue(),'630-contraste_');
    assert.equal(await slider.inputValue(),'9');
    await seriesSelect.selectOption('629-contraste_');
    assert.equal(await slider.inputValue(),'4');
    await page.locator('.panel .next').click();
    await seriesSelect.selectOption('631-contraste_');
    assert.equal(await slider.inputValue(),'7');
    await seriesSelect.selectOption('629-contraste_');
    assert.equal(await slider.inputValue(),'5');
    await page.locator('#compare').check();
    assert.equal(await seriesSelect.nth(1).inputValue(),'629-contraste_t1');
    await page.locator('#link').check();
    await page.locator('.panel .next').first().click();
    assert.equal(await slider.nth(1).inputValue(),await slider.nth(0).inputValue());
    await seriesSelect.nth(1).selectOption('631-contraste_');
    assert(await page.locator('#link').isDisabled());
    assert((await page.locator('#pairStatus').textContent()).includes('независимо'));
    await page.locator('#compare').uncheck();
    await page.locator('#landmarkButton').click();
    await page.getByRole('button',{name:'Эндометрий',exact:true}).click();
    assert.equal(await seriesSelect.inputValue(),'630-contraste_');
    assert.equal(await slider.inputValue(),'11');
    for(const [key,[,id,frame,structure]] of Object.entries(femaleLandmarks)){
      await open(femaleLandmarkUrl(key));
      await page.locator('.panel [data-structure="'+structure+'"]').first().waitFor({state:'attached'});
      assert.equal(await seriesSelect.inputValue(),id,key);
      const frames=series.find(s=>s.id===id).frames;
      assert.equal(await slider.inputValue(),String(frames.findIndex(f=>f.sourceFrame===frame)),key);
    }
    await open('orads-mri.html');
    for(const [key,value] of Object.entries({...ovary,pattern:'phys'})) {
      await page.locator('#ovScore select[name="'+key+'"]').selectOption(value);
    }
    assert.equal(await page.locator('#ovResult').getAttribute('data-score'),'');
    await page.locator('#ovScore select[name="pattern"]').selectOption('solid');
    assert.equal(await page.locator('#ovResult').getAttribute('data-score'),'5');

    async function verifyCard(card,id){
      const result=await card.evaluate(async (node,caseId)=>{
        const scheme=node.querySelector('[data-case-scheme="'+caseId+'"]');
        if(!scheme?.querySelector('svg'))return false;
        const images=[...node.querySelectorAll('img')];
        if(!images.length || !images.every(i=>i.compareDocumentPosition(scheme)&Node.DOCUMENT_POSITION_FOLLOWING))return false;
        for(const image of images){image.loading='eager';await image.decode();}
        return true;
      },id);
      assert(result,id);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,id);
    }
    await open('female-pelvis-clinical.html#skene');
    await page.locator('#cyst-image [data-case-scheme="skene"]').waitFor();
    async function verifyClinicalCard(card,id){
      await verifyCard(card,id);
      const photo=card.locator('.clinical-image');
      assert.equal(await photo.locator('img').getAttribute('src'),media[id].image,id);
      assert.equal(await photo.locator('figcaption a').first().getAttribute('href'),media[id].url,id);
      assert.equal(await card.locator('.clinical-image + [data-case-scheme]').getAttribute('data-case-scheme'),id);
      assert.deepEqual(await photo.locator('img').evaluate(img=>[img.naturalWidth,img.naturalHeight]),
        [media[id].width,media[id].height],id);
    }
    for(const {id} of cysts){
      await page.locator('#vBack').click();
      const button=page.locator('[data-cyst="'+id+'"]');
      await button.click();
      assert.equal(await button.getAttribute('aria-pressed'),'true',id);
      const card=page.locator('#cyst-image'),viewer=card.locator('.ec8-viewer').first();
      assert.equal(await card.locator('[data-case-scheme]').first().getAttribute('data-case-scheme'),id);
      await viewer.locator('.ec8-choices button').last().click();
      const image=viewer.locator('.ec8-stage img');
      await image.evaluate(im=>im.decode());
      assert.equal(await image.getAttribute('src'),media[id].image,id);
      assert.deepEqual(await image.evaluate(im=>[im.naturalWidth,im.naturalHeight]),[media[id].width,media[id].height],id);
      assert.equal(await viewer.locator('.ec8-caption a').first().getAttribute('href'),media[id].url,id);
    }
    for(const id of clinicalIds)await verifyClinicalCard(page.locator('#'+id),id);

    for(const c of ovarianCases){
      await open('orads-mri.html?ovcase='+c.id);
      const card=page.locator('#ov-'+c.id+' details[open]');
      await card.waitFor();
      await verifyCard(card,c.id);
    }
    for(const c of uterineCases){
      const name=c.organ==='cervical'?'cervical-cancer':'endometrial-cancer';
      await open(name+'.html?ucase281='+c.id);
      if(c.organ==='endometrial'||c.organ==='cervical'){
        const card=page.locator('#u281-'+c.id);
        await card.locator('.ec8-viewer').first().waitFor();
        assert(await card.locator('svg').count(),c.id);
        for(let i=0;i<c.panels.length;i++){
          await card.locator('.ec8-viewer').first().locator('.ec8-choices button').nth(i).click();
          await card.locator('.ec8-viewer').first().locator('.ec8-stage img').evaluate(img=>img.decode());
          assert.equal(await card.locator('.ec8-viewer').first().getAttribute('data-frame'),String(i));
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,c.id);
        }
      }else{
        const card=page.locator('#u281-'+c.id+' details[open]');
        await card.waitFor();
        await verifyCard(card,c.id);
      }
    }
    await open('endometriosis.html?case252=usl&tab252=cases');
    await page.locator('#realCase [data-case-scheme="usl"]').waitFor();
    const caseSelect=page.locator('#caseSelect');
    await caseSelect.waitFor();
    for(const c of endometriosisCases){
      await caseSelect.selectOption(c.id);
      await verifyCard(page.locator('#realCase'),c.id);
    }
    await page.locator('#realCase .caseFeature').click();
    await page.locator('#featureFigure').waitFor();
    assert.deepEqual(errors,[]);
    console.log('PASS',width,'px · 72 offline galleries, navigation, overlays and O-RADS form');
    await context.close();
  }
} finally {await browser.close();}
