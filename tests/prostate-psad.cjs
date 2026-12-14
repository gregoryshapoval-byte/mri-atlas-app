const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});
 try{
 const root='runtime-overrides/380/';
 const html=fs.readFileSync(root+'prostate-cancer.html','utf8');
 assert.match(html,/src="prostate-psad.js"/);
 for(const width of [320,393,852]){
  const p=await browser.newPage({viewport:{width,height:width===852?393:852}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  if(process.argv[2]&&width===393)await p.goto(pathToFileURL(process.argv[2]).href);
  else{
   await p.setContent('<meta charset="utf-8">'+html.match(/<details id="primaryVolume">.*?<\/details>/)[0]+'<a id="psadJump">ПСА</a>');
   await p.addStyleTag({path:root+'prostate-primary-stage4.css'});
   await p.addScriptTag({path:root+'prostate-psad.js'});
   await p.click('#psadJump');
  }
  const el=id=>p.locator('#pd-'+id);
  await el('example').click();
  assert.match(await el('result').innerText(),/0,150/);
  assert.equal(await el('report').innerText(),'Объём предстательной железы 40,0 мл. Общий ПСА 6 нг/мл. Плотность ПСА 0,150 нг/мл/см³.');
  assert.equal(await p.locator('.hit').innerText(),'29%');
  assert.equal(await p.locator(".hit").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(130, 231, 208)");
  if(process.env.PREVIEW&&width===393)await p.screenshot({path:'/tmp/psad.png',fullPage:true});
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await el('volume').fill('40,0');
  for(const [psa,col] of [['3,999',0],['4',1],['5.999',1],['6',2],['8',2],['8.001',3]]){
   await el('psa').fill(psa);
   for(let i=0;i<3;i++){
    await el('score').selectOption(String(i));
    assert.equal(await p.locator('.hit').innerText(),[[3,7,8,18],[4,13,29,29],[31,54,69,77]][i][col]+'%');
   }
  }
  for(const invalid of ['0','-1','1,2.4','<0,1','']){
   await el('volume').fill(invalid);assert.equal(await p.locator('.hit').count(),0);
   assert(await el('text').isHidden());
  }
  await el('calc').click();
  for(const [id,value] of Object.entries({ap:'40',tr:'50',cc:'50',psa:'7,8'}))await el(id).fill(value);
  assert.equal(await el('ml').innerText(),'52,0');
  assert.equal(await el('report').innerText(),'Объём предстательной железы 52,0 мл. Общий ПСА 7,8 нг/мл. Плотность ПСА 0,150 нг/мл/см³.');
  assert.match(await el('result').innerText(),/0,150/);
  assert.equal(await p.locator('.hit').innerText(),'69%');
  await el('clear').click();
  assert.equal(await el('report').textContent(),'');
  assert.deepEqual(errors,[]);
  console.log(width,'OK');await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
