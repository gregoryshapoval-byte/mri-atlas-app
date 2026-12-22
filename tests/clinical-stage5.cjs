// Run after prepare_runtime.py. Set CHROME to the Chromium executable.
const assert=require('node:assert/strict')
const path=require('node:path')
const {chromium}=require('playwright')
const root=path.resolve('build/runtime-assets'),base='http://atlas.test/'
async function run(){
 const {rectalCases,media,rectalPanelReport}=await import('../build/runtime-assets/rectal-stage6-data.js')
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
  const dlg=p.locator('dialog.f18[open]')
  const close=box=>box.evaluate(d=>d.close())
  async function sources(box,pattern){
   await box.getByRole('button',{name:'Источники и редакции'}).first().click()
   const refs=p.locator('dialog.atlasCitation[open]')
   assert.match(await refs.innerText(),pattern)
   assert.ok(await refs.locator('a[href^="https://"]').count())
   await close(refs)
  }
  async function pair(box){
   return Promise.all(['description','conclusion'].map(k=>box.locator('[data-section="'+k+'"] p').first().textContent()))
  }
  const landmarks={
   emvi:[/инвазии нет/,/mrEMVI\+/],mrf:[/MRF\+/,/отдельно измерить/],
   stages:[/pT1sm3/,/pT1sm3/,/mrT2/,/mrT2/,/mrT3b/,/mrT3b/,/mrT4b/,/mrT4b/],
   sphincter:[/схеме/,/внутреннего/,/наружного/],
   'low-ias':[/внутреннего/],'low-eas':[/наружного/],'t4b-vesicles':[/mrT4b/,/mrT4b/]
  }
  let n=0,groups=0
  for(const c of rectalCases.filter(c=>c.tab!=='response')){
   const panels=media(c).panels
   if(!rectalPanelReport(c,panels[0]))continue
   groups++
   await p.goto(base+'rectal-cancer.html?tab252=cases&case252='+c.id)
   const bar=p.locator('.pcStrip[data-case="'+c.id+'"]')
   await bar.locator('.pcBar button').nth(2).click()
   for(const [i,panel] of panels.entries()){
    if(panels.length>1)await p.locator('.rectal6-strip button').nth(i).click()
    const {description,conclusion}=rectalPanelReport(c,panel)
    if(landmarks[c.id])assert.match(conclusion,landmarks[c.id][i])
    assert.deepEqual(await pair(bar),[description,conclusion],c.id+'/'+i)
    const raw=await p.locator('.rectal6-example > p').nth(1).textContent()
    assert.ok(raw.includes(description)&&raw.includes(conclusion),c.id+'/'+i)
    if(c.id==='emvi'&&!i)await sources(bar,/ESGAR.*2026/)
    await p.locator('#formLink18').click()
    assert.deepEqual(await pair(dlg),[description,conclusion],c.id+'/'+i)
    if(c.id==='emvi'&&!i){
     await dlg.locator('summary').filter({hasText:'Что проверить'}).click()
     await sources(dlg,/ESGAR.*2026/)
    }
    await close(dlg)
    n++
   }
  }
  assert.deepEqual([groups,n],[16,44])
  const cases=[
   ['rectal-cancer.html?tab252=cases&case252=reactive',/10 мм.*подозрителен.*pN0/],
   ['orads-mri.html?ovcase=dysgerminoma',/O-RADS MRI 4.*O-RADS MRI 3/],
   ['orads-mri.html?ovcase=dce-incomplete',/O-RADS MRI 0/],
   ['orads-mri.html?ovcase=clearcell-dce',/O-RADS MRI 4/],
   ['orads-mri.html?ovcase=pyosalpinx',/Левая.*левосторонн/],
   ['fibroids.html?caseMyoma=figo-1',/менее 50%.*FIGO 1/]
  ]
  for(const [url,pattern] of cases){
   await p.goto(base+url)
   await p.locator('#formLink18').click()
   assert.match((await pair(dlg)).join(' '),pattern)
   await close(dlg)
  }
  assert.deepEqual(errors,[])
  console.log({groups,panels:n,cases:cases.length})
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
