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
  console.log('PASS 13 filtered search journeys, back navigation and 4 wrist widths');
}
