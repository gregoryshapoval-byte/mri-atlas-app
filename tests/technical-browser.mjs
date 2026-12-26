import assert from 'node:assert/strict';

export async function technicalBrowser(page, base) {
  const home=base+'index.html';
  const query=page.locator('#areaSearch');
  const area=page.locator('#searchArea252');
  const first=page.locator('.searchCard252 a').first();
  await page.goto(home);
  for (const [q,scope,target] of [
    ['тарзальный канал','Голеностоп и стопа','ankle-impingement.html?case274=tibial#shot-4'],
    ['нерв Бакстера','Голеностоп и стопа','ankle-impingement.html?case274=baxter#shot-3'],
    ['передний тарзальный канал','Голеностоп и стопа','foot-nerves.html#topic271-deep-fibular'],
    ['мералгия','Тазобедренный сустав','hip-nerves.html#topic271-meralgia'],
    ['кубитальный канал','Локтевой сустав','elbow-nerves.html?guide419=topic271-cubital#topic271-cubital'],
    ['синдром круглого пронатора','Локтевой сустав','elbow-nerves.html#topic271-pronator'],
    ['задний межкостный нерв','Локтевой сустав','elbow-nerves.html?guide419=topic271-pin#topic271-pin'],
    ['киста Бейкера','Коленный сустав','knee-bursae.html?space=baker#clinicalPair'],
    ['Модик','Позвоночник','spinal-infection.html?focus252=modic&tab252=features'],
    ['Шизас','Позвоночник','schizas.html'],
    ['грыжа диска','Позвоночник','disc-nerve.html'],
    ['MRCP','Брюшная полость','biliary-mrcp.html?guide419=tab-local#tab-local'],
    ['mrEMVI','Малый таз','rectal-cancer.html?tab252=cases&case252=emvi'],
  ]) {
    await query.fill(q);
    await area.selectOption(scope);
    const primary=q==='киста Бейкера'?'knee-navigator.html#case=spaces-0':target;
    assert.equal(await first.getAttribute('href'),primary,q);
    // Keep checking the full comparison alongside the new shortcut to the same case.
    const link=primary===target?first:page.locator('.searchCard252 a').nth(1);
    assert.equal(await link.getAttribute('href'),target,q);
    await link.click();
    await page.waitForURL(base+target,{waitUntil:'domcontentloaded'});
    if (target.includes('#')) {
      const hash=target.slice(target.indexOf('#'));
      await page.waitForFunction(selector=>{
        const el=document.querySelector(selector.startsWith('#topic271-') ? selector+' h3' : selector);
        return el && el.getBoundingClientRect().top<innerHeight && el.getBoundingClientRect().bottom>0;
      },hash,{timeout:6000});
      if(hash.startsWith('#shot-')) await page.locator(hash+' img').first().evaluate(im=>im.decode());
      if(hash==='#clinicalPair'){
        assert.match(await page.locator('#clinicalPair option:checked').first().textContent(),/Бейкера/);
        await page.locator('#clinicalPair img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
      }
    }
    if(q==='Модик') await page.locator('#features:visible [data-feature="modic"][aria-pressed="true"]').waitFor({timeout:5000});
    if(q==='mrEMVI') {
      await page.locator('#caseSelect:visible, .intro14[aria-expanded=false]:visible').first().waitFor();
      if(!await page.locator('#caseSelect').isVisible())await page.locator('.intro14[aria-expanded=false]:visible').click();
      await page.locator('#caseSelect:visible').waitFor({timeout:5000});
      assert.equal(await page.locator('#caseSelect').inputValue(),'emvi');
    }
    await page.goBack();
    await first.waitFor();
    assert.equal(await query.inputValue(),q);
    assert.equal(await area.inputValue(),scope);
    assert.equal(await first.getAttribute('href'),primary);
    assert.equal(await link.getAttribute('href'),target);
    await area.selectOption('');
  }
  await page.goto(base+'wrist-cartilage-atlas.html');
  const before=page.viewportSize();
  for(const width of [320,360,390,412]){
    await page.setViewportSize({width,height:810});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
    assert.equal(await page.locator('.comparison-scroll table').count(),2);
    assert(await page.locator('.comparison-scroll').evaluateAll(nodes=>nodes.every(n=>n.getBoundingClientRect().right<=innerWidth)));
  }
  await page.setViewportSize(before);
  await abdominalLayers(page,base);
  console.log('PASS 13 filtered search journeys, back navigation and 4 wrist widths');
}

// Exercise the native T2 layers in Chromium. The retired canvas mock expected
// a single circle and a synthetic three-plane intersection on every slice.
export async function abdominalLayers(page,base){
  await page.goto(base+'abdomen-mri.html?layers=spaces&space262=right-subphrenic');
  await page.locator('.layerStrip').waitFor();
  const totals=await page.evaluate(async()=>{
    const {masks}=await import(new URL('space-masks22.js',location.href).href);
    const {catalog}=await import(new URL('space-geometry.js',location.href).href);
    const q=s=>document.querySelector(s),pos=()=>Number(q('#pos').value);
    const check=(ok,id)=>{if(!ok)throw Error('Abdominal layers '+id)};
    const legend=()=>q('.layerLegend').textContent;
    const frame=()=>q('#view').toDataURL();
    const eye=q('.layerStrip > button:last-of-type');
    for(const [id,[anchor]] of Object.entries(masks.abd)){
      q('.layerStrip button').click();
      const select=q('.layerDialog select');select.value=id;select.dispatchEvent(new Event('change'));
      q('.layerDialog .layerJump').click();
      check(pos()===anchor[0]&&legend().includes(catalog.get(id).name),id);
      const marked=frame();
      eye.click();check(frame()!==marked,id+' hide');
      eye.click();check(frame()===marked,id+' restore');
      q('#next').click();q('#prev').click();check(frame()===marked,id+' return');
      q('#t1').click();check(legend()==='Разметка на T2',id+' T1');
      q('#t2').click();
    }
    eye.click();
    let marks=0;
    for(const [i,[t1,t2]] of [[0,5],[4,9],[6,10],[8,12],[11,15],[14,18],[20,21]].entries()){
      const level=q('#level');
      const ctx=q('#view').getContext('2d'),arc=ctx.arc,points=[],numbers=[];
      ctx.arc=function(x,y,r,...args){
        if(r===3.5||r===4.5)points.push([x,y,r]);
        if(r===5.6)numbers.push([x,y,r]);
        return arc.call(this,x,y,r,...args);
      };
      try{level.value=String(i);level.dispatchEvent(new Event('change'))}finally{ctx.arc=arc}
      const original=frame();
      check(pos()===t2,'level '+i);
      check(numbers.length===points.length&&numbers.length>0,'point labels '+i);
      for(const [x,y,r] of numbers)for(const [u,v,d] of points)
        check(Math.hypot(x-u,y-v)>r+d,'overlapping point label '+i);
      marks+=points.length;
      q('#mask').click();check(frame()!==original,'hide points '+i);
      q('#mask').click();check(frame()===original,'show points '+i);
      q('#t1').click();check(pos()===t1,'level T1 '+i);
      q('#t2').click();check(pos()===t2&&frame()===original,'level T2 '+i);
    }
    return [Object.keys(masks.abd).length,marks];
  });
  assert.deepEqual(totals,[23,25]);
}
