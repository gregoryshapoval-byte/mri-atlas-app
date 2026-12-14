// Serve runtime-overrides/380 on localhost (or pass the runtime URL).
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 try{
 for(const [width,height] of [[320,680],[393,852],[852,393]]){
 const p=await browser.newPage({viewport:{width,height}});
 p.setDefaultTimeout(2500);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('requestfailed',r=>errors.push(r.url()));
 const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const click=s=>p.locator(s).click();
 const tab=async id=>{await click('nav a[href="#'+id+'"]');await p.waitForSelector('#'+id);await check()};
 await p.goto((process.argv[2]||'http://127.0.0.1:8113/')+'prostate-station.html');
 await p.waitForSelector('#series button');
 for(const n of [3,0,1,2]){
 await p.selectOption('#example',String(n));
 const panels=p.locator('#series button');
 assert.equal(await panels.count(),n===3?5:4);
 for(let i=0;i<await panels.count();i++){
 await panels.nth(i).click();
 await p.locator('#scan').evaluate(img=>img.decode());
 if(process.env.PREVIEW&&width===393)await p.locator('.frame').screenshot({path:'/tmp/p'+n+i+'.png'});
 await click('#zoom');await check();await click('#zoom');
 }
 await click('#answer');assert.match(await p.innerText('#report'),/PI-RADS/);
 await p.locator('#quiz button').nth([0,1,2,2][n]).click();
 assert.match(await p.innerText('#feedback'),/Верно/);
 }
 await tab('maps');assert(!await p.isVisible('#heat'));
 await tab('roi');await click('#compute');
 assert.match(await p.innerText('#result'),/болюс/);
 await p.selectOption('#p2','3');await click('#compute');
 assert.match(await p.innerText('#result'),/7–8/);
 await p.selectOption('#q1','7');await p.selectOption('#q2','8');await click('#compute');
 await click('#openMaps');await p.waitForSelector('#heat');
 for(let i=0;i<5;i++){
 await p.locator('#mapNames button').nth(i).click();
 assert.doesNotMatch(await p.innerText('#legend'),/NaN|Infinity/);await check();
 }
 await click('#mapContent details:first-of-type summary');await p.locator('#low').fill('98');await click('#shared');await click('#mapNames button:first-child');
 assert.match(await p.innerText('#mask'),/TTP/);
 await click('#clear');await tab('roi');
 await p.selectOption('#task',{index:1});await click('#compute');
 assert.match(await p.innerText('#result'),/Motion/);await click('#motion');await click('#compute');
 assert(await p.isVisible('#openMaps'));await click('#motion');await tab('maps');assert(!await p.isVisible('#heat'));
 await tab('roi');await p.selectOption('#task',{index:2});await click('#compute');
 assert.match(await p.innerText('#result'),/внутри/);
 await click('#anatomy [data-i="1"]');await click('#compute');assert(await p.isVisible('#openMaps'));
 await tab('help');await click('#errors summary:first-of-type >> nth=0');await check();
 await tab('time');
 for(const id of ["peak","mean"]){
  const inside=await p.locator("#"+id+" [data-i=\"2\"]").evaluate(el=>{
   const b=el.getBBox(),v=el.ownerSVGElement.viewBox.baseVal;
   return b.x>=0&&b.y>=0&&b.x+b.width<=v.width&&b.y+b.height<=v.height;
  });
  assert(inside);
 }
 await click('#timingRegions button:nth-child(2)');
 assert.match(await p.innerText('#times'),/последней/);
 await click('#timingRegions button:first-child');
 assert.match(await p.innerText('#times'),/TTP 60 с/);
 await tab('mirror');
 assert(await p.isDisabled('#reflect'));
 await click('#lockPlane');await click('#reflect');
 assert.match(await p.innerText('#mirrorStatus'),/смещено/);
 await click('#resetPlane');
 await p.locator('#offset').fill('0');await p.locator('#angle').fill('0');
 await click('#lockPlane');await click('#reflect');
 assert.match(await p.innerText('#mirrorStatus'),/48 с/);
 assert.equal(await p.locator('#mirrorPlot polyline').count(),2);
 if(process.env.PREVIEW&&width===393)await p.screenshot({path:'/tmp/mirror.png',fullPage:true});
 await check();
 await tab('time');
 if(process.env.PREVIEW&&width===393)await p.screenshot({path:'/tmp/timing.png',fullPage:true});
 await check();
 await tab('cases');assert.equal(await p.inputValue('#example'),'2');assert.deepEqual(errors,[]);
 console.log(width,height,'OK');await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
