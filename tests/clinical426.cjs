// CHROME=/path/to/chromium node tests/clinical426.cjs after prepare_runtime.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve('build/runtime-assets'),base='https://atlas.test/'
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--disable-webgl','--no-sandbox']})
 const errors=[]
 try{
  const p=await b.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true})
  p.setDefaultTimeout(9000)
  p.on('pageerror',e=>errors.push([p.url(),e.message]))
  await p.route('**/*',r=>{
   const u=new URL(r.request().url()),f=path.resolve(root,u.pathname.slice(1))
   return u.origin+'/'===base&&f.startsWith(root+'/')&&fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.abort()
  })
  const visit=url=>p.goto(base+url,{waitUntil:'domcontentloaded'})
  for(const key of ['1c','2a']){
   await visit('wrist-clinical.html?quickPhoto=borstel-13#palmer-'+key)
   const frame=p.locator('.tfcc-frame:visible'),buttons=p.locator('.tfcc-gallery .panel421:visible button')
   await frame.waitFor()
   assert.equal(await buttons.count(),3)
   const crops=['0 0 554 555','554 0 564 555','1118 0 550 555']
   for(const [i,crop] of crops.entries()){
    await buttons.nth(i).click()
    await frame.evaluate(n=>n.scrollIntoView({block:'end'}))
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
    assert.equal(await frame.getAttribute('viewBox'),crop)
    assert((await frame.boundingBox()).width>=280)
    assert(!await frame.evaluate(n=>{
     const x=n.getBoundingClientRect(),y=document.querySelector('[data-quick-report]')?.getBoundingClientRect()
     return y?.width&&y.height&&y.left<x.right&&y.right>x.left&&y.top<x.bottom&&y.bottom>x.top
    }),'Floating shortcut covers TFCC')
    await frame.click()
    const d=p.locator('#wrist-image-zoom[open]')
    await d.locator('img').evaluate(n=>n.decode())
    assert.equal(await d.locator('.panel421 [aria-pressed=true]').innerText(),String(i+1))
    for(const z of [2,3]){
     const btn=d.locator('[data-mag="'+z+'"]')
     await btn.click()
     assert.equal(await btn.getAttribute('aria-pressed'),'true')
    }
    await d.getByRole('button',{name:'Закрыть',exact:true}).click()
    await d.waitFor({state:'detached'})
   }
  }
  for(const url of ['bpe-series.html','elbow-clinical.html?pattern240=pronator-syndrome','neurofibromatosis.html','shoulder-ac-joint.html','wrist-nerve-atlas.html#median-measure']){
   await visit(url)
   const bar=p.locator('.panel421:visible').first()
   await bar.waitFor()
   const second=bar.locator('button').nth(1)
   await second.click()
   assert.equal(await second.getAttribute('aria-pressed'),'true',url)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=360),url)
   const crop=p.locator('[data-panel-frame]:visible,svg#viewer:visible').first()
   assert((await crop.boundingBox()).width>=220,url)
  }
  for(const [name,selector,min] of [
   ['acl-postop','.knee-reference-image',280],['cruciate-ligaments','.knee-reference-image',280],
   ['shoulder-instability','.inst5-pic',300],['stress-fractures','.compareImages269 img',265],
   ['presacral-masses','.p10-stage .panelCrop',270],['testis-benign','.p10-stage img',250],
   ['cervical-cancer','.ec8-image-box',250],['endometrial-cancer','.ec8-image-box',270]
  ]){
   await visit(name+'.html')
   await p.waitForFunction(([selector,min])=>[...document.querySelectorAll(selector)].some(n=>n.offsetWidth>=min),[selector,min])
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=360),name)
  }
  await visit('presacral-masses.html')
  const pick=p.locator('atlas-direct select')
  await pick.waitFor()
  assert((await pick.boundingBox()).y<400)
  for(const key of ['psoas','ham']){
   await visit('hip-soft.html#'+key)
   await p.locator('#case').click()
   await p.locator('#rep').click()
   const panel=p.locator('#report [data-illustration]')
   assert(await panel.locator('[data-differential]').isVisible())
   const other=panel.locator('[data-separate-example]')
   assert.equal(await other.count(),1)
   await other.locator('summary').click()
   assert(await other.locator('[data-section=conclusion]').isVisible())
   await p.locator('#norm').click()
   assert.equal(await other.count(),0)
  }
  const pages=await p.evaluate(async()=>{
   const {routes426}=await import('./routes426.js')
   const {lessons426}=await import('./lessons426.js')
   return Object.keys(routes426).filter(k=>lessons426(k).length)
  })
  for(const page of pages){
   await visit(page+'.html')
   const broken=await p.evaluate(async name=>{
    const {lessons426}=await import('./lessons426.js')
    const {pageExamples,openForms}=await import('./report-forms18.js')
    return lessons426(name).filter(l=>{
     openForms(pageExamples(name),document.getElementById('formLink18'),l.id)
     const dlg=document.querySelector('dialog.f18[open]'),pair=dlg?.querySelector('.casePair421')
     const ok=pair?.dataset.example===l.id&&[l.description,l.conclusion,l.distinction].every(text=>pair.innerText.includes(text))
     dlg?.close();dlg?.remove()
     return !ok
    }).map(l=>l.id)
   },page)
   assert.deepEqual(broken,[])
  }
  assert.deepEqual(errors,[])
  console.log('PASS TFCC, panel selection, zoom, phone layout and linked examples')
 }finally{await b.close()}
})()
