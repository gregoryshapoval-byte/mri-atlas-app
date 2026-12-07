import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../build/runtime-assets');
const read=name=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8'));
const anatomy=read('pelvic-nodes.json');
for(const [module,tracks] of Object.entries(anatomy)){
  const {series}=read(module+'-data.json');
  for(const [id,items] of Object.entries(tracks)){
    const frames=new Map(series.find(entry=>entry.id===id).frames.map(frame=>[frame.sourceFrame,frame]));
    for(const [group,side,keys] of items){
      assert(['R','L','M'].includes(side),group);
      let last=0;
      const ringLengths=keys[0][1].map(ring=>ring.length);
      for(const [index,rings] of keys){
        const frame=frames.get(index);
        assert(frame&&index>last, id+' '+index);
        assert.deepEqual(rings.map(ring=>ring.length),ringLengths);
        for(const [x,y] of rings.flat())assert(x>=0&&y>=0&&x<frame.width&&y<frame.height);
        last=index;
      }
    }
  }
}
const upper=new Set(anatomy['abdomen-pelvis-ct']['2-contraste_'].map(([group])=>group));
for(const id of ['common','inferiorMesenteric','paraaortic','paracaval','interaortocaval'])assert(upper.has(id));
console.log('PASS pelvic nodal contours, source frame bindings and CT coverage');
if(!process.env.PLAYWRIGHT_IMPORT)process.exit(0);

const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT);
const browser=await chromium.launch();
const origin='https://appassets.androidplatform.net';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
try{
 for(const width of [320,393,1280]){
  const context=await browser.newContext({viewport:{width,height:850}});
  await context.route('**/*',async route=>{
    const u=new URL(route.request().url());
    if(u.origin!==origin)return route.abort();
    const file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
    if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404,body:''});
    await route.fulfill({contentType:types[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});
  });
  const page=await context.newPage(), errors=[];
  page.setDefaultTimeout(7500);
  page.on('pageerror',e=>errors.push(e.message));
  const go=url=>page.goto(origin+'/'+url,{waitUntil:'domcontentloaded'});
  const fields=page.locator('.pelvicNodesOverlay path');
  const unique=()=>fields.evaluateAll(paths=>[...new Set(paths.map(p=>p.dataset.nodalGroup))].sort());
  const slider=page.getByLabel('Номер кадра',{exact:true});

  for(const [sex,id,number] of [['male','312-contraste_',10],['female','629-contraste_',9]]){
   await go(sex+'-pelvis-mri.html?nodes=esgar&series='+id+'&frame='+number);
   await fields.first().waitFor();
   assert.deepEqual(await unique(),['internal','obturator']);
   assert.equal(await slider.inputValue(),String(number-1));
   assert(await fields.first().getAttribute('d'));
   const before=await fields.first().getAttribute('d');
   await page.locator('.stage').dispatchEvent('wheel',{ctrlKey:true,deltaY:-300});
   const after=await fields.first().getAttribute('d');
   assert.notEqual(before,after,'zoom must transform the overlay');
   await page.getByRole('button',{name:sex==='female'?'Точки + поля':'Только точки',exact:true}).click();
   assert.deepEqual(await unique(),['internal','obturator']);
   await page.getByRole('button',{name:'Все группы',exact:true}).click();
   const groups=await unique();
   for(const group of ['mesorectal','external','obturator','internal'])assert(groups.includes(group),group);
   const ring=await page.locator('.pelvicNodesOverlay [data-nodal-group=mesorectal]').getAttribute('d');
   assert.equal((ring.match(/M/g)||[]).length,2,'rectal lumen is cut out');
   await page.getByLabel('Сторона лимфатических зон').selectOption('R');
   assert.equal(await page.locator('.pelvicNodesOverlay [data-side=L]').count(),0);
   await page.getByRole('button',{name:'Зоны лимфоузлов',exact:true}).click();
   assert.equal(await fields.count(),0);
   await page.getByRole('button',{name:'Зоны лимфоузлов',exact:true}).click();
   await fields.first().waitFor();
   await slider.evaluate(input=>{input.value=input.max;input.dispatchEvent(new Event('input'));});
   await fields.first().waitFor({state:'detached'});
   assert((await page.locator('.pelvicNodesStatus').textContent()).includes('нет разметки'));
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  }
  await go('abdomen-pelvis-ct.html?nodes=all&series=2-contraste_&frame=47');
  await fields.first().waitFor();
  assert.equal(await slider.inputValue(),'46');
  for(const group of ['paraaortic','paracaval','interaortocaval','inferiorMesenteric'])assert((await unique()).includes(group),group);
  await go('rectal-cancer.html');
  assert.equal(await page.locator('.pelvicNodalLinks a[href*="nodes=esgar"]').count(),2);
  assert.deepEqual(errors,[]);
  console.log('PASS',width,'px · nodal layer, zoom, laterality, ESGAR and CT routes');
  await context.close();
 }
}finally{await browser.close()}
