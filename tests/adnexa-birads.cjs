// Run after prepare_runtime.py. Set CHROME to the Chromium executable.
const assert=require('node:assert/strict')
const path=require('node:path')
const {chromium}=require('playwright')
const root=path.resolve('build/runtime-assets'),base='http://atlas.test/'
async function run(){
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
 try{
  const p=await b.newPage({viewport:{width:384,height:832}})
  p.setDefaultTimeout(4500)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.route('**/*',async r=>{
   const u=new URL(r.request().url()),file=path.resolve(root,decodeURIComponent(u.pathname.slice(1)))
   if(u.origin+'/'!==base||!file.startsWith(root+path.sep))return r.abort()
   await r.fulfill({path:file}).catch(()=>r.abort().catch(()=>{}))
  })
  p.setDefaultTimeout(7500)
  const open=uri=>p.goto(base+uri)
  const fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),p.url())
  const click=selector=>p.locator(selector).click()
  const ids=['cysts','follow-up','biopsy','cancer']
  for(const [width,height] of [[320,710],[852,393],[384,832]]){
   await p.setViewportSize({width,height})
   await open('breast-birads.html')
   assert.equal(await p.locator('[data-choice],script[src*=quiz]').count(),0)
   const photos=new Set()
   for(const i of [1,2,3,0,2,1]){
    const id=ids[i],card=p.locator('#'+id)
    await click('#biMode a[href="#'+id+'"]')
    await card.waitFor()
    assert.equal(await p.locator('.birads-case:visible').count(),1)
    assert.equal(await p.locator('#biMode [aria-current]').innerText().then(s=>s.trim().slice(-1)),String(i+2))
    photos.add(await card.locator('.bViewer img').first().evaluate(async el=>{await el.decode();return el.src}))
    await fits()
    await p.locator('.biLinks button').first().click()
    await p.locator('.biList[open]').waitFor()
    assert.ok(await p.locator('.biItems [data-example="'+id+'"]').isVisible())
    assert.equal(await p.locator('.biList').evaluate(e=>e.scrollWidth<=e.clientWidth+1),true)
    await click('.biTop button')
    await click('#'+id+' > nav [href="#'+id+'-report"]')
    await p.locator('#'+id+'-report').waitFor()
    assert.match(await p.locator('#'+id+'-report').innerText(),/Заключение/)
   }
   assert.equal(photos.size,4)
   await open('breast-mri.html?birads=3#birads')
   for(const [i,id] of ids.entries()){
    await click('#categoryChoices [data-category="'+(i+2)+'"]')
    assert.match(await p.innerText('#categoryTitle'),new RegExp('BI-RADS '+(i+2)))
    assert.equal(await p.getAttribute('#birads .biLinks a','href'),'breast-birads.html#'+id)
    await fits()
   }
   await click('#birads .biLinks a')
   await p.locator('#cancer').waitFor()
   await open('orads-mri.html')
   await p.locator('.adHome .adEntry').first().waitFor()
   assert.equal(await p.locator('.adHome .adEntry:visible').count(),4)
   await click('.adHome a[href="#ov-signs"]')
   await p.locator('.adGrid a').first().waitFor()
   assert.equal(await p.locator('.adGrid a:visible').count(),8)
   await fits()
   await click('.adGrid a[href="#ov-sign-t1"]')
   await click('#ov-matches [data-ov-id="endo"]')
   await p.locator('#ov-endo .ovStableStage').waitFor()
   assert.equal(await p.inputValue('#ovCaseSelect'),'endo')
   const toggle=s=>p.locator('#ovCases .fcStrip').getByRole('button',{name:s,exact:true}).click()
   await toggle('Отличия')
   assert.equal(await p.locator('.adPhoto:visible').count(),2)
   await fits()
   await toggle('Снимки')
   await p.locator('#ov-endo .ovStableStage').waitFor()
   await fits()
  }
  await open('orads-mri.html#ov-atlas')
  await p.fill('#ovFilter','дермоид')
  assert.equal(await p.locator('#ov-atlas .adItem:visible').count(),1)
  await click('#ov-atlas .adItem')
  await p.locator('#ov-dermoid-confirmed').waitFor()
  await p.goBack()
  await p.waitForFunction(()=>document.querySelectorAll('#ov-atlas .adItem').length===1)
  assert.equal(await p.inputValue('#ovFilter'),'дермоид')
  await p.fill('#ovFilter','')
  const entries=await p.locator('#ov-atlas .adItem').evaluateAll(ns=>ns.map(n=>n.dataset.ovId))
  assert.equal(new Set(entries).size,17)
  for(const id of entries){
   await click('#ov-atlas [data-ov-id="'+id+'"]')
   const article=p.locator('#ov-'+id)
   await article.waitFor()
   await article.locator('.ovStableStage img').first().evaluate(img=>img.decode())
   assert.equal(await p.inputValue('#ovCaseSelect'),id)
   await article.locator('.fcStrip').getByRole('button',{name:'Отличия',exact:true}).click()
   assert.equal(await p.locator('.adPhoto img').count(),2,id)
   await article.locator('.fcStrip').getByRole('button',{name:'Описание',exact:true}).click()
   assert.match(await article.locator('.fcStrip').innerText(),id==='normal-atlas'?/норма/:/Заключение/i,id)
   await fits()
   await p.goBack()
   await p.locator('#ov-atlas').waitFor()
  }
  await p.goto(base+'orads-mri.html?cat252=4#score');
  const ovScore = p.locator('#ovScore');
  const ovResult = p.locator('#ovResult');
  assert.equal(await p.locator('#ovCategory').inputValue(),'4');
  assert.equal(await ovResult.getAttribute('data-score'),'');
  await ovScore.locator('[name=context]').selectOption('acute');
  assert.equal(await ovResult.getAttribute('data-score'),'');
  assert.equal(await ovScore.locator('[name=adequate]').isVisible(),false);
  for (const [field,value] of Object.entries({context:'routine',adequate:'yes',origin:'adnexal',implants:'no',pattern:'solid',kinetics:'intermediate'})) {
   await ovScore.locator('[name='+field+']').selectOption(value);
  }
  assert.equal(await ovResult.getAttribute('data-score'),'4');
  await p.getByRole('button',{name:'Критерии категории 4'}).click();
  assert.equal(await p.locator('#ovCriterion').inputValue(),'solidIntermediate');
  const ovGuide = p.locator('#ov-guide');
  await ovGuide.getByText('Учебный пример описания и заключения',{exact:true}).click();
  assert.match(await ovGuide.locator('.ovWorked').innerText(),/O-RADS MRI 4/);
  await ovGuide.getByRole('button',{name:'Связанный МР-пример'}).click();
  await p.locator('#ov-clearcell-dce .ovStableStage img').first().evaluate(image=>image.decode());
  await p.locator('#ov-clearcell-dce').getByRole('button',{name:'Связанный критерий'}).click();
  assert.equal(await p.locator('#ovCriterion').inputValue(),'solidIntermediate');
  assert.equal(await ovResult.getAttribute('data-score'),'4');
  await ovScore.locator('[name=kinetics]').selectOption('noUterus');
  assert.equal(await ovResult.getAttribute('data-score'),'');
  await p.getByRole('button',{name:'Сравнить кривые 3–5'}).click();
  assert.equal(await p.locator('#ov-borderline[open] svg').count(),3);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);

  await p.goto(base+'breast-birads.html#follow-up')
  const listing=p.locator('.biLinks button').last()
  const directory=async()=>{await listing.click();await p.locator('.biList[open]').waitFor()}
  await directory()
  const links=await p.locator('.biItems a').evaluateAll(ns=>ns.map(n=>[n.getAttribute('href'),n.innerText.split('\n')[0]]))
  const actions=p.locator('.biItems button')
  const total=await actions.count()
  assert.ok(links.length+total>=119)
  await p.fill('.biTop input','аденоз')
  assert.ok(await p.locator('.biItems [data-example=adenosis]').isVisible())
  await click('.biItems [data-example=adenosis]')
  await p.locator('#adenosis').waitFor()
  await p.goBack()
  await p.locator('.biList[open]').waitFor()
  assert.equal(await p.inputValue('.biTop input'),'аденоз')
  await p.fill('.biTop input','')
  for(let i=0;i<total;i++){
   if(i)await directory()
   const target=actions.nth(i),file=await target.getAttribute('data-example')
   await target.click()
   if(file){
    const box=p.locator('dialog[open][aria-label="МРТ и схемы"]')
    await box.locator('.large img').evaluate(async img=>img.decode())
    assert.equal(await box.locator('.large img').getAttribute('src'),'breast-evidence/'+file)
    await box.locator('#close').click()
    await box.locator('#close').click()
   }else{
    const report=p.locator('dialog.f18[open]')
    assert.match(await report.innerText(),/Заключение/)
    await p.keyboard.press('Escape')
   }
  }
  console.log(total,'direct images and reports')
  for(const [url,name] of links){
   const u=new URL(url,base),param=k=>u.searchParams.get(k)
   await p.goto(u.href)
   const visible=async selector=>p.locator(selector).first().waitFor({state:'visible'})
   if(param('scheme')){
    await visible('#categoryExamples')
    const card=p.locator('.biradsExample').nth(+param('scheme'))
    assert.ok(name.endsWith(await card.locator('h4').innerText()),name)
    await p.waitForTimeout(100)
    assert.ok(await card.evaluate(n=>n.getBoundingClientRect().top<innerHeight&&n.getBoundingClientRect().bottom>0),url)
   }else if(param('grade')){
    await visible('#show')
    assert.ok(name.startsWith(await p.innerText('#grades [aria-pressed=true]')),name)
   }else if(param('geCase')){
    await visible('#caseNotes strong')
    assert.equal(await p.locator('#caseChoice').evaluate(n=>n.selectedIndex),['background','vessel','cysts','fibro','invasive','nme','adenosis'].indexOf(param('geCase')),url)
   }else if(u.hash==='#errors')await visible('#reports details[open] p')
   else{
    await visible(u.hash)
    const photo=p.locator(u.hash+' .bViewer img').first()
    if(await photo.count())await photo.evaluate(img=>img.decode())
    if(u.hash.endsWith('-birads4'))assert.match(await p.innerText(u.hash),/BI-RADS 4/)
   }
   if(['#errors','#category3-example','#postop-birads4','#bpe-birads4'].includes(u.hash)){
    await p.waitForTimeout(300)
    const anchor=u.hash==='#errors'?'#reports details[open]':u.hash
    assert.ok(await p.locator(anchor).evaluate(n=>{
     const y=n.getBoundingClientRect().top
     return y>=-1&&y<innerHeight
    }),url)
   }
  }
  console.log(links.length,'direct links')
  assert.deepEqual(errors,[])
  console.log('BI-RADS 2–5, 17 adnexal observations, comparisons and O-RADS passed')
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
