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
  const go=async url=>{
   await p.goto(base+url)
   await p.waitForTimeout(540)
  }
  const inView=async selector=>assert.ok(await p.locator(selector).first().evaluate(n=>{
   const r=n.getBoundingClientRect()
   return r.width>0&&Math.min(innerHeight,r.bottom)-Math.max(0,r.top)>45
  }),p.url()+' '+selector)
  const fits=async selector=>{
   const clipped=await p.locator(selector).evaluateAll(ns=>ns.length?ns.filter(n=>
    !n.offsetWidth||n.scrollWidth>n.clientWidth+1||n.scrollHeight>n.clientHeight+1).map(n=>n.innerText):['missing'])
   assert.deepEqual(clipped,[],p.url()+' '+selector+' '+clipped)
  }
  for(const [width,height] of [[320,710],[852,393],[384,832]]){
   await p.setViewportSize({width,height})
   for(const id of ['mrf','emvi']){
    await go('rectal-cancer.html?tab252=cases&case252='+id)
    await fits('.rectal-tabs button[data-tab]')
    assert.equal(await p.locator('#realCase .pcStrip').getAttribute('data-case'),id)
    await inView('#realCase .rectal6-stage')
    await p.locator('#realCase .rectal6-stage img').first().evaluate(n=>n.decode())
   }
   await go('knee-mri.html?series=652-contraste_dp&frame=26&structure=7450')
   await fits('#knee-atlas-back')
   console.log(width,'MRF, EMVI, knee OK')
  }
  await go('osteonecrosis.html?guide419=stages275&finding22=collapse#stages275')
  await inView('#case275-arco3b .a274-frame')
  await go('prostate-cancer.html?guide419=assessment&finding22=tz#assessment')
  assert.equal(await p.inputValue('#calcZone'),'TZ')
  const example=p.locator('#assessment a[href*="case338=TZ-4"]')
  assert.ok(await example.isVisible())
  assert.equal(await p.locator('#real338 .pcStrip').getAttribute('data-case'),'TZ-4')
  await example.click()
  await p.waitForURL(/case338=TZ-4/)
  await p.locator('#real338 img[src$="scott-TZ-4-1.jpg"]').first().evaluate(n=>n.decode())
  await inView('#real338 .primary4-stage-button')
  console.log('ARCO and TZ OK')
  for(const id of ['inclusion','collision','mucinous','fibroma','metastasis']){
   await go('orads-mri.html?ovcase='+id)
   const card=p.locator('#ov-'+id)
   const compare=card.getByText(/другое наблюдение/).first()
   const dest=new URL(await compare.getAttribute('href'),base)
   await card.locator('.fcStrip').getByRole('button',{name:'Описание',exact:true}).click()
   assert.match(await card.locator('.fcStrip').innerText(),/категория O-RADS MRI не присваивается/)
   assert.equal(await card.locator('.fcStrip textarea').count(),0)
   await go(dest.href.slice(base.length))
   assert.ok(await p.locator('#ov-'+dest.searchParams.get('ovcase')).isVisible(),dest.href)
  }
  console.log('5 limited cases OK')
  for(const [id,fig] of Object.entries({legh:10,cervicitis:13,polyp:12,myoma:14,endo:18,iia:22,rectum:27})){
   await go('cervical-cancer.html?ccdiff='+id+'#cc9-diff')
   const card=p.locator('#cc9-diff-card')
   const guide=card.locator('[data-comparison23="'+id+'"]')
   assert.ok((await guide.innerText()).includes('рис. '+fig))
   assert.equal(await card.locator('textarea').count(),0)
   await card.locator('.fcStrip').getByRole('button',{name:'Описание',exact:true}).click()
   assert.match(await card.locator('.fcStrip').innerText(),/Учебная формулировка к схеме/)
   if(id==='legh'||id==='iia'){
    const href=await guide.getByText(/другой пример/).getAttribute('href')
    await go(href)
    await inView(id==='iia'?'#u281-cc-vagina img[src$="cc-vagina-a.jpg"]':'#cc9-diff-card img[src$="fig21.png"]')
   }
  }
  assert.deepEqual(errors,[])
  console.log('7 diagrams OK')
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
